/* Reports: a branded, printable intelligence report (Save as PDF from the print dialog), a CSV
   of the same numbers, the weekly summary preview, and data and methods. Same engine as the
   dashboard, so exports always match it. */
import React from 'react';
import { PageHead, Card, Tag, Note, More } from './ui.jsx';
import { SEVERITY_LABEL, shortName, positionOf, FACT_KEYS, LEVEL_LABEL, niceDate } from '../engine/intel.js';
import { intelCsv } from '../engine/exportCsv.js';
import { buildDigest } from '../engine/digest.js';
import { alertsFor } from '../engine/history.js';
import { DEF, SMALL } from '../engine/definitions.js';
import { PARTS } from '../engine/listingQuality.js';
import { DigestPanel } from './digestPanel.jsx';
import { milestones } from '../engine/milestones.js';

export function ReportsPage({ data, intel, edits, onExport, team, fetcher }) {
  const { own, brand, eligibility: e, evidence: ev } = intel;
  const date = new Date().toISOString().slice(0, 10);
  const cats = [...new Set(own.map((p) => p.category))];
  const digest = buildDigest({ intel, alerts: alertsFor(data.history || [], brand, { categories: cats }), edits: (edits || []).map((x) => ({ title: String(x.actionTitle || '').replace(/^(Product information update|Research summary request): /, ''), status: x.status })), weekOf: date });
  const csv = () => {
    const blob = new Blob([intelCsv(intel, data.catalog || [])], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `ayna-brand-studio-${brand.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${date}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000); onExport?.('csv');
  };
  const print = () => { onExport?.('print'); window.print(); };

  return (
    <div className="bs-page">
      <PageHead title="Reports" sub="A shareable summary for strategy, product and retail conversations. It matches this dashboard number for number." right={<div className="bs-actions"><button type="button" className="bs-btn" onClick={csv}>Download CSV</button><button type="button" className="bs-btn is-ink" onClick={print}>Print or save as PDF</button></div>} />

      <article className="bs-report" aria-label="Brand intelligence report">
        <header className="bs-report-h"><span>ayna Brand Studio</span><h2>{brand}: brand intelligence report</h2><p>{niceDate(date)} · {own.length} {own.length === 1 ? 'product' : 'products'} · Business information, not a certification or endorsement by ayna.</p></header>
        <section><h3>Top opportunities</h3><ol>{intel.opportunities.slice(0, 5).map((o) => <li key={o.id}><b>{SEVERITY_LABEL[o.severity]}: {o.title}.</b> {o.found} <i>What to do:</i> {o.todo}</li>)}</ol></section>
        <section><h3>Matching eligibility</h3><p>{e.eligible} of {e.total} can be recommended to every shopper ayna’s rules allow; {e.limited} have limited reach; {e.notEligible} are not recommended. Eligibility is not ranking or demand.</p></section>
        <section><h3>Evidence and claims</h3>{ev.researched ? <p>{ev.claims} claims across {ev.researched} product pages: {ev.productStudy} cite a study of the product, {ev.ingredientStudy} cite ingredient research, {ev.unnamed} name no source, {ev.none} cite nothing. {ev.review === 'reviewed' ? 'Reviewed by ayna.' : 'Draft, not yet reviewed by ayna.'} This describes documentation, not whether products work.</p> : <p>Claim research has not been completed for these product pages yet.</p>}</section>
        <section><h3>Product positioning</h3>
          <div className="bs-scroll"><table className="bs-table"><thead><tr><th scope="col">Product</th><th scope="col">Price</th><th scope="col">vs category median</th><th scope="col">Label facts</th><th scope="col">Documentation</th><th scope="col">Stores</th></tr></thead>
            <tbody>{own.map((p) => { const pos = positionOf(p, data.catalog || []); return <tr key={p.id}><th scope="row">{shortName(p.name, brand)}</th><td>{pos.price != null ? `$${pos.price}` : '–'}</td><td>{pos.pricePct != null ? `${pos.pricePct > 0 ? '+' : ''}${pos.pricePct}%` : '–'}</td><td>{pos.facts} of {FACT_KEYS.length}</td><td>{p.research ? LEVEL_LABEL[p.research.level] : 'Not researched'}</td><td>{pos.stores}</td></tr>; })}</tbody></table></div>
        </section>
        <footer><p>Sources: ayna listings and matching rules, claim research from brand product pages, FDA recall records, and aggregate ayna shopper activity. No individual shopper data. Shopper activity is left out of this report until a product has at least 30 shoppers in a period.</p></footer>
      </article>

      <Card title="Weekly summary" right={<Tag tone="neutral">{team ? 'Email preview below' : 'Email coming soon'}</Tag>} sub="What the weekly email would say this week. It only includes real changes; a quiet week gets one line.">
        <p className="bs-small"><b>Subject:</b> {digest.subject}</p>
        {digest.empty ? <p>{digest.text}</p> : digest.sections.map((s) => <div key={s.title} className="bs-digest"><b>{s.title}</b><ul>{s.lines.map((l, i) => <li key={i}>{l}</li>)}</ul></div>)}
        {team && fetcher ? <DigestPanel brand={brand} digest={{ subject: digest.subject, sections: digest.sections, empty: digest.empty, weekOf: digest.weekOf }} milestones={milestones({ intel, catalog: data.catalog || [], edits: (edits || []).map((x) => ({ status: x.status })) }).reached} fetcher={fetcher} /> : null}
      </Card>

      <Card title="Data and methods">
        <More summary="Matching"><p>ayna reads its real matching rules against each listing: allergy rules (an unconfirmed allergen holds a product back), leave-out preferences (an unconfirmed one ranks lower), the fragrance and vulvar-symptom rule (based on ACOG guidance), and medicine and pregnancy checks. It reads rules and listings, never shopper data. Version {data.run?.eligibilityVersion || 'current'}.</p></More>
        <More summary="Evidence and claims"><p>Claims are quoted from each live product page. Each is tagged by what the page cites: a study of the product, published research on an ingredient or method, a source it names but does not show (for example "doctor recommended"), or nothing. Levels: Robust, Fair, Limited, None. Drafts until the ayna team reviews them.</p></More>
        <More summary="Competitors"><p>The closest products are the same category from other brands, nearest in price. Label facts count yes or no answers for {FACT_KEYS.length} allergens and ingredients. Competitors are described only by what they publish.</p></More>
        <More summary="Listing quality"><p>A 0 to 100 score for how complete each listing is: {PARTS.map((x) => `${x.label.toLowerCase()} (${x.weight} points)`).join(', ')}. Safety facts count only the label facts at least one product in the same category has confirmed. Products without claim research yet are scored on the other parts, scaled to 100. It measures completeness, never whether a product works.</p></More>
        <More summary="Category share, rank and benchmark"><p>{DEF.share} {DEF.rank} {DEF.avgBrand} The click-through benchmark rates your rate against brands in your categories by percentile (Poor under the 25th, Fair to the 50th, Good to the 75th, Excellent above), only when you and at least 5 other brands have {SMALL} or more product views.</p></More>
        <More summary="Search topics"><p>ayna never stores what a shopper types. Each search is counted by the product type it was sorted into and, when it clearly pointed to one product, by that product. Counts are different people.</p></More>
        <More summary="Shopper activity"><p>From ayna’s app and website, excluding ayna team accounts and bots. Each shopper is counted once per brand in live totals. Rates and comparisons need at least 30 shoppers. Activity is never split by health need or condition, and no individual is ever shown.</p></More>
      </Card>
      <Card title="Definitions">
        <dl className="bs-defs">
          {[['Product appearances', DEF.seen], ['Product views', DEF.opened], ['Website page views', DEF.detail], ['Clicks to retailer', DEF.buy], ['Click-through rate', DEF.ctr], ['Share of product views', DEF.share], ['Average competitor', DEF.avgBrand], ['ayna site traffic', DEF.traffic]].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d.replace(/^[^:]+: /, '')}</dd></div>)}
        </dl>
      </Card>
      <Note>Reports are for your own planning and conversations. They are not clinical certifications, regulatory reviews or endorsements from ayna.</Note>
    </div>
  );
}
