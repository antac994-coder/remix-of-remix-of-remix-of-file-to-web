-- Player-to-player rules from the money and case-role documents: lending guards, gifting and reselling
-- offerings, the clan's gift chest, passing on land deeds, cases with an opening day, and case files.

-- ---------- Lending guards ----------
-- profiles.data.guardLoans keeps both sides: dir 'out' (lent to a person), 'place' (Hộ vệ posted elsewhere), 'in' (borrowed).
CREATE FUNCTION public.phh_loans(_data jsonb)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$ select case when jsonb_typeof(_data->'guardLoans') = 'array' then _data->'guardLoans' else '[]'::jsonb end $function$;

CREATE FUNCTION public.guard_lend(_unit text, _qty integer, _target text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  me public.profiles;
  other public.profiles;
  target text := left(trim(coalesce(_target, '')), 120);
  loan jsonb;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  -- Tử sĩ never change master and Gia đinh never leave their place.
  if _unit in ('tusi', 'giadinh') then raise exception 'guard_fixed'; end if;
  if _unit is null or _unit not in ('amve', 'thive', 'hove') then raise exception 'unknown_item'; end if;
  if _qty is null or _qty < 1 or _qty > 99 then raise exception 'bad_amount'; end if;
  if length(target) < 2 then raise exception 'bad_entry'; end if;
  -- Both rows in id order, so two loans in opposite directions cannot wait on each other.
  perform 1 from public.profiles where id = auth.uid() or (_unit <> 'hove' and username = lower(target)) order by id for update;
  select * into me from public.profiles where id = auth.uid();
  if coalesce((me.data->'protection'->>_unit)::numeric, 0) - coalesce((select sum((e->>'qty')::numeric)
      from jsonb_array_elements(public.phh_loans(me.data)) e where e->>'dir' = 'in' and e->>'unit' = _unit), 0) < _qty then
    raise exception 'item_not_in_bag';
  end if;
  loan := jsonb_build_object('id', public.bank_tx_id('grl'), 'time', public.bank_now(), 'unit', _unit, 'qty', _qty);
  if _unit <> 'hove' then
    select * into other from public.profiles where username = lower(target) and approved and not suspended;
    if not found or other.id = me.id then raise exception 'unknown_recipient'; end if;
  end if;
  perform set_config('phh.bank_op', '1', true);
  if _unit <> 'hove' then
    update public.profiles set data = public.phh_add_guard(data, _unit, _qty) || jsonb_build_object('guardLoans',
      jsonb_build_array(loan || jsonb_build_object('dir', 'in', 'who', me.username)) || public.phh_loans(data)) where id = other.id;
    loan := loan || jsonb_build_object('dir', 'out', 'who', other.username, 'whoId', other.id);
  else
    loan := loan || jsonb_build_object('dir', 'place', 'who', target);
  end if;
  update public.profiles set data = public.phh_add_guard(data, _unit, -_qty) || jsonb_build_object('guardLoans',
    jsonb_build_array(loan) || public.phh_loans(data)) where id = me.id returning * into me;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(me));
end;
$function$;

-- The lender takes the guards back; those lost while on loan do not return.
CREATE FUNCTION public.guard_recall(_id text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  me public.profiles;
  other public.profiles;
  loan jsonb;
  back integer;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  select e into loan from public.profiles p, jsonb_array_elements(public.phh_loans(p.data)) e
    where p.id = auth.uid() and e->>'id' = _id and e->>'dir' in ('out', 'place');
  if loan is null then raise exception 'unknown_target'; end if;
  perform 1 from public.profiles where id = auth.uid() or id::text = loan->>'whoId' order by id for update;
  select * into me from public.profiles where id = auth.uid();
  if not exists (select 1 from jsonb_array_elements(public.phh_loans(me.data)) e where e->>'id' = _id) then raise exception 'unknown_target'; end if;
  back := (loan->>'qty')::integer;
  perform set_config('phh.bank_op', '1', true);
  if loan ? 'whoId' then
    select * into other from public.profiles where id::text = loan->>'whoId';
    if found then
      back := greatest(0, least(back, coalesce((other.data->'protection'->>(loan->>'unit'))::numeric, 0)))::integer;
      update public.profiles set data = public.phh_add_guard(data, loan->>'unit', -back) || jsonb_build_object('guardLoans',
        coalesce((select jsonb_agg(e.value order by e.ord) from jsonb_array_elements(public.phh_loans(data)) with ordinality e(value, ord)
          where e.value->>'id' is distinct from _id), '[]'::jsonb)) where id = other.id;
    end if;
  end if;
  update public.profiles set data = public.phh_add_guard(data, loan->>'unit', back) || jsonb_build_object('guardLoans',
    coalesce((select jsonb_agg(e.value order by e.ord) from jsonb_array_elements(public.phh_loans(data)) with ordinality e(value, ord)
      where e.value->>'id' is distinct from _id), '[]'::jsonb)) where id = me.id returning * into me;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(me));
