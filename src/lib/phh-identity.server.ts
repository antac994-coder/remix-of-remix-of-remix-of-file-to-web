import { getUser, type User } from "@netlify/identity";
import { phhDatabase } from "./phh-db.server";

export class PlayerSessionError extends Error {
  constructor(readonly code: "migration_pending" | "account_conflict" | "account_disabled") {
    super(code);
  }
}

type Connection = Awaited<ReturnType<ReturnType<typeof phhDatabase>["pool"]["connect"]>>;

/** True for the address the site owner set as the first Siêu QTV. It may sign in before the old data is imported. */
export function isSiteOwnerEmail(email: string): boolean {
  const owner = process.env["PHH_SUPREME_ADMIN_EMAIL"]?.trim().toLowerCase();
  return Boolean(owner) && email.trim().toLowerCase() === owner;
}

/**
 * Gives the site owner's account every permission, once. The invite row is the receipt, so a later
 * change made by another Siêu QTV is not undone on the next page load.
 */
async function promoteSiteOwner(client: Connection, profileId: string, email: string, name: string): Promise<void> {
  const invite = await client.query(
    "INSERT INTO public.admin_invites (email) VALUES ($1) ON CONFLICT DO NOTHING RETURNING email",
    [email],
  );
  if (!invite.rowCount) return;
  await client.query("SELECT set_config('phh.admin_op', '1', true)");
  await client.query("UPDATE public.profiles SET approved = true, suspended = false WHERE id = $1", [profileId]);
  await client.query("SELECT set_config('phh.admin_op', '', true)");
  await client.query("INSERT INTO public.user_roles (user_id, role) VALUES ($1, 'admin') ON CONFLICT DO NOTHING", [profileId]);
  await client.query(
    `INSERT INTO public.admin_members (user_id, role_name, display_name, permissions)
     SELECT id, 'Siêu QTV', coalesce(nullif(left(trim($2), 120), ''), username), public.admin_permission_ids()
     FROM public.profiles WHERE id = $1
     ON CONFLICT (user_id) DO UPDATE
       SET role_name = excluded.role_name, permissions = excluded.permissions, active = true, updated_at = now()`,
    [profileId, name],
  );
}

async function linkAccount(user: User): Promise<{ id: string; email: string }> {
  // Email confirmation is off for this site. `confirmedAt` is no use here either: the SDK leaves it
  // out whenever it reads the account from the verified token, which locked every account out.
  const email = user.email?.trim().toLowerCase();
  if (!email) throw new Error("account_without_email");

  const isOwner = isSiteOwnerEmail(email);
  const client = await phhDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    const prior = await client.query<{ profile_id: string; link_enabled: boolean }>(
      "SELECT profile_id, link_enabled FROM phh_migration.accounts WHERE identity_id = $1",
      [user.id],
    );
    if (prior.rows[0]?.link_enabled === false) throw new PlayerSessionError("account_disabled");
    let profile = prior.rows[0]?.profile_id;
    if (!profile) {
      const ready = await client.query("SELECT 1 FROM phh_migration.import_status");
      if (!ready.rowCount && !isOwner) throw new PlayerSessionError("migration_pending");

      // Serialize attempts to claim the same legacy email across sign-ins.
      await client.query("SELECT pg_advisory_xact_lock(hashtextextended($1, 0))", [email]);
      const existing = await client.query<{ profile_id: string; identity_id: string | null; link_enabled: boolean }>(
        "SELECT profile_id, identity_id, link_enabled FROM phh_migration.accounts WHERE verified_email = $1",
        [email],
      );
      const account = existing.rows[0];
      if (account?.link_enabled === false) throw new PlayerSessionError("account_disabled");
      if (account?.identity_id && account.identity_id !== user.id) {
        throw new PlayerSessionError("account_conflict");
      }
      profile = account?.profile_id ?? user.id;
      if (account) {
        await client.query(
          "UPDATE phh_migration.accounts SET identity_id = $1, linked_at = now() WHERE profile_id = $2 AND identity_id IS NULL",
          [user.id, profile],
        );
      } else {
        // An address already on the original invite list becomes Siêu QTV here.
        await client.query("SELECT public.phh_provision_user($1, $2, $3)", [profile, email, user.name ?? ""]);
        await client.query(
          "INSERT INTO phh_migration.accounts (profile_id, verified_email, identity_id, linked_at) VALUES ($1, $2, $1, now())",
          [profile, email],
        );
      }
    }
    if (isOwner) await promoteSiteOwner(client, profile, email, user.name ?? "");
    await client.query("COMMIT");
    return { id: profile, email };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function getPlayerSession() {
  const user = await getUser();
  return user ? linkAccount(user) : null;
}

export async function isPlayerMigrationReady(): Promise<boolean> {
  const [row] = await phhDatabase().sql<{ ready: boolean }>`
    SELECT EXISTS (SELECT 1 FROM phh_migration.import_status) AS ready
  `;
  return row?.ready === true;
}
