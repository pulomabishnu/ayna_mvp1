import { useContext, useEffect, useMemo, useState } from 'react';
import { ProductSheetContext } from '../../mobile/productSheetContext.js';
import { apiUrl } from '../../utils/apiUrl.js';
import { groupShelves } from '../../matching/shelfGroups.js';
import { useCatalogReady } from '../../data/catalog.js';
import { getOnboardingSteps } from '../../mobile/data/onboardingFlow.js';
import { reconstructIntakeFromSnapshot, isStepAnswered } from '../../mobile/data/intakeModel.js';
import { Plate } from '../ui/ay';
import { getEcosystemSeedFromQuiz, getProductMatchDetailsForProduct, getRecommendationMatchesAndRest, getProductById } from '../../data/products.js';
import { isSafetyHold, isBleedingEvaluation, shownMatchPercent } from '../../utils/matchDisplay.js';
import { formatPrice, shownPriceText } from '../../utils/formatPrice.js';
import { whyLine } from '../../utils/whyLine.js';
import { bleedingCareNote, showableAsPick } from '../../utils/bleedingCare.js';
import BleedingEvaluationNote from '../match/BleedingEvaluationNote.jsx';
import { safeProductImageSrc } from '../../utils/resolveProductImage.js';
import { productImageOverride } from '../../data/productImageOverrides.js';
import '../../styles/onboarding.css';
import './ReadyReveal.css';
import { eventSurface, trackFirstMatchShown } from '../../utils/analyticsEvents.js';
import { trackQuizMilestone } from '../../utils/funnelEvents.js';
import { shelfQualitySummary, trackShelfQuality } from '../../utils/recommendationAnalytics.js';
import { groupRevealRows } from '../../matching/shelfGroups.js';
import { loadProductCatalog } from '../../utils/productCatalog.js';
import { diversifyTop, productKind } from '../../matching/diversify.js';
import { buildProductProfile } from '../../matching/productProfile.js';
import { mechKey } from '../../matching/ecosystem.js';
const kindOfProduct = (p) => { try { return mechKey(buildProductProfile(p)); } catch { return ''; } };

/**
 * The first personalized reveal (UX spec section 5), app and website.
 * Nov 3: how many matches she got, one equal row per need she picked (from the
 * matcher's own shelves), then one clear next step and where her matches live.
 * Nothing here is invented: no needs means we say so plainly.
 */
/**
 * Her first matches, straight from the engine (same seed the ecosystem uses),
 * so the quiz ends on real matches before any account (onboarding audit,
 * retention: value before account). Each with the one match pill and its
 * plain why line; a safety hold shows "Safety hold", never a number.
 */
function firstMatches(answers, limit = 3) {
  if (!answers) return [];
  try {
    const { mergedProducts, seedMeta } = getEcosystemSeedFromQuiz(answers);
    // Bleeding after menopause: no products for that bleeding and never a
    // percent (same gate as Today and the product page).
    const seeded = Object.values(mergedProducts || {}).filter((product) => showableAsPick(product, answers));
    // Fewer than three on her shelves: top up from the same engine's ranked
    // matches (never the unranked rest of the catalog), so the reveal shows
    // her top 3 to 5 (critique, Oct 27).
    let extra = [];
    if (seeded.length < 3) {
      try {
        const have = new Set(seeded.map((p) => p.id));
        extra = (getRecommendationMatchesAndRest(answers).matches || []).filter((p) => p && !have.has(p.id) && showableAsPick(p, answers));
      } catch { extra = []; }
    }
    return [...seeded, ...extra].slice(0, limit).map((product) => {
      const details = getProductMatchDetailsForProduct(product, answers);
      const area = seedMeta?.[product.id]?.frustration || '';
      return { product, details, area, hold: isSafetyHold(details) || isBleedingEvaluation(details), why: whyLine(product, details) };
    });
  } catch {
    return [];
  }
}

/**
 * Nov 3 (founder: "how many matches u got, each category taken into account"):
 * one row per need she picked, straight from the matcher's shelves, in the
 * order she picked them, all the same size. A need with nothing shown says why
 * in plain words: held until the safety questions, or nothing strong enough yet.
 */