end;
$function$;

-- ---------- Offerings: gifts, sales between players, the clan's chest ----------
-- Adds (or takes, when _qty is negative) one kind of item in a list of {name, grp, cd, hb, qty}.
CREATE FUNCTION public.phh_items_add(_list jsonb, _item jsonb, _qty integer)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  with bag as (select case when jsonb_typeof(_list) = 'array' then _list else '[]'::jsonb end as v),
  merged as (
    select case when exists (select 1 from bag, jsonb_array_elements(bag.v) e where e->>'name' = _item->>'name')
      then bag.v else bag.v || jsonb_build_array((_item - 'qty') || '{"qty":0}'::jsonb) end as v from bag)
  select coalesce(jsonb_agg(case when e.value->>'name' = _item->>'name'
      then e.value || jsonb_build_object('qty', coalesce((e.value->>'qty')::integer, 0) + _qty) else e.value end order by e.ord)
    filter (where not (e.value->>'name' = _item->>'name' and coalesce((e.value->>'qty')::integer, 0) + _qty <= 0)), '[]'::jsonb)
    from merged, jsonb_array_elements(merged.v) with ordinality e(value, ord)
$function$;

-- A sale waits here with the goods already out of the seller's chest, until the buyer answers or the seller withdraws it.
CREATE TABLE public.phh_item_offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  buyer_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  item jsonb NOT NULL,
  qty integer NOT NULL CHECK (qty > 0),
  price integer NOT NULL CHECK (price > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX phh_item_offers_seller_idx ON public.phh_item_offers (seller_id);
CREATE INDEX phh_item_offers_buyer_idx ON public.phh_item_offers (buyer_id);
-- No policies on purpose: only the item_* functions read or write this table.
REVOKE ALL ON public.phh_item_offers FROM anon, authenticated;
GRANT ALL ON public.phh_item_offers TO service_role;
ALTER TABLE public.phh_item_offers ENABLE ROW LEVEL SECURITY;

-- Finds an item the caller may pass on; a royal gift is not in the shop's price list and stays in the family.
CREATE FUNCTION public.phh_item_of(_data jsonb, _name text, _qty integer)
 RETURNS jsonb LANGUAGE plpgsql STABLE SET search_path TO 'public'
AS $function$
declare
  item jsonb;
begin
  if _qty is null or _qty < 1 or _qty > 999 then raise exception 'bad_amount'; end if;
  select e into item from jsonb_array_elements(case when jsonb_typeof(_data->'trapLe') = 'array' then _data->'trapLe' else '[]'::jsonb end) e
    where e->>'name' = _name limit 1;
  if item is null or coalesce((item->>'qty')::integer, 0) < _qty then raise exception 'item_not_in_bag'; end if;
  if not exists (select 1 from public.bank_offering_price(_name) x where x.hb is not null) then raise exception 'heirloom'; end if;
  return item;
end;
$function$;

-- Price 0 is a gift and moves at once; any other price becomes an offer the buyer must accept.
CREATE FUNCTION public.item_send(_name text, _qty integer, _username text, _price integer)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  me public.profiles;
  other public.profiles;
  item jsonb;
  t text := public.bank_now();
  label text := _name || ' × ' || _qty;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _price is null or _price < 0 or _price > 100000000 then raise exception 'bad_amount'; end if;
  perform 1 from public.profiles where id = auth.uid() or username = lower(trim(_username)) order by id for update;
  select * into me from public.profiles where id = auth.uid();
  select * into other from public.profiles where username = lower(trim(_username)) and approved and not suspended;
  if not found or other.id = me.id then raise exception 'unknown_recipient'; end if;
  item := public.phh_item_of(me.data, _name, _qty);
  if _price > 0 and (select count(*) from public.phh_item_offers where seller_id = me.id) >= 20 then raise exception 'too_many_pending'; end if;
  perform set_config('phh.bank_op', '1', true);
  if _price > 0 then
    insert into public.phh_item_offers (seller_id, buyer_id, item, qty, price) values (me.id, other.id, item - 'qty', _qty, _price);
    update public.profiles set data = jsonb_set(data, '{trapLe}', public.phh_items_add(data->'trapLe', item, -_qty)) where id = me.id returning * into me;
  else
    update public.profiles set data = public.bank_wallet_apply(jsonb_set(data, '{trapLe}', public.phh_items_add(data->'trapLe', item, _qty)), 'hb', 0,
      jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', 0, 'category', 'Nhận lễ vật',
        'reason', me.username || ' tặng ' || label)) where id = other.id;
    update public.profiles set data = public.bank_wallet_apply(jsonb_set(data, '{trapLe}', public.phh_items_add(data->'trapLe', item, -_qty)), 'hb', 0,
      jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', 0, 'category', 'Tặng lễ vật',
        'reason', 'Tặng ' || other.username || ' ' || label)) where id = me.id returning * into me;
  end if;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(me));
