import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import NotUsefulMenu from './NotUsefulMenu.jsx';
import ProductCard from '../ProductCard.jsx';
import AppProductCard from '../../mobile/components/ProductCard.jsx';
import ProductImage from '../../mobile/components/ProductImage.jsx';
import { READ_PHOTOS } from '../../data/readCovers.js';
import { ProductSheetContext } from '../../mobile/productSheetContext.js';
import { holdLine } from '../../utils/matchState.js';
import { DATA_KINDS } from './DataCharts.jsx';
import { shareAynaLink } from '../../mobile/utils/shareLink.js';
import { StoryTop } from '../story/StoryShell.jsx';
import { storyTheme, useStoryGestures } from '../story/storyKit.js';
import '../story/story.css';
import './rundown-story.css';
import './rundown-reward.css';
import './rundown-calm.css';
import './rundown-v3.css';
import './rundown-v3b.css';
import './rundown-v3c.css';
import './rundown-v3d.css';
import './rundown-v3e.css';
import './rundown-v3f.css';
import './rundown-v3g.css';
import './rundown-v3h.css';
import './rundown-v3i.css';
import './rundown-v3j.css';
import './rundown-v3k.css';
import './rundown-v3l.css';
import { loadRundownFonts } from './fonts/index.js';
import { OpeningArt, PhaseArt, SleepArt, SignalArt, FactArt, ClosingArt, RoutineBlocks, PickHead, CheckinHead, RewardArt, CareHero, PostArt, PostBox, PhaseFoot, FeelArt, InfoArt, SleepLog } from './RundownArt.jsx';
import { saveSleepEntry, readSleepEntries } from '../../health/sleepReport.js';
import { greeting, patternFor, surfaceAt } from './rundownWords.js';
import { PHASE_CARD, PHASE_HAPPENING } from '../../health/phase.js';
import { LOG_FIELDS } from '../../health/dailyLog.js';

/**
 * The rundown as a full-screen story (UX spec 8; story pass Oct 27, research
 * in the hand-off): segmented progress at the top, tap right for next and
 * left for previous, hold to pause, swipe down or the 44px X to close.
 * One idea per card: one big visual (a ring, bars, day dots, the product on
 * its plate, a big number with its unit), the claim set big, at most one
 * action. The working ("How ayna got this") folds away; safety never does.
 * Reduced motion: no auto-advance and no slide; she moves on by tapping.
 * Screen readers: a modal dialog with "Card 2 of 6" announced, every control
 * a real button, Arrow keys and Escape work.
 */
const AUTO_MS = 8000;
const HRSA_FIND_CARE = 'https://findahealthcenter.hrsa.gov/';
const OUTCOME_LABELS = { helpful: 'Helpful', no_change: 'No change', worse: 'Worse', side_effect: 'Side effect', unsure: 'Not sure', stopped: 'Stopped' };
const LEVEL_WORDS = ['', 'Limited evidence', 'Some evidence', 'Strong evidence'];
const STILL = new Set(['checkin', 'care', 'followup', 'ask', 'reward', 'routine', 'post']); // never auto-advance past these
const PAIN_WHERE = LOG_FIELDS.find((f) => f.id === 'pain_where');

const reducedMotion = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };

function Evidence({ level }) {
  if (!level) return null;
  return <span className="ay-rd-meter" role="img" aria-label={LEVEL_WORDS[level]} data-level={level}><i /><i /><i /><b>{LEVEL_WORDS[level]}</b></span>;
}

/** The number a stat card is about, with its real unit from the same sentence ("5 days", "2 patterns"). */
function statNumber(card) {
  if (card.figure?.of) return { n: card.figure.n, unit: `of ${card.figure.of} days` };
  const m = String(card.title || '').match(/(\d+)\s+(?:of\s+\d+\s+)?([a-z]+)/i);
  return m ? { n: m[1], unit: m[2] } : null;
}

/* One big visual per card, only from real data: today's date, the read's
   real photo, her own count, the cards she just saw. Nothing drawn for show. */
