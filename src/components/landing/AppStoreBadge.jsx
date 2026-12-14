import React from 'react';
import './app-store-badge.css';

/* Official store badges (Dec 14). Apple's rules: use the artwork from
   toolbox.marketingtools.apple.com unchanged, at least 40px tall on screen, with clear space
   around it. Drop the downloaded SVGs into public/badges/ as app-store-black.svg and
   app-store-white.svg. Until a file is there, a plain button shows instead.
   Android: set ANDROID_URL once Google Play approves the app (then add google-play.png from
   Google's badge generator, also used unchanged). */
export const APP_STORE_URL = 'https://apps.apple.com/us/app/ayna-health/id6811648781';
export const ANDROID_URL = '';

export default function AppStoreBadge({ store = 'apple', tone = 'black', onClick, className = '' }) {
  const [failed, setFailed] = React.useState(false);
  const apple = store === 'apple';
  const href = apple ? APP_STORE_URL : ANDROID_URL;
  if (!href) return null;
  const src = apple ? `/badges/app-store-${tone}.svg` : '/badges/google-play.png';
  const label = apple ? 'Download on the App Store' : 'Get it on Google Play';
  return (
    <a className={`ay-store-badge ${className}`} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} aria-label={`${label} (opens in a new tab)`}>
      {failed
        ? <span className={`ay-store-badge__fallback is-${tone}`}>{label}</span>
        : <img src={src} alt={label} height="52" onError={() => setFailed(true)} />}
    </a>
  );
}
