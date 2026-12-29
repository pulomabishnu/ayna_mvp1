/**
 * The Daily Rundown posters (Dec 28, from Ameera's inspo boards: Spotify Wrapped collectible cards, Assape's repeated
 * words, Flockt's tilted pills, GrinGrin's round text badges, Too Much's full-width condensed type, Aspect's serif
 * quotes). Brand colours only. Styles: rundown-v3.css.
 *
 * Every poster is decoration plus a text equivalent: the drawn parts are aria-hidden, and the card's real title stays
 * in the h2 (visually hidden on poster cards, see RundownStory). Headlines are sized to fit their line from the
 * font's measured widths (fitStyle), never by eye, so long words never clip.
 */
import { useEffect, useId, useState } from 'react';
import { FMT } from './rundownData.js';
import { PHASE_CARD } from '../../health/phase.js';
import { phaseChip, fitStyle } from './rundownWords.js';

const dateOf = (key) => { const day = String(key || '').split(':').pop(); return /^\d{4}-\d{2}-\d{2}$/.test(day) ? new Date(`${day}T12:00:00`) : null; };

/** Counts up to `to` once. Shows the final number at once under reduced motion. */
function CountUp({ to, format = (v) => String(v), ms = 700 }) {
  const still = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return true; } })();
  const [v, setV] = useState(still ? to : 0);
  useEffect(() => {
    if (still || !Number.isFinite(to)) return undefined;
    let raf = 0; const t0 = performance.now() + 180; // starts once the card has landed
    const step = (t) => { const k = Math.max(0, Math.min(1, (t - t0) / ms)); setV(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, ms, still]);
  return format(v);
}

/** A round badge with text running around the edge and a big centre (GrinGrin). */
export function Badge({ ring, center, className = '' }) {
  const id = useId().replace(/:/g, '');
  const text = `${ring} · `.repeat(Math.max(1, Math.ceil(34 / (ring.length + 3))));
  return (
    <svg className={`ay-p-badge ${className}`.trim()} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle cx="60" cy="60" r="57" />
      <defs><path id={`b${id}`} d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" /></defs>
      <text className="ay-p-badge__ring" textLength="258" lengthAdjust="spacing"><textPath href={`#b${id}`}>{text}</textPath></text>
      <text className="ay-p-badge__c" x="60" y="60" dy=".34em" textAnchor="middle" style={{ fontSize: center.length > 3 ? 28 : 34 }}>{center}</text>
    </svg>
  );
}

const Marker = ({ children, className = '' }) => <span className={`ay-p-marker ${className}`.trim()} aria-hidden="true">{children}</span>;

/* ---------- The posters ---------- */

export function OpeningArt({ card, list, content }) {
  const d = dateOf(card.key);
  if (!d) return null;
  const chip = phaseChip(list);
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'good morning!' : hour < 17 ? 'good afternoon!' : 'good evening!';
  return (
    <div className="ay-p ay-p-open" aria-hidden="true">
      <p className="ay-p-eyebrow">{`${d.toLocaleDateString('en-US', { weekday: 'long' })} · ${d.toLocaleDateString('en-US', { month: 'long' })}`}</p>
      <div className="ay-p-open__date">
        <b className="ay-p-A" style={fitStyle(String(d.getDate()), 400, 0.96)}>{d.getDate()}</b>
        {chip && <span className="ay-p-tag is-ink is-tilt-r">{chip}</span>}
        <Marker className="is-tape">{hello}</Marker>
      </div>
      <div className="ay-p-foot">
        <p className="ay-p-A ay-p-head" style={fitStyle('Here’s your day', 64)}>Here’s your day</p>
        <p className="ay-p-small">{`${content} ${content === 1 ? 'thing' : 'things'} · about a minute`}</p>
      </div>
    </div>
  );
}

/** Her phase, giant, and where today sits in her cycle. Day bars: period pink, fertile window outlined, today tall. */
export function PhaseArt({ card }) {
  const len = Math.min(45, Math.max(21, card.avgLength || 28));
  const p = card.phase?.id ? PHASE_CARD[card.phase.id] : null;
  const term = p ? p.term : `Day ${card.cycleDay}`;
  const win = card.phase || {};
  const ovDay = win.windowEnd ? Math.round((win.windowStart + win.windowEnd) / 2) : null;
  return (
    <figure className="ay-p ay-p-phase" role="img" aria-label={`Cycle day ${card.cycleDay} of about ${len}.${p ? ` ${p.term} phase, an estimate.` : ''}`}>
      <div className="ay-p-phase__name" aria-hidden="true">
        {p && <span className="ay-p-A ay-p-phase__pre">{card.phase.id === 'period' ? 'You’re on your' : 'You’re in your'}</span>}
        <b className="ay-p-A" style={fitStyle(term, 132)}>{term}</b>
        {p && card.phase.id !== 'period' && <span className="ay-p-A ay-p-phase__pre">phase</span>}
        <span className="ay-p-phase__daytxt">{`Day ${card.cycleDay} of about ${len}`}</span>
      </div>
      <div className="ay-p-cycle" aria-hidden="true">
        <ol>
          {Array.from({ length: len }, (_, i) => {
            const day = i + 1;
            const cls = [day === card.cycleDay && 'is-today', day <= (card.periodLength || 0) && 'is-period', win.windowStart && day >= win.windowStart && day <= win.windowEnd && 'is-window', day < card.cycleDay && 'is-past'].filter(Boolean).join(' ');
            return <li key={day} className={cls} style={{ '--k': i }} />;
          })}
        </ol>
        <p>
          <span>Period</span>
          {ovDay && <span style={{ left: `${((ovDay - 0.5) / len) * 100}%` }}>Ovulation</span>}
          <span style={{ left: `${((card.cycleDay - 0.5) / len) * 100}%` }}>Today</span>
        </p>
      </div>
    </figure>
  );
}

const side = (card) => { const d = dateOf(card.key) || new Date(); return `AYNA · RUNDOWN · ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase()}`; };

/** A Wrapped-style collectible card: one big number, a plain comparison, two stats. */
function Collectible({ card, label, big, bigText, compare, stats = [] }) {
  return (
    <div className="ay-p-cardstack">
      <div className="ay-p-cc is-back" />
      <div className="ay-p-cc">
        <span className="ay-p-cc__side">{side(card)}</span>
        <p className="ay-p-cc__label">{label}</p>
        <b className="ay-p-A ay-p-cc__big" style={fitStyle(bigText, 112)}>{big}</b>
        {compare}
        {stats.length > 0 && (
          <dl className="ay-p-cc__stats">
            {stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="ay-p-A">{v}</dd></div>)}
          </dl>
        )}
      </div>
    </div>
  );
}

