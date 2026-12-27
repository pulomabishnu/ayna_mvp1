import { Capacitor } from '@capacitor/core';
import { apiUrl } from './apiUrl.js';
import { buyCountingRefused } from './productEventProps.js';
import { hasPersistedInternalBrowserMarker } from './founderAnalytics.js';
import { analyticsPlatform } from './analyticsPlatform.js';

/**
 * Anonymous journey step counter (same design as the Buy counter,
 * productEventProps.js countBuyClick). Tells /api/step "one visitor reached
 * this step on this platform". Only the step name and platform are sent: no
 * cookie, no account, no analytics id, no referrer. Stored as a daily count
 * per step in public.journey_step_daily.
 *
 * Runs before a consent choice and after Turn on. Nothing is sent after Keep
 * off, an account/app opt-out, or with Global Privacy Control
 * (buyCountingRefused), nor from founder browsers and test phones.
 * Fire-and-forget: never blocks or breaks the page.
 */
/**
 * Landing page buttons and links (2026-11-11), one step each. Counted on a
 * normal click only; the same skip rules as every other step. The main
 * "Sign up free" button still also counts as sign_up_free_clicked.
 */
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
export const JOURNEY_STEPS = new Set(['landed', 'sign_up_free_clicked', 'quiz_started', 'quiz_completed', 'health_connected', 'account_created', ...LANDING_CTA_STEPS, ...GO_STEPS, ...QUIZ_Q_STEPS, ...RETURN_STEPS]);

function currentPlatform() {
  try {
    const p = analyticsPlatform(Capacitor.isNativePlatform(), Capacitor.getPlatform());
    return p === 'ios_app' || p === 'android_app' ? p : 'web';
  } catch { return 'web'; }
}

export function countJourneyStep(step) {
  if (!JOURNEY_STEPS.has(step)) return;
  try {
    if (buyCountingRefused()) return;
    if (hasPersistedInternalBrowserMarker()) return;
    if (typeof fetch !== 'function') return;
    // Not sendBeacon: a beacon always carries the site's cookies.
    fetch(apiUrl('/api/step'), {
      method: 'POST',
      body: JSON.stringify({ s: step, pl: currentPlatform() }),
      headers: { 'Content-Type': 'text/plain' },
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    }).catch(() => {});
    // Dec 14 (Ameera: "so we can track right away"): the same anonymous step also goes to PostHog as
    // `journey_step` { step }, so funnels exist for the ~2 in 3 app users who never answer the analytics
    // card. Before a choice, before_send (essentialAnalytics.js) strips it to the step name and platform
    // with PostHog's cookieless id: no cookie, storage, person or account. Keep off and GPC send nothing.
    try { if (typeof window !== 'undefined') window.posthog?.capture?.('journey_step', { step }); } catch { /* never blocks */ }
  } catch { /* the counter never blocks the page */ }
}

/**
 * Is this page load the first of a visit? Uses no storage: a reload, or a
 * full page load that came from another ayna page, is not a new visit. The
 * app counts each cold start (main.jsx runs once per launch).
 */
export function isFirstLoadOfVisit({ doc = typeof document !== 'undefined' ? document : undefined, perf = typeof performance !== 'undefined' ? performance : undefined, isNative = false } = {}) {
  if (isNative) return true;
  try {
    const nav = perf?.getEntriesByType?.('navigation')?.[0];
    if (nav?.type === 'reload' || nav?.type === 'back_forward') return false;
  } catch { /* old browser: fall through */ }
  try {
    const ref = doc?.referrer ? new URL(doc.referrer) : null;
    const here = doc?.location?.hostname || '';
    if (ref && here && ref.hostname.replace(/^www\./, '') === here.replace(/^www\./, '')) return false;
  } catch { /* bad referrer: treat as a new visit */ }
  return true;
}

let landedSent = false;
/** Tests only. */
export function resetLandedForTests() { landedSent = false; }
/** "landed": once per page load, only for the first load of a visit. */
export function countLanded(opts = {}) {
  if (landedSent) return;
  landedSent = true;
  let native = false;
  try { native = Capacitor.isNativePlatform(); } catch { /* web */ }
  if (isFirstLoadOfVisit({ ...opts, isNative: native })) countJourneyStep('landed');
}
