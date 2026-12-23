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
  'doctor_prep',
  'screenings',
  'recalls',
  'care_near_you',
  'campus_resources',
  'friends',
  'share',
]);

export const ACTIONS = Object.freeze([
  'opened', 'viewed', 'added', 'removed', 'updated', 'completed', 'logged',
  'undone', 'created', 'deleted', 'sent', 'saved', 'unsaved', 'started',
  'skipped', 'connected', 'clicked', 'shared',
]);

const FEATURE_SET = new Set(FEATURES);
const ACTION_SET = new Set(ACTIONS);

export function featureUsageProps(feature, action, extra = {}) {
  if (!FEATURE_SET.has(feature) || !ACTION_SET.has(action)) return null;
  const out = { feature, action, surface: extra.surface || eventSurface() };
  // Only small counts are allowed as extras (e.g. how many items), never values.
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
