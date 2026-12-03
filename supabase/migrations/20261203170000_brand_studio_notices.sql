-- Brand Studio: which milestones a brand has already been emailed about, so each is mentioned once.
-- Additive only. Service role only (RLS on, no policies).
create table if not exists public.brand_studio_notices (
  brand text not null,
  key text not null check (char_length(key) between 1 and 60),
  sent_at timestamptz not null default now(),
  primary key (brand, key)
);
alter table public.brand_studio_notices enable row level security;
