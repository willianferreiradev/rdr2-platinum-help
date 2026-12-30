begin;
create table public.guide_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<=1000000),
  revision uuid not null
);
alter table public.guide_progress enable row level security;
create policy own_progress on public.guide_progress for all to authenticated
  using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
grant select,insert,update on public.guide_progress to authenticated;
commit;
