import React, { useEffect, useRef, useState } from 'react';
import posthog from 'posthog-js';
import { getCampaignStatus, saveFeedback } from '../../components/freeProduct/campaignClient';
import { FEEDBACK_QUESTIONS, FEEDBACK_MIN_CHARS, validateFeedbackAnswer, joinLinkFor } from '../../utils/freeProductCampaign';
import InviteSheet from './InviteSheet.jsx';
import './free-product-progress.css';
import FreeProductSheet from './FreeProductSheet.jsx';

/* "Earn a free product" on the app Profile (Dec 14, founder: badges toward a free product as one progress
   bar; "make it smaller"; "they can answer the questions in the app"). Badges: quiz, account, the
   questions (answered right here), friends (share link right here), 1 Community post (when the campaign asks). Answers, friends and eligibility all
   come from /api/campaign, decided server-side. Signed in with no live campaign and no claim, it shows
   nothing, so it never promises a prize that isn't on. Dec 15: picking, claiming and
   the shipping address happen in the app too (FreeProductSheet), no website. */
const SITE = 'https://www.aynahealth.co';

const ICON = {
  quiz: <path d="M9 9a3 3 0 1 1 4.2 2.8c-.8.4-1.2 1-1.2 1.9V14M12 17.5h.01" />,
  account: <><circle cx="12" cy="9" r="3.2" /><path d="M5.5 19c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" /></>,
  answers: <path d="M5 5.5h14v10H10l-5 3.5V5.5Z" />,
  post: <><path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4 3v-3h-.5a2 2 0 0 1-2-2v-8Z" /><path d="M12 8v5M9.5 10.5h5" /></>,
  friends: <><circle cx="9" cy="9" r="3" /><circle cx="16.5" cy="10" r="2.4" /><path d="M3.5 19c.6-3.1 2.8-5 5.5-5s4.9 1.9 5.5 5M14.5 15.2c.6-.3 1.3-.5 2-.5 2.1 0 3.6 1.5 4 4.3" /></>,
  gift: <><rect x="4" y="9" width="16" height="11" rx="2" /><path d="M3 9h18M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9Zm0 0c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9Z" /></>,
};

