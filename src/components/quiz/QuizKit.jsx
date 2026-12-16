import { useEffect, useId, useRef, useState } from 'react';
import '../../styles/quiz.css';
import '../../styles/quiz-app.css';

// The quiz's shared presentation (app IntakeScreen and website WebIntake).
// Founder, Oct 27: "keep it simple minimal easy to read at a glance". One
// question per screen: a thin progress bar, a back arrow and a quiet Skip on
// top, a big question, at most one short helper line, the answers, and one
// pinned Continue pill. Anything longer (why we ask, privacy notes, long
// helper text) sits behind "Why we ask". Questions, options, values, order
// and saved answers all stay in intakeModel.js; nothing here changes them.

const Arrow = ({ back = false }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">{back ? <path d="M19 12H5M11 18l-6-6 6-6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}</svg>
);
const Chevron = () => <svg className="aq-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>;

/** "Why we ask": a small text button that opens a sheet with everything longer. */
function WhySheet({ items, onClose, surface }) {
  const closeRef = useRef(null);
  const titleId = useId();
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className={`aq-sheet-scrim aq-sheet-scrim--${surface}`} onClick={onClose}>
      <div className="aq-sheet" role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={(e) => e.stopPropagation()}>
        <h2 className="aq-sheet-title" id={titleId}>Why we ask</h2>
        <div className="aq-sheet-body">
          {items.map((item, i) => (typeof item === 'string' ? <p key={i}>{item}</p> : <div key={i}>{item}</div>))}
        </div>
        <button type="button" ref={closeRef} className="aq-sheet-close" onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}

/**
 * One question screen.
 * progress: { now, total, label }. why: array of strings or nodes (empty: no button).
 * cta: { label, onClick, disabled, count }. rootProps / answerProps are spread
 * onto the root and the answer area (swipe and press-and-hold handlers).
 */
