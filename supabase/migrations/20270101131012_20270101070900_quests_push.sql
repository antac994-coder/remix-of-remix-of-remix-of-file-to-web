-- ===== Tự giao nhiệm vụ chính khi hồ sơ được duyệt =====
CREATE FUNCTION public.phh_assign_auto_quests()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  insert into public.quest_assignments (quest_id, user_id, source, assigned_by)
  select q.id, new.id, 'auto', auth.uid() from public.quests q
   where q.kind = 'main' and q.auto_assign
     and not exists (select 1 from public.quest_assignments a where a.quest_id = q.id and a.user_id = new.id);
  return null;
end;
$function$;
REVOKE ALL ON FUNCTION public.phh_assign_auto_quests() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER profiles_auto_quests AFTER UPDATE ON public.profiles
  FOR EACH ROW WHEN (new.approved AND NOT old.approved) EXECUTE FUNCTION public.phh_assign_auto_quests();

-- ===== Người chơi =====
CREATE FUNCTION public.quest_my_list()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null then raise exception 'not_allowed'; end if;
  if not public.is_active_player() then return '{"active": false, "items": []}'::jsonb; end if;
  return jsonb_build_object('active', true, 'items', coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', a.id, 'kind', q.kind, 'status', a.status, 'rewardHK', q.reward_hk,
      -- A hint stays sealed until its player accepts it.
      'title', case when q.kind = 'hint' and a.status = 'pending' then null else q.title end,
      'content', case when q.kind = 'hint' and a.status = 'pending' then null else q.content end,
      'assignedAt', a.assigned_at, 'completedAt', a.completed_at) order by a.assigned_at desc, a.id)
    from public.quest_assignments a join public.quests q on q.id = a.quest_id
    where a.user_id = auth.uid() and a.status <> 'declined'), '[]'::jsonb));
end;
$function$;

CREATE FUNCTION public.quest_respond(_assignment_id uuid, _accept boolean)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare k text;
begin
  if auth.uid() is null or not public.is_active_player() then raise exception 'not_allowed'; end if;
  select q.kind into k from public.quest_assignments a join public.quests q on q.id = a.quest_id
   where a.id = _assignment_id and a.user_id = auth.uid() and a.status = 'pending' for update of a;
  if not found then raise exception 'unknown_assignment'; end if;
  if not coalesce(_accept, false) and k <> 'hint' then raise exception 'not_allowed'; end if;
  update public.quest_assignments
     set status = case when _accept then 'accepted' else 'declined' end, responded_at = now()
   where id = _assignment_id;
  return public.quest_my_list();
end;
$function$;

REVOKE ALL ON FUNCTION public.quest_my_list() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_my_list() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_respond(uuid, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_respond(uuid, boolean) TO authenticated, service_role;
