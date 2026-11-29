import posthog from 'posthog-js';
import { requestPro } from '../utils/proApi.js';
import { rememberProReturn } from './paywall.js';

const ids = {};
/**
 * Nov 28 (founder: "keep pricing exact same as app"): open Stripe checkout for the app's plans. With her free trial
 * unused, checkout starts the 14-day trial (card on file, $0 today). Returns the checkout URL; the caller opens it.
 */
export async function webCheckoutUrl(plan, { source = 'paywall', feature = '' } = {}) {
  ids[plan] ||= crypto.randomUUID();
  const result = await requestPro({ plan, requestId: ids[plan] });
  const url = new URL(result.url);
  if (url.protocol !== 'https:' || url.hostname !== 'checkout.stripe.com') throw new Error('Checkout is unavailable. Please try again.');
  try { posthog.capture('pro_checkout_started', { source, feature: feature || 'general', plan, amount: plan === 'year' ? 89.99 : 8.99, currency: 'USD' }); } catch { /* analytics never blocks */ }
  rememberProReturn(feature);
  return url.href;
}
