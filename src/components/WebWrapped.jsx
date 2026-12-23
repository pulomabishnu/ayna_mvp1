import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { shownMatchPercent, PARTIAL_FIT } from '../utils/matchDisplay.js';
import { createPortal } from 'react-dom';
import { getProfileMatchPercentForProduct, getProductMatchDetailsForProduct, getEcosystemSeedFromQuiz } from '../data/products.js';
import { useCatalogReady } from '../data/catalog.js';
import { whyLine } from '../utils/whyLine';
import { formatPrice, shownPriceText } from '../utils/formatPrice.js';
import { groupShelves } from '../matching/shelfGroups.js';
import { diversifyByBrand } from '../matching/diversify.js';
import { whyFitSummary } from './match/WhyFit.jsx';
import { evidenceLevel } from './pdp/evidenceLevel.js';
import { ECOSYSTEM_AREAS, resolveEcosystemProductArea } from './EcosystemBubbles';
import ProductTileImage, { ProductImageFallback } from './ProductTileImage';
import { haptic } from '../utils/haptics.js';
import { buildPersona } from '../mobile/utils/shopperProfile.js';
import { shareAynaLink } from '../mobile/utils/shareLink.js';
import { StoryTop } from './story/StoryShell.jsx';
import { storyTheme, useStoryGestures } from './story/storyKit.js';
import './story/story.css';
import './story/wrapped-story.css';
import './story/wrapped-v2.css';
import { Rays, Sparkles, Burst as StarBurst, HeartSticker, Waves, TypeBands } from './story/storyArt.jsx';
import { trackFeature } from '../utils/featureUsage.js';

// "ayna Wrapped" from the app: a short story shown right after the quiz.
// Every slide is built from the person's answers and the real picks; slides
// with missing data are skipped. Arrow keys, taps (left back, right next),
// swipes or the buttons move it; hold pauses. Same look as the app's story.

const DURATION = 5200;

