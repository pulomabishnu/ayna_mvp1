-- Marketing-email opt-in at sign-up (Dec 29).
-- Idempotent: safe to re-run. NOT applied automatically; run it once in the Supabase SQL editor.
--
-- The sign-up forms (website AuthGate.jsx and app SigninScreen.jsx) now show an optional,
-- unticked box: "Yes, email me when ayna launches new features, events and perks made for me.
-- These are marketing emails, and I can unsubscribe anytime." The choice is saved in
-- user_metadata.marketing_emails_opt_in (true/false), with the time and wording version.
--
-- This trigger copies that choice into Email settings the moment it is first recorded:
-- ticked   -> "ayna announcements" and "Partner news" on
-- unticked -> both off
-- It fires on insert (email/phone sign-up) and on the later metadata update (Google/Apple
-- sign-up writes consent after the redirect). It only acts the first time the field appears,
-- so it never overrides what she later changes in Email settings, and accounts created before
-- this change (no field in their metadata) are left exactly as they are.

create or replace function public.ayna_marketing_opt_in_from_metadata()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_new text := new.raw_user_meta_data ->> 'marketing_emails_opt_in';
  v_old text := case when tg_op = 'UPDATE' then old.raw_user_meta_data ->> 'marketing_emails_opt_in' else null end;
  v_on boolean;
begin
  if v_new is null or v_new not in ('true', 'false') or v_old is not null then
    return new;
  end if;
  v_on := v_new = 'true';
  insert into public.email_preferences (user_id, prefs)
  values (new.id, jsonb_build_object('announcements', v_on, 'partners', v_on))
  on conflict (user_id) do update
    set prefs = public.email_preferences.prefs || jsonb_build_object('announcements', v_on, 'partners', v_on),
        updated_at = now();
  return new;
exception when others then
  -- Never block a sign-up over an email setting.
  raise warning 'ayna_marketing_opt_in_from_metadata: %', sqlerrm;
  return new;
end
$$;

revoke all on function public.ayna_marketing_opt_in_from_metadata() from public, anon, authenticated;

drop trigger if exists ayna_marketing_opt_in_from_metadata on auth.users;
create trigger ayna_marketing_opt_in_from_metadata
  after insert or update of raw_user_meta_data on auth.users
  for each row execute function public.ayna_marketing_opt_in_from_metadata();
