/* Overview: the brand's most important opportunities first, then edits, safety and what changed.
   Valuable with zero traffic: everything above the activity strip comes from listings, product
   pages and ayna's matching rules. Figma: "Brand Studio v2 (Dec 3)" / Overview. */
import React, { useMemo, useState } from 'react';
import { PageHead, Fresh, Card, Stat, Opportunity, Note, EmptyState, InsightStrip, Journey, Insight } from './ui.jsx';
import { overviewInsights, journey, journeyInsight, categoryStanding } from '../engine/benchmarks.js';
import { DEF } from '../engine/definitions.js';
import { milestones } from '../engine/milestones.js';
import { REVIEW_LABEL } from '../useSubmissions.js';
import { alertsFor } from '../engine/history.js';
import { shortName, niceDate } from '../engine/intel.js';
import { ENG_FROM, ENG_TO, ENG_LIVE } from '../engine/engagement.js';
import { rangeLabel, rangeFor } from '../engine/period.js';
import { usePerf } from './performance.jsx';
import { needPhotos, PHOTO_GOAL } from '../engine/photos.js';

const TOPIC_LABEL = { question: 'Question', feedback: 'Feedback', product_update: 'Product update', other: 'Other' };
const ago = (iso) => { const d = Math.round((Date.now() - Date.parse(iso)) / 86400000); return Number.isNaN(d) ? '' : d <= 0 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`; };

/* "This week" (Figma: Design pass, Dec 4 / Overview v3): the top fixes as a numbered checklist with
   progress, so a brand knows what to do first. A step counts as sent once an edit for one of its
   products is with the ayna team; it leaves the list when ayna's rules no longer flag it. */
function ThisWeek({ top, edits, onStep, onAll, own }) {
  if (!top.length) return null;
  const pending = new Set((edits || []).filter((e) => e.status !== 'done').map((e) => String(e.actionId || '').replace(/^(edit|photos|research)-/, '')));
  const sent = (o) => (o.products || []).some((id) => pending.has(id));
  const n = top.filter(sent).length;
  const first = top.find((o) => !sent(o)) || top[0];
  const reach = top.some((o) => o.severity === 'fix' || o.severity === 'high');
  const done = n === top.length; // every step sent: say so, and don't offer "Start with fix 1" again
  const lead = done
    ? `${top.length === 1 ? 'Your fix is' : `All ${top.length} fixes are`} with the ayna team for review.`
    : reach ? `These help your ${own === 1 ? 'product' : `${own} products`} reach more shoppers.` : 'These strengthen your listings.';
  /* Dec 17 (founder: "taking up space and it's ugly"): a compact light card, Shopify "Setup guide" /
     Stripe "Next steps" pattern. Small title, progress as a count chip (no empty bar at 0), one
     flat list without a box inside a box, one small button. */
  return (
    <section className="bs-week" aria-labelledby="bs-week-t">
      <div className="bs-week-head">
        <div>
          <h2 id="bs-week-t">{top.length === 1 ? 'Your top fix this week' : `Your top ${top.length} fixes this week`}</h2>
          <p className="bs-week-lead">{lead}</p>
        </div>
        <span className={`bs-week-chip${n ? ' is-on' : ''}`} role="status" aria-label={`${n} of ${top.length} sent for review`}>{n}/{top.length} sent</span>
      </div>
      {n > 0 && !done ? <div className="bs-week-bar" role="progressbar" aria-valuemin={0} aria-valuemax={top.length} aria-valuenow={n} aria-label="Fixes sent for review"><i style={{ width: `${Math.round((n / top.length) * 100)}%` }} /></div> : null}
      <ol className="bs-week-steps">
        {top.map((o, i) => (
          <li key={o.id}>
            <button type="button" onClick={() => onStep(o)} className={sent(o) ? 'is-sent' : ''}>
              <span className="bs-week-num" aria-hidden="true">{sent(o) ? '✓' : i + 1}</span>
              <span className="bs-week-t"><b>{o.title}</b><small>{sent(o) ? 'Sent. The ayna team is reviewing it.' : (String(o.todo || '').match(/^[^.]*\./) || [String(o.todo || '')])[0]}</small></span>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </li>
        ))}
      </ol>
      <div className="bs-week-actions">
        {done ? null : <button type="button" className="bs-btn is-ink is-sm" onClick={() => onStep(first)}>{n && first !== top[0] ? 'Next fix' : 'Start fix 1'}</button>}
        <button type="button" className="bs-week-link" onClick={onAll}>See all opportunities</button>
      </div>
    </section>
  );
}

export function OverviewPage({ data, intel, go, edits, onOpportunity, perf, lastMsg, team, openProduct, onInterest, coverage }) {
  const [interest, setInterest] = useState('');
  const { own, headline, opportunities, evidence } = intel;
  const brand = intel.brand;
  const cats = [...new Set(own.map((p) => p.category))];
  const alerts = alertsFor(data.history || [], brand, { categories: cats }).slice(0, 4);
  const act = (o) => { onOpportunity?.(o); if (o.action?.view) go(o.action.view, { sku: o.action.sku, section: o.action.section }); };
  const names = Object.fromEntries(own.map((p) => [p.id, shortName(p.name, brand)]));
  const fallbackEng = own.reduce((a, p) => ({ seen: a.seen + (p.eng?.seen || 0), opened: a.opened + (p.eng?.opened || 0), detail: a.detail + (p.eng?.detail || 0), buy: a.buy + (p.eng?.buy || 0) }), { seen: 0, opened: 0, detail: 0, buy: 0 });
  const insights = overviewInsights({ intel, catalog: data.catalog || [], brand });
  const openInsight = (it) => { if (it.action?.product) openProduct?.(it.action.product); else if (it.action?.view) go(it.action.view, { sku: it.action.sku, section: it.action.section }); };
  // The export counts list appearances only from Oct 28 (opens from Aug 29), so no rate between them.
  const steps = journey(perf?.available ? { seen: perf.totals.saw, opened: perf.totals.opened, detail: 0, buy: perf.totals.store } : fallbackEng, { seenSince: perf?.available ? null : 'Oct 28' });
  const standing = categoryStanding(data.catalog || [], brand)[0];
  const traffic = data.traffic;
  const ms = milestones({ intel, catalog: data.catalog || [], edits: edits || [] });

  if (!own.length) return <EmptyState title="No products listed yet">When your products are on ayna, this page shows how ayna sees them and what to fix first.</EmptyState>;

  return (
    <div className="bs-page">
      <PageHead title="Overview" sub={`Your top fixes and how your ${own.length === 1 ? 'product is' : `${own.length} products are`} doing.`} right={<Fresh tone="static">Listings and rules checked {data.run?.createdAt ? niceDate(data.run.createdAt) : 'recently'}</Fresh>} />

      <ThisWeek top={opportunities.slice(0, 3)} edits={edits} own={own.length} onStep={act} onAll={() => document.getElementById('ops-h')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} />

      <InsightStrip items={insights.filter((it) => !(it.id === 'fix' && opportunities.length)).map((it) => ({ ...it, action: it.action ? { ...it.action, label: it.id === 'fix' ? 'Fix it' : it.id === 'lead' ? 'Open product' : it.id === 'quality' ? 'See listing quality' : 'See why' } : null }))} onOpen={openInsight} />

      <div className="bs-row3">
        <Stat label="Can be recommended to every shopper" value={`${headline.fullReach} of ${headline.products}`} caption={headline.fullReach === headline.products ? 'Nothing is holding any product back.' : `${headline.products - headline.fullReach} ${headline.products - headline.fullReach === 1 ? 'has' : 'have'} limited reach. See Matching for why.`} tone={headline.fullReach < headline.products ? 'attn' : undefined} onClick={() => go('matching', { section: 'fixes' })} cta="See what holds them back" def="Products ayna's matching rules can show to every shopper, out of your products listed on ayna. A product loses reach when a safety rule (an allergy, pregnancy, a missing fact) keeps it from some shoppers. Checked against today's listings." />
        {evidence.researched ? (
          <Stat label="Claims citing a study of the product" value={`${headline.productStudy} of ${headline.claims}`} caption={headline.ingredientStudy ? `${headline.ingredientStudy} cite ingredient research. The rest cite nothing or an unnamed source.` : 'None cite ingredient research either.'} onClick={() => go('evidence', { section: 'documents' })} cta="See every claim" def="Claims on your product pages that cite a published study of that exact product, out of every claim ayna found on those pages. Ingredient research and unnamed sources are counted separately." />
        ) : (
          <Stat label="Claim research" value="Not yet" caption="Your product pages are queued for research. It appears on Evidence & claims." onClick={() => go('evidence', { section: 'documents' })} />
        )}
        <Stat label="Where your pages and ayna disagree" value={String(headline.conflicts)} caption={headline.conflicts ? intel.conflicts.slice(0, 2).map((c) => `${c.attr.replace(/_/g, ' ')} on ${shortName(c.name, brand)}`).join('; ') : evidence.researched ? 'ayna matches what your pages say.' : 'Checked once your pages are researched.'} onClick={() => go('evidence', { section: 'documents' })} cta="Compare with your pages" def="Facts where your product page and ayna's listing say different things (for example, fragrance or latex). ayna's listing is what matching uses, so a disagreement can hide a product from shoppers." />
      </div>

      <Card className="bs-activity" tone="soft" title="Shopper activity on ayna" right={perf?.available ? <Fresh>{`${rangeLabel(perf.range)} · live`}</Fresh> : (ENG_LIVE ? <Fresh>{coverage && coverage.kind !== 'all' ? 'Your dates · live' : `${rangeLabel({ from: ENG_FROM, to: ENG_TO })} · live`}</Fresh> : <Fresh tone="static">{coverage && coverage.kind !== 'all' ? 'Your dates · last export' : `${rangeLabel({ from: ENG_FROM, to: ENG_TO })} · last export`}</Fresh>)}>
        {coverage?.kind === 'none' ? <div className="bs-nodata" role="status"><b>No data for these dates</b><span>Pick another period, or All time.</span></div> : <>
          <Journey steps={steps} label="How shoppers moved from seeing your products to your store" />
          <Insight>{journeyInsight(steps)}</Insight>
        </>}
        <div className="bs-standing-row">
          {traffic ? <div className="bs-mini" title={DEF.traffic}><span>Everyone on ayna</span><b>{Number(traffic.people).toLocaleString('en-US')}</b><small className="bs-muted">{traffic.live ? `app and website visitors, ${rangeLabel({ from: traffic.from, to: traffic.to })} · live` : `visitors, ${rangeLabel({ from: traffic.from, to: traffic.to })}`}</small></div> : null}
          {standing?.early ? <div className="bs-mini"><span>{standing.label}: rank and share</span><b>{standing.mine} of 30</b><small className="bs-muted">product views; they show at 30</small></div> : null}
          {standing && !standing.early ? <div className="bs-mini"><span>{standing.label}: your rank</span><b>{standing.rank ? `#${standing.rank} of ${standing.activeBrands}` : '–'}</b><small className="bs-muted">brands with product views</small></div> : null}
          {standing && !standing.early ? <div className="bs-mini"><span>Your share of views</span><b>{standing.share != null ? `${Math.round(standing.share)}%` : '–'}</b><small className="bs-muted">of {standing.label.toLowerCase()}</small></div> : null}
          {standing && !standing.early ? <div className="bs-mini"><span>Average competitor, {standing.label.toLowerCase()}</span><b>{standing.avg ?? '–'}</b><small className="bs-muted">product views vs your {standing.mine}</small></div> : null}
        </div>
        <p className="bs-small">Each count is different people, ayna team and bots excluded. Clicks to a store are not purchases. <button type="button" className="bs-link" onClick={() => go('performance', { section: 'trend' })}>See Performance</button> · <button type="button" className="bs-link" onClick={() => go('competitors')}>See your category</button></p>
      </Card>
      <div className="bs-split">
        <section className="bs-col" aria-labelledby="ops-h">
          <div className="bs-col-h"><h2 id="ops-h">Your opportunities</h2><span>Most shoppers affected first</span></div>
          {opportunities.length ? opportunities.map((o) => <Opportunity key={o.id} o={o} names={names} open={false} onAction={act} onToggle={(x, open) => open && onOpportunity?.(x, 'opened')} />) : <EmptyState title="Nothing to fix right now">Every product can be recommended and your pages match ayna. New opportunities appear here when your catalog or your category changes.</EmptyState>}
        </section>
        <aside className="bs-side" aria-label="Updates">
          {lastMsg !== undefined ? (
            <Card className="bs-msgcard" title={team ? 'Latest message' : 'Messages with ayna'} right={<button type="button" className="bs-link" onClick={() => go('messages')}>{lastMsg?.count ? 'Open thread' : 'Start'}</button>}>
              {lastMsg == null ? <p className="bs-muted">Loading…</p> : lastMsg.count ? (
                <blockquote>{String(lastMsg.body).slice(0, 160)}{String(lastMsg.body).length > 160 ? '…' : ''}<cite>{lastMsg.side === 'ayna' ? 'ayna team' : lastMsg.author} · {TOPIC_LABEL[lastMsg.topic] || 'Question'} · {ago(lastMsg.at)}</cite></blockquote>
              ) : <p className="bs-muted">Message the ayna team: a question, feedback or a product update.</p>}
            </Card>
          ) : null}
          <Card title="Your edits" right={<button type="button" className="bs-link" onClick={() => go('edit')}>Your products</button>}>
            {edits == null ? <p className="bs-muted">Loading…</p> : edits.length ? (
              <ul className="bs-list">{edits.slice(0, 4).map((e) => <li key={e.id}><span>{String(e.actionTitle || '').replace(/^(Product information update|Research summary request): /, '')}</span><span className={`bs-tag is-${e.status === 'done' ? 'sky' : e.status === 'in_review' ? 'butter' : 'neutral'}`}>{REVIEW_LABEL[e.status] || e.status}</span></li>)}</ul>
            ) : <p className="bs-muted">No edits yet. Sent edits show here until they go live.</p>}
            {needPhotos(own).length ? <p className="bs-small bs-edits-tip"><b>{own.length - needPhotos(own).length} of {own.length}</b> {own.length === 1 ? 'product has' : 'products have'} {PHOTO_GOAL}+ photos. <button type="button" className="bs-link" onClick={() => go('edit', { sku: needPhotos(own)[0].id, section: 'photos' })}>Add photos</button></p> : null}
          </Card>
          <Card title="What changed">
            {alerts.length ? <ul className="bs-list is-plain">{alerts.map((a, i) => <li key={i}>{a.text}</li>)}</ul> : null}
            {evidence.checked ? <p className="bs-small">{niceDate(evidence.checked)} · Claim research added for {evidence.researched} {evidence.researched === 1 ? 'product' : 'products'} ({evidence.review === 'reviewed' ? 'reviewed' : 'draft'}).</p> : null}
            {!alerts.length ? <p className="bs-muted">Competitor price changes and new products show here.</p> : null}
            <p className="bs-small"><button type="button" className="bs-link" onClick={() => go('recalls')}>Check FDA recalls</button></p>
          </Card>
          <Card title="Milestones" className="bs-ms">
            {ms.next[0] ? (
              <div className="bs-ms-next">
                <p className="bs-small">Next: <b>{ms.next[0].title}</b></p>
                <div className="bs-goal-bar" role="progressbar" aria-valuemin={0} aria-valuemax={ms.next[0].need} aria-valuenow={ms.next[0].have} aria-label={`${ms.next[0].have} of ${ms.next[0].need} ${ms.next[0].unit}`}><i style={{ width: `${Math.min(100, Math.round((ms.next[0].have / ms.next[0].need) * 100))}%` }} /></div>
                <p className="bs-small">{ms.next[0].have} of {ms.next[0].need} {ms.next[0].unit}</p>
              </div>
            ) : null}
            {ms.reached.length ? <ul className="bs-list is-plain">{ms.reached.slice(0, 3).map((m) => <li key={m.key}><span className="bs-ms-tick" aria-hidden="true">✓</span>{m.title}</li>)}</ul> : <p className="bs-muted">Your first milestone is {ms.next[0]?.title.toLowerCase() || 'on its way'}.</p>}
          </Card>
          {onInterest && !team ? (
            <Card title="Coming soon: checkout on ayna" className="bs-soon">
              <p className="bs-small">Shoppers buy your products without leaving ayna.</p>
              {interest === 'sent' ? <p className="bs-small" role="status"><b>Thanks. The ayna team will be in touch.</b></p> : (
                <button type="button" className="bs-btn is-ink" disabled={interest === 'busy'} onClick={async () => { setInterest('busy'); setInterest((await onInterest()) ? 'sent' : 'error'); }}>{interest === 'busy' ? 'Sending…' : 'I’m interested'}</button>
              )}
              {interest === 'error' ? <p className="bs-small" role="alert">Not sent. Try again.</p> : null}
            </Card>
          ) : null}
        </aside>
      </div>

      <Note>Real data only. No individual shopper is ever shown.</Note>
    </div>
  );
}

/* Overview reads the same live numbers as Performance when live data is on, so the two pages never
   show different totals (export vs live). While it loads, the card shows the export, labelled as such. */
export function LiveOverviewPage({ fetcher, liveOn, range, ...props }) {
  const r = useMemo(() => range || rangeFor('all', new Date().toISOString().slice(0, 10)), [range]);
  const ids = (props.intel?.own || []).map((p) => p.id).join(',');
  const live = usePerf(fetcher, props.intel?.brand, r, Boolean(liveOn), ids);
  return <OverviewPage {...props} perf={live.data?.available ? live.data : null} />;
}
