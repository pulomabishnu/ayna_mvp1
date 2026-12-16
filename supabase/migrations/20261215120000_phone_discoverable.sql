-- Find friends by phone number (founder, Dec 14). Run once in the Supabase SQL Editor. Safe to re-run.
-- A verified number is findable only after she turns on "Let friends find me by my phone number".
-- Default off, so nobody already in phone_numbers becomes findable without choosing it.
alter table public.phone_numbers
  add column if not exists discoverable boolean not null default false;
-- Owners update it through the existing phone_numbers_update_own policy; /api/find-friends reads it with
-- the service role. No new grants or policies are needed.
