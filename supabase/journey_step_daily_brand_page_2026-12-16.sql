-- Dec 16 2026 (later): the For brands page (/for-brands) steps: brands_page_viewed and its
-- Book a demo / Email us / Sign in buttons. Includes everything in journey_step_daily_app_ctas_2026-12-16.sql. Run once in the Supabase SQL Editor. Safe to re-run.
alter table public.journey_step_daily drop constraint if exists journey_step_daily_step_check;
alter table public.journey_step_daily add constraint journey_step_daily_step_check
  check (step in ('landed', 'sign_up_free_clicked', 'quiz_started', 'quiz_completed', 'health_connected', 'account_created', 'cta_signup_topbar', 'cta_login_topbar', 'cta_pricing_topbar', 'cta_shop_topbar', 'cta_library_topbar', 'cta_community_topbar', 'cta_ask_topbar', 'cta_cart_topbar', 'cta_signup_hero', 'cta_signup_problem', 'cta_signup_demo', 'cta_signup_testimonials', 'cta_signup_end', 'cta_finish_quiz', 'cta_start_over', 'cta_go_home', 'cta_search', 'cta_brands', 'cta_how_we_match', 'cta_see_all_products', 'cta_product_card', 'cta_sources', 'cta_library', 'cta_read_article', 'cta_community', 'cta_meet_us', 'cta_get_pro', 'cta_pro_yearly', 'cta_pro_monthly', 'cta_see_pro', 'cta_faq_ask_us', 'cta_app_hero', 'cta_app_nav', 'cta_app_band', 'cta_app_end', 'cta_app_hero_android', 'cta_app_band_android', 'cta_app_end_android', 'brands_page_viewed', 'cta_brands_email', 'cta_brands_demo', 'cta_brands_signin'));

create or replace function public.record_journey_step(p_step text, p_platform text)
returns void
language sql
security definer
set search_path = public
as $$
  insert into public.journey_step_daily (day, step, platform, count)
  select (now() at time zone 'utc')::date, p_step, p_platform, 1
  where p_step in ('landed', 'sign_up_free_clicked', 'quiz_started', 'quiz_completed', 'health_connected', 'account_created', 'cta_signup_topbar', 'cta_login_topbar', 'cta_pricing_topbar', 'cta_shop_topbar', 'cta_library_topbar', 'cta_community_topbar', 'cta_ask_topbar', 'cta_cart_topbar', 'cta_signup_hero', 'cta_signup_problem', 'cta_signup_demo', 'cta_signup_testimonials', 'cta_signup_end', 'cta_finish_quiz', 'cta_start_over', 'cta_go_home', 'cta_search', 'cta_brands', 'cta_how_we_match', 'cta_see_all_products', 'cta_product_card', 'cta_sources', 'cta_library', 'cta_read_article', 'cta_community', 'cta_meet_us', 'cta_get_pro', 'cta_pro_yearly', 'cta_pro_monthly', 'cta_see_pro', 'cta_faq_ask_us', 'cta_app_hero', 'cta_app_nav', 'cta_app_band', 'cta_app_end', 'cta_app_hero_android', 'cta_app_band_android', 'cta_app_end_android', 'brands_page_viewed', 'cta_brands_email', 'cta_brands_demo', 'cta_brands_signin')
    and p_platform in ('web', 'ios_app', 'android_app')
  on conflict (day, step, platform) do update set count = public.journey_step_daily.count + 1
$$;

revoke all on function public.record_journey_step(text, text) from public, anon, authenticated;
grant execute on function public.record_journey_step(text, text) to service_role;
