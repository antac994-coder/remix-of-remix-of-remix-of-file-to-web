import { deleteAuthUser } from "./phh-identity.server";
import { phhDatabase } from "./phh-db.server";

// The caller has already been authorized by the game's permissions.
export async function deleteAccount(profileId: string): Promise<boolean> {
  const client = await phhDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    const lookup = await client.query<{ identity_id: string | null }>(
      "SELECT identity_id FROM phh_migration.accounts WHERE profile_id = $1 FOR UPDATE",
      [profileId],
    );
    const authId = lookup.rows[0]?.identity_id;
    if (authId && !(await deleteAuthUser(authId))) throw new Error("auth_delete_failed");
    await client.query("DELETE FROM architecture_plans WHERE owner_id = $1", [profileId]);
    await client.query("DELETE FROM phh_tqtp_history WHERE user_id = $1", [profileId]);
    await client.query("DELETE FROM profiles WHERE id = $1", [profileId]);
    await client.query("COMMIT");
    return true;
  } catch {
    await client.query("ROLLBACK");
    console.error("[phh-account] player deletion unsuccessful");
    return false;
  } finally {
    client.release();
  }
}
