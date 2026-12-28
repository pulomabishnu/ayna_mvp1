/**
 * The Daily Rundown (Dec 28, the mix Ameera picked in Figma: "B for the big moments, A for the rest").
 * Bold (one full colour, giant type) for the opening, her phase and the end; soft (butter page, one espresso
 * tile, one pink accent, no outlines, her Nov 11 rules) for her day, her data, the pick and the check-in.
 * Styles: rundown-v3.css. Every picture has a text equivalent; the drawing itself is aria-hidden.
 */
import { useEffect, useState } from 'react';
import { FMT } from './rundownData.js';
import { PHASE_CARD } from '../../health/phase.js';
import { phaseChip } from './rundownWords.js';

const dateOf = (key) => { const day = String(key || '').split(':').pop(); return /^\d{4}-\d{2}-\d{2}$/.test(day) ? new Date(`${day}T12:00:00`) : null; };

/** Counts up to `to` once (Wrapped's big-number moment). Shows the final number at once under reduced motion. */
function CountUp({ to, format = (v) => String(v), ms = 900 }) {
  const still = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return true; } })();
  const [v, setV] = useState(still ? to : 0);
  useEffect(() => {
    if (still || !Number.isFinite(to)) return undefined;
    let raf = 0; const t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / ms); setV(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, ms, still]);
  return format(v);
}

export function Mirror({ className = '', children }) {
  return <div className={`ay-v3-mirror ${className}`.trim()}>{children}</div>;
}

/** Bold: today's date, giant, and her phase in one plain line. */
export function OpeningArt({ card, list }) {
  const d = dateOf(card.key);
  if (!d) return null;
  const chip = phaseChip(list);
  return (
    <div className="ay-v4-open" aria-hidden="true">
      <b><CountUp to={d.getDate()} ms={600} /></b>
      <span>{`${d.toLocaleDateString('en-US', { weekday: 'long' })}, ${d.toLocaleDateString('en-US', { month: 'long' })}`}</span>
      {chip && <small>{chip}</small>}
    </div>
  );
}

/** Bold: her phase name, giant, and where she is in her cycle. */
export function PhaseArt({ card }) {
  const len = Math.min(45, Math.max(21, card.avgLength || 28));
  const p = card.phase?.id ? PHASE_CARD[card.phase.id] : null;
  return (
    <figure className="ay-v4-phase" role="img" aria-label={`Cycle day ${card.cycleDay} of about ${len}.${p ? ` ${p.term} phase, an estimate.` : ''}`}>
      <b aria-hidden="true">{p ? p.term : card.cycleDay}</b>
      <span aria-hidden="true">{p ? `day ${card.cycleDay} of ${len}` : 'cycle day'}</span>
    </figure>
  );
}

/** Soft: last night in the espresso tile, then her night and her usual as two plain bars. */
export function SleepArt({ card }) {
  const max = Math.max(card.lastNight || 0, card.usual || 0, 1);
  return (
    <figure className="ay-v4-stat" role="img" aria-label={`Last night: ${FMT.minutes(card.lastNight)}.${card.usual ? ` Your usual: ${FMT.minutes(card.usual)}.` : ''}`}>
      <div className="ay-v4-tile" aria-hidden="true"><small>Last night</small><b><CountUp to={Math.round(card.lastNight)} format={(v) => FMT.minutes(v)} /></b></div>
      {card.usual ? (
        <div className="ay-v4-bars" aria-hidden="true">
          <p><span>You</span><i className="is-you" style={{ '--w': `${(card.lastNight / max) * 100}%` }} /><em>{FMT.minutes(card.lastNight)}</em></p>
          <p><span>Usual</span><i style={{ '--w': `${(card.usual / max) * 100}%` }} /><em>{FMT.minutes(card.usual)}</em></p>
        </div>
      ) : null}
    </figure>
  );
}