function Photo({ product }) {
  return <ProductTileImage product={product} imgStyle={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', padding: '12%' }} letterNode={<ProductImageFallback product={product} style={{ position: 'absolute', inset: 0 }} />} />;
}

// Counts up from 0 when the slide opens (respects reduced motion).
function useCountUp(target, on, reduced, buzz = false) {
  // Starts at the real number (so it is right without animation, and for
  // screen readers), then counts up from 0 before the first paint.
  // Founder, Nov 13 ("buzz while the circle fills"): with `buzz`, a light tick per number, in step with
  // the ring (1s), and one success tap when it lands. Haptics only run in the app (utils/haptics).
  const [n, setN] = useState(target);
  useLayoutEffect(() => {
    if (!on || reduced) { setN(target); return undefined; }
    setN(0);
    let raf; let last = 0; let lastTick = 0; const t0 = performance.now(); const dur = buzz ? 1000 : 700;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur); const v = Math.round(target * (1 - (1 - k) ** 3));
      setN(v);
      if (buzz && v !== last && v < target && t - lastTick > 55) { haptic('selection'); lastTick = t; }
      last = v;
      if (k < 1) raf = requestAnimationFrame(step); else if (buzz) haptic('success');
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, on, reduced, buzz]);
  return n;
}
// Taps timed to what lands on a slide (bars, cards). One schedule per slide; cleared when it changes.
function useBeats(beats, key, reduced) {
  useEffect(() => {
    if (reduced || !beats?.length) return undefined;
    const ids = beats.map(([ms, kind]) => window.setTimeout(() => haptic(kind), ms));
    return () => ids.forEach((id) => window.clearTimeout(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, reduced]);
}
function CountUp({ value, on, reduced, buzz = false }) { return <>{useCountUp(value, on, reduced, buzz)}</>; }

/* Dec 15 (founder: "these are so uninsightful"): the three stickers say something she didn't know, from the
   product's own catalog facts: what it does (its summary), what the research says (the graded evidence's source
   line, e.g. MedlinePlus), and what buyers or a clinician say, or what was checked for her. Never invented;
   each falls back to the next real fact. */
const firstSentence = (t, max = 96) => {
  const x = String(t || '').replace(/\s+/g, ' ').trim();
  if (!x) return '';
  const one = (x.match(/^.+?[.!?](\s|$)/) || [x])[0].trim().replace(/[.!?]$/, '');
  if (one.length <= max) return one;
  // Too long: end at the last comma before the limit (a whole clause), else at a word, with no ellipsis.
  const cut = one.slice(0, max);
  const comma = cut.lastIndexOf(',');
  return (comma > max * 0.45 ? cut.slice(0, comma) : cut.replace(/\s+\S*$/, '')).trim();
};
function howFirst(p) {
  const h = p?.howToUse;
  if (!h) return '';
  if (typeof h === 'string') return h;
  if (Array.isArray(h)) return typeof h[0] === 'string' ? h[0] : '';
  return Array.isArray(h.steps) && typeof h.steps[0] === 'string' ? h.steps[0] : '';
}

function whyTags(p, fit) {
  const out = [];
  const add = (t) => { if (t && !out.some((x) => x.toLowerCase() === t.toLowerCase())) out.push(t); };
  add(firstSentence(p?.summary) || fit.reasons[0]);
  let ev = null; try { ev = evidenceLevel(p); } catch { ev = null; }
  const rationale = ev?.graded?.[0]?.rationale;
  add(rationale ? firstSentence(rationale, 90) : fit.evidence ? `Research: ${fit.evidence.word.toLowerCase()}` : firstSentence(p?.doctorOpinion, 90));
  if (p?.userRating && p?.userRatingSourceUrl) add(`Buyers rate it ${p.userRating} out of 5`);
  else if (fit.checks.length) add(`Checked for you: ${fit.checks.slice(0, 2).join(', ').toLowerCase()}`);
  else if (howFirst(p)) add(`How to use: ${firstSentence(howFirst(p), 60).replace(/^./, (c) => c.toLowerCase())}`);
  else if (p?.communityReview) add(firstSentence(p.communityReview, 70));
  else add(fit.price?.word || 'Checked against your answers');
  return out.filter(Boolean).slice(0, 3);
}

// The inspo's pink starburst: eight thin points, slowly turning.
function Burst({ className = '' }) {
  const pts = [];
  for (let i = 0; i < 16; i += 1) { const a = (Math.PI * i) / 8; const r = i % 2 ? 9 : 48; pts.push(`${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`); }
  return <svg className={`ay-wr-burst ${className}`.trim()} viewBox="0 0 100 100" aria-hidden="true"><polygon points={pts.join(' ')} /></svg>;
}
// A ring that fills to `share` (0..1) with a knob at the end, like the inspo's gauge.
function Ring({ share = 1, children }) {
  const r = 44; const c = 2 * Math.PI * r; const a = -Math.PI / 2 + 2 * Math.PI * share;
  return <div className="ay-wr-ring" style={{ '--c': c, '--off': c * (1 - share) }}>
    <svg viewBox="0 0 100 100" aria-hidden="true"><circle className="ay-wr-ring__track" cx="50" cy="50" r={r} /><circle className="ay-wr-ring__fill" cx="50" cy="50" r={r} /><circle className="ay-wr-ring__knob" cx={50 + r * Math.cos(a)} cy={50 + r * Math.sin(a)} r="4.5" /></svg>
    <div className="ay-wr-ring__in">{children}</div>
  </div>;
}
// Nov 3 (founder: "like Spotify Wrapped", every category even): each slide is one
// bold flat colour with big type on it (Spotify's "type as form"), the title
// words land one at a time, and her number repeats as a pattern behind it.
// Categories are all the same size and colour, in the order of her picks, never ranked.
function Kinetic({ text, className = 'ays-title', outlineLast = false }) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  return <h1 className={`${className} ay-wr-kin`} aria-label={text}>{words.map((w, i) => <span key={`${w}${i}`} aria-hidden="true" className={outlineLast && i === words.length - 1 ? 'is-outline' : undefined} style={{ '--w': i }}>{w}</span>)}</h1>;
}
function TypeWall({ value }) {
  if (value == null || value === '') return null;
  return <div className="ay-wr-wall" aria-hidden="true">{Array.from({ length: 4 }, (_, r) => <span key={r} style={{ '--r': r }}>{Array.from({ length: 6 }, () => value).join(' ')}</span>)}</div>;
}

const PERSONA_LINE = { 'The Researcher': 'You follow the evidence. Studies first, then the shelf.', 'The Listener': 'You trust real experiences from women like you.', 'The Curator': 'You go with expert picks and brands you trust.', 'The Explorer': 'You love finding a new brand before everyone else.' };

export default function WebWrapped({ products = [], quizResults, healthProfile = null, matchOpts = undefined, onClose, onBrowse, onBack, startAtEnd = false, primaryLabel = 'See all your matches', onPrimary, onPersonalize = null, moreQuestions = 0, guest = false, inline = false, careNote = null, percentFor = null, whyFor = null, emptyBack = null, counts = null, onOpenProduct = null }) {
  // Backlog Nov 14 (M11: "only four categories until I left and came back"): re-render when the live
  // catalog replaces the bundled one, so the first view is the same as the next one.
  useCatalogReady();
  const picks = products.filter(Boolean);
  const first = picks[0];
  const intake = quizResults?.fullHealthIntake || null;
  const persona = buildPersona(intake);
  const areas = [...new Set(picks.map((p) => resolveEcosystemProductArea(p, ECOSYSTEM_AREAS)?.label).filter(Boolean))];
  // The app passes its own scorer so "#1 match 97%" matches its cards exactly.
  const raw = first && quizResults ? (percentFor ? percentFor(first) : getProfileMatchPercentForProduct(first, quizResults, healthProfile, matchOpts)) : null;
  const firstMatch = Number.isFinite(raw) && raw > 0 ? Math.round(raw) : null;
  const firstWhy = firstMatch ? (whyFor ? whyFor(first) : whyLine(first, getProductMatchDetailsForProduct(first, quizResults))) : '';
  // Founder, Oct 29: matches per category (animated), each with its top match
  // and "Show another" to swap it; more personal answers offered BEFORE the
  // story; the end says "See all your matches".
  // Nov 3: grouped by what she asked for help with (the matcher's needs, same as
  // the results page), not by product type, so both screens tell one story.
  const byNeed = (() => {
    if (!quizResults) return [];
    try {
      const byId = new Map(picks.map((p) => [p.id, p]));
      const groups = groupShelves(getEcosystemSeedFromQuiz(quizResults, healthProfile, matchOpts).shelves || [])
        .map((sh) => ({ label: sh.label, sub: sh.memberLabels || null, items: (sh.productIds || []).map((id) => byId.get(id)).filter(Boolean) }))
        .filter((g) => g.items.length);
      // Backlog Nov 14 (M11/M12: "38 items but two categories"): every pick she is told about sits in a
      // group, so the groups add up to the number on the first slide.
      const placed = new Set(groups.flatMap((g) => g.items.map((p) => p.id)));
      const rest = picks.filter((p) => !placed.has(p.id));
      if (groups.length && rest.length) groups.push({ label: 'More picks for you', sub: null, items: rest });
      return groups;
    } catch { return []; }
  })();
  // Nov 8 (founder: "actually informative"): why the #1 fits, and what ayna checked for her.
  const firstWhyFit = first && quizResults ? whyFitSummary(first, quizResults, healthProfile, matchOpts) : null;
  const checked = (() => {
    if (!quizResults || !picks.length) return null;
    let held = 0;
    try { held = (getEcosystemSeedFromQuiz(quizResults, healthProfile, matchOpts).shelves || []).reduce((n, sh) => n + (sh.restrictedCount || 0), 0); } catch { held = 0; }
    const gov = picks.filter((p) => { try { return evidenceLevel(p).level >= 3; } catch { return false; } }).length;
    const studied = picks.filter((p) => { try { return evidenceLevel(p).level >= 2; } catch { return false; } }).length;
    return { held, gov, studied };
  })();
  const byArea = byNeed.length ? byNeed : areas.map((label) => ({ label, items: picks.filter((p) => resolveEcosystemProductArea(p, ECOSYSTEM_AREAS)?.label === label) }));
  const groupWord = byNeed.length ? (byArea.length === 1 ? 'need' : 'needs') : (byArea.length === 1 ? 'area' : 'areas');
  // Founder, Nov 10: tap a product photo in the story and its page opens as a pop-up.
  const [peek, setPeek] = useState(null);
  const slides = picks.length
    // Nov 3: no "answer more questions" slide before the story; that choice is on the reveal and at the end.
    ? ['intro', ...(byArea.length ? ['categories'] : []), 'match', ...(firstWhyFit && (firstWhyFit.reasons.length || firstWhyFit.checks.length) ? ['why'] : []), ...(picks.length >= 3 ? ['top5'] : []), ...(checked && !(firstWhyFit && (firstWhyFit.reasons.length || firstWhyFit.checks.length)) ? ['checked'] : []), ...(persona ? ['persona'] : []), 'finish']
    : ['empty'];

  // Back from the sign-up step reopens the story on its last slide.
  const [index, setIndex] = useState(() => (startAtEnd ? slides.length - 1 : 0));
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [shareState, setShareState] = useState('');
  const progressRef = useRef(0);
  const [theme] = useState(storyTheme);
  const [reduced] = useState(() => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } });
  const active = slides[index] || slides[0];
  const last = index === slides.length - 1;
  // Which way she moved: back slides in from the left, forward from the right (Nov 16).
  const [dir, setDir] = useState(1);
  // feature_used: opened once per showing, completed once she reaches the last slide (not when reopened at the end).
  const trackedRef = useRef({ opened: false, completed: startAtEnd });
  useEffect(() => { if (!trackedRef.current.opened) { trackedRef.current.opened = true; if (!startAtEnd) trackFeature('wrapped', 'opened', { count: slides.length }); } }, [startAtEnd, slides.length]);
  useEffect(() => { if (last && !trackedRef.current.completed) { trackedRef.current.completed = true; trackFeature('wrapped', 'completed'); } }, [last]);
  const next = () => { setDir(1); progressRef.current = 0; setProgress(0); setIndex((i) => Math.min(slides.length - 1, i + 1)); };
  const prev = () => { setDir(-1); progressRef.current = 0; setProgress(0); setIndex((i) => Math.max(0, i - 1)); };

  const gest = useStoryGestures({ onPrev: prev, onNext: next, onClose });
  useEffect(() => {
    if (paused || peek || gest.held || last || reduced || active === 'categories') return undefined;
    // Nov 16 (founder: "bars accurate, not glitchy"): every frame, from real elapsed time (was 80 ms steps).
    let raf = 0; let at = performance.now();
    const step = (now) => {
      progressRef.current += (now - at) / DURATION; at = now;
      if (progressRef.current >= 1) { setDir(1); progressRef.current = 0; setProgress(0); setIndex((i) => Math.min(slides.length - 1, i + 1)); return; }
      setProgress(progressRef.current);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [index, paused, peek, gest.held, last, reduced, slides.length, active]);
  useEffect(() => {
    const onKey = (e) => { if (peek) { if (e.key === 'Escape') setPeek(null); return; } if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Before the first slide: back to the quiz (its last step, answers kept).
  const back = () => { if (index > 0) prev(); else onBack?.(); };
  const shareTimer = useRef(null);
  useEffect(() => () => window.clearTimeout(shareTimer.current), []);
  const share = async () => {
    const result = await shareAynaLink();
    if (result && result !== 'cancelled' && result !== 'failed') trackFeature('wrapped', 'shared');
    const message = result === 'copied' ? 'Link copied' : result === 'failed' ? 'Couldn’t share the link' : '';
    setShareState(message);
    window.clearTimeout(shareTimer.current);
    if (message) shareTimer.current = window.setTimeout(() => setShareState(''), 2400);
  };

  // Nov 11 (founder: "better than Spotify Wrapped"): every slide is its own flat brand colour, like Wrapped's
  // colour-per-card rhythm: espresso, butter, pink. Never a tint or a fourth colour.
  const SURFACE = { intro: 'is-espresso', categories: 'is-espresso', match: 'is-pink', top5: 'is-pink', why: 'is-butter', checked: 'is-pink', persona: 'is-espresso', finish: 'is-espresso', empty: 'is-butter' };
  const surface = SURFACE[active] || 'is-butter';
  // Top 5 and the summary card: one product per brand first (research: diversify.js). #1 stays #1.
  const top = diversifyByBrand(picks, 5);
  const pctOf = (p) => { if (!quizResults) return null; try { const r = percentFor ? percentFor(p) : getProfileMatchPercentForProduct(p, quizResults, healthProfile, matchOpts); return Number.isFinite(r) && r > 0 ? shownMatchPercent(Math.round(r)) : null; } catch { return null; } };
  const pct = firstMatch ? shownMatchPercent(firstMatch) : null;
  // What lands on each slide, and when (ms after it opens), matched to the CSS timings.
  const BEATS = {
    categories: byArea.slice(0, 4).map((_, i) => [i * 120 + 250, 'light']),
    match: [[350, 'medium']],
    top5: top.slice(0, 5).map((_, i) => [i * 140 + 450, i === 0 ? 'medium' : 'light']),
    why: [[300, 'light']],
    persona: [[200, 'light'], [550, 'medium']],
    finish: [[350, 'success']],
  };
  useBeats(BEATS[active], `${index}:${active}`, reduced);
  const plate = (p, cls = '') => <span className={`ays-plate ${cls}`.trim()}><span><Photo product={p} /></span></span>;
  // A tappable photo: opens the product pop-up (never advances the story).
  // Nov 16 (founder: "tapping the summary doesn't change the page"): while the story plays, a tap on a product photo
  // moves on like anywhere else; on the last card the photos open the product preview.
  // Nov 17 (founder: "you can't click the product, like your #1 match"): every product photo opens it, on every
  // slide (it worked only on the last one). The story pauses while it is open.
  const tapPlate = (p, cls = '') => <button type="button" className={`ay-wr-tap ${cls}`.trim()} onClick={(e) => { e.stopPropagation(); setPeek(p); }} onPointerDown={(e) => e.stopPropagation()} aria-label={`Open ${p.name}`}>{plate(p)}</button>;
  const peekPct = peek && quizResults ? (() => { const r = percentFor ? percentFor(peek) : getProfileMatchPercentForProduct(peek, quizResults, healthProfile, matchOpts); return Number.isFinite(r) && r > 0 ? shownMatchPercent(Math.round(r)) : null; })() : null;
  const peekWhy = peek && quizResults ? (whyFor ? whyFor(peek) : whyLine(peek, getProductMatchDetailsForProduct(peek, quizResults))) : '';

  const story = <div className={`ays ay-wr ${surface} is-${active}${inline ? ' is-inline' : ''}`} data-theme={theme} role={inline ? 'region' : 'dialog'} aria-modal={inline ? undefined : 'true'} aria-label="Your ayna Wrapped">
    <div className="ays-frame">
      <StoryTop
        count={slides.length} index={index} progress={reduced ? null : last ? 1 : progress} title="Your ayna summary"
        paused={paused} onPause={last || reduced ? null : () => setPaused((v) => !v)} pauseLabels={['Pause story', 'Play story']}
        onClose={onClose} closeLabel="Close"
        lead={<button type="button" className="ays-icon" onClick={back} disabled={index === 0 && !onBack} aria-label={index === 0 && onBack ? 'Back to the quiz' : 'Previous slide'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg></button>}
      />
      <p className="sr-only" aria-live="polite">{`Story ${index + 1} of ${slides.length}`}</p>

      <div className="ays-stage" {...gest.bind}>
        <section className={`ays-card${dir < 0 ? ' is-back' : ''}`} key={active}>
          {active === 'intro' && <>
            {careNote}
            {/* Dec 15 restart (founder's inspo: sun rays, sparkles, one big number): her count rises out of a butter sun. */}
            <div className="ays-visual wr2-intro" aria-hidden="true">
              <Rays />
              <Sparkles />
              <span className="wr2-sun"><b><CountUp value={counts ? counts.products : picks.length} on={active === 'intro'} reduced={reduced} buzz /></b><small>{(counts ? counts.products : picks.length) === 1 ? 'pick for you' : 'picks for you'}</small></span>
            </div>
            <div className="ays-words">
              <p className="ays-kicker">Your ayna summary</p>
              <Kinetic text="Your results are in." />
              {pct != null && first && <p className="ays-body wr2-sub">Your #1 is a <button type="button" className="wr2-inline" onClick={(e) => { e.stopPropagation(); setPeek(first); }} onPointerDown={(e) => e.stopPropagation()}>{pct}% match</button>. Let’s see it.</p>}
            </div>
          </>}
          {active === 'categories' && <>
            {/* Dec 15 v3 (founder: "not the planets, center the text"; Wrapped research: the typeface itself is the
                graphic, looping across the canvas): what she asked for help with runs in two tilted bands of big type,
                and her matches deal out as a fan of cards. */}
            <span className="wr2-art" aria-hidden="true"><TypeBands words={byArea.map((a) => a.label)} /></span>
            <div className="ays-words wr2-center"><p className="ays-kicker">What you asked for help with</p><Kinetic text={`${picks.length} ${picks.length === 1 ? 'match' : 'matches'} for ${byArea.length} ${groupWord}`} /></div>
            <div className="wr2-fan">{top.slice(0, 3).map((p, i, arr) => <span key={p.id} style={{ '--i': i, '--r': `${(i - (arr.length - 1) / 2) * 9}deg` }}>{tapPlate(p, 'wr2-fan__plate')}</span>)}</div>
            <p className="ays-body wr2-center wr2-needline">{byArea.slice(0, 3).map((a) => a.label).join(' · ')}</p>
          </>}
          {active === 'match' && first && <>
            {/* Dec 15 restart ("Tame your mane" + Simply Pop inspo): her #1 lands on a comic starburst, a heart sticker pops on. */}
            <div className="ays-visual wr2-match">
              <Sparkles n={5} />
              <StarBurst>{tapPlate(first, 'wr2-hero')}</StarBurst>
              {firstMatch && (pct != null
                ? <HeartSticker><b><CountUp value={pct} on={active === 'match'} reduced={reduced} />%</b>match</HeartSticker>
                : <span className="ay-wr-match is-partial">{PARTIAL_FIT}</span>)}
            </div>
            <div className="ays-words">
              <p className="ays-kicker">Your #1 match</p>
              <Kinetic text={first.name} className={`ays-title${String(first.name || '').length > 40 ? ' is-long' : ''}`} />
              {(first.brand || firstWhy) && <p className="ays-body">{[first.brand, firstWhy].filter(Boolean).join(' · ')}</p>}
            </div>
          </>}
          {active === 'top5' && <>
            {/* Dec 15 restart ("Your top 5 favourite products" inspo): big numbers, her photos, on drifting pink waves. */}
            <span className="wr2-art" aria-hidden="true"><Waves /></span>
            <div className="ays-words wr2-center"><p className="ays-kicker">Your top {Math.min(5, picks.length)}</p><Kinetic text="Your best matches" /></div>
            <ol className="wr2-top5">{top.slice(0, 5).map((p, i) => { const pc = pctOf(p); return (
              <li key={p.id} className={i % 2 ? 'is-r' : 'is-l'} style={{ '--d': `${i * 140}ms` }}>
                {i === 0 && <span className="wr2-top5__crown" aria-hidden="true">your #1</span>}
                <b className="wr2-top5__n" aria-hidden="true">{i + 1}</b>
                {tapPlate(p, 'wr2-top5__plate')}
                <span className="wr2-top5__txt"><span>{p.name}</span>{pc != null && <small>{pc}% match</small>}</span>
              </li>
            ); })}</ol>
          </>}
          {active === 'why' && firstWhyFit && <>
            {/* Dec 15 v5 (founder: restart this one): her #1 annotated like a product teardown. Each reason is a
                sticker on a dotted leader line that pops on around the photo, one after another. */}
            <div className="ays-words wr2-center"><p className="ays-kicker">Why it’s your #1</p><Kinetic text={firstWhyFit.forWhat ? `For ${firstWhyFit.forWhat.toLowerCase()}` : 'Made for what you told us'} /></div>
            <div className="wr2-anno">
              <span className="wr2-anno__ring" aria-hidden="true" />
              <svg className="wr2-anno__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <line x1="50" y1="15" x2="50" y2="31" style={{ '--d': '420ms' }} />
                <line x1="27" y1="78" x2="38" y2="68" style={{ '--d': '800ms' }} />
                <line x1="73" y1="78" x2="62" y2="68" style={{ '--d': '1180ms' }} />
              </svg>
              {tapPlate(first, 'wr2-anno__plate')}
              {whyTags(first, firstWhyFit).map((r, i) => (
                <span key={r} className={`wr2-anno__tag is-p${i}`} style={{ '--d': `${560 + i * 380}ms` }}>{r}</span>
              ))}
            </div>
            <p className="ays-body wr2-center wr2-anno__fine">Brands can’t pay for a better match.{checked?.held > 0 ? ` ${checked.held} ${checked.held === 1 ? 'product was' : 'products were'} left out for your safety.` : ''}</p>
          </>}
          {active === 'checked' && checked && <>
            <div className="ays-words"><p className="ays-kicker">What ayna checked</p><Kinetic text="Every pick, checked against you" /></div>
            <dl className="ay-wr-nums">
              <div><dt><CountUp value={picks.length} on={active === 'checked'} reduced={reduced} /></dt><dd>{picks.length === 1 ? 'product fits' : 'products fit'} your answers</dd></div>
              {/* Only what helps her: a zero row ("0 left out") is left off. */}
              {checked.held > 0 && <div><dt><CountUp value={checked.held} on={active === 'checked'} reduced={reduced} /></dt><dd>{checked.held === 1 ? 'was' : 'were'} left out for your stage, medicines or safety</dd></div>}
              {checked.studied > 0 && <div><dt><CountUp value={checked.studied} on={active === 'checked'} reduced={reduced} /></dt><dd>{checked.studied === 1 ? 'has' : 'have'} research behind {checked.studied === 1 ? 'it' : 'them'}</dd></div>}
            </dl>
            <p className="ays-body">Brands can’t pay for a better match. Every % comes from your answers and the research.</p>
          </>}
          {active === 'persona' && persona && <>
            {/* Nov 13 (founder's Wrapped inspo, "Listening Personality"): her shopping style as a card on a stack.
                From her own answers (what she trusts, brands, format); never guessed. */}
            <p className="ay-wr-ptitle">Your shopping style</p>
            <div className="ay-wr-pcard">
              <span className="ay-wr-pcard__back is-a" aria-hidden="true" /><span className="ay-wr-pcard__back is-b" aria-hidden="true" />
              <div className="ay-wr-pcard__front">
                <Burst className="ay-wr-pcard__burst" />
                <Kinetic text={persona.title} />
                <p className="ay-wr-pcard__line">{PERSONA_LINE[persona.title] || 'You shop your own way.'}</p>
                <ul className="ay-wr-pcard__facts">{persona.facts.map(([l, v]) => <li key={l}><small>{l}</small><b>{v}</b></li>)}</ul>
              </div>
            </div>
          </>}
          {active === 'finish' && <>
            {/* Founder, Nov 10: the end looked like a spreadsheet and repeated the shopping-style slide.
                Now it is her picks themselves, big, like the #1 slide, with one line and one button. */}
            {/* Wrapped's summary card: her photos, her top picks and her needs, one big number. */}
            <h1 className="sr-only">Your ayna summary</h1>
            {/* Dec 15 v5 (founder: restart this one): the share card is a receipt that prints out (the Receiptify
                share format people already post). Only product names, match % and counts; never symptoms. */}
            <div className="wr2-printer" aria-hidden="true"><span /></div>
            <div className="wr2-receipt">
              <p className="wr2-receipt__logo">ayna</p>
              <p className="wr2-receipt__meta">YOUR MATCHES · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
              <hr />
              <ol className="wr2-receipt__items">{top.slice(0, 5).map((p, i) => { const pc = pctOf(p); return <li key={p.id}><span>{i + 1}</span><b>{p.name}</b><em>{pc != null ? `${pc}%` : ''}</em></li>; })}</ol>
              <hr />
              <dl className="wr2-receipt__totals">
                <div><dt>Matches</dt><dd>{counts ? counts.products : picks.length}</dd></div>
                {counts && counts.needs > 0 && <div><dt>Needs covered</dt><dd>{counts.needsCovered} of {counts.needs}</dd></div>}
                {pct != null && <div className="is-total"><dt>#1 match</dt><dd>{pct}%</dd></div>}
              </dl>
              <p className="wr2-receipt__bar" aria-hidden="true" />
              <p className="wr2-receipt__thanks">Thank you for shopping for your body.</p>
            </div>
            <div className="ays-act">
              <button type="button" className="ays-cta" onClick={onPrimary || onClose}>{primaryLabel}</button>
              {/* Nov 17 (founder): no "Answer more questions first" here; the extra questions live on her results page. */}
              {onPersonalize && moreQuestions > 0 && <button type="button" className="ays-link ay-wr-better" onClick={onPersonalize}>Make my matches better · {moreQuestions} quick {moreQuestions === 1 ? 'question' : 'questions'}</button>}
              <div className="ay-wr-secondary">
                <button type="button" className="ays-link" onClick={share} aria-describedby="wrapped-invite-note">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" /></svg>
                  Invite a friend
                </button>
                {/* Nov 9 (founder): a guest saves her matches with an account; no "See all your matches"
                    side door into Shop. She can still close the story (the X) or exit the quiz. */}
                {!guest && <button type="button" className="ays-link" onClick={onBrowse}>Browse the Shop</button>}
              </div>
              <p id="wrapped-invite-note" className="ay-wr-invite-note">Shares an invitation to ayna, not your health results.</p>
            </div>
          </>}
          {active === 'empty' && <>
            {careNote}
            <div className="ays-words"><h1 className="ays-title">No strong match yet</h1><p className="ays-body">Your answers didn’t point to one clear pick. The Shop is sorted by need.</p></div>
            <div className="ays-act"><button type="button" className="ays-cta" onClick={onBrowse}>Go to the Shop</button>{emptyBack && <div className="ay-wr-secondary"><button type="button" className="ays-link" onClick={emptyBack}>Edit answers</button></div>}</div>
          </>}
        </section>
      </div>
      <div className="ays-nav">
        <button type="button" className="ays-icon" onClick={prev} disabled={index === 0} aria-label="Previous slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
        {!last ? <button type="button" className="ays-link ay-wr-skip" onClick={() => { trackFeature('wrapped', 'skipped'); progressRef.current = 0; setProgress(0); setIndex(slides.length - 1); }}>Skip to the end</button> : <span aria-hidden="true">{index + 1} of {slides.length}</span>}
        <button type="button" className="ays-icon" onClick={next} disabled={last} aria-label="Next slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
      </div>
    </div>
    <div className="ay-wr-toast" role="status" aria-live="polite">{shareState && <span>{shareState}</span>}</div>
    {peek && <div className="ay-wr-peek" role="dialog" aria-modal="true" aria-label={peek.name}>
      <button type="button" className="ay-wr-peek__dim" aria-label="Close" onClick={() => setPeek(null)} />
      <section className="ay-wr-peek__card">
        <button type="button" className="ay-wr-peek__x" aria-label="Close" onClick={() => setPeek(null)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        <div className="ay-wr-peek__img">{plate(peek)}</div>
        {peek.brand && <p className="ay-wr-peek__brand">{peek.brand}</p>}
        <h2 className="ay-wr-peek__name">{peek.name}</h2>
        <p className="ay-wr-peek__meta">{[shownPriceText(formatPrice(peek).main), peekPct != null ? `${peekPct}% match` : ''].filter(Boolean).join(' · ')}</p>
        {peekWhy && <p className="ay-wr-peek__why">{peekWhy}</p>}
        {(peek.summary || peek.description) && <p className="ay-wr-peek__about">{String(peek.summary || peek.description).slice(0, 220)}{String(peek.summary || peek.description).length > 220 ? '…' : ''}</p>}
        {onOpenProduct && <button type="button" className="ays-cta ay-wr-peek__go" onClick={() => { const p = peek; setPeek(null); onOpenProduct(p); }}>See the full page</button>}
      </section>
    </div>}
  </div>;
  // The app renders it in place (it is a screen there); the website floats it over the page.
  return inline ? story : createPortal(story, document.body);
}
