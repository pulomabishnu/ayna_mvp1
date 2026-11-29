import { useEffect, useRef, useState } from 'react';
import { takeTrialOptIn } from './trialOptIn.js';
import { openProPaywall } from './paywall.js';
import TrialStart from './TrialStart.jsx';
import { useTrialAvailable, resetTrialStatus } from './useTrialAvailable.js';
import './trial.css';

const SEEN_KEY = 'ayna_trial_offer_seen_v1';
const seen = () => { try { return localStorage.getItem(SEEN_KEY) === '1'; } catch { return true; } };
const markSeen = () => { try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode */ } };

/** Nov 16 (founder: "when you sign up it tells you"): once, right after sign-up, offer the free week. Opt-in only. */
export default function TrialOffer() {
  // She may already have chosen on the sign-up page: ticked starts the trial here, unticked means don't ask again.
  // Mounted right after she signs in: anything cached was asked while signed out.
  const [choice] = useState(() => { resetTrialStatus(); return takeTrialOptIn(); });
  const [open, setOpen] = useState(() => !seen() && choice == null);
  const { checked, available, days } = useTrialAvailable(open);
  const started = useRef(false);
  // Ticked on sign-up opens the Pro screen once, a moment after the account exists (iPhone app: Apple's trial, Nov 27;
  // website: the same trial with a card in Stripe checkout, Nov 28). Never starts anything by itself.
  useEffect(() => {
    if (choice !== 'yes' || started.current) return undefined;
    started.current = true;
    markSeen();
    // Never on top of the new-account steps (photo + username, "where did you hear", the analytics choice, tips):
    // wait until no other dialog is open, twice in a row, then open the Pro screen once. Give up after 3 minutes.
    let clear = 0;
    const t0 = Date.now();
    const t = window.setInterval(() => {
      const busy = document.querySelector('[role="dialog"], [aria-modal="true"], .consent-banner, .ay-tour');
      clear = busy ? 0 : clear + 1;
      if (clear >= 2) { window.clearInterval(t); try { openProPaywall({ feature: 'signup', featureName: 'ayna Pro' }); } catch { /* no host */ } }
      else if (Date.now() - t0 > 180000) window.clearInterval(t);
    }, 800);
    return () => window.clearInterval(t);
  }, [choice]);
  useEffect(() => { if (choice != null) markSeen(); }, [choice]);
  if (!open || !checked || !available) return null;
  const close = () => { markSeen(); setOpen(false); };
  return (
    <div className="ay-trialofr" role="dialog" aria-modal="true" aria-labelledby="ay-trialofr-h" onClick={close}>
      <section className="ay-trialofr__panel" onClick={(e) => e.stopPropagation()}>
        <span className="ay-trialofr__tag">Welcome gift</span>
        <h2 id="ay-trialofr-h">Try ayna Pro free for {days} days</h2>
        <p>Your health data in your matches, your full dashboard, every factor behind each match and unlimited reads.</p>
        <TrialStart source="signup" label="Start my free trial" onStarted={() => { markSeen(); window.setTimeout(() => setOpen(false), 1600); }} />
        <button type="button" className="ay-trialofr__later" onClick={close}>Not now</button>
      </section>
    </div>
  );
}