end;
$function$;

CREATE FUNCTION public.item_offers()
 RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select coalesce(jsonb_agg(jsonb_build_object('id', o.id, 'name', o.item->>'name', 'cd', o.item->'cd', 'qty', o.qty, 'price', o.price,
      'mine', o.seller_id = auth.uid(), 'seller', s.username, 'buyer', b.username) order by o.created_at desc), '[]'::jsonb)
    from public.phh_item_offers o join public.profiles s on s.id = o.seller_id join public.profiles b on b.id = o.buyer_id
   where auth.uid() in (o.seller_id, o.buyer_id) and public.is_active_player()
$function$;

-- The buyer accepts or declines; the seller can only withdraw.
CREATE FUNCTION public.item_offer_close(_id uuid, _accept boolean)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  o public.phh_item_offers;
  me public.profiles;
  seller public.profiles;
  buyer public.profiles;
  t text := public.bank_now();
  label text;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  select * into o from public.phh_item_offers where id = _id;
  if not found or auth.uid() not in (o.seller_id, o.buyer_id) then raise exception 'unknown_target'; end if;
  perform 1 from public.profiles where id in (o.seller_id, o.buyer_id) order by id for update;
  delete from public.phh_item_offers where id = _id returning * into o;
  if not found then raise exception 'unknown_target'; end if;
  label := (o.item->>'name') || ' × ' || o.qty;
  perform set_config('phh.bank_op', '1', true);
  if coalesce(_accept, false) then
    if auth.uid() <> o.buyer_id then raise exception 'not_allowed'; end if;
    select * into buyer from public.profiles where id = o.buyer_id;
    select * into seller from public.profiles where id = o.seller_id;
    if coalesce((buyer.data->'assets'->>'hb')::numeric, 0) < o.price then raise exception 'insufficient_funds'; end if;
    update public.profiles set data = public.bank_wallet_apply(data, 'hb', o.price, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
      'currency', 'HB', 'amount', o.price, 'category', 'Bán lễ vật', 'reason', 'Bán ' || label || ' cho ' || buyer.username)) where id = seller.id;
    update public.profiles set data = public.bank_wallet_apply(jsonb_set(data, '{trapLe}', public.phh_items_add(data->'trapLe', o.item, o.qty)), 'hb', -o.price,
      jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', -o.price, 'category', 'Mua lễ vật',
        'reason', 'Mua ' || label || ' của ' || seller.username)) where id = buyer.id;
  else
    update public.profiles set data = jsonb_set(data, '{trapLe}', public.phh_items_add(data->'trapLe', o.item, o.qty)) where id = o.seller_id;
  end if;
  perform set_config('phh.bank_op', '', true);
  select * into me from public.profiles where id = auth.uid();
  return jsonb_build_object('profile', public.phh_profile_payload(me));
end;
$function$;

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

