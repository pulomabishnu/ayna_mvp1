/* Matching: how ayna's real matching rules treat each listing (eligibility only).
   Pattern: Google Merchant Center Diagnostics (status summary, issues grouped with affected
   products and a fix) plus a product by sensitivity grid. Figma: Brand Studio v2 / Matching. */
import React, { useState } from 'react';
import { PageHead, Card, Segmented, Tag, Note, EmptyState, ProductLink } from './ui.jsx';
import { shortName } from '../engine/intel.js';
import { STATUS_LABEL } from '../engine/eligibility.js';

const SEV = { blocker: ['Hides product', 'pink'], high: ['Holds back', 'pink'], medium: ['Lowers reach', 'butter'] };
const GROUP_TITLE = { fragrance_vulvar: 'Listed as containing fragrance', allergen_unknown: 'Allergens not confirmed', preference_unknown: 'Leave-out ingredients not confirmed', pregnancy_info: 'No pregnancy guidance', no_need: 'Not matched to a health need', conflict: 'Conflicting facts on the listing', ingredient_list: 'No ingredient list', interaction_info: 'No medicine interaction information', status_recalled: 'Recall on file', status_discontinued: 'Marked discontinued', status_unavailable: 'Not found for sale' };
const EFFECT = { shown: ['Shown', 'sky'], free: ['Shown', 'sky'], held: ['Held back', 'pink'], excluded: ['Left out', 'dark'], lower: ['Ranked lower', 'butter'], caution: ['Shown with a check-the-label note', 'neutral'] };