export function QuizFrame({
  surface = 'app', stepKey, sub, direction = 'forward', progress, onBack, onSkip, skipLabel = 'Skip',
  title, helper, why = [], flag, lead, cta, hint, below, children, overlay, rootProps = {}, answerProps = {}, className = '',
  skipInFoot = false,
}) {
  const [whyOpen, setWhyOpen] = useState(false);
  const whyItems = why.filter(Boolean);
  // Founder, Nov 10 ("why does it cut off the preference questions"): when answers run on below
  // the Continue button, the list fades out and a "More below" pill says so, until she scrolls.
  const scrollRef = useRef(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;
    const read = () => setMore(el.scrollHeight - el.scrollTop - el.clientHeight > 24);
    read();
    const t = window.setTimeout(read, 400);
    el.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(read) : null;
    ro?.observe(el.firstElementChild || el);
    return () => { window.clearTimeout(t); el.removeEventListener('scroll', read); window.removeEventListener('resize', read); ro?.disconnect(); };
  }, [stepKey, sub]);
  // Dec 10 (iOS Update #1, #32/#33): with the iPhone's Text Size (or ayna's own) turned up, answers stack in one
  // column and the extra helper lines step aside, so more than two answers fit on screen (Apple HIG typography:
  // stack side-by-side items and avoid truncation at large sizes).
  const rootRef = useRef(null);
  const [large, setLarge] = useState(false);
  useEffect(() => {
    if (surface !== 'app') return undefined;
    const read = () => {
      try {
        const sys = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ay-system-text-scale')) || 1;
        const own = rootRef.current ? parseFloat(getComputedStyle(rootRef.current).getPropertyValue('--ayna-text-scale')) || 1 : 1;
        setLarge(Math.max(sys, own) >= 1.12);
      } catch { setLarge(false); }
    };
    read();
    document.addEventListener('visibilitychange', read);
    return () => document.removeEventListener('visibilitychange', read);
  }, [surface]);
  // Nov 12 audit: when an answer adds follow-up questions the total grows ("3 of 4" then "4 of 6"),
  // and the bar used to jump backwards. Moving forward it never shrinks; going Back it can.
  const rawPct = progress ? Math.max(4, Math.min(100, (progress.now / Math.max(1, progress.total)) * 100)) : 0;
  const pctRef = useRef({ pct: 0, now: 0 });
  const forward = progress && progress.now > pctRef.current.now;
  const pct = forward ? Math.max(rawPct, pctRef.current.pct) : rawPct;
  useEffect(() => { if (progress) pctRef.current = { pct, now: progress.now }; });
  return (
    <div ref={rootRef} className={`aq aq--${surface}${large ? ' is-large' : ''}${skipInFoot && onSkip ? ' has-foot-skip' : ''}${className ? ` ${className}` : ''}`} data-step={stepKey} data-sub={sub || undefined} data-direction={direction} {...rootProps}>
      <div className="aq-col">
        <header className="aq-top">
          {onBack ? <button type="button" className="aq-icon" aria-label="Go back" onClick={onBack}><Arrow back /></button> : <span className="aq-icon is-spacer" aria-hidden="true" />}
          {progress && (
            <div className="aq-bar" role="progressbar" aria-label={progress.label || 'Quiz progress'} aria-valuemin={0} aria-valuemax={progress.total} aria-valuenow={progress.now} aria-valuetext={progress.label}>
              <span style={{ width: `${pct}%` }} />
            </div>
          )}
          {onSkip && !skipInFoot ? <button type="button" className="aq-skip" onClick={onSkip}>{skipLabel}</button> : <span className="aq-skip is-spacer" aria-hidden="true" />}
        </header>
        <div className={`aq-scroll${more ? ' has-more' : ''}`} ref={scrollRef}>
          <div className="aq-slide" key={`${stepKey}-${sub || ''}`}>
            {progress?.label && <p className="aq-count">{progress.label}</p>}
            {flag && <p className="aq-flag">{flag}</p>}
            <h1 className="aq-title">{title}</h1>
            {(helper || whyItems.length > 0) && (
              <p className="aq-helper">
                {helper && <span>{helper}</span>}
                {whyItems.length > 0 && <button type="button" className="aq-why-btn" aria-haspopup="dialog" onClick={() => setWhyOpen(true)}>Why we ask</button>}
              </p>
            )}
            {lead}
            <div className="aq-answer" {...answerProps}>{children}</div>
          </div>
        </div>
        <footer className="aq-foot">
          {/* Dec 10: the app shows only the soft fade (the pill covered the answers at large text sizes). */}
          {more && surface !== 'app' && <button type="button" className="aq-more" onClick={() => scrollRef.current?.scrollBy({ top: Math.round((scrollRef.current?.clientHeight || 400) * 0.7), behavior: 'smooth' })}>More below<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>}
          {hint && <p className="aq-hint" role="status">{hint}</p>}
          {(() => {
            const main = cta && (
              <button type="button" className="aq-cta" onClick={cta.onClick} disabled={cta.disabled}>
                <span>{cta.label}</span>
                {cta.count > 0 && <b aria-label={`${cta.count} picked`}>{cta.count}</b>}
                <i aria-hidden="true"><Arrow /></i>
              </button>
            );
            // Dec 10 (iOS Update #1): on optional questions Skip sits beside Continue, always in the same place.
            if (skipInFoot && onSkip) return <div className="aq-foot-row"><button type="button" className="aq-skip-foot" onClick={onSkip}>{skipLabel}</button>{main}</div>;
            return main;
          })()}
          {below}
        </footer>
      </div>
      {whyOpen && <WhySheet items={whyItems} surface={surface} onClose={() => setWhyOpen(false)} />}
      {overlay}
    </div>
  );
}

