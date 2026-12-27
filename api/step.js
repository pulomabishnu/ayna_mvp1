/* global process, Buffer */
// Anonymous journey step counter. The site and the app send
// { s: "<step>", pl: "<platform>" } when a visitor reaches a step
// (src/utils/journeyStep.js countJourneyStep); this adds 1 to that step's
// count for today in public.journey_step_daily.
//
// Stored: day (UTC), step, platform, count. Nothing else: no IP, user agent,
// cookie, account or analytics id. The IP is used only in memory/Redis for
// rate limiting and is never written to Supabase. Unknown steps or platforms
// are ignored here and by the database function.
// Table + function: supabase/journey_step_daily_v6_buttons_2026-12-18.sql is the latest step list (a founder runs it;
// it replaces journey_step_daily_2026-11-11.sql and adds the landing buttons).
// Same design as the Buy counter (api/go.js).
import { createClient } from '@supabase/supabase-js';
import { getClientIp, rateLimit } from './_rateLimit.js';

// Landing page buttons (cta_*): supabase/journey_step_daily_ctas_2026-11-11.sql.
export const LANDING_CTA_STEPS = [
  // Top bar, while the landing page is open.
  'cta_signup_topbar', 'cta_login_topbar', 'cta_pricing_topbar', 'cta_shop_topbar', 'cta_library_topbar', 'cta_community_topbar', 'cta_ask_topbar', 'cta_cart_topbar',
  // The main "Sign up free" button, by where on the page it was pressed.
  'cta_signup_hero', 'cta_signup_problem', 'cta_signup_demo', 'cta_signup_testimonials', 'cta_signup_end',
  // The main button when it says something else, and "Start over" under it.
  'cta_finish_quiz', 'cta_start_over', 'cta_go_home',
  // Everything else on the page.
  'cta_search', 'cta_brands', 'cta_how_we_match', 'cta_see_all_products', 'cta_product_card', 'cta_sources', 'cta_library', 'cta_read_article', 'cta_community', 'cta_meet_us', 'cta_get_pro', 'cta_pro_yearly', 'cta_pro_monthly', 'cta_see_pro', 'cta_faq_ask_us',
  // Dec 16: the home page's App Store and Google Play buttons, by where they sit (HomeV6 appTap).
  'cta_app_hero', 'cta_app_nav', 'cta_app_band', 'cta_app_end', 'cta_app_hero_android', 'cta_app_band_android', 'cta_app_end_android',
  // Dec 16: the For brands page (/for-brands): views and its Book a demo, Email us and Sign in buttons.
  'brands_page_viewed', 'cta_brands_email', 'cta_brands_demo', 'cta_brands_signin',
  // Dec 18: the Dec 14 home page (HomeV6), one step per button so the dashboard can tell them apart.
  'cta_brands_nav', 'cta_login_nav', 'cta_web_nav', 'cta_web_hero', 'cta_web_end', 'cta_home_nav', 'cta_home_hero', 'cta_home_end',
  'cta_faq_free', 'cta_faq_brands_pay', 'cta_faq_health_info', 'cta_faq_match', 'cta_faq_money', 'cta_how_we_make_money',
  'cta_app_footer', 'cta_app_footer_android',
];
// Dec 25: tracked email links (/go/<target>, src/utils/goLinks.js). Not landing buttons.
export const GO_STEPS = ['go_appstore', 'go_review', 'go_focusgroup', 'go_wefunder'];
// Dec 27 (Ameera: "see where people are dropping off at every step, make everything anonymous"):
// which quiz question was reached, by its name only (never an answer). Questions that only some people
// see because of an earlier answer (pregnancy, trying to conceive, postpartum, cycle detail) are not
// counted, so a count can't say anything about her health. quiz_q_ready = reached her results.
export const QUIZ_Q_STEPS = ['name', 'age', 'life_stage', 'help_topics', 'support', 'safety', 'goals', 'conditions', 'allergies', 'medications',
  'products', 'avoid_repeat', 'formats', 'price_range', 'brand_openness', 'avoid_ingredients', 'prefer_ingredients', 'fsa_hsa', 'zip', 'trust',
  'recommendation_count', 'anything_else', 'connect', 'ready'].map((q) => `quiz_q_${q}`);
// Dec 27: anonymous return visits, counted once per device per window, from the device's own first open
// (no id leaves the phone or browser). Only devices first opened after this shipped are counted.
export const RETURN_STEPS = ['device_first_open', 'device_back_day_1', 'device_back_week_1', 'device_back_week_2', 'device_back_month_1', 'device_back_after_30'];
export const JOURNEY_STEPS = ['landed', 'sign_up_free_clicked', 'quiz_started', 'quiz_completed', 'health_connected', 'account_created', ...LANDING_CTA_STEPS, ...GO_STEPS, ...QUIZ_Q_STEPS, ...RETURN_STEPS];
export const JOURNEY_PLATFORMS = ['web', 'ios_app', 'android_app'];

/** { step, platform } from a fetch body or ?s=&pl=. Null if either is missing or unknown. Exported for tests. */
export function readStep(req) {
  let body = req.body;
  if (Buffer.isBuffer(body)) body = body.toString('utf8');
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const src = body && typeof body === 'object' ? body : {};
  const step = String(src.s ?? req.query?.s ?? '');
  const platform = String(src.pl ?? req.query?.pl ?? '');
  if (!JOURNEY_STEPS.includes(step) || !JOURNEY_PLATFORMS.includes(platform)) return null;
  return { step, platform };
}

let admin = null;
function getAdmin() {
  if (admin) return admin;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return admin;
}
/** Tests swap the database client. */
export function setStepAdminForTests(client) { admin = client; }

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  // The app (capacitor://localhost) posts here too.
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  const hit = readStep(req);
  // 204 for everything the caller can't act on: the page never waits on this.
  if (!hit) return res.status(204).end();

  const limit = await rateLimit(`step:${getClientIp(req)}`, { max: 60, windowSec: 600, failClosed: false });
  if (!limit.ok) return res.status(204).end();

  const db = getAdmin();
  if (!db) return res.status(204).end();
  const { error } = await db.rpc('record_journey_step', { p_step: hit.step, p_platform: hit.platform });
  if (error) console.error('[step] count failed:', error.code, error.message);
  return res.status(204).end();
}
