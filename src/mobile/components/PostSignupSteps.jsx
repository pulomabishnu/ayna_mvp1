import React, { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { hasRecordedChoice, acknowledgeAnalytics, denyConsent, getStoredConsent } from '../../utils/analyticsConsent';
import { canPickContact, shareInvite, INVITE_TEXT } from '../utils/invite.js';
import { codeFromInviteLink, inviteLinkFor, pendingReferralCode } from '../../utils/badges.js';
import FreeProductProgress from './FreeProductProgress.jsx';
import FindFriendsSheet from './FindFriendsSheet.jsx';
import InviteCodeEntry from './InviteCodeEntry.jsx';
import TrialStart from '../../pro/TrialStart.jsx';
import { usesAppleIap, useAppleProducts, buyWithApple, restoreApplePurchases, freeTrialDays, perPeriod, yearlySaving } from '../../pro/appleIap.js';
import { scheduleAppleTrialReminder } from '../../pro/trialNotices.js';
import { announceProChanged } from '../../pro/paywall.js';
import { trackApp } from '../utils/appAnalytics.js';
import { PRO_ICONS } from '../../components/pro/ProStory.jsx';
import './post-signup.css';

/** Dec 15: the 4-segment progress bar on every sign-up page. */
export function OnboardSteps({ step, total = 4 }) {
  return (
    <div className="pss__bar" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label={`Step ${step} of ${total}`}>
      {Array.from({ length: total }, (_, i) => <span key={i} className={i < step ? 'is-on' : ''} />)}
    </div>
  );
}

const PRO_CHIPS = [
  { t: 'Health trends in your matches', icon: 'watch' },
  { t: 'Full health dashboard', icon: 'dash' },
  { t: '50 Ask ayna chats a month', icon: 'chat' },
  { t: 'Partner discount codes', icon: 'tag' },
];

/* Dec 15 (founder: "make it cuter"): a tilted "14 days free" sticker with sparkles, like the summary's stickers. */
function TrialSticker({ days }) {
  return (
    <div className="pss__sticker" aria-hidden="true">
      <svg className="pss__burst" viewBox="0 0 120 120"><path d="M60 4l9 15 17-6 2 18 18 3-7 16 14 12-15 9 4 18-18 1-5 17-16-8-13 13-10-15-17 6-1-18-18-4 8-16-13-12 15-9-5-17 18-2 3-18 17 7z" /></svg>
      <span className="pss__stickertxt"><b>{days}</b><small>days<br />free</small></span>
      <svg className="pss__spark pss__spark--a" viewBox="0 0 24 24"><path d="M12 1c.8 5.6 2.4 7.2 8 8-5.6.8-7.2 2.4-8 8-.8-5.6-2.4-7.2-8-8 5.6-.8 7.2-2.4 8-8z" /></svg>
      <svg className="pss__spark pss__spark--b" viewBox="0 0 24 24"><path d="M12 1c.8 5.6 2.4 7.2 8 8-5.6.8-7.2 2.4-8 8-.8-5.6-2.4-7.2-8-8 5.6-.8 7.2-2.4 8-8z" /></svg>
      <svg className="pss__spark pss__spark--c" viewBox="0 0 24 24"><path d="M12 1c.8 5.6 2.4 7.2 8 8-5.6.8-7.2 2.4-8 8-.8-5.6-2.4-7.2-8-8 5.6-.8 7.2-2.4 8-8z" /></svg>
    </div>
  );
}

const TL_ICONS = {
  open: <><path d="M7 11V8a5 5 0 0 1 9.6-2" /><rect x="5" y="11" width="14" height="9" rx="2.5" /></>,
  bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Z" /><path d="M10 20a2 2 0 0 0 4 0" /></>,
  card: <><rect x="3.5" y="6" width="17" height="12" rx="2.5" /><path d="M3.5 10h17M7 14.5h4" /></>,
};

const PRO_POINTS = [
  'Your Apple Health trends in your matches',
  'Your full health dashboard',
  '50 Ask ayna chats a month',
  'Discount codes from partner brands',
];

/* Page 4 of sign-up (Dec 15, founder: "last page it's the ayna Pro, then it opens the app"). On iPhone: Apple's
   subscription screen (prices, 14-day free trial, renewal terms, Restore). On the web: the same trial in checkout.
   Not now opens the app; nothing is bought without Apple's own sheet. */
function ProStep({ onNext }) {
  const apple = usesAppleIap();
  try { localStorage.setItem('ayna_trial_offer_seen_v1', '1'); } catch { /* the old popup never repeats this */ }
  const shown = useRef(false);
  useEffect(() => { if (!shown.current) { shown.current = true; trackApp('signup_step_viewed', { step: 'pro', store: apple ? 'apple' : 'web' }); } }, [apple]);
  const skip = () => { trackApp('signup_pro_closed', { store: apple ? 'apple' : 'web' }); onNext(); };
  return (
    <section className="pss pss--pro" aria-labelledby="pss-pro-h">
      <OnboardSteps step={4} />
      <p className="pss__step">Step 4 of 4</p>
      {apple ? (
        <ApplePro onDone={onNext} onSkip={skip} />
      ) : (
        <>
          <h1 id="pss-pro-h" className="pss__h">Try ayna Pro free for 14 days</h1>
          <ul className="pss__list">{PRO_POINTS.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="pss__spacer" />
          <TrialStart source="signup" label="Start my 14-day free trial" onStarted={() => window.setTimeout(onNext, 1600)} />
          <button type="button" className="pss__alt" onClick={skip}>Not now, open ayna</button>
        </>
      )}
      {/* Dec 15 (founder): the friend's invite code comes at the end of sign-up (it also stays on Profile for 7 days). */}
      <div className="pss__invite">{pendingReferralCode() ? <p className="pss__fine">Your friend&apos;s invite code <b>{pendingReferralCode()}</b> is added. They get credit once you verify your email.</p> : <InviteCodeEntry />}</div>
    </section>
  );
}

/* Page 4 on iPhone (Dec 15, Puloma: "free trial 14 days like other apps" + slash-out pricing). Apple's own prices.
   Everything 3.1.2(c) asks for is on the page: plan name, length, price per period, auto-renewal, how to cancel,
   Terms, Apple's EULA, Privacy, Restore purchases. The plan price stays the biggest number on the screen. */
const TERMS_URL = 'https://www.aynahealth.co/terms-of-use';
const PRIVACY_URL = 'https://www.aynahealth.co/privacy-policy';
const EULA_URL = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
function ApplePro({ onDone, onSkip }) {
  const { status, products } = useAppleProducts(true);
  const [plan, setPlan] = useState('year');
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
  const track = (e, props) => trackApp(e, { ...props, source_page: 'signup' });
  const buy = async () => {
    if (busy || !chosen) return;
    setBusy('buy'); setError(''); setNote('');
    track('pro_checkout_started', { plan: chosen.plan, store: 'apple' });
    try {
      const out = await buyWithApple(chosen.plan);
      if (out === 'success') {
        track(days ? 'pro_trial_started' : 'pro_purchase_completed', { plan: chosen.plan, store: 'apple' });
        if (days) scheduleAppleTrialReminder(days, price);
        setNote(days ? 'Your free trial has started. Cancel anytime in Settings › Subscriptions.' : 'You’re Pro. Thank you.');
        window.setTimeout(onDone, 1800);
      } else if (out === 'pending') setNote('Waiting for approval. Pro unlocks as soon as it goes through.');
    } catch (e) {
      track('pro_checkout_failed', { plan: chosen.plan, store: 'apple', error_code: e?.code || 'unknown' });
      setError(['verify_failed', 'other_account'].includes(e?.code) ? e.message : 'The purchase didn’t go through. Nothing was charged.');
    } finally { setBusy(''); }
  };
  const restore = async () => {
    if (busy) return;
    setBusy('restore'); setError(''); setNote('');
    try {
      const out = await restoreApplePurchases();
      if (out.restored) { announceProChanged(); setNote('Restored. ayna Pro is on.'); window.setTimeout(onDone, 1200); }
      else setNote(out.otherAccount ? 'This Apple ID’s ayna Pro belongs to a different ayna account.' : 'No ayna Pro subscription was found for this Apple ID.');
    } catch (e) { setError(e?.message || 'Couldn’t restore right now.'); }
    finally { setBusy(''); }
  };
  // Dec 15 research (RevenueCat "how top apps approach paywalls": lead with the annual plan, one choice; Blinkist's
  // honest trial timeline with real dates and a reminder): one plan, one big button, the dates she'll be reminded
  // and charged. Monthly is one tap away (progressive disclosure). Not now is a quiet link.
  const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return fmt(d); };
  return (
    <>
      <div className="pss__prohead">
        <h1 id="pss-pro-h" className="pss__h">{days ? <>Try ayna <em>Pro</em> free</> : <>Get ayna <em>Pro</em></>}</h1>
        {days > 0 && <TrialSticker days={days} />}
      </div>
      {chosen && (
        <p className="pss__priceline">
          {days ? `${days} days free, then ` : ''}
          {chosen.plan === 'year' && saving > 0 && twelve && <s aria-label={`${twelve} if paid monthly`}>{twelve}</s>}
          <b>{price}</b>
        </p>
      )}
      {/* Dec 15 (founder: "very hard to read"): what Pro adds as four short chips, the timeline as the one block. */}
      <ul className="pss__chips" aria-label="What ayna Pro adds">{PRO_CHIPS.map((c) => <li key={c.t}><svg viewBox="0 0 24 24" aria-hidden="true">{PRO_ICONS[c.icon]}</svg>{c.t}</li>)}</ul>
      {status === 'loading' && <p className="pss__fine pss__fine--left" role="status">Loading prices…</p>}
      {(status === 'error' || status === 'empty') && <p className="pss__fine pss__fine--left" role="alert">ayna Pro isn’t available right now. You can get it later from Profile.</p>}
      {days > 0 && (
        <ol className="pss__tl" aria-label="How the free trial works">
          <li><i aria-hidden="true"><svg viewBox="0 0 24 24">{TL_ICONS.open}</svg></i><b>Today</b><span>Pro unlocks, free</span></li>
          <li><i aria-hidden="true"><svg viewBox="0 0 24 24">{TL_ICONS.bell}</svg></i><b>{day(days - 2)}</b><span>We remind you</span></li>
          <li><i aria-hidden="true"><svg viewBox="0 0 24 24">{TL_ICONS.card}</svg></i><b>{day(days)}</b><span>{price} starts, unless you cancel</span></li>
        </ol>
      )}
      {plans.length > 1 && (
        <button type="button" className="pss__planswitch" onClick={() => setPlan(plan === 'year' ? 'month' : 'year')} disabled={Boolean(busy)}>
          {plan === 'year' ? `Prefer monthly? ${perPeriod(products.month)}` : `Switch to yearly${saving ? ` and save ${saving}%` : ''}`}
        </button>
      )}
      <div className="pss__spacer" />
      {error && <p className="pss__note" role="alert">{error}</p>}
      {note && <p className="pss__note" role="status">{note}</p>}
      <button type="button" className="pss__main pss__main--big" onClick={buy} disabled={!chosen || Boolean(busy)}>{busy === 'buy' ? 'Opening the App Store…' : days ? `Start my ${days}-day free trial` : `Subscribe · ${price}`}</button>
      <button type="button" className="pss__skip" onClick={onSkip} disabled={busy === 'buy'}>Not now</button>
      {chosen && <p className="pss__terms">{days ? `${days} days free, then ${price}` : price}, charged to your Apple ID. Renews automatically unless canceled at least 24 hours before the {days ? 'trial' : 'period'} ends. Cancel anytime in Settings › Subscriptions. <a href={TERMS_URL} target="_blank" rel="noopener noreferrer">Terms</a> · <a href={EULA_URL} target="_blank" rel="noopener noreferrer">EULA</a> · <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">Privacy</a> · <button type="button" className="pss__restore" onClick={restore} disabled={Boolean(busy)}>{busy === 'restore' ? 'Restoring…' : 'Restore'}</button></p>}
    </>
  );
}

/* After page 4 the app opens; the two system questions show as Apple's own popups on top of it, no extra pages:
   analytics (Allow / Don't Allow) and notifications (Apple's prompt). Each only if she hasn't answered. */
function SystemPopups({ onDone }) {
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    onDone(); // open the app now; the popups appear over it
    (async () => {
      try {
        if (!Capacitor.isNativePlatform()) return;
        const { Dialog } = await import('@capacitor/dialog');
        if (!getStoredConsent()) {
          const ph = await waitForPosthog();
          if (ph && !hasRecordedChoice(ph)) {
            const { value } = await Dialog.confirm({
              title: 'Help us make ayna better',
              message: 'Share how you use the app, like which screens you open, so we can fix what doesn’t work. Never your quiz or health answers. Never sold or used for ads. Change it anytime in Settings.',
              okButtonTitle: 'Allow',
              cancelButtonTitle: 'Don’t Allow',
            });
            try { (value ? acknowledgeAnalytics : denyConsent)(ph); } catch { /* analytics never blocks */ }
          }
        }
        if (Capacitor.getPlatform() === 'ios') {
          const { PushNotifications } = await import('@capacitor/push-notifications');
          const p = await PushNotifications.checkPermissions();
          if (p.receive === 'prompt' || p.receive === 'prompt-with-rationale') {
            try { localStorage.setItem('ayna_push_asked_v1', '1'); } catch { /* storage blocked */ }
            try { window.posthog?.capture?.('push_permission_prompted', { where: 'after_signup' }); } catch { /* ignore */ }
            const perm = await PushNotifications.requestPermissions();
            if (perm.receive === 'granted') await PushNotifications.register();
          }
        }
      } catch { /* not native, or dismissed */ }
    })();
  }, [onDone]);
  return null;
}

