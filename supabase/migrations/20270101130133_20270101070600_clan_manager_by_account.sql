/*
# Phủ Hách Hòa — clan manager tied to an account (migration 7 of 18)

1. Purpose
- Refines the clan update trigger so Quản lý A (manager A) is always tied to an existing
  account's username, never to a free-text display name.

2. Changed functions
- `clans_before_update()` trigger: same key-merge rules as before, but a new manager A is
  accepted only when their username matches a real profile row and differs from the head.

3. Security
- No grant or policy changes; the trigger keeps its SECURITY DEFINER definition.

4. Notes
- Applied verbatim from the project's shipped migration set; safe to re-run (CREATE OR REPLACE).
*/

CREATE OR REPLACE FUNCTION public.clans_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  open_keys text[] := array['deeds', 'gifts', 'guards'];
  merged jsonb;
  new_a jsonb;
  a_name text;
begin
  new.id := old.id;
  new.created_at := old.created_at;
  if auth.uid() is not null and not public.has_admin_perm('clans:supreme')
     and coalesce(current_setting('phh.bank_op', true), '') <> '1' then
    if not public.is_clan_manager(old.data) then raise exception 'not_allowed'; end if;
    merged := old.data || public.bank_pick(new.data, open_keys);
    if public.is_clan_head(old.data) and jsonb_typeof(new.data) = 'object' and new.data ? 'managerA' then
      new_a := new.data->'managerA';
      if jsonb_typeof(new_a) = 'null' then
        merged := merged || jsonb_build_object('managerA', 'null'::jsonb);
      elsif jsonb_typeof(new_a) = 'object' then
        a_name := lower(trim(coalesce(new_a->>'name', '')));
        -- Manager A is tied to an existing account's username, never to a display name.
        if a_name <> ''
          and a_name is distinct from lower(old.data->'head'->>'name')
          and exists (select 1 from public.profiles p where p.username = a_name) then
          merged := merged || jsonb_build_object('managerA',
            jsonb_build_object('id', coalesce(new_a->>'id', ''), 'name', a_name));
        end if;
      end if;
    end if;
    new.data := merged;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;
