/* Retail distribution: where your products are sold, next to similar products.
   Public listing facts (the stores ayna lists for each product). */
import React, { useState } from 'react';
import { Kpi, Empty } from './ui.jsx';
import { Insights, NextSteps } from './tiles.jsx';
import { Panel, Method, ViewSwitch, RankedBars } from './charts.jsx';
import { retailMatrix } from './engine/competitive.js';
import { pct } from './engine/market.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);

export function Retail({ data, b }) {
  const [mode, setMode] = useState('matrix');
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const r = retailMatrix(data.catalog, brand);
  if (!r.rows.length) return <Empty title={`${name} has no products listed on ayna yet`}>Once products are listed, this page shows where they are sold.</Empty>;
  const listed = r.rows.filter((x) => x.count > 0);
  const findings = [
    `Your products are listed at a median of ${r.myBreadth ?? 0} ${r.myBreadth === 1 ? 'store' : 'stores'}; similar products at ${r.peerBreadth ?? 0}.`,
    r.openings.length ? `${r.openings[0]} carries ${pct(r.peerRate[r.openings[0]])} of similar products and none of yours, as far as ayna’s listings show.` : 'No store carries a large share of similar products without carrying yours.',
    listed.length < r.rows.length ? `${r.rows.length - listed.length} of your products have no store listed on ayna.` : null,
  ];
  const actions = [
    ...(r.rows.some((x) => !x.count) ? [{ text: 'Send where your unlisted products are sold', note: 'Shoppers see the store list on each product; an empty list loses clicks.' }] : []),
    ...r.openings.slice(0, 2).map((s) => ({ text: `Tell ayna if you’re sold at ${s}`, note: `${pct(r.peerRate[s])} of similar products list ${s}. If you are there, ayna adds it; if not, it may be worth a look.` })),
  ];
  return (
    <>
      <div className="ps-filters">
        <span className="ps-small ps-muted">The stores ayna lists for each product, next to the {r.peerCount} products from other brands in your categories. Listings, not stock or sales.</span>
      </div>
      <div className="ps-bento">
        <div className="b-4 b-hero"><Kpi tone="ink" icon="grid" label="Stores per product" value={String(r.myBreadth ?? 0)} den="median across your products" info="How many stores ayna lists per product, the middle value across your products. Your own site counts as one." /></div>
        <div className="b-4"><Kpi tone="pink" icon="competitors" label="Similar products" value={String(r.peerBreadth ?? 0)} den={`stores per product, ${r.peerCount} products`} /></div>
        <div className="b-4"><Kpi tone="butter" icon="target" label="Store openings" value={String(r.openings.length)} den="stores carrying 10%+ of similar products but none of yours" /></div>
        <Panel className="b-12" id="rt-matrix" title="Where each product is sold" info="Each row is one of your products, each column a store. The bottom row shows the share of similar products from other brands listed there." right={<ViewSwitch label="Show as" views={[['matrix', 'Matrix'], ['bars', 'You vs others']]} value={mode} onChange={setMode} />}>
          {mode === 'matrix' ? (
            <div className="ps-table-wrap">
              <table className="ps-table ps-rd-table">
                <thead><tr><th>Product</th>{r.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                <tbody>
                  {r.rows.map((x) => (
                    <tr key={x.id}>
                      <td>{short(x.name, name)}</td>
                      {r.cols.map((c) => <td key={c}>{x.has[c] ? <span className="ps-rd is-ok">Yes</span> : <span className="ps-rd is-na">No</span>}</td>)}
                    </tr>
                  ))}
                  <tr className="ps-ig-peer"><td><b>Similar products</b></td>{r.cols.map((c) => <td key={c}><b>{pct(r.peerRate[c])}</b></td>)}</tr>
                </tbody>
              </table>
            </div>
          ) : (
            <RankedBars unit="%" max={100} rows={r.cols.map((c) => ({ label: c, value: r.myRate[c] || 0, you: true, sub: `Similar products: ${pct(r.peerRate[c])}` }))} />
          )}
        </Panel>
        <Insights className="b-6" items={findings} />
        <NextSteps className="b-6" actions={actions.length ? actions : [{ text: 'Keep store lists current', note: 'Tell ayna when you add or leave a retailer.' }]} />
      </div>
      <Method updated="this benchmark run" scope={`${r.rows.length} of your products, ${r.peerCount} similar products`} items={[
        'Source: the “where to buy” stores in ayna’s product catalog. These are listings ayna has on file, not live stock, prices or sales.',
        'Store names are grouped: any store that isn’t a known retailer counts as the brand’s own site.',
        'History over time needs regular checks of each listing; that collection hasn’t started yet.',
      ]} />
    </>
  );
}
