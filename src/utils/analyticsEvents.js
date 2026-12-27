import posthog from 'posthog-js';
import { localDayKey, localDaysBetween } from './localDate.js';
import { countJourneyStep } from './journeyStep.js';

/**
 * Retention and sales tracking (all-pages brief v3, "Retention and sales").
 * One place for the event names and their allowed properties, so every page
 * sends the same thing. NO health details: only ids, the surface, counts,
 * booleans and short enums. Anything else passed in is dropped here (and
 * main.jsx before_send still scrubs). Analytics never break the page.
 *
 * What each answers in PostHog:
 *   quiz start -> first match   funnel quiz_started -> first_match_shown (seconds_to_match)
 *   D1 / D7 / D30               retention insight on app_opened (or $screen / $pageview);
 *                               days_since_first_open lets a trend read it without a cohort
 *   check-ins per week          checkin_logged.checkins_this_week
 *   notification opt-in         notification_prompt_answered.granted
 *   card CTR                    product_card_clicked / product_card_viewed (same surface)
 *   PDP -> retailer CTR         pdp_retailer_clicked / pdp_viewed
 *   products with >= 5 reviews  unique product_id on pdp_viewed where has_5_reviews
 */
export const EVENTS = {
  QUIZ_STARTED: 'quiz_started',
  FIRST_MATCH_SHOWN: 'first_match_shown',
  APP_OPENED: 'app_opened',
  CHECKIN_LOGGED: 'checkin_logged',
  NOTIFICATION_PROMPT_ANSWERED: 'notification_prompt_answered',
  PRODUCT_CARD_VIEWED: 'product_card_viewed',
  PRODUCT_CARD_CLICKED: 'product_card_clicked',
  PDP_VIEWED: 'pdp_viewed',
  PDP_RETAILER_CLICKED: 'pdp_retailer_clicked',
};

// Allowed property keys and their type. Nothing else leaves the device.
const ALLOWED = {
  surface: 'enum', // 'web' | 'app' | 'mobile_web'
  where: 'id', // page or block id, e.g. 'today', 'explore_for_you', 'rundown'
  product_id: 'id',
  // Product name and brand: kept by before_send only for visitors who turned
  // analytics on (analyticsSanitize PRODUCT_KEYS); stripped for everyone else.
  product_name: 'text',
  brand: 'text',
  retailer: 'id',
  position: 'count',
  matches_count: 'count',
  seconds_to_match: 'count',
  days_since_first_open: 'count',
  checkins_this_week: 'count',
  review_count: 'count',
  has_5_reviews: 'bool',
  granted: 'bool',
  prompt: 'id', // 'after_rundown' | 'settings'
  signed_in: 'bool',
};
const SURFACES = new Set(['web', 'app', 'mobile_web']);
const ID = /^[a-z0-9][a-z0-9_.:-]{0,63}$/i;

/** Keep only allowed keys with safe values (exported for tests). */
export function cleanProps(props = {}) {
  const out = {};
  for (const [k, v] of Object.entries(props || {})) {
    const type = ALLOWED[k];
    if (!type || v == null) continue;
    if (type === 'enum' && SURFACES.has(v)) out[k] = v;
    else if (type === 'id' && ID.test(String(v))) out[k] = String(v);
    else if (type === 'count' && Number.isFinite(Number(v)) && Number(v) >= 0) out[k] = Math.round(Number(v));
    else if (type === 'bool') out[k] = Boolean(v);
    else if (type === 'text') {
      const s = String(v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); // eslint-disable-line no-control-regex
      if (s) out[k] = s;
    }
  }
  return out;
}

let client = posthog;
/** Tests swap the client. */
export function setAnalyticsClient(c) { client = c || posthog; }

export function trackEvent(name, props = {}) {
  if (!Object.values(EVENTS).includes(name)) return;
  try { client.capture(name, cleanProps(props)); } catch { /* analytics never blocks */ }
}

const store = {
  get(k) { try { return window.localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { window.localStorage.setItem(k, v); } catch { /* private mode */ } },
};
const K_QUIZ = 'ayna:an:quiz_started_at';
const K_FIRST_MATCH = 'ayna:an:first_match_done';
const K_FIRST_OPEN = 'ayna:an:first_open_day';
const K_LAST_OPEN = 'ayna:an:last_open_day';
const K_CHECKINS = 'ayna:an:checkin_days';
const seen = new Set();

/** Quiz started (first question on screen). Remembers the time for first_match_shown. */
export function trackQuizStarted({ surface, signed_in = false } = {}) {
  store.set(K_QUIZ, String(Date.now()));
  trackEvent(EVENTS.QUIZ_STARTED, { surface, signed_in });
  countJourneyStep('quiz_started'); // anonymous daily count (journeyStep.js)
}

/** First match on screen, once per device. */
export function trackFirstMatchShown({ surface, matches_count = 0 } = {}) {
  if (store.get(K_FIRST_MATCH)) return;
  store.set(K_FIRST_MATCH, '1');
  const started = Number(store.get(K_QUIZ));
  const seconds = started > 0 ? Math.max(0, Math.round((Date.now() - started) / 1000)) : undefined;
  trackEvent(EVENTS.FIRST_MATCH_SHOWN, { surface, matches_count, seconds_to_match: seconds });
}

// Dec 27: anonymous return windows for the step counter (journeyStep.js RETURN_STEPS). Set only on devices
// first opened after this shipped, so older devices never look like new ones.
const K_ANON_COHORT = 'ayna:an:anon_return_cohort';
const K_ANON_SENT = 'ayna:an:anon_return_sent';
/** Which return window a day count falls in (exported for tests). */
export function returnWindow(days) {
  if (!(days >= 1)) return null;
  if (days === 1) return 'device_back_day_1';
  if (days <= 7) return 'device_back_week_1';
  if (days <= 14) return 'device_back_week_2';
  if (days <= 30) return 'device_back_month_1';
  return 'device_back_after_30';
}
function countReturn(isNewDevice, days) {
  if (isNewDevice) { store.set(K_ANON_COHORT, '1'); countJourneyStep('device_first_open'); return; }
  if (store.get(K_ANON_COHORT) !== '1') return;
  const step = returnWindow(days);
  if (!step) return;
  let sent = [];
  try { sent = JSON.parse(store.get(K_ANON_SENT) || '[]'); } catch { sent = []; }
  if (!Array.isArray(sent) || sent.includes(step)) return;
  store.set(K_ANON_SENT, JSON.stringify([...sent, step]));
  countJourneyStep(step);
}

/** App or site opened; at most once per local day. Feeds D1/D7/D30. */
export function trackAppOpened({ surface, signed_in = false } = {}, now = new Date()) {
  const today = localDayKey(now);
  if (store.get(K_LAST_OPEN) === today) return;
  store.set(K_LAST_OPEN, today);
  let first = store.get(K_FIRST_OPEN);
  const isNewDevice = !first;
  if (!first) { first = today; store.set(K_FIRST_OPEN, today); }
  const days = Math.max(0, localDaysBetween(first, today) || 0);
  trackEvent(EVENTS.APP_OPENED, { surface, signed_in, days_since_first_open: days });
  countReturn(isNewDevice, days);
}

/** A daily check-in saved. Sends how many local days this week (last 7) had one; never what was logged. */
export function trackCheckin({ surface, where = 'today' } = {}, now = new Date()) {
  const today = localDayKey(now);
  let days = [];
  try { days = JSON.parse(store.get(K_CHECKINS) || '[]'); } catch { days = []; }
  days = [...new Set([...days.filter((d) => typeof d === 'string' && localDaysBetween(d, today) < 7 && localDaysBetween(d, today) >= 0), today])];
  store.set(K_CHECKINS, JSON.stringify(days));
  trackEvent(EVENTS.CHECKIN_LOGGED, { surface, where, checkins_this_week: days.length });
}

/** The notification prompt was answered. */
export function trackNotificationPrompt({ surface, granted, prompt = 'after_rundown' } = {}) {
  trackEvent(EVENTS.NOTIFICATION_PROMPT_ANSWERED, { surface, granted, prompt });
}

/** A product card was on screen (once per surface/where/product per page load). */
export function trackCardViewed({ surface, where, product_id, product_name, brand, position } = {}) {
  const key = `${surface}:${where}:${product_id}`;
  if (!product_id || seen.has(key)) return;
  seen.add(key);
  trackEvent(EVENTS.PRODUCT_CARD_VIEWED, { surface, where, product_id, product_name, brand, position });
}

export function trackCardClicked({ surface, where, product_id, position } = {}) {
  trackEvent(EVENTS.PRODUCT_CARD_CLICKED, { surface, where, product_id, position });
}

/** Product page opened, with its review count (for "products with >= 5 reviews"). */
export function trackPdpViewed({ surface, product_id, review_count = 0 } = {}) {
  trackEvent(EVENTS.PDP_VIEWED, { surface, product_id, review_count, has_5_reviews: review_count >= 5 });
}

export function trackPdpRetailerClicked({ surface, product_id, retailer } = {}) {
  trackEvent(EVENTS.PDP_RETAILER_CLICKED, { surface, product_id, retailer });
}

/** Surface for an event: the native app or /mobile-preview is 'app'; a phone-width website is 'mobile_web'. */
export function eventSurface() {
  if (typeof window === 'undefined') return 'web';
  if (window.Capacitor?.isNativePlatform?.() || window.location?.pathname?.startsWith('/mobile-preview')) return 'app';
  return window.matchMedia?.('(max-width: 767px)').matches ? 'mobile_web' : 'web';
}