function CardArt({ card, count }) {
  if (card.kind === 'opening' && String(card.key || '').startsWith('opening:')) {
    const day = String(card.key || '').split(':').pop() || '';
    const d = /^\d{4}-\d{2}-\d{2}$/.test(day) ? new Date(`${day}T12:00:00`) : null;
    return d ? <p className="ays-big ay-rd-art is-date" aria-hidden="true"><b>{d.getDate()}</b><small>{`${d.toLocaleDateString('en-US', { weekday: 'long' })}, ${d.toLocaleDateString('en-US', { month: 'long' })}`}</small></p> : null;
  }
  if (card.kind === 'closing') {
    // The cards she just went through, as one closed ring.
    return count > 0 ? (
      <figure className="ay-rdd-viz ay-rdd-ringwrap ay-rd-art is-done" aria-hidden="true">
        <span className="ay-rdd-ringbox">
          <svg viewBox="0 0 120 120" className="ay-rdd-ring"><circle className="ay-rdd-track" cx="60" cy="60" r="52" /><circle className="ay-rdd-arc" cx="60" cy="60" r="52" pathLength="100" style={{ strokeDashoffset: 0 }} transform="rotate(-90 60 60)" /></svg>
          {/* Nov 16 (founder: "what do you mean 4 things, there were more pages"): no count; a check and the list below says what she saw. */}
          <span className="ay-rdd-center"><svg viewBox="0 0 24 24" className="ay-rdd-check"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><small>All caught up</small></span>
        </span>
      </figure>
    ) : null;
  }
  // Nov 14: the closing "Ask ayna about today" card had half a screen of empty espresso above it.
  if (card.kind === 'ask') return <div className="ay-rd-art is-ask" aria-hidden="true"><span className="ay-rd-askorb"><svg viewBox="0 0 24 24"><path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" /></svg></span></div>;
  if (card.kind === 'read' && READ_PHOTOS[card.readId]) return <div className="ay-rd-art is-photo" aria-hidden="true"><img src={READ_PHOTOS[card.readId]} alt="" /></div>;
  if (card.kind === 'stat') {
    const s = statNumber(card);
    if (!s) return null;
    return (
      <div className="ay-rd-art is-stat" aria-hidden="true">
        <p className="ays-big is-huge"><b>{s.n}</b><small>{s.unit}</small></p>
        {card.figure?.days && <ol className="ay-rd-week">{card.figure.days.map((d) => <li key={d.day} className={d.on ? 'is-on' : ''}><i /><span>{new Date(`${d.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'narrow' })}</span></li>)}</ol>}
      </div>
    );
  }
  if (card.kind === 'together' && card.links?.length) {
    // Her signals as linked dots, drawn in one after another (founder, Nov 9: insightful, animated).
    return (
      <ol className="ay-rd-art ay-rd-links" aria-hidden="true">
        {card.links.map((l, k) => <li key={l.k} style={{ '--k': k }}><i /><b>{l.k}</b><span>{l.v}</span></li>)}
      </ol>
    );
  }
  if (card.kind === 'community' && card.body) return <blockquote className="ay-rd-art is-quote"><p>{card.body}</p></blockquote>;
  // Update #2: her real badges toward the free product (same steps as the Profile card), and how far along she is.
  if (card.kind === 'reward' && card.reward?.steps?.length) {
    const r = card.reward;
    const pct = r.state === 'ready' ? 100 : r.pct;
    return (
      <div className="ay-rd-art is-reward" aria-hidden="true">
        <p className="ays-big is-huge"><b>{r.state === 'ready' ? r.total : r.done}</b><small>{`of ${r.total} badges`}</small></p>
        <span className="ay-rd-reward__bar"><i style={{ width: `${pct}%` }} /></span>
        <ol className="ay-rd-reward__steps">{r.steps.map((st) => <li key={st.key} className={st.done || r.state === 'ready' ? 'is-done' : ''}><i />{st.label}</li>)}</ol>
      </div>
    );
  }
  return null;
}

function Body({ card, h, done }) {
  switch (card.kind) {
    case 'checkin':
      return (
        <div className="ay-rd-choices" role="group" aria-label={card.title} style={{ '--n': card.options.values.length }}>
          {/* Dec 30 (her Mobbin board: Calm Sleep's "How did you sleep last night?"): one soft shape in the middle that
              grows with her answer and says it back, and the answers as stops on one track. Same buttons underneath. */}
          {!card.sleepLog && (() => {
            const at = done ? card.options.values.indexOf(done.value) : -1;
            return (
              <div className={`ay-p-orb${at < 0 ? ' is-idle' : ''}`} aria-hidden="true" style={{ '--lv': at < 0 ? 0.3 : (at + 1) / card.options.values.length }}>
                <i /><i /><i />
                <b>{at < 0 ? 'Tap one' : card.options.labels[at]}</b>
              </div>
            );
          })()}
          {card.sleepLog && <SleepLog initial={h.sleepEntry} onSave={h.saveSleep} />}
          {card.sleepLog && <p className="ay-p-A ay-p-sub">How rested?</p>}
          {/* Jan 1 (Ameera: "it should just have the answer you clicked and you can click change answer"): once she
              answers, the page shows her answer and one small link to change it; the choices come back only then. */}
          {done && !h.editing[card.key] && (
            <p className="ay-p-answered" role="status">
              <span>{card.sleepLog && card.options.values.includes(done.value) ? `${card.options.labels[card.options.values.indexOf(done.value)]} \u00b7 saved to your log` : 'Saved to your log'}</span>
              <button type="button" className="ay-rd-link" onClick={() => h.editAnswer(card, true)}>Change answer</button>
            </p>
          )}
          {(!done || h.editing[card.key]) && card.options.values.map((v, i) => (
            // Nov 16 (founder: "center it, spice it up"): each answer shows how much, as a row of dots.
            <button key={String(v)} type="button" className="ay-rd-chip ays-ci" aria-pressed={done?.value === v} onClick={() => h.checkIn(card, v)} style={{ '--i': i, '--k': i }}>
              <span className="ays-ci__txt">{card.options.labels[i]}</span>
              {done?.value === v && <svg className="ays-ci__ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
            </button>
          ))}
          {/* Dec 27 ayna sync: pain isn't always cramps. Once she says she has pain, ask where (log field pain_where). */}
          {card.field === 'pain' && !SYMPTOM_WHERE[card.symptom] && done?.value > 0 && PAIN_WHERE && (
            <div className="ay-v3-where" role="group" aria-label="Where is it?">
              <p>Where is it?</p>
              {PAIN_WHERE.values.map((v, k) => <button key={v} type="button" className="ay-v3-pill" aria-pressed={done?.where === v} onClick={() => h.painWhere(card, v)}>{PAIN_WHERE.options[k]}</button>)}
            </div>
          )}
          {done && h.editing[card.key] && <p className="ay-rd-note" role="status">Tap the right one.</p>}
        </div>
      );
    case 'routine':
      return <RoutineBlocks routine={card.routine} onToggle={h.toggleRoutine} onChange={h.openRoutine} />;
    case 'routine_empty':
      return h.openRoutine ? <span className="ay-rd-actions is-stack"><button type="button" className="ay-rd-primary" onClick={h.openRoutine}>Set up your day</button></span> : null;
    case 'post':
      // Update #2 (Dec 27 sync): type a post right in the rundown. Post opens the Community composer with the text in it.
      return <PostBox prompts={card.prompts} onPost={h.postNow} onOpen={h.writePost} onSkip={() => h.next()} />;
    case 'reward':
      return h.openReward ? <span className="ay-rd-actions"><button type="button" className="ay-rd-primary" onClick={() => h.openReward(card)}>{card.cta || 'Open'}</button></span> : null;
    case 'followup':
      return (
        <div className="ay-rd-choices" role="group" aria-label="How did it go?">
          {Object.entries(OUTCOME_LABELS).map(([k, label]) => <button key={k} type="button" className="ay-rd-chip" aria-pressed={done?.value === k} onClick={() => h.outcome(card, k)}>{label}</button>)}
          {done && <p className="ay-rd-note" role="status">Thanks. ayna will use this.</p>}
        </div>
      );
    case 'match': {
      const m = h.matchFor(card);
      // The founder's product card (Explore's), big: the photo on its white
      // plate is the card's one visual. The app (product sheet available):
      // tap it for the sheet over this card; Buy, Save, Add are one tap each.
      if (h.sheet) {
        // Dec 28 (founder: "overstimulating and not cute", the Dec 5 mockup): the pick appears in ayna's arched
        // mirror, its name and match under it, one Add button and one small link. Tap the mirror for the sheet.
        return (
          <div className="ay-rd-product has-open is-row is-mirror">
            <div className={`ay-rd-prow${m.product.image || m.product.imageUrl ? '' : ' is-nophoto'}`}>
              <button type="button" className="ay-rd-prow__open ay-rd-mirror" onClick={() => h.openSheet(m.product)} aria-label={`${m.product.name}, ${m.percent}% match. Open the product.`}>
                <span className="ay-rd-prow__img"><ProductImage product={m.product} src={m.product.image || m.product.imageUrl} alt="" style={{ objectFit: 'contain' }} /></span>
              </button>
              <p className="ay-rd-mirror__name">{m.product.name}</p>
              <p className="ay-v4-matchrow"><span className="ay-v4-pill">{m.percent}% match</span>{String(m.product.price || '').match(/\$\d[\d,]*(?:\.\d+)?/) && <span>{String(m.product.price).match(/\$\d[\d,]*(?:\.\d+)?/)[0]}</span>}</p>
              <button type="button" className={`ay-rd-prow__add ay-rd-primary${h.sheet.inRoutine(m.product.id) ? ' is-on' : ''}`} aria-label={h.sheet.inRoutine(m.product.id) ? `${m.product.name} added to your products` : `Add ${m.product.name} to my products`} onClick={() => h.addNext(m.product)}>
                <span>{h.sheet.inRoutine(m.product.id) ? 'Added' : 'Add to my products'}</span>
              </button>
            </div>
            {h.canSwap(card) ? <button type="button" className="ay-rd-link ay-rd-prow__swap" onClick={() => h.swap(card)}>Show another</button> : h.notForMe && <button type="button" className="ay-rd-link ay-rd-prow__swap" onClick={() => h.notForMe(card)}>Not for me</button>}
          </div>
        );
      }
      return (
        <div className="ay-rd-product is-mirror">
          <div className="ay-rd-prow">
            <button type="button" className="ay-rd-mirror" onClick={() => h.whyMatch?.(m.product)} aria-label={`${m.product.name}, ${m.percent}% match. See it.`} disabled={!h.whyMatch}>
              <span className="ay-rd-prow__img"><ProductImage product={m.product} src={m.product.image || m.product.imageUrl} alt="" style={{ objectFit: 'contain' }} /></span>
            </button>
            <p className="ay-rd-mirror__name">{m.product.name}</p>
            <p className="ay-v4-matchrow"><span className="ay-v4-pill">{m.percent}% match</span>{String(m.product.price || '').match(/\$\d[\d,]*(?:\.\d+)?/) && <span>{String(m.product.price).match(/\$\d[\d,]*(?:\.\d+)?/)[0]}</span>}</p>
            {h.whyMatch && <button type="button" className="ay-rd-primary" onClick={() => h.whyMatch(m.product)}>See it and add</button>}
          </div>
          {h.canSwap(card) ? <button type="button" className="ay-rd-link" onClick={() => h.swap(card)}>Show another</button> : h.notForMe && <button type="button" className="ay-rd-link" onClick={() => h.notForMe(card)}>Not for me</button>}
        </div>
      );
    }
    case 'complement': {
      // Goes with what she owns (src/matching/complements.js): the brand's line, the honest note,
      // then add it or not. No % (it's not a match for a need).
      const p = card.product;
      return (
        <div className={`ay-rd-product ay-rd-comp${h.sheet ? ' has-open' : ''}`}>
          {h.sheet
            ? <AppProductCard product={p} quizAnswers={h.sheet.quizAnswers || null} matchOpts={h.sheet.matchOpts} onClick={() => h.openSheet(p)} onOpenWhyMatch={() => h.openSheet(p)} />
            : <ProductCard product={p} onOpen={h.whyMatch || undefined} />}
          <p className="ay-rd-comp__line">{card.line}</p>
          {card.note && <p className="ay-rd-comp__note">{card.note}</p>}
          {card.sources?.length > 0 && <p className="ay-rd-comp__src">Sources: {card.sources.map((x, i) => <span key={x.url}>{i ? ', ' : ''}<a href={x.url} target="_blank" rel="noopener noreferrer">{x.title}<span className="sr-only"> (opens in a new tab)</span></a></span>)}</p>}
          <span className="ay-rd-actions">
            {h.sheet
              ? <button type="button" className="ay-rd-primary" onClick={() => h.addNext(p)}>{h.sheet.inRoutine(p.id) ? 'Added' : 'Add to my products'}</button>
              : h.whyMatch && <button type="button" className="ay-rd-primary" onClick={() => h.whyMatch(p)}>See it and add</button>}
            {h.notForMe && <button type="button" className="ay-rd-link" onClick={() => h.notForMe(card)}>Not for me</button>}
          </span>
        </div>
      );
    }
    case 'saved': {
      // A product held back for safety never shows a %: "Safety hold · Match unavailable",
      // with what ayna still needs, under the card.
      const st = h.sheet?.matchStateFor?.(card.product) || null;
      return (
        <div className={`ay-rd-product${h.sheet ? ' has-open' : ''}`}>
          {h.sheet
            ? <AppProductCard product={card.product} quizAnswers={h.sheet.quizAnswers || null} matchOpts={h.sheet.matchOpts} onClick={() => h.openSheet(card.product)} onOpenWhyMatch={() => h.openSheet(card.product)} />
            : <ProductCard product={card.product} onOpen={h.whyMatch || undefined} />}
          {st?.kind === 'held' && <p className="ay-rd-holdline"><span className="ay-rd-hold">{st.label}</span>{holdLine(st)}</p>}
          <span className="ay-rd-actions">
            {h.compare && <button type="button" className="ay-rd-primary" onClick={() => h.compare(card.product)}>Compare</button>}
            {h.ask && <button type="button" className="ay-rd-link" onClick={() => h.ask(`Is ${card.product.name} a good fit for me?`)}>Ask ayna</button>}
            {h.unsave && <button type="button" className="ay-rd-link" onClick={() => h.unsave(card.product)}>Remove</button>}
            <button type="button" className="ay-rd-link" onClick={() => h.next()}>Keep saved</button>
          </span>
        </div>
      );
    }
    case 'community':
      return h.openPost && card.communityItem?.id ? <span className="ay-rd-actions"><button type="button" className="ay-rd-primary" onClick={() => h.openPost(card.communityItem.id)}>Read the post</button></span> : null;
    case 'read':
      return h.openRead ? <span className="ay-rd-actions"><button type="button" className="ay-rd-primary" onClick={() => h.openRead(card.readId)}>Learn more</button></span> : null;
    case 'care': {
      const it = card.item;
      const tel = it?.level === 'urgent' && /911/.test(it?.title || '');
      return (
        <span className="ay-rd-actions">
          {tel ? <a className="ay-rd-primary" href="tel:911">Call 911</a>
            : h.findCare ? <button type="button" className="ay-rd-primary" onClick={() => h.findCare(it)}>Find care</button>
              : <a className="ay-rd-primary" href={HRSA_FIND_CARE} target="_blank" rel="noopener noreferrer">Find care<span className="sr-only"> (opens in a new tab)</span></a>}
        </span>
      );
    }
    case 'period':
    case 'cycle':
      if (card.kind === 'cycle' && card.phase?.id && PHASE_CARD[card.phase.id]) {
        const left = card.explain?.daysToNext;
        const soon = left > 0 && left <= 14 ? `Period in about ${left} ${left === 1 ? 'day' : 'days'}` : null;
        // The badge draws "Period in about N days"; the list keeps it for screen readers.
        // With "What you might feel" (her own logs + what's common now), that list replaces the generic points.
        // Dec 28 ("less overwhelming"): the teaching line above says it; here just the estimate note and the badge.
        return <PhaseFoot left={soon ? left : null} points={<ul className="ay-v3-points" aria-label="About this estimate">{soon && <li className="sr-only">{soon}</li>}<li className="is-note">An estimate from your logged periods.</li></ul>} />;
      }
      if (card.check) {
        return (
          <div className="ay-rd-choices ay-rdd-ask" role="group" aria-label={card.title}>
            {card.check.options.map((o) => <button key={o.value} type="button" className="ay-rd-chip" onClick={() => h.periodAnswer(card, o.value)}>{o.label}</button>)}
          </div>
        );
      }
      return (<>
        {card.flowAsk && (
          <div className="ay-rd-choices ay-rdd-ask is-flow" role="group" aria-label={card.flowAsk.title}>
            <p className="ay-rd-basis">{card.flowAsk.title}</p>
            {card.flowAsk.options.map((o) => <button key={o.value} type="button" className="ay-rd-chip" onClick={() => h.logFlow(card, o.value)}>{o.label}</button>)}
          </div>
        )}
        {card.note && <p className="ay-rd-note" role="status">{card.note}</p>}
      </>);
    case 'list':
      return <ul className="ay-rd-lines">{card.lines.map((l) => <li key={l}>{l}</li>)}</ul>;
    case 'closing':
      // The questions live on their own last card now (founder, Oct 27 13:51): this one only says goodbye.
      return (<>
        <span className="ay-rd-actions">
          {/* Dec 28 (mockup): one button to finish, the reminder as a small link. No recap chips. */}
          {/* Dec 29: this is the last page again, so it always has Done. Share sends a link only, never her data. */}
          <button type="button" className="ay-rd-primary" onClick={h.close}>Done</button>
          {/* Jan 1: the two small links share one row (they were stacked with a gap, a long tail under Done). */}
          {(h.share || h.remindTomorrow) && (
            <span className="ay-p-endlinks">
              {h.share && <button type="button" className="ay-rd-link" onClick={h.share}>{h.shared || 'Share ayna'}</button>}
              {h.remindTomorrow && <button type="button" className="ay-rd-link" onClick={h.remindTomorrow}>Remind me tomorrow</button>}
            </span>
          )}
        </span>
      </>);
    case 'ask':
      // Ask ayna as the last card: 2 or 3 questions from the cards she just saw.
      // A tap opens Ask with that question; that is the way into Ask from here.
      return (<>
        <div className="ay-rd-asks">
          <ul>
            {card.followUps.map((f) => <li key={f.question}><button type="button" onClick={() => h.askFollowUp(f)}><span>{f.question}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button></li>)}
          </ul>
        </div>
        <span className="ay-rd-actions"><button type="button" className="ay-rd-link" onClick={() => h.next()}>Not now</button></span>
      </>);
    default:
      return null;
  }
}

/** The working behind a card: what it is based on, sources, Not useful. One tap away, never on the glance. */
function More({ card, h, onSeeData, onNotUseful, hide, dataAsk }) {
  const askQ = h.ask ? (dataAsk || card.ask || null) : null;
  const has = askQ || card.facts || card.changed || card.mayAffect || card.canDo || card.more || card.basisLine || card.reason || (card.footnote && card.kind !== 'community') || card.sources?.length || (!['opening', 'closing', 'ask'].includes(card.kind) && !card.protected && onNotUseful);
  if (!has || card.protected) return null;
  return (
    <details className="ay-rdd-more">
      <summary>How ayna got this</summary>
      {card.facts && <dl className="ay-rd-facts">{card.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl>}
      {(card.changed || card.mayAffect || card.canDo) && (
        <dl className="ay-rd-steps">
          {card.changed && <div><dt>What changed</dt><dd>{card.changed}</dd></div>}
          {card.mayAffect && <div><dt>What it may affect</dt><dd>{card.mayAffect}</dd></div>}
          {card.canDo && <div><dt>What you can do</dt><dd>{card.canDo}</dd></div>}
        </dl>
      )}
      {card.more && <p className="ay-rd-basis">{card.more}</p>}
      {card.reason && <p className="ay-rd-basis">{card.reason}</p>}
      {card.basisLine && <p className="ay-rd-basis">{card.basisLine}</p>}
      {card.footnote && card.kind !== 'community' && <p className="ay-rd-basis">{card.footnote}</p>}
      {(card.sources || []).length > 0 && <p className="ay-rd-basis">Source: {card.sources.map((s, k) => <span key={s.url}>{k ? ', ' : ''}<a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></span>)}</p>}
      {askQ && <button type="button" className="ay-rd-link" onClick={() => h.ask(askQ)}>Ask ayna about this</button>}
      {card.seeData && onSeeData && <button type="button" className="ay-rd-link" onClick={() => h.seeData(card.seeData)}>See data</button>}
      {!['opening', 'closing', 'ask'].includes(card.kind) && onNotUseful && <NotUsefulMenu onPick={(reason) => hide(card, reason)} />}
    </details>
  );
}

/**
 * @param {{ cards, title, onClose, onSeen, onCheckIn, onOutcome, onAsk, onWhyMatch, onSave, onCompare, onUnsave, onOpenRead, onExplore, onFindCare, onNotUseful, onRemindTomorrow, onAction }} props
 */
// A check-in about one kind of pain (phaseBody SYMPTOMS) already names where it is.
const SYMPTOM_WHERE = { cramps: 'cramps', back: 'back', head: 'head', pelvic: 'pelvic', breast: 'breast' };

// Cards that draw their own headline (RundownArt posters).
const localToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const POSTER_KINDS = new Set(['opening', 'feel', 'cycle', 'sleep', 'signal', 'closing', 'match', 'checkin', 'reward', 'post', 'routine']);

// The poster fonts start loading as soon as the rundown is part of the page.
loadRundownFonts();

export default function RundownStory({ firstName = '', onPostNow = null, cards, title = 'Your daily rundown', onClose, onSeen, onCheckIn, onOutcome, onAsk, onAskFollowUp, onSeeData, onWhyMatch, onCompare, onUnsave, onOpenRead, onOpenPost, onExplore, onFindCare, onNotUseful, onRemindTomorrow, onAction, onPeriodAnswer, onOpenReward, onToggleRoutine, onWritePost, onOpenRoutine }) {
  // The app's product sheet (null on the website): opens over this story,
  // which stays on the same card, paused, until the sheet closes.
  const sheet = useContext(ProductSheetContext);
  const suspended = Boolean(sheet?.isOpen);
  const [i, setI] = useState(0);
  const [shared, setShared] = useState(null);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState({});
  const [hidden, setHidden] = useState({});
  const [editing, setEditing] = useState({});
  const [msg, setMsg] = useState('');
  // Nov 16: "Show another" on today's pick swaps in the next best match, with Undo. Nothing is marked not for me.
  const [swaps, setSwaps] = useState({});
  const [undo, setUndo] = useState(null);
  const [rm] = useState(reducedMotion);
  const [theme] = useState(storyTheme);
  const rootRef = useRef(null);
  // Dec 28 (Ameera: "some looked squished"): on a computer the card keeps the phone's exact size and the whole thing
  // scales down evenly to fit the window, instead of squeezing the layout.
  useEffect(() => {
    const fit = () => { const el = rootRef.current; if (!el) return; const v = window.innerWidth >= 700 ? Math.min(1, (window.innerHeight - 48) / 852) : 1; el.style.setProperty('--ay-fit', String(Math.max(0.6, v))); };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  const [backTo] = useState(() => (typeof document !== 'undefined' ? document.activeElement : null));
  // Nov 16 (founder): answering a check-in rebuilds the cards (her answer is now logged), which used to drop
  // that card. An answered card stays where it was and shows her answer.
  const [answered, setAnswered] = useState({});
  // Dec 28 (Ameera: "when you log, don't make the page go away"): the check-ins she opened with stay, answered or
  // not, and a check-in that only appears because of her answer doesn't push in mid-story.
  const [firstCheckins] = useState(() => new Set(cards.filter((c) => c.kind === 'checkin').map((c) => c.key)));
  const merged = (() => {
    const out = cards.filter((c) => c.kind !== 'checkin' || firstCheckins.has(c.key) || answered[c.key]);
    const keys = new Set(out.map((c) => c.key));
    Object.values(answered).forEach(({ card: c }) => { if (!keys.has(c.key)) out.push(c); });
    return out;
  })();
  // The order tells one story (Dec 30, Ameera: "the order is good", "the ordering makes sense"):
  //   hello -> anything to act on -> log how you are -> what your body is doing -> your day -> today's pick
  //   -> free product / a fact -> your turn -> (ask) -> see you tomorrow.
  // Dec 28 (Ameera: "all the logging can be first") still holds: every question comes before anything to read.
  const kept = merged.filter((c) => !hidden[c.key]);
  const RANK = { opening: 0, checkin: 1, period: 2, cycle: 2, feel: 2.2, routine: 3, routine_empty: 3, match: 4, reward: 4.5, post: 6, closing: 9 };
  const LOG_FIRST = (c) => (c.category === 'safety' ? 0.5 : RANK[c.kind] ?? (c.category === 'data' ? 2.5 : 5));
  const shown = kept.map((c, k) => [c, k]).sort((a, b) => LOG_FIRST(a[0]) - LOG_FIRST(b[0]) || a[1] - b[1]).map(([c]) => c);
  // The end-of-rundown questions become their own last card (founder, Oct 27 13:51):
  // finishing no longer opens Ask; a tap on a question does.
  const closingCard = shown.find((c) => c.kind === 'closing');
  const askCard = onAskFollowUp && closingCard?.followUps?.length ? { key: `ask:${closingCard.key}`, category: 'frame', kind: 'ask', kicker: '', title: 'Ask ayna about today', followUps: closingCard.followUps.slice(0, 3) } : null;
  // Dec 29 (Ameera: no pages left over after the end): the questions come just before "See you tomorrow", which is last.
  const fresh = askCard ? [...shown.filter((c) => c !== closingCard), askCard, ...(closingCard ? [closingCard] : [])] : shown;
  // Dec 31 huddle (Puloma: pages "disappearing or coming back"; Ameera: "the order was moving"): an answer rebuilds
  // the cards, and pages used to drop out or change places under her. Now a page she has seen stays where it was
  // (with its newest content), and a page that is new because of her answer comes in after the page she is on.
  const [mem, setMem] = useState({ order: null, cache: {}, seen: {} });
  const byKey = new Map(fresh.map((c) => [c.key, c]));
  const order = (() => {
    if (!mem.order) return fresh.map((c) => c.key);
    const out = mem.order.filter((k) => !hidden[k] && (byKey.has(k) || mem.seen[k]));
    const have = new Set(out);
    const freshKeys = fresh.map((c) => c.key);
    const at = Math.min(i, Math.max(0, out.length - 1));
    freshKeys.forEach((k, f) => {
      if (have.has(k)) return;
      const after = freshKeys.slice(f + 1).map((x) => out.indexOf(x)).find((pos) => pos > at);
      out.splice(after === undefined ? Math.min(at + 1, out.length) : after, 0, k);
      have.add(k);
    });
    return out;
  })();
  const list = order.map((k) => byKey.get(k) || mem.cache[k]).filter(Boolean);
  const n = list.length;
  const card = list[Math.min(i, n - 1)];
  // Remember the order, each page's newest content and what she has seen (state set while rendering, guarded).
  if (order.join('|') !== (mem.order || []).join('|') || fresh.some((c) => mem.cache[c.key] !== c && (c.kind !== 'ask' || !mem.cache[c.key])) || (card && !mem.seen[card.key])) {
    setMem({ order, cache: { ...mem.cache, ...Object.fromEntries(byKey) }, seen: card ? { ...mem.seen, [card.key]: true } : mem.seen });
  }
  // The cards can be rebuilt while she is on one (her period answer adjusts
  // the rest): stay on the same card by key, never jump.
  const curKey = useRef(card?.key);
  const sig = list.map((c) => c.key).join('|');
  const prevSig = useRef(sig);
  useEffect(() => {
    if (prevSig.current !== sig) {
      prevSig.current = sig;
      const k = sig.split('|').indexOf(curKey.current);
      if (k >= 0 && k !== i) { setI(k); return; }
    }
    curKey.current = sig.split('|')[Math.min(i, n - 1)];
  }, [sig, i, n]);

  const close = useCallback(() => { onClose?.({ seen: i + 1, count: n }); try { backTo?.focus?.(); } catch { /* gone */ } }, [onClose, i, n, backTo]);
  // Which way she moved, so the next card slides in from the right side (forward) or the left (back).
  const [dir, setDir] = useState(1);
  const go = useCallback((d) => { setDir(d < 0 ? -1 : 1); setI((x) => Math.max(0, Math.min(n - 1, x + d))); }, [n, setDir]);
  const gest = useStoryGestures({ onPrev: () => go(-1), onNext: () => go(1), onClose: close });
  // In the app the product card has one-tap Buy, Save and Add: it waits for her.
  const timed = !rm && card && !STILL.has(card.kind) && !card.check && !card.flowAsk && card.kind !== 'closing' && !(sheet && card.kind === 'match');
  const halted = paused || gest.held || suspended;
  const auto = timed && !halted;
  // Nov 16 (founder: "the bars on top must be accurate, not glitchy"): holding or pausing freezes the bar and the
  // timer together, and letting go finishes the time that was left (it used to restart the timer and fill the bar).
  const spent = useRef({ i: -1, ms: 0, from: 0 });

  useEffect(() => { if (card && card.kind !== 'ask') onSeen?.(card); }, [card, onSeen]);
  useEffect(() => { rootRef.current?.focus(); }, []);
  useEffect(() => {
    const sp = spent.current;
    if (sp.i !== i) { sp.i = i; sp.ms = 0; }
    if (!auto) return undefined;
    sp.from = Date.now();
    const t = setTimeout(() => go(1), Math.max(0, AUTO_MS - sp.ms));
    return () => { clearTimeout(t); sp.ms += Date.now() - sp.from; };
  }, [auto, i, go]);
  useEffect(() => {
    const key = (e) => {
      if (suspended) return; // the product sheet on top has the keys
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, close, suspended]);
  if (!card) return null;

  const hide = (c, reason) => { onNotUseful(c, reason); setHidden((s) => ({ ...s, [c.key]: true })); setMsg('Thanks. You will see less like this.'); };
  // Focus group, Nov 11: the end said "6 things" after 10 pages. The count is now every page she
  // went through between the opening and the end, and the end lists them so she knows what they were.
  const recap = list.map((c, k) => ({ c, k })).filter(({ c }) => !['opening', 'closing', 'ask'].includes(c.kind));
  const content = recap.length;
  const h = {
    list,
    hasAsk: Boolean(askCard),
    sleepEntry: (() => { try { return readSleepEntries()[localToday()] || null; } catch { return null; } })(),
    saveSleep: (bed, wake) => { const r = saveSleepEntry(localToday(), { bed, wake }); if (r.ok) onAction?.(card, 'sleep_logged'); return r; },
    share: async () => { const r = await shareAynaLink({ title: 'ayna', text: 'My daily rundown is on ayna. Get yours:' }); onAction?.(card, `share_${r}`); setShared(r === 'copied' ? 'Link copied' : r === 'shared' ? 'Shared' : null); },
    shared,
    recap,
    goTo: (k) => { setDir(k < i ? -1 : 1); setI(k); },
    next: () => go(1),
    close,
    painWhere: (c, v) => { onCheckIn?.('pain_where', v); setDone((s) => ({ ...s, [c.key]: { ...(s[c.key] || {}), where: v } })); onAction?.(c, 'answer'); },
    toggleRoutine: onToggleRoutine ? (it) => { onToggleRoutine(it); onAction?.(card, 'answer'); } : null,
    openRoutine: onOpenRoutine ? () => { onAction?.(card, 'open'); onOpenRoutine(); } : null,
    postNow: onPostNow ? async (text, opts) => { const r = await onPostNow(text, opts); onAction?.(card, r?.ok ? 'posted' : 'post_failed'); return r; } : null,
    writePost: onWritePost ? (text) => { onAction?.(card, 'open'); onWritePost(typeof text === 'string' ? text : ''); } : null,
    // Dec 28 (Ameera: "why ask about cramps and then where the cramps are"): a question about one kind of pain
    // already says where it is, so that's saved with the answer.
    editing,
    editAnswer: (c, on) => setEditing((s2) => ({ ...s2, [c.key]: on })),
    checkIn: (c, v) => { setEditing((s2) => ({ ...s2, [c.key]: false })); setAnswered((x) => ({ ...x, [c.key]: { card: c } })); onCheckIn?.(c.field, v); if (c.field === 'pain' && v > 0 && SYMPTOM_WHERE[c.symptom]) onCheckIn?.('pain_where', SYMPTOM_WHERE[c.symptom]); setDone((s) => ({ ...s, [c.key]: { value: v } })); onAction?.(c, 'answer'); },
    periodAnswer: (c, v) => { onPeriodAnswer?.(v); onAction?.(c, 'answer'); },
    logFlow: (c, v) => { onCheckIn?.('flow', v); onAction?.(c, 'answer'); },
    outcome: (c, v) => { setAnswered((x) => ({ ...x, [c.key]: { card: c, at: list.indexOf(c) } })); onOutcome?.(c.item, v); setDone((s) => ({ ...s, [c.key]: { value: v } })); onAction?.(c, 'answer'); },
    whyMatch: onWhyMatch ? (p) => { onAction?.(card, 'open'); onWhyMatch(p); } : null,
    compare: onCompare ? (p) => { onAction?.(card, 'open'); onCompare(p); } : null,
    unsave: onUnsave ? (p) => { onUnsave(p); setMsg('Removed from your saved items.'); onAction?.(card, 'not_relevant'); go(1); } : null,
    openRead: onOpenRead ? (id) => { onAction?.(card, 'open'); onOpenRead(id); } : null,
    openPost: onOpenPost ? (id) => { onAction?.(card, 'open'); onOpenPost(id); } : null,
    seeData: (d) => { onAction?.(card, 'open'); onSeeData?.(d); },
    sheet,
    openSheet: sheet ? (p) => { onAction?.(card, 'open'); sheet.open(p); } : null,
    sheetSave: sheet ? (p) => { const was = sheet.isSaved(p.id); sheet.toggleSaved(p); if (!was) onAction?.(card, 'save'); } : null,
    sheetAdd: sheet ? (p) => { sheet.addToRoutine(p); onAction?.(card, 'add'); } : null,
    // Focus group, Nov 16 (Alyssa: "I think I added it, but then it just went to the next page"): show it was
    // added, then move on.
    addNext: sheet ? (p) => {
      if (!sheet.inRoutine(p.id)) { sheet.addToRoutine(p); onAction?.(card, 'add'); }
      // Dec 28 ("don't make the page go away"): it says it was added and stays; she moves on when she wants.
      setMsg('Added to your products.');
    } : null,
    ask: onAsk ? (q) => { onAction?.(card, 'ask'); onAsk(q); } : null,
    explore: onExplore ? () => { onAction?.(card, 'open'); onExplore(); } : null,
    askFollowUp: onAskFollowUp ? (f) => { onAction?.(closingCard || card, 'ask'); onAskFollowUp(f); } : null,
    findCare: onFindCare,
    openReward: onOpenReward ? (c) => { onAction?.(c, 'open'); onOpenReward(c.reward?.state === 'ready' ? 'reward' : 'progress'); } : null,
    notForMe: onNotUseful ? (c) => hide(c, 'not_relevant') : null,
    matchFor: (c) => { const k = swaps[c.key] || 0; return k ? c.alternates?.[k - 1] || c.match : c.match; },
    canSwap: (c) => (c.alternates?.length || 0) > (swaps[c.key] || 0),
    swap: (c) => {
      const k = swaps[c.key] || 0;
      setSwaps((x) => ({ ...x, [c.key]: k + 1 }));
      setUndo({ key: c.key, k });
      setMsg('Here’s another pick.');
      onAction?.(c, 'swap');
    },
    remindTomorrow: onRemindTomorrow ? async () => { setMsg(await onRemindTomorrow()); onAction?.(card, 'remind'); } : null,
  };
  const isData = DATA_KINDS.has(card.kind);
  const dataAsk = isData && onAsk ? (card.ask || card.followUps?.[0] || null) : null;
  // Two surfaces only (founder, Oct 27: calm, one theme): espresso for the frame,
  // data and safety cards (the Your data band), butter for the rest. Dark mode: both espresso.
  // Nov 11 (founder: "better than Spotify Wrapped"): Wrapped's colour-per-card rhythm in our three
  // colours. The opening and closing are pink, her data espresso, everything else butter.
  // Dec 28 v3 (Figma): one bold colour per card, alternating so no two neighbours match.
  const isFact = String(card.key || '').startsWith('fact:');
  // Dec 28 posters (Ameera's inspo): each card has its own colour, and no two cards in a row share one.
  const surface = surfaceAt(list, Math.min(i, n - 1));

  // One action on the glance: the card's own (Body), else Ask why / See data.
  // Dec 28 (founder: overstimulating): no Ask pill on the glance. Ask ayna sits inside "How ayna got this".
  // See data lives in "How ayna got this" too: the glance is the picture and the line.
  const oneAction = null;
  const safety = card.category === 'safety' || card.kind === 'care';
  // Dec 29: period days teach too (the phase page only showed off her period).
  const periodTeach = card.kind === 'period' && card.day && !card.flowAsk && !card.check ? PHASE_HAPPENING.period : null;
  // Dec 29: period days get the phase page too ("You're on your PERIOD, day 2"), not just a day count.
  const periodArt = card.kind === 'period' && Number(card.day) > 0;
  const art = card.kind === 'opening' ? <OpeningArt card={card} list={list} content={content} name={firstName} />
    : card.kind === 'cycle' && card.cycleDay ? <PhaseArt card={card} />
    : periodArt ? <PhaseArt card={{ ...card, cycleDay: card.day, phase: { id: 'period' }, periodLength: card.usual || Math.max(card.day, 5), dayText: card.usual ? `Day ${card.day} of about ${card.usual}` : `Day ${card.day}` }} />
      : card.kind === 'sleep' ? <SleepArt card={card} />
        : card.kind === 'signal' && card.range ? <SignalArt card={card} />
          : isFact ? <FactArt card={card} />
            : card.kind === 'closing' ? <ClosingArt card={card} />
              : card.kind === 'match' && card.match ? <PickHead card={card} />
                : card.kind === 'checkin' ? <CheckinHead card={card} />
                  : card.kind === 'feel' ? <FeelArt card={card} />
                  : card.kind === 'reward' ? <RewardArt card={card} />
                    : card.kind === 'post' ? <PostArt card={card} />
                      : card.kind === 'routine' ? null
                        : safety || card.kind === 'ask' ? <CardArt card={card} count={content} />
                          : <InfoArt card={card} />;
  // Poster cards draw their own headline; the h2 stays for screen readers (and some keep a short line under it).
  // The words under the picture (v3): a small label, one big line, one short line.
  const phaseInfo = card.kind === 'cycle' && card.phase?.id ? PHASE_CARD[card.phase.id] : null;
  const infoArt = !POSTER_KINDS.has(card.kind) && !isFact && !safety && card.kind !== 'ask' && !periodArt;
  const poster = POSTER_KINDS.has(card.kind) || isFact || infoArt || periodArt;
  const kickerText = card.kind === 'opening' || card.kind === 'closing' || infoArt ? null
    : isFact ? 'Did you know?' : card.kind === 'match' ? card.title : phaseInfo ? 'Your phase' : card.category === 'frame' && card.kind !== 'post' ? null : card.kicker;
  const titleText = card.kind === 'opening' ? `${greeting()}\nHere\u2019s your day.` : card.kind === 'match' ? 'Today\u2019s pick' : phaseInfo ? phaseInfo.line : card.title;
  const bodyText0 = card.kind === 'opening' ? `${content} ${content === 1 ? 'thing' : 'things'} · about a minute` : isFact ? (card.sources?.[0]?.label ? `From ${card.sources[0].label}` : null) : phaseInfo ? PHASE_HAPPENING[card.phase.id] || null : card.kind === 'community' || (card.kind === 'sleep' && card.usual) ? (card.canDo ? `Tonight: ${card.canDo}` : null) : card.body;
  const bodyText = periodTeach ? [bodyText0, periodTeach].filter(Boolean).join(' ') : bodyText0;

  const node = (
    <div ref={rootRef} className={`ay-rd ays is-calm ${surface} is-${card.kind}${rm ? ' is-still' : ''}`} data-theme={theme} style={patternFor(card.kind) ? { '--ay-pat': patternFor(card.kind) } : undefined} role="dialog" aria-modal="true" aria-roledescription="story" aria-label={title} tabIndex={-1}>
      <div className="ay-rd-frame ays-frame">
        <StoryTop
          count={n} index={i} running={timed} ms={AUTO_MS} title="ayna"
          paused={paused} frozen={timed && halted} onPause={rm ? null : () => setPaused((v) => !v)} pauseLabels={['Pause', 'Play']}
          onClose={close} closeLabel="Close rundown"
        />
        <p className="sr-only" aria-live="polite">{`Card ${i + 1} of ${n}: ${card.title}`}</p>
        <div className="ay-rd-stage ays-stage" {...gest.bind}>
          <article className={`ay-rd-card ays-card${poster ? ' is-poster' : ''}${infoArt ? ' is-info' : ''}${dir < 0 ? ' is-back' : ''}${isData ? ' is-data' : ''}${art ? ' has-art' : ''}${String(card.key || '').startsWith('fact:') ? ' is-fact' : ''}`} key={`${card.key}:${card.title}`} aria-labelledby={`ay-rd-t-${i}`}>
            {art && <div className="ays-visual">{art}</div>}
            <div className="ays-words">
              {/* The frame cards' labels ("Your daily rundown", "Done") repeat the bar: not shown. The daily fact keeps
                  its "Daily ayna fact" label (focus group, Nov 11: it read like a fact about her). */}
              {kickerText && <p className="ay-rd-kicker ays-kicker">{kickerText}</p>}
              {safety && <CareHero card={card} />}
              {/* Jan 1 (visual first): the Ask page had words only. */}
              {card.kind === 'ask' && <span className="ay-p-carehero is-ask" aria-hidden="true"><b className="ay-p-A">?</b></span>}
              <h2 id={`ay-rd-t-${i}`} className={`ay-rd-title ays-title${String(titleText || '').length > 56 ? ' is-long' : ''}`}>{phaseInfo && titleText.includes(', ') ? <>{titleText.split(', ')[0]}, <em>{titleText.split(', ').slice(1).join(', ')}</em></> : titleText}</h2>
              {card.because && card.kind !== 'match' && <p className="ay-rd-because">{card.because}</p>}
              {/* Dec 30 (Ameera: "isn't this a bit word heavy"): a care card with a glance shows the same words as a short
                  list. Nothing is hidden: the reason and the sources stay on the page, as before. */}
              {safety && card.item?.glance ? (
                <div className="ay-rd-glance">
                  <p className="ay-rd-glance__lead">{card.item.glance.lead}</p>
                  <ul>{card.item.glance.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  {card.item.glance.after && <p className="ay-rd-glance__after">{card.item.glance.after}</p>}
                </div>
              ) : bodyText && <p className="ay-rd-body ays-body">{bodyText}</p>}
              {/* Safety stays on the glance: the reason and the sources, never folded. */}
              {/* Dec 29: her own data as something to bring, not another warning line */}
              {safety && card.reason && <div className="ay-rd-bring"><p className="ay-rd-bring__h">For your appointment</p><p className="ay-rd-basis">{card.reason}</p></div>}
              {safety && (card.sources || []).length > 0 && <p className="ay-rd-basis ay-rd-src">Source: {card.sources.map((s, k) => <span key={s.url}>{k ? ', ' : ''}<a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>{String(s.label).split(':')[0]}</a></span>)}</p>}
              {card.kind === 'community' && card.footnote && <p className="ay-rd-basis">{card.footnote}</p>}
            </div>
            <div className="ays-act">
              <Body card={card} h={h} done={done[card.key] || (card.kind === 'checkin' && card.value != null ? { value: card.value } : undefined)} />
              {oneAction && <span className="ay-rd-actions">{oneAction}</span>}
              {msg && <p className="ay-rd-note" role="status">{msg}{undo && undo.key === card.key && <> <button type="button" className="ay-rd-undo" onClick={() => { setSwaps((x) => ({ ...x, [undo.key]: undo.k })); setUndo(null); setMsg('Back to the first pick.'); }}>Undo</button></>}</p>}
            </div>
          </article>
        </div>
        {/* Nov 16 (founder): no "…" menu. "How ayna got this" (with Not useful inside) sits at the bottom, above the page count. */}
        {!safety && !['checkin', 'outcome'].includes(card.kind) && !card.check && <div className="ays-how"><More card={card} h={h} onSeeData={onSeeData} onNotUseful={onNotUseful} hide={hide} dataAsk={dataAsk} /></div>}
        <div className="ay-rd-nav ays-nav">
          <button type="button" className="ays-icon" onClick={() => go(-1)} disabled={i === 0} aria-label="Previous card"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
          <span aria-hidden="true">{i + 1} of {n}</span>
          <button type="button" className="ays-icon" onClick={() => (i === n - 1 ? close() : go(1))} aria-label={i === n - 1 ? 'Finish' : 'Next card'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>
      </div>
    </div>
  );
  const host = (typeof document !== 'undefined' && (document.querySelector('.ayna-mobile') || document.querySelector('.app-container'))) || null;
  return host ? createPortal(node, host) : node;
}