export function SleepArt({ card }) {
  const max = Math.max(card.lastNight || 0, card.usual || 0, 1);
  const diff = card.usual ? Math.round(card.lastNight - card.usual) : null;
  const sign = diff == null ? '' : diff < 0 ? '−' : '+';
  return (
    <figure className="ay-p ay-p-stat" role="img" aria-label={`Last night: ${FMT.minutes(card.lastNight)}.${card.usual ? ` Your usual: ${FMT.minutes(card.usual)}.` : ''}`}>
      <p className="ay-p-A ay-p-head" aria-hidden="true" style={fitStyle('Last night', 56)}>Last night</p>
      <div aria-hidden="true">
        <Collectible
          card={card}
          label="You slept"
          big={<CountUp to={Math.round(card.lastNight)} format={(v) => FMT.minutes(v).replace(/\s/g, '')} />}
          bigText={FMT.minutes(Math.round(card.lastNight)).replace(/\s/g, '')}
          compare={card.usual ? (
            <div className="ay-p-cc__bar">
              <i><b style={{ width: `${(card.lastNight / max) * 100}%` }} /></i>
              <span><span>You</span><span>{`Usual ${FMT.minutes(card.usual)}`}</span></span>
            </div>
          ) : null}
          stats={card.usual ? [['Vs usual', `${sign}${FMT.minutes(Math.abs(diff))}`], ['Your usual', FMT.minutes(card.usual)]] : []}
        />
      </div>
    </figure>
  );
}

