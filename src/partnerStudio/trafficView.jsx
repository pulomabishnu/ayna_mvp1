/* ayna site traffic (team sync, Nov 29): platform-wide visitors, so brands see the
   audience ayna brings. Real PostHog totals; no brand split and no people.
   Follows the time period filter: a month shows that month's numbers. */
import React from 'react';
import { InfoTip } from './ui.jsx';
import { DEF } from './engine/definitions.js';

const MONTH = (m) => new Date(`${m}-15T12:00:00`).toLocaleDateString('en-US', { month: 'short' });
const day = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const n = (v) => (v == null ? '–' : Number(v).toLocaleString('en-US'));

export function TrafficStrip({ traffic, period, className = 'b-12' }) {
  if (!traffic?.people) return null;
  const months = traffic.months || [];
  const focus = traffic.focus ? months.find((m) => m.month === traffic.focus) : null;
  const shown = focus || traffic;
  const max = Math.max(1, ...months.map((m) => m.people));
  const i = focus ? months.indexOf(focus) : months.length - 1;
  const cur = months[i];
  const prev = months[i - 1];
  const trend = cur && prev && !prev.partial ? `${MONTH(cur.month)}${cur.partial ? ' (to Nov 27)' : ''}: ${n(cur.people)} people, ${cur.people >= prev.people ? `${(cur.people / prev.people).toFixed(1)}x` : `${Math.round((cur.people / prev.people) * 100)}% of`} ${MONTH(prev.month)}.` : '';
  return (
    <section className={`ps-card ps-tile ps-traffic ${className}`} aria-labelledby="ps-traffic-h">
      <div className="ps-tile-head">
        <h2 id="ps-traffic-h" className="ps-tile-title">ayna site traffic <InfoTip text={DEF.traffic} /></h2>
        <span className="ps-small ps-muted">{focus ? period?.short || MONTH(focus.month) : `${day(traffic.from)} to ${day(traffic.to)}`} · all of ayna, not just your brand</span>
      </div>
      <div className="ps-traffic-body">
        <div className="ps-traffic-kpis">
          <div><span className="ps-num">{n(shown.people)}</span><small>people visited ayna</small></div>
          <div><span className="ps-num">{n(shown.pageviews)}</span><small>website page views</small></div>
          <div><span className="ps-num">{n(shown.openers)}</span><small>people viewed a product</small></div>
        </div>
        <div className="ps-traffic-bars" role="img" aria-label={`People per month: ${months.map((m) => `${MONTH(m.month)} ${m.people}${m.partial ? ' (partial month)' : ''}`).join(', ')}`}>
          {months.map((m) => (
            <div key={m.month} className={`ps-traffic-bar${m.partial && m === months[0] ? ' is-partial' : ''}${focus && m !== focus ? ' is-dim' : ''}`} title={`${MONTH(m.month)}: ${n(m.people)} people, ${n(m.pageviews)} page views${m.partial ? ' (partial month)' : ''}`}>
              <span className="ps-traffic-val">{n(m.people)}</span>
              <span className="ps-traffic-fill" style={{ height: `${Math.max(4, (m.people / max) * 100)}%` }} />
              <span className="ps-traffic-lab">{MONTH(m.month)}{m.partial ? '*' : ''}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="ps-small ps-muted">People per month. {trend} *Partial month: Aug starts Aug 29, Nov ends Nov 27.</p>
    </section>
  );
}
