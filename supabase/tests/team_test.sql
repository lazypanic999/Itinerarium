-- Behaviour tests for 002_team_features.sql. Run after the stub and both migrations.
\set ON_ERROR_STOP on
insert into auth.users (id, email, raw_user_meta_data) values
  ('11111111-1111-1111-1111-111111111111', 'dogu@example.com', '{"full_name":"Doğu"}'),
  ('22222222-2222-2222-2222-222222222222', 'isil@example.com', '{"full_name":"Işıl"}'),
  ('33333333-3333-3333-3333-333333333333', 'x@example.com', '{}');
grant all on all tables in schema public to authenticated;
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
insert into public.trips (id, owner_id, place, dates) values ('bbbbbbbb-0000-0000-0000-000000000001', auth.uid(), '{"id":"roma"}', '["2026-12-27","2026-12-28"]');
insert into public.trip_items (trip_id, id, day, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'act-0001', '2026-12-27', '{"title":"Kolezyum","time":"09:00"}');
select public.create_invite('bbbbbbbb-0000-0000-0000-000000000001') as code \gset
insert into public.trip_entries (trip_id, id, kind, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'exp-0001', 'expense', '{"amount":40,"cur":"EUR","note":"Pizza","payer":"11111111-1111-1111-1111-111111111111"}');
insert into public.trip_entries (trip_id, id, kind, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'poll-0001', 'poll', '{"q":"Akşam nereye?","options":[{"id":"a","title":"Trastevere"},{"id":"b","title":"Testaccio"}]}');
insert into public.trip_entries (trip_id, id, kind, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'vote:poll-0001:11111111-1111-1111-1111-111111111111', 'vote', '{"poll":"poll-0001","option":"a"}');

select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
select public.join_trip(:'code');
do $$ begin
  -- someone else's vote cannot be written
  begin
    insert into public.trip_entries (trip_id, id, kind, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'vote:poll-0001:11111111-1111-1111-1111-111111111111', 'vote', '{"option":"b"}')
      on conflict (trip_id, id) do update set data = excluded.data;
    raise exception 'foreign vote should fail';
  exception when insufficient_privilege then null; end;
  insert into public.trip_entries (trip_id, id, kind, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'vote:poll-0001:22222222-2222-2222-2222-222222222222', 'vote', '{"poll":"poll-0001","option":"b"}');
  insert into public.trip_entries (trip_id, id, kind, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'cmt-0001', 'comment', '{"act":"act-0001","text":"Bilet önceden alınmalı"}');
  insert into public.trip_entries (trip_id, id, kind, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'task-0001', 'task', '{"text":"Müze kartı al"}');
  update public.trip_entries set data = data || '{"done":true}' where id = 'task-0001';
  update public.trip_items set data = data || '{"done":true}' where id = 'act-0001';
  update public.trip_items set data = data || '{"time":"10:00"}' where id = 'act-0001';
  update public.trip_items set data = data || '{"time":"10:30"}' where id = 'act-0001';
  assert (select count(*) from public.trip_entries) = 6, 'member sees all entries';
end $$;

select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$ begin
  -- only the author can change a comment
  update public.trip_entries set data = '{"text":"değişti"}' where id = 'cmt-0001';
  assert (select data ->> 'text' from public.trip_entries where id = 'cmt-0001') = 'Bilet önceden alınmalı', 'comment protected';
  update public.trip_entries set data = data || '{"closed":true,"winnerTitle":"Trastevere"}' where id = 'poll-0001';
end $$;

-- two activities added in a row by the same person become one counted event
insert into public.trip_items (trip_id, id, day, data) values ('bbbbbbbb-0000-0000-0000-000000000001', 'act-0002', '2026-12-28', '{"title":"Vatikan"}'), ('bbbbbbbb-0000-0000-0000-000000000001', 'act-0003', '2026-12-28', '{"title":"Pantheon"}');
do $$ begin
  assert (select count(*) from public.trip_events where kind = 'item_added') = 1, 'bulk adds collapse';
  assert (select (info ->> 'count')::int from public.trip_events where kind = 'item_added') = 2, 'count kept';
end $$;
select set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', false);
do $$ begin
  assert (select count(*) from public.trip_entries) = 0, 'stranger sees no entries';
  assert (select count(*) from public.trip_events) = 0, 'stranger sees no events';
end $$;

select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$
declare k text;
begin
  select string_agg(kind, ',' order by id) into k from public.trip_events;
  raise notice 'events: %', k;
  assert k = 'member_joined,comment_added,task_added,task_done,item_done,item_changed,poll_closed,item_added', 'event log: ' || k;
  assert (select info ->> 'title' from public.trip_events where kind = 'comment_added') = 'Kolezyum', 'comment event names the activity';
  -- push tokens are private
  insert into public.push_tokens (token, user_id) values (repeat('t', 40), auth.uid());
end $$;
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
do $$ begin
  assert (select count(*) from public.push_tokens) = 0, 'tokens are private';
  begin
    insert into public.push_tokens (token, user_id) values (repeat('u', 40), '11111111-1111-1111-1111-111111111111');
    raise exception 'token for someone else should fail';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
\echo 'ALL TEAM TESTS PASSED'
