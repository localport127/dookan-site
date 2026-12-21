-- Additive migration; existing submission remains unchanged.
alter table public.notification_queue add column if not exists message_id uuid references public.enquiry_messages(id);
alter table public.notification_queue add column if not exists claimed_at timestamptz;
alter table public.notification_queue add column if not exists sent_at timestamptz;
alter table public.notification_queue add column if not exists last_error text;
create unique index if not exists notification_message_unique on public.notification_queue(message_id) where message_id is not null;
create index if not exists notification_pending_idx on public.notification_queue(created_at) where status='pending' and claimed_at is null;

create or replace function public.manage_business_enquiry(p_actor uuid,p_reference text,p_action text,p_value text,p_request_id uuid)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare e public.business_enquiries%rowtype;
begin
  if not exists(select 1 from public.admin_users where user_id=p_actor) then raise exception 'forbidden' using errcode='42501'; end if;
  select * into e from public.business_enquiries where reference=p_reference for update;
  if not found then raise exception 'unknown_enquiry' using errcode='22023'; end if;
  if p_action='status' then
    if p_value is null or p_value not in ('new','reviewing','replied','closed') then raise exception 'invalid_status' using errcode='22023'; end if;
    if e.status<>p_value then
      update public.business_enquiries set status=p_value where id=e.id;
      insert into public.enquiry_activity(enquiry_id,actor_id,action) values(e.id,p_actor,'status:'||p_value);
    end if;
  elsif p_action in ('note','reply') then
    if p_request_id is null or p_value is null or length(btrim(p_value)) not between 1 and 10000 then raise exception 'invalid_message' using errcode='22023'; end if;
    if p_action='note' then
      insert into public.enquiry_notes(id,enquiry_id,author_id,body) values(p_request_id,e.id,p_actor,btrim(p_value)) on conflict(id) do nothing;
      if found then insert into public.enquiry_activity(enquiry_id,actor_id,action) values(e.id,p_actor,'note_added'); end if;
    else
      if e.status='closed' or e.contact_email is null then raise exception 'invalid_recipient_or_closed' using errcode='22023'; end if;
      perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_actor::text,1));
      if exists(select 1 from public.enquiry_messages where id=p_request_id and enquiry_id=e.id and sender_id=p_actor) then return jsonb_build_object('ok',true); end if;
      if (select count(*) from public.enquiry_messages where sender_id=p_actor and created_at>now()-interval '1 hour')>=30 then raise exception 'reply_limit' using errcode='P0001'; end if;
      insert into public.enquiry_messages(id,enquiry_id,sender_id,body) values(p_request_id,e.id,p_actor,btrim(p_value));
      insert into public.notification_queue(enquiry_id,kind,message_id) values(e.id,'staff_reply',p_request_id);
      insert into public.enquiry_activity(enquiry_id,actor_id,action) values(e.id,p_actor,'reply_queued');
    end if;
  else raise exception 'invalid_action' using errcode='22023'; end if;
  return jsonb_build_object('ok',true);
end;
$$;

create or replace function public.claim_enquiry_email(p_reference text,p_message_id uuid,p_kind text)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare q public.notification_queue%rowtype;
declare e public.business_enquiries%rowtype;
declare msg text;
begin
  select n.* into q from public.notification_queue n join public.business_enquiries b on b.id=n.enquiry_id
  where n.status='pending' and n.claimed_at is null and n.kind in ('new_enquiry','staff_reply')
    and (p_reference is null or b.reference=p_reference)
    and (p_message_id is null or n.message_id=p_message_id)
    and (p_kind is null or n.kind=p_kind)
  order by n.created_at,n.id limit 1 for update of n skip locked;
  if not found then return null; end if;
  update public.notification_queue set claimed_at=now(),attempts=attempts+1 where id=q.id;
  select * into e from public.business_enquiries where id=q.enquiry_id;
  if q.message_id is not null then select body into msg from public.enquiry_messages where id=q.message_id and enquiry_id=e.id; end if;
  return jsonb_build_object('id',q.id,'kind',q.kind,'reference',e.reference,'email',e.contact_email,'locale',e.locale,'body',msg);
end;
$$;

create or replace function public.finish_enquiry_email(p_id uuid,p_success boolean,p_error text)
returns void language plpgsql security invoker set search_path='' as $$
declare q public.notification_queue%rowtype;
begin
  update public.notification_queue set status=case when p_success then 'sent' else 'failed' end,
    sent_at=case when p_success then now() else null end,last_error=case when p_success then null else left(coalesce(p_error,'unknown'),200) end
  where id=p_id and status='pending' and claimed_at is not null returning * into q;
  if not found then return; end if;
  if p_success and q.kind='staff_reply' then
    update public.business_enquiries set status='replied' where id=q.enquiry_id and status in ('new','reviewing');
  end if;
  insert into public.enquiry_activity(enquiry_id,action) values(q.enquiry_id,q.kind||case when p_success then ':accepted' else ':failed' end);
end;
$$;

create or replace function public.search_business_enquiries(p_actor uuid,p_page integer,p_status text,p_search text)
returns setof public.business_enquiries language plpgsql security invoker set search_path='' as $$
begin
  if not exists(select 1 from public.admin_users where user_id=p_actor) then raise exception 'forbidden' using errcode='42501'; end if;
  return query select e.* from public.business_enquiries e
  where (p_status is null or e.status=p_status)
    and (p_search is null or strpos(lower(concat_ws(' ',e.reference,e.company_name,e.contact_name,e.contact_email,e.country,e.requirements)),lower(p_search))>0)
  order by e.created_at desc,e.id desc limit 21 offset (least(greatest(p_page,0),1000)*20);
end;
$$;

revoke all on function public.manage_business_enquiry(uuid,text,text,text,uuid), public.claim_enquiry_email(text,uuid,text), public.finish_enquiry_email(uuid,boolean,text), public.search_business_enquiries(uuid,integer,text,text) from public,anon,authenticated;
grant execute on function public.manage_business_enquiry(uuid,text,text,text,uuid), public.claim_enquiry_email(text,uuid,text), public.finish_enquiry_email(uuid,boolean,text), public.search_business_enquiries(uuid,integer,text,text) to service_role;
