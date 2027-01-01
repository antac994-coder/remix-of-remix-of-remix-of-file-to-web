/*
# Phủ Hách Hòa — account links for migration (migration 15 of 18)

1. New schema `phh_migration`, revoked from PUBLIC/anon/authenticated, exposing two
   tables only to the trusted server role (no grants to web roles; RLS is not needed
   because the schema is unreachable from the Data API roles).
- `phh_migration.accounts`: preserves the original player ID. Email matches are
  permitted only against an export of verified accounts, kept apart from
  character-entered profile data.
- `phh_migration.import_status`: one-row marker for the import run.

2. Notes
- Applied verbatim from the project's shipped migration set.
*/

CREATE SCHEMA phh_migration;
REVOKE ALL ON SCHEMA phh_migration FROM PUBLIC, anon, authenticated;

-- Preserve the original player ID. Email matches are permitted only against an
-- export of verified accounts, kept apart from character-entered profile data.
CREATE TABLE phh_migration.accounts (
  profile_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  verified_email text NOT NULL UNIQUE CHECK (verified_email = lower(btrim(verified_email))),
  identity_id uuid UNIQUE,
  link_enabled boolean NOT NULL DEFAULT true,
  linked_at timestamptz
);

CREATE TABLE phh_migration.import_status (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  imported_at timestamptz NOT NULL
);

-- These tables are only exposed to the trusted server role.
REVOKE ALL ON ALL TABLES IN SCHEMA phh_migration FROM PUBLIC, anon, authenticated;