// Nov 5: the CDC birth control note and the pregnancy constipation first steps join the list, most important first.
const CARE_LINE_CODES = ['urgent_yes', 'pregnancy_bleeding', 'estrogen_bc_condition', 'ttc_spironolactone', 'uti_right_now', 'uti_first_time', 'vaginitis_testing', 'spotting_check', 'severe_pain', 'very_heavy_flow', 'pmdd_care', 'pregnancy_nausea', 'pregnancy_constipation', 'recurrent_uti_care', 'pms_care', 'pcos_care', 'adenomyosis_care', 'peri_brain_fog', 'symptom_check'];
function perNeed(answers, matchOpts = undefined) {
  if (!answers) return { rows: [], total: 0, careNote: '' };
  try {
    const { shelves: rawShelves = [], careFlags = null, everydayBasics = false } = getEcosystemSeedFromQuiz(answers, null, matchOpts);
    // Nov 6: needs one set of products serves share a shelf (src/matching/shelfGroups.js).
    const shelves = groupShelves(rawShelves);
    const rows = shelves.map((sh) => {
      const seeded = (sh.productIds || []).map((id) => getProductById(id)).filter((p) => p && showableAsPick(p, answers));
      // Nov 10 audit: only the picks that are saved to her ecosystem, so the count here matches
      // Wrapped and My ecosystem (it said 5 here, then 2 after sign-up).
      const all = seeded.slice(0, 5);
      // Nov 5 (founder): services (telehealth, apps, memberships) sit apart from products.
      const products = all.filter((p) => p.type !== 'digital');
      const services = all.filter((p) => p.type === 'digital');
      const needsAnswers = (sh.missingSafetyText || []).length > 0;
      const held = !all.length && (needsAnswers || sh.restrictedCount > 0);
      // Nov 4 (50-profile run): BV with a latex allergy held everything and told her to answer
      // questions she had already answered. Say what is actually missing.
      const info = (sh.missingProductInfoText || [])[0] || '';
      const heldWhy = !held ? '' : needsAnswers ? 'Answer the safety questions below to see these.'
        : info ? `Held back for now: we don’t have ${info.replace(/ for this product$/, '')} for these yet, and you told us something that makes it matter.`
          : 'Held back for now: we can’t confirm these are safe for what you told us.';
      // Nov 5: an empty shelf that is empty on purpose (pregnancy, bleeding after menopause) says why.
      const why = all.length ? '' : sh.emptyReason === 'care_first' ? (sh.qualityNote || 'Best checked by a clinician, not a product.') : sh.emptyReason === 'clinician_first_for_stage' ? sh.qualityNote || '' : '';
      return { id: sh.needId, groupId: sh.groupId || null, needIds: sh.needIds || [sh.needId], members: sh.members || null, label: sh.label, products, services, held, needsAnswers, heldWhy, why, careFirst: !all.length && sh.emptyReason === 'care_first' };
    });
    // Nov 4: one "check with a clinician" line when a need she picked calls for it (spotting, UTI now, severe pain).
    const notes = careFlags?.notes || [];
    // Nov 5 (founder: the warning took too much space): the short line when there is one.
    const first = CARE_LINE_CODES.map((c) => notes.find((n) => n.code === c)).find(Boolean);
    const careNote = first?.short || first?.text || '';
    const careNoteFor = first?.code === 'pregnancy_constipation' ? 'digestive.constipation' : null;
    const grouped = groupRevealRows(rows);
    const total = new Set(grouped.flatMap((row) => [...row.products, ...row.services].map((p) => p.id))).size;
    // Needs she picked that have nothing yet, with the reason (shown only when there are no matches).
    const emptyNeeds = rows.filter((r) => !r.products.length && !r.services.length).map((r) => ({ id: r.id, label: r.label, why: r.why || r.heldWhy || '', needsAnswers: r.needsAnswers }));
    // Nov 19 (analytics P0): counts only, so match quality (empty or held shelves) shows on the Matches dashboard.
    const quality = shelfQualitySummary(shelves, rows);
    return { rows: grouped, total, careNote, careNoteFor, everydayBasics, emptyNeeds, quality };
  } catch {
    return { rows: [], total: 0, careNote: '' };
  }
}

/* The product on its white plate; if the photo is missing or fails, the brand's
   name sits on the plate instead (never an empty white square). */
function MatchPlate({ src, product }) {
  const [failed, setFailed] = useState(false);
  const word = String(product.brand || product.name || '').replace(/^the\s+/i, '').split(/\s+/)[0];
  // The shared white scalloped plate (signature 1), same as every product elsewhere.
  return <span className="ay-ob-match__plate is-plate" aria-hidden="true"><Plate src={src && !failed ? src : ''} alt="" fallback={word} imgProps={{ loading: 'lazy', onError: () => setFailed(true) }} /></span>;
}

