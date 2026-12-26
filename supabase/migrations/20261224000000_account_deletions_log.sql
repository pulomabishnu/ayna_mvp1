-- Count every deleted account, however it was deleted (in-app "Delete my account",
-- or the team deleting it from the Supabase dashboard after an email request).
-- Keeps no email, name or health data: only when the account was made, when it was
-- deleted, and how the person signed in. Sent to PostHog as daily_accounts_deleted (api/analytics-daily.js) for the "deleted accounts" count.

create table if not exists public.account_deletions (
  id bigint generated always as identity primary key,
  deleted_at timestamptz not null default now(),
  account_created_at timestamptz,
  auth_provider text,
  is_team boolean not null default false -- ayna team test accounts, left out of the PostHog count
);
alter table public.account_deletions add column if not exists is_team boolean not null default false;

alter table public.account_deletions enable row level security;
-- No policies: only the service role can read it. api/analytics-daily.js sends the daily count to PostHog.
revoke all on public.account_deletions from anon, authenticated;

create or replace function public.log_account_deletion()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  begin
    insert into public.account_deletions (account_created_at, auth_provider, is_team)
    values (old.created_at, coalesce(old.raw_app_meta_data->>'provider', 'email'),
            coalesce(lower(old.email) like '%@aynahealth.co', false));
  exception when others then
    -- Never block a deletion because logging failed.
    raise warning 'log_account_deletion failed: %', sqlerrm;
  end;
  return old;
end;
$$;

drop trigger if exists on_auth_user_deleted on auth.users;
create trigger on_auth_user_deleted
  after delete on auth.users
  for each row execute function public.log_account_deletion();

-- Known deletions from before this log existed (found by comparing past send lists
-- with current accounts on Dec 23, 2026). Times are unknown, so they carry no dates.
insert into public.account_deletions (deleted_at, account_created_at, auth_provider)
select '2026-12-23T00:00:00Z', null, 'backfill'
where not exists (select 1 from public.account_deletions where auth_provider = 'backfill');
