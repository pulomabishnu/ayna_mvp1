import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { checkinDaySet, dayLines, estimatedDaySet, legendFor, monthCells, monthComing, monthKey, periodDaySet, shiftMonth } from '../../health/monthCalendar.js';
import './metric-sheet.css';
import './month-sheet.css';
import { LOG_SAVED_EVENT, readLog, saveLogEntry, addDays, NOTE_MAX } from '../../health/dailyLog.js';
import { cyclePosition } from '../../components/rundown/buildRundown.js';
import { topSymptom, topSymptomLine } from '../../health/topSymptom.js';
import { announceLogChange } from '../../health/todayHelp.js';
import { haptic } from '../../utils/haptics.js';
import { trackLogPatch } from '../../utils/featureUsage.js';

/**
 * "Your month" (founder: a cute calendar, "only if it looks good and doesn't
 * make it too crowded, overstimulating or confusing"): a calm month grid in
 * the MetricSheet bottom sheet. One marker per day at most (period, estimated
 * period, checked in) plus today's ring; tap a day for one compact row;
 * up to 3 coming-up dates; one button, "Log today". Real data only
 * (monthCalendar.js); estimates always say "estimated".
 */
const at = (iso) => new Date(`${iso}T12:00:00Z`);
const fmt = (iso, o) => at(iso).toLocaleDateString('en-US', { timeZone: 'UTC', ...o });
const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MARK_WORDS = { period: 'period logged', estimated: 'period expected, estimated', checkin: 'checked in' };

const QUICK = [
  { id: 'mood', label: 'Mood', values: [1, 2, 3], options: ['Low', 'Okay', 'Good'] },
  { id: 'energy', label: 'Energy', values: [1, 2, 3], options: ['Low', 'Okay', 'Good'] },
  { id: 'pain', label: 'Pain', values: [0, 1, 2, 3], options: ['None', 'Mild', 'Medium', 'Bad'] },
  { id: 'sleep', label: 'Sleep', values: [1, 2, 3], options: ['Rough', 'Okay', 'Good'] },
  { id: 'skin', label: 'Skin', values: [1, 2, 3], options: ['Flared', 'Okay', 'Clear'] },
  { id: 'hair', label: 'Hair', values: [1, 2, 3], options: ['Shedding', 'Okay', 'Good'] },
];
const FLOWS = [['none', 'None'], ['spotting', 'Spotting'], ['light', 'Light'], ['medium', 'Medium'], ['heavy', 'Heavy']];

