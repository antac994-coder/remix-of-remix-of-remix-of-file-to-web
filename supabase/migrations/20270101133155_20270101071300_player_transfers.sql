/*
# Phủ Hách Hòa — player-to-player rules, part 1/3 (migration 14 of 18)

1. New functions
- Guard lending: `phh_loans` (profiles.data.guardLoans keeps both sides: 'out', 'place',
  'in'), `guard_lend` (Tử sĩ never change master, Gia đinh never leave their place;
  Hộ vệ are posted elsewhere), `guard_recall` (the lender takes the guards back; those
  lost while on loan do not return).
- Offerings between players: `phh_items_add`, new table `phh_item_offers` (RLS on,
  revoked from web roles, no policies on purpose — only the item_* functions touch it),
  `phh_item_of` (a royal gift is not in the shop's price list and stays in the family),
  `item_send` (price 0 is a gift and moves at once; any other price becomes an offer),
  `item_offers`, `item_offer_close` (the buyer accepts or declines; the seller can only
  withdraw).

2. Security
- Helpers service_role only; player functions authenticated + service_role; everything
  revoked from PUBLIC/anon.

3. Notes
- Applied verbatim from the project's shipped migration set (part 1 of 3).
*/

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
