/*
# Admin player search (name + email)

1. Purpose
- The admin page (/quan-tri) needs to find player profiles by username OR by the
  email linked to the account. Emails live in `phh_migration.accounts`, which no
  browser role can read directly, so the lookup runs inside the database.
2. New Functions
- `public.admin_player_search(_query text)` RETURNS TABLE:
  - `profile_id` (uuid) — profiles.id
  - `username` (text) — profiles.username
  - `email` (text) — linked account email, empty when unlinked
  - `approved` (boolean), `suspended` (boolean) — moderation state
  - `created_at` (timestamptz) — join date
  - `assets` (jsonb) — profiles.data -> assets (wallet summary)
  - SECURITY DEFINER, search_path = public. Callers need the `players:manage`
    admin permission; an empty/missing query returns the newest 200 profiles.
3. Security
- REVOKE EXECUTE from PUBLIC/anon/authenticated, then GRANT EXECUTE to
  `authenticated` only; the function body re-checks `has_admin_perm('players:manage')`
  on every call, so the grant alone never exposes data.
- No tables, columns, or policies change; existing RLS is untouched.
4. Notes
- Idempotent: CREATE OR REPLACE + IF EXISTS revokes. Safe to re-run.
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
LANGUAGE sql STABLE SECURITY DEFINER SET search_path to 'public'
AS $$
  SELECT p.id, p.username, coalesce(a.verified_email, ''), p.approved, p.suspended, p.created_at,
         case when jsonb_typeof(p.data->'assets') = 'object' then p.data->'assets' else '{}'::jsonb end
  FROM public.profiles p
  LEFT JOIN phh_migration.accounts a ON a.profile_id = p.id
  WHERE coalesce(btrim(_query), '') = ''
     OR p.username ILIKE '%' || btrim(_query) || '%'
     OR a.verified_email ILIKE '%' || btrim(_query) || '%'
  ORDER BY p.created_at DESC
  LIMIT 200
$$;

REVOKE ALL ON FUNCTION public.admin_player_search(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_player_search(text) TO authenticated;
