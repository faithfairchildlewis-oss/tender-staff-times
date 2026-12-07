CREATE OR REPLACE FUNCTION public.all_staff_names()
 RETURNS text[]
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  -- Former staff listed here are hidden from the home page name list.
  SELECT COALESCE(array_agg(DISTINCT name ORDER BY name), ARRAY[]::text[])
  FROM public.schedules s, jsonb_object_keys(COALESCE(s.data->'staff','{}'::jsonb)) AS name
  WHERE name <> ALL (ARRAY['Darcy','Vinnie']);
$function$;