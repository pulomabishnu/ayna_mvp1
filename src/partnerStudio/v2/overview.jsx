/* Overview: the brand's most important opportunities first, then edits, safety and what changed.
   Valuable with zero traffic: everything above the activity strip comes from listings, product
   pages and ayna's matching rules. Figma: "Brand Studio v2 (Dec 3)" / Overview. */
import React from 'react';
import { PageHead, Fresh, Card, Stat, Opportunity, Note, EmptyState } from './ui.jsx';
import { REVIEW_LABEL } from '../useSubmissions.js';
import { alertsFor } from '../engine/history.js';
import { shortName, niceDate } from '../engine/intel.js';
import { ENG_FROM, ENG_TO } from '../engine/engagement.js';
import { rangeLabel } from '../engine/period.js';

export function OverviewPage({ data, intel, go, edits, onOpportunity, perf }) {
  const { own, headline, opportunities, evidence } = intel;
  const brand = intel.brand;
  const cats = [...new Set(own.map((p) => p.category))];
  const alerts = alertsFor(data.history || [], brand, { categories: cats }).slice(0, 4);
  const act = (o) => { onOpportunity?.(o); if (o.action?.view) go(o.action.view, o.action.sku ? { sku: o.action.sku } : undefined); };
  const names = Object.fromEntries(own.map((p) => [p.id, shortName(p.name, brand)]));
  const fallbackEng = own.reduce((a, p) => ({ seen: a.seen + (p.eng?.seen || 0), opened: a.opened + (p.eng?.opened || 0), buy: a.buy + (p.eng?.buy || 0) }), { seen: 0, opened: 0, buy: 0 });

  if (!own.length) return <EmptyState title="No products listed yet">When your products are on ayna, this page shows how ayna sees them and what to fix first.</EmptyState>;

  return (
    <div className="bs-page">
      <PageHead title="Overview" sub={`What ayna knows about your ${own.length === 1 ? 'product' : `${own.length} products`}, and the fixes that matter most.`} right={<Fresh tone="static">Listings and rules checked {data.run?.createdAt ? niceDate(data.run.createdAt) : 'recently'}</Fresh>} />

      <div className="bs-row3">
        <Stat label="Can be recommended to every shopper" value={`${headline.fullReach} of ${headline.products}`} caption={headline.fullReach === headline.products ? 'Nothing is holding any product back.' : `${headline.products - headline.fullReach} ${headline.products - headline.fullReach === 1 ? 'has' : 'have'} limited reach. See Matching for why.`} tone={headline.fullReach < headline.products ? 'attn' : undefined} onClick={() => go('matching')} cta="See what holds them back" />
        {evidence.researched ? (
          <Stat label="Claims citing a study of the product" value={`${headline.productStudy} of ${headline.claims}`} caption={headline.ingredientStudy ? `${headline.ingredientStudy} cite ingredient research. The rest cite nothing or an unnamed source.` : 'None cite ingredient research either.'} onClick={() => go('evidence')} cta="See every claim" />
        ) : (
          <Stat label="Claim research" value="Not yet" caption="Your product pages are queued for research. It appears on Evidence & claims." onClick={() => go('evidence')} />
        )}
        <Stat label="Where your pages and ayna disagree" value={String(headline.conflicts)} caption={headline.conflicts ? intel.conflicts.slice(0, 2).map((c) => `${c.attr.replace(/_/g, ' ')} on ${shortName(c.name, brand)}`).join('; ') : evidence.researched ? 'ayna matches what your pages say.' : 'Checked once your pages are researched.'} onClick={() => go('evidence')} cta="Compare with your pages" />
      </div>

      <div className="bs-split">
        <section className="bs-col" aria-labelledby="ops-h">
          <div className="bs-col-h"><h2 id="ops-h">Your opportunities</h2><span>Most shoppers affected first</span></div>
          {opportunities.length ? opportunities.map((o, i) => <Opportunity key={o.id} o={o} names={names} open={i === 0} onAction={act} onToggle={(x, open) => open && onOpportunity?.(x, 'opened')} />) : <EmptyState title="Nothing to fix right now">Every product can be recommended and your pages match ayna. New opportunities appear here when your catalog or your category changes.</EmptyState>}
        </section>
        <aside className="bs-side" aria-label="Updates">
          <Card title="Your edits" right={<button type="button" className="bs-link" onClick={() => go('edit')}>Your products</button>}>
            {edits == null ? <p className="bs-muted">Loading…</p> : edits.length ? (
              <ul className="bs-list">{edits.slice(0, 4).map((e) => <li key={e.id}><span>{String(e.actionTitle || '').replace(/^(Product information update|Research summary request): /, '')}</span><span className={`bs-tag is-${e.status === 'done' ? 'sky' : e.status === 'in_review' ? 'butter' : 'neutral'}`}>{REVIEW_LABEL[e.status] || e.status}</span></li>)}</ul>
            ) : <p className="bs-muted">Nothing sent yet. When you send a fix, it shows here: sent, in review, then live on ayna.</p>}
          </Card>
          <Card title="Safety and recalls" right={<button type="button" className="bs-link" onClick={() => go('recalls')}>Check now</button>}>
            <p className="bs-muted">FDA recall records are checked live on Your products. An active recall would show at the top of this page.</p>
          </Card>
          <Card title="What changed">
            {alerts.length ? <ul className="bs-list is-plain">{alerts.map((a, i) => <li key={i}>{a.text}</li>)}</ul> : null}
            {evidence.checked ? <p className="bs-small">{niceDate(evidence.checked)} · Claim research added for {evidence.researched} {evidence.researched === 1 ? 'product' : 'products'} ({evidence.review === 'reviewed' ? 'reviewed' : 'draft'}).</p> : null}
            {!alerts.length ? <p className="bs-muted">Competitor price changes and new products in your categories appear here after each catalog update.</p> : null}
          </Card>
        </aside>
      </div>

      <Card className="bs-activity" tone="soft" title="Shopper activity on ayna" right={perf?.available ? <Fresh>{`${rangeLabel(perf.range)} · live`}</Fresh> : <Fresh tone="static">{`${rangeLabel({ from: ENG_FROM, to: ENG_TO })} · last export`}</Fresh>}>
        {perf?.available ? (
          <p>{perf.totals.saw} {perf.totals.saw === 1 ? 'shopper' : 'shoppers'} saw your products, {perf.totals.opened} opened one and {perf.totals.store} went to your store. {perf.totals.saw < 30 ? 'That is too few for rates or trends, so Brand Studio shows plain counts until there are 30 shoppers in a period.' : ''} <button type="button" className="bs-link" onClick={() => go('performance')}>See Performance</button></p>
        ) : (
          <p>Shoppers saw your products in lists {fallbackEng.seen} {fallbackEng.seen === 1 ? 'time' : 'times'} (each product counted on its own), opened them {fallbackEng.opened} {fallbackEng.opened === 1 ? 'time' : 'times'}, and {fallbackEng.buy} went on to a store. Counts only: too few for rates. <button type="button" className="bs-link" onClick={() => go('performance')}>See Performance</button></p>
        )}
      </Card>
      <Note>Every figure here comes from your listings, your product pages, ayna’s matching rules or real shopper activity. No individual shopper is ever shown. Paid partnerships never change matching or ranking.</Note>
    </div>
  );
}
