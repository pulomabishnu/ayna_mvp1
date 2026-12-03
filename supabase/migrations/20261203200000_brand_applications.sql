-- Brand Studio: applications from brands that want in, and removable brand responses.
-- Additive only. Service role only (RLS on, no policies).
create table if not exists public.brand_studio_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  brand text not null check (char_length(brand) between 1 and 120),
  website text check (char_length(website) <= 300),
  contact_name text not null check (char_length(contact_name) between 2 and 80),
  email text not null check (char_length(email) between 3 and 254),
  title text check (char_length(title) <= 80),
  categories text[] not null default '{}',
  product_count text check (char_length(product_count) <= 20),
  sells_at text check (char_length(sells_at) <= 300),
  message text check (char_length(message) <= 2000),
  status text not null default 'new' check (status in ('new', 'invited', 'declined')),
  reviewed_by text,
  reviewed_at timestamptz,
  deleted_at timestamptz
);
alter table public.brand_studio_applications enable row level security;
-- The ayna team can remove a brand response (hidden, kept as a record).
alter table public.partner_submissions add column if not exists deleted_at timestamptz;
