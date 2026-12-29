/**
 * "Open Brand Studio" for brand people who signed in on the shopper side (founder, Dec 28).
 *
 * An invited brand founder signed in on the app, saw the shopper home and asked if Brand Studio was
 * "within the app". It isn't: it lives at aynahealth.co/brand-studio. When the signed-in account is
 * on a brand's Brand Studio (GET /api/brand-studio-account), this shows a small card that opens it.
 * The ayna team never sees it. Closing it hides it for that account on this device.
 */
import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { getSupabaseClient } from '../utils/supabaseClient';
import { BRAND_STUDIO_URL, checkBrandMember, hiddenKey, read, write } from '../utils/brandStudioMember';

async function openStudio() {
  if (Capacitor.isNativePlatform()) {
    try {
      const { Browser } = await import('@capacitor/browser');
      await Browser.open({ url: BRAND_STUDIO_URL, presentationStyle: 'popover' });
      return;
    } catch { /* fall through */ }
  }
  window.location.href = '/brand-studio';
}

export function BrandStudioNudge({ userId, bottom = 16, fetchImpl }) {
  // Answers are kept per account, so switching accounts never shows the last one's card.
  const [answer, setAnswer] = useState({ id: null, member: false });
  const [hiddenFor, setHiddenFor] = useState(null);
  const hidden = Boolean(userId) && (hiddenFor === userId || read(window.localStorage, hiddenKey(userId)) === '1');
  useEffect(() => {
    if (!userId || hidden) return undefined;
    let live = true;
    checkBrandMember(userId, { fetchImpl }).then((member) => { if (live) setAnswer({ id: userId, member }); });
    return () => { live = false; };
  }, [userId, hidden, fetchImpl]);
  if (!userId || hidden || answer.id !== userId || !answer.member) return null;
  const hide = () => { write(window.localStorage, hiddenKey(userId), '1'); setHiddenFor(userId); };
  return (
    <div
      role="region"
      aria-label="Brand Studio"
      style={{ position: 'fixed', left: 16, right: 16, bottom, zIndex: 9000, margin: '0 auto', maxWidth: 420, background: '#3e2723', color: '#fff8dc', borderRadius: 16, padding: '14px 16px', boxShadow: '0 10px 30px rgba(62,39,35,.25)', display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'inherit' }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <b style={{ display: 'block', fontSize: 15 }}>Looking for Brand Studio?</b>
        <span style={{ fontSize: 13, opacity: 0.85 }}>Your brand dashboard is on the ayna website.</span>
      </div>
      <button type="button" onClick={openStudio} style={{ background: '#ffedac', color: '#3e2723', border: 0, borderRadius: 999, padding: '10px 14px', fontWeight: 700, fontSize: 14, minHeight: 44, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit' }}>Open it</button>
      <button type="button" onClick={hide} aria-label="Hide" style={{ background: 'transparent', color: '#fff8dc', border: 0, fontSize: 20, lineHeight: 1, minWidth: 44, minHeight: 44, cursor: 'pointer' }}>×</button>
    </div>
  );
}

/**
 * Mounted once next to the website and the app (main.jsx). Follows the sign-in itself, so the
 * shopper app's own files stay untouched. In the app it sits above the tab bar.
 */
export function BrandStudioNudgeForSignedIn({ app = false }) {
  const [userId, setUserId] = useState(null);
  useEffect(() => {
    const auth = getSupabaseClient()?.auth;
    if (!auth) return undefined;
    let live = true;
    auth.getSession().then(({ data }) => { if (live) setUserId(data?.session?.user?.id || null); }).catch(() => {});
    const { data } = auth.onAuthStateChange((_event, session) => { if (live) setUserId(session?.user?.id || null); });
    return () => { live = false; data?.subscription?.unsubscribe?.(); };
  }, []);
  return <BrandStudioNudge userId={userId} bottom={app ? 'calc(env(safe-area-inset-bottom, 0px) + 92px)' : 16} />;
}
