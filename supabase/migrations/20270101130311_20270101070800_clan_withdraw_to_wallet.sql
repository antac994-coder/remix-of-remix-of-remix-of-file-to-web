/*
# Phủ Hách Hòa — clan withdraw to wallet (migration 9 of 18)

1. Purpose
- Adds the "withdraw" request kind: an approved withdrawal pays the amount from the clan
  treasury into the requester's own wallet.

2. Changed functions
- `bank_clan_request(...)`: accepts `_kind = 'withdraw'` in addition to 'add'/'sub'.
- `bank_clan_decide(...)`: on approving a 'withdraw' request, locks the requester's profile
  row, credits their wallet (via `bank_wallet_apply`) and records the treasury payout.

3. Security
- No grant or policy changes; both functions keep their SECURITY DEFINER definition and
  existing EXECUTE grants.

4. Notes
- Applied verbatim from the project's shipped migration set; safe to re-run (CREATE OR REPLACE).
*/

CREATE OR REPLACE FUNCTION public.bank_clan_request(_clan_id text, _kind text, _amount integer, _item text, _category text, _vendor text, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  p public.profiles;
  c public.clans;
  t text := public.bank_now();
  item text := left(trim(coalesce(_item, '')), 200);
  invoices jsonb;
  inv jsonb;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  if not admin and not public.is_active_player() then raise exception 'not_allowed'; end if;
  -- 'withdraw' pays the approved amount into the requester's own wallet.
  if _kind is null or _kind not in ('add', 'sub', 'withdraw') or item = '' then raise exception 'bad_request'; end if;
  if _amount is null or _amount <= 0 or _amount > 1000000000 then raise exception 'bad_amount'; end if;
  select * into p from public.profiles where id = uid;
  if not found then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not admin and not public.is_clan_member(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  invoices := case when jsonb_typeof(c.data->'invoices') = 'array' then c.data->'invoices' else '[]'::jsonb end;
  if (select count(*) from jsonb_array_elements(invoices) e
       where e->>'status' = 'pending' and e->>'requesterId' = uid::text) >= 20 then
    raise exception 'too_many_pending';
  end if;
  inv := jsonb_build_object(
    'id', public.bank_tx_id('inv'),
    'code', 'HD-' || lpad((jsonb_array_length(invoices) + 1)::text, 2, '0'),
    'time', t, 'kind', _kind, 'requester', p.username, 'requesterId', uid::text,
    'item', item,
    'vendor', left(trim(coalesce(_vendor, '')), 80),
    'category', left(trim(coalesce(_category, '')), 80),
    'amount', _amount,
    'note', left(trim(coalesce(_note, '')), 300))
    || jsonb_build_object('status', 'pending', 'decidedBy', '', 'decidedAt', '', 'decisionNote', '');

  perform set_config('phh.bank_op', '1', true);
  update public.clans
     set data = jsonb_set(data, '{invoices}', jsonb_build_array(inv) || invoices)
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
end;
$function$;

CREATE OR REPLACE FUNCTION public.bank_clan_decide(_clan_id text, _invoice_id text, _approve boolean, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  p public.profiles;
  rp public.profiles;
  c public.clans;
  t text := public.bank_now();
  idx integer;
  inv jsonb;
  kind text;
  amount numeric;
  balance numeric;
  tx jsonb;
  result jsonb;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  select * into p from public.profiles where id = uid;
  if not found then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not admin and not public.is_clan_manager(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;

  select (e.ord - 1)::integer, e.value into idx, inv
    from jsonb_array_elements(
      case when jsonb_typeof(c.data->'invoices') = 'array' then c.data->'invoices' else '[]'::jsonb end
    ) with ordinality as e(value, ord)
   where e.value->>'id' = _invoice_id
   limit 1;
  if inv is null or inv->>'status' is distinct from 'pending' then raise exception 'invoice_not_pending'; end if;

  if not coalesce(_approve, false) then
    perform set_config('phh.bank_op', '1', true);
    update public.clans
       set data = jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
         'status', 'rejected', 'decidedBy', p.username, 'decidedAt', t,
         'decisionNote', left(trim(coalesce(_note, '')), 300)))
     where id = _clan_id
     returning * into c;
    perform set_config('phh.bank_op', '', true);
    return jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
  end if;

  kind := coalesce(nullif(inv->>'kind', ''), 'sub');
  amount := round(coalesce((inv->>'amount')::numeric, 0));
  if amount <= 0 then raise exception 'bad_amount'; end if;
  balance := coalesce((c.data->>'balanceHB')::numeric, 0);

  if kind = 'add' then
    balance := balance + amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'add', 'amount', amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt đề nghị cộng quỹ ' || coalesce(inv->>'code', '') || ' của ' || coalesce(inv->>'requester', '') || ' — ' || coalesce(inv->>'item', ''));
  elsif kind = 'withdraw' then
    if amount > balance then raise exception 'insufficient_funds'; end if;
    -- The approved amount leaves the fund and lands in the requester's own wallet.
    select * into rp from public.profiles where id::text = inv->>'requesterId' for update;
    if not found then raise exception 'not_allowed'; end if;
    balance := balance - amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'invoice_paid', 'amount', -amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt rút quỹ ' || coalesce(inv->>'code', '') || ' về ví của ' || rp.username || ' — ' || coalesce(inv->>'item', ''));
  else
    if amount > balance then raise exception 'insufficient_funds'; end if;
    balance := balance - amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'invoice_paid', 'amount', -amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt đề nghị trừ quỹ ' || coalesce(inv->>'code', '') || ' của ' || coalesce(inv->>'requester', '') || ' — ' || coalesce(inv->>'item', ''));
  end if;

  perform set_config('phh.bank_op', '1', true);
  if kind = 'withdraw' then
    update public.profiles
       set data = public.bank_wallet_apply(data, 'hb', amount, jsonb_build_object(
         'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', amount,
         'category', 'Rút quỹ gia tộc', 'type', 'Rút quỹ gia tộc',
         'reason', 'Rút quỹ ' || coalesce(c.data->>'name', '') || ': ' || coalesce(inv->>'item', ''),
         'note', 'Rút quỹ ' || coalesce(c.data->>'name', '') || ': ' || coalesce(inv->>'item', '')))
     where id = rp.id
     returning * into rp;
  end if;
  update public.clans
     set data = jsonb_set(
       jsonb_set(
         jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
           'status', 'paid', 'decidedBy', p.username, 'decidedAt', t,
           'decisionNote', case when kind = 'add' then 'Đã duyệt cộng vào công quỹ'
                                when kind = 'withdraw' then 'Đã duyệt, tiền đã về ví người rút'
                                else 'Đã duyệt chi từ công quỹ' end)),
         '{balanceHB}', to_jsonb(balance)),
       '{transactions}',
       jsonb_build_array(tx)
       || coalesce(case when jsonb_typeof(data->'transactions') = 'array' then data->'transactions' end, '[]'::jsonb))
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  result := jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
  if kind = 'withdraw' and rp.id = uid then
    result := result || jsonb_build_object('profile', jsonb_build_object('id', rp.id, 'username', rp.username, 'data', rp.data,
      'suspended', rp.suspended, 'approved', rp.approved, 'version', rp.version));
  end if;
  return result;
end;
$function$;