/**
 * The screens right after she makes an account (Dec 15, founder: "the privacy should be the first thing after
 * making an account and it should be through the App Store", "it shouldn't be a popup, it should be the next
 * screen after making an account: invite friends, show your progress toward a free product, connect contacts").
 *
 * 1. Privacy: a full screen, and on iPhone the question itself is the system alert (Allow / Don't Allow).
 *    Same two equal choices on the page in case the alert is dismissed. Skipped if she already chose.
 *    Not Apple's tracking prompt (ATT): that's for sharing data with other companies for ads, which ayna
 *    doesn't do, and our App Privacy label says no tracking.
 * 2. Notifications: what she'd get, then Apple's Allow prompt (skipped if iOS already has her answer).
 * 3. Friends: her free product progress, Find friends in my contacts (iOS asks for Contacts), Invite friends
 *    (share sheet with her link and code), a friend's invite code, and Skip for now.
 */
const waitForPosthog = (ms = 5000) => new Promise((resolve) => {
  if (typeof window === 'undefined') return resolve(null);
  if (window.posthog) return resolve(window.posthog);
  const t0 = Date.now();
  const id = setInterval(() => {
    if (window.posthog || Date.now() - t0 > ms) { clearInterval(id); resolve(window.posthog || null); }
  }, 150);
});

