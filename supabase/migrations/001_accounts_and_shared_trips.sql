-- Itinerarium: accounts, profiles and shared trips.
-- Run once in the Supabase SQL editor (or `supabase db push`). Safe to re-run: every object is created
-- with IF NOT EXISTS / OR REPLACE. Row level security is on for every table; the app only ever uses the
-- public anon key, so these policies are the whole access model.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 40),
  avatar_url text check (char_length(avatar_url) <= 500),
  color text not null default '#c9a227' check (color ~ '^#[0-9a-fA-F]{6}$'),
  style jsonb not null default '{}'::jsonb,   -- who, budget, pace, interests: wizard defaults
  badges jsonb not null default '{}'::jsonb,  -- badge id -> ISO date earned
  stats jsonb not null default '{}'::jsonb,   -- counters shown on the profile (cities, countries, ...)
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.trips (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  place jsonb not null,
  dates jsonb not null default '[]'::jsonb,   -- ["2026-12-27", ...], one per day
  meta jsonb not null default '{}'::jsonb,    -- title, notes, prefs, flights, reservations
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint trips_place_size check (pg_column_size(place) < 4000),
  constraint trips_meta_size check (pg_column_size(meta) < 64000),
  constraint trips_dates_len check (jsonb_array_length(dates) <= 60)
);

create table if not exists public.trip_members (
  trip_id uuid not null references public.trips (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'editor' check (role in ('owner', 'editor')),
  joined_at timestamptz not null default now(),
  primary key (trip_id, user_id)
);
create index if not exists trip_members_user_idx on public.trip_members (user_id);

-- One row per activity. The id comes from the app, so offline edits keep their identity.
create table if not exists public.trip_items (
  trip_id uuid not null references public.trips (id) on delete cascade,
  id text not null check (char_length(id) between 4 and 40),
  day date not null,
  pos integer not null default 0,
  data jsonb not null,
  deleted boolean not null default false,
  added_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (trip_id, id),
  constraint trip_items_data_size check (pg_column_size(data) < 8000)
);
create index if not exists trip_items_updated_idx on public.trip_items (trip_id, updated_at);

create table if not exists public.trip_invites (
  code text primary key check (code ~ '^[A-Z2-9]{8}$'),
  trip_id uuid not null references public.trips (id) on delete cascade,
  created_by uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '14 days'
);

-- ---------------------------------------------------------------------------------------------------
-- Helpers and triggers
-- ---------------------------------------------------------------------------------------------------

-- Membership check used by every policy. SECURITY DEFINER avoids recursive policy evaluation.
create or replace function public.is_trip_member(t uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.trip_members m where m.trip_id = t and m.user_id = auth.uid());
$$;

create or replace function public.shares_trip_with(other uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.trip_members a join public.trip_members b on a.trip_id = b.trip_id
    where a.user_id = auth.uid() and b.user_id = other
  );
$$;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
drop trigger if exists trips_touch on public.trips;
create trigger trips_touch before update on public.trips for each row execute function public.touch_updated_at();

-- Items: stamp who changed them and when; the creator is kept from the first insert.
create or replace function public.stamp_trip_item()
returns trigger language plpgsql as $$
begin
  -- Changes made by foreign-key actions (an account being deleted) pass through untouched.
  if pg_trigger_depth() > 1 then return new; end if;
  new.updated_at := now();
  new.updated_by := auth.uid();
  if tg_op = 'INSERT' then
    new.added_by := coalesce(new.added_by, auth.uid());
  else
    new.added_by := old.added_by;
  end if;
  return new;
end $$;
drop trigger if exists trip_items_stamp on public.trip_items;
create trigger trip_items_stamp before insert or update on public.trip_items for each row execute function public.stamp_trip_item();

-- The creator of a trip becomes its owner member. Ownership itself only changes through the functions below.
create or replace function public.add_owner_member()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.trip_members (trip_id, user_id, role) values (new.id, new.owner_id, 'owner')
  on conflict (trip_id, user_id) do update set role = 'owner';
  return new;
end $$;
drop trigger if exists trips_add_owner on public.trips;
create trigger trips_add_owner after insert on public.trips for each row execute function public.add_owner_member();

create or replace function public.keep_owner()
returns trigger language plpgsql as $$
begin
  if new.owner_id is distinct from old.owner_id and coalesce(current_setting('itinerarium.transfer', true), '') <> 'on' then
    new.owner_id := old.owner_id;
  end if;
  return new;
end $$;
drop trigger if exists trips_keep_owner on public.trips;
create trigger trips_keep_owner before update on public.trips for each row execute function public.keep_owner();

-- A profile row for every new account, named and pictured from the Google account.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)), 40),
    left(coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture'), 500)
  )
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------------------------------
-- Functions the app calls
-- ---------------------------------------------------------------------------------------------------

-- A fresh invite code for a trip the caller belongs to (no 0/O/1/I to avoid misreading).
create or replace function public.create_invite(t uuid)
returns text language plpgsql security definer set search_path = public as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  c text;
begin
  if auth.uid() is null or not public.is_trip_member(t) then raise exception 'not a member' using errcode = '42501'; end if;
  delete from public.trip_invites where trip_id = t and expires_at < now();
  loop
    c := '';
    for i in 1..8 loop c := c || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1); end loop;
    begin
      insert into public.trip_invites (code, trip_id, created_by) values (c, t, auth.uid());
      return c;
    exception when unique_violation then
      -- try another code
    end;
  end loop;
end $$;

-- Joins the trip behind an invite code and returns its id.
create or replace function public.join_trip(invite text)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  t uuid;
  n int;
