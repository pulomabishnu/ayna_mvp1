-- Allergies and medicines typed in the quiz that ayna did not recognize (Dec 3, 2026).
-- NOT APPLIED: needs Ameera's approval and a privacy-policy line first. Additive only.
--
-- allergy_term_counts: how many devices typed each cleaned word, per kind and month. No user id,
--   session or other answers. Written only through bump_allergy_term().
-- allergy_terms: the ayna team's review of each word: mapped to a known allergen or medicine,
--   accepted as new (brands are asked about it), or dismissed.
-- Service role only (RLS on, no policies).

create table if not exists public.allergy_term_counts (
  kind text not null default 'allergy' check (kind in ('allergy', 'medication')),
  term text not null check (char_length(term) between 3 and 40),
  month date not null,
  count integer not null default 0,
  primary key (kind, term, month)
);
alter table public.allergy_term_counts enable row level security;

create table if not exists public.allergy_terms (
  kind text not null default 'allergy' check (kind in ('allergy', 'medication')),
  term text not null check (char_length(term) between 3 and 40),
  status text not null default 'pending' check (status in ('pending', 'mapped', 'new', 'dismissed')),
  mapped_to text,
  reviewed_by text,
  reviewed_at timestamptz,
  primary key (kind, term)
);
alter table public.allergy_terms enable row level security;

create or replace function public.bump_allergy_term(k text, t text, m date)
returns void language sql security definer set search_path = public as $$
  insert into public.allergy_term_counts (kind, term, month, count) values (k, t, m, 1)
  on conflict (kind, term, month) do update set count = public.allergy_term_counts.count + 1;
$$;
revoke all on function public.bump_allergy_term(text, text, date) from public, anon, authenticated;
