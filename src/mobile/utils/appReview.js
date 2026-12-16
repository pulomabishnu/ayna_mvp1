import { Capacitor } from '@capacitor/core';

/**
 * Asking for an App Store rating (Dec 14, founder: "do the app popup to rate it on the Apple Store").
 *
 * Apple's rules (HIG Ratings and reviews; StoreKit "Requesting App Store reviews"):
 *  - use the system prompt; the system shows it at most 3 times a year, and people can turn it off;
 *  - only after people have shown engagement, never on first launch, during onboarding or mid-task;
 *  - never as the result of a button tap (a button opens the App Store's write-review page instead);
 *  - leave at least a week or two between requests.
 * So: native app only, at least 3 different days of use, at least 3 days since first open, a good moment
 * (she saved a product, finished a check-in, or reached the end of her summary), 2 seconds after it so it
 * never interrupts, and at most once every 30 days from our side. Never tied to a star rating (no gating).
 */
const KEY = 'ayna_review_prompt_v1';
export const APP_STORE_REVIEW_URL = 'https://apps.apple.com/app/id6811648781?action=write-review';
const DAY = 86400000;

const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private mode */ } };
const today = () => new Date().toISOString().slice(0, 10);

/** Call once per app open: remembers first open and which days she used the app. */
export function noteAppDay(now = Date.now()) {
  const s = read();
  const days = new Set(s.days || []);
  days.add(today());
  write({ ...s, firstAt: s.firstAt || now, days: [...days].slice(-30) });
}

/** Pure rule, exported for tests. */
export function shouldAsk(s = {}, now = Date.now()) {
  if (!s.firstAt || now - s.firstAt < 3 * DAY) return false;
  if ((s.days || []).length < 3) return false;
  if (s.askedAt && now - s.askedAt < 30 * DAY) return false;
  return true;
}

/** A good moment happened (`why`: 'saved_product' | 'checkin_done' | 'summary_end'). Maybe ask, quietly. */
export function maybeAskForReview(why) {
  if (!Capacitor.isNativePlatform()) return;
  const s = read();
  if (!shouldAsk(s)) return;
  write({ ...s, askedAt: Date.now(), lastWhy: why });
  setTimeout(() => {
    import('@capacitor-community/in-app-review')
      .then(({ InAppReview }) => InAppReview.requestReview())
      .then(() => { try { window.posthog?.capture?.('review_prompt_requested', { why }); } catch { /* analytics never breaks */ } })
      .catch(() => {});
  }, 2000);
}

/** For a "Rate ayna" button: Apple says buttons open the write-review page, not the system prompt. */
export function openWriteReview() {
  try { window.open(APP_STORE_REVIEW_URL, '_blank', 'noopener'); } catch { /* blocked */ }
}
