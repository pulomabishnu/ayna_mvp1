-- Website Update #1 (2026-12-10): the app-first home page's new buttons, counted like the other
-- landing buttons (anonymous per-day counts, api/step.js). Replaces the allowed-step list in
-- journey_step_daily_ctas_2026-11-11.sql; nothing else changes. A person runs this in the Supabase
-- SQL Editor. Until it runs, the new steps are simply ignored (no errors, no rows).
--   cta_app_topbar          Get the app in the top bar
--   cta_for_brands_topbar   For brands in the top bar
--   cta_app_hero            Get the free (iPhone) app in the hero
--   cta_app_hero_link       Get the iPhone app link under Go to your Home (signed in)
--   cta_app_end             Get the free (iPhone) app in the pink close
--   cta_app_end_link        the same link in the close (signed in)
--   cta_for_brands          Apply for Brand Studio (For brands section)
--   cta_money               How ayna makes money
--   cta_web_topbar          Use ayna on the web in the top bar (signed-out home page)

alter table public.journey_step_daily drop constraint if exists journey_step_daily_step_check;
alter table public.journey_step_daily add constraint journey_step_daily_step_check
  check (step in ('landed', 'sign_up_free_clicked', 'quiz_started', 'quiz_completed', 'health_connected', 'account_created', 'cta_signup_topbar', 'cta_login_topbar', 'cta_pricing_topbar', 'cta_shop_topbar', 'cta_library_topbar', 'cta_community_topbar', 'cta_ask_topbar', 'cta_cart_topbar', 'cta_signup_hero', 'cta_signup_problem', 'cta_signup_demo', 'cta_signup_testimonials', 'cta_signup_end', 'cta_finish_quiz', 'cta_start_over', 'cta_go_home', 'cta_search', 'cta_brands', 'cta_how_we_match', 'cta_see_all_products', 'cta_product_card', 'cta_sources', 'cta_library', 'cta_read_article', 'cta_community', 'cta_meet_us', 'cta_get_pro', 'cta_pro_yearly', 'cta_pro_monthly', 'cta_see_pro', 'cta_faq_ask_us', 'cta_app_topbar', 'cta_for_brands_topbar', 'cta_app_hero', 'cta_app_hero_link', 'cta_app_end', 'cta_app_end_link', 'cta_for_brands', 'cta_money', 'cta_web_topbar'));

create or replace function public.record_journey_step(p_step text, p_platform text)
returns void
language sql
security definer
set search_path = public
as $$
  insert into public.journey_step_daily (day, step, platform, count)
  select (now() at time zone 'utc')::date, p_step, p_platform, 1
  where p_step in ('landed', 'sign_up_free_clicked', 'quiz_started', 'quiz_completed', 'health_connected', 'account_created', 'cta_signup_topbar', 'cta_login_topbar', 'cta_pricing_topbar', 'cta_shop_topbar', 'cta_library_topbar', 'cta_community_topbar', 'cta_ask_topbar', 'cta_cart_topbar', 'cta_signup_hero', 'cta_signup_problem', 'cta_signup_demo', 'cta_signup_testimonials', 'cta_signup_end', 'cta_finish_quiz', 'cta_start_over', 'cta_go_home', 'cta_search', 'cta_brands', 'cta_how_we_match', 'cta_see_all_products', 'cta_product_card', 'cta_sources', 'cta_library', 'cta_read_article', 'cta_community', 'cta_meet_us', 'cta_get_pro', 'cta_pro_yearly', 'cta_pro_monthly', 'cta_see_pro', 'cta_faq_ask_us', 'cta_app_topbar', 'cta_for_brands_topbar', 'cta_app_hero', 'cta_app_hero_link', 'cta_app_end', 'cta_app_end_link', 'cta_for_brands', 'cta_money', 'cta_web_topbar')
    and p_platform in ('web', 'ios_app', 'android_app')
  on conflict (day, step, platform) do update set count = public.journey_step_daily.count + 1
$$;

revoke all on function public.record_journey_step(text, text) from public, anon, authenticated;
grant execute on function public.record_journey_step(text, text) to service_role;
