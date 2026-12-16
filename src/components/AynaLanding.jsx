import React from 'react';
import HomeV6 from './landing/HomeV6.jsx';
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

export default function AynaLanding({ onStartQuiz, onViewAbout, onViewToday, onLogIn, onOpenProduct, user, hasProfile = false, loading = false }) {
  // HI01: hold a skeleton until the session and profile resolve, so the main action never flips.
  if (loading) return <HomeSkeleton />;
  return (
    <HomeV6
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
