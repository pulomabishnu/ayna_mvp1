-- Brand Studio: each person's name, asked once at sign-in, so everyone can see who wrote a message.
-- Additive only. Service role only (RLS on, no policies).
create table if not exists public.brand_studio_profiles (
  email text primary key check (email = lower(email)),
  full_name text not null check (char_length(full_name) between 2 and 80),
  updated_at timestamptz not null default now()
);
alter table public.brand_studio_profiles enable row level security;
-- The name at the time a message was written.
alter table public.brand_studio_messages add column if not exists author_name text check (char_length(author_name) <= 80);
