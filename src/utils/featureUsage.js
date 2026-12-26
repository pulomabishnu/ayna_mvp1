import posthog from 'posthog-js';
import { eventSurface } from './analyticsEvents.js';

/**
 * One event for every feature: `feature_used { feature, action, surface }`.
 * The "Feature usage" PostHog dashboard breaks it down by feature and action,
 * so every feature (wishlist, ecosystem, routine, goals, medications, period,
 * community, articles, Ask ayna, reviews...) is counted the same way.
 *
 * Privacy (src/components/PrivacyPolicy.jsx, section 4): only WHICH feature was
 * used and WHAT kind of action. Never a value she logged (flow, pain, a dose,
 * a goal's text, a medication name), never free text, never a product name.
 * Only names from the lists below are sent; anything else is dropped.
 * Sent only after the change was made locally. Analytics never block the app.
 */
export const FEATURES = Object.freeze([
  'wishlist',            // save for later / wishlist
  'wrapped',             // ayna Wrapped story after the quiz
  'ecosystem',           // my ecosystem: products added, removed, built
  'routine',             // product routine plan
  'goals',               // goal tracker
  'medications',         // medication tracker
  'period',              // period / cycle log (flow)
  'symptom_log',         // daily log other than flow (pain, sleep, mood, skin...)
  'activities',          // day plan activities
  'photo_log',           // skin / hair photo log
  'monthly_checkin',
  'community_read',
  'community_post',
  'community_comment',
  'community_react',
  'community_save',
  'community_follow',
  'articles',
  'ask_ayna',
  'reviews',
  'search',
  'compare',
  'health_connect',
  'today_feed',
  'shop',
  'recalls',
  // Dec 25 review: no 'campus_resources' (sexual assault support), 'care_near_you', 'screenings' or 'doctor_prep':
  // tied to her analytics id, even which of those she opened says something sensitive about her.
  'friends',
  'share',
  'home',                // app Home screen: which part she tapped (see HOME_ELEMENTS)
]);

export const ACTIONS = Object.freeze([
  'opened', 'viewed', 'added', 'removed', 'updated', 'completed', 'logged',
  'undone', 'created', 'deleted', 'sent', 'saved', 'unsaved', 'started',
  'skipped', 'connected', 'clicked', 'shared',
]);

/** Parts of the app's Home screen. Sent as `element` with feature 'home'. */
export const HOME_ELEMENTS = Object.freeze([
  'ask_bar', 'ask_suggestion', 'ask_why', 'pinned_ask',
  'dial', 'highlight', 'insight', 'calendar', 'log', 'streak_log',
  'connect_health', 'health_data', 'your_data', 'your_products',
  'today_tab', 'week_tab', 'routine_tab', 'routine', 'product', 'why_match', 'save',
  'add_to_routine', 'add_goal', 'article', 'explore', 'saved',
  'community', 'community_post', 'playlist', 'take_quiz', 'find_products', 'resume_quiz',
]);
const ELEMENT_SET = new Set(HOME_ELEMENTS);

const FEATURE_SET = new Set(FEATURES);
const ACTION_SET = new Set(ACTIONS);

export function featureUsageProps(feature, action, extra = {}) {
  if (!FEATURE_SET.has(feature) || !ACTION_SET.has(action)) return null;
  const out = { feature, action, surface: extra.surface || eventSurface() };
  // Only small counts are allowed as extras (e.g. how many items), never values.
  if (feature === 'home' && ELEMENT_SET.has(extra.element)) out.element = extra.element;
  if (Number.isFinite(extra.count)) out.count = Math.max(0, Math.min(10000, Math.round(extra.count)));
  return out;
}

/**
 * A daily-log save. Flow counts as the period tracker; any other field as the
 * symptom log. Only that a field was logged or cleared, never its value.
 */
export function trackLogPatch(patch = {}) {
  if (!patch || typeof patch !== 'object') return;
  const keys = Object.keys(patch);
  if (!keys.length) return;
  const cleared = keys.every((k) => patch[k] == null);
  const action = cleared ? 'undone' : 'logged';
  if (keys.includes('flow')) trackFeature('period', action);
  if (keys.some((k) => k !== 'flow')) trackFeature('symptom_log', action);
}

export function trackFeature(feature, action, extra = {}) {
  const props = featureUsageProps(feature, action, extra);
  if (!props) return;
  try { posthog.capture('feature_used', props); } catch { /* analytics unavailable */ }
}