begin
  if auth.uid() is null then raise exception 'sign in first' using errcode = '42501'; end if;
  select trip_id into t from public.trip_invites where code = upper(trim(invite)) and expires_at > now();
  if t is null then raise exception 'invite not found or expired' using errcode = 'P0002'; end if;
  select count(*) into n from public.trip_members where trip_id = t;
  if n >= 20 then raise exception 'trip is full' using errcode = '54000'; end if;
  insert into public.trip_members (trip_id, user_id, role) values (t, auth.uid(), 'editor') on conflict do nothing;
  return t;
end $$;

-- Leaves a trip. An owner who leaves hands the trip to the longest-standing member; the last one out deletes it.
create or replace function public.leave_trip(t uuid)
returns void language plpgsql security definer set search_path = public as $$
declare
  heir uuid;
begin
  if auth.uid() is null or not public.is_trip_member(t) then return; end if;
  if exists (select 1 from public.trips where id = t and owner_id = auth.uid()) then
    select user_id into heir from public.trip_members where trip_id = t and user_id <> auth.uid() order by joined_at limit 1;
    if heir is null then
      delete from public.trips where id = t;
      return;
    end if;
    perform set_config('itinerarium.transfer', 'on', true);
    update public.trips set owner_id = heir where id = t;
    update public.trip_members set role = 'owner' where trip_id = t and user_id = heir;
  end if;
  delete from public.trip_members where trip_id = t and user_id = auth.uid();
end $$;

-- Removes another member (owner only).
create or replace function public.remove_member(t uuid, member uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.trips where id = t and owner_id = auth.uid()) then
    raise exception 'only the owner can remove members' using errcode = '42501';
  end if;
  if member = auth.uid() then raise exception 'use leave_trip' using errcode = '22023'; end if;
  delete from public.trip_members where trip_id = t and user_id = member;
end $$;

-- Deletes the caller's account and everything tied to it. Shared trips they own pass to another member
-- first, so friends do not lose their plans. Required by Google Play and KVKK art. 7.
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public, auth as $$
declare
  me uuid := auth.uid();
  t record;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  for t in select id from public.trips where owner_id = me loop
    perform public.leave_trip(t.id);
  end loop;
  delete from public.trip_members where user_id = me;
  -- The profile photo is removed by the app through the Storage API first: Supabase blocks direct SQL deletes
  -- from storage.objects so that files are never orphaned.
  delete from auth.users where id = me;
end $$;

-- ---------------------------------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.trips enable row level security;
alter table public.trip_members enable row level security;
alter table public.trip_items enable row level security;
alter table public.trip_invites enable row level security;

drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.shares_trip_with(id));
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles for insert to authenticated with check (id = auth.uid());
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists trips_read on public.trips;
create policy trips_read on public.trips for select to authenticated using (public.is_trip_member(id));
drop policy if exists trips_insert on public.trips;
create policy trips_insert on public.trips for insert to authenticated with check (owner_id = auth.uid());
drop policy if exists trips_update on public.trips;
create policy trips_update on public.trips for update to authenticated using (public.is_trip_member(id)) with check (public.is_trip_member(id));
drop policy if exists trips_delete on public.trips;
create policy trips_delete on public.trips for delete to authenticated using (owner_id = auth.uid());

drop policy if exists members_read on public.trip_members;
create policy members_read on public.trip_members for select to authenticated using (public.is_trip_member(trip_id));
-- Joining, leaving and removing go through the functions above; no direct writes.

drop policy if exists items_all on public.trip_items;
create policy items_all on public.trip_items for all to authenticated
  using (public.is_trip_member(trip_id)) with check (public.is_trip_member(trip_id));

drop policy if exists invites_read on public.trip_invites;
create policy invites_read on public.trip_invites for select to authenticated using (public.is_trip_member(trip_id));
drop policy if exists invites_delete on public.trip_invites;
create policy invites_delete on public.trip_invites for delete to authenticated using (created_by = auth.uid());

grant execute on function public.create_invite(uuid), public.join_trip(text), public.leave_trip(uuid),
  public.remove_member(uuid, uuid), public.delete_my_account() to authenticated;
revoke execute on function public.create_invite(uuid), public.join_trip(text), public.leave_trip(uuid),
  public.remove_member(uuid, uuid), public.delete_my_account() from anon, public;

-- ---------------------------------------------------------------------------------------------------
-- Profile photos (Supabase Storage) and realtime
-- ---------------------------------------------------------------------------------------------------

do $$
begin
  if to_regclass('storage.buckets') is not null then
    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    values ('avatars', 'avatars', true, 524288, array['image/jpeg', 'image/png', 'image/webp'])
    on conflict (id) do update set public = true, file_size_limit = 524288, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

    execute 'drop policy if exists avatars_read on storage.objects';
    execute 'create policy avatars_read on storage.objects for select using (bucket_id = ''avatars'')';
    execute 'drop policy if exists avatars_write on storage.objects';
    execute 'create policy avatars_write on storage.objects for insert to authenticated with check (bucket_id = ''avatars'' and (storage.foldername(name))[1] = auth.uid()::text)';
    execute 'drop policy if exists avatars_update on storage.objects';
    execute 'create policy avatars_update on storage.objects for update to authenticated using (bucket_id = ''avatars'' and (storage.foldername(name))[1] = auth.uid()::text)';
    execute 'drop policy if exists avatars_delete on storage.objects';
    execute 'create policy avatars_delete on storage.objects for delete to authenticated using (bucket_id = ''avatars'' and (storage.foldername(name))[1] = auth.uid()::text)';
  end if;

  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin execute 'alter publication supabase_realtime add table public.trip_items'; exception when duplicate_object then null; end;
    begin execute 'alter publication supabase_realtime add table public.trips'; exception when duplicate_object then null; end;
    begin execute 'alter publication supabase_realtime add table public.trip_members'; exception when duplicate_object then null; end;
  end if;
end $$;
