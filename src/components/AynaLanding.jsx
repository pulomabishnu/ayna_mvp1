import React, { lazy, Suspense, useEffect, useState } from 'react';
import HomeV6 from './landing/HomeV6.jsx';
// Dec 27: "Use ayna on the web" opens the original website home (before Dec 14), at /?web=1.
const WebHomeClassic = lazy(() => import('./WebHomeClassic.jsx'));
// Styles other pages still borrow from the old home (the 404 search, editorial type).
import '../styles/eco-redesign.css';
import '../styles/landing.css';
import '../styles/editorial.css';
import '../styles/home.css';
import '../styles/loop-a-landing.css';
import '../styles/uq-landing.css';

/**
 * The website's / : HomeV6 since Dec 14 (was WebLanding, the v2 website home
 * with the raining cut-outs in its hero; founder, Oct 27 10:40: "optimize it
 * for web", not the app's page). The ayna logo opens it signed in or out;
 * signed in with a profile, its main action is "Go to your Home" instead of
 * the quiz. Real community posts (the public feed guests can read) appear in
 * the Community card once loaded.
 */

function HomeSkeleton() {
  return (
    <div className="mockup-landing ay-home-skeleton" aria-busy="true" aria-label="Loading">
      <section className="ay-home-skeleton__hero"><div className="mockup-page"><i className="is-eyebrow" /><i className="is-title" /><i className="is-sub" /><i className="is-btn" /></div></section>
      <section className="mockup-page ay-home-skeleton__grid">{Array.from({ length: 4 }, (_, i) => <i key={i} />)}</section>
    </div>
  );
}

/** True when the address asks for the original web home (/?web=1). */
const wantsClassicHome = (search = typeof window !== 'undefined' ? window.location.search : '') => {
  try { return new URLSearchParams(search).get('web') === '1'; } catch { return false; }
};

export default function AynaLanding(props) {
  const { onStartQuiz, onViewAbout, onViewToday, onLogIn, onOpenProduct, user, hasProfile = false, loading = false } = props;
  const [classic, setClassic] = useState(() => wantsClassicHome());
  // Back from the web home returns to the app-first home (and forward again).
  useEffect(() => {
    const sync = () => setClassic(wantsClassicHome());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  const useWeb = () => {
    try { window.history.pushState(window.history.state, '', '/?web=1'); } catch { /* old browser */ }
    setClassic(true);
    try { window.scrollTo(0, 0); } catch { /* jsdom */ }
  };
  // HI01: hold a skeleton until the session and profile resolve, so the main action never flips.
  if (loading) return <HomeSkeleton />;
  if (classic) return <Suspense fallback={<HomeSkeleton />}><WebHomeClassic {...props} /></Suspense>;
  return (
    <HomeV6
      onUseWeb={useWeb}
      signedIn={Boolean(user)}
      hasProfile={hasProfile}
      onStartQuiz={onStartQuiz}
      onGoHome={onViewToday}
      onLogIn={onLogIn}
      onViewAbout={onViewAbout}
      onOpenProduct={onOpenProduct}
    />
  );
}
