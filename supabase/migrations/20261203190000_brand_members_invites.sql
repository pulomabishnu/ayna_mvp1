-- Brand Studio invites: when someone first opened Brand Studio, and when their invite was last emailed.
-- Additive only.
alter table public.partner_brand_members add column if not exists joined_at timestamptz;
alter table public.partner_brand_members add column if not exists last_invited_at timestamptz;
