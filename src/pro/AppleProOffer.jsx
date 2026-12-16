import { useEffect, useState } from 'react';
import { PRO_ICONS } from '../components/pro/ProStory.jsx';
import { buyWithApple, freeTrialDays, perPeriod, restoreApplePurchases, useAppleProducts, yearlySaving } from './appleIap.js';
import { scheduleAppleTrialReminder, trialReminderState } from './trialNotices.js';
import { announceProChanged } from './paywall.js';
import { trackApp } from '../mobile/utils/appAnalytics.js';
import './apple-pro-offer.css';
import '../mobile/tap-targets-dec16.css';

/**
 * ayna Pro with Apple's 14-day free trial (Dec 15). One component for both places it shows:
 * sign-up page 4 and the Pro popup inside the app (ApplePaywallSheet), so they always match.
 *
 * Research (RevenueCat "how top apps approach paywalls": lead with the yearly plan, one choice; Blinkist's
 * honest trial timeline with real dates and a reminder). Puloma (Dec 15 sync): CTA is the free trial, and the
 * yearly price shows 12 months of Monthly crossed out. App Review 3.1.2(c): plan name, length, price per period,
 * auto-renewal, how to cancel, Terms, Apple's EULA, Privacy and Restore are all on the screen.
 */
const PRO_FEATURES = [
  { t: 'Apple Health trends in your matches', icon: 'watch' },
  { t: 'Your full health dashboard', icon: 'dash' },
  { t: '50 Ask ayna chats a month', icon: 'chat' },
  { t: 'Partner brand discount codes', icon: 'tag' },
];

const TERMS_URL = 'https://www.aynahealth.co/terms-of-use';
const PRIVACY_URL = 'https://www.aynahealth.co/privacy-policy';
const EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';

const TL_ICONS = {
  open: <><path d="M7 11V8a5 5 0 0 1 9.6-2" /><rect x="5" y="11" width="14" height="9" rx="2.5" /></>,
  bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  card: <><rect x="3.5" y="6" width="17" height="12" rx="2.5" /><path d="M3.5 10h17M7 14.5h4" /></>,
};

const SPARK = <path d="M12 1c.8 5.6 2.4 7.2 8 8-5.6.8-7.2 2.4-8 8-.8-5.6-2.4-7.2-8-8 5.6-.8 7.2-2.4 8-8z" />;

function TrialSticker({ days }) {
  return (
    <div className="apo__sticker" aria-hidden="true">
      <svg className="apo__burst" viewBox="0 0 120 120"><path d="M60 4l9 15 17-6 2 18 18 3-7 16 14 12-15 9 4 18-18 1-5 17-16-8-13 13-10-15-17 6-1-18-18-4 8-16-13-12 15-9-5-17 18-2 3-18 17 7z" /></svg>
      <span className="apo__stickertxt"><b>{days}</b><small>days<br />free</small></span>
      <svg className="apo__spark apo__spark--a" viewBox="0 0 24 24">{SPARK}</svg>
      <svg className="apo__spark apo__spark--b" viewBox="0 0 24 24">{SPARK}</svg>
      <svg className="apo__spark apo__spark--c" viewBox="0 0 24 24">{SPARK}</svg>
    </div>
  );
}

const shortDate = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };

