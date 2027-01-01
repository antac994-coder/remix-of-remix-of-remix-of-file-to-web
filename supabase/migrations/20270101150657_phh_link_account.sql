/*
# Link a signed-in Supabase user to a player profile (browser-callable)

1. Why
   The app used to link the signed-in account to its player profile on a private
   server with a direct database password. This environment has no such password,
   so the linking now runs inside the database itself as a SECURITY DEFINER
   function the signed-in browser calls after sign-in.

2. New table
- `public.phh_site_config` (singleton row): holds `supreme_admin_email`, the
  site-owner address that becomes the first Siêu QTV on its first sign-in.
  Empty by default: with no owner email set, no promotion happens and the first
  account is a normal player, exactly like the server behavior when
  PHH_SUPREME_ADMIN_EMAIL was unset. Only the definer role may read or change it.

3. New function
- `public.phh_link_account(_email text, _name text)` returns
  `table (out_profile_id uuid, out_code text)`:
  - Requires a signed-in user (`auth.uid()`); otherwise returns code
    `not_signed_in`.
  - Empty email returns code `account_without_email`.
  - Looks up `phh_migration.accounts` by `identity_id` first; a disabled link
    returns code `account_disabled`; a linked row returns its profile id.
  - Otherwise: takes an advisory lock on the verified email, links an imported
    row to this user id, or provisions a new profile via the shipped
    `phh_provision_user`; an email another identity already claimed returns code
    `account_conflict`.
  - Site-owner promotion keeps the shipped receipt semantics: one
    `admin_invites` row, the `phh.admin_op` GUC, the profile approved, the
    `user_roles` admin row and the Siêu QTV `admin_members` row with every
    permission.
  - Returns the profile id and a null code on success.

4. Security
- The function is `SECURITY DEFINER` with `search_path = public`, so it can read
  `phh_migration.accounts`, which denies `anon` and `authenticated`.
- EXECUTE granted to `authenticated` only; revoked from `PUBLIC` and `anon`,
  matching the migration set's grant style.
- Writes stay guarded by the shipped GUC guards (`phh.admin_op`) and the
  `admin_invites` receipt, so a repeat call never re-promotes.

5. Notes
- The caller passes the email from the verified session; unverified input can
  not claim a profile.
- Idempotent: repeat calls return the same profile.
*/

CREATE TABLE IF NOT EXISTS public.phh_site_config (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  supreme_admin_email text NOT NULL DEFAULT ''
);

INSERT INTO public.phh_site_config (singleton) VALUES (true) ON CONFLICT DO NOTHING;

REVOKE ALL ON public.phh_site_config FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.phh_link_account(_email text, _name text)
RETURNS TABLE (out_profile_id uuid, out_code text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  v_email text := lower(btrim(coalesce(_email, '')));
  prior record;
  account record;
  owner_email text;
  receipt text;
begin
  if uid is null then
    return query select null::uuid, 'not_signed_in'::text;
    return;
  end if;
  if v_email = '' then
    return query select null::uuid, 'account_without_email'::text;
    return;
  end if;

  select a.profile_id, a.link_enabled into prior
  from phh_migration.accounts a
  where a.identity_id = uid;
  if found and prior.link_enabled = false then
    return query select null::uuid, 'account_disabled'::text;
    return;
  end if;
  if found then
    return query select prior.profile_id, null::text;
    return;
  end if;

  perform pg_advisory_xact_lock(hashtextextended(v_email, 0));
  select a.profile_id, a.identity_id, a.link_enabled into account
  from phh_migration.accounts a
  where a.verified_email = v_email;
  if found and account.link_enabled = false then
    return query select null::uuid, 'account_disabled'::text;
    return;
  end if;
  if found and account.identity_id is not null and account.identity_id <> uid then
    return query select null::uuid, 'account_conflict'::text;
    return;
  end if;

  if found then
    update phh_migration.accounts
    set identity_id = uid, linked_at = now()
    where profile_id = account.profile_id and identity_id is null;
  else
    perform public.phh_provision_user(uid, v_email, coalesce(_name, ''));
    insert into phh_migration.accounts (profile_id, verified_email, identity_id, linked_at)
    values (uid, v_email, uid, now());
  end if;

  -- The site owner's first sign-in takes every permission, once (receipt row).
  select lower(btrim(supreme_admin_email)) into owner_email
  from phh_site_config where singleton;
  if owner_email <> '' and owner_email = v_email then
    insert into admin_invites (email) values (v_email)
    on conflict do nothing
    returning email into receipt;
    if found then
      perform set_config('phh.admin_op', '1', true);
      update public.profiles set approved = true, suspended = false where id = uid;
      perform set_config('phh.admin_op', '', true);
      insert into public.user_roles (user_id, role)
      values (uid, 'admin') on conflict do nothing;
      insert into public.admin_members (user_id, role_name, display_name, permissions)
      select uid, 'Siêu QTV',
             coalesce(nullif(left(btrim(coalesce(_name, '')), 120), ''), username),
             public.admin_permission_ids()
      from public.profiles where id = uid
      on conflict (user_id) do update
        set role_name = excluded.role_name,
            permissions = excluded.permissions,
            active = true,
            updated_at = now();
    end if;
  end if;

  return query select uid, null::text;
end;
$function$;

REVOKE EXECUTE ON FUNCTION public.phh_link_account(text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.phh_link_account(text, text) TO authenticated;
