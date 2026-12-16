import AppPortal from './AppPortal.jsx';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { getSupabaseClient } from '../../utils/supabaseClient.js';
import './free-product-sheet.css';

const FreeProductPage = lazy(() => import('../../components/freeProduct/FreeProductPage.jsx'));

/* Dec 15 (founder: "it doesn't have to be the website... you can choose the product, write the feedback,
   invite your friends, and it works when they verify"): the whole free product flow inside the app.
   Same page, same server checks as aynahealth.co/free-product (feedback, verified friends, spin, claim,
   shipping), shown as a full-screen sheet so she never leaves ayna. */
export default function FreeProductSheet({ stage: startStage = 'progress', onClose, onSignIn, onStartQuiz }) {
  const [stage, setStage] = useState(startStage);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let live = true;
    getSupabaseClient().auth.getUser()
      .then(({ data }) => { if (live) { setUser(data?.user || null); setLoading(false); } })
      .catch(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, []);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <AppPortal>
    <div className="fps" role="dialog" aria-modal="true" aria-label="Free product">
      <div className="fps__bar">
        <button type="button" className="fps__x" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <span className="fps__title">Free product</span>
      </div>
      {/* Dec 15 fix (TestFlight showed the page unstyled): the page's styles are scoped to .app-container, so it sits in one. */}
      <div className="fps__body app-container">
        <Suspense fallback={<p className="fps__wait" role="status">Loading…</p>}>
          <FreeProductPage
            key={stage}
            user={user}
            authLoading={loading}
            stage={stage === 'reward' ? 'reward' : 'progress'}
            onNavigate={(view) => {
              if (view === 'free-product-reward') setStage('reward');
              else if (view === 'free-product') setStage('progress');
              else onClose();
            }}
            onSignIn={() => { onClose(); onSignIn?.(); }}
            onStartQuiz={() => { onClose(); onStartQuiz?.(); }}
          />
        </Suspense>
      </div>
    </div>
    </AppPortal>
  );
}
