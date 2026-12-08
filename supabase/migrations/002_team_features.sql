-- Itinerarium: planning together, part two. Shared expenses, polls and votes, comments, who is going,
-- a preparation checklist, availability for picking dates, an activity feed and push notification tokens.
-- Safe to re-run. Needs 001_accounts_and_shared_trips.sql.

-- ---------------------------------------------------------------------------------------------------
-- Shared entries: one row per expense, poll, vote, comment, attendance mark, task or availability set,
-- so two people writing at the same time never overwrite each other.
-- ---------------------------------------------------------------------------------------------------
create table if not exists public.trip_entries (
  trip_id uuid not null references public.trips (id) on delete cascade,
  id text not null check (char_length(id) between 4 and 120),
  kind text not null check (kind in ('expense', 'poll', 'vote', 'comment', 'att', 'task', 'avail')),
  data jsonb not null default '{}'::jsonb,
  deleted boolean not null default false,
  added_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (trip_id, id),
  constraint trip_entries_data_size check (pg_column_size(data) < 8000)
);
create index if not exists trip_entries_kind_idx on public.trip_entries (trip_id, kind);

drop trigger if exists trip_entries_stamp on public.trip_entries;
create trigger trip_entries_stamp before insert or update on public.trip_entries for each row execute function public.stamp_trip_item();

-- Votes, attendance marks and availability belong to one person: their id ends with that person's user id.
create or replace function public.entry_is_mine(kind text, id text, added_by uuid)
returns boolean language sql immutable as $$
  select case
    when kind in ('vote', 'att', 'avail') then right(id, 36) = auth.uid()::text
    when kind = 'comment' then added_by is null or added_by = auth.uid()
    else true
  end;
$$;

alter table public.trip_entries enable row level security;
drop policy if exists entries_read on public.trip_entries;
create policy entries_read on public.trip_entries for select to authenticated using (public.is_trip_member(trip_id));
drop policy if exists entries_insert on public.trip_entries;
create policy entries_insert on public.trip_entries for insert to authenticated
  with check (public.is_trip_member(trip_id) and public.entry_is_mine(kind, id, null));
drop policy if exists entries_update on public.trip_entries;
create policy entries_update on public.trip_entries for update to authenticated
  using (public.is_trip_member(trip_id) and public.entry_is_mine(kind, id, added_by))
  with check (public.is_trip_member(trip_id) and public.entry_is_mine(kind, id, null));

-- ---------------------------------------------------------------------------------------------------
-- Activity feed: written only by triggers, read by the trip's members. Also what push notifications send.
-- ---------------------------------------------------------------------------------------------------
create table if not exists public.trip_events (
  id bigint generated always as identity primary key,
  trip_id uuid not null references public.trips (id) on delete cascade,
  actor uuid references auth.users (id) on delete set null,
  kind text not null,
  ref text,
  info jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  notified_at timestamptz
);
create index if not exists trip_events_trip_idx on public.trip_events (trip_id, id desc);

alter table public.trip_events enable row level security;
drop policy if exists events_read on public.trip_events;
create policy events_read on public.trip_events for select to authenticated using (public.is_trip_member(trip_id));

create or replace function public.log_event(t uuid, k text, r text, i jsonb, who uuid)
returns void language plpgsql security definer set search_path = public as $$
declare
  last record;
begin
  -- Nothing to tell while nobody else is on the trip (a trip being uploaded, planning alone).
  if k not in ('member_joined', 'member_left') and (select count(*) from public.trip_members where trip_id = t) < 2 then
    return;
  end if;
  -- Many activities added or removed in a row (a new day filled, a plan regenerated) become one counted event.
  if k in ('item_added', 'item_removed') then
    select id, info into last from public.trip_events
      where trip_id = t and actor is not distinct from who and kind = k and created_at > now() - interval '2 minutes'
      order by id desc limit 1;
    if found then
      update public.trip_events set info = info || jsonb_build_object('count', coalesce((info ->> 'count')::int, 1) + 1) where id = last.id;
      return;
    end if;
  end if;
  -- The same person changing the same thing again within five minutes is one event, not many.
  if k in ('item_changed', 'avail_set') and exists (
    select 1 from public.trip_events where trip_id = t and actor is not distinct from who and kind = k and ref is not distinct from r and created_at > now() - interval '5 minutes'
  ) then
    return;
  end if;
  insert into public.trip_events (trip_id, actor, kind, ref, info) values (t, who, k, r, coalesce(i, '{}'::jsonb));
end $$;

create or replace function public.trip_items_event()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  who uuid := coalesce(auth.uid(), new.updated_by);
  info jsonb := jsonb_build_object('title', left(coalesce(new.data ->> 'title', ''), 80), 'day', new.day);
begin
  if tg_op = 'INSERT' then
    if not new.deleted then perform public.log_event(new.trip_id, 'item_added', new.id, info, who); end if;
  elsif new.deleted and not old.deleted then
    perform public.log_event(new.trip_id, 'item_removed', new.id, info, who);
  elsif coalesce((new.data ->> 'done')::boolean, false) and not coalesce((old.data ->> 'done')::boolean, false) then
    perform public.log_event(new.trip_id, 'item_done', new.id, info, who);
  elsif not new.deleted and (new.day is distinct from old.day
      or new.data ->> 'title' is distinct from old.data ->> 'title'
      or new.data ->> 'time' is distinct from old.data ->> 'time'
      or new.data ->> 'place' is distinct from old.data ->> 'place') then
    perform public.log_event(new.trip_id, 'item_changed', new.id, info, who);
  end if;
  return null;
end $$;
drop trigger if exists trip_items_event on public.trip_items;
create trigger trip_items_event after insert or update on public.trip_items for each row execute function public.trip_items_event();