export default function AppleProOffer({ titleId = 'apo-h', unlocking = '', signedOut = false, onSignIn, onDone, onSkip, source = 'paywall', track }) {
  const { status, products } = useAppleProducts(true);
  const [plan, setPlan] = useState('year');
  // Dec 16 review: only promise a reminder we can send. The reminder is a phone notification (asked for right
  // after she starts the trial); if notifications are off for ayna, say how to get it instead.
  const [remind, setRemind] = useState('prompt');
  useEffect(() => { let live = true; trialReminderState().then((st) => { if (live) setRemind(st); }); return () => { live = false; }; }, []);
  const [busy, setBusy] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const chosen = products[plan] || products.year || products.month || null;
  const plans = ['year', 'month'].map((id) => products[id]).filter(Boolean);
  const saving = yearlySaving(products.year, products.month);
  const m = Number(products.month?.price);
  const twelve = m > 0 && /\d/.test(products.month?.displayPrice || '') ? products.month.displayPrice.replace(/[\d.,]+/, (m * 12).toFixed(2)) : '';
  const days = freeTrialDays(chosen);
  const price = perPeriod(chosen);
  const send = (e, props = {}) => { const p = { ...props, source }; if (track) track(e, p); else trackApp(e, p); };
  const finish = onDone || onSkip;

  const buy = async () => {
    if (busy || !chosen) return;
    setBusy('buy'); setError(''); setNote('');
    send('pro_checkout_started', { plan: chosen.plan, store: 'apple' });
    try {
      const out = await buyWithApple(chosen.plan);
      if (out === 'success') {
        send(days ? 'pro_trial_started' : 'pro_purchase_completed', { plan: chosen.plan, store: 'apple' });
        if (days) scheduleAppleTrialReminder(days, price);
        setNote(days ? 'Your free trial has started. Cancel anytime in Settings › Subscriptions.' : 'You’re Pro. Thank you.');
        window.setTimeout(() => finish?.(), days ? 2000 : 1200);
      } else if (out === 'pending') setNote('Waiting for approval. Pro unlocks as soon as it goes through.');
    } catch (e) {
      if (e?.code === 'sign_in_required') { onSignIn?.(); return; }
      send('pro_checkout_failed', { plan: chosen.plan, store: 'apple', error_code: e?.code || 'unknown' });
      // Charged but not saved yet: say so (Apple redelivers it; Restore also works). Anything else: nothing was charged.
      setError(['verify_failed', 'other_account'].includes(e?.code) ? e.message : 'The purchase didn’t go through. Nothing was charged.');
    } finally { setBusy(''); }
  };
  const restore = async () => {
    if (busy) return;
    setBusy('restore'); setError(''); setNote('');
    try {
      const out = await restoreApplePurchases();
      if (out.restored) { announceProChanged(); setNote('Restored. ayna Pro is on.'); window.setTimeout(() => finish?.(), 1200); }
      else setNote(out.otherAccount ? 'This Apple ID’s ayna Pro belongs to a different ayna account. Sign in with that account to use it.' : 'No active ayna Pro subscription was found for this Apple ID.');
    } catch (e) { setError(e?.message || 'Couldn’t restore right now. Try again in a minute.'); }
    finally { setBusy(''); }
  };

  return (
    <div className="apo">
      <div className="apo__head">
        <h2 id={titleId} className="apo__title">{days ? <>Try ayna <em>Pro</em> free</> : <>Get ayna <em>Pro</em></>}</h2>
        {days > 0 && <TrialSticker days={days} />}
      </div>
      {unlocking && <p className="apo__unlock">Unlock <b>{unlocking}</b>.</p>}
      {chosen && (
        <p className="apo__price">
          {days ? `${days} days free, then ` : ''}
          {chosen.plan === 'year' && saving > 0 && twelve && <s aria-label={`${twelve} if paid monthly`}>{twelve}</s>}
          <b>{price}</b>
        </p>
      )}

      <ul className="apo__feats" aria-label="What ayna Pro adds">
        {PRO_FEATURES.map((f) => <li key={f.t}><span aria-hidden="true"><svg viewBox="0 0 24 24">{PRO_ICONS[f.icon]}</svg></span>{f.t}</li>)}
      </ul>

      {status === 'loading' && <p className="apo__fine" role="status">Loading prices…</p>}
      {(status === 'error' || status === 'empty') && <p className="apo__fine" role="alert">ayna Pro isn’t available to buy right now. Try again later.</p>}

      {days > 0 && (
        <>
        <p className="apo__tlh" aria-hidden="true">How your free trial works</p>
        <ol className="apo__tl" aria-label="How the free trial works">
          <li><i aria-hidden="true"><svg viewBox="0 0 24 24">{TL_ICONS.open}</svg></i><b>Today</b><span>All of Pro, free</span></li>
          <li><i aria-hidden="true"><svg viewBox="0 0 24 24">{TL_ICONS.bell}</svg></i><b>{shortDate(days - 2)}</b><span>{remind === 'denied' ? 'Turn on notifications in Settings to get a reminder' : 'We send you a reminder'}</span></li>
          <li><i aria-hidden="true"><svg viewBox="0 0 24 24">{TL_ICONS.card}</svg></i><b>{shortDate(days)}</b><span>{price} starts. Cancel before to pay nothing.</span></li>
        </ol>
        </>
      )}


      {error && <p className="apo__note" role="alert">{error}</p>}
      {note && <p className="apo__note" role="status">{note}</p>}

      {signedOut
        ? <button type="button" className="apo__cta" onClick={onSignIn}>Sign in to get ayna Pro</button>
        : <button type="button" className="apo__cta" onClick={buy} disabled={!chosen || Boolean(busy)}>{busy === 'buy' ? 'Opening the App Store…' : days ? `Start my ${days}-day free trial` : `Subscribe · ${price || 'ayna Pro'}`}</button>}
      {plans.length > 1 && (
        <button type="button" className="apo__switch" onClick={() => setPlan(plan === 'year' ? 'month' : 'year')} disabled={Boolean(busy)}>
          {plan === 'year' ? `Prefer monthly? ${perPeriod(products.month)}` : `Switch to yearly${saving ? ` and save ${saving}%` : ''}`}
        </button>
      )}
      {onSkip && <button type="button" className="apo__skip" onClick={onSkip} disabled={busy === 'buy'}>Not now</button>}

      {chosen && (
        <p className="apo__terms">
          ayna Pro {chosen.plan === 'year' ? 'Yearly' : 'Monthly'}: {days ? `${days} days free, then ${price}` : price}, charged to your Apple ID. Renews automatically unless canceled at least 24 hours before the {days ? 'trial' : 'period'} ends. Cancel anytime in Settings › Subscriptions.
        </p>
      )}
      <p className="apo__terms">
        <a href={TERMS_URL} target="_blank" rel="noopener noreferrer">Terms of Use</a> · <a href={EULA_URL} target="_blank" rel="noopener noreferrer">Apple’s EULA</a> · <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">Privacy Policy</a>
        {!signedOut && <> · <button type="button" className="apo__restore" onClick={restore} disabled={Boolean(busy)}>{busy === 'restore' ? 'Restoring…' : 'Restore purchases'}</button></>}
      </p>
    </div>
  );
}
