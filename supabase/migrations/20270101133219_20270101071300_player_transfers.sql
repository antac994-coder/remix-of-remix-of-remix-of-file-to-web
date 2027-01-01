/*
# Phủ Hách Hòa — player-to-player rules, part 2/3 (migration 14 of 18)

1. New functions
- Clan gift chest: `phh_stock_log` (clans.data.stockLog), `item_to_clan` (a member puts
  goods in), `clan_item_request` (a member asks for goods; at most 10 pending requests),
  `clan_item_decide` (the manager approves or rejects).
- Land deeds: `deed_transfer` — the owner passes a lot on: a person's own lot, or a
  clan's lot by its manager; to a player, or to a clan the caller belongs to. Order of
  locks: clans, then wallets, then the market.

2. Notes
- Applied verbatim from the project's shipped migration set (part 2 of 3).
*/

-- clans.data.stock holds goods that really came out of a member's chest; clans.data.stockLog who gave, asked and decided.
CREATE FUNCTION public.phh_stock_log(_data jsonb)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$ select case when jsonb_typeof(_data->'stockLog') = 'array' then _data->'stockLog' else '[]'::jsonb end $function$;

CREATE FUNCTION public.item_to_clan(_clan_id text, _name text, _qty integer, _note text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  c public.clans;
  me public.profiles;
  item jsonb;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not public.is_clan_member(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  select * into me from public.profiles where id = auth.uid() for update;
  item := public.phh_item_of(me.data, _name, _qty);
  perform set_config('phh.bank_op', '1', true);
  update public.clans set data = data || jsonb_build_object('stock', public.phh_items_add(data->'stock', item, _qty),
    'stockLog', jsonb_build_array(jsonb_build_object('id', public.bank_tx_id('stk'), 'time', public.bank_now(), 'kind', 'in', 'by', me.username,
      'name', _name, 'qty', _qty, 'note', left(trim(coalesce(_note, '')), 200), 'status', 'done')) || public.phh_stock_log(data))
    where id = c.id returning * into c;
  update public.profiles set data = jsonb_set(data, '{trapLe}', public.phh_items_add(data->'trapLe', item, -_qty)) where id = me.id returning * into me;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(me), 'clan', public.phh_clan_payload(c));
end;
$function$;

CREATE FUNCTION public.clan_item_request(_clan_id text, _name text, _qty integer, _note text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  c public.clans;
  me public.profiles;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _qty is null or _qty < 1 or _qty > 999 then raise exception 'bad_amount'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not public.is_clan_member(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  select * into me from public.profiles where id = auth.uid();
  if not exists (select 1 from jsonb_array_elements(case when jsonb_typeof(c.data->'stock') = 'array' then c.data->'stock' else '[]'::jsonb end) e
      where e->>'name' = _name and (e->>'qty')::integer >= _qty) then raise exception 'item_not_in_bag'; end if;
  if (select count(*) from jsonb_array_elements(public.phh_stock_log(c.data)) e where e->>'status' = 'pending' and e->>'byId' = me.id::text) >= 10 then
    raise exception 'too_many_pending';
  end if;
  perform set_config('phh.bank_op', '1', true);
  update public.clans set data = data || jsonb_build_object('stockLog', jsonb_build_array(jsonb_build_object('id', public.bank_tx_id('stk'),
      'time', public.bank_now(), 'kind', 'out', 'by', me.username, 'byId', me.id, 'name', _name, 'qty', _qty,
      'note', left(trim(coalesce(_note, '')), 200), 'status', 'pending')) || public.phh_stock_log(data)) where id = c.id returning * into c;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('clan', public.phh_clan_payload(c));
end;
$function$;

CREATE FUNCTION public.clan_item_decide(_clan_id text, _req_id text, _approve boolean)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  c public.clans;
  p public.profiles;
  req jsonb;
  item jsonb;
  decider text;
begin
  if not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not public.has_admin_perm('clans:supreme') and not public.is_clan_manager(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  select e into req from jsonb_array_elements(public.phh_stock_log(c.data)) e where e->>'id' = _req_id and e->>'status' = 'pending';
  if req is null then raise exception 'order_not_pending'; end if;
  select username into decider from public.profiles where id = auth.uid();
  perform set_config('phh.bank_op', '1', true);
  if coalesce(_approve, false) then
    select e into item from jsonb_array_elements(case when jsonb_typeof(c.data->'stock') = 'array' then c.data->'stock' else '[]'::jsonb end) e
      where e->>'name' = req->>'name' and (e->>'qty')::integer >= (req->>'qty')::integer;
    if item is null then raise exception 'item_not_in_bag'; end if;
    update public.profiles set data = jsonb_set(data, '{trapLe}', public.phh_items_add(data->'trapLe', item, (req->>'qty')::integer))
      where id::text = req->>'byId' returning * into p;
    if not found then raise exception 'unknown_recipient'; end if;
    update public.clans set data = data || jsonb_build_object('stock', public.phh_items_add(data->'stock', item, -(req->>'qty')::integer)) where id = c.id;
  end if;
  update public.clans set data = data || jsonb_build_object('stockLog', (select jsonb_agg(case when e.value->>'id' = _req_id
      then e.value || jsonb_build_object('status', case when _approve then 'approved' else 'rejected' end, 'decidedBy', coalesce(decider, 'QTV'), 'decidedAt', public.bank_now())
      else e.value end order by e.ord) from jsonb_array_elements(public.phh_stock_log(data)) with ordinality e(value, ord)))
    where id = c.id returning * into c;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('clan', public.phh_clan_payload(c))
    || case when p.id = auth.uid() then jsonb_build_object('profile', public.phh_profile_payload(p)) else '{}'::jsonb end;
end;
$function$;

-- ---------- Land deeds ----------
-- The owner passes a lot on: a person's own lot, or a clan's lot by its manager. To a player, or to a clan the caller belongs to.
CREATE FUNCTION public.deed_transfer(_lot_id text, _kind text, _to text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  s public.site_states;
  m public.lot_catalog;
  lot jsonb;
  from_clan public.clans;
  to_clan public.clans;
  me public.profiles;
  other public.profiles;
  other_id uuid;
  t text := public.bank_now();
  label text;
  drop_id text;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  select * into m from public.lot_catalog where lot_id = _lot_id;
  if not found then raise exception 'unknown_lot'; end if;
  select data->'lots'->_lot_id into lot from public.site_states where key = 'lot_market';
  if lot is null or lot->>'status' is distinct from 'owned' then raise exception 'lot_not_owned'; end if;
  if _kind = 'player' then
    select id into other_id from public.profiles where username = lower(trim(_to)) and approved and not suspended;
    if other_id is null then raise exception 'unknown_recipient'; end if;
  elsif _kind is distinct from 'clan' then raise exception 'bad_request'; end if;
  -- Clans first, then wallets, then the market: the order every other money function uses.
  perform 1 from public.clans where id in (case when lot->>'ownerType' = 'clan' then lot->>'clanId' end, case when _kind = 'clan' then _to end) order by id for update;
  perform 1 from public.profiles where id in (auth.uid(), other_id) order by id for update;
  select * into s from public.site_states where key = 'lot_market' for update;
  if (s.data->'lots'->_lot_id) is distinct from lot then raise exception 'lot_not_owned'; end if;
  select * into me from public.profiles where id = auth.uid();
  label := '[' || m.code || '] ' || m.dist_name || ' · ' || m.road;
  if lot->>'ownerType' = 'clan' then
    select * into from_clan from public.clans where id = lot->>'clanId';
    if not found or not public.is_clan_manager(from_clan.data) then raise exception 'lot_not_owned'; end if;
    if coalesce((from_clan.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
    if _kind = 'clan' and _to = from_clan.id then raise exception 'unknown_recipient'; end if;
  elsif lot->>'buyerAccountId' is distinct from me.id::text or other_id = me.id then raise exception 'lot_not_owned';
  end if;
  if _kind = 'clan' then
    select * into to_clan from public.clans where id = _to;
    if not found then raise exception 'clan_not_found'; end if;
    if not public.is_clan_member(to_clan.data) then raise exception 'not_allowed'; end if;
  end if;

  perform set_config('phh.bank_op', '1', true);
  if from_clan.id is not null then
    select e->>'id' into drop_id from jsonb_array_elements(case when jsonb_typeof(from_clan.data->'deeds') = 'array' then from_clan.data->'deeds' else '[]'::jsonb end) e
      where position('[' || m.code || ']' in coalesce(e->>'name', '')) > 0 limit 1;
    update public.clans set data = data || jsonb_build_object('deeds', coalesce((select jsonb_agg(e.value order by e.ord)
      from jsonb_array_elements(case when jsonb_typeof(data->'deeds') = 'array' then data->'deeds' else '[]'::jsonb end) with ordinality e(value, ord)
      where e.value->>'id' is distinct from drop_id), '[]'::jsonb)) where id = from_clan.id returning * into from_clan;
  else
    update public.profiles set data = public.bank_wallet_apply(data, 'deeds', case when coalesce((data->'assets'->>'deeds')::numeric, 0) > 0 then -1 else 0 end,
      jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', 0, 'category', 'Sang tên địa bạ',
        'reason', 'Sang tên ' || label || ' cho ' || case when _kind = 'clan' then coalesce(to_clan.data->>'name', _to) else lower(trim(_to)) end))
      where id = me.id returning * into me;
  end if;
  if _kind = 'clan' then
    update public.clans set data = data || jsonb_build_object('deeds', jsonb_build_array(jsonb_build_object('id', public.bank_tx_id('deed'),
        'name', 'Lô đất [' || m.code || '] (' || m.tier_label || ')', 'location', m.dist_name || ' — ' || m.road, 'valueHB', m.price_hb,
        'note', 'Tài sản chung gia tộc · Nhận sang tên từ ' || coalesce(from_clan.data->>'name', me.username) || ' · ' || t))
      || case when jsonb_typeof(data->'deeds') = 'array' then data->'deeds' else '[]'::jsonb end) where id = to_clan.id returning * into to_clan;
    lot := lot || jsonb_build_object('ownerType', 'clan', 'clanId', to_clan.id, 'clanName', coalesce(to_clan.data->>'name', ''),
      'buyerName', coalesce(to_clan.data->>'name', ''), 'buyerAccountId', me.id::text, 'representativeName', me.username);
  else
    update public.profiles set data = public.bank_wallet_apply(data, 'deeds', 1, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
        'currency', 'HB', 'amount', 0, 'category', 'Nhận địa bạ', 'reason', 'Nhận ' || label || ' từ ' || coalesce(from_clan.data->>'name', me.username)))
      where id = other_id returning * into other;
    if other.id = me.id then me := other; end if;
    lot := lot || jsonb_build_object('ownerType', 'personal', 'clanId', '', 'clanName', '', 'representativeName', '',
      'buyerName', coalesce(nullif(trim(other.data->>'identity'), ''), other.username), 'buyerAccountId', other.id::text);
  end if;
  update public.site_states set data = jsonb_set(data, array['lots', _lot_id], lot || jsonb_build_object('updatedAt', t, 'approvedBy', 'Sang tên'))
    where key = 'lot_market' returning * into s;
  perform set_config('phh.bank_op', '', true);
  -- The page takes one clan per answer; when a lot moves between two clans it shows the receiving one and reloads the rest later.
  return jsonb_build_object('profile', public.phh_profile_payload(me), 'market', jsonb_build_object('data', s.data, 'version', s.version))
    || case when to_clan.id is not null then jsonb_build_object('clan', public.phh_clan_payload(to_clan))
            when from_clan.id is not null then jsonb_build_object('clan', public.phh_clan_payload(from_clan)) else '{}'::jsonb end;
end;
$function$;
