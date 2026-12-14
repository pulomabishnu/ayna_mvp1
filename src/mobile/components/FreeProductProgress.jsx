import React, { useEffect, useState } from 'react';
import { getCampaignStatus } from '../../components/freeProduct/campaignClient';
import './free-product-progress.css';

/* "Earn a free product" on the app Profile (Dec 14, founder: "make a thing for badges to get a free
   product, like a progress bar, cute"). Four badges on one track: take the quiz, make an account,
   answer the questions, invite friends. The last two come from /api/campaign (the real free product
   campaign, decided server-side). Signed in with no live campaign and no claim, it shows nothing,
   so it never promises a prize that isn't on. */
const FREE_PRODUCT_URL = 'https://www.aynahealth.co/free-product';

const ICON = {
  quiz: <path d="M9 9a3 3 0 1 1 4.2 2.8c-.8.4-1.2 1-1.2 1.9V14M12 17.5h.01" />,
  account: <><circle cx="12" cy="9" r="3.2" /><path d="M5.5 19c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" /></>,
  answers: <path d="M5 5.5h14v10H10l-5 3.5V5.5Z" />,
  friends: <><circle cx="9" cy="9" r="3" /><circle cx="16.5" cy="10" r="2.4" /><path d="M3.5 19c.6-3.1 2.8-5 5.5-5s4.9 1.9 5.5 5M14.5 15.2c.6-.3 1.3-.5 2-.5 2.1 0 3.6 1.5 4 4.3" /></>,
  gift: <><rect x="4" y="9" width="16" height="11" rx="2" /><path d="M3 9h18M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9Zm0 0c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9Z" /></>,
};

const open = () => { try { window.open(FREE_PRODUCT_URL, '_blank', 'noopener'); } catch { /* blocked */ } };

export default function FreeProductProgress({ signedIn = false, hasQuiz = false, onSignIn, onStartQuiz }) {
  const [loaded, setStatus] = useState(null);
  const status = signedIn ? loaded : null;
  useEffect(() => {
    if (!signedIn) return undefined;
    let live = true;
    getCampaignStatus().then((s) => { if (live) setStatus(s || null); }).catch(() => { if (live) setStatus({ error: true }); });
    return () => { live = false; };
  }, [signedIn]);

  const c = status?.campaign;
  if (signedIn && status && !status.error && !status.claim && !c?.live) return null;
  if (signedIn && status?.error) return null;

  const needAnswers = c?.feedbackRequired ?? 3;
  const needFriends = c?.referralsRequired ?? 3;
  const answers = Math.min(status?.feedbackComplete || 0, needAnswers);
  const friends = Math.min(status?.referralsVerified || 0, needFriends);
  const steps = [
    { key: 'quiz', label: 'Quiz', done: hasQuiz },
    { key: 'account', label: 'Account', done: signedIn },
    { key: 'answers', label: `${answers}/${needAnswers} answers`, done: answers >= needAnswers, part: needAnswers ? answers / needAnswers : 1 },
    { key: 'friends', label: `${friends}/${needFriends} friends`, done: friends >= needFriends, part: needFriends ? friends / needFriends : 1 },
  ];
  const doneCount = steps.filter((s) => s.done).length;
  const pct = Math.round((steps.reduce((t, s) => t + (s.done ? 1 : (s.part || 0)), 0) / steps.length) * 100);
  const claimed = Boolean(status?.claim);
  const ready = claimed || status?.eligible;

  let cta;
  if (claimed) cta = { label: 'See your free product', go: open };
  else if (ready) cta = { label: 'Pick your free product', go: open };
  else if (!hasQuiz && onStartQuiz) cta = { label: 'Take the quiz', go: onStartQuiz };
  else if (!signedIn && onSignIn) cta = { label: 'Sign in to start', go: onSignIn };
  else cta = { label: answers < needAnswers ? 'Answer the questions' : 'Invite friends', go: open };

  return (
    <section className={`fpp${ready ? ' is-ready' : ''}`} aria-labelledby="fpp-h">
      <div className="fpp__top">
        <span className="fpp__gift" aria-hidden="true"><svg viewBox="0 0 24 24">{ICON.gift}</svg></span>
        <div>
          <h2 id="fpp-h">{claimed ? 'Your free product' : ready ? 'Your free product is ready' : 'Earn a free product'}</h2>
          <p>{claimed ? 'Claimed. Track it anytime.' : `${doneCount} of 4 badges`}</p>
        </div>
      </div>
      <div className="fpp__track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={claimed ? 100 : pct} aria-label="Progress to your free product">
        <i style={{ width: `${claimed ? 100 : pct}%` }} />
      </div>
      <ol className="fpp__badges">
        {steps.map((s) => (
          <li key={s.key} className={s.done ? 'is-done' : ''}>
            <span aria-hidden="true"><svg viewBox="0 0 24 24">{ICON[s.key]}</svg></span>
            <small>{s.label}</small>
          </li>
        ))}
      </ol>
      <button type="button" className="fpp__cta" onClick={cta.go}>{cta.label} <span aria-hidden="true">→</span></button>
    </section>
  );
}
