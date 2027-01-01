CREATE FUNCTION public.probe_a()
 RETURNS void LANGUAGE plpgsql
AS $function$
begin
  if 1 = 1 then raise notice 'x'; end if;
end;
$function$;

CREATE FUNCTION public.probe_b()
 RETURNS void LANGUAGE sql
AS $function$
  select 1
$function$;

REVOKE ALL ON FUNCTION public.probe_a() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.probe_a() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.probe_b() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.probe_b() TO authenticated, service_role;
