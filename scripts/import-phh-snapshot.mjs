import { readFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { pathToFileURL } from "node:url";
import { getDatabase } from "@netlify/database";
import { z } from "zod";
import { createAuthServer } from "@lovable.dev/lovable-auth-js/server";
import { IdentityServiceClient, User_State } from "@lovableapis/identity";
import { createClient } from "@supabase/supabase-js";

const tableNames = [
  "profiles", "clans", "admin_invites", "admin_members", "admin_private_states",
  "user_roles", "site_states", "lot_catalog", "phh_roulette_settings", "phh_tqtp_history",
  "architecture_plans", "quests", "quest_assignments", "quest_rewards", "push_subscriptions",
  "phh_clues", "phh_clue_offers", "phh_clue_draws", "phh_scenes", "phh_item_offers", "phh_cases",
];
const documentSchema = z.strictObject({
  version: z.literal(1),
  verifiedAccounts: z.array(z.strictObject({
    id: z.uuid(),
    email: z.email().transform(value => value.trim().toLowerCase()),
    emailVerified: z.literal(true),
    enabled: z.boolean().default(true),
  })),
  tables: z.record(z.string(), z.array(z.record(z.string(), z.unknown()))),
});

function checkSnapshot(snapshot) {
  const names = Object.keys(snapshot.tables);
  if (names.length !== tableNames.length || tableNames.some(name => !Object.hasOwn(snapshot.tables, name))) {
    throw new Error("Snapshot does not contain the full set of game tables");
  }
  const profiles = snapshot.tables.profiles;
  const ids = new Set(profiles.map(profile => z.uuid().parse(profile.id)));
  if (ids.size !== profiles.length) throw new Error("Snapshot contains duplicated player records");
  const eligible = snapshot.verifiedAccounts.filter(account => ids.has(account.id));
  const emails = new Set(eligible.map(account => account.email));
  const mapped = new Set(eligible.map(account => account.id));
  if (emails.size !== eligible.length || mapped.size !== eligible.length) {
    throw new Error("Snapshot contains conflicting verified account records");
  }
  if (snapshot.tables.phh_clues.length === 0 || snapshot.tables.lot_catalog.length === 0) {
    throw new Error("Snapshot lacks the server-side clues or land catalogue");
  }
  return eligible;
}

async function readLegacy() {
  const {
    SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, LOVABLE_AUTH_CLIENT_SECRET, LOVABLE_AUTH_TENANT_ID,
    LOVABLE_AUTH_SERVICE_CLIENT_ID, LOVABLE_AUTH_SERVICE_CLIENT_SECRET,
  } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !LOVABLE_AUTH_CLIENT_SECRET ||
      !LOVABLE_AUTH_TENANT_ID || !LOVABLE_AUTH_SERVICE_CLIENT_ID || !LOVABLE_AUTH_SERVICE_CLIENT_SECRET) {
    throw new Error("Legacy credentials are missing.");
  }
  const source = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, options) => {
      const headers = new Headers(options?.headers);
      if (SUPABASE_SERVICE_ROLE_KEY.startsWith("sb_secret_")) headers.delete("Authorization");
      return fetch(input, { ...options, headers });
    } },
  });
  const auth = createAuthServer({ setup: "lovable-auth", secret: randomBytes(32).toString("hex") });
  const identity = new IdentityServiceClient({
    tenantId: LOVABLE_AUTH_TENANT_ID,
    accessTokenProvider: auth.service.accessTokenProvider({
      resource: "https://identity.lovableapis.com",
      scope: "https://www.lovableapis.com/scope/identity.users",
    }),
  });
  const verifiedAccounts = [];
  const seenPageTokens = new Set();
  let pageToken;
  do {
    if (seenPageTokens.has(pageToken)) throw new Error("Legacy account directory could not be read.");
    seenPageTokens.add(pageToken);
    const page = await identity.listUsers({ pageSize: 100, pageToken });
    for (const user of page.users) {
      if (user.emailVerifyTime && user.email) verifiedAccounts.push({
        id: user.name.split("/").at(-1),
        email: user.email,
        emailVerified: true,
        enabled: user.state === User_State.ENABLED,
      });
    }
    pageToken = page.nextPageToken;
  } while (pageToken);
  const primaryKeys = {
    admin_invites: "email", admin_members: "user_id", admin_private_states: "key",
    site_states: "key", lot_catalog: "lot_id", quest_rewards: "assignment_id", phh_clue_offers: "user_id",
  };
  const tables = {};
  for (const name of tableNames) {
    // Device subscriptions belong to the original site origin; users resubscribe on Netlify.
    const rows = tables[name] = [];
    if (name === "push_subscriptions") continue;
    for (let from = 0; ; from += 250) {
      const result = await source.from(name).select("*").order(primaryKeys[name] ?? "id").range(from, from + 249);
      if (result.error) throw new Error("Legacy game tables could not be read.");
      rows.push(...result.data);
      if (result.data.length < 250) break;
    }
  }
  return { version: 1, verifiedAccounts, tables };
}