function PrivacyStep({ onNext }) {
  const [ph, setPh] = useState(null);
  const [busy, setBusy] = useState(false);
  const asked = useRef(false);
  const choose = (yes, instance = ph) => {
    try { if (instance) (yes ? acknowledgeAnalytics : denyConsent)(instance); } catch { /* analytics never blocks */ }
    onNext();
  };
  useEffect(() => {
    let alive = true;
    if (getStoredConsent()) { onNext(); return undefined; } // she already chose
    waitForPosthog().then((instance) => {
      if (!alive) return;
      if (!instance || hasRecordedChoice(instance)) { onNext(); return; }
      setPh(instance);
      if (!Capacitor.isNativePlatform() || asked.current) return;
      asked.current = true;
      setBusy(true);
      import('@capacitor/dialog').then(({ Dialog }) => Dialog.confirm({
        title: 'Help us make ayna better',
        message: 'Share how you use the app, like which screens you open, so we can fix what doesn’t work. Never your quiz or health answers. Never sold or used for ads. You can change this anytime in Settings.',
        okButtonTitle: 'Allow',
        cancelButtonTitle: 'Don’t Allow',
      })).then(({ value }) => { if (alive) choose(Boolean(value), instance); })
        .catch(() => { if (alive) setBusy(false); });
    });
    return () => { alive = false; };
  }, []);
  return (
    <section className="pss" aria-labelledby="pss-privacy-h">
      <p className="pss__step">Step 1 of 3</p>
      <h1 id="pss-privacy-h" className="pss__h">Help us make ayna better</h1>
      <p className="pss__p">Share how you use the app, like which screens you open, so we can fix what doesn&apos;t work.</p>
      <ul className="pss__list">
        <li>Never your quiz or health answers</li>
        <li>Never sold or used for ads</li>
        <li>Change it anytime in Settings</li>
      </ul>
      <div className="pss__spacer" />
      {!busy && (
        <div className="pss__two">
          <button type="button" className="pss__btn" onClick={() => choose(false)}>Don&apos;t Allow</button>
          <button type="button" className="pss__btn" onClick={() => choose(true)}>Allow</button>
        </div>
      )}
    </section>
  );
}

