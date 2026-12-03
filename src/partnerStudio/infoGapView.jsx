/* Information gaps: every listing field for your products, next to how often
   other brands in the same categories fill it. Public listing facts only. */
import React, { useState } from 'react';
import { Kpi, Empty, Drawer } from './ui.jsx';
import { Insights, NextSteps } from './tiles.jsx';
import { Panel, Method, ViewSwitch, RankedBars } from './charts.jsx';
import { FIELDS, infoGaps } from './engine/competitive.js';
import { pct } from './engine/market.js';
import { readinessFor, GAP_NAME } from './engine/readiness.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);
const Mark = ({ v }) => (v ? <span className="ps-rd is-ok">Yes</span> : <span className="ps-rd is-miss">Missing</span>);

export function InfoGaps({ data, b, go, embedded = false }) {
  const [mode, setMode] = useState('matrix');
  const [pick, setPick] = useState(null);
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const g = infoGaps(data.catalog, brand);
  if (!g.rows.length) return <Empty title={`${name} has no products listed on ayna yet`}>Once products are listed, this page shows which listing fields are filled.</Empty>;
  const sel = pick ? g.rows.find((r) => r.id === pick) : null;
  const full = g.rows.filter((r) => r.score === 100).length;
  const top = g.gaps[0];
  // Listing fields can be complete while safety facts or re-checks are still open; point there so the two pages don't disagree.
  const rd = readinessFor(b, data.catalog);
  const rdGaps = (rd.gaps || []).filter((x) => x.products.length);
  const findings = [
    `Your listings fill ${g.score}% of ${FIELDS.length} fields on average; other brands in your categories fill ${g.peerScore == null ? '–' : `${g.peerScore}%`}.`,
    top ? `Biggest gap: ${top.label.toLowerCase()} is missing on ${top.missing.length} of your products${(top.peerRate ?? 0) >= 50 ? `, while ${pct(top.peerRate)} of similar products have it` : ''}.` : 'Every field ayna tracks is filled on every product.',
    full ? `${full} of ${g.rows.length} ${g.rows.length === 1 ? 'product has' : 'products have'} every field filled.` : null,
  ];
  const actions = g.gaps.slice(0, 3).map((x) => ({ text: x.fix.replace(/\.$/, ''), note: `${x.label}: ${x.missing.map((n) => short(n, name)).join(', ')}.` }));
  return (
    <>
      {rdGaps.length ? <p className="ps-context ps-inline-note">Listing fields are one part of being ready. Still open: {rdGaps.map((x) => `${GAP_NAME[x.key].toLowerCase()} (${x.products.length})`).join(', ')}. <button type="button" className="ps-link" onClick={() => go?.('readiness')}>See your products</button></p> : null}
      <div className="ps-bento">
        <div className="b-4 b-hero"><Kpi tone="ink" icon="doc" label="Fields filled" value={`${g.score}%`} den={`average across ${g.rows.length} products`} meter={g.score} info={`Share of the ${FIELDS.length} listing fields ayna tracks that are filled, averaged across your products.`} /></div>
        <div className="b-4"><Kpi tone="pink" icon="competitors" label="Similar products" value={g.peerScore == null ? '–' : `${g.peerScore}%`} den={`of fields filled, across ${g.peerCount} similar products`} /></div>
        <div className="b-4"><Kpi tone="butter" icon="alert" label="Biggest gap" value={top ? top.label : 'None'} den={top ? `missing on ${top.missing.length} ${top.missing.length === 1 ? 'product' : 'products'}` : 'all fields filled'} /></div>
        <Panel className="b-12" id="ig-matrix" title="Fields by product" info="Each row is one of your products, each column a listing field. The bottom row shows how often similar products from other brands fill that field. Select a product for fixes." right={<><ViewSwitch label="Show as" views={[['matrix', 'Matrix'], ['bars', 'You vs others']]} value={mode} onChange={setMode} /><button type="button" className="ps-btn ps-btn--sm ps-btn--ink" onClick={() => go?.('edit')}>Update this product</button></>}>
          {mode === 'matrix' ? (
            <div className="ps-table-wrap">
              <table className="ps-table ps-rd-table">
                <thead><tr><th>Product</th>{FIELDS.map((f) => <th key={f.key}>{f.label}</th>)}<th className="ps-r">Filled</th></tr></thead>
                <tbody>
                  {g.rows.map((r) => (
                    <tr key={r.id}>
                      <td><button type="button" className="ps-link" onClick={() => setPick(r.id)}>{short(r.name, name)}</button></td>
                      {FIELDS.map((f) => <td key={f.key}><Mark v={r.checks[f.key]} /></td>)}
                      <td className="ps-r"><b>{r.score}%</b></td>
                    </tr>
                  ))}
                  <tr className="ps-ig-peer">
                    <td><b>Similar products</b><br /><span className="ps-small ps-muted">{g.peerCount} from other brands</span></td>
                    {FIELDS.map((f) => <td key={f.key}><b>{pct(g.peerRate[f.key])}</b></td>)}
                    <td className="ps-r"><b>{g.peerScore == null ? '–' : `${g.peerScore}%`}</b></td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <RankedBars unit="%" max={100} rows={FIELDS.map((f) => ({ label: f.label, value: g.myRate[f.key] || 0, you: true, sub: `Similar products: ${pct(g.peerRate[f.key])}` }))} bench={undefined} />
          )}
        </Panel>
        <Insights className="b-6" items={findings} />
        <NextSteps className="b-6" actions={actions.length ? actions : [{ text: 'Check safety facts and re-checks', note: 'On Products.', go: 'edit' }]} onGo={go} />
      </div>
      {sel ? (
        <Drawer title={short(sel.name, name)} onClose={() => setPick(null)}>
          <p className="ps-why-verdict">{sel.filled} of {FIELDS.length} fields filled.</p>
          <ul className="ps-why-list">
            {FIELDS.map((f) => <li key={f.key}><span>{f.label}{!sel.checks[f.key] ? <small>{f.fix}</small> : <small>Similar products: {pct(g.peerRate[f.key])} have it</small>}</span><b><Mark v={sel.checks[f.key]} /></b></li>)}
          </ul>
          <div className="ps-ab-row"><button type="button" className="ps-btn ps-btn--sm ps-btn--ink" onClick={() => { setPick(null); go?.('edit'); }}>Update this product</button></div>
        </Drawer>
      ) : null}
      {embedded ? null : <Method updated={data?.run?.createdAt ? new Date(data.run.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'with the latest data'} scope={`${g.rows.length} of your products, ${g.peerCount} similar products`} items={[
        'Source: ayna’s product catalog. A field counts as filled when ayna has it on file for the product; it does not judge whether the text is good.',
        'Similar products are products from other brands in the same catalog categories as yours.',
        'Fields: price, ingredients or materials, how to use, warnings, who it’s for, description, photo, buy link and where to buy.',
      ]} />}
    </>
  );
}
