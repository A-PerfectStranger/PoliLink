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
 availability text not null check (availability in ('Mañanas','Tardes','Noches','Fines de semana','Flexible')),
 photo text not null default '' check (photo = '' or (photo like 'data:image/jpeg;base64,%' and length(photo) <= 160000)),
 check (cardinality(subjects) <= 8 and cardinality(interests) <= 8 and length(subjects::text)+length(interests::text)<800)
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
 category text not null check (category in ('Estudio','Deportes','Videojuegos','Cultura','Salidas'))
);
create table public.members (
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
create function public.my_matches() returns setof uuid
language sql stable security definer set search_path = '' as $$
 select v.target from public.votes v join public.votes r on r.voter=v.target and r.target=v.voter
 where polilink_private.epn() and v.voter=auth.uid() and v.liked and r.liked
 and polilink_private.visible(v.target);
$$;
revoke all on function public.my_matches() from public, anon;
grant execute on function public.my_matches() to authenticated;
revoke all on all functions in schema polilink_private from public;
grant execute on function polilink_private.epn(),polilink_private.visible(uuid) to authenticated;

-- La restricción de dominio se aplica además de las políticas de cada operación.
do $$
declare t text;
begin
 foreach t in array array['profiles','votes','blocks','reports','groups','members','messages'] loop
  execute format('alter table public.%I enable row level security', t);
  execute format('revoke all on public.%I from public, anon, authenticated', t);
  execute format('create policy verified on public.%I as restrictive for all to authenticated using ((select polilink_private.epn())) with check ((select polilink_private.epn()))',t);
 end loop;
end $$;

grant select, insert, update on public.profiles to authenticated;
create policy read_profiles on public.profiles for select to authenticated using (polilink_private.visible(id));
create policy new_profile on public.profiles for insert to authenticated with check (id=auth.uid());
create policy own_profile on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid());

grant select, insert, delete on public.votes to authenticated;
create policy own_votes on public.votes for select to authenticated using (voter=auth.uid());
create policy vote on public.votes for insert to authenticated with check (voter=auth.uid() and polilink_private.visible(target));
create policy undo_pass on public.votes for delete to authenticated using (voter=auth.uid() and not liked);
grant insert on public.blocks, public.reports to authenticated;
create policy block on public.blocks for insert to authenticated with check (blocker=auth.uid());
create policy report on public.reports for insert to authenticated with check (reporter=auth.uid());

grant select, insert, delete, update(title,category,description) on public.groups to authenticated;
create policy see_groups on public.groups for select to authenticated using (polilink_private.visible(owner));
create policy manage_groups on public.groups for all to authenticated using (owner=auth.uid()) with check(owner=auth.uid());
grant select, insert, delete on public.members to authenticated;
create policy see_members on public.members for select to authenticated using (polilink_private.visible(user_id));
create policy join_group on public.members for insert to authenticated with check (
 user_id=auth.uid() and exists(select from public.groups g where g.id=group_id)
);
create policy leave_group on public.members for delete to authenticated using (
 exists(select from public.groups g where g.id=group_id and user_id<>g.owner and (user_id=auth.uid() or g.owner=auth.uid()))
);

grant select, insert(recipient,group_id,body) on public.messages to authenticated;
create policy see_messages on public.messages for select to authenticated using (
 polilink_private.visible(sender) and (
 (sender=auth.uid() and recipient in (select public.my_matches()))
 or (recipient=auth.uid() and sender in (select public.my_matches()))
 or group_id in (select m.group_id from public.members m join public.groups g on g.id=m.group_id where m.user_id=auth.uid())
 ));
create policy send_message on public.messages for insert to authenticated with check (
 sender=auth.uid() and (recipient in (select public.my_matches())
 or group_id in (select m.group_id from public.members m join public.groups g on g.id=m.group_id where m.user_id=auth.uid()))
);
commit;
