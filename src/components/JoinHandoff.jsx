import React, { useEffect, useState } from 'react';
import { captureReferralFromUrl } from '../utils/badges.js';
import './join-handoff.css';
import FriendsArt from './art/FriendsArt.jsx';

/**
 * Invite links open the app, not the website (Dec 15, founder: "when you invite a friend it needs to take you to
 * the app, not the website"). /join?ref=<code>:
 * - iPhone/iPad: if ayna is installed, iOS opens the app straight from the link (universal link, App.entitlements +
 *   /.well-known/apple-app-site-association). Otherwise this page shows the friend's code and sends her to the
 *   App Store; she types the code when she makes her account ("Got an invite code?").
 * - Android: same, to Google Play.
 * - Computer: a "Get ayna" button and the code, plus a way to use the website.
 * There is no way to carry the code through an App Store install without a paid deep-link service, so the code is
 * shown big and copyable.
 */
const APP_STORE = 'https://apps.apple.com/us/app/ayna-health/id6811648781';
const PLAY = 'https://play.google.com/store/apps/details?id=co.aynahealth.app';

function platformFromUA(ua = '') {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && typeof navigator !== 'undefined' && navigator.maxTouchPoints > 1)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export default function JoinHandoff({ code: rawCode, ua = typeof navigator !== 'undefined' ? navigator.userAgent : '' }) {
  const code = /^[a-z0-9]{6,12}$/i.test(String(rawCode || '')) ? String(rawCode).toLowerCase() : '';
  const platform = platformFromUA(ua);
  const store = platform === 'android' ? PLAY : APP_STORE;
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    try { captureReferralFromUrl(); } catch { /* storage blocked */ }
    try { window.posthog?.capture?.('invite_link_opened', { platform, has_code: Boolean(code) }); } catch { /* analytics never blocks */ }
  }, [code, platform]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); } catch { setCopied(false); }
  };
  return (
    <main className="jh" aria-labelledby="jh-h">
      <p className="jh__logo">ayna</p>
      <FriendsArt className="jh__art" />
      <h1 id="jh-h" className="jh__h">Your friend invited you to ayna</h1>
      <p className="jh__p">Women&apos;s health products matched to your body, with the reasons why. Free.</p>
      {code && (
        <div className="jh__code">
          <span className="jh__label">Your friend&apos;s invite code</span>
          <strong className="jh__value">{code}</strong>
          <button type="button" className="jh__copy" onClick={copy}>{copied ? 'Copied' : 'Copy code'}</button>
          <span className="jh__hint">We copy it for you. It’s filled in when you sign up.</span>
        </div>
      )}
      <ol className="jh__steps">
        <li><b>1</b>Get the free app</li>
        <li><b>2</b>Take the 1-minute quiz</li>
        <li><b>3</b>Add your friend&apos;s code</li>
      </ol>
      <a className="jh__get" href={store} onClick={() => { if (code) copy(); }}>{platform === 'android' ? 'Get ayna on Google Play' : 'Get ayna on the App Store'}</a>
      {platform === 'desktop' && <a className="jh__web" href={`/?ref=${code}`}>Or use ayna on the web</a>}
    </main>
  );
}
