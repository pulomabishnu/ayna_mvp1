import { useEffect, useState } from 'react';
import { PRO_ICONS } from './ProStory.jsx';

// The iPhone Pro screen's three lines (founder pick, Nov 27). Only what Pro does today.
export const APP_PRO_LINES = [
  { id: 'dashboard', icon: 'dash', t: 'See how your cycle, sleep and steps connect' },
  { id: 'connect', icon: 'watch', t: 'Link your health apps for smarter matches' },
  { id: 'ask', icon: 'chat', t: '50 Ask ayna chats a month (10x free)' },
  { id: 'save', icon: 'tag', t: 'Discount codes from partner brands' },
];
import { buyWithApple, freeTrialDays, introLine, perPeriod, restoreApplePurchases, useAppleProducts, yearlySaving } from '../../pro/appleIap.js';
import { scheduleAppleTrialReminder, trialReminderState } from '../../pro/trialNotices.js';
import { announceProChanged } from '../../pro/paywall.js';

const TERMS_URL = 'https://www.aynahealth.co/terms-of-use';
const PRIVACY_URL = 'https://www.aynahealth.co/privacy-policy';
const APPLE_EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

/**
 * ayna Pro in the iPhone app, sold with Apple in-app purchase (App Review 3.1.1, Nov 25).
 * Everything Apple asks a subscription screen to show (3.1.2(c) and Schedule 2): the name, the
 * length, the price per period, that it renews automatically, how to cancel, Restore purchases,
 * and links to the Terms and the Privacy Policy. Prices come from Apple, in her currency.
 */
