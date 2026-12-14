import { useEffect, useId, useRef, useState } from 'react';
import { marqueeLength, openProPaywall, proFeatureName, proLockLine, roundedPerimeter } from '../pro/paywall.js';
import SubscriptionPaywallModal from './SubscriptionPaywallModal.jsx';
import { canLinkToCheckout, useProPurchaseMode } from '../pro/appStorefront.js';
import { useProCta } from '../pro/useTrialAvailable.js';
import '../styles/pro-v4.css';
import { healthSourcesText } from '../utils/platformCopy.js';
import { usesAppleIap } from '../pro/appleIap.js';

const TESTFLIGHT_URL = 'https://testflight.apple.com/join/f3C9PypD';


// What Pro adds, three short lines with icons (Oct 29: the lock was one long paragraph). Same facts as src/pro/plans.js.
const PERKS = [
  { t: 'Your health dashboard', for: ['dashboard'], icon: <><circle cx="12" cy="12" r="8" /><path d="M8.5 13.5l2-2 2 2 3-3.5" /></> },
  { t: healthSourcesText(), for: ['wearables', 'health'], icon: <><rect x="7" y="6" width="10" height="12" rx="3" /><path d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3" /></> },
  { t: '50 Ask ayna chats a month', for: ['ask'], icon: <><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13ZM13 4h5.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H13V4Z" /></> },
];

const EXTRA = { t: 'Retake the quiz and make playlists anytime', for: [], icon: <><path d="M7 15.5c-2 0-3.5-1.6-3.5-3.5S5 8.5 7 8.5c3.5 0 6.5 7 10 7 2 0 3.5-1.6 3.5-3.5S19 8.5 17 8.5c-3.5 0-6.5 7-10 7Z" /></> };

export function LockIcon({ size = 22 }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="15.5" r="1.5" fill="currentColor" /></svg>;
}

/**
 * The brown and pink checker frame (founder, Oct 27 17:14: it should "keep moving around the shape").
 * One SVG rounded rect around the box: an espresso stroke with pink dashes the size of one square on
 * top, its dash offset running a full lap every ~16s, so the squares travel round the corners like a
 * marquee. Static with reduced motion. Measured with a ResizeObserver so the dashes never leave a seam.
 */
export function CheckerFrame({ className = '', square = 12, radius = 22, children }) {
  const ref = useRef(null);
  const [box, setBox] = useState(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // The padding box (inside the 1.5px outline), where the ring sits.
    const measure = () => { const w = el.clientWidth, h = el.clientHeight; setBox((b) => (b && b.w === w && b.h === h ? b : { w, h })); };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  let svg = null;
  if (box && box.w > square * 2 && box.h > square * 2) {
    const w = box.w - square, h = box.h - square, r = Math.max(0, radius - 1.5 - square / 2);
    const length = marqueeLength(roundedPerimeter(w, h, r), square);
    const rect = { x: square / 2, y: square / 2, width: w, height: h, rx: r, ry: r, fill: 'none', strokeWidth: square };
    svg = <svg className="pro-frame__ring" width={box.w} height={box.h} aria-hidden="true" focusable="false">
      <rect {...rect} className="pro-frame__base" />
      <rect {...rect} className="pro-frame__dash" pathLength={length} strokeDasharray={`${square} ${square}`} style={{ '--pro-lap': `${length}px`, '--pro-dur': `${Math.max(40, Math.round(length / 10))}s` }} />
    </svg>;
  }
  return <div ref={ref} className={`pro-frame ${className}`.trim()} style={{ '--pro-sq': `${square}px`, '--pro-r': `${radius}px` }}>
    {svg}
    <div className="pro-frame__inner">{children}</div>
  </div>;
}

/**
 * ayna's one locked state, used by every paywall: the checker frame, a lock,
 * one strong Pro action and a quiet secondary action. The install handoff is
 * deliberately collapsed on web so a two-step journey never becomes a stack
 * of cards/CTAs inside the lock.
 */
export default function ProLock({
  feature, title, context = '', line, variant = 'page', onNotNow, native = false,
  error = '', onRetry, children, startFolded = false,
}) {
  const uid = useId();
  const cta = useProCta();
  // startFolded: just the one-line lock (Home, founder Nov 4: "it shud jus thave that lock").
  const [folded, setFolded] = useState(startFolded);
  const [localSheet, setLocalSheet] = useState(false);
  const [showInstall, setShowInstall] = useState(false);
  const name = title || proFeatureName(feature);
  // The iPhone install hint is for the website only, never inside the app (founder, Nov 16).
  const webSetup = !native && ['dashboard', 'wearables'].includes(feature) && !(typeof window !== 'undefined' && window.location?.pathname?.startsWith('/mobile-preview'));
  const unlock = () => {
    if (!openProPaywall({ feature, featureName: name })) setLocalSheet(true);
  };
  // The iPhone app: US App Store users buy on the web from the Pro sheet; elsewhere nothing to buy (Apple 3.1.1).
  // Nov 25: the iPhone app sells Pro with Apple in-app purchase, so it can always offer it.
  // Dec 6: Android in the US buys through Google Play's external content links program ('play_link').
  const usLink = canLinkToCheckout(useProPurchaseMode(native)) || usesAppleIap();
  const sheet = (!native || usLink) && localSheet && <SubscriptionPaywallModal feature={feature} featureName={name} onClose={() => setLocalSheet(false)} />;

  if (folded) {
    return <div className={`pro-lock-fold pro-lock-fold--${variant}`}>
      <span className="pro-lock-fold__icon"><LockIcon size={18} /></span>
      <span className="pro-lock-fold__text">{name} is part of ayna Pro</span>
      {native && !usLink
        // App Store rule 3.1.1: outside the US App Store, no link to pay outside the App Store.
        ? <span className="pro-lock-fold__go">Not in the app yet</span>
        : <button type="button" className="pro-lock-fold__go" onClick={unlock}>{cta}</button>}
      {sheet}
    </div>;
  }

  return <section className={`pro-lock pro-lock--${variant}`} aria-labelledby={`${uid}-t`}>
    <CheckerFrame square={variant === 'inline' ? 6 : 8} radius={variant === 'inline' ? 18 : 24}>
      <div className="pro-lock__card">
        <span className="pro-lock__seal"><LockIcon size={variant === 'inline' ? 20 : 26} /></span>
        <div className="pro-lock__text">
          <p className="pro-lock__kicker">Included with ayna Pro</p>
          <h2 id={`${uid}-t`} className="pro-lock__title">{name}</h2>
          {context && <p className="pro-lock__context">{context}</p>}
          <p className="pro-lock__line">{line || proLockLine(feature)}</p>
          {variant !== 'inline' && <ul className="pro-lock__perks" aria-label="ayna Pro includes">
            {PERKS.filter((x) => !x.for.includes(feature)).concat(PERKS.some((x) => x.for.includes(feature)) ? [EXTRA] : []).map((x) => <li key={x.t}><span aria-hidden="true"><svg viewBox="0 0 24 24">{x.icon}</svg></span>{x.t}</li>)}
          </ul>}
          {children}
          {error && <p className="pro-lock__error" role="status">{error}{onRetry && <> <button type="button" className="pro-lock__retry" onClick={onRetry}>Check again</button></>}</p>}
        </div>
        <div className="pro-lock__actions">
          {native && !usLink
            ? <p className="pro-lock__note">ayna Pro can't be bought in the app in your country yet.</p>
            : <button type="button" className="pro-lock__cta" onClick={unlock}><LockIcon size={18} />{cta}</button>}
          <button type="button" className="pro-lock__quiet" onClick={() => (onNotNow ? onNotNow() : setFolded(true))}>Not now</button>
          {native && <p className="pro-lock__fine">Already a Pro member? Sign in with the ayna account that has your membership.</p>}
          {webSetup && <>
            <button
              type="button"
              className="pro-lock__quiet"
              aria-expanded={showInstall}
              aria-controls={`${uid}-install`}
              onClick={() => setShowInstall((v) => !v)}
            >
              {showInstall ? 'Hide iPhone install' : 'Then install ayna on iPhone'}
            </button>
            <p className="pro-lock__fine">Cancel anytime. Paid access stays active through the end of your purchased period.</p>
          </>}
        </div>
        {webSetup && showInstall && <div
          id={`${uid}-install`}
          style={{ width: '100%', paddingTop: 16, borderTop: '1px solid var(--pro-rule)' }}
        >
          <p className="pro-lock__line" style={{ marginBottom: 12 }}>Scan with your iPhone camera or open TestFlight directly.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
            <a href={TESTFLIGHT_URL} target="_blank" rel="noopener noreferrer" aria-label="Open ayna in TestFlight" style={{ display: 'block', width: 116, textDecoration: 'none' }}>
              <img src="/images/testflight-qr.svg" alt="QR code to install ayna through TestFlight" width="116" height="116" style={{ display: 'block', width: '116px', height: '116px' }} />
            </a>
            <a href={TESTFLIGHT_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontWeight: 600, textUnderlineOffset: 4 }}>Open TestFlight ↗</a>
          </div>
        </div>}
      </div>
    </CheckerFrame>
    {sheet}
  </section>;
}