/** A colour-block screen between sections ("Next" + the section's real name), and the checkpoint. */
export function QuizBlock({ surface = 'app', stepKey = 'interstitial', kicker, title, body, onBack, cta, secondary, children }) {
  const ctaRef = useRef(null);
  useEffect(() => { if (surface === 'web') ctaRef.current?.focus({ preventScroll: true }); }, [surface]);
  return (
    <div className={`aq aq--${surface} aq-block`} data-step={stepKey}>
      <div className="aq-col">
        <header className="aq-top">
          {onBack ? <button type="button" className="aq-icon" aria-label="Go back" onClick={onBack}><Arrow back /></button> : <span className="aq-icon is-spacer" aria-hidden="true" />}
        </header>
        <div className="aq-scroll">
          <div className="aq-slide aq-block-in">
            {kicker && <p className="aq-block-kicker">{kicker}</p>}
            <h1 className="aq-block-title">{title}</h1>
            {body && <p className="aq-block-body">{body}</p>}
            {children}
          </div>
        </div>
        <footer className="aq-foot">
          <button type="button" ref={ctaRef} className="aq-cta" onClick={cta.onClick} disabled={cta.disabled}>
            <span>{cta.label}</span><i aria-hidden="true"><Arrow /></i>
          </button>
          {secondary}
        </footer>
      </div>
    </div>
  );
}

/**
 * Chip cloud. Multi-select chips are checkboxes; `single` makes them radios.
 * expand: { [item]: node } opens inline right after that chip while it is picked (Fig-style sub-options).
 */
export function Chips({ items, selected = [], onToggle, labels = {}, muted = [], single = false, label, expand = {}, icons, display, compact = false }) {
  // Backlog Nov 14 (Liliane, M12, FG11): every multi-select says so, every single-choice doesn't.
  const hint = !single && items.length > 2 ? <p className="aq-multi-hint">Select all that apply</p> : null;
  return (
    <>{hint}
    <div className={`aq-chips${compact ? ' is-compact' : ''}`} role={single ? 'radiogroup' : 'group'} aria-label={label}>
      {items.map((item) => {
        const on = selected.includes(item);
        const sub = expand[item];
        const text = labels[item] || (display ? display(item) : item);
        return [
          <button type="button" key={item} role={single ? 'radio' : 'checkbox'} aria-checked={on} aria-expanded={sub ? on : undefined}
            className={`aq-chip${on ? ' is-on' : ''}${muted.includes(item) ? ' is-muted' : ''}${sub ? ' has-sub' : ''}`} onClick={() => onToggle(item)}>
            {icons?.[item] && <span className="aq-chip-icon" aria-hidden="true">{icons[item]}</span>}
            <span>{text}</span>
            {sub && <Chevron />}
          </button>,
          sub && on ? <div key={`${item}-sub`} className="aq-sub">{sub}</div> : null,
        ];
      })}
    </div></>
  );
}

/** A follow-up question inside an expanded chip or under rows. */
export function SubQuestion({ title, children }) {
  return <div className="aq-subq"><p className="aq-subq-title">{title}</p>{children}</div>;
}

/** Single choice: outlined full-width rows. */
export function Rows({ options, value, onChange, labels = {}, label }) {
  return (
    <div className="aq-rows" role="radiogroup" aria-label={label}>
      {options.map((opt) => {
        const on = value === opt;
        return (
          <button type="button" key={opt} role="radio" aria-checked={on} className={`aq-row${on ? ' is-on' : ''}`} onClick={() => onChange(opt)}>
            <span>{labels[opt] || opt}</span>
            <i className="aq-dot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i>
          </button>
        );
      })}
    </div>
  );
}

/** Every term on this question with its plain meaning, from the visible info button (focus group, Angelina, Nov 11). */
export function GlossaryList({ items, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="aq-sheet-scrim" onClick={onClose}>
      <div className="aq-sheet aq-sheet--list" role="dialog" aria-label="What these words mean" onClick={(e) => e.stopPropagation()}>
        <h2 className="aq-sheet-title">What these words mean</h2>
        <dl className="aq-sheet-body aq-gloss-list">
          {items.map((it) => <div key={it.term}><dt>{it.term}</dt><dd>{it.definition}</dd></div>)}
        </dl>
        <button type="button" className="aq-sheet-close" onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}

/** Press-and-hold definition card (same content both surfaces). */
export function GlossaryCard({ term, definition, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="aq-sheet-scrim" onClick={onClose}>
      <div className="aq-sheet" role="dialog" aria-label={term} onClick={(e) => e.stopPropagation()}>
        <h2 className="aq-sheet-title">{term}</h2>
        <div className="aq-sheet-body"><p>{definition}</p></div>
        <button type="button" className="aq-sheet-close" onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}
