-- Brand Studio messages (Dec 3, 2026). NOT APPLIED: needs Ameera's approval.
-- One shared thread per brand between the ayna team and that brand's people.
-- Additive only. Service role only (RLS on, no policies): every read and write
-- goes through /api/partner-messages, which checks who may see which brand.

create table if not exists public.brand_studio_messages (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  author_email text not null,
  author_side text not null check (author_side in ('ayna', 'brand')),
  topic text not null default 'question' check (topic in ('question', 'feedback', 'product_update')),
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index if not exists brand_studio_messages_brand_created on public.brand_studio_messages (brand, created_at desc);
alter table public.brand_studio_messages enable row level security;
