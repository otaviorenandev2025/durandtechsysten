begin;
-- Preserva workspace, usuários e permissões. Mescla alterações por registro.
create or replace function public.v6_merge_workspace(payload jsonb, previous jsonb) returns void language plpgsql security definer set search_path='' as $$
declare current_data jsonb; k text; item jsonb; old_item jsonb; existing jsonb; arr jsonb;
begin
 if not public.is_admin() then raise exception 'Acesso negado'; end if;
 select data into current_data from public.workspace where id=1 for update;
 for k in select jsonb_object_keys(payload) loop
 if jsonb_typeof(payload->k)='array' then
 arr:=coalesce(current_data->k,'[]'::jsonb);
 for item in select value from jsonb_array_elements(payload->k) loop
 select value into old_item from jsonb_array_elements(coalesce(previous->k,'[]'::jsonb)) where value->>'id'=item->>'id' limit 1;
 if item is distinct from old_item then
 select value into existing from jsonb_array_elements(arr) where value->>'id'=item->>'id' limit 1;
 if existing is distinct from old_item then raise exception 'Conflito de edição: %',k; end if;
 select coalesce(jsonb_agg(value),'[]'::jsonb) into arr from jsonb_array_elements(arr) where value->>'id'<>item->>'id';
 arr:=arr||jsonb_build_array(item);
 end if;
 end loop;
 for old_item in select value from jsonb_array_elements(coalesce(previous->k,'[]'::jsonb)) loop
 if not exists(select 1 from jsonb_array_elements(payload->k) where value->>'id'=old_item->>'id') then
 select value into existing from jsonb_array_elements(arr) where value->>'id'=old_item->>'id' limit 1;
 if existing is distinct from old_item then raise exception 'Conflito de exclusão: %',k; end if;
 select coalesce(jsonb_agg(value),'[]'::jsonb) into arr from jsonb_array_elements(arr) where value->>'id'<>old_item->>'id';
 end if;
 end loop;
 current_data:=jsonb_set(current_data,array[k],arr,true);
 elsif payload->k is distinct from previous->k then
 if current_data->k is distinct from previous->k then raise exception 'Conflito de configuração'; end if;
 current_data:=jsonb_set(current_data,array[k],payload->k,true);
 end if;
 end loop;
 update public.workspace set data=current_data where id=1;
end $$;
create table if not exists public.v6_chat(id uuid primary key default gen_random_uuid(), recipient text not null, sender text not null, body text not null, created_at timestamptz not null default now());
alter table public.v6_chat enable row level security;
revoke all on public.v6_chat from anon,authenticated;
create or replace function public.v6_chat_send(recipient text,message text) returns void language plpgsql security definer set search_path='' as $$
declare target text; actor text:=lower(auth.jwt()->>'email');
begin
 if auth.uid() is null or actor is null or length(trim(coalesce(message,''))) not between 1 and 2000 then raise exception 'Dados inválidos'; end if;
 target:=case when public.is_admin() then lower(trim(recipient)) else actor end;
 if target is null or not exists(select 1 from auth.users where lower(email)=target) then raise exception 'Cliente não cadastrado'; end if;
 insert into public.v6_chat(recipient,sender,body) values(target,actor,trim(message));
end $$;
create or replace function public.v6_chat_read(recipient text) returns jsonb language sql security definer set search_path='' as $$
 select coalesce(jsonb_agg(to_jsonb(t) order by t.created_at),'[]'::jsonb) from (select c.* from public.v6_chat c where auth.uid() is not null and c.recipient=case when public.is_admin() then lower(trim($1)) else lower(auth.jwt()->>'email') end order by c.created_at desc limit 100) t;
$$;
revoke execute on function public.v6_merge_workspace(jsonb,jsonb),public.v6_chat_send(text,text),public.v6_chat_read(text) from public,anon;
grant execute on function public.v6_merge_workspace(jsonb,jsonb),public.v6_chat_send(text,text),public.v6_chat_read(text) to authenticated;
commit;
