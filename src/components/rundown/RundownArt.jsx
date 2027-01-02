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

const OPEN_LABEL = { checkin: 'Check-in', routine: 'Your day', routine_empty: 'Your day', period: 'Your cycle', cycle: 'Your cycle', feel: 'What you might feel', sleep: 'Last night', signal: 'Your body', match: 'Today\u2019s pick', post: 'Your turn', reward: 'Free product', steps: 'Your steps' };

export function OpeningArt({ card, list, content, name = '' }) {
  const d = dateOf(card.key);
  if (!d) return null;
  const chip = phaseChip(list);
  const hour = new Date().getHours();
  // Dec 30: what's in today's rundown, in order, so the opening says what she's about to see (it was an empty gap).
  const inside = [...new Set((list || []).map((c) => (c.category === 'safety' ? 'Something to act on' : OPEN_LABEL[c.kind] || null)).filter(Boolean))].slice(0, 5);
  // Dec 31 huddle (Eliz: "what if it says their name"): her first name, when the account has one.
  const hello = `${hour < 5 ? 'Hello' : hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'}${name ? `, ${name}` : ''}`;
  return (
    <div className="ay-p ay-p-open" aria-hidden="true">
      <p className="ay-p-eyebrow">{`${d.toLocaleDateString('en-US', { weekday: 'long' })} · ${d.toLocaleDateString('en-US', { month: 'long' })}`}</p>
      <div className="ay-p-open__date">
        <b className="ay-p-A" style={fitStyle(String(d.getDate()), 400, 0.96)}>{d.getDate()}</b>
        {chip && <span className="ay-p-tag is-ink is-tilt-r">{chip}</span>}
        <Marker className="is-tape">{hello}</Marker>
      </div>
      {inside.length > 1 && (
        <ol className="ay-p-open__list">
          {inside.map((label, k) => <li key={label}><b>{k + 1}</b><span>{label}</span></li>)}
        </ol>
      )}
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
  // Dec 31 huddle (Puloma, 42 days since her last period: "instead of 42 ... it can say luteal phase"): with no
  // phase estimate (a cycle past her usual length) the headline is "Your cycle", not a giant day number twice.
  const term = p ? p.term : 'Your cycle';
  const over = card.cycleDay > len;
  const win = card.phase || {};
  const ovDay = win.windowEnd ? Math.round((win.windowStart + win.windowEnd) / 2) : null;
  return (
    <figure className="ay-p ay-p-phase" role="img" aria-label={`Cycle day ${card.cycleDay} of about ${len}.${p ? ` ${p.term} ${card.phase.id === 'ovulation' ? 'window' : 'phase'}, an estimate.` : ''}`}>
      <div className="ay-p-phase__name" aria-hidden="true">
        {p && <span className="ay-p-A ay-p-phase__pre">{card.phase.id === 'period' ? 'You’re on your' : card.phase.id === 'ovulation' ? 'You may be in your' : 'You’re in your'}</span>}
        <b className="ay-p-A" style={fitStyle(term, 132)}>{term}</b>
        {p && card.phase.id !== 'period' && <span className="ay-p-A ay-p-phase__pre">{card.phase.id === 'ovulation' ? 'window' : 'phase'}</span>}
        {/* Jan 1 (audit): ovulation is a range of days in phase.js, never one day, so the page shows the range. */}
        {card.phase?.id === 'ovulation' && win.windowStart && <span className="ay-p-phase__range">{`About day ${win.windowStart} to day ${win.windowEnd}`}</span>}
        {card.dayText && <span className="ay-p-phase__daytxt">{card.dayText}</span>}
      </div>
      {/* Dec 30 (Ameera: "more visuals than words"; Mobbin, iOS: Clue and Stardust both show the cycle as a ring with
          the number in the middle): one dot per day around a ring, period days pink, today the big one. */}
      <div className="ay-p-cycle" aria-hidden="true" style={{ '--n': len }}>
        <div className="ay-p-cycle__mid"><small>{over ? 'Day' : p && card.phase.id !== 'period' ? p.term : 'Day'}</small><b className="ay-p-A">{card.cycleDay}</b><span>{over ? 'of this cycle' : p && card.phase.id !== 'period' ? `day of about ${len}` : `of about ${len}`}</span></div>
        <ol>
          {Array.from({ length: len }, (_, i) => {
            const day = i + 1;
            const cls = [(day === card.cycleDay || (over && day === len)) && 'is-today', day <= (card.periodLength || 0) && 'is-period', win.windowStart && day >= win.windowStart && day <= win.windowEnd && 'is-window', day < card.cycleDay && 'is-past'].filter(Boolean).join(' ');
            return <li key={day} className={cls} style={{ '--k': i }} />;
          })}
        </ol>
        <p>
          {card.phase?.id !== 'period' && <span>Period</span>}
          {ovDay && <span style={{ left: `${((ovDay - 0.5) / len) * 100}%` }}>Ovulation</span>}
          <span style={{ left: `${((card.cycleDay - 0.5) / len) * 100}%` }}>Today</span>
        </p>
      </div>
      {/* Jan 1 (Ameera: "make sure everything is clear, like what it means"): what the dots on the ring are. */}
      <ul className="ay-p-cyclekey" aria-hidden="true">
        {(card.periodLength || 0) > 0 && <li className="is-period"><i />Period</li>}
        {win.windowStart && <li className="is-window"><i />Possible ovulation</li>}
        <li className="is-today"><i />Today</li>
      </ul>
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

/**
 * The care page's picture (Dec 30, Ameera: "fix this", the page was words on the left and an empty middle). The same
 * soft rings as the check-ins and the opening. When the card is about days she logged, the number of days sits in the
 * rings; otherwise a plain care mark. Decorative: the sentence under it carries the words.
 */
export function CareHero({ card }) {
  const b = card.item?.basis;
  const days = b?.kind === 'pattern' && Array.isArray(b.days) && b.days.length ? b.days.length : null;
  return (
    <span className="ay-p-carehero" aria-hidden="true">
      {days ? <><b className="ay-p-A">{days}</b><small>{days === 1 ? 'day' : 'days'}</small></> : <svg viewBox="0 0 24 24" focusable="false"><path d="M12 5.5v13M5.5 12h13" /></svg>}
    </span>
  );
}

/** Under her phase: what's common now, and a badge when her period is close. */
export function PhaseFoot({ left, points }) {
  return (
    <div className="ay-p-phasefoot">
      {points}
      {/* Dec 30: a straight pill she can read at a glance (it was a round stamp with the words running in a circle). */}
      {left && <span className="ay-p-phase__next"><b>{left}</b>{`${left === 1 ? 'day' : 'days'} until your period`}</span>}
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
                <small><span className="ay-p-dots">{Array.from({ length: logged }, (_, d) => <i key={d} className={d < m.hits ? 'is-on' : ''} />)}</span>{`${m.hits} of ${logged} cycles`}</small>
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
      {label && label.length > 26 && <p className="ay-p-pickhead__line">{label}</p>}
    </div>
  );
}

export function CheckinHead({ card }) {
  const t0 = String(card.title || '').replace(/\s+today\?$/i, '?');
  const t = t0.length > 14 ? t0.replace(/^(\S+\s+\S+)\s/, '$1\n') : t0;
  return (
    <div className="ay-p ay-p-checkhead" aria-hidden="true">
      <p className="ay-p-A ay-p-head" style={fitStyle(t, 84)}>{t}</p>
      {card.sleepLog && <Marker className="is-tape">no watch needed</Marker>}
      {/* Dec 30: her last 7 days of this answer, as one soft shape with a dot per day (bigger = more). Hidden when
          she has logged none of them, and on the sleep log (the time tiles sit there). */}
      {!card.sleepLog && Array.isArray(card.week) && card.week.some((w) => w.level != null) && (
        <div className="ay-p-week">
          <p className="ay-p-week__h">Your last 7 days</p>
          <ol>
            {card.week.map((w, k) => (
              <li key={w.day} className={w.level == null ? 'is-none' : ''} style={{ '--k': k, '--lv': w.level == null ? 0 : w.level }}>
                <i />
                <span>{new Date(`${w.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'narrow' })}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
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
      <Marker className="ay-p-reward__note">{r.state === 'ready' ? 'It’s ready' : left != null && left <= 7 ? (left === 0 ? 'Last day' : `Only ${left} ${left === 1 ? 'day' : 'days'} left`) : 'Almost there'}</Marker>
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
    best && best.share > 0 ? ['Best day this week', new Date(`${best.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })] : null,
    card.monthPct != null ? ['Routine done this month', `${card.monthPct}%`] : null,
  ].filter(Boolean);
  // Dec 30: her log streak and the last 7 days (only once she has logged something: nothing to show is not a zero).
  const sk = card.streak && Array.isArray(card.streak.week) ? card.streak : null;
  const logged = sk ? sk.week.filter((w) => w.on).length : 0;
  return (
    // Dec 29: a big "0%" on her week reads as failing (INSEAD: don't highlight a broken streak). The week card only shows
    // once she has done something this week.
    <div className={`ay-p ay-p-end${!(card.weekPct > 0) ? ' is-solo' : ''}`} aria-hidden="true">
      {card.weekPct > 0 && (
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
                    <i style={{ '--deg': `${w.share == null ? 0 : Math.round(w.share * 360)}deg`, '--lv': w.share == null ? 0 : w.share }} />
                    <span>{new Date(`${w.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'narrow' })}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          stats={stats}
        />
      )}
      {/* Dec 31 huddle (Puloma: "get rid of the smiley face at the top"): removed. */}
      <p className="ay-p-A ay-p-head" style={fitStyle('See you tomorrow', 60)}>See you tomorrow</p>
      {logged > 0 && (
        <div className="ay-p-streak">
          <p className="ay-p-streak__n"><b className="ay-p-A">{sk.days > 1 ? sk.days : logged}</b><span>{sk.days > 1 ? 'days in a row' : `of the last 7 days logged`}</span></p>
          <ol className="ay-p-streak__week">
            {sk.week.map((w, k) => (
              <li key={w.day} className={`${w.on ? 'is-on' : ''}${w.today ? ' is-today' : ''}`} style={{ '--k': k }}>
                <i />
                <span>{new Date(`${w.day}T12:00:00`).toLocaleDateString('en-US', { weekday: 'narrow' })}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

/* ---------- Interactive pieces (rendered in the card's action area) ---------- */

const CHECK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

/** Her day: Morning / Afternoon / Night, each step a pill that ticks it off (or back). */
export function RoutineBlocks({ routine, onToggle, onChange }) {
  const [kept, setKept] = useState(false);
  const label = routine.done >= routine.total ? 'All done' : `${routine.done} of ${routine.total}`;
  const order = routine.blocks.flatMap((b) => b.items.map((it) => it.key));
  return (
    <div className="ay-p-routine">
      <div className="ay-p-routine__head" aria-hidden="true">
        <p className="ay-p-A ay-p-head" style={fitStyle('Your day', 88)}>Your day</p>
        <Marker className="is-tape ay-p-routine__count">{label}</Marker>
        {/* Dec 30 (her Mobbin board, Calm Sleep "Tasks completed"): one bar that fills as she ticks things off. */}
        <span className="ay-p-routine__bar"><i style={{ width: `${routine.total ? Math.round((routine.done / routine.total) * 100) : 0}%` }} /></span>
      </div>
      {/* Dec 31 huddle (Puloma: "make it more obvious what this means ... add a little more text"). */}
      {routine.weekPct > 0 && <p className="ay-p-routine__week">You’ve done <b>{`${routine.weekPct}%`}</b> of your routine this week{routine.monthPct != null ? <> and <b>{`${routine.monthPct}%`}</b> this month</> : ''}.</p>}
      {routine.pattern && (
        <p className="ay-p-routine__pattern">
          <span aria-hidden="true">{routine.pattern.days.map((d, k) => <i key={k} className={k === routine.pattern.index ? 'is-it' : ''} style={{ '--lv': d.share == null ? 0 : d.share }}><b />{d.label}</i>)}</span>
          {routine.pattern.line}
        </p>
      )}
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

/** Type a post right here and post it, without leaving the rundown (Dec 27 sync; iOS Update #2). Ideas come
 *  from her own day (card.prompts). Posts without her name unless she turns that off. If it can't post here
 *  (signed out, no Community profile yet), "Finish in Community" opens the composer with her words in it. */
export function PostBox({ prompts, onPost, onOpen, onSkip }) {
  const [text, setText] = useState('');
  // Dec 30 (Ameera: "don't make post without my name the default"): her name by default; she can tick the box.
  const [anon, setAnon] = useState(false);
  const [state, setState] = useState({ k: 'idle' });
  const ideas = (prompts && prompts.length ? prompts : PROMPTS).slice(0, 3);
  const ready = text.trim().length >= 3;
  const send = async () => {
    if (!ready || state.k === 'busy') return;
    if (!onPost) { onOpen?.(text.trim()); return; }
    setState({ k: 'busy' });
    let r = null;
    try { r = await onPost(text.trim(), { anonymous: anon }); } catch { r = { ok: false, reason: 'failed' }; }
    if (r?.ok) setState({ k: 'done' });
    else setState({ k: 'err', reason: r?.reason || 'failed', msg: r?.message || '' });
  };
  if (state.k === 'done') {
    return (
      <div className="ay-p-postbox is-done" role="status">
        <p className="ay-p-posted"><span className="ay-p-posted__tick" aria-hidden="true">{CHECK}</span>Posted{anon ? ' without your name' : ''}.</p>
        <p className="ay-p-fine">You’ll get a notification when someone replies.</p>
        <span className="ay-rd-actions is-stack"><button type="button" className="ay-rd-primary" onClick={onSkip}>Next</button></span>
      </div>
    );
  }
  const errText = state.k !== 'err' ? '' : state.reason === 'rules' ? 'Part of this breaks the community rules. Change it and try again.'
    : state.reason === 'signed_out' || state.reason === 'no_profile' ? 'Finish posting in Community. Your words come with you.'
    : state.msg || 'That didn’t post. Try again.';
  const toCommunity = state.k === 'err' && (state.reason === 'signed_out' || state.reason === 'no_profile');
  return (
    <div className="ay-p-postbox">
      <div className="ay-p-prompts" role="group" aria-label="Ideas to start with">
        {ideas.map((p) => <button key={p} type="button" className="ay-p-mini" onClick={() => setText((t) => (t.trim() ? t : `${p} `))}>{p}</button>)}
      </div>
      {/* Dec 31 huddle (Puloma, Eliz: "make it more obvious that it's getting posted on the community"). */}
      <label className="sr-only" htmlFor="ay-p-post">Write a post</label>
      <textarea id="ay-p-post" value={text} onChange={(e) => { setText(e.target.value); if (state.k === 'err') setState({ k: 'idle' }); }} placeholder="Type here…" rows={3} maxLength={2000} />
      <p className="ay-p-where"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="9" cy="9" r="3.2" /><circle cx="16.5" cy="10" r="2.6" /><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.600 5.500 4.600M14.500 14.600c2.600-.300 4.700 1 5.500 3.900" /></svg>Everyone in the ayna Community can read this</p>
      <label className="ay-p-anon"><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} /><span>Post without my name</span></label>
      {errText && <p className="ay-p-err" role="alert">{errText}</p>}
      <span className="ay-rd-actions is-stack">
        {toCommunity && onOpen
          ? <button type="button" className="ay-rd-primary" onClick={() => onOpen(text.trim())}>Finish in Community</button>
          : <button type="button" className="ay-rd-primary" disabled={!ready || state.k === 'busy'} onClick={send}>{state.k === 'busy' ? 'Posting…' : 'Post to Community'}</button>}
        <button type="button" className="ay-rd-link" onClick={onSkip}>Not today</button>
      </span>
    </div>
  );
}

/* ---------- Every other card gets a poster too (Dec 29, Ameera: "make sure ur not leaving out any cards, all of
   them should have a design"). One short condensed headline, one picture of the card's own data, one marker.
   The h2 under it carries the words, so everything here is decoration (aria-hidden). ---------- */

const HEAD_BY_KICKER = {
  'From your check-ins': null, 'A pattern in your logs': 'A pattern', 'Your cycle': 'Your cycle', 'Your routine': 'Your routine',
  'Your plan today': 'Today', 'Something to know': 'Good to know', 'Something you tried': 'Did it help?', 'Your week': 'Your week',
  'Putting it together': 'Together', 'Since yesterday': 'Since yesterday', 'Your steps': 'Steps', 'Your period': 'Period',
  Community: 'Community', 'New in Community': 'Community', 'You saved this': 'Saved', 'New for your ecosystem': 'Goes with it',
};
const FIELD_HEAD = { mood: 'Mood', energy: 'Energy', sleep: 'Sleep', pain: 'Pain', pms: 'PMS', skin: 'Skin', hair: 'Hair', flow: 'Flow' };

/** The headline word for any card without its own poster. */
function infoHead(card) {
  if (card.kind === 'period') return card.day ? `Day ${card.day}` : 'Period';
  if (card.kind === 'steps') return 'Steps';
  if (card.kind === 'delta') return 'Since yesterday';
  if (card.kind === 'together') return 'Together';
  if (card.kind === 'community') return 'Community';
  if (card.kind === 'followup') return 'Did it help?';
  if (card.kind === 'read') return 'Good to know';
  if (card.kind === 'stat') return 'Your week';
  if (card.kind === 'routine_empty') return 'Your day';
  if (card.kicker === 'From your check-ins') return FIELD_HEAD[card.topic] || 'Your check-ins';
  return HEAD_BY_KICKER[card.kicker] || String(card.kicker || 'Today').replace(/^Your /, '');
}

const ARROW = { up: '\u2191', down: '\u2193', flat: '\u2192' };

export function InfoArt({ card }) {
  const head = infoHead(card);
  let pic = null; let mark = null;
  if (card.kind === 'period' && card.day) {
    const usual = Math.min(10, Math.max(card.usual || 5, card.day));
    pic = <span className="ay-p-drops">{Array.from({ length: usual }, (_, k) => <i key={k} className={k < card.day ? 'is-on' : ''} />)}</span>;
    mark = card.left > 1 ? `about ${card.left} days left` : card.left === 1 ? 'maybe the last day' : card.usual ? `your usual is ${card.usual} days` : null;
  } else if (card.kind === 'steps' && Array.isArray(card.week)) {
    const vals = card.week.map((d) => (typeof d === 'number' ? d : d?.value));
    const max = Math.max(1, card.usual || 0, ...vals.filter((v) => v != null));
    const yi = vals.length - 2;
    pic = (
      <span className="ay-p-bars">
        {card.usual ? <i className="ay-p-bars__usual" style={{ bottom: `${(card.usual / max) * 100}%` }} /> : null}
        {card.week.map((d, k) => {
          const v = vals[k];
          return <span key={k} className={`ay-p-bars__b${k === yi ? ' is-y' : ''}${v == null ? ' is-none' : ''}`}><em>{v == null ? '' : v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k` : String(v)}</em><b style={{ height: `${v == null ? 4 : Math.max(6, (v / max) * 100)}%` }} /><small>{typeof d === 'object' && d?.label ? d.label.slice(0, 1) : ''}</small></span>;
        })}
      </span>
    );
    const y = vals[yi];
    mark = y != null ? `${FMT.steps(y)} yesterday` : null;
  } else if (card.kind === 'delta' && card.deltas?.length) {
    pic = <span className="ay-p-pills">{card.deltas.slice(0, 3).map((r, k) => <span key={r.id || k} className={`ay-p-tag${k % 2 ? ' is-tilt-r' : ' is-tilt'}${k === 0 ? ' is-ink' : ''}`}>{`${r.label} ${ARROW[r.dir] || ''} ${r.change}`}</span>)}</span>;
  } else if (card.kind === 'together' && card.links?.length) {
    pic = (
      <span className="ay-p-chain">
        {card.links.map((l, k) => <span key={l.k} className="ay-p-chain__i">{k > 0 && <em aria-hidden="true">+</em>}<span className={`ay-p-tag${k === 0 ? ' is-ink' : ''}`}><b>{l.k}</b>{` ${l.v}`}</span></span>)}
      </span>
    );
    mark = 'often go together';
  } else if (card.kind === 'community') {
    const n = card.communityItem?.count;
    pic = (
      <span className="ay-p-bubble">
        {n ? <Badge ring="people talking" center={String(n)} className="is-sm" /> : null}
        <span className="ay-p-bubble__q ay-p-S">{card.body || card.communityItem?.title}</span>
      </span>
    );
  } else if (card.kind === 'stat') {
    const n = Number(String(card.title || '').match(/\d+/)?.[0]);
    if (Number.isFinite(n)) {
      pic = <span className="ay-p-week">{Array.from({ length: 7 }, (_, k) => <i key={k} className={k < n ? 'is-on' : ''} />)}</span>;
      mark = `${n} of 7 days`;
    }
  } else if (card.kind === 'routine_empty') {
    pic = <span className="ay-p-pills">{['Morning', 'Afternoon', 'Night'].map((b, k) => <span key={b} className={`ay-p-tag${k === 0 ? ' is-ink' : ''}`}>{b}</span>)}</span>;
    mark = 'about 2 minutes';
  } else if (card.kind === 'read') {
    mark = '1 minute read';
  } else if (card.kicker === 'From your check-ins' && FIELD_HEAD[card.topic]) {
    mark = 'from your check-ins';
  } else if (card.kicker === 'A pattern in your logs' || card.kind === 'followup') {
    mark = card.kind === 'followup' ? 'tell ayna' : 'from your logs';
  }
  // The bars are a picture; screen readers get every day as text (as the old chart did).
  const srSteps = card.kind === 'steps' && Array.isArray(card.week) && typeof card.week[0] === 'object' ? (
    <ul className="sr-only">
      {card.week.map((d) => <li key={d.day || d.label}>{d.today ? 'Today so far' : d.label}: {d.value == null ? 'no data' : `${FMT.steps(d.value)} steps`}</li>)}
      {card.usual != null && <li>Your usual: about {FMT.steps(card.usual)} steps a day</li>}
    </ul>
  ) : null;
  return (
    <>
      <div className={`ay-p ay-p-info is-${card.kind}`} aria-hidden="true">
        <p className="ay-p-A ay-p-head" style={fitStyle(head, 96)}>{head}</p>
        {pic}
        {mark && <Marker className="is-tape">{mark}</Marker>}
      </div>
      {srSteps}
    </>
  );
}


/** Last night without a watch (Dec 27 sync; the Dec 28 mockup): bedtime and wake-up as two tiles. Saves as soon as
 *  both are real times; the line under them says how long that was. */
export function SleepLog({ initial, onSave }) {
  const [bed, setBed] = useState(initial?.bed || '23:00');
  const [wake, setWake] = useState(initial?.wake || '07:00');
  const [res, setRes] = useState(initial?.minutes ? { ok: true, minutes: initial.minutes } : null);
  const set = (k, v) => {
    const next = { bed, wake, [k]: v };
    if (k === 'bed') setBed(v); else setWake(v);
    setRes(onSave ? onSave(next.bed, next.wake) : null);
  };
  const mins = res?.ok ? res.minutes : null;
  return (
    <div className="ay-p-sleeplog">
      <div className="ay-p-sleeplog__tiles">
        <label><span>Bedtime</span><input type="time" value={bed} onChange={(e) => set('bed', e.target.value)} /></label>
        <label><span>Woke up</span><input type="time" value={wake} onChange={(e) => set('wake', e.target.value)} /></label>
      </div>
      <p className="ay-p-fine" role="status">{res?.error ? res.error : mins ? `About ${Math.floor(mins / 60)}h ${mins % 60}m \u00b7 saved, you can change it` : 'Set both and ayna works out the hours.'}</p>
    </div>
  );
}