export async function restorePhhSnapshot(db, data) {
  // Parse before connecting. Validation errors are reported without values from the export.
  const parsed = documentSchema.safeParse(data);
  if (!parsed.success) throw new Error("Snapshot format or verified account records are invalid");
  const snapshot = parsed.data;
  const accounts = checkSnapshot(snapshot);

  const client = await db.pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(hashtextextended('phh.snapshot_import', 0))");
    // The site owner may have signed in before the import. That account is set up again at its next
    // sign-in; any other player record means the target is in use.
    const owner = process.env.PHH_SUPREME_ADMIN_EMAIL?.trim().toLowerCase() || null;
    const result = await client.query(`
      SELECT EXISTS (SELECT 1 FROM phh_migration.import_status)
          OR EXISTS (SELECT 1 FROM public.phh_player_submissions)
          OR EXISTS (SELECT 1 FROM phh_migration.accounts WHERE verified_email IS DISTINCT FROM $1::text)
          OR EXISTS (SELECT 1 FROM profiles p WHERE NOT EXISTS (
               SELECT 1 FROM phh_migration.accounts a WHERE a.profile_id = p.id AND a.verified_email = $1::text
             )) AS locked
    `, [owner]);
    if (result.rows[0].locked) throw new Error("The target has player data or an import receipt; no rows were changed");
    await client.query("SELECT set_config('phh.snapshot_import', '1', true)");
    await client.query(`TRUNCATE phh_migration.accounts, public.phh_player_submissions, ${tableNames.map(name => `public."${name}"`).join(", ")}`);
    for (const name of tableNames) {
      if (name === "push_subscriptions") continue;
      const rows = snapshot.tables[name];
      for (let from = 0; from < rows.length; from += 100) {
        await client.query(
          `INSERT INTO public."${name}" SELECT * FROM jsonb_populate_recordset(NULL::public."${name}", $1::jsonb)`,
          [JSON.stringify(rows.slice(from, from + 100))],
        );
      }
    }
    for (let from = 0; from < accounts.length; from += 100) {
      await client.query(`
        INSERT INTO phh_migration.accounts (profile_id, verified_email, link_enabled)
        SELECT id, email, enabled FROM jsonb_to_recordset($1::jsonb) AS a(id uuid, email text, enabled boolean)
      `, [JSON.stringify(accounts.slice(from, from + 100))]);
    }
    await client.query("INSERT INTO phh_migration.import_status (imported_at) VALUES (now())");
    await client.query("COMMIT");
    return {
      profiles: snapshot.tables.profiles.length,
      canLink: accounts.filter(account => account.enabled).length,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    if (error instanceof Error && error.message.startsWith("The target has")) throw error;
    throw new Error("Restore failed. The target database was not changed.", { cause: error });
  } finally {
    client.release();
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const filename = process.argv[2];
  if (!filename) {
    console.error("Usage: bun scripts/import-phh-snapshot.mjs --read-legacy | /absolute/path/to/private-snapshot.json");
    process.exitCode = 1;
  } else {
    let db;
    try {
      const data = filename === "--read-legacy" ? await readLegacy() : JSON.parse(await readFile(filename, "utf8"));
      db = getDatabase();
      const result = await restorePhhSnapshot(db, data);
      console.log(`Restored ${result.profiles} profiles. ${result.canLink} can link by verified email.`);
    } catch (error) {
      console.error(error instanceof Error && /^([A-Z][a-z]+ )(format|lacks|does not|contains|player|target|failed|credentials|account|game)/.test(error.message)
        ? error.message : "Could not read or restore the private snapshot.");
      process.exitCode = 1;
    } finally {
      await db?.pool.end();
    }
  }
}
