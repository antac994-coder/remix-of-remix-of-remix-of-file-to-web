import { getUser, type User } from "@netlify/identity";
import { phhDatabase } from "./phh-db.server";

export class PlayerSessionError extends Error {
  constructor(readonly code: "migration_pending" | "email_unverified" | "account_conflict" | "account_disabled") {
    super(code);
  }
}

async function linkAccount(user: User): Promise<{ id: string; email: string }> {
  const email = user.email?.trim().toLowerCase();
  if (!email || !user.confirmedAt) throw new PlayerSessionError("email_unverified");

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
      if (!ready.rowCount) throw new PlayerSessionError("migration_pending");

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
        // This server call still uses the original invite list for the first Siêu QTV.
        await client.query("SELECT public.phh_provision_user($1, $2, $3)", [profile, email, user.name ?? ""]);
        await client.query(
          "INSERT INTO phh_migration.accounts (profile_id, verified_email, identity_id, linked_at) VALUES ($1, $2, $1, now())",
          [profile, email],
        );
      }
    }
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
