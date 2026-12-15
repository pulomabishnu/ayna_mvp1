/* One product, everything ayna knows about it, in a side panel (Salesforce "KPI drill-in" and
   Google Merchant Center item detail patterns): matching status and fixes, claim documentation,
   position among similar products, and shopper activity. Opens from any product name. */
import React, { useEffect, useRef } from 'react';
import { Tag, Stat, TrendBars, Insight } from './ui.jsx';
import { STATUS_LABEL } from '../engine/eligibility.js';
import { ENG_LIVE } from '../engine/engagement.js';
import { positionOf, shortName, LEVEL_LABEL, FACT_KEYS, competitorTakeaways } from '../engine/intel.js';
import { monthlyTrend, trendInsight, lastMonthKey } from '../engine/scope.js';
import { listingQuality, relevantFacts, qualityLabel } from '../engine/listingQuality.js';

const money = (n) => (n == null ? '–' : `$${Number(n).toFixed(n % 1 ? 2 : 0)}`);
const TONE = { eligible: 'sky', limited: 'pink', not_eligible: 'dark' };
const SEV = { blocker: ['Hides product', 'pink'], high: ['Holds back', 'pink'], medium: ['Lowers reach', 'butter'] };

export function ProductDrawer({ id, data, brand, onClose, go, onFilter }) {
  const ref = useRef(null);
  const p = (data.catalog || []).find((x) => x.id === id);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.querySelector('h2')?.focus();
    const key = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); prev?.focus?.(); };
  }, [onClose]);
  if (!p) return null;
  const own = p.brand === brand;
  const nm = own ? shortName(p.name, brand) : `${p.brand} ${shortName(p.name, p.brand)}`;
  const pos = positionOf(p, data.catalog || []);
  const m = p.match;
  const trend = monthlyTrend([p]);
  const to = (view, opts) => { onClose(); go(view, opts); };
  const lq = own ? listingQuality(p, relevantFacts((data.catalog || []).filter((x) => x.category === p.category)).get(p.category)) : null;
  return (
    <>
      <div className="bs-drawer-bg" onMouseDown={onClose} />
      <aside className="bs-drawer" role="dialog" aria-modal="true" aria-labelledby="bs-dr-t" ref={ref}>
        <div className="bs-drawer-h">
          <div><p className="bs-small">{String(p.category).replace(/-/g, ' ')}{own ? '' : ' · competitor'}</p><h2 id="bs-dr-t" tabIndex={-1}>{nm}</h2></div>
          <button type="button" className="bs-btn" onClick={onClose} aria-label="Close product view">Close</button>
        </div>
        {own && m ? <p className="bs-tagrow"><Tag tone={TONE[m.status]}>{STATUS_LABEL[m.status]}</Tag>{lq ? <span className="bs-small">Listing quality <b>{lq.score}</b> · {qualityLabel(lq.score)}{lq.fixes[0] ? ` · next: ${lq.fixes[0].text.toLowerCase()} (+${lq.fixes[0].gain})` : ''}</span> : null}</p> : null}
        <div className="bs-row3">
          <Stat label="Price" value={money(pos.price)} caption={pos.pricePct == null ? '' : `${Math.abs(pos.pricePct)}% ${pos.pricePct >= 0 ? 'above' : 'below'} median`} />
          <Stat label="Label facts" value={`${pos.facts}/${FACT_KEYS.length}`} caption={pos.peerFactsMax != null ? `Peers: ${pos.peerFactsMin} to ${pos.peerFactsMax}` : ''} />
          <Stat label="Claim sources" value={p.research ? LEVEL_LABEL[p.research.level] : '–'} caption={p.research ? `${p.research.productStudy} of ${p.research.claims} cite a product study` : 'Not researched'} />
        </div>
        {own && m ? (
          <>
            <h3>Matched to</h3>
            <p>{m.needs?.length ? m.needs.map((n) => n.label).join(', ') : 'Not matched to a health need; shown when shoppers browse.'}</p>
            <h3>What holds it back</h3>
            {m.issues?.length ? <ul className="bs-fixes">{m.issues.map((i) => <li key={i.code}><Tag tone={(SEV[i.severity] || SEV.medium)[1]}>{(SEV[i.severity] || SEV.medium)[0]}</Tag><div><b>{i.title}</b><p>{i.effect}</p><p className="bs-fix">{i.fix}</p></div></li>)}</ul> : <p className="bs-muted">Nothing. It can be recommended to every shopper ayna’s rules allow.</p>}
          </>
        ) : null}
        {own && trend.length ? (
          <>
            <h3>{ENG_LIVE ? 'Shopper activity (live, app and website)' : 'Shopper activity (last export)'}</h3>
            <TrendBars label={`${nm} activity by month`} points={trend} series={[{ key: 'seen', label: 'Product appearances', tone: 'sky' }, { key: 'opened', label: 'Product views', tone: 'ink' }, { key: 'store', label: 'Clicks to store', tone: 'pink' }]} />
            <Insight>{trendInsight(trend, { partialLast: trend[trend.length - 1]?.key === lastMonthKey() })}</Insight>
          </>
        ) : null}
        {own ? (
          <>
            <h3>Against similar products</h3>
            <ul className="bs-list is-plain">{competitorTakeaways(p, pos, brand).map((t, i) => <li key={i}><b>{t.kind}.</b> {t.text}</li>)}</ul>
          </>
        ) : null}
        <div className="bs-actions">
          {own ? <button type="button" className="bs-btn is-ink" onClick={() => to('edit', { sku: p.id })}>Update listing</button> : null}
          {own && p.research ? <button type="button" className="bs-btn" onClick={() => to('evidence')}>See claims</button> : null}
          <button type="button" className="bs-btn" onClick={() => to('competitors')}>Compare</button>
          {own && onFilter ? <button type="button" className="bs-btn" onClick={() => { onFilter(p.id); onClose(); }}>Filter the dashboard to this product</button> : null}
        </div>
      </aside>
    </>
  );
}
