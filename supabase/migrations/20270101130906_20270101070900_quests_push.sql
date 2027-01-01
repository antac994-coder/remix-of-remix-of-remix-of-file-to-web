CREATE FUNCTION public.probe_e(_user_ids uuid[])
 RETURNS uuid[] LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  ids uuid[] := coalesce(_user_ids, '{}');
  sent uuid[];
begin
  perform 1 from public.probe_c;
  with added as (
    select u from unnest(ids) u
  )
  select coalesce(array_agg(user_id), '{}') into sent from added;
  if cardinality(sent) > 0 then
    perform 1;
  end if;
  return sent;
end;
$function$;

CREATE FUNCTION public.probe_f(_endpoint text, _p256dh text, _auth text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if _endpoint is null or length(_endpoint) > 2000
     or _endpoint !~ '^https://([a-z0-9-]+\.)*(googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)/'
     or coalesce(_p256dh, '') !~ '^[A-Za-z0-9_=-]{60,120}$' or coalesce(_auth, '') !~ '^[A-Za-z0-9_=-]{16,40}$' then
    raise exception 'bad_subscription';
  end if;
  if _endpoint is null then
    raise exception 'not_allowed';
  end if;
end;
$function$;