create or replace function public.trip_entries_event()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  who uuid := coalesce(auth.uid(), new.updated_by);
  d jsonb := new.data;
  act_title text;
begin
  if new.kind in ('vote', 'att') then return null; end if;
  if tg_op = 'INSERT' and not new.deleted then
    if new.kind = 'expense' then
      perform public.log_event(new.trip_id, 'expense_added', new.id, jsonb_build_object('note', left(coalesce(d ->> 'note', ''), 60), 'amount', d -> 'amount', 'cur', d ->> 'cur'), who);
    elsif new.kind = 'poll' then
      perform public.log_event(new.trip_id, 'poll_created', new.id, jsonb_build_object('q', left(coalesce(d ->> 'q', ''), 80)), who);
    elsif new.kind = 'comment' then
      select left(coalesce(data ->> 'title', ''), 60) into act_title from public.trip_items where trip_id = new.trip_id and id = d ->> 'act';
      perform public.log_event(new.trip_id, 'comment_added', new.id, jsonb_build_object('text', left(coalesce(d ->> 'text', ''), 120), 'title', act_title, 'act', d ->> 'act'), who);
    elsif new.kind = 'task' then
      perform public.log_event(new.trip_id, 'task_added', new.id, jsonb_build_object('text', left(coalesce(d ->> 'text', ''), 80)), who);
    elsif new.kind = 'avail' then
      perform public.log_event(new.trip_id, 'avail_set', new.id, '{}'::jsonb, who);
    end if;
  elsif tg_op = 'UPDATE' and not new.deleted then
    if new.kind = 'poll' and coalesce((d ->> 'closed')::boolean, false) and not coalesce((old.data ->> 'closed')::boolean, false) then
      perform public.log_event(new.trip_id, 'poll_closed', new.id, jsonb_build_object('q', left(coalesce(d ->> 'q', ''), 80), 'winner', left(coalesce(d ->> 'winnerTitle', ''), 80)), who);
    elsif new.kind = 'task' and coalesce((d ->> 'done')::boolean, false) and not coalesce((old.data ->> 'done')::boolean, false) then
      perform public.log_event(new.trip_id, 'task_done', new.id, jsonb_build_object('text', left(coalesce(d ->> 'text', ''), 80)), who);
    elsif new.kind = 'avail' then
      perform public.log_event(new.trip_id, 'avail_set', new.id, '{}'::jsonb, who);
    end if;
  end if;
  return null;
end $$;
drop trigger if exists trip_entries_event on public.trip_entries;
create trigger trip_entries_event after insert or update on public.trip_entries for each row execute function public.trip_entries_event();

create or replace function public.trip_members_event()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' and new.role <> 'owner' then
    perform public.log_event(new.trip_id, 'member_joined', new.user_id::text, '{}'::jsonb, new.user_id);
  elsif tg_op = 'DELETE' and exists (select 1 from public.trips where id = old.trip_id) then
    perform public.log_event(old.trip_id, 'member_left', old.user_id::text, '{}'::jsonb, old.user_id);
  end if;
  return null;
end $$;
drop trigger if exists trip_members_event on public.trip_members;
create trigger trip_members_event after insert or delete on public.trip_members for each row execute function public.trip_members_event();

-- Old events are not worth keeping: a trip keeps its latest 300.
create or replace function public.trim_events()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  delete from public.trip_events where trip_id = new.trip_id and id < (
    select min(id) from (select id from public.trip_events where trip_id = new.trip_id order by id desc limit 300) latest);
  return null;
end $$;
drop trigger if exists trip_events_trim on public.trip_events;
create trigger trip_events_trim after insert on public.trip_events for each row execute function public.trim_events();

-- ---------------------------------------------------------------------------------------------------
-- Push notifications: each device registers its FCM token; a new event asks the `notify` Edge Function
-- to tell the other members. The function's address lives in app_config so this file stays generic.
-- ---------------------------------------------------------------------------------------------------
create table if not exists public.push_tokens (
  token text primary key check (char_length(token) between 20 and 4096),
  user_id uuid not null references auth.users (id) on delete cascade,
  platform text not null default 'android',
  lang text not null default 'tr' check (lang in ('tr', 'en')),
  muted uuid[] not null default '{}',
  updated_at timestamptz not null default now()
);
create index if not exists push_tokens_user_idx on public.push_tokens (user_id);
alter table public.push_tokens enable row level security;
drop policy if exists tokens_own on public.push_tokens;
create policy tokens_own on public.push_tokens for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create table if not exists public.app_config (key text primary key, value text not null);
alter table public.app_config enable row level security; -- no policies: only the database itself reads it

create or replace function public.notify_event()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  url text;
begin
  select value into url from public.app_config where key = 'notify_url';
  if url is null or to_regnamespace('net') is null then return null; end if;
  if new.kind in ('avail_set', 'item_changed') then return null; end if; -- feed only, too chatty for a buzz
  execute 'select net.http_post(url := $1, body := $2, headers := ''{"Content-Type": "application/json"}''::jsonb)'
    using url, jsonb_build_object('event', new.id);
  return null;
exception when others then
  return null; -- a notification problem must never block an edit
end $$;
drop trigger if exists trip_events_notify on public.trip_events;
create trigger trip_events_notify after insert on public.trip_events for each row execute function public.notify_event();

-- ---------------------------------------------------------------------------------------------------
-- Realtime and account deletion
-- ---------------------------------------------------------------------------------------------------
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin execute 'alter publication supabase_realtime add table public.trip_entries'; exception when duplicate_object then null; end;
    begin execute 'alter publication supabase_realtime add table public.trip_events'; exception when duplicate_object then null; end;
  end if;
end $$;
