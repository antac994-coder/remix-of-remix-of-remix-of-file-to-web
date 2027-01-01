/*
# Phủ Hách Hòa — server-side clue vault, money and protection rules (migration 11 of 18, part 1/3)

1. New tables (server-only clue vault)
- `phh_clues`: the clue catalogue (id + jsonb document).
- `phh_clue_offers`: the current six-box draw offer per player.
- `phh_clue_draws`: every box a player has opened (unique per player + clue).

2. New functions
- `phh_clues_live(_all)`: merged view of stored clues + admin overrides + custom clues, hiding
  Phủ Bạc content until published.
- `matvong_clue_vault()`: admin dump of the whole vault.
- `matvong_offer(_kw, _lvl, _reason)`: draws up to six boxes for a keyword; only labels leave the server.
- `matvong_open(_box)`: opens one box, charges the level's tokens, hands over the clue text.

3. Security
- The three tables: RLS enabled, revoked from anon/authenticated, `service_role` only.
- Access flows exclusively through the matvong_* SECURITY DEFINER functions.

4. Notes
- Applied verbatim from the project's shipped migration set (part 1 of 3, split for the migration runner).
- `matvong_offer` here keeps its original signature, so it is replaced with CREATE OR REPLACE.
*/

-- Kho manh mối chỉ nằm trên máy chủ; điểm bảo hộ, lượt quay, bổng lộc, chuyển và bán lại do máy chủ tính.

-- ========== Kho manh mối ==========
CREATE TABLE public.phh_clues (
  id integer PRIMARY KEY,
  data jsonb NOT NULL
);
CREATE TABLE public.phh_clue_offers (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  kw text NOT NULL, lvl text NOT NULL, reason text NOT NULL,
  clue_ids integer[] NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.phh_clue_draws (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  clue_id integer NOT NULL,
  code text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, clue_id)
);
CREATE INDEX phh_clue_draws_clue_idx ON public.phh_clue_draws (clue_id);
-- No policies on purpose: only the matvong_* functions read or write these tables.
REVOKE ALL ON public.phh_clues, public.phh_clue_offers, public.phh_clue_draws FROM anon, authenticated;
GRANT ALL ON public.phh_clues, public.phh_clue_offers, public.phh_clue_draws TO service_role;
ALTER TABLE public.phh_clues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phh_clue_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phh_clue_draws ENABLE ROW LEVEL SECURITY;
-- Manh mối được chuyển bằng bản sao dữ liệu riêng của dự án.

CREATE FUNCTION public.phh_clues_live(_all boolean)
 RETURNS TABLE(id integer, data jsonb)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  with doc as (select s.data as d from public.site_states s where s.key = 'admin_state'),
  merged as (
    select c.id, c.data || coalesce(doc.d->'clueOverrides'->c.id::text, '{}'::jsonb) as data from public.phh_clues c left join doc on true
    union all
    select (e->>'id')::integer, e from doc,
      jsonb_array_elements(case when jsonb_typeof(doc.d->'customClues') = 'array' then doc.d->'customClues' else '[]'::jsonb end) e
     where e->>'id' ~ '^[0-9]{1,9}$'
  )
  select m.id, m.data from merged m
   where coalesce(m.data->>'_deleted', '') <> 'true'
     and (_all or coalesce((select doc.d->>'showPhuBac' from doc), '') = 'true'
          or lower(concat_ws(' ', m.data->>'case', m.data->>'kw', m.data->>'box', m.data->>'text'))
             !~ '(phủ bạc|vụ án 3|tiền giả|sinh kim)')
$function$;

CREATE FUNCTION public.matvong_clue_vault()
 RETURNS jsonb
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_any_admin_perm(array['matvong:clues','matvong:spoiler','matvong:deduction','matvong:trace']) then
    raise exception 'not_allowed';
  end if;
  return (select coalesce(jsonb_agg(c.data order by c.id), '[]'::jsonb) from public.phh_clues c);
end;
$function$;

-- Draws up to six boxes for a keyword. Only the box labels leave the server.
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
     where c.rank <= top
       and position(needle in lower(concat_ws(' ', c.data->>'kw', c.data->>'box', c.data->>'text'))) > 0
       and not exists (select 1 from public.phh_clue_draws d where d.user_id = player.id and d.clue_id = c.id)
       and (coalesce(c.data->>'acc', '') !~ '^[0-9]{1,6}$'
            or (select count(*) from public.phh_clue_draws d where d.clue_id = c.id) < (c.data->>'acc')::integer)
     order by (c.rank = top) desc, random()
     limit 6
  ) x;
  if ids is null then raise exception 'no_clue'; end if;
  select array_agg(i order by random()) into ids from unnest(ids) i;
  insert into public.phh_clue_offers (user_id, kw, lvl, reason, clue_ids)
    values (player.id, trim(_kw), _lvl, trim(_reason), ids)
    on conflict (user_id) do update set kw = excluded.kw, lvl = excluded.lvl, reason = excluded.reason,
      clue_ids = excluded.clue_ids, created_at = now();
  return (select jsonb_agg(l.data->>'box' order by x.ord)
            from unnest(ids) with ordinality x(id, ord) join public.phh_clues_live(true) l on l.id = x.id);
end;
$function$;

-- Opens one box of the current offer: charges the orders and hands over the clue's text.
CREATE FUNCTION public.matvong_open(_box integer)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  offer public.phh_clue_offers;
  clue jsonb;
  v_clue integer;
  state jsonb;
  entry jsonb;
  cost integer;
  tokens integer;
begin
  if not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  select * into offer from public.phh_clue_offers where user_id = player.id for update;
  if not found or _box is null or _box < 1 or _box > cardinality(offer.clue_ids) then raise exception 'no_clue'; end if;
  v_clue := offer.clue_ids[_box];
  perform pg_advisory_xact_lock(hashtext('phh_clue'), v_clue);
  select l.data into clue from public.phh_clues_live(false) l where l.id = v_clue;
  if clue is null then raise exception 'no_clue'; end if;
  if coalesce(clue->>'acc', '') ~ '^[0-9]{1,6}$'
     and (select count(*) from public.phh_clue_draws d where d.clue_id = v_clue) >= (clue->>'acc')::integer then
    raise exception 'clue_full';
  end if;
  cost := case offer.lvl when 'Phong Văn' then 1 when 'Lược Vụ' then 2 else 3 end;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  tokens := coalesce((state->>'tokens')::integer, 0);
  if tokens < cost then raise exception 'insufficient_tokens'; end if;
  entry := jsonb_build_object(
    'code', 'MVL-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'cost', cost,
    'time', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'),
    'kw', offer.kw, 'lvl', offer.lvl, 'reason', offer.reason, 'box', clue->>'box', 'text', clue->>'text',
    'case', clue->>'case', 'window', clue->>'time', 'canDel', clue->>'canDel');
  insert into public.phh_clue_draws (user_id, clue_id, code) values (player.id, v_clue, entry->>'code');
  delete from public.phh_clue_offers where user_id = player.id;
  state := jsonb_set(state, '{tokens}', to_jsonb(tokens - cost), true);
  state := jsonb_set(state, '{history}', jsonb_build_array(entry) || coalesce(state->'history', '[]'::jsonb), true);
  return jsonb_build_object('profile', public.phh_matvong_store_self(state), 'entry', entry);
end;
$function$;
DROP FUNCTION public.matvong_draw_clue(jsonb);
