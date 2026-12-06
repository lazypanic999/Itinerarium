-- Behaviour tests for the policies and functions. Run after the stub and the migration; any failure raises.
\set ON_ERROR_STOP on
insert into auth.users (id, email, raw_user_meta_data) values
  ('11111111-1111-1111-1111-111111111111', 'dogu@example.com', '{"full_name":"Doğu","avatar_url":"https://x/a.png"}'),
  ('22222222-2222-2222-2222-222222222222', 'isil@example.com', '{"name":"Işıl"}'),
  ('33333333-3333-3333-3333-333333333333', 'stranger@example.com', '{}');
grant all on all tables in schema public to authenticated;

do $$ begin
  assert (select display_name from public.profiles where id = '11111111-1111-1111-1111-111111111111') = 'Doğu', 'profile created from Google name';
  assert (select display_name from public.profiles where id = '33333333-3333-3333-3333-333333333333') = 'stranger', 'falls back to e-mail name';
end $$;

-- Doğu creates a trip and an item
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
insert into public.trips (id, owner_id, place, dates) values ('aaaaaaaa-0000-0000-0000-000000000001', auth.uid(), '{"id":"roma"}', '["2026-12-27","2026-12-28"]');
insert into public.trip_items (trip_id, id, day, data) values ('aaaaaaaa-0000-0000-0000-000000000001', 'act-0001', '2026-12-27', '{"title":"Kolezyum"}');
select public.create_invite('aaaaaaaa-0000-0000-0000-000000000001') as code \gset
do $$ begin
  assert (select role from public.trip_members where user_id = auth.uid()) = 'owner', 'creator is owner';
  assert (select added_by from public.trip_items where id = 'act-0001') = auth.uid(), 'added_by stamped';
end $$;

-- A stranger sees nothing and cannot write
select set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', false);
do $$ begin
  assert (select count(*) from public.trips) = 0, 'stranger cannot read trips';
  assert (select count(*) from public.trip_items) = 0, 'stranger cannot read items';
  assert (select count(*) from public.profiles) = 1, 'stranger sees only own profile';
  begin
    insert into public.trip_items (trip_id, id, day, data) values ('aaaaaaaa-0000-0000-0000-000000000001', 'evil-01', '2026-12-27', '{}');
    raise exception 'stranger insert should fail';
  exception when insufficient_privilege then null; end;
  begin
    perform public.create_invite('aaaaaaaa-0000-0000-0000-000000000001');
    raise exception 'stranger invite should fail';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.trip_members (trip_id, user_id) values ('aaaaaaaa-0000-0000-0000-000000000001', auth.uid());
    raise exception 'direct member insert should fail';
  exception when insufficient_privilege then null; end;
end $$;

-- Işıl joins with the code, edits, sees Doğu's profile
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
select public.join_trip(lower(:'code')) = 'aaaaaaaa-0000-0000-0000-000000000001' as joined \gset
\if :joined
\else
  \echo 'join failed' \q
\endif
update public.trip_items set data = '{"title":"Kolezyum ve Forum"}' where id = 'act-0001';
insert into public.trip_items (trip_id, id, day, data) values ('aaaaaaaa-0000-0000-0000-000000000001', 'act-0002', '2026-12-28', '{"title":"Carbonara"}');
do $$ begin
  assert (select updated_by from public.trip_items where id = 'act-0001') = auth.uid(), 'updated_by stamped';
  assert (select added_by from public.trip_items where id = 'act-0001') = '11111111-1111-1111-1111-111111111111', 'added_by kept';
  assert (select count(*) from public.profiles) = 2, 'co-member profile visible';
  update public.trips set owner_id = auth.uid() where id = 'aaaaaaaa-0000-0000-0000-000000000001';
  assert (select owner_id from public.trips) = '11111111-1111-1111-1111-111111111111', 'owner cannot be taken over';
  delete from public.trips;
  assert (select count(*) from public.trips) = 1, 'editor cannot delete the trip';
end $$;

-- Doğu deletes his account: the trip survives and passes to Işıl
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
select public.delete_my_account();
reset role;
do $$ begin
  assert not exists (select 1 from auth.users where id = '11111111-1111-1111-1111-111111111111'), 'account deleted';
  assert not exists (select 1 from public.profiles where id = '11111111-1111-1111-1111-111111111111'), 'profile deleted';
  assert (select owner_id from public.trips where id = 'aaaaaaaa-0000-0000-0000-000000000001') = '22222222-2222-2222-2222-222222222222', 'trip handed over';
  assert (select role from public.trip_members where user_id = '22222222-2222-2222-2222-222222222222') = 'owner', 'heir is owner';
  assert (select count(*) from public.trip_items) = 2, 'items kept';
  assert (select added_by from public.trip_items where id = 'act-0001') is null, 'added_by cleared';
end $$;

-- Işıl leaves as the last member: the trip goes away
set role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
select public.leave_trip('aaaaaaaa-0000-0000-0000-000000000001');
reset role;
do $$ begin
  assert (select count(*) from public.trips) = 0, 'last member leaving deletes the trip';
  assert (select count(*) from public.trip_items) = 0, 'items cascade';
end $$;
\echo 'ALL POLICY TESTS PASSED'