export function SignalArt({ card }) {
  const r = card.range;
  if (!r) return null;
  const span = Math.max(r.high - r.low, 1e-6);
  const lo = Math.min(r.low, r.last) - span * 0.6; const hi = Math.max(r.high, r.last) + span * 0.6;
  const pos = (v) => `${(100 * (v - lo)) / (hi - lo)}%`;
  return (
    <figure className="ay-p ay-p-stat" role="img" aria-label={`${r.what}: ${r.lastLabel}. Your usual range: ${r.lowLabel} to ${r.highLabel}.`}>
      <p className="ay-p-A ay-p-head" aria-hidden="true" style={fitStyle(r.what, 64)}>{r.what}</p>
      <div aria-hidden="true">
        <Collectible
          card={card}
          label="Last reading"
          big={r.lastLabel}
          bigText={r.lastLabel}
          compare={(
            <div className="ay-p-cc__range">
              <i className="is-band" style={{ left: pos(r.low), width: `calc(${pos(r.high)} - ${pos(r.low)})` }} />
              <i className="is-dot" style={{ left: pos(r.last) }} />
            </div>
          )}
          stats={[['Usual from', r.lowLabel], ['Usual to', r.highLabel]]}
        />
      </div>
    </figure>
  );
}

/** Did you know: a pill, then the fact as a big serif quote (Aspect). */
export function FactArt({ card }) {
  const q = String(card.title || '').replace(/\.$/, '');
  // Fika-style: the last two words in italic.
  const words = q.split(' ');
  const head = words.slice(0, -2).join(' '); const tail = words.slice(-2).join(' ');
  return (
    <div className="ay-p ay-p-fact" aria-hidden="true">
      <span className="ay-p-tag is-acc is-tilt-l">Did you know?</span>
      <p className="ay-p-S ay-p-fact__q" style={{ '--q': `${q.length < 50 ? 52 : q.length < 80 ? 44 : q.length < 120 ? 36 : 30}px` }}>{'“'}{head} <em>{`${tail}.”`}</em></p>
      <span className="ay-p-fact__blob"><b className="ay-p-S">”</b></span>
    </div>
  );
}

/** Under her phase: what's common now, and a badge when her period is close. */
export function PhaseFoot({ left, points }) {
  return (
    <div className="ay-p-phasefoot">
      {points}
      {left && <Badge className="ay-p-phase__badge" ring={`Period in about ${left} ${left === 1 ? 'day' : 'days'}`} center={`${left}D`} />}
    </div>
  );
}

/** What you might feel: hers first (pink, with how many of her cycles), then what's common now. */
export function FeelArt({ card }) {
  const { personal = [], common = [], logged = 0, cycleDay } = card;
  return (
    <div className="ay-p ay-p-feel" aria-hidden="true">
      <p className="ay-p-A ay-p-head" style={fitStyle('What you\nmight feel', 80)}>{'What you\nmight feel'}</p>
      <span className="ay-p-marker is-tape ay-p-feel__day">{`around day ${cycleDay}`}</span>
      {personal.length > 0 && (
        <section>
          <h3>From your check-ins</h3>
          <ul>
            {personal.map((m, k) => (
              <li key={m.id} className="is-mine" style={{ '--k': k }}>
                <span className="ay-p-feel__tag">{m.label}</span>
                <small><span className="ay-p-dots">{Array.from({ length: logged }, (_, d) => <i key={d} className={d < m.hits ? 'is-on' : ''} />)}</span>{`${m.hits} of your last ${logged} cycles`}</small>
              </li>
            ))}
          </ul>
        </section>
      )}
      {common.length > 0 && (
        <section>
          <h3>Common now</h3>
          <ul>{common.map((x, k) => <li key={x} style={{ '--k': personal.length + k }}><span className="ay-p-feel__tag">{x}</span></li>)}</ul>
        </section>
      )}
    </div>
  );
}

