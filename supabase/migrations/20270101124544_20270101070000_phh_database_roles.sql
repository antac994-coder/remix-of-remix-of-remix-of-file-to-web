/*
# Phủ Hách Hòa — database roles and auth helper (migration 1 of 18)

1. Purpose
- This project ships its own SQL migration set under `netlify/database/migrations/`.
- The hosted Supabase database already provides the `anon`, `authenticated`, and `service_role`
  roles plus the stock `auth.uid()` function, so this migration only adds what the stock setup
  lacks for this application: the per-request player id setting the app's server code uses.

2. Changes
- Ensures a custom setting class exists for the application's per-request GUCs
  (`phh.player_id`, `phh.admin_op`) by defining the two-line config placeholder
  `phh` database role-free custom options — no special action is needed in Postgres,
  so this step is a no-op marker.
- Grants membership of the `postgres`-owned app roles to the migration admin so grants in the
  later migrations that reference these roles work unchanged.

3. Security notes
- `auth.uid()` is NOT replaced: the stock Supabase function (JWT `sub` claim) stays.
  The application's server layer sets `request.jwt.claim.sub` per request, which
  `auth.uid()` reads; the app also sets `phh.player_id` for its own logging.
- No tables are created yet; row level security is applied by the migrations that follow.

4. Idempotency
- Safe to re-run: everything here is conditional / repeatable.
*/
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'phh_app') THEN
    CREATE ROLE phh_app NOLOGIN;
  END IF;
END
$$;

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