/* Step 2 (Dec 15, founder: "it still didn't ask a notification popup"): a short screen that says what she'd get,
   then Apple's own Allow prompt. Research: asking in context with a one-line reason before the system prompt
   (a "soft ask") gets more people to say yes, and a Not now keeps the one-time system prompt for later.
   Skipped when iOS already has her answer. */
function NotifyStep({ onNext, preview = false }) {
  const [ready, setReady] = useState(preview);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (preview) return undefined;
    let alive = true;
    (async () => {
      try {
        if (Capacitor.getPlatform() !== 'ios') { onNext(); return; }
        const { PushNotifications } = await import('@capacitor/push-notifications');
        const p = await PushNotifications.checkPermissions();
        if (!alive) return;
        if (p.receive === 'prompt' || p.receive === 'prompt-with-rationale') setReady(true); else onNext();
      } catch { if (alive) onNext(); }
    })();
    return () => { alive = false; };
    // run once
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const turnOn = async () => {
    setBusy(true);
    try {
      try { localStorage.setItem('ayna_push_asked_v1', '1'); } catch { /* storage blocked */ }
      const { PushNotifications } = await import('@capacitor/push-notifications');
      try { window.posthog?.capture?.('push_permission_prompted', { where: 'after_signup' }); } catch { /* analytics never blocks */ }
      const perm = await PushNotifications.requestPermissions();
      if (perm.receive === 'granted') {
        try { window.posthog?.capture?.('push_permission_granted', { where: 'after_signup' }); } catch { /* ignore */ }
        await PushNotifications.register(); // the app's push hook stores the token for her account
      } else {
        try { window.posthog?.capture?.('push_permission_denied', { where: 'after_signup' }); } catch { /* ignore */ }
      }
    } catch { /* not native */ }
    onNext();
  };
  if (!ready) return null;
  return (
    <section className="pss" aria-labelledby="pss-notify-h">
      <p className="pss__step">Step 2 of 3</p>
      <h1 id="pss-notify-h" className="pss__h">Know when friends reply</h1>
      <p className="pss__p">Turn on notifications for:</p>
      <ul className="pss__list">
        <li>Replies and likes on your posts</li>
        <li>Your daily pick and rundown</li>
        <li>Reminders you set</li>
      </ul>
      <p className="pss__fine pss__fine--left">You choose which ones in Settings.</p>
      <div className="pss__spacer" />
      <button type="button" className="pss__main" onClick={turnOn} disabled={busy}>Turn on notifications</button>
      <button type="button" className="pss__skip" onClick={onNext} disabled={busy}>Not now</button>
    </section>
  );
}