export function PickHead({ card }) {
  const label = String(card.title || '').trim();
  return (
    <div className="ay-p ay-p-pickhead" aria-hidden="true">
      <p className="ay-p-A ay-p-head" style={fitStyle('Today’s pick', 64)}>Today’s pick</p>
      {label && label.length <= 26 && <Marker className="is-tape ay-p-pickhead__why">{label.toLowerCase()}</Marker>}
    </div>
  );
}

export function CheckinHead({ card }) {
  const t0 = String(card.title || '').replace(/\s+today\?$/i, '?');
  const t = t0.length > 14 ? t0.replace(/^(\S+\s+\S+)\s/, '$1\n') : t0;
  return (
    <div className="ay-p ay-p-checkhead" aria-hidden="true">
      <p className="ay-p-A ay-p-head" style={fitStyle(t, 84)}>{t}</p>
    </div>
  );
}

export function RewardArt({ card }) {
  const r = card.reward || {};
  const steps = r.steps || [];
  const end = r.endsAt ? new Date(r.endsAt) : null;
  const left = Number.isFinite(card.endsIn) && card.endsIn >= 0 ? card.endsIn : null; // days, worked out from today in buildRundown
  const endDay = end && left != null ? end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase() : null;
  return (
    <div className="ay-p ay-p-reward" aria-hidden="true">
      <p className="ay-p-A ay-p-head" style={fitStyle('Free\nproduct', 104)}>{'Free\nproduct'}</p>
      <Marker className="ay-p-reward__note">{r.state === 'ready' ? 'it’s ready!' : left != null && left <= 7 ? (left === 0 ? 'last day!' : `only ${left} ${left === 1 ? 'day' : 'days'} left!`) : 'almost there!'}</Marker>
      <ul className="ay-p-steps">
        {steps.map((s, k) => (
          <li key={s.key} className={s.done ? 'is-done' : ''} style={{ '--k': k }}>
            <i>{s.done ? '✓' : k + 1}</i>
            <span>{s.label}{s.count && !s.done ? ` · ${s.count}` : ''}</span>
          </li>
        ))}
      </ul>
      {/* Dec 28 (Ameera: "give a deadline so it's more urgent"): the campaign's real end date, counted down. Without
          one set, the steps badge instead; ayna never invents a deadline. */}
      {left != null && endDay ? <Badge className="ay-p-reward__badge is-deadline" ring={`Ends ${endDay}`} center={left === 0 ? 'TODAY' : `${left}D`} />
        : r.total > 0 && <Badge className="ay-p-reward__badge" ring={`${r.done} of ${r.total} done`} center={`${r.done}/${r.total}`} />}
    </div>
  );
}

export function PostArt({ card }) {
  const q = String(card.title || '').replace(/^Your turn:\s*/i, '');
  return (
    <div className="ay-p ay-p-post" aria-hidden="true">
      <p className="ay-p-A ay-p-head" style={fitStyle('Your turn', 100)}>Your turn</p>
      <p className="ay-p-S ay-p-post__q">{q.charAt(0).toUpperCase() + q.slice(1)}</p>
    </div>
  );
}

/** The end: her week as a collectible card over a repeated "See you tomorrow". */
export function ClosingArt({ card }) {
  const week = card.week || [];
  const done = week.filter((w) => w.share != null);
  const best = done.length ? done.reduce((a, w) => (w.share > a.share ? w : a)) : null;
  const stats = [
    best && best.share > 0 ? ['Best day', new Date(`${best.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long' })] : null,
    card.monthPct != null ? ['This month', `${card.monthPct}%`] : null,
  ].filter(Boolean);
  return (
    <div className="ay-p ay-p-end" aria-hidden="true">
      {card.weekPct != null && (
        <Collectible
          card={card}
          label="Your week so far"
          big={<><CountUp to={card.weekPct} />%</>}
          bigText={`${card.weekPct}%`}
          compare={(
            <>
              <p className="ay-p-cc__sub">of your routine done</p>
              <ol className="ay-p-pies">
                {week.map((w, k) => (
                  <li key={w.day} style={{ '--k': k }}>
                    <i style={{ '--deg': `${w.share == null ? 0 : Math.round(w.share * 360)}deg` }} />
                    <span>{new Date(`${w.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'narrow' })}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          stats={stats}
        />
      )}
      <svg className="ay-p-smile" viewBox="0 0 100 100" focusable="false"><circle cx="50" cy="50" r="40" /><circle cx="37" cy="42" r="4.5" className="is-dot" /><circle cx="63" cy="42" r="4.5" className="is-dot" /><path d="M31 58 Q50 79 69 58" /></svg>
      <p className="ay-p-A ay-p-head" style={fitStyle('See you tomorrow', 60)}>See you tomorrow</p>
    </div>
  );
}

