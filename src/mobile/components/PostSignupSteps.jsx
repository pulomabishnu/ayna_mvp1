import React, { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { hasRecordedChoice, acknowledgeAnalytics, denyConsent, getStoredConsent } from '../../utils/analyticsConsent';
import { pendingReferralCode } from '../../utils/badges.js';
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

export default function PostSignupSteps({ onDone, startAt = 'pro' }) {
  const [stage, setStage] = useState(startAt);
  useEffect(() => { try { window.scrollTo(0, 0); } catch { /* noop */ } }, [stage]);
  if (stage === 'pro') return <ProStep onNext={() => setStage('popups')} />;
  if (stage === 'popups') return <SystemPopups onDone={onDone} />;
  return <DoneOnce onDone={onDone} />;
}

function DoneOnce({ onDone }) {
  const fired = useRef(false);
  useEffect(() => { if (!fired.current) { fired.current = true; onDone(); } }, [onDone]);
  return null;
}
