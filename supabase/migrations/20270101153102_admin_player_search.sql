/*
# Admin player search — add permission guard (fix)

1. Purpose
- The previous version of `admin_player_search(text)` did not check the caller's
  permission inside the function body, so any signed-in user could have called
  it (EXECUTE was granted to `authenticated`) and enumerate usernames and
  linked emails. This re-applies the function with a hard guard.
2. Changes
- `public.admin_player_search(_query text)` is recreated in PL/pgSQL: it raises
  `not_allowed` unless the caller holds the `players:manage` admin permission,
  then returns the same columns as before (profile_id, username, email, approved,
  suspended, created_at, assets) filtered by username/email ILIKE and limited
  to the newest 200 profiles.
3. Security
- Defense in depth: EXECUTE stays revoked from PUBLIC/anon and granted to
  `authenticated` only, AND the body now re-checks `has_admin_perm('players:manage')`
  on every call.
4. Notes
- Idempotent (CREATE OR REPLACE). No tables, columns, or policies change.
*/

CREATE OR REPLACE FUNCTION public.admin_player_search(_query text)
RETURNS TABLE (
  profile_id uuid,
  username text,
  email text,
  approved boolean,
  suspended boolean,
  created_at timestamptz,
  assets jsonb
)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path to 'public'
AS $$
BEGIN
  IF NOT public.has_admin_perm('players:manage') THEN
    RAISE EXCEPTION 'not_allowed';
  END IF;
  RETURN QUERY
  SELECT p.id, p.username, coalesce(a.verified_email, ''), p.approved, p.suspended, p.created_at,
         case when jsonb_typeof(p.data->'assets') = 'object' then p.data->'assets' else '{}'::jsonb end
  FROM public.profiles p
  LEFT JOIN phh_migration.accounts a ON a.profile_id = p.id
  WHERE coalesce(btrim(_query), '') = ''
     OR p.username ILIKE '%' || btrim(_query) || '%'
     OR a.verified_email ILIKE '%' || btrim(_query) || '%'
  ORDER BY p.created_at DESC
  LIMIT 200;
END
$$;

REVOKE ALL ON FUNCTION public.admin_player_search(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_player_search(text) TO authenticated;
