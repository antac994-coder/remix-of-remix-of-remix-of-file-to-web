CREATE TABLE public.probe_c (
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'completed')),
  source text NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'auto', 'random'))
);

CREATE OR REPLACE FUNCTION public.admin_permission_ids()
 RETURNS text[] LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select array['quests:manage','players:manage']
$function$;

CREATE FUNCTION public.probe_d(_assignment_id uuid, _accept boolean)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare k text;
begin
  select 'x' into k;
  if not found then raise exception 'unknown_assignment'; end if;
  update public.probe_c set source = 'manual';
  return '{"ok": true}'::jsonb;
end;
$function$;