export default function ApplePaywallSheet({ titleId, unlocking, signedOut, onSignIn, onClose, feature, track }) {
  const { status, products } = useAppleProducts(true);
  const [plan, setPlan] = useState('year');
  const [busy, setBusy] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const chosen = products[plan] || products.year || products.month || null;
  // Only promise a reminder when we can send one (notifications not turned off for ayna).
  const [canRemind, setCanRemind] = useState(true);
  useEffect(() => { let live = true; trialReminderState().then((s) => { if (live) setCanRemind(s !== 'denied'); }); return () => { live = false; }; }, []);
  const plans = ['year', 'month'].map((id) => products[id]).filter(Boolean);

  const buy = async () => {
    if (busy || !chosen) return;
    setBusy('buy'); setError(''); setNote('');
    track?.('pro_checkout_started', { plan: chosen.plan, store: 'apple' });
    try {
      const out = await buyWithApple(chosen.plan);
      if (out === 'success') {
        const days = freeTrialDays(chosen);
        track?.(days ? 'pro_trial_started' : 'pro_purchase_completed', { plan: chosen.plan, store: 'apple', ...(days ? { source: feature || 'paywall' } : {}) });
        if (days) scheduleAppleTrialReminder(days, perPeriod(chosen));
        setNote(days ? 'Your free trial has started. Cancel anytime in Profile › Settings › Manage subscription.' : 'You’re Pro. Thank you.');
        window.setTimeout(onClose, days ? 2400 : 1200);
      }
      else if (out === 'pending') setNote('Your purchase is waiting for approval. Pro unlocks as soon as it goes through.');
    } catch (e) {
      if (e?.code === 'sign_in_required') { onSignIn?.(); return; }
      track?.('pro_checkout_failed', { plan: chosen.plan, store: 'apple', error_code: e?.code || 'unknown' });
      // Charged but not saved yet: say so (Apple redelivers it; Restore purchases also works). Anything else: nothing was charged.
      setError(['verify_failed', 'other_account'].includes(e?.code) ? e.message : 'The purchase didn’t go through. Nothing was charged.');
    } finally { setBusy(''); }
  };

  const restore = async () => {
    if (busy) return;
    setBusy('restore'); setError(''); setNote('');
    try {
      const out = await restoreApplePurchases();
      if (out.restored) { announceProChanged(); setNote('Restored. ayna Pro is on.'); window.setTimeout(onClose, 1200); }
      else setNote(out.otherAccount ? 'This Apple ID’s ayna Pro belongs to a different ayna account. Sign in with that account to use it.' : 'No active ayna Pro subscription was found for this Apple ID.');
    } catch (e) { setError(e?.message || 'Couldn’t restore right now. Try again in a minute.'); }
    finally { setBusy(''); }
  };

  const intro = introLine(chosen);
  const price = perPeriod(chosen);
  const period = chosen?.periodUnit || 'period';
  // Nov 27: the free trial is Apple's intro offer on each plan; the main button starts it. 3.1.2(c): the billed amount
  // stays the most prominent price (the button and the big number), the trial is the smaller line.
  const trialDays = freeTrialDays(chosen);
  const saving = yearlySaving(products.year, products.month);
  const twelveMonths = (() => {
    const m = Number(products.month?.price);
    const label = products.month?.displayPrice || '';
    if (!(m > 0) || !/\d/.test(label)) return '';
    return label.replace(/[\d.,]+/, (m * 12).toFixed(2));
  })();

  return (
    <>
      <header className="pro-sheet__head">
        <span className="pro-sheet__grab" aria-hidden="true" />
        <button type="button" className="pro-sheet__close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        <h2 id={titleId} className="pro-sheet__title">Get ayna <em>Pro</em></h2>
        {unlocking && <p className="pro-sheet__lede">Unlock <b>{unlocking}</b>.</p>}
      </header>
      <div className="pro-sheet__body">
        <ul className="pro-app__feats" aria-label="What ayna Pro adds">
          {/* Nov 27 (founder: "we need people to buy"): three lines that say what she gets. */}
          {APP_PRO_LINES.map((f) => (
            <li key={f.id}><span className="pro-app__icon" aria-hidden="true"><svg viewBox="0 0 24 24">{PRO_ICONS[f.icon]}</svg></span>{f.t}</li>
          ))}
        </ul>

        {status === 'loading' && <p className="pro-sheet__billing" role="status">Loading prices…</p>}
        {(status === 'error' || status === 'empty') && <p className="pro-sheet__error" role="alert">ayna Pro isn’t available to buy right now. Try again later.</p>}
        {plans.length > 0 && (
          <div className="pro-sheet__plans" role="radiogroup" aria-label="Choose a plan">
            {plans.map((p) => (
              <button key={p.id} type="button" role="radio" aria-checked={chosen?.id === p.id} className={`pro-plan${chosen?.id === p.id ? ' is-on' : ''}`} disabled={Boolean(busy)} onClick={() => setPlan(p.plan)}>
                <span className="pro-plan__top"><span className="pro-plan__dot" aria-hidden="true" /><span className="pro-plan__label">{p.plan === 'year' ? 'Yearly' : 'Monthly'}</span></span>
                {/* Dec 15 (Puloma: slash-out pricing): Yearly shows what 12 months of Monthly would cost, crossed out. Real Apple prices only. */}
                {p.plan === 'year' && saving > 0 && twelveMonths && <s className="pro-plan__was" aria-label={`${twelveMonths} if paid monthly`}>{twelveMonths}</s>}
                <span className="pro-plan__amount"><strong className="pro-plan__price">{p.displayPrice}</strong><span className="pro-plan__per">/{p.periodUnit === 'year' ? 'year' : 'month'}</span></span>
                {p.plan === 'year' && saving > 0 && <span className="pro-plan__best">Save {saving}%</span>}
                {!freeTrialDays(p) && introLine(p) && <span className="pro-plan__sub">{introLine(p)}</span>}
              </button>
            ))}
          </div>
        )}

        {trialDays > 0 && (
          // Nov 27 (founder: "make the trial clear, not overwhelming"): how the free trial works, in three steps.
          <ol className="pro-trial-steps" aria-label="How the free trial works">
            <li><b>Today</b><span>Full access, free</span></li>
            <li><b>Day {Math.max(1, trialDays - 2)}</b><span>{canRemind ? 'We remind you' : 'Cancel anytime'}</span></li>
            <li><b>Day {trialDays}</b><span>{price} starts</span></li>
          </ol>
        )}
        {error && <p className="pro-sheet__error" role="alert">{error}</p>}
        {note && <p className="pro-sheet__billing" role="status">{note}</p>}

        {signedOut
          ? <button type="button" className="pro-sheet__cta" onClick={onSignIn}>Sign in to get ayna Pro</button>
          : <button type="button" className="pro-sheet__cta" disabled={!chosen || Boolean(busy)} aria-busy={busy === 'buy' ? 'true' : undefined} onClick={buy}>{busy === 'buy' ? 'Opening the App Store…' : chosen ? (trialDays ? `Start ${trialDays}-day free trial` : `Subscribe · ${intro || price}`) : 'Subscribe'}</button>}

        {chosen && (
          <p className="pro-sheet__billing pro-app__fine">
            {/* Everything Apple requires (3.1.2): length, price, renewal, how to cancel. As short as it can be (Nov 26). */}
            ayna Pro {chosen.plan === 'year' ? 'Yearly' : 'Monthly'}: {trialDays ? `${trialDays} days free, then ${price}` : intro ? `${intro}, then ${price}` : price}, charged to your Apple ID. Renews automatically unless canceled at least 24 hours before the {trialDays ? 'trial' : period} ends. Cancel anytime in Settings › Subscriptions.
          </p>
        )}
        <p className="pro-sheet__billing pro-app__fine">
          <a href={TERMS_URL} target="_blank" rel="noopener noreferrer">Terms of Use</a> · <a href={APPLE_EULA_URL} target="_blank" rel="noopener noreferrer">Apple’s EULA</a> · <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">Privacy Policy</a>
        </p>
        <div className="pro-app__row">
          {!signedOut && <button type="button" className="pro-app__link" onClick={restore} disabled={Boolean(busy)}>{busy === 'restore' ? 'Restoring…' : 'Restore purchases'}</button>}
          <button type="button" className="pro-app__link" onClick={onClose}>Not now</button>
        </div>
      </div>
    </>
  );
}