-- ---------- Cases ----------
-- Opened by staff. The players see the public title; clue_case ties it to the hidden clue set and stays with staff.
CREATE TABLE public.phh_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  clue_case text,
  opened_on date NOT NULL,
  closed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX phh_cases_clue_case_idx ON public.phh_cases (clue_case) WHERE clue_case IS NOT NULL;
-- No policies on purpose: only the case_* functions read or write this table.
REVOKE ALL ON public.phh_cases FROM anon, authenticated;
GRANT ALL ON public.phh_cases TO service_role;
ALTER TABLE public.phh_cases ENABLE ROW LEVEL SECURITY;

-- A clue marked "Ngày 2 - Ngày 5" lives on those days of its case; one whose case has no opening day is not limited.
CREATE FUNCTION public.phh_clue_open(_clue jsonb)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select coalesce((
    select not c.closed and d.today >= c.opened_on and (w.r is null
        or d.today between c.opened_on + (w.r[1]::integer - 1) and c.opened_on + (w.r[2]::integer - 1))
      from public.phh_cases c,
        (select (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date as today) d,
        (select regexp_match(coalesce(_clue->>'time', ''), 'Ngày\s*(\d{1,3})\s*-\s*Ngày\s*(\d{1,3})') as r) w
     where c.clue_case = _clue->>'case'), true)
$function$;

CREATE FUNCTION public.case_list()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  staff boolean := public.has_any_admin_perm(array['matvong:clues', 'matvong:deduction']);
  today date := (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date;
begin
  if not (staff or public.is_active_player()) then raise exception 'not_allowed'; end if;
  return jsonb_build_object('staff', staff, 'today', today,
    'cases', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'title', c.title, 'openedOn', c.opened_on, 'closed', c.closed,
        'used', (select count(*) from public.site_states s, jsonb_array_elements(case when jsonb_typeof(s.data->'deductions') = 'array' then s.data->'deductions' else '[]'::jsonb end) e
          where s.key = 'admin_state' and e->>'userId' = auth.uid()::text and e->>'caseId' = c.id::text))
        || case when staff then jsonb_build_object('clueCase', c.clue_case) else '{}'::jsonb end order by c.opened_on desc, c.created_at desc)
      from public.phh_cases c where staff or (not c.closed and c.opened_on <= today)), '[]'::jsonb))
    || case when staff then jsonb_build_object('clueCases', coalesce((select jsonb_agg(distinct l.data->>'case') from public.phh_clues_live(true) l
      where coalesce(l.data->>'case', '') <> ''), '[]'::jsonb)) else '{}'::jsonb end;
end;
$function$;

CREATE FUNCTION public.case_save(_id uuid, _title text, _clue_case text, _opened_on date, _closed boolean)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  clue text := nullif(trim(coalesce(_clue_case, '')), '');
begin
  if auth.uid() is null or not public.has_any_admin_perm(array['matvong:clues', 'matvong:deduction']) then raise exception 'not_allowed'; end if;
  if length(trim(coalesce(_title, ''))) < 3 or length(_title) > 160 or _opened_on is null then raise exception 'bad_entry'; end if;
  if clue is not null and exists (select 1 from public.phh_cases where clue_case = clue and id is distinct from _id) then raise exception 'case_taken'; end if;
  if _id is null then
    insert into public.phh_cases (title, clue_case, opened_on, closed) values (trim(_title), clue, _opened_on, coalesce(_closed, false));
  else
    update public.phh_cases set title = trim(_title), clue_case = clue, opened_on = _opened_on, closed = coalesce(_closed, false) where id = _id;
    if not found then raise exception 'unknown_target'; end if;
  end if;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Mật Vọng', 'action', case when _id is null then 'Mở vụ án' else 'Sửa vụ án' end, 'detail', trim(_title))));
  return public.case_list();
end;
$function$;

CREATE OR REPLACE FUNCTION public.phh_clues_live(_all boolean)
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
     and (_all or public.phh_clue_open(m.data))
     and (_all or coalesce((select doc.d->>'showPhuBac' from doc), '') = 'true'
          or lower(concat_ws(' ', m.data->>'case', m.data->>'kw', m.data->>'box', m.data->>'text'))
             !~ '(phủ bạc|vụ án 3|tiền giả|sinh kim)')
