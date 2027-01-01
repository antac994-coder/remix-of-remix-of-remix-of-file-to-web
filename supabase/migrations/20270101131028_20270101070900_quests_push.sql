-- ===== QTV =====
CREATE FUNCTION public.quest_admin_overview()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  return jsonb_build_object(
    'quests', coalesce((select jsonb_agg(jsonb_build_object(
        'id', q.id, 'title', q.title, 'content', q.content, 'kind', q.kind, 'rewardHK', q.reward_hk,
        'auto', q.auto_assign, 'createdAt', q.created_at) order by q.created_at desc, q.id) from public.quests q), '[]'::jsonb),
    'players', coalesce((select jsonb_agg(jsonb_build_object(
        'id', p.id, 'username', p.username,
        'identity', coalesce(nullif(trim(p.data->>'identity'), ''), p.username),
        'faction', coalesce(p.data->>'faction', ''),
        'canReceive', p.approved and not p.suspended,
        'push', exists (select 1 from public.push_subscriptions s where s.user_id = p.id)) order by p.username)
      from public.profiles p), '[]'::jsonb),
    'assignments', coalesce((select jsonb_agg(jsonb_build_object(
        'id', a.id, 'questId', a.quest_id, 'userId', a.user_id, 'status', a.status, 'source', a.source,
        'assignedAt', a.assigned_at, 'respondedAt', a.responded_at, 'completedAt', a.completed_at,
        'declineOpen', a.status = 'declined' and a.decline_resolved_at is null) order by a.assigned_at desc, a.id)
      from public.quest_assignments a), '[]'::jsonb));
end;
$function$;

CREATE FUNCTION public.quest_send(_quest_id uuid, _user_ids uuid[])
 RETURNS uuid[] LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  ids uuid[] := coalesce(_user_ids, '{}');
  sent uuid[];
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  perform 1 from public.quests where id = _quest_id for update;
  if not found then raise exception 'unknown_quest'; end if;
  if exists (select 1 from unnest(ids) u where not exists (
      select 1 from public.profiles p where p.id = u and p.approved and not p.suspended)) then
    raise exception 'unknown_player';
  end if;
  with added as (
    insert into public.quest_assignments (quest_id, user_id, source, assigned_by)
    select distinct _quest_id, u, 'manual', auth.uid() from unnest(ids) u
    on conflict (quest_id, user_id) where status <> 'declined' do nothing
    returning user_id)
  select coalesce(array_agg(user_id), '{}') into sent from added;
  -- A declined hint handed on by hand needs no further action.
  if cardinality(sent) > 0 then
    update public.quest_assignments set decline_resolved_at = now()
     where quest_id = _quest_id and status = 'declined' and decline_resolved_at is null;
  end if;
  return sent;
end;
$function$;

CREATE FUNCTION public.quest_create(_title text, _content text, _kind text, _reward integer, _auto boolean, _user_ids uuid[])
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  t text := trim(coalesce(_title, ''));
  c text := trim(coalesce(_content, ''));
  qid uuid;
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  if t = '' or length(t) > 160 or c = '' or length(c) > 6000
     or _kind is null or _kind not in ('main', 'side', 'hint') then raise exception 'bad_quest'; end if;
  if _reward is null or _reward < 0 or _reward > 1000000 then raise exception 'bad_amount'; end if;
  insert into public.quests (title, content, kind, reward_hk, auto_assign, created_by)
  values (t, c, _kind, _reward, coalesce(_auto, false) and _kind <> 'side', auth.uid()) returning id into qid;
  return jsonb_build_object('id', qid, 'sent', to_jsonb(public.quest_send(qid, _user_ids)));
end;
$function$;

CREATE FUNCTION public.quest_set_auto(_quest_id uuid, _auto boolean)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  update public.quests set auto_assign = coalesce(_auto, false) where id = _quest_id and kind <> 'side';
  if not found then raise exception 'unknown_quest'; end if;
end;
$function$;

CREATE FUNCTION public.quest_delete(_quest_id uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  perform 1 from public.quests where id = _quest_id for update;
  if not found then raise exception 'unknown_quest'; end if;
  perform 1 from public.quest_assignments where quest_id = _quest_id for update;
  if exists (select 1 from public.quest_assignments where quest_id = _quest_id and status = 'completed') then
    raise exception 'quest_has_rewards';
  end if;
  delete from public.quests where id = _quest_id;
end;
$function$;

CREATE FUNCTION public.quest_withdraw(_assignment_id uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  delete from public.quest_assignments where id = _assignment_id and status in ('pending', 'accepted');
  if not found then raise exception 'unknown_assignment'; end if;
end;
$function$;

CREATE FUNCTION public.quest_decline_dismiss(_assignment_id uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  update public.quest_assignments set decline_resolved_at = now()
   where id = _assignment_id and status = 'declined' and decline_resolved_at is null;
  if not found then raise exception 'unknown_assignment'; end if;
end;
$function$;

REVOKE ALL ON FUNCTION public.quest_admin_overview() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_admin_overview() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_send(uuid, uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_send(uuid, uuid[]) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_create(text, text, text, integer, boolean, uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_create(text, text, text, integer, boolean, uuid[]) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_set_auto(uuid, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_set_auto(uuid, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_delete(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_delete(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_withdraw(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_withdraw(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_decline_dismiss(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_decline_dismiss(uuid) TO authenticated, service_role;
