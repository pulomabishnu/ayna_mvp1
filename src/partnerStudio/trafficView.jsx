/* ayna site traffic (team sync, Nov 29): platform-wide visitors, so brands see the
   audience ayna brings. Real PostHog totals; no brand split and no people. */
import React from 'react';
import { InfoTip } from './ui.jsx';
import { DEF } from './engine/definitions.js';

const MONTH = (m) => new Date(`${m}-15T12:00:00`).toLocaleDateString('en-US', { month: 'short' });
const day = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const n = (v) => Number(v).toLocaleString('en-US');

export function TrafficStrip({ traffic, className = 'b-12' }) {
  if (!traffic?.people) return null;
  const months = traffic.months || [];
  const max = Math.max(1, ...months.map((m) => m.people));
  const last = months[months.length - 1];
  const prev = months[months.length - 2];
  const trend = last && prev && !prev.partial && last.people > prev.people
    ? `${MONTH(last.month)}${last.partial ? ' so far' : ''}: ${n(last.people)} people, ${last.people >= prev.people * 2 ? `${(last.people / prev.people).toFixed(1)}x` : 'more than'} ${MONTH(prev.month)}’s ${n(prev.people)}. `
    : '';
  return (
    <section className={`ps-card ps-tile ps-traffic ${className}`} aria-labelledby="ps-traffic-h">
      <div className="ps-tile-head">
        <h2 id="ps-traffic-h" className="ps-tile-title">ayna site traffic <InfoTip text={DEF.traffic} /></h2>
        <span className="ps-small ps-muted">{day(traffic.from)} to {day(traffic.to)}, ayna team and bots excluded</span>
      </div>
      <div className="ps-traffic-body">
        <div className="ps-traffic-kpis">
          <div><span className="ps-num">{n(traffic.people)}</span><small>people visited ayna</small></div>
          <div><span className="ps-num">{n(traffic.pageviews)}</span><small>website page views</small></div>
          <div><span className="ps-num">{n(traffic.openers)}</span><small>people opened a product</small></div>
        </div>
        <div className="ps-traffic-bars" role="img" aria-label={`Visitors per month: ${months.map((m) => `${MONTH(m.month)} ${m.people}${m.partial ? ' (partial month)' : ''}`).join(', ')}`}>
          {months.map((m) => (
            <div key={m.month} className={`ps-traffic-bar${m.partial && m === months[0] ? ' is-partial' : ''}`} title={`${MONTH(m.month)}: ${n(m.people)} people, ${n(m.pageviews)} page views${m.partial ? ' (partial month)' : ''}`}>
              <span className="ps-traffic-val">{n(m.people)}</span>
              <span className="ps-traffic-fill" style={{ height: `${Math.max(4, (m.people / max) * 100)}%` }} />
              <span className="ps-traffic-lab">{MONTH(m.month)}{m.partial ? '*' : ''}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="ps-small ps-muted">People visiting the ayna website or app each month. {trend}* Partial month ({day(traffic.from)} start, {day(traffic.to)} end). Keep your product facts current so these shoppers see your listings at their best.</p>
    </section>
  );
}
