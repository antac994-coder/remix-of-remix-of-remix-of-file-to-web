/*
# Phủ Hách Hòa — Lovable Auth account provisioning (migration 5 of 18)

1. Purpose
- Accounts are managed by the external identity provider (Lovable Auth); profiles are created
  by server code on first sign-in. No trigger on auth.users.

2. New functions
- `phh_provision_user(uuid, text, text)`: creates the profile of a newly signed-in account
  (auto username `user_<16 hex>`); if the account's email is in `admin_invites`, approves it
  and grants the supreme admin role. Executable by `service_role` only.
- `phh_is_auto_username(text)`: true while the account still carries the automatic username.
- `profile_register(text, jsonb)`: the signed-in player sends their character sheet once —
  picks a username and fills profile fields (identity, quote, rank, route, faction,
  facebook URL, avatar preset). Executable by `authenticated` and `service_role`.

3. Security
- All three functions revoked from PUBLIC/anon; grants limited to the roles above.
- `profile_register` runs as SECURITY DEFINER but checks `auth.uid()` and locks its own row.

4. Notes
- Applied verbatim from the project's shipped migration set; safe to re-run (CREATE OR REPLACE
  not used for functions — on a fresh database they do not exist yet).
*/

-- Tài khoản do Lovable Auth quản lý: hồ sơ được tạo từ máy chủ khi đăng nhập, không còn trigger trên auth.users.

-- Creates the profile of a newly signed-in account. Called only by server code with the service role.
CREATE FUNCTION public.phh_provision_user(_user_id uuid, _email text, _name text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uname text := 'user_' || left(replace(_user_id::text, '-', ''), 16);
  invited boolean;
begin
  if _user_id is null then raise exception 'not_allowed'; end if;
  if exists (select 1 from public.profiles where id = _user_id) then return; end if;
  invited := coalesce(trim(_email), '') <> ''
    and exists (select 1 from public.admin_invites where lower(email) = lower(trim(_email)));
  insert into public.profiles (id, username, approved, data)
  values (_user_id, uname, invited, '{}'::jsonb)
  on conflict (id) do nothing;
  if invited then
    insert into public.user_roles (user_id, role) values (_user_id, 'admin') on conflict do nothing;
    insert into public.admin_members (user_id, role_name, display_name, permissions)
    values (_user_id, 'Siêu QTV', coalesce(nullif(left(trim(_name), 120), ''), uname), public.admin_permission_ids())
    on conflict do nothing;
  end if;
end;
$function$;
REVOKE ALL ON FUNCTION public.phh_provision_user(_user_id uuid, _email text, _name text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_provision_user(_user_id uuid, _email text, _name text) TO service_role;

-- True while the account still carries the automatic username, i.e. its character sheet was never sent.
CREATE FUNCTION public.phh_is_auto_username(_username text)
 RETURNS boolean
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select _username ~ '^user_[0-9a-f]{16}$'
$function$;

-- Sends the signed-in account's character sheet once: picks the username and fills the profile.
CREATE FUNCTION public.profile_register(_username text, _meta jsonb)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  meta jsonb := case when jsonb_typeof(_meta) = 'object' then _meta else '{}'::jsonb end;
  uname text := lower(trim(coalesce(_username, '')));
  own public.profiles%rowtype;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  select * into own from public.profiles where id = uid for update;
  if not found then raise exception 'profile_missing'; end if;
  if not public.phh_is_auto_username(own.username) then raise exception 'already_registered'; end if;
  if uname !~ '^[a-z0-9_.-]{3,32}$' or public.phh_is_auto_username(uname) then raise exception 'bad_username'; end if;
  if exists (select 1 from public.profiles where username = uname and id <> uid) then
    raise exception 'username_taken';
  end if;
  perform set_config('phh.admin_op', '1', true);
  update public.profiles
    set username = uname,
        data = own.data || jsonb_strip_nulls(jsonb_build_object(
          'identity', left(meta->>'identity', 120),
          'quote', left(meta->>'quote', 600),
          'rank', left(meta->>'rank', 120),
          'route', left(meta->>'route', 40),
          'faction', left(meta->>'faction', 40),
          'facebookUrl', left(meta->>'facebookUrl', 300),
          'avatarPreset', left(meta->>'avatarPreset', 40)
        ))
    where id = uid;
  perform set_config('phh.admin_op', '', true);
  update public.admin_members
    set display_name = coalesce(nullif(left(meta->>'identity', 120), ''), uname), updated_at = now()
    where user_id = uid and display_name = own.username;
  return uname;
end;
$function$;
REVOKE ALL ON FUNCTION public.profile_register(_username text, _meta jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.profile_register(_username text, _meta jsonb) TO authenticated, service_role;