function Arrow() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>; }

export default function ReadyReveal({ prefsDone = false, answers = null, variant = 'app', signedIn = false, onSeeToday, onWatchWrapped, onCreateAccount, onBack, onMorePersonal, onSafety = null, onConnect = null, connected = false, matchOpts = undefined, onLearn = null, onExplore = null }) {
  const ready = useCatalogReady();
  // Nov 17: in the app, tapping one of her top matches opens it in the product sheet over this page.
  const sheet = useContext(ProductSheetContext);
  const [liveReady, setLiveReady] = useState(() => typeof window === 'undefined');
  // Dec 15 (TestFlight screenshot: results opened scrolled, top under the clock): always start at the top.
  useEffect(() => {
    try { window.scrollTo(0, 0); } catch { /* noop */ }
    let el = typeof document !== 'undefined' ? document.querySelector('.ay-ob-ready') : null;
    while (el) { if (el.scrollTop) el.scrollTop = 0; el = el.parentElement; }
  }, []);
  useEffect(() => { let active = true; loadProductCatalog().finally(() => { if (active) setLiveReady(true); }); return () => { active = false; }; }, []);
  const matches = useMemo(() => (ready && liveReady ? firstMatches(answers, 5) : []), [answers, ready, liveReady]);
  // Nov 17: the top-3 preview ranks ALL her picks (it ranked only the first five, so her real #1 at 92% could be
  // missing while Wrapped showed it).
  const previewPool = useMemo(() => (ready && liveReady ? firstMatches(answers, 60) : []), [answers, ready, liveReady]);
  // Her connected health data counts too (founder, Nov 9: results from the quiz AND wearables).
  const { rows: needRows, total: needTotal, careNote, everydayBasics = false, emptyNeeds = [], quality: shelfQuality = null } = useMemo(() => (ready && liveReady ? perNeed(answers, matchOpts) : { rows: [], total: 0, careNote: '' }), [answers, ready, liveReady, matchOpts]);
  // Founder, Nov 10 ("this should never be a thing"): no screen that says there is nothing for her.
  // When no need produced a shelf, her top matches from the same engine show as "Picks for you".
  const basics = [];
  const rows = needRows.length ? needRows : matches.length ? [{
    id: 'for-you', label: 'Picks for you', needIds: [], products: matches.filter((p) => p.type !== 'digital'), services: matches.filter((p) => p.type === 'digital'),
  }] : basics;
  const total = needRows.length ? needTotal : matches.length ? matches.length : 0;
  // Nov 4 (founder: "the extra questions didn't change my match"): say what changed. The
  // matches before the extra questions are kept for this tab only (ids, no answers).
  const changed = useMemo(() => {
    const ids = rows.flatMap((r) => [...r.products, ...r.services].map((p) => p.id));
    try {
      if (!prefsDone) { if (ids.length) sessionStorage.setItem('ayna:reveal-ids', JSON.stringify(ids)); return null; }
      const before = JSON.parse(sessionStorage.getItem('ayna:reveal-ids') || 'null');
      if (!Array.isArray(before)) return null;
      return ids.filter((id) => !before.includes(id)).length;
    } catch { return null; }
  }, [rows, prefsDone]);
  const bleeding = useMemo(() => (ready ? bleedingCareNote(answers) : null), [answers, ready]);
  // Analytics: the first match is on screen (quiz start to first match).
  useEffect(() => { if (matches.length) trackFirstMatchShown({ surface: eventSurface(), matches_count: matches.length }); }, [matches.length]);
  useEffect(() => { if (shelfQuality) trackShelfQuality(shelfQuality, { surface: eventSurface(), where: 'reveal' }); }, [shelfQuality]);
  // Focus group, Nov 9: "nothing to fix, but I want to learn about birth control".
  const learn = Array.isArray(answers?.fullHealthIntake?.learnInterests) ? answers.fullHealthIntake.learnInterests : [];
  // Ameera, Nov 15 ("there's no option for the optional questions, just link your wearables"): the row stays,
  // as "Review your answers" once she has been through them.
  const remaining = useMemo(() => {
    if (!answers?.fullHealthIntake) return 0;
    const i = reconstructIntakeFromSnapshot(answers.fullHealthIntake);
    // Focus group, Nov 23 (Ruth): after going through them and skipping some, it still said "answer 4 more".
    // A question she skipped is done here; the row then says "Review your answers" so she can still go back.
    const skipped = new Set(i.skippedSteps || []);
    return getOnboardingSteps(i, { part: 'more' }).filter((st) => !isStepAnswered(st.id, i) && !skipped.has(st.id)).length;
  }, [answers]);
  // Nov 3: the safety questions now come right after the reveal. Until they're
  // answered, anything she takes stays off her list, so ask for them first.
  const safetyLeft = useMemo(() => {
    if (!answers?.fullHealthIntake) return 0;
    const i = reconstructIntakeFromSnapshot(answers.fullHealthIntake);
    return ['conditions', 'allergies', 'medications'].filter((id) => !isStepAnswered(id, i)).length;
  }, [answers]);
  // Nov 5 (founder): first a big "make my matches more personal" moment (more questions, connect
  // records and a wearable, with the time each takes), a small "skip" to the matches.
  // The optional questions are always offered; with all of them answered it reads "Review your answers".
  const canMore = Boolean(onMorePersonal);
  const [stage, setStage] = useState(() => (!prefsDone && (canMore || onConnect) ? 'personal' : 'matches'));
  const Tag = variant === 'web' ? 'section' : 'main';
  const pctFor = (p) => { const d = getProductMatchDetailsForProduct(p, answers); return isSafetyHold(d) || isBleedingEvaluation(d) ? null : shownMatchPercent(d?.percent ?? d?.score); };

  if (stage === 'personal' && ready && total > 0) {
    // Signed in: her ayna Wrapped (results), then Home. Signed out: Wrapped, ending with "Save to a free account".
    const seeGo = onWatchWrapped || (signedIn ? onSeeToday : onCreateAccount) || (() => setStage('matches'));
    // Dec 10 (iOS Update #1, Ruth: "Skip and view my 6 matches" read like skipping the matches): one plain main
    // button, first, on the app and the website (PR #189 did the website). The extra steps sit under it, optional.
    const isWeb = variant === 'web';
    // Safety questions are part of the extra questions; count the rest separately so each row says its real number.
    const otherLeft = Math.max(0, remaining - safetyLeft);
    // App only: on the website the results button is the main way on (earlier founder decision, see test).
    const stepsLeft = !isWeb && ((canMore && (safetyLeft > 0 || otherLeft > 0)) || Boolean(onConnect && !connected));
    const onViewMatches = () => {
      if (isWeb) trackQuizMilestone('quiz_results_clicked', 'web');
      seeGo();
    };
    const seeBtn = (
      <div className="ay-pz__go">
        {/* Dec 14 (founder, on TestFlight: "you have to scroll down to see the 'See my 3 matches', that's really
            confusing"): her matches are already on screen, so the button says what it does next. It stays
            pinned to the bottom of the app screen so it's always visible without scrolling. */}
        {/* Dec 15 (founder: "it's not Continue, it's no thank you"): while steps are left this button skips them,
            so it says so. Research: honest skip labels beat vague ones like "Maybe later"; say what happens and
            that it can be done later. It is the quieter outlined button; the highlighted step stays the main one. */}
        {stepsLeft
          ? <button type="button" className="ay-pz__see is-skip" onClick={onViewMatches}>Skip for now <Arrow /></button>
          : <button type="button" className="ay-pz__see" onClick={onViewMatches}>See my matches <Arrow /></button>}
      </div>
    );
    return (
      <Tag className={`ay-ob-ready ay-pz uq-reveal is-${variant}`} aria-labelledby="ay-pz-found">
        {onBack && <button type="button" className="ay-ob-back" onClick={onBack} aria-label="Back to quiz"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg></button>}
        {/* Inspo: the big stat number (heart-rate and wellness dashboards), not a highlighter. */}
        <h1 id="ay-pz-found" className="ay-pz__found"><span className="ay-pz__num">{total}</span><span className="ay-pz__lbl">{total === 1 ? 'match' : 'matches'}<br />ready</span></h1>
        {/* Nov 12 (research: show the personal result before the account ask; Funnelfox web2app
            patterns, "result before the gate"): her top three, real photos and match, right here. */}
        {(() => {
          // Dec 14 (team: the top 3 were three heat products): different kinds first when the fit is close.
          const ranked = previewPool.filter((m) => !m.hold).map((m) => ({ ...m, pc: pctFor(m.product) })).sort((a, b) => (b.pc ?? -1) - (a.pc ?? -1));
          const top = diversifyTop(ranked.map((m) => ({ ...m, score: m.pc ?? 0 })), (m) => productKind(m.product, kindOfProduct(m.product)), 3).slice(0, 3);
          if (!top.length) return null;
          // Focus group, Nov 16 (Alyssa: "why do they suggest this? what is this page?"): say what these are and
          // why each one, in a line, before anything else is asked of her.
          return (<>
            {/* Nov 17 focus group (Elizabeth: "it said 10 matches but only three photos popped up"): say these are
                a preview of the total, and that the % is right here on each one. */}
            {/* Dec 14: when all her matches are shown, the big "3 matches ready" above already says it. */}
            {top.length < total && <h2 className="ay-pz__toph">{`Your top ${top.length} of ${total}`}</h2>}
            <ul className="ay-pz__top" aria-label="Your top matches">
              {top.map((m, k) => {
                const { pc } = m;
                return (
                  <li key={m.product.id} style={{ '--i': k }}>
                    {(() => {
                      const inner = <>
                        <MatchPlate src={productImageOverride(m.product) || safeProductImageSrc(m.product.image)} product={m.product} />
                        <span className="ay-pz__topname">{m.product.name}</span>
                        {pc != null && <span className="ay-pz__toppct">{pc}% match</span>}
                      </>;
                      return sheet?.open
                        ? <button type="button" className="ay-pz__topbtn" onClick={() => sheet.open(m.product)} aria-label={`${m.product.name}${pc != null ? `, ${pc}% match` : ''}. See details`}>{inner}</button>
                        : inner;
                    })()}
                  </li>
                );
              })}
            </ul>
          </>);
        })()}
        {/* Nov 17 focus group (Jackie, Elizabeth: unsure which to pick, "see your results" or more quizzes): one
            clear main step right under her matches. The extra steps below are optional. */}
        {/* Nov 17 (founder: "really crowded, you should see everything without scrolling, we don't need all the
            subtext"): one line per thing, no notes. */}
        {isWeb ? <>
        {seeBtn}
        <h2 id="ay-pz-h" className="ay-pz__h">Optional: make your matches more personal</h2>
        {safetyLeft > 0 && canMore && <p className="ay-pz__gonote">Some products need additional safety checks before we can recommend them.</p>}
        <ul className="ay-pz__list">
          {/* Focus group, Nov 16 (Alyssa, Puloma agreed): linking her health data is the one step that matters most
              here, so it comes first. */}
          {onConnect && (
            <li style={{ '--i': 0 }}>
              <button type="button" onClick={onConnect} className={connected ? 'is-done' : undefined}>
                <span className="ay-pz__blob is-ink" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="7" y="6" width="10" height="12" rx="3.5" /><path d="M9 6l.6-3h4.8l.6 3M9 18l.6 3h4.8l.6-3M10 12h1l1-2 1.2 4 .8-2h1" /></svg></span>
                <span className="ay-pz__txt"><b>{connected ? 'Wearables linked' : 'Link your wearables'}</b></span>{!connected && <em className="ay-pz__min">1 min</em>}
                {connected ? <span className="ay-pz__tick" aria-label="Linked"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" /></svg></span> : <Arrow />}
              </button>
            </li>
          )}
          {canMore && safetyLeft > 0 && (
            <li style={{ '--i': 1 }}>
              <button type="button" onClick={onSafety || onMorePersonal}>
                <span className="ay-pz__blob is-pink" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6Z" /><path d="M9 12l2 2 4-4" /></svg></span>
                <span className="ay-pz__txt"><b>{`Answer ${safetyLeft} safety ${safetyLeft === 1 ? 'question' : 'questions'}`}</b></span><em className="ay-pz__min is-rec">Recommended</em>
                <Arrow />
              </button>
            </li>
          )}
          {canMore && (safetyLeft === 0 || otherLeft > 0) && (
            <li style={{ '--i': 2 }}>
              <button type="button" onClick={onMorePersonal}>
                <span className="ay-pz__blob is-pink" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 9.5a4 4 0 1 1 5.5 3.7c-.9.4-1.5 1.2-1.5 2.2V16" /><circle cx="12" cy="19.5" r=".6" /></svg></span>
                <span className="ay-pz__txt"><b>{otherLeft > 0 ? `Answer ${otherLeft} more ${otherLeft === 1 ? 'question' : 'questions'}` : 'Review your answers'}</b></span>{otherLeft > 0 && <em className="ay-pz__min">{`${Math.max(1, Math.ceil(otherLeft / 4))} min`}</em>}
                <Arrow />
              </button>
            </li>
          )}
        </ul>
        </> : <>
        {/* Dec 10 (founder: "these need to be more obvious so people know it's there and don't skip through it").
            Setup-checklist research (Chameleon, Appcues, Atticus Li; screensdesign on post-quiz personalization):
            a short list with the finished quiz already ticked (endowed progress), "1 of 4 done", each step saying
            what it gets her and how long it takes, the next step highlighted as the main action, and "See my
            matches" still visible below as the quieter way on. */}
        {(() => {
          const tick = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" /></svg>;
          const items = [{ id: 'quiz', done: true, title: 'Take the quiz', sub: `${total} ${total === 1 ? 'match' : 'matches'} found` }];
          if (canMore) items.push(safetyLeft > 0
            ? { id: 'safety', title: `Answer ${safetyLeft} safety ${safetyLeft === 1 ? 'question' : 'questions'}`, sub: 'So nothing clashes with your health', time: '1 min', rec: true, go: onSafety || onMorePersonal }
            : { id: 'safety', done: true, title: 'Safety questions', sub: 'Answered' });
          if (onConnect) items.push(connected
            ? { id: 'connect', done: true, title: 'Health data linked', sub: 'Your matches follow your sleep and cycle', go: onConnect }
            : { id: 'connect', title: 'Link your health data', sub: 'Picks that follow your sleep and cycle', time: '1 min', go: onConnect });
          if (canMore) items.push(otherLeft > 0
            ? { id: 'more', title: `Answer ${otherLeft} more ${otherLeft === 1 ? 'question' : 'questions'}`, sub: 'Budget, brands and formats', time: `${Math.max(1, Math.ceil(otherLeft / 4))} min`, go: onMorePersonal }
            : { id: 'more', done: true, title: 'Extra questions', sub: 'Review your answers', go: onMorePersonal });
          const doneCount = items.filter((it) => it.done).length;
          const next = items.find((it) => !it.done);
          return (
            <section className="ay-pz__setup" aria-labelledby="ay-pz-h">
              <div className="ay-pz__setuphead">
                <h2 id="ay-pz-h" className="ay-pz__h">Make your matches fit you better</h2>
                <span className="ay-pz__count">{`${doneCount} of ${items.length} done`}</span>
              </div>
              <div className="ay-pz__meter" aria-hidden="true"><span style={{ width: `${Math.round((doneCount / items.length) * 100)}%` }} /></div>
              <ol className="ay-pz__steps">
                {items.map((it, k) => {
                  const inner = <>
                    <span className="ay-pz__check" aria-hidden="true">{it.done ? tick : k + 1}</span>
                    <span className="ay-pz__txt">
                      {it.rec && !it.done && <em className="ay-pz__rec">Recommended</em>}
                      <b>{it.title}</b>
                      <small>{it.time && !it.done ? `${it.sub} · ${it.time}` : it.sub}</small>
                    </span>
                    {it.go && <Arrow />}
                  </>;
                  const cls = `ay-pz__step${it.done ? ' is-done' : ''}${it === next ? ' is-next' : ''}`;
                  return <li key={it.id} style={{ '--i': k }}>{it.go
                    ? <button type="button" className={cls} onClick={it.go} aria-label={`${it.title}${it.done ? ', done' : ''}${it.time ? `, ${it.time}` : ''}`}>{inner}</button>
                    : <div className={cls}>{inner}<span className="sr-only">Done</span></div>}</li>;
                })}
              </ol>
            </section>
          );
        })()}
        {seeBtn}
        </>}
        {/* Nov 17 (founder: "have people click link your wearables and answer the safety questions, but it's still
            intuitive that you don't have to and can skip"): the two steps sit right under her matches, and the main
            button, last on the screen, skips them. */}
      </Tag>
    );
  }

  return (
    <Tag className={`ay-ob-ready uq-reveal is-${variant}`} aria-labelledby="ay-ob-ready-h">
      {onBack && (
        <button type="button" className="ay-ob-back" onClick={stage === 'matches' && (canMore || onConnect) && !prefsDone ? () => setStage('personal') : onBack} aria-label="Back">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
        </button>
      )}
      <h1 id="ay-ob-ready-h" className="ay-ob-ready__title">{total > 0 ? <>We found <span className="ay-ob-count">{total}</span> {total === 1 ? 'match' : 'matches'}</> : 'Your profile is ready.'}</h1>
      {prefsDone && <p className="ay-ob-ready__updated" role="status">{changed > 0 ? `${changed} new ${changed === 1 ? 'match' : 'matches'} from your answers.` : 'Updated with your answers.'}</p>}
      {!bleeding && careNote && <p className="ay-ob-ready__careline" role="note"><span className="ay-flag" aria-hidden="true">!</span>{careNote}</p>}
      {bleeding && <BleedingEvaluationNote className="ay-ob-ready__care" title={bleeding.title} note={{ ...bleeding, text: 'It should be checked promptly by an ob-gyn or your clinician.' }} />}
      {rows.length > 0 ? (
        <section className="ay-ob-needs" aria-labelledby="ay-ob-needs-h">
          <h2 id="ay-ob-needs-h" className="ay-ob-needs__h">{everydayBasics ? 'Your personalized Shop is ready' : needRows.length ? 'What you asked for help with' : 'Your top picks'}</h2>
          <p>{everydayBasics ? 'Everyday picks for your stage, ranked by your answers and what you like. Add the ones you use and ayna suggests similar ones in your Daily Rundown.' : needRows.length ? 'OTC options for symptom management and support.' : matches.length ? 'Ranked by how well each fits your answers. Pick what you want help with to get more.' : 'Everyday picks for your stage, ranked by your answers. Add the ones you use to your ecosystem and ayna suggests similar ones in your Daily Rundown.'}</p>
          <ul className="ay-reveal-shelves">
            {rows.map((r, i) => {
              const picks = [...r.products, ...r.services];
              return <li key={r.id} className={`ay-reveal-shelf is-tone-${i % 3}`}>
                <div className="ay-reveal-shelf__head"><h3>{r.label}</h3>{r.memberLabels?.length > 1 && <small className="ay-reveal-shelf__sub">{r.memberLabels.join(', ')}</small>}<span>{picks.length ? `${picks.length} ${picks.length === 1 ? 'option' : 'options'}` : r.held ? 'Held for safety' : 'Care first'}</span></div>
                {picks.length ? <ol className="ay-ob-picks">{picks.map((p) => {
                  const pct = pctFor(p);
                  const price = shownPriceText(formatPrice(p).main);
                  return <li key={p.id} data-kind={p.type === 'digital' ? 'service' : 'product'}>
                    <MatchPlate product={p} src={safeProductImageSrc(p.image || p.imageUrl || p.images?.[0], p.type === 'digital')} />
                    <span className="ay-ob-picks__text"><b>{p.name}</b><small>{[p.type === 'digital' ? 'Service' : null, p.brand, price].filter(Boolean).join(' · ')}</small></span>
                    {pct != null && <em className="ay-ob-picks__pct">{pct}%</em>}
                  </li>;
                })}</ol> : <small className="ay-deck__empty">{r.careFirst && bleeding ? <>Bleeding after menopause should be checked promptly by an ob-gyn or your clinician. We don’t suggest products for it. {bleeding.source?.url && <a href={bleeding.source.url} target="_blank" rel="noopener noreferrer">{bleeding.source.label || 'Source'}</a>}</> : r.held ? r.heldWhy : r.why || <>Nothing is backed well enough to recommend yet.{variant === 'web' && <> <a className="ay-deck__link" href={`/explore?q=${encodeURIComponent(String(r.label || '').toLowerCase())}`} target="_blank" rel="noopener noreferrer">Browse it in Shop</a> or <a className="ay-deck__link" href={apiUrl('/explore/services')} target="_blank" rel="noopener noreferrer">see services</a>.</>}</>}</small>}
              </li>;
            })}
          </ul>
          {/* Her "what you want to learn about" topics stay on this page too (focus group, Nov 9). */}
          {(everydayBasics || !needRows.length) && learn.length > 0 && (
            <section className="ay-ob-learn" aria-labelledby="ay-ob-learn-h2">
              <h2 id="ay-ob-learn-h2">What you want to learn about</h2>
              <ul>{learn.map((t) => <li key={t}>{onLearn
                ? <button type="button" onClick={() => onLearn(t)}>{t}<Arrow /></button>
                : <a href={`/library?q=${encodeURIComponent(t.toLowerCase())}`}>{t}<Arrow /></a>}</li>)}</ul>
            </section>
          )}
        </section>
      ) : !ready || !liveReady ? (
        <p className="ay-ob-ready__lead" role="status">Getting your matches ready…</p>
      ) : (
        <>{learn.length > 0 && (
          <section className="ay-ob-learn" aria-labelledby="ay-ob-learn-h">
            <h2 id="ay-ob-learn-h">What you want to learn about</h2>
            <p>Saved to your profile. Tap one to start.</p>
            <ul>{learn.map((t) => <li key={t}>{onLearn
              ? <button type="button" onClick={() => onLearn(t)}>{t}<Arrow /></button>
              : <a href={`/library?q=${encodeURIComponent(t.toLowerCase())}`}>{t}<Arrow /></a>}</li>)}</ul>
          </section>
        )}
        {/* Founder, Nov 10: never a dead end. Explore Shop and add what she uses or likes; ayna learns
            from her ecosystem and suggests similar products in the Daily Rundown. */}
        {/* Nov 12 (team run-through, "what is this?"): with no matches, say why for each need she
            picked, instead of a bare "Your profile is ready". */}
        {emptyNeeds.length > 0 && (
          <ul className="ay-ob-ready__whynone" aria-label="Why there are no matches yet">
            {emptyNeeds.map((r) => <li key={r.id}><b>{r.label}</b><span>{r.why || r.heldWhy || 'Nothing meets ayna’s evidence and safety bar for this yet. We add products as they pass.'}</span></li>)}
          </ul>
        )}
        <p className="ay-ob-ready__lead">Explore Shop and add the products you use or like to your ecosystem. ayna learns from them and suggests similar ones in your Daily Rundown.</p>
</>
      )}
      <div className="ay-ob-ready__actions ay-ob-next">
        {total === 0 && emptyNeeds.some((n) => n.needsAnswers) && (onSafety || onMorePersonal) && ready && liveReady
          // Audit (Nov 12): picks held only for missing safety answers had no way to answer them here.
          ? <><button type="button" className="ay-ob-next__main" onClick={onSafety || onMorePersonal}>Answer the safety questions<Arrow /></button>
            {onExplore && <button type="button" className="ay-ob-next__link" onClick={onExplore}>Or explore Shop</button>}</>
          : total === 0 && (rows.length === 0 || basics.length > 0) && onExplore && ready && liveReady
          ? <><button type="button" className="ay-ob-next__main" onClick={onExplore}>Explore Shop<Arrow /></button>
            {onBack && <button type="button" className="ay-ob-next__link" onClick={onBack}>Or pick what you want help with</button>}</>
          : onWatchWrapped && total > 0
          ? <button type="button" className="ay-ob-next__main" onClick={onWatchWrapped}>See my results<Arrow /></button>
          : !signedIn && onCreateAccount
            ? <button type="button" className="ay-ob-next__main" onClick={onCreateAccount}>{total === 0 ? 'Save my profile' : total === 1 ? 'Save my match' : `Save my ${total} matches`}<Arrow /></button>
            : <button type="button" className="ay-ob-next__main" onClick={onSeeToday}>{total > 1 ? `See all ${total} matches` : total === 1 ? 'See your match' : (variant === 'web' ? 'See my ecosystem' : 'Go to Home')}<Arrow /></button>}
        {!(total === 0 && (rows.length === 0 || basics.length > 0) && onExplore && ready && liveReady) && <small className="ay-ob-next__note">{onWatchWrapped && total > 0 ? (signedIn ? 'Your ayna Wrapped, then your matches.' : 'Your ayna Wrapped, then save them with a free account.') : !signedIn && onCreateAccount ? 'Free account, no card.' : 'They’re saved in Home.'}</small>}
        {/* Team run-through, Nov 11: "nothing right now" still feels personal: one tap to her personalized Shop. */}
        {everydayBasics && onExplore && <button type="button" className="ay-ob-next__link" onClick={onExplore}>See my personalized Shop</button>}
        {onWatchWrapped && total > 0 && (signedIn
          ? <button type="button" className="ay-ob-next__link" onClick={onSeeToday}>Go straight to my matches</button>
          : onCreateAccount && <button type="button" className="ay-ob-next__link" onClick={onCreateAccount}>Save my matches now</button>)}
      </div>
    </Tag>
  );
}