/* ---------- Interactive pieces (rendered in the card's action area) ---------- */

const CHECK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

/** Her day: Morning / Afternoon / Night, each step a pill that ticks it off (or back). */
export function RoutineBlocks({ routine, onToggle, onChange }) {
  const [kept, setKept] = useState(false);
  const label = routine.done >= routine.total ? 'all done!' : `${routine.done} of ${routine.total}!`;
  const order = routine.blocks.flatMap((b) => b.items.map((it) => it.key));
  return (
    <div className="ay-p-routine">
      <div className="ay-p-routine__head" aria-hidden="true">
        <p className="ay-p-A ay-p-head" style={fitStyle('Your day', 88)}>Your day</p>
        <Marker className="is-tape ay-p-routine__count">{label}</Marker>
      </div>
      {routine.weekPct != null && <p className="ay-p-routine__week"><b>{`${routine.weekPct}%`}</b> of your routine this week{routine.monthPct != null ? ` · ${routine.monthPct}% this month` : ''}</p>}
      {routine.blocks.map((b) => (
        <section key={b.name} className="ay-p-block" aria-label={b.name}>
          <h3 className="ay-p-M">{b.name.toLowerCase()}</h3>
          <ul>
            {b.items.map((it) => {
              const done = it.state === 'done';
              const k = order.indexOf(it.key);
              return (
                <li key={it.key} style={{ '--k': k }}>
                  <button type="button" className={`ay-p-pill${done ? ' is-done' : ''}`} aria-pressed={done} onClick={() => onToggle?.(it)} disabled={!onToggle || it.state === 'upcoming'}>
                    {done && CHECK}
                    <span>{it.title}</span>
                    {it.steps && <small>{`${FMT.steps(it.steps.now)} / ${FMT.steps(it.steps.goal)} steps`}</small>}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <div className="ay-p-routine__foot">
        {routine.nudge && !kept ? (
          <div className="ay-p-nudge">
            <p>{`${routine.nudge.title} skipped ${routine.nudge.days} of the last 7 days. Change it?`}</p>
            <span>
              {onChange && <button type="button" className="ay-p-mini is-ink" onClick={onChange}>Change it</button>}
              <button type="button" className="ay-p-mini" onClick={() => setKept(true)}>Keep it</button>
            </span>
          </div>
        ) : routine.blocks.some((b) => b.items.some((i) => i.steps)) ? <p className="ay-p-fine">Your walk ticks itself off at 7,000 steps.</p> : null}
      </div>
    </div>
  );
}

const PROMPTS = ['How I feel today', 'What’s helping', 'A question for everyone'];

/** Type a post right here. "Post" opens the Community composer with the text in it (moderation, posting without
 *  your name and the rules all live there). */
export function PostBox({ onPost, onSkip }) {
  const [text, setText] = useState('');
  return (
    <div className="ay-p-postbox">
      <label className="sr-only" htmlFor="ay-p-post">Write a post</label>
      <textarea id="ay-p-post" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type here…" rows={3} maxLength={2000} />
      <div className="ay-p-prompts" role="group" aria-label="Ideas">
        {PROMPTS.map((p) => <button key={p} type="button" className="ay-p-mini" onClick={() => setText((t) => (t.trim() ? t : `${p}: `))}>{p}</button>)}
      </div>
      <span className="ay-rd-actions is-stack">
        {onPost && <button type="button" className="ay-rd-primary" onClick={() => onPost(text.trim())}>{text.trim() ? 'Post' : 'Write a post'}</button>}
        <button type="button" className="ay-rd-link" onClick={onSkip}>Not today</button>
      </span>
    </div>
  );
}