/** Soft: one reading in the espresso tile, and where it sits against her usual range. */
export function SignalArt({ card }) {
  const r = card.range;
  if (!r) return null;
  const m = String(r.lastLabel).match(/^([\d.,]+)\s*(.*)$/);
  const span = Math.max(r.high - r.low, 1e-6);
  const lo = Math.min(r.low, r.last) - span * 0.6; const hi = Math.max(r.high, r.last) + span * 0.6;
  const pos = (v) => `${(100 * (v - lo)) / (hi - lo)}%`;
  return (
    <figure className="ay-v4-stat" role="img" aria-label={`${r.what}: ${r.lastLabel}. Your usual range: ${r.lowLabel} to ${r.highLabel}.`}>
      <div className="ay-v4-tile" aria-hidden="true"><small>{r.what}</small><b>{m && /^\d+$/.test(m[1]) ? <CountUp to={Number(m[1])} /> : m ? m[1] : r.lastLabel}{m && m[2] && <em> {m[2]}</em>}</b></div>
      <div className="ay-v4-range" aria-hidden="true">
        <i className="is-band" style={{ left: pos(r.low), width: `calc(${pos(r.high)} - ${pos(r.low)})` }} />
        <i className="is-dot" style={{ left: pos(r.last) }} />
      </div>
      <p className="ay-v4-rangekey" aria-hidden="true"><span>You · {r.lastLabel}</span><span>Usual · {r.lowLabel} to {r.highLabel}</span></p>
    </figure>
  );
}

export function FactArt() {
  return null;
}

/** Bold: how much of her routine she did this week, giant, for the end. */
export function ClosingArt({ card }) {
  const pct = card.weekPct;
  if (pct == null) return null;
  return <p className="ay-v4-endpct" aria-hidden="true"><b><CountUp to={pct} />%</b><span>of your routine this week</span></p>;
}

/** This week as seven small pies, one per day: how much of her routine she did. */
export function WeekPies({ week = [] }) {
  if (!week?.length) return null;
  const done = week.filter((w) => w.share != null);
  return (
    <figure className="ay-v3-week" role="img" aria-label={`This week: ${done.map((w) => `${new Date(`${w.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long' })} ${Math.round(w.share * 100)}%`).join(', ')}.`}>
      <ol aria-hidden="true">
        {week.map((w, k) => {
          const deg = w.share == null ? 0 : Math.round(w.share * 360);
          return <li key={w.day} style={{ '--k': k }}><i style={{ '--deg': `${deg}deg` }} className={w.share == null ? 'is-none' : ''} /><span>{new Date(`${w.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'narrow' })}</span></li>;
        })}
      </ol>
    </figure>
  );
}

/** Soft: this week's share of her routine as one pink bar. */
export function WeekRing({ pct }) {
  if (pct == null) return null;
  return (
    <p className="ay-v4-week">
      <span>{pct}% this week</span>
      <i aria-hidden="true"><b style={{ width: `${pct}%` }} /></i>
    </p>
  );
}

const CHECK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

/** Her day: Morning / Afternoon / Night, each step a real button that ticks it off (or back). */
export function RoutineBlocks({ routine, onToggle, onChange }) {
  return (
    <div className="ay-v3-routine">
      {routine.blocks.map((b, k) => (
        <section key={b.name} style={{ '--k': k }} className={`ay-v3-block is-${b.name.toLowerCase().replace(' ', '-')}`} aria-label={b.name}>
          <h3>{b.name}</h3>
          <ul>
            {b.items.map((it) => {
              const done = it.state === 'done';
              return (
                <li key={it.key}>
                  <button type="button" className={`ay-v3-step${done ? ' is-done' : ''}`} aria-pressed={done} onClick={() => onToggle?.(it)} disabled={!onToggle || it.state === 'upcoming'}>
                    <span className="ay-v3-box" aria-hidden="true">{done && CHECK}</span>
                    <span className="ay-v3-step__t">{it.title}</span>
                    {it.steps && <small>{FMT.steps(it.steps.now)} / {FMT.steps(it.steps.goal)} steps</small>}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {routine.nudge && (
        <p className="ay-v3-nudge">
          <span>{`You skipped ${routine.nudge.title.toLowerCase()} ${routine.nudge.days} of the last 7 days. Want to change it?`}</span>
          {onChange && <button type="button" onClick={onChange}>Change it</button>}
        </p>
      )}
      {routine.blocks.some((b) => b.items.some((i) => i.steps)) && <p className="ay-v3-fine">Your walk ticks itself off at 7,000 steps.</p>}
    </div>
  );
}
