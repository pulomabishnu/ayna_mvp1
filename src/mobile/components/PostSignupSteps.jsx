import React, { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { hasRecordedChoice, acknowledgeAnalytics, denyConsent, getStoredConsent } from '../../utils/analyticsConsent';
import { canPickContact, shareInvite, INVITE_TEXT } from '../utils/invite.js';
import { codeFromInviteLink, inviteLinkFor, pendingReferralCode } from '../../utils/badges.js';
import FreeProductProgress from './FreeProductProgress.jsx';
import FindFriendsSheet from './FindFriendsSheet.jsx';
import InviteCodeEntry from './InviteCodeEntry.jsx';
import TrialStart from '../../pro/TrialStart.jsx';
import { usesAppleIap } from '../../pro/appleIap.js';
import AppleProOffer from '../../pro/AppleProOffer.jsx';
import { trackApp } from '../utils/appAnalytics.js';
import './post-signup.css';

/** Dec 15: the 4-segment progress bar on every sign-up page. */
export function OnboardSteps({ step, total = 4 }) {
  return (
    <div className="pss__bar" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label={`Step ${step} of ${total}`}>
      {Array.from({ length: total }, (_, i) => <span key={i} className={i < step ? 'is-on' : ''} />)}
    </div>
  );
}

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
        <AppleProOffer onDone={onNext} onSkip={skip} source="signup" />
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
