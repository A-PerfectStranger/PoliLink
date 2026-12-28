begin;
create schema if not exists polilink_private;
revoke all on schema polilink_private from public;
grant usage on schema polilink_private to authenticated;

-- Consultar el correo confirmado actual, sin publicar direcciones ni confiar en metadatos editables.
create function polilink_private.epn() returns boolean
language sql stable security definer set search_path = '' as $$
 select exists (
   select from auth.users where id = auth.uid() and email_confirmed_at is not null
     and lower(email) ~ '^[^@[:space:]]+@epn[.]edu[.]ec$'
 );
$$;

create table public.profiles (
 id uuid primary key references auth.users on delete cascade,
 name text not null check (length(trim(name)) between 2 and 60),
 career text not null check (length(trim(career)) between 2 and 80),
 semester int not null check (semester between 1 and 14),
 bio text not null check (length(bio) <= 360),
 subjects text[] not null,
 interests text[] not null,
 slots text[] not null default '{}' check(cardinality(slots)<=20 and length(slots::text)<500),
 looking text[] not null default '{Amistad,Estudio}' check(looking <@ array['Amistad','Estudio','Actividades'] and cardinality(looking) between 1 and 3),
 show_career boolean not null default true,
 show_schedule boolean not null default true,
 discoverable boolean not null default true,
 photo text not null default '' check (photo = '' or (photo like 'data:image/jpeg;base64,%' and length(photo) <= 160000)),
 check (cardinality(subjects) <= 15 and cardinality(interests) <= 15 and length(subjects::text)+length(interests::text)<800)
);
create table public.votes (
 voter uuid references public.profiles on delete cascade default auth.uid(),
 target uuid references public.profiles on delete cascade,
 liked boolean not null,
 primary key(voter,target), check (voter <> target)
);
create table public.blocks (
 blocker uuid references public.profiles on delete cascade default auth.uid(),
 target uuid references public.profiles on delete cascade,
 primary key(blocker,target), check (blocker <> target)
);
alter table public.blocks add column label text check(length(label)<=60);
create table public.reports (
 id uuid primary key default gen_random_uuid(),
 reporter uuid not null default auth.uid() references public.profiles on delete cascade,
 target uuid not null references public.profiles on delete cascade,
 reason text not null check (length(trim(reason)) between 1 and 500),
 created_at timestamptz not null default now(), check (reporter <> target)
);
create table public.groups (
 id uuid primary key default gen_random_uuid(),
 owner uuid not null references public.profiles on delete cascade default auth.uid(),
 title text not null check (length(trim(title)) between 3 and 65),
 description text not null check (length(trim(description)) between 1 and 320),
 place text not null default 'Campus' check(length(place) between 1 and 100),
 campus boolean not null default true,
 event_date date not null default current_date,
 event_time time not null default '15:00',
 capacity int not null default 6 check(capacity between 2 and 500),
 approval boolean not null default false,
 category text not null check (category in ('Estudio','Deportes','Videojuegos','Cultura','Salidas','Eventos'))
);
create table public.members (
 group_id uuid references public.groups on delete cascade,
 user_id uuid references public.profiles on delete cascade default auth.uid(),
 primary key(group_id,user_id)
);
create table public.requests (
 group_id uuid references public.groups on delete cascade,
 user_id uuid references public.profiles on delete cascade default auth.uid(),
 primary key(group_id,user_id)
);
create table public.messages (
 id uuid primary key default gen_random_uuid(),
 sender uuid not null default auth.uid() references public.profiles on delete cascade,
 recipient uuid references public.profiles on delete cascade,
 group_id uuid references public.groups on delete cascade,
 body text not null check (length(trim(body)) between 1 and 1500),
 created_at timestamptz not null default now(),
 check (num_nonnulls(recipient,group_id) = 1 and sender is distinct from recipient)
);
create index on public.messages(group_id,created_at desc);
create index on public.messages(recipient,sender,created_at desc);
create index on public.members(user_id);
create index on public.votes(target);

create function polilink_private.join_owner() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
 insert into public.members(group_id,user_id) values(new.id,new.owner);
 return new;
end $$;
create trigger join_owner after insert on public.groups for each row execute function polilink_private.join_owner();

create function polilink_private.visible(other uuid) returns boolean
language sql stable security definer set search_path = '' as $$
 select not exists (select from public.blocks
 where (blocker = auth.uid() and target = other) or (blocker = other and target = auth.uid()));
$$;
create function polilink_private.matches() returns setof uuid
language sql stable security definer set search_path = '' as $$
 select v.target from public.votes v join public.votes r on r.voter=v.target and r.target=v.voter
 where polilink_private.epn() and v.voter=auth.uid() and v.liked and r.liked
 and polilink_private.visible(v.target);
$$;
create function public.my_matches() returns setof uuid
language sql stable security invoker set search_path = '' as $$
 select polilink_private.matches();
$$;
revoke all on function public.my_matches() from public, anon;
grant execute on function public.my_matches() to authenticated;
-- El directorio oculta las columnas privadas incluso si se consulta directamente por REST.
create function polilink_private.directory() returns setof jsonb
language sql stable security definer set search_path = '' as $$
 select jsonb_build_object('id',p.id,'name',p.name,'photo',p.photo,'bio',p.bio,
   'career',case when p.show_career then p.career end,'sem',case when p.show_career then p.semester end,
   'subjects',p.subjects,'interests',p.interests,'looking',p.looking,'discoverable',p.discoverable,
   'slots',case when p.show_schedule and p.id in (select polilink_private.matches()) then p.slots
   when p.show_schedule then array(select unnest(p.slots) intersect select unnest(me.slots) from public.profiles me where me.id=auth.uid())
   else '{}'::text[] end)
 from public.profiles p
 where (select polilink_private.epn()) and polilink_private.visible(p.id) and
 (p.discoverable or p.id=auth.uid() or p.id in (select polilink_private.matches())
 or exists(select from public.members m where m.user_id=p.id)
 or exists(select from public.requests r join public.groups g on g.id=r.group_id where r.user_id=p.id and g.owner=auth.uid()));
