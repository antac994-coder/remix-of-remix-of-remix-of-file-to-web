/*
# Phủ Hách Hòa — clue draw level filter (migration 12 of 18)

1. Modified functions
- `matvong_offer(_kw, _lvl, _reason)`: when a player draws clue cards for a keyword, the pool
  now only holds clues of the chosen level plus decoys, so nobody can pay for a lower level.
  The chosen level must still have at least one real clue left before the draw is accepted.

2. Security
- No grant or policy changes; the function keeps its existing SECURITY DEFINER grants.

3. Notes
- Applied verbatim from the project's shipped migration set; safe to re-run (CREATE OR REPLACE).
*/

-- A draw holds clues of the chosen level and decoys only, so nobody pays for a lower level.
CREATE OR REPLACE FUNCTION public.matvong_offer(_kw text, _lvl text, _reason text)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  needle text := lower(trim(coalesce(_kw, '')));
  top integer := case _lvl when 'Phong Văn' then 1 when 'Lược Vụ' then 2 when 'Phá Cục' then 3 end;
  ids integer[];
begin
  select * into player from public.profiles where id = auth.uid();
  if not found or not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and coalesce(player.data->>'route', '') <> 'Chính tuyến' then raise exception 'main_route_only'; end if;
  if top is null then raise exception 'bad_level'; end if;
  if length(needle) < 3 or length(needle) > 80 or trim(coalesce(_reason, '')) = '' or length(_reason) > 1000 then raise exception 'bad_entry'; end if;
  select array_agg(x.id) into ids from (
    select c.id from (
      select l.id, case l.data->>'lvl' when 'PHONG VĂN' then 1 when 'LƯỢC VỤ' then 2 when 'PHÁ CỤC' then 3 else 0 end as rank, l.data
        from public.phh_clues_live(false) l
    ) c
     where c.rank in (0, top)
       and position(needle in lower(concat_ws(' ', c.data->>'kw', c.data->>'box', c.data->>'text'))) > 0
       and not exists (select 1 from public.phh_clue_draws d where d.user_id = player.id and d.clue_id = c.id)
       and (coalesce(c.data->>'acc', '') !~ '^[0-9]{1,6}$'
            or (select count(*) from public.phh_clue_draws d where d.clue_id = c.id) < (c.data->>'acc')::integer)
     order by (c.rank = top) desc, random()
     limit 6
  ) x;
  -- Decoys alone are not an answer: the keyword must have a clue of the chosen level left.
  if ids is null or not exists (select 1 from public.phh_clues_live(false) l where l.id = any(ids)
      and l.data->>'lvl' = upper(_lvl)) then raise exception 'no_clue'; end if;
  select array_agg(i order by random()) into ids from unnest(ids) i;
  insert into public.phh_clue_offers (user_id, kw, lvl, reason, clue_ids)
    values (player.id, trim(_kw), _lvl, trim(_reason), ids)
    on conflict (user_id) do update set kw = excluded.kw, lvl = excluded.lvl, reason = excluded.reason,
      clue_ids = excluded.clue_ids, created_at = now();
  return (select jsonb_agg(l.data->>'box' order by x.ord)
            from unnest(ids) with ordinality x(id, ord) join public.phh_clues_live(true) l on l.id = x.id);
end;
$function$;
