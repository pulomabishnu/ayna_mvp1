import { PRO_FEATURES } from './features.js';
import { FEATURE_ALIAS } from './paywall.js';

// Nov 28 (founder: "keep pricing exact same as app"): the website sells the app's plans and trial.
// The same values as api/_pro.js PRO_PRICES (8999 and 899 cents) and the App Store prices.
export const TRIAL_DAYS = 14;
const YEAR = 89.99, MONTH = 8.99;
// Same rounding as the app's "Save N%" (src/pro/appleIap.js yearlySaving): $89.99 vs 12 x $8.99 = $107.88.
export const YEARLY_SAVING = Math.floor((1 - YEAR / (MONTH * 12)) * 100);

export const PLANS = [
  { id: 'year', label: 'Yearly', price: '$89.99', per: 'year', best: true,
    badge: `Save ${YEARLY_SAVING}%`, sub: `$${(YEAR / 12).toFixed(2)}/month`,
    renew: 'Then $89.99 every year until you cancel.',
    terms: `${TRIAL_DAYS} days free, then $89.99/year. Renews automatically unless you cancel before the trial ends.` },
  { id: 'month', label: 'Monthly', price: '$8.99', per: 'month',
    sub: 'billed monthly',
    renew: 'Then $8.99 every month until you cancel.',
    terms: `${TRIAL_DAYS} days free, then $8.99/month. Renews automatically unless you cancel before the trial ends.` },
];

/** What she's charged, in the words on the button and under it. `trial` = her free trial is still unused. */
export function planCopy(plan, trial) {
  const p = PLANS.find((x) => x.id === plan) || PLANS[0];
  return trial
    ? { cta: `Start ${TRIAL_DAYS}-day free trial`, fine: `${TRIAL_DAYS} days free, then ${p.price}/${p.per}. Renews automatically unless you cancel before the trial ends. Cancel anytime on your ayna Pro page.` }
    : { cta: `Subscribe · ${p.price}/${p.per}`, fine: `${p.price}/${p.per}, renews automatically. Cancel anytime on your ayna Pro page.` };
}

/** Short chip words for each Pro feature, in the founder's wording. */
export const PRO_SHORT = {
  wearables: 'Apple Health and Health Connect',
  health: 'Health-data personalization',
  insights: 'Deeper personalized insights',
  tracking: 'Advanced tracking + trends',
  quiz: 'Quiz retakes anytime',
  ask: 'Up to 50 Ask chats a month',
  reads: 'Unlimited Reads',
  playlists: 'Unlimited playlists',
  savings: 'Partner brand discounts',
};

/** Pro, grouped (founder: "don't just stack the features ... categorize it"). */
export const PRO_GROUPS = [
  { id: 'connect', name: 'Connect your health data', promise: 'ayna learns from the cycle, sleep, activity and other signals you choose to share.', items: ['dashboard', 'wearables', 'health'] },
  { id: 'deeper', name: 'Go deeper', promise: 'Patterns and context over time, not single data points.', items: ['insights', 'tracking'] },
  { id: 'limits', name: 'Fewer limits', promise: 'Use ayna as much as your needs change.', items: ['quiz', 'ask', 'playlists'] },
  { id: 'save', name: 'Save on products', promise: 'Member discount codes from ayna partner brands.', items: ['savings'] },
];

/** The groups with their features; `on` marks the feature she tapped. Evolving ones say so. */
export function proGroups(feature = '') {
  const tapped = FEATURE_ALIAS[feature] || feature;
  return PRO_GROUPS.map((g) => ({
    ...g,
    features: g.items.map((id) => PRO_FEATURES.find((f) => f.id === id)).filter(Boolean)
      .map((f) => ({ ...f, short: PRO_SHORT[f.id] || f.label, on: f.id === tapped, growing: f.stage !== 'available' })),
  }));
}
