-- Brand Studio billing (Dec 3, 2026). NOT APPLIED: needs Ameera's approval.
-- Additive only: two new tables, no change to any existing table.
-- Service role only (RLS on, no policies), like partner_brand_members.

create table if not exists public.brand_studio_subscriptions (
  brand text primary key,
  status text not null default 'none',            -- Stripe subscription status
  stripe_customer_id text,
  stripe_subscription_id text unique,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.brand_studio_subscriptions enable row level security;

-- Future commission on attributable sales. Rate stays null and status
-- 'not_active' until terms are agreed in writing with the brand. Nothing reads
-- a rate from here until then.
create table if not exists public.brand_studio_commission_terms (
  brand text primary key,
  status text not null default 'not_active' check (status in ('not_active', 'agreed', 'paused', 'ended')),
  rate_bps integer check (rate_bps is null or (rate_bps >= 0 and rate_bps <= 10000)),
  attribution_window_days integer,
  agreed_at timestamptz,
  agreed_by text,
  notes text,
  updated_at timestamptz not null default now()
);
alter table public.brand_studio_commission_terms enable row level security;