export function MatchingPage({ intel, go }) {
  const [view, setView] = useState('issues');
  const [pick, setPick] = useState(intel.own[0]?.id || '');
  const { eligibility: e, own, brand } = intel;
  if (!own.length) return <EmptyState title="No products listed yet" />;
  const name = (p) => shortName(p.name, brand);
  const product = own.find((p) => p.id === pick) || own[0];
  const attrs = [...new Set(own.flatMap((p) => p.match.sensitivities.map((s) => s.label)))];
  const pct = (n) => (e.total ? (n / e.total) * 100 : 0);

  return (
    <div className="bs-page">
      <PageHead title="Matching" sub="Who each of your products can be recommended to." />

      <Card className="bs-status">
        <div className="bs-status-row">
          {[['eligible', e.eligible, 'sky'], ['limited', e.limited, 'pink'], ['not_eligible', e.notEligible, 'dark']].map(([k, n, tone]) => (
            <button key={k} type="button" className="bs-status-k" disabled={!n} onClick={() => { const first = own.find((p) => p.match.status === k); if (first) { setPick(first.id); setView('product'); setTimeout(() => document.getElementById('sec-product')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }), 60); } }}><i className={`is-${tone}`} aria-hidden="true" /><b>{n}</b>{STATUS_LABEL[k]}</button>
          ))}
        </div>
        <div className="bs-status-bar" role="img" aria-label={`${e.eligible} can be recommended to every shopper, ${e.limited} limited reach, ${e.notEligible} not recommended`}>
          {e.eligible ? <i className="is-sky" style={{ width: `${pct(e.eligible)}%` }} /> : null}
          {e.limited ? <i className="is-pink" style={{ width: `${pct(e.limited)}%` }} /> : null}
          {e.notEligible ? <i className="is-dark" style={{ width: `${pct(e.notEligible)}%` }} /> : null}
        </div>
        <p className="bs-muted">Limited reach means some shoppers do not see the product until a fact is confirmed, most often an allergen. The fixes below are ordered by how many shoppers they affect.</p>
      </Card>

      <div id="sec-fixes" className="bs-anchor" />
      <Segmented label="View" value={view} onChange={setView} options={[{ id: 'issues', label: 'Issues to fix', count: e.groups.length }, { id: 'product', label: 'By product' }, { id: 'grid', label: 'Allergies and preferences' }]} />

      {view === 'issues' ? (
        <Card className="bs-tablecard">
          {e.groups.length ? (
            <div className="bs-scroll" tabIndex={0} role="region" aria-label="Table, scrolls sideways"><table className="bs-table bs-issues">
              <thead><tr><th scope="col">Issue</th><th scope="col">Affects</th><th scope="col">What it means for shoppers</th><th scope="col">How to fix</th></tr></thead>
              <tbody>
                {e.groups.map((g) => (
                  <tr key={g.code}>
                    <td><Tag tone={SEV[g.severity][1]}>{SEV[g.severity][0]}</Tag><b className="bs-cell-t">{GROUP_TITLE[g.code] || g.title}</b></td>
                    <td className="bs-plinks">{g.products.length === own.length && own.length > 1 ? <span>All {own.length} products</span> : g.products.map((x) => <ProductLink key={x.id} id={x.id}>{name(x)}</ProductLink>)}</td>
                    <td>{g.code === 'allergen_unknown' ? 'Held back for shoppers with these allergies until each one is confirmed.' : g.products[0].effect}</td>
                    <td>{g.code === 'allergen_unknown' ? 'Mark each allergen as contains or free, using the label.' : g.fix}{g.source ? <> <a href={g.source} target="_blank" rel="noreferrer">Source</a></> : null}
                      {go ? <div className="bs-fixgo">{g.code === 'no_need' || g.code.startsWith('status_') ? <button type="button" className="bs-btn is-sm" onClick={() => go('messages')}>Message ayna</button> : <button type="button" className="bs-btn is-ink is-sm" onClick={() => (g.products.length > 1 ? go('edit') : go('edit', { sku: g.products[0].id }))}>{g.products.length > 1 ? `Fix in Your products (${g.products.length})` : 'Fix it'}</button>}</div> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table></div>
          ) : <EmptyState title="No issues">Every product can be recommended to every shopper ayna’s rules allow.</EmptyState>}
        </Card>
      ) : null}

      {view === 'product' ? (
        <div className="bs-split is-narrow-left">
          <nav className="bs-picklist" aria-label="Products">
            {own.map((p) => (
              <button key={p.id} type="button" aria-current={p.id === product.id ? 'true' : undefined} onClick={() => setPick(p.id)}>
                <span>{name(p)}</span><Tag tone={p.match.status === 'eligible' ? 'sky' : p.match.status === 'limited' ? 'pink' : 'dark'}>{STATUS_LABEL[p.match.status]}</Tag>
              </button>
            ))}
          </nav>
          <div className="bs-col">
            <Card title={name(product)} right={<button type="button" className="bs-btn" onClick={() => go('edit', { sku: product.id })}>Update listing</button>}>
              <h3 className="bs-h3">Needs it is matched to</h3>
              {product.match.needs.length ? <ul className="bs-chips">{product.match.needs.map((n) => <li key={n.id}><b>{n.label}</b><span>{n.strengthLabel}</span></li>)}</ul> : <p className="bs-muted">Not matched to a health need, so it is shown only when shoppers browse.</p>}
              {product.match.questions.length ? (<><h3 className="bs-h3">Shown only after the shopper answers</h3><ul className="bs-list is-plain">{product.match.questions.map((q) => <li key={q.code}><b>{q.title}.</b> {q.why}</li>)}</ul></>) : null}
              <h3 className="bs-h3">What to fix</h3>
              {product.match.issues.length ? <ul className="bs-fixes">{product.match.issues.map((i) => <li key={i.code}><Tag tone={SEV[i.severity][1]}>{SEV[i.severity][0]}</Tag><div><b>{i.title}</b><p>{i.effect}</p><p className="bs-fix">{i.fix}</p></div></li>)}</ul> : <p className="bs-muted">Nothing. This product can be recommended to every shopper ayna’s rules allow.</p>}
            </Card>
          </div>
        </div>
      ) : null}

      {view === 'grid' ? (
        <Card className="bs-tablecard" title="What shoppers with each allergy or preference see" sub="An unconfirmed allergen holds a product back. An unconfirmed leave-out only ranks it lower.">
          <div className="bs-scroll" tabIndex={0} role="region" aria-label="Table, scrolls sideways">
            <table className="bs-table bs-grid">
              <thead><tr><th scope="col">Product</th>{attrs.map((a) => <th key={a} scope="col">{a}</th>)}</tr></thead>
              <tbody>
                {own.map((p) => (
                  <tr key={p.id}>
                    <th scope="row"><ProductLink id={p.id}>{name(p)}</ProductLink></th>
                    {attrs.map((a) => { const s = p.match.sensitivities.find((x) => x.label === a); if (!s) return <td key={a} className="bs-na">n/a</td>; const [t, tone] = EFFECT[s.effect] || ['', 'neutral']; return <td key={a}><Tag tone={tone}>{t}</Tag></td>; })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="bs-legend"><Tag tone="sky">Shown</Tag> confirmed free <Tag tone="pink">Held back</Tag> not confirmed <Tag tone="dark">Left out</Tag> contains it <Tag tone="butter">Ranked lower</Tag> preference not confirmed</p>
        </Card>
      ) : null}

      <div className="bs-defs">
        {[['Eligible', 'Allowed to be recommended to a shopper, given her answers.'], ['Ranked', 'Ordered against other eligible products by fit, evidence and price.'], ['Recommended', 'Actually placed on a shopper’s shelf. Counted from real events on Performance.'], ['Demand', 'How many shoppers look for a need. Shown only with enough real data.']].map(([t, d]) => <div key={t}><b>{t}</b><p>{d}</p></div>)}
      </div>
      <Note>Paid partnerships never change matching rules or ranking.</Note>
    </div>
  );
}