export default function MonthSheet({ today, rows = [], log: logProp = {}, cycle = null, estimate = null, coming = [], hormonalBC = false, onLog, onClose, onSaved = null, surface = 'app' }) {
  // Founder, Nov 11: the calendar is where she logs today AND her past periods, so ayna can
  // estimate her cycle even if she doesn't use another period app. Saves go to the same daily log.
  const [ownLog, setOwnLog] = useState(null);
  const log = ownLog || logProp;
  const [ym, setYm] = useState(() => monthKey(today));
  const [openCat, setOpenCat] = useState('period');
  // Today is picked to start, so logging today is one tap; tap any earlier day to log a past period.
  const [picked, setPicked] = useState(today);
  const sheetRef = useRef(null);
  const [opener] = useState(() => (typeof document !== 'undefined' ? document.activeElement : null));
  const close = () => {
    onClose();
    try { if (opener?.isConnected) opener.focus({ preventScroll: true }); } catch { /* gone */ }
  };
  useEffect(() => { sheetRef.current?.querySelector('.ay-msheet__close')?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab' || !sheetRef.current) return;
      const nodes = [...sheetRef.current.querySelectorAll('button, a[href], [tabindex="0"]')].filter((n) => !n.disabled);
      if (!nodes.length) return;
      if (e.shiftKey && document.activeElement === nodes[0]) { e.preventDefault(); nodes[nodes.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === nodes[nodes.length - 1]) { e.preventDefault(); nodes[0].focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const sets = useMemo(() => {
    const period = periodDaySet({ rows, log });
    return { period, checkin: checkinDaySet(log), estimated: estimatedDaySet(estimate, { today, periodLength: cycle?.periodLength, logged: period }) };
  }, [rows, log, estimate, cycle, today]);
  const cells = monthCells(ym, { today, ...sets });
  const legend = legendFor(cells, { hormonalBC });
  const soon = monthComing(coming, { hormonalBC });
  const hasCycle = sets.period.size > 0 || sets.estimated.size > 0;
  const pickedCell = cells.find((c) => c?.day === picked) || null;
  const lines = pickedCell ? dayLines(picked, { mark: pickedCell.mark, log, coming: soon, hormonalBC, today }) : [];
  const word = (m) => (hormonalBC ? MARK_WORDS[m].replace('period', 'bleed') : MARK_WORDS[m]);
  const monthName = fmt(`${ym}-01`, { month: 'long', year: 'numeric' });
  const go = (n) => { const next = shiftMonth(ym, n); setYm(next); setPicked(null); };
  const canLogPicked = Boolean(picked) && picked <= today;
  const pickedFlow = picked ? log?.[picked]?.flow || null : null;
  // Honest state (founder brief Nov 15): a quiet "Saved" line, or a plain failure if the phone refused it.
  const [saveNote, setSaveNote] = useState('');
  const noteTimer = useRef(0);
  const confirm = (field, want) => {
    let ok = false;
    try { ok = (readLog()?.[picked]?.[field] ?? null) === (want ?? null); } catch { ok = false; }
    setSaveNote(ok ? 'Saved' : "Couldn't save on this phone. Try again.");
    window.clearTimeout(noteTimer.current);
    if (ok) noteTimer.current = window.setTimeout(() => setSaveNote(''), 1800);
  };
  // A period log can move her next-period estimate: say exactly how (founder brief Nov 15, level 2).
  const nextDate = () => { try { const p = cyclePosition(readLog(), today); return p ? addDays(today, p.daysToNext) : null; } catch { return null; } };
  const setFlow = (v) => {
    if (!canLogPicked) return;
    const want = pickedFlow === v ? null : v;
    const was = nextDate();
    saveLogEntry(picked, { flow: want });
    trackLogPatch({ flow: want });
    confirm('flow', want);
    const now = nextDate();
    if (now && now !== was) {
      const f = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      setSaveNote(`Saved. Next period estimate: about ${f(now)}${was ? ` (was ${f(was)})` : ''}`);
      window.clearTimeout(noteTimer.current);
    }
    const next = readLog();
    setOwnLog(next);
    onSaved?.(next);
    try { window.dispatchEvent(new CustomEvent(LOG_SAVED_EVENT)); } catch { /* old browser */ }
  };
  const saveField = (id, v) => {
    if (!canLogPicked) return;
    saveLogEntry(picked, { [id]: v });
    trackLogPatch({ [id]: v });
    confirm(id, v);
    haptic(v == null ? 'light' : 'selection');
    announceLogChange(picked);
    const next = readLog();
    setOwnLog(next);
    onSaved?.(next);
    try { window.dispatchEvent(new CustomEvent(LOG_SAVED_EVENT)); } catch { /* old browser */ }
  };
  const periodWord = hormonalBC ? 'Bleeding' : 'Period';

  let frame = null;
  const body = () => (
    <div className={`ay-msheet-layer is-${surface}`} style={frame || undefined}>
      <div className="ay-msheet-dim" aria-hidden="true" onClick={close} />
      <section ref={sheetRef} className="ay-msheet ay-mcal" role="dialog" aria-modal="true" aria-labelledby="ay-mcal-h">
        <span className="ay-msheet__grab" aria-hidden="true" />
        <header className="ay-msheet__head">
          <h2 id="ay-mcal-h">Your month</h2>
          <button type="button" className="ay-msheet__close" aria-label="Close your month" onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </header>

        <div className="ay-mcal__nav">
          <button type="button" className="ay-mcal__arrow" aria-label="Previous month" onClick={() => go(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg></button>
          <p className="ay-mcal__month" aria-live="polite">{monthName}</p>
          <button type="button" className="ay-mcal__arrow" aria-label="Next month" onClick={() => go(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></button>
        </div>

        <div className="ay-mcal__cal">
          <div className="ay-mcal__wk" aria-hidden="true">{WEEK.map((w) => <span key={w}>{w[0]}</span>)}</div>
          <div className="ay-mcal__grid" role="group" aria-label={monthName}>
            {cells.map((c, i) => (c ? (
              <button key={c.day} type="button" aria-pressed={picked === c.day}
                className={`ay-mcal__day${c.mark ? ` is-${c.mark}` : ''}${c.today ? ' is-today' : ''}${picked === c.day ? ' is-picked' : ''}`}
                aria-label={`${fmt(c.day, { weekday: 'long', month: 'long', day: 'numeric' })}${c.today ? ', today' : ''}${c.mark ? `, ${word(c.mark)}` : ''}`}
                onClick={() => setPicked((p) => (p === c.day ? null : c.day))}>
                <span className="ay-mcal__n" aria-hidden="true">{c.n}</span>
              </button>
            ) : <span key={`b${i}`} aria-hidden="true" />))}
          </div>
          {legend.length > 0 && (
            <ul className="ay-mcal__legend" aria-label="Key">
              {legend.map((l) => <li key={l.id} className={`is-${l.id}`}><i aria-hidden="true" />{l.label}</li>)}
            </ul>
          )}
        </div>

        {pickedCell && (
          <div className="ay-mcal__picked" aria-live="polite">
            <p className="ay-mcal__pday">{pickedCell.today ? 'Today' : fmt(picked, { weekday: 'short', month: 'short', day: 'numeric' })}</p>
            {lines.filter((l) => !(canLogPicked && /logged$/.test(l))).map((l) => (canLogPicked ? l.replace(/(, )?Flow [a-z]+/i, '').replace(/^Checked in: ?$/, '') : l)).filter(Boolean).map((l) => <p key={l} className="ay-mcal__pline">{l}</p>)}
            {/* Nov 16 (founder: "like Apple Health, all the categories, tap one and log"): one grouped list, a row per
                category with what's logged on the right; tapping a row opens its choices right under it. */}
            {canLogPicked && <ul className="ay-mcal__cats">
              <li className={`ay-mcal__cat${openCat === 'period' ? ' is-open' : ''}`}>
                <button type="button" className="ay-mcal__catrow" aria-expanded={openCat === 'period'} aria-controls="ay-mcal-cat-period" onClick={() => setOpenCat(openCat === 'period' ? '' : 'period')}>
                  <i aria-hidden="true" className="is-period" /><b>{periodWord}</b><span>{(FLOWS.find(([v]) => v === pickedFlow) || [])[1] || 'Add'}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </button>
                <div id="ay-mcal-cat-period" className="ay-mcal__flow" role="group" hidden={openCat !== 'period'} aria-label={`${periodWord} on ${pickedCell.today ? 'today' : fmt(picked, { month: 'long', day: 'numeric' })}`}>
                  <div className="ay-mcal__chips">
                    {FLOWS.map(([v, label]) => <button key={v} type="button" className="ay-mcal__chip" aria-pressed={pickedFlow === v} onClick={() => setFlow(v)}>{label}</button>)}
                  </div>
                </div>
              </li>
              {QUICK.map((q) => {
                const cur = log?.[picked]?.[q.id];
                const curLabel = q.values.includes(cur) ? q.options[q.values.indexOf(cur)] : 'Add';
                return <li key={q.id} className={`ay-mcal__cat${openCat === q.id ? ' is-open' : ''}`}>
                  <button type="button" className="ay-mcal__catrow" aria-expanded={openCat === q.id} aria-controls={`ay-mcal-cat-${q.id}`} onClick={() => setOpenCat(openCat === q.id ? '' : q.id)}>
                    <i aria-hidden="true" className={`is-${q.id}`} /><b>{q.label}</b><span>{curLabel}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                  </button>
                  <div id={`ay-mcal-cat-${q.id}`} className="ay-mcal__flow ay-mcal__quick" role="radiogroup" aria-label={q.label} hidden={openCat !== q.id}>
                    <div className="ay-mcal__seg">
                      {q.values.map((v, i) => {
                        const on = cur === v;
                        return <button key={v} type="button" role="radio" aria-checked={on} className={on ? 'is-on' : undefined} onClick={() => saveField(q.id, on ? null : v)}>{q.options[i]}</button>;
                      })}
                    </div>
                  </div>
                </li>;
              })}
              <li className={`ay-mcal__cat${openCat === 'note' ? ' is-open' : ''}`}>
                <button type="button" className="ay-mcal__catrow" aria-expanded={openCat === 'note'} aria-controls="ay-mcal-cat-note" onClick={() => setOpenCat(openCat === 'note' ? '' : 'note')}>
                  <b>Note</b><span>{log?.[picked]?.note ? 'Written' : 'Add'}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </button>
                <div id="ay-mcal-cat-note" className="ay-mcal__flow" hidden={openCat !== 'note'}>
                  <textarea className="ay-mcal__note" rows={3} maxLength={NOTE_MAX} aria-label="Note for this day" placeholder="Anything else today? Only you can see this." key={`${picked}:${log?.[picked]?.note || ''}`} defaultValue={log?.[picked]?.note || ''}
                    onBlur={(e) => { const v = e.target.value.trim(); if (v !== (log?.[picked]?.note || '')) saveField('note', v || null); }} />
                </div>
              </li>
              {/* Nov 16 (founder): the full symptom log is the last row here, not a button at the bottom of the sheet. */}
              {onLog && <li className="ay-mcal__cat"><button type="button" className="ay-mcal__catrow" onClick={() => { onClose(); onLog(); }}>
                <i aria-hidden="true" className="is-more" /><b>Other symptoms</b><span>Add</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button></li>}
            </ul>}
            {canLogPicked && <p className={`ay-mcal__saved${saveNote.startsWith("Couldn't") ? ' is-error' : ''}`} role="status">{saveNote}</p>}
            {/* Photos wait for update #1 after the App Store release (founder, Nov 16). */}
          </div>
        )}

        {!estimate && <p className="ay-mcal__empty">{hasCycle ? 'Log the first day of your last 3 periods and ayna estimates your next one.' : "Tap the first day of your last period and pick a flow. Log your last 3 and ayna estimates your next one, even if you don't use another period app."}</p>}

        {/* UCLA focus group 10/1: "top symptom this month". From her own log only. */}
        {topSymptom(log, today) && (
          <p className="ay-mcal__top"><small>Your top symptom this month</small><b>{topSymptomLine(topSymptom(log, today))}</b></p>
        )}

        {soon.length > 0 && (
          <section className="ay-mcal__soon" aria-labelledby="ay-mcal-soon">
            <h3 id="ay-mcal-soon">Coming up</h3>
            <ol>
              {soon.map((c) => (
                <li key={`${c.day}-${c.title}`}>
                  <span className="ay-mcal__date" aria-hidden="true"><b>{at(c.day).getUTCDate()}</b><small>{c.day === today ? 'Today' : fmt(c.day, { weekday: 'short' })}</small></span>
                  <span className="ay-mcal__stext"><span className="sr-only">{fmt(c.day, { weekday: 'long', month: 'long', day: 'numeric' })}: </span>{c.title}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

      </section>
    </div>
  );
  if (typeof document === 'undefined') return body();
  const host = (surface === 'web' ? document.querySelector('.app-container') : document.querySelector('.ayna-mobile')) || document.body;
  // In the app preview on a computer the app is a phone-sized frame: keep the sheet inside it (as MetricSheet).
  if (surface !== 'web' && host !== document.body) {
    const r = host.getBoundingClientRect();
    if (r.width && r.width < window.innerWidth - 1) frame = { left: `${r.left}px`, width: `${r.width}px`, right: 'auto' };
  }
  return createPortal(body(), host);
}