$$;
create function public.directory() returns setof jsonb language sql stable security invoker set search_path='' as $$
 select polilink_private.directory();
$$;
revoke all on function public.directory() from public,anon;
grant execute on function public.directory() to authenticated;

create function polilink_private.enforce_capacity() returns trigger language plpgsql security definer set search_path='' as $$
declare lim int;
begin
 select capacity into lim from public.groups where id=new.group_id for update;
 if (select count(*) from public.members where group_id=new.group_id)>lim then
   raise exception 'Grupo lleno';
 end if;
 delete from public.requests where group_id=new.group_id and user_id=new.user_id;
 return new;
end $$;
create trigger capacity after insert on public.members for each row execute function polilink_private.enforce_capacity();
revoke all on all functions in schema polilink_private from public;
grant execute on function polilink_private.matches(),polilink_private.directory(),polilink_private.epn(),polilink_private.visible(uuid) to authenticated;

-- La restricción de dominio se aplica además de las políticas de cada operación.
do $$
declare t text;
begin
 foreach t in array array['profiles','votes','blocks','reports','groups','members','requests','messages'] loop
  execute format('alter table public.%I enable row level security', t);
  execute format('revoke all on public.%I from public, anon, authenticated', t);
  execute format('create policy verified on public.%I as restrictive for all to authenticated using ((select polilink_private.epn())) with check ((select polilink_private.epn()))',t);
 end loop;
end $$;

grant select, insert, update on public.profiles to authenticated;
create policy read_profiles on public.profiles for select to authenticated using (id=(select auth.uid()));
create policy new_profile on public.profiles for insert to authenticated with check (id=(select auth.uid()));
create policy own_profile on public.profiles for update to authenticated using (id=(select auth.uid())) with check (id=(select auth.uid()));

grant select, insert, delete on public.votes to authenticated;
create policy own_votes on public.votes for select to authenticated using (voter=(select auth.uid()));
create policy vote on public.votes for insert to authenticated with check (voter=(select auth.uid()) and polilink_private.visible(target));
create policy undo_pass on public.votes for delete to authenticated using (voter=(select auth.uid()) and not liked);
grant insert on public.blocks, public.reports to authenticated;
grant select,delete on public.blocks to authenticated;
create policy own_blocks on public.blocks for select to authenticated using(blocker=(select auth.uid()));
create policy unblock on public.blocks for delete to authenticated using(blocker=(select auth.uid()));
create policy block on public.blocks for insert to authenticated with check (blocker=(select auth.uid()));
create policy report on public.reports for insert to authenticated with check (reporter=(select auth.uid()));

grant select, insert, delete, update(title,category,description) on public.groups to authenticated;
create policy see_groups on public.groups for select to authenticated using (polilink_private.visible(owner));
create policy add_group on public.groups for insert to authenticated with check(owner=(select auth.uid()));
create policy edit_group on public.groups for update to authenticated using(owner=(select auth.uid())) with check(owner=(select auth.uid()));
create policy remove_group on public.groups for delete to authenticated using(owner=(select auth.uid()));
grant select, insert, delete on public.members to authenticated;
create policy see_members on public.members for select to authenticated using (polilink_private.visible(user_id));
grant select, insert, delete on public.requests to authenticated;
create policy read_requests on public.requests for select to authenticated using(user_id=(select auth.uid()) or exists(select from public.groups g where g.id=group_id and g.owner=(select auth.uid())));
create policy cancel_request on public.requests for delete to authenticated using(user_id=(select auth.uid()) or exists(select from public.groups g where g.id=group_id and g.owner=(select auth.uid())));
create policy request_group on public.requests for insert to authenticated with check(user_id=(select auth.uid()) and exists(select from public.groups g where g.id=group_id and g.approval)
 and not exists(select from public.members m where m.group_id=requests.group_id and m.user_id=(select auth.uid())));
create policy join_group on public.members for insert to authenticated with check (
 exists(select from public.groups g where g.id=group_id and
 ((not g.approval and user_id=(select auth.uid())) or
 (g.owner=(select auth.uid()) and exists(select from public.requests r where r.group_id=members.group_id and r.user_id=members.user_id))))
);
create policy leave_group on public.members for delete to authenticated using (
 exists(select from public.groups g where g.id=group_id and user_id<>g.owner and (user_id=(select auth.uid()) or g.owner=(select auth.uid())))
);

grant select, insert(recipient,group_id,body) on public.messages to authenticated;
create policy see_messages on public.messages for select to authenticated using (
 polilink_private.visible(sender) and (
 (sender=(select auth.uid()) and recipient in (select public.my_matches()))
 or (recipient=(select auth.uid()) and sender in (select public.my_matches()))
 or group_id in (select m.group_id from public.members m join public.groups g on g.id=m.group_id where m.user_id=(select auth.uid()))
 ));
create policy send_message on public.messages for insert to authenticated with check (
 sender=(select auth.uid()) and (recipient in (select public.my_matches())
 or group_id in (select m.group_id from public.members m join public.groups g on g.id=m.group_id where m.user_id=(select auth.uid())))
);
create index on public.groups(owner);
create index on public.messages(sender);
create index on public.blocks(target);
create index on public.reports(target);
create index on public.reports(reporter);
create index on public.requests(user_id);
commit;
