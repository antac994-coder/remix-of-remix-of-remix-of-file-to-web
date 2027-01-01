/*
# Phủ Hách Hòa — clan member deposit (migration 8 of 18)

1. Purpose
- Opens treasury contributions to every clan member: any member of the clan may contribute
  from their own wallet, not only the head or manager.

2. Changed functions
- `bank_clan_deposit(text, integer, text)`: same deposit flow, but the membership check is
  now `is_clan_member` instead of `is_clan_manager`.

3. Security
- No grant or policy changes; the function keeps its SECURITY DEFINER definition.

4. Notes
- Applied verbatim from the project's shipped migration set; safe to re-run (CREATE OR REPLACE).
- Re-applied under the same filename after a transcription typo was caught by validation.
*/

CREATE OR REPLACE FUNCTION public.bank_clan_deposit(_clan_id text, _amount integer, _note text)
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
  note text := left(coalesce(nullif(trim(_note), ''), 'Thành viên góp quỹ gia tộc'), 300);
  balance numeric;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  if not admin and not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _amount is null or _amount <= 0 or _amount > 1000000000 then raise exception 'bad_amount'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  -- Every member of the clan may contribute from their own wallet.
  if not admin and not public.is_clan_member(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  select * into p from public.profiles where id = uid for update;
  if not found then raise exception 'not_allowed'; end if;
  if coalesce((p.data->'assets'->>'hb')::numeric, 0) < _amount then raise exception 'insufficient_funds'; end if;

  perform set_config('phh.bank_op', '1', true);
  update public.profiles
     set data = public.bank_wallet_apply(data, 'hb', -_amount, jsonb_build_object(
       'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', -_amount,
       'category', 'Góp quỹ gia tộc', 'type', 'Góp quỹ gia tộc',
       'reason', 'Góp quỹ ' || coalesce(c.data->>'name', '') || ': ' || note,
       'note', 'Góp quỹ ' || coalesce(c.data->>'name', '') || ': ' || note))
   where id = uid
   returning * into p;

  balance := coalesce((c.data->>'balanceHB')::numeric, 0) + _amount;
  update public.clans
     set data = jsonb_set(
       jsonb_set(data, '{balanceHB}', to_jsonb(balance)),
       '{transactions}',
       jsonb_build_array(jsonb_build_object(
         'id', public.bank_tx_id('tx'), 'time', t, 'type', 'deposit', 'amount', _amount,
         'balanceAfter', balance, 'actor', p.username, 'note', note || ' (trừ ví cá nhân)'))
       || coalesce(case when jsonb_typeof(data->'transactions') = 'array' then data->'transactions' end, '[]'::jsonb))
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object(
    'profile', jsonb_build_object('id', p.id, 'username', p.username, 'data', p.data,
      'suspended', p.suspended, 'approved', p.approved, 'version', p.version),
    'clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
end;
$function$;
