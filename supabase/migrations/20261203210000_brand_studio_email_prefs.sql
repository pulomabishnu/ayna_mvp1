-- Brand Studio: which emails each person wants. A missing row means every email is on.
-- Additive only. Service role only (RLS on, no policies).
create table if not exists public.brand_studio_email_prefs (
  email text primary key check (email = lower(email)),
  messages boolean not null default true,
  weekly boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.brand_studio_email_prefs enable row level security;