const endsLabel = (iso) => {
  const t = Date.parse(iso || '');
  if (!Number.isFinite(t)) return null;
  return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

/** One question at a time, saved to /api/campaign as she goes. */
function QuestionsSheet({ status, onClose, onSaved }) {
  const saved = Object.fromEntries((status?.feedback || []).map((f) => [f.key, f]));
  const firstOpen = Math.max(0, FEEDBACK_QUESTIONS.findIndex((q) => !saved[q.key]?.complete));
  const [i, setI] = useState(firstOpen);
  const [texts, setTexts] = useState(() => Object.fromEntries(FEEDBACK_QUESTIONS.map((q) => [q.key, saved[q.key]?.response || ''])));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const minChars = status?.campaign?.feedbackMinChars || FEEDBACK_MIN_CHARS;
  const q = FEEDBACK_QUESTIONS[i];
  const others = FEEDBACK_QUESTIONS.filter((x) => x.key !== q.key).map((x) => texts[x.key]);
  const check = validateFeedbackAnswer(texts[q.key], others, { minChars });
  const last = i === FEEDBACK_QUESTIONS.length - 1;
  const save = async () => {
    if (!check.ok || busy) return;
    setBusy(true); setError('');
    try {
      await saveFeedback(q.key, texts[q.key]);
      await onSaved();
      if (last) onClose(); else setI(i + 1);
    } catch { setError('Couldn’t save that. Check your connection and try again.'); }
    finally { setBusy(false); }
  };
  return (
    <div className="fpq-dim" role="presentation" onClick={onClose}>
      <div className="fpq" role="dialog" aria-modal="true" aria-labelledby="fpq-h" onClick={(e) => e.stopPropagation()}>
        <div className="fpq__top">
          <span>Question {i + 1} of {FEEDBACK_QUESTIONS.length}</span>
          <button type="button" className="fpq__x" onClick={onClose} aria-label="Close">×</button>
        </div>
        <h2 id="fpq-h">{q.question}</h2>
        <textarea value={texts[q.key]} onChange={(e) => setTexts({ ...texts, [q.key]: e.target.value })} placeholder={q.placeholder} rows={6} maxLength={1500} />
        <p className={`fpq__hint${check.ok ? ' is-ok' : ''}`} aria-live="polite">{check.ok ? 'Looks good.' : check.message}</p>
        {error && <p className="fpq__err" role="alert">{error}</p>}
        <div className="fpq__acts">
          {i > 0 && <button type="button" className="fpq__back" onClick={() => setI(i - 1)}>Back</button>}
          <button type="button" className="fpq__save" onClick={save} disabled={!check.ok || busy}>{busy ? 'Saving…' : last ? 'Save and finish' : 'Save and next'}</button>
        </div>
        <p className="fpq__note">Your answers go to the ayna team. Please leave out personal health details.</p>
      </div>
    </div>
  );
}

export default function FreeProductProgress({ signedIn = false, hasQuiz = false, userId = null, onSignIn, onStartQuiz, onPost }) {
  const [loaded, setStatus] = useState(null);
  const [asking, setAsking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inviting, setInviting] = useState(false);
  const [sheet, setSheet] = useState(null); // 'progress' | 'reward': the whole flow in the app (Dec 15)
  const status = signedIn ? loaded : null;
  const refresh = () => getCampaignStatus().then((s) => setStatus(s || null)).catch(() => setStatus({ error: true }));
  useEffect(() => {
    if (!signedIn) return undefined;
    let live = true;
    const load = () => getCampaignStatus().then((s) => { if (live) setStatus(s || null); }).catch(() => { if (live) setStatus((prev) => (prev && !prev.error ? prev : { error: true })); });
    load();
    // Dec 16 review: a friend can verify while she's away; refresh when she comes back to the app.
    const onVisible = () => { if (document.visibilityState === 'visible') load(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => { live = false; document.removeEventListener('visibilitychange', onVisible); };
  }, [signedIn]);

  // Dec 16 analytics audit: the card itself had no impression or tap events. One view per mount once it shows,
  // and every tap with what it was. Only progress counts and the action name, nothing she wrote.
  const viewed = useRef(false);
  const track = (action) => { try { posthog.capture('free_product_card_tapped', { action, signed_in: signedIn }); } catch { /* never blocks */ } };
  const c = status?.campaign;
  const hidden = (signedIn && status && !status.error && !status.claim && !c?.live) || (signedIn && status?.error) || (signedIn && !status);
  useEffect(() => {
    if (hidden || viewed.current) return;
    viewed.current = true;
    try { posthog.capture('free_product_card_viewed', { signed_in: signedIn, claimed: Boolean(status?.claim), eligible: Boolean(status?.eligible), answers: status?.feedbackComplete || 0, friends: status?.referralsVerified || 0, posts: status?.postsDone || 0 }); } catch { /* never blocks */ }
  });
  if (signedIn && status && !status.error && !status.claim && !c?.live) return null;
  if (signedIn && status?.error) return null;

  const needAnswers = c?.feedbackRequired ?? 3;
  const needFriends = c?.referralsRequired ?? 3;
  const answers = Math.min(status?.feedbackComplete || 0, needAnswers);
  const friends = Math.min(status?.referralsVerified || 0, needFriends);
  // Dec 14 (founder): "post 1 thing in ayna Community". The server says how many (0 = off, until the
  // migration runs); signed out we show the 1 it will ask for.
  const needPosts = c ? (c.postsRequired ?? 0) : 1;
  const posts = Math.min(status?.postsDone || 0, needPosts);
  const steps = [
    { key: 'quiz', label: 'Quiz', done: hasQuiz },
    { key: 'account', label: 'Join', sr: 'free account', done: signedIn },
    { key: 'answers', label: 'Answers', count: `${answers}/${needAnswers}`, sr: `${answers} of ${needAnswers} answers`, done: answers >= needAnswers, part: needAnswers ? answers / needAnswers : 1 },
    { key: 'friends', label: 'Friends', count: `${friends}/${needFriends}`, sr: `${friends} of ${needFriends} friends`, done: friends >= needFriends, part: needFriends ? friends / needFriends : 1 },
    ...(needPosts > 0 ? [{ key: 'post', label: 'Post', count: needPosts > 1 ? `${posts}/${needPosts}` : null, sr: needPosts === 1 ? 'one Community post' : `${posts} of ${needPosts} posts`, done: posts >= needPosts, part: posts / needPosts }] : []),
  ];
  const doneCount = steps.filter((s) => s.done).length;
  const pct = Math.round((steps.reduce((t, s) => t + (s.done ? 1 : (s.part || 0)), 0) / steps.length) * 100);
  const claimed = Boolean(status?.claim);
  const ready = claimed || status?.eligible;
  const ends = endsLabel(c?.endsAt);

  // Dec 14 app sync: invite from contacts (iPhone) or share the link, in one small sheet.
  const inviteUrl = joinLinkFor(userId, SITE);
  const invite = () => { if (inviteUrl) setInviting(true); };

  let cta;
  if (claimed) cta = { label: 'See it', go: () => setSheet('reward') };
  else if (ready) cta = { label: 'Pick it', go: () => setSheet('reward') };
  else if (!hasQuiz && onStartQuiz) cta = { label: 'Take the quiz', go: onStartQuiz };
  else if (!signedIn && onSignIn) cta = { label: 'Sign in', go: onSignIn };
  else if (answers < needAnswers) cta = { label: 'Answer', go: () => setAsking(true) };
  else if (posts < needPosts && onPost) cta = { label: 'Post', go: onPost }; // quick win before 3 friends
  else cta = { label: copied ? 'Link copied' : 'Invite', go: invite };

  return (
    <section className={`fpp${ready ? ' is-ready' : ''}`} aria-labelledby="fpp-h">
      <div className="fpp__top">
        <span className="fpp__gift" aria-hidden="true"><svg viewBox="0 0 24 24">{ICON.gift}</svg></span>
        <div className="fpp__head">
          <h2 id="fpp-h">{claimed ? 'Your free product' : ready ? 'Your free product is ready' : 'Earn a free product'}</h2>
          <p>{claimed ? 'Claimed. Track it anytime.' : `${doneCount} of ${steps.length} badges${ends ? ` · ends ${ends}` : ''}`}</p>
        </div>
        <button type="button" className="fpp__cta" onClick={() => { track(`cta_${cta.label.toLowerCase().replace(/\s+/g, '_')}`); cta.go(); }}>{cta.label}</button>
      </div>
      <div className="fpp__track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={claimed ? 100 : pct} aria-label="Progress to your free product">
        <i style={{ width: `${claimed ? 100 : pct}%` }} />
      </div>
      <ol className="fpp__badges" style={{ '--n': steps.length }}>
        {steps.map((s) => (
          <li key={s.key} className={s.done ? 'is-done' : ''} style={{ position: 'relative' }}>
            {s.key === 'answers' && signedIn && !s.done
              ? <button type="button" className="fpp__badge-btn" onClick={() => { track('badge_answers'); setAsking(true); }} aria-label="Answer the questions"><span aria-hidden="true"><svg viewBox="0 0 24 24">{ICON[s.key]}</svg></span></button>
              : s.key === 'friends' && signedIn && !s.done
                ? <button type="button" className="fpp__badge-btn" onClick={() => { track('badge_friends'); invite(); }} aria-label="Invite friends"><span aria-hidden="true"><svg viewBox="0 0 24 24">{ICON[s.key]}</svg></span></button>
                : s.key === 'post' && signedIn && !s.done && onPost
                  ? <button type="button" className="fpp__badge-btn" onClick={() => { track('badge_post'); onPost?.(); }} aria-label="Post in the ayna Community"><span aria-hidden="true"><svg viewBox="0 0 24 24">{ICON[s.key]}</svg></span></button>
                  : <span aria-hidden="true"><svg viewBox="0 0 24 24">{ICON[s.key]}</svg></span>}
            {s.count && !s.done && <b className="fpp__n" aria-hidden="true">{s.count}</b>}
            <small>{s.label}{s.sr && <span className="fpp__sr"> ({s.sr}{s.done ? ', done' : ''})</span>}</small>
          </li>
        ))}
      </ol>
      {asking && <QuestionsSheet status={status} onClose={() => setAsking(false)} onSaved={refresh} />}
      {inviting && <InviteSheet url={inviteUrl} userId={userId} onClose={() => setInviting(false)} onDone={(how) => { if (how === 'copied') { setCopied(true); setTimeout(() => setCopied(false), 2000); } }} />}
      {signedIn && !claimed && <button type="button" className="fpp__more" onClick={() => { track('see_rules'); setSheet('progress'); }}>See rules, friends and your answers</button>}
      {sheet && <FreeProductSheet stage={sheet} onClose={() => { setSheet(null); refresh(); }} onSignIn={onSignIn} onStartQuiz={onStartQuiz} />}
    </section>
  );
}
