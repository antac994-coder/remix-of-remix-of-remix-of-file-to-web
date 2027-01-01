-- Give web requests the same database permissions as the original site.
DO $$
DECLARE
  app_role_name text;
BEGIN
  FOREACH app_role_name IN ARRAY ARRAY['anon', 'authenticated', 'service_role']
  LOOP
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = app_role_name) THEN
      EXECUTE format('CREATE ROLE %I NOLOGIN', app_role_name);
    END IF;
    EXECUTE format('GRANT %I TO %I', app_role_name, current_user);
  END LOOP;
END
$$;

CREATE SCHEMA IF NOT EXISTS auth;
CREATE OR REPLACE FUNCTION auth.uid() RETURNS uuid
  LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('phh.player_id', true), '')::uuid $$;
GRANT USAGE ON SCHEMA auth, public TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated, service_role;
