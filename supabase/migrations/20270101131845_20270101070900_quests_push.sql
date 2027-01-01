-- ===== Remaining quest admin + push functions (migration 10 of 18, final part) =====
CREATE FUNCTION public.quest_hint_reroll(_assignment_id uuid)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  qid uuid;
  picked public.profiles;
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  select a.quest_id into qid from public.quest_assignments a join public.quests q on q.id = a.quest_id
   where a.id = _assignment_id and a.status = 'declined' and a.decline_resolved_at is null and q.kind = 'hint'
   for update;
  if not found then raise exception 'unknown_assignment'; end if;
  select p.* into picked from public.profiles p
   where p.approved and not p.suspended
     and not exists (select 1 from public.quest_assignments a where a.quest_id = qid and a.user_id = p.id)
   order by random() limit 1;
  if not found then raise exception 'no_candidate'; end if;
  insert into public.quest_assignments (quest_id, user_id, source, assigned_by) values (qid, picked.id, 'random', auth.uid());
  update public.quest_assignments set decline_resolved_at = now() where id = _assignment_id;
  return jsonb_build_object('userId', picked.id, 'identity', coalesce(nullif(trim(picked.data->>'identity'), ''), picked.username));
end;
$function$;

CREATE FUNCTION public.quest_random_hint(_user_id uuid)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare qid uuid;
begin
  if not public.has_any_admin_perm(array['quests:manage', 'players:manage']) then raise exception 'not_allowed'; end if;
  if not exists (select 1 from public.profiles where id = _user_id and approved and not suspended) then
    raise exception 'unknown_player';
  end if;
  -- One draw at a time, so two players never get the same hint.
  perform pg_advisory_xact_lock(hashtext('phh-hint-pool'));
  select q.id into qid from public.quests q
   where q.kind = 'hint' and q.auto_assign
     and not exists (select 1 from public.quest_assignments a
       where a.quest_id = q.id and (a.status <> 'declined' or a.user_id = _user_id))
   order by random() limit 1 for update;
  if not found then return false; end if;
  insert into public.quest_assignments (quest_id, user_id, source, assigned_by) values (qid, _user_id, 'random', auth.uid());
  update public.quest_assignments set decline_resolved_at = now()
   where quest_id = qid and status = 'declined' and decline_resolved_at is null;
  return true;
end;
$function$;

-- Marks an accepted quest complete and pays its reward; the reward row makes a second payment impossible.
CREATE FUNCTION public.quest_complete(_assignment_id uuid)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  a public.quest_assignments;
  q public.quests;
  p public.profiles;
  tx text;
  note text;
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  select * into a from public.quest_assignments where id = _assignment_id for update;
  if not found then raise exception 'unknown_assignment'; end if;
  if a.status = 'completed' then raise exception 'already_completed'; end if;
  if a.status <> 'accepted' then raise exception 'not_accepted'; end if;
  select * into q from public.quests where id = a.quest_id;
  if q.reward_hk > 0 then tx := public.bank_tx_id('ptx'); end if;
  insert into public.quest_rewards (assignment_id, user_id, amount_hk, tx_id, paid_by)
  values (a.id, a.user_id, q.reward_hk, tx, auth.uid());
  update public.quest_assignments set status = 'completed', completed_at = now() where id = a.id;
  if q.reward_hk = 0 then return jsonb_build_object('rewardHK', 0); end if;
  note := 'Thưởng nhiệm vụ: ' || q.title;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles
     set data = public.bank_wallet_apply(data, 'hk', q.reward_hk, jsonb_build_object(
       'id', tx, 'time', public.bank_now(), 'currency', 'HK', 'amount', q.reward_hk,
       'category', 'Thưởng nhiệm vụ', 'type', 'Thưởng nhiệm vụ', 'reason', note, 'note', note))
   where id = a.user_id returning * into p;
  perform set_config('phh.bank_op', '', true);
  if p.id <> auth.uid() and not public.has_admin_perm('players:manage') then
    return jsonb_build_object('rewardHK', q.reward_hk);
  end if;
  return jsonb_build_object('rewardHK', q.reward_hk, 'profile', jsonb_build_object('id', p.id, 'username', p.username,
    'data', p.data, 'suspended', p.suspended, 'approved', p.approved, 'version', p.version));
end;
$function$;

-- ===== Thiết bị nhận thông báo =====
CREATE FUNCTION public.push_subscribe(_endpoint text, _p256dh text, _auth text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not exists (select 1 from public.profiles where id = auth.uid()) then
    raise exception 'not_allowed';
  end if;
  -- The server posts to this address, so only the browsers' own push services are accepted.
  if _endpoint is null or length(_endpoint) > 2000
     or _endpoint !~ '^https://([a-z0-9-]+\.)*(googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)/'
     or coalesce(_p256dh, '') !~ '^[A-Za-z0-9_=-]{60,120}$' or coalesce(_auth, '') !~ '^[A-Za-z0-9_=-]{16,40}$' then
    raise exception 'bad_subscription';
  end if;
  insert into public.push_subscriptions (user_id, endpoint, p256dh, auth) values (auth.uid(), _endpoint, _p256dh, _auth)
  on conflict (endpoint) do update
    set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, updated_at = now();
end;
$function$;

CREATE FUNCTION public.push_unsubscribe(_endpoint text)
 RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path TO 'public'
AS $function$
  delete from public.push_subscriptions where endpoint = _endpoint and user_id = auth.uid()
$function$;

REVOKE ALL ON FUNCTION public.quest_hint_reroll(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_hint_reroll(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_random_hint(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_random_hint(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_complete(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_complete(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.push_subscribe(text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.push_subscribe(text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.push_unsubscribe(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.push_unsubscribe(text) TO authenticated, service_role;
