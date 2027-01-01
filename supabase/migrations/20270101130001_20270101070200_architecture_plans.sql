/*
# Phủ Hách Hòa — architecture plans (migration 3 of 18)

1. New tables
- `architecture_plans`: saved building plans for the "Kiến trúc" screen. Personal plans are
  owned by a player (`owner_id`); clan plans belong to a clan (`clan_id`). Holds the plan
  `name`, the plan `data` (jsonb: items, ground, zones), an `item_count`, and audit columns.

2. New functions
- `is_clan_manager(jsonb)`: true when the caller is the clan head or manager A.
- `clan_plan_access(text, boolean)`: read/edit access check for a clan's plan.
- `architecture_plan_targets()`: the list of plans the caller can open and edit.
- `architecture_plans_before_write()` trigger: keeps the plan's target fixed, stamps
  `updated_by` / `updated_at`, recounts items, and rejects malformed or oversized plans.

3. Security
- RLS enabled with four separate policies (SELECT / INSERT / UPDATE / DELETE) scoped to
  `authenticated`: owners manage personal plans; clan members read clan plans and clan
  managers (or clan admins) edit them.
- Grants: SELECT/INSERT/UPDATE/DELETE to `authenticated`, ALL to `service_role`.
- Helper functions revoked from PUBLIC/anon; executable by `authenticated` and `service_role`.

4. Notes
- Applied verbatim from the project's shipped migration set; safe to re-run on a fresh database.
*/

CREATE TABLE public.architecture_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scope text NOT NULL CHECK (scope IN ('personal', 'clan')),
  owner_id uuid,
  clan_id text REFERENCES public.clans(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '' CHECK (char_length(name) <= 80),
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  item_count integer NOT NULL DEFAULT 0,
  updated_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT architecture_plans_target CHECK (
    (scope = 'personal' AND owner_id IS NOT NULL AND clan_id IS NULL)
    OR (scope = 'clan' AND clan_id IS NOT NULL AND owner_id IS NULL)
  )
);

CREATE UNIQUE INDEX architecture_plans_owner_key ON public.architecture_plans (owner_id) WHERE scope = 'personal';
CREATE UNIQUE INDEX architecture_plans_clan_key ON public.architecture_plans (clan_id) WHERE scope = 'clan';

GRANT SELECT, INSERT, UPDATE, DELETE ON public.architecture_plans TO authenticated;
GRANT ALL ON public.architecture_plans TO service_role;

ALTER TABLE public.architecture_plans ENABLE ROW LEVEL SECURITY;

-- Gia chủ / Quản lý A of a clan document, for an approved, unsuspended player.
CREATE FUNCTION public.is_clan_manager(_data jsonb)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.approved
      and not p.suspended
      and (
        lower(_data->'head'->>'name') = p.username
        or lower(_data->'managerA'->>'name') = p.username
      )
  )
$$;

-- Whether the caller may read (_write = false) or change (_write = true) a clan's plan.
CREATE FUNCTION public.clan_plan_access(_clan_id text, _write boolean)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  select exists (
    select 1
    from public.clans c
    where c.id = _clan_id
      and (
        public.has_admin_perm('clans:supreme')
        or (case when _write then public.is_clan_manager(c.data) else public.is_clan_member(c.data) end)
      )
  )
$$;

-- The plans the caller can open, and which of them the caller may save.
CREATE FUNCTION public.architecture_plan_targets()
RETURNS jsonb
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  select jsonb_build_object(
    'personal', (public.is_active_player() or public.is_admin_member()),
    'clans', coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'id', c.id,
          'name', coalesce(nullif(c.data->>'name', ''), c.id),
          'canEdit', (public.has_admin_perm('clans:supreme') or public.is_clan_manager(c.data))
        ) order by c.data->>'name', c.id)
      from public.clans c
      where public.has_admin_perm('clans:supreme') or public.is_clan_member(c.data)
    ), '[]'::jsonb)
  )
$$;

REVOKE ALL ON FUNCTION public.is_clan_manager(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_clan_manager(jsonb) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.clan_plan_access(text, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_plan_access(text, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.architecture_plan_targets() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.architecture_plan_targets() TO authenticated, service_role;

CREATE POLICY "Owners and clan members read plans" ON public.architecture_plans
  FOR SELECT TO authenticated
  USING (
    (scope = 'personal' AND owner_id = (select auth.uid()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, false))
  );

CREATE POLICY "Owners and clan managers create plans" ON public.architecture_plans
  FOR INSERT TO authenticated
  WITH CHECK (
    (scope = 'personal' AND owner_id = (select auth.uid())
      AND (select public.is_active_player() or public.is_admin_member()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, true))
  );

CREATE POLICY "Owners and clan managers update plans" ON public.architecture_plans
  FOR UPDATE TO authenticated
  USING (
    (scope = 'personal' AND owner_id = (select auth.uid())
      AND (select public.is_active_player() or public.is_admin_member()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, true))
  )
  WITH CHECK (
    (scope = 'personal' AND owner_id = (select auth.uid())
      AND (select public.is_active_player() or public.is_admin_member()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, true))
  );

CREATE POLICY "Owners and clan managers delete plans" ON public.architecture_plans
  FOR DELETE TO authenticated
  USING (
    (scope = 'personal' AND owner_id = (select auth.uid())
      AND (select public.is_active_player() or public.is_admin_member()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, true))
  );

-- Keeps the target of a plan fixed, stamps who saved it and rejects malformed or oversized plans.
CREATE FUNCTION public.architecture_plans_before_write()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
begin
  -- A trusted offline import preserves the original owner, date and item count.
  IF current_user NOT IN ('anon', 'authenticated')
     AND current_setting('phh.snapshot_import', true) = '1' THEN
    RETURN new;
  END IF;
  if tg_op = 'UPDATE' then
    new.id := old.id;
    new.scope := old.scope;
    new.owner_id := old.owner_id;
    new.clan_id := old.clan_id;
    new.created_at := old.created_at;
  end if;
  if jsonb_typeof(new.data) <> 'object'
     or jsonb_typeof(coalesce(new.data->'items', '[]'::jsonb)) <> 'array'
     or jsonb_typeof(coalesce(new.data->'ground', '{}'::jsonb)) <> 'object'
     or jsonb_typeof(coalesce(new.data->'zones', '{}'::jsonb)) <> 'object' then
    raise exception 'bad_plan';
  end if;
  if octet_length(new.data::text) > 400000 then
    raise exception 'plan_too_large';
  end if;
  new.item_count := jsonb_array_length(coalesce(new.data->'items', '[]'::jsonb));
  new.name := btrim(new.name);
  if auth.uid() is not null then new.updated_by := auth.uid(); end if;
  new.updated_at := now();
  return new;
end;
$$;

REVOKE ALL ON FUNCTION public.architecture_plans_before_write() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER architecture_plans_before_write
  BEFORE INSERT OR UPDATE ON public.architecture_plans
  FOR EACH ROW EXECUTE FUNCTION public.architecture_plans_before_write();