$function$;

-- One player sends at most two files per case, each with the link to their clue summary post; the weekly two still apply.
CREATE FUNCTION public.matvong_submit_case(_case_id uuid, _link text, _clues text, _content text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  remaining integer;
  item jsonb;
  doc jsonb;
  next_doc jsonb;
  state_version integer;
  stored_profile jsonb;
  valid_clue boolean;
  v_case public.phh_cases;
  link text := trim(coalesce(_link, ''));
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.data->>'route' = 'Chính tuyến') then raise exception 'main_route_only'; end if;
  if link !~* '^https?://[^\s<>"'']+$' or length(link) > 500 then raise exception 'bad_link'; end if;
  if coalesce(trim(_content), '') = '' or length(coalesce(_clues, '')) > 300 or length(_content) > 8000 then raise exception 'bad_entry'; end if;
  select * into v_case from public.phh_cases where id = _case_id and not closed and opened_on <= (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date;
  if not found then raise exception 'case_closed'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  begin remaining := coalesce(nullif(state->'quotas'->>'deduction', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining < 1 then raise exception 'quota_exhausted'; end if;
  state := jsonb_set(state, '{quotas,deduction}', to_jsonb(remaining - 1), true);
  valid_clue := coalesce(trim(_clues), '') <> '';
  item := jsonb_build_object('id', 'DD-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'title', v_case.title, 'caseId', v_case.id, 'link', link, 'score', 0, 'rewardHK', 0, 'validClue', valid_clue, 'status', case when valid_clue then 'Chờ xác nhận' else 'Đã hủy' end, 'note', left(case when valid_clue then 'Manh mối: ' || trim(_clues) || ' | ' else '' end || trim(_content), 220), 'content', trim(_content), 'clues', trim(coalesce(_clues, '')), 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  if (select count(*) from jsonb_array_elements(case when jsonb_typeof(doc->'deductions') = 'array' then doc->'deductions' else '[]'::jsonb end) e
      where e->>'userId' = player.id::text and e->>'caseId' = v_case.id::text) >= 2 then raise exception 'case_quota'; end if;
  next_doc := jsonb_set(doc, '{deductions}', jsonb_build_array(item) || case when jsonb_typeof(doc->'deductions') = 'array' then doc->'deductions' else '[]'::jsonb end, true);
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version));
end;
$function$;

-- A "Thế gia vọng tộc" rumor reaches 15 people drawn at random from the Đại tộc and Trung tộc; the same 15 every time it is read.
CREATE FUNCTION public.phh_rumor_reaches(_rumor_id text, _username text)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select _username in (
    select p.username from public.profiles p
     where p.approved and not p.suspended
       and exists (select 1 from public.clans c where c.data->>'tier' in ('Đại tộc', 'Trung tộc') and public.phh_in_clan(c.data, p.username))
     order by md5(coalesce(_rumor_id, '') || p.id::text) limit 15)
$function$;

CREATE OR REPLACE FUNCTION public.phh_admin_state_view(_doc jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  doc jsonb := case when jsonb_typeof(_doc) = 'object' then _doc else '{}'::jsonb end;
  result jsonb := '{}'::jsonb;
  k text;
  ident text;
  fac text;
  uname text;
begin
  if auth.uid() is not null and public.is_admin_member() then return doc; end if;
  foreach k in array array['lastReset','showPhuBac','deductions','traceActions'] loop
    if k in ('deductions','traceActions') then
      -- A player gets only their own requests.
      result := result || jsonb_build_object(k, coalesce((
        select jsonb_agg(e.value order by e.ord) from jsonb_array_elements(
          case when jsonb_typeof(doc->k) = 'array' then doc->k else '[]'::jsonb end) with ordinality e(value, ord)
         where e.value->>'userId' = auth.uid()::text), '[]'::jsonb));
    elsif doc ? k then result := result || jsonb_build_object(k, doc->k); end if;
  end loop;
  select p.data->>'faction', p.username into fac, uname
    from public.profiles p where p.id = auth.uid() and p.approved and not p.suspended;
  -- Published rumors, without who spread them; the author still sees their own request.
  result := result || jsonb_build_object('rumors', coalesce((
    select jsonb_agg(case when e.value->>'userId' = auth.uid()::text then e.value else e.value - 'author' - 'userId' - 'overstep' end order by e.ord)
      from jsonb_array_elements(case when jsonb_typeof(doc->'rumors') = 'array' then doc->'rumors' else '[]'::jsonb end) with ordinality e(value, ord)
     where e.value->>'userId' = auth.uid()::text or (e.value->>'status' = 'Đã duyệt' and case e.value->>'scope'
         when 'Hậu cung' then fac = 'Hậu cung' when 'Quan trường' then fac = 'Quan lại'
         when 'Thế gia vọng tộc' then coalesce(public.phh_rumor_reaches(e.value->>'id', uname), false) else true end)), '[]'::jsonb));
  if auth.uid() is not null then
    select lower(trim(coalesce(p.data->>'identity', ''))) into ident
      from public.profiles p where p.id = auth.uid() and p.approved and not p.suspended;
    if ident is not null and length(ident) >= 3 then
      if jsonb_typeof(doc->'mtadProfiles') = 'array' then
        result := result || jsonb_build_object('mtadProfiles', coalesce((
          select jsonb_agg(e) from jsonb_array_elements(doc->'mtadProfiles') e
          where position(ident in lower(coalesce(e->>'name', ''))) > 0), '[]'::jsonb));
      end if;
      if jsonb_typeof(doc->'cgcQuests') = 'array' then
        result := result || jsonb_build_object('cgcQuests', coalesce((
          select jsonb_agg(e) from jsonb_array_elements(doc->'cgcQuests') e
          where position(ident in lower(coalesce(e->>'ocName', ''))) > 0), '[]'::jsonb));
      end if;
    end if;
  end if;
  return result;
end;
$function$;

CREATE OR REPLACE FUNCTION public.profiles_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  note jsonb;
  guarded text[] := array['assets', 'transactions', 'trapLe', 'protection', 'weekly', 'starterGiven', 'stipendWeek', 'assassins', 'assassinOrders', 'vouchers', 'meritClaims', 'riteUnlocked', 'guardLoans'];
begin
  new.id := old.id;
  new.created_at := old.created_at;
  if auth.uid() is not null and not public.has_admin_perm('players:manage')
     and coalesce(current_setting('phh.admin_op', true), '') <> '1' then
    new.username := old.username;
    new.suspended := old.suspended;
    new.approved := old.approved;
    if coalesce(current_setting('phh.bank_op', true), '') <> '1' then
      -- Once approved, the route decides who may use the clue system, so staff own it.
      if old.approved then guarded := guarded || array['route', 'faction']; end if;
      note := public.bank_pick(new.data->'protection', array['locationNote', 'targets']);
      new.data := (case when jsonb_typeof(new.data) = 'object' then new.data else '{}'::jsonb end - guarded)
        || public.bank_pick(old.data, guarded);
      if note <> '{}'::jsonb then
        new.data := jsonb_set(new.data, '{protection}', coalesce(new.data->'protection', '{}'::jsonb) || note);
      end if;
    end if;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;

-- The old free-title submission is replaced by matvong_submit_case.
REVOKE ALL ON FUNCTION public.matvong_submit_deduction(text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_loans(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_loans(jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.guard_lend(text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.guard_lend(text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.guard_recall(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.guard_recall(text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_items_add(jsonb, jsonb, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_items_add(jsonb, jsonb, integer) TO service_role;
REVOKE ALL ON FUNCTION public.phh_item_of(jsonb, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_item_of(jsonb, text, integer) TO service_role;
REVOKE ALL ON FUNCTION public.item_send(text, integer, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.item_send(text, integer, text, integer) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.item_offers() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.item_offers() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.item_offer_close(uuid, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.item_offer_close(uuid, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_stock_log(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_stock_log(jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.item_to_clan(text, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.item_to_clan(text, text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.clan_item_request(text, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_item_request(text, text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.clan_item_decide(text, text, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_item_decide(text, text, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.deed_transfer(text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.deed_transfer(text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_clue_open(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_clue_open(jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.case_list() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.case_list() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.case_save(uuid, text, text, date, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.case_save(uuid, text, text, date, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_submit_case(uuid, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_submit_case(uuid, text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_rumor_reaches(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_rumor_reaches(text, text) TO service_role;
