-- Claim research review sign-off (Dec 3, 2026). NOT APPLIED: needs Ameera's approval.
-- One row per brand: the ayna team marks a brand's claim research reviewed (or back to draft).
-- Additive only. Service role only (RLS on, no policies).
create table if not exists public.claim_reviews (
  brand text primary key,
  status text not null default 'draft' check (status in ('draft', 'reviewed')),
  note text check (note is null or char_length(note) <= 1000),
  reviewed_by text,
  reviewed_at timestamptz
);
alter table public.claim_reviews enable row level security;