function FriendsStep({ userId, onDone }) {
  const url = inviteLinkFor(userId);
  const code = codeFromInviteLink(url);
  const [finding, setFinding] = useState(false);
  const [note, setNote] = useState('');
  const [acted, setActed] = useState(false);
  const contacts = canPickContact();
  const invite = async () => {
    const text = code ? `${INVITE_TEXT.replace(/:\s*$/, '')} (in the app, use my invite code ${code}):` : INVITE_TEXT;
    const r = await shareInvite({ url, text });
    if (r === 'shared') setActed(true);
    if (r === 'copied') { setActed(true); setNote('Link copied. Paste it in a message to your friend.'); }
    if (r === 'failed') setNote(`Couldn't open sharing. Your link: ${url}`);
  };
  return (
    <section className="pss" aria-labelledby="pss-friends-h">
      <p className="pss__step">Step 3 of 3</p>
      <h1 id="pss-friends-h" className="pss__h">Invite 3 friends, earn a free product</h1>
      <p className="pss__p">Each friend who makes a free account with your link fills your Friends badge.</p>
      <div className="pss__progress"><FreeProductProgress signedIn hasQuiz userId={userId} /></div>
      <div className="pss__acts">
        {contacts && (
          <button type="button" className="pss__main" onClick={() => setFinding(true)}>Find friends in my contacts</button>
        )}
        <button type="button" className={contacts ? 'pss__alt' : 'pss__main'} onClick={invite}>Invite friends</button>
      </div>
      {note && <p className="pss__note" role="status">{note}</p>}
      {contacts && <p className="pss__fine">ayna never stores your contacts.</p>}
      <InviteCodeEntry />
      <button type="button" className="pss__skip" onClick={onDone}>{acted ? 'Continue to ayna' : 'Skip for now'}</button>
      {finding && <FindFriendsSheet userId={userId} inviteUrl={url} onClose={() => { setFinding(false); setActed(true); }} />}
    </section>
  );
}

export default function PostSignupSteps({ userId, onDone, startAt = 'privacy', preview = false }) {
  const [stage, setStage] = useState(startAt);
  useEffect(() => { try { window.scrollTo(0, 0); } catch { /* noop */ } }, [stage]);
  const afterNotify = () => setStage(userId && inviteLinkFor(userId) ? 'friends' : 'done');
  if (stage === 'pro') return <ProStep onNext={() => setStage('popups')} />;
  if (stage === 'popups') return <SystemPopups onDone={onDone} />;
  if (stage === 'privacy') return <PrivacyStep onNext={() => setStage('notify')} />;
  if (stage === 'notify') return <NotifyStep onNext={afterNotify} preview={preview} />;
  if (stage === 'friends') return <FriendsStep userId={userId} onDone={() => { setStage('done'); onDone(); }} />;
  return <DoneOnce onDone={onDone} />;
}

function DoneOnce({ onDone }) {
  const fired = useRef(false);
  useEffect(() => { if (!fired.current) { fired.current = true; onDone(); } }, [onDone]);
  return null;
}
