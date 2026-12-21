alter table public.business_enquiries add column if not exists contact_email text;
alter table public.business_enquiries add column if not exists contact_name text;
alter table public.business_enquiries add column if not exists company_name text;

-- Atomic, service-role-only submission. The Edge Function authenticates the caller.
create or replace function public.submit_business_enquiry(
  p_user_id uuid, p_request_id uuid, p_full_name text, p_company_name text,
  p_country text, p_enquiry_type text, p_requirements text, p_locale text, p_email text
) returns jsonb
language plpgsql security invoker set search_path = ''
as $$
declare
  existing_ref text;
  new_ref text;
begin
  if p_user_id is null or p_request_id is null
     or p_email is null or char_length(p_email) not between 3 and 254
     or p_full_name is null or char_length(btrim(p_full_name)) not between 2 and 120
     or p_company_name is null or char_length(btrim(p_company_name)) not between 2 and 160
     or p_country is null or p_country !~ '^[A-Z]{2}$'
     or p_requirements is null or char_length(btrim(p_requirements)) not between 10 and 10000
     or p_locale is null or p_locale not in ('en','fr')
     or p_enquiry_type is null or p_enquiry_type not in ('export_to_canada','import_from_canada','supplier','distributor','partnership','quotation')
  then raise exception 'invalid_enquiry' using errcode='22023'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user_id::text,0));
  select reference into existing_ref from public.business_enquiries where id=p_request_id and user_id=p_user_id;
  if found then return jsonb_build_object('reference',existing_ref); end if;
  if (select count(*) from public.business_enquiries where user_id=p_user_id and created_at>now()-interval '24 hours')>=5 then
    raise exception 'enquiry_limit' using errcode='P0001';
  end if;
  insert into public.customer_profiles(user_id,full_name,company_name,country)
    values(p_user_id,btrim(p_full_name),btrim(p_company_name),p_country)
    on conflict(user_id) do update set full_name=excluded.full_name, company_name=excluded.company_name,country=excluded.country;
  insert into public.business_enquiries(id,user_id,enquiry_type,requirements,country,locale,privacy_accepted_at,contact_email,contact_name,company_name)
    values(p_request_id,p_user_id,p_enquiry_type,btrim(p_requirements),p_country,p_locale,now(),p_email,btrim(p_full_name),btrim(p_company_name))
    returning reference into new_ref;
  insert into public.enquiry_activity(enquiry_id,actor_id,action) values(p_request_id,p_user_id,'submitted');
  insert into public.notification_queue(enquiry_id,kind) values(p_request_id,'new_enquiry');
  return jsonb_build_object('reference',new_ref);
end;
$$;
revoke all on function public.submit_business_enquiry(uuid,uuid,text,text,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.submit_business_enquiry(uuid,uuid,text,text,text,text,text,text,text) to service_role;
