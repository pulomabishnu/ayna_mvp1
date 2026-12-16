import './trial.css';
import { useState } from 'react';
import { useTrialAvailable } from './useTrialAvailable.js';
import { webCheckoutUrl } from './webCheckout.js';
import { PLANS } from './plans.js';
import { PRO_CHANGED_EVENT } from './paywall.js';
import posthog from 'posthog-js';
import { freeTrialDays, perPeriod, startAppleFreeTrial, useAppleProducts, usesAppleIap } from './appleIap.js';
import { scheduleAppleTrialReminder } from './trialNotices.js';

const captureProEvent = (event, props = {}) => { try { posthog.capture(event, props); } catch { /* analytics never blocks */ } };

/**
 * Website (Nov 28, founder: "keep pricing exact same as app"): the same 14-day trial as the app, card on file, started
 * in Stripe checkout on the yearly plan. One per account (api/pro.js `trialAvailable`).
 * iPhone app (Nov 27, founder: "a normal free trial, card on file, automatic, really easy to cancel"): Apple's
 * free trial on ayna Pro Yearly. Shows only while Apple says she can still get it. It renews automatically
 * unless she cancels in Settings › Subscriptions; we remind her 2 days before it ends.
 */
export default function TrialStart({ source = 'paywall', onStarted, className = '', label = '' }) {
  const apple = usesAppleIap();
  const web = useTrialAvailable(!apple);
  const { products } = useAppleProducts(apple);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const year = products.year;
  const days = apple ? freeTrialDays(year) : web.days;
  if (apple ? !days : !web.available) return null;
  const start = async () => {
    if (busy) return;
    setBusy(true); setMsg('');
    try {
      let started = false;
      if (apple) {
        // Dec 11: same event ApplePaywallSheet sends, so the moment she opens Apple's sheet shows in PostHog.
        captureProEvent('pro_checkout_started', { plan: 'year', store: 'apple', source });
        const r = await startAppleFreeTrial('year');
        if (r !== 'success') { setBusy(false); return; } // cancelled, or waiting on Ask to Buy
        started = true;
        scheduleAppleTrialReminder(days, perPeriod(year));
      } else {
        // Checkout takes over the page; Pro unlocks when she comes back (the /pro page confirms it).
        window.location.assign(await webCheckoutUrl('year', { source }));
        return;
      }
      if (started) {
        captureProEvent('pro_trial_started', { source, store: apple ? 'apple' : 'web' });
        try { window.dispatchEvent(new Event(PRO_CHANGED_EVENT)); } catch { /* old browser */ }
        setMsg(apple ? 'Your free trial has started. Cancel anytime in Profile › Settings › Manage subscription.' : `Your free ayna Pro trial has started. It ends on its own in ${days} days.`);
        onStarted?.();
      }
    } catch (e) {
      setMsg(e?.code === 'sign_in_required' ? 'Sign in first to start your free trial.' : e?.code === 'already_pro' ? 'You already have ayna Pro.' : e?.message || 'Couldn’t start your free trial. Try again.');
    }
    setBusy(false);
  };
  return (
    <div className={`ay-trial ${className}`.trim()}>
      {/* 3.1.2(c): in the app the billed amount is the button; the free trial is the smaller line under it. */}
      {/* Dec 15 sync: the button names the free trial; the price line right above it stays bigger than the fine print (3.1.2(c)). */}
      {apple && <p className="ay-trial__price"><b>{perPeriod(year)}</b> after {days} days free</p>}
      <button type="button" className="ay-trial__btn" onClick={start} disabled={busy}>{busy ? (apple ? 'Starting…' : 'Opening secure checkout…') : apple ? `Start ${days}-day free trial` : label || `Start ${days}-day free trial`}</button>
      <p className="ay-trial__fine">
        {apple ? `Starts with ${days} days free. Renews automatically; cancel before the trial ends and you pay nothing (Settings › Subscriptions).` : `${days} days free, then ${PLANS[0].price}/year. Renews automatically unless you cancel before the trial ends. Cancel anytime on your ayna Pro page.`}
      </p>
      {msg && <p className="ay-trial__msg" role="status">{msg}</p>}
    </div>
  );
}
