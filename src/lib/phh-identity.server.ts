import { createClient } from "@supabase/supabase-js";
import type { PoolClient } from "pg";
import { phhDatabase } from "./phh-db.server";

export class PlayerSessionError extends Error {
  constructor(readonly code: "account_conflict" | "account_disabled") {
    super(code);
  }
}

export type Player = { id: string; email: string };

function adminClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"] ?? process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Missing Supabase environment variables");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** Reads the signed-in account from the browser's Supabase access token. */
export async function readSupabaseUser(accessToken: string | undefined | null): Promise<
  { id: string; email: string | null; name: string | null } | null
> {
  if (!accessToken) return null;
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return null;
  const supabase = createClient(url, key, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase.auth.getUser(accessToken);
  if (error || !data.user?.id) return null;
  return {
    id: data.user.id,
    email: data.user.email ?? null,
    name: (data.user.user_metadata?.["full_name"] as string | undefined) ?? null,
  };
}

/** Reads the player's access token out of the browser's session cookie, without verifying it. */
export async function readSessionToken(request: Request): Promise<string | undefined> {
  const header = request.headers.get("authorization");
  if (header?.startsWith("Bearer ")) return header.slice(7);
  return undefined;
}

export async function readPlayerFromRequest(request: Request): Promise<Player | null> {
  const user = await readSupabaseUser(await readSessionToken(request));
  return user ? linkAccount(user) : null;
}

/** The signed-in player for the current server request, read from its Supabase access token. */
export async function getPlayerSession(): Promise<Player | null> {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  if (!request) return null;
  return readPlayerFromRequest(request);
}

export async function linkAccount(user: {
  id: string;
  email: string | null;
  name: string | null;
}): Promise<Player> {
  const email = user.email?.trim().toLowerCase();
  if (!email) throw new Error("account_without_email");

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
      // Serialize attempts to claim the same email across sign-ins.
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
        await provisionUser(client, profile, email, user.name ?? "");
        await client.query(
          "INSERT INTO phh_migration.accounts (profile_id, verified_email, identity_id, linked_at) VALUES ($1, $2, $3, now())",
          [profile, email, user.id],
        );
      }
    }
    if (isSiteOwnerEmail(email)) await promoteSiteOwner(client, profile, email, user.name ?? "");
    await client.query("COMMIT");
    return { id: profile, email };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

/** True for the address the site owner set as the first Siêu QTV. */
export function isSiteOwnerEmail(email: string): boolean {
  const owner = process.env["PHH_SUPREME_ADMIN_EMAIL"]?.trim().toLowerCase();
  return Boolean(owner) && email.trim().toLowerCase() === owner;
}

/**
 * Gives the site owner's account every permission, once. The invite row is the receipt, so a later
 * change made by another Siêu QTV is not undone on the next page load.
 */
async function promoteSiteOwner(client: PoolClient, profileId: string, email: string, name: string): Promise<void> {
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

/** Creates the profile of a newly signed-in account; mirrors the shipped phh_provision_user. */
async function provisionUser(client: PoolClient, userId: string, email: string, name: string): Promise<void> {
  await client.query("SELECT public.phh_provision_user($1, $2, $3)", [userId, email, name]);
}

/** Deletes the player's sign-in account in Supabase Auth (server-only, service role). */
export async function deleteAuthUser(userId: string): Promise<boolean> {
  try {
    const { error } = await adminClient().auth.admin.deleteUser(userId);
    return !error;
  } catch {
    return false;
  }
}
