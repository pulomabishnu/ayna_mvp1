/**
 * The Daily Rundown v3 (Dec 28; Figma file mzyNWKlmxlwA8tZR3F3tA6, page "iOS Update #2 · Daily Rundown").
 * One big picture per card from her real data: ayna's arched mirror for the opening and the end, a cycle dial
 * with her phase, big numbers with a plain comparison, and her day as Morning / Afternoon / Night.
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

export function OpeningArt({ card, list }) {
  const d = dateOf(card.key);
  const chip = phaseChip(list);
  if (!d) return null;
  return (
    <div className="ay-v3-open" aria-hidden="true">
      <Mirror className="is-ink">
        <small>{d.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase()}</small>
        <b>{d.getDate()}</b>
        <em>{d.toLocaleDateString('en-US', { month: 'long' })}</em>
      </Mirror>
      {chip && <span className="ay-v3-sticker is-tilt">{chip}</span>}
    </div>
  );
}

/** Her cycle as a dial of day dots: period days pink, today big, the phase name in the middle. */
export function PhaseArt({ card }) {
  const len = Math.min(45, Math.max(21, card.avgLength || 28));
  const p = card.phase?.id ? PHASE_CARD[card.phase.id] : null;
  const R = 108; const C = 125;
  const label = `Cycle day ${card.cycleDay} of about ${len}.${p ? ` ${p.term} phase, an estimate.` : ''}`;
  return (
    <figure className="ay-v3-dial" role="img" aria-label={label}>
      <svg viewBox="0 0 250 250" aria-hidden="true" focusable="false">
        {Array.from({ length: len }, (_, i) => {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / len;
          const today = i + 1 === card.cycleDay;
          const period = i < (card.periodLength || 0);
          const win = card.phase?.windowStart && i + 1 >= card.phase.windowStart && i + 1 <= card.phase.windowEnd;
          return <circle key={i} style={{ '--k': i }} cx={C + R * Math.cos(a)} cy={C + R * Math.sin(a)} r={today ? 12 : 5.5} className={today ? 'is-today' : period ? 'is-period' : win ? 'is-window' : i + 1 < card.cycleDay ? 'is-past' : ''} />;
        })}
      </svg>
      <span className="ay-v3-dial__mid" aria-hidden="true">
        {p ? <b>{p.term}</b> : <b className="is-num">{card.cycleDay}</b>}
        <small>{p ? `day ${card.cycleDay} of ${len}` : 'cycle day'}</small>
      </span>
    </figure>
  );
}

/** Last night, big, then two bars: her night and her usual. */
export function SleepArt({ card }) {
  const max = Math.max(card.lastNight || 0, card.usual || 0, 1);
  return (
    <figure className="ay-v3-sleep" role="img" aria-label={`Last night: ${FMT.minutes(card.lastNight)}.${card.usual ? ` Your usual: ${FMT.minutes(card.usual)}.` : ''}`}>
      <p className="ay-v3-huge" aria-hidden="true"><CountUp to={Math.round(card.lastNight)} format={(v) => FMT.minutes(v)} /></p>
      {card.usual ? (
        <div className="ay-v3-bars" aria-hidden="true">
          <span className="is-you" style={{ '--w': `${Math.max(28, (card.lastNight / max) * 100)}%` }}>You · {FMT.minutes(card.lastNight)}</span>
          <span className="is-usual" style={{ '--w': `${Math.max(28, (card.usual / max) * 100)}%` }}>Your usual · {FMT.minutes(card.usual)}</span>
        </div>
      ) : null}
    </figure>
  );
}

/** One reading, huge, with what it is in a sticker, and where it sits against her usual range. */
export function SignalArt({ card }) {
  const r = card.range;
  if (!r) return null;
  const m = String(r.lastLabel).match(/^([\d.,]+)\s*(.*)$/);
  const span = Math.max(r.high - r.low, 1e-6);
  const lo = Math.min(r.low, r.last) - span * 0.6; const hi = Math.max(r.high, r.last) + span * 0.6;
  const pos = (v) => `${(100 * (v - lo)) / (hi - lo)}%`;
  return (
    <figure className="ay-v3-signal" role="img" aria-label={`${r.what}: ${r.lastLabel}. Your usual range: ${r.lowLabel} to ${r.highLabel}.`}>
      <p className="ay-v3-huge is-xl" aria-hidden="true">{m && /^\d+$/.test(m[1]) ? <CountUp to={Number(m[1])} /> : m ? m[1] : r.lastLabel}{m && m[2] && <span className="ay-v3-sticker is-tilt-r">{m[2]}</span>}</p>
      <div className="ay-v3-range" aria-hidden="true">
        <i className="is-band" style={{ left: pos(r.low), width: `calc(${pos(r.high)} - ${pos(r.low)})` }} />
        <i className="is-dot" style={{ left: pos(r.last) }} />
      </div>
      <p className="ay-v3-rangekey" aria-hidden="true"><span>You · {r.lastLabel}</span><span>Usual · {r.lowLabel} to {r.highLabel}</span></p>
    </figure>
  );
}

export function FactArt() {
  return <span className="ay-v3-quote" aria-hidden="true">“</span>;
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

/** The ring on her day card: this week's share of her routine. */
export function WeekRing({ pct }) {
  if (pct == null) return null;
  return (
    <span className="ay-v3-ring" style={{ '--deg': `${Math.round(pct * 3.6)}deg` }} aria-label={`${pct}% of your routine this week`} role="img">
      <b aria-hidden="true">{pct}%</b><small aria-hidden="true">this week</small>
    </span>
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
