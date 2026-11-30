/* Product advantage matrix: one of your products next to the most similar
   products on ayna, column by column, best value marked. Public facts plus
   the product match simulation (labeled). */
import React, { useState } from 'react';
import { Empty } from './ui.jsx';
import { Insights, NextSteps } from './tiles.jsx';
import { Panel, Method } from './charts.jsx';
import { ADV_COLS, advantageRows, selectionsByProduct, fieldsFilled } from './engine/competitive.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);

export function Advantage({ data, b, go }) {
  const cards = b.competitors || [];
  const [sku, setSku] = useState(cards[0]?.sku || '');
  const name = b.displayName || b.brand || b.name;
  if (!cards.length) return <Empty title="Strengths vs similar products covers brand partners in simulated categories">It compares each product with the most similar products on ayna. {name} isn’t in a simulated category yet.</Empty>;
  const card = cards.find((c) => c.sku === sku) || cards[0];
  const a = advantageRows(card, data.categories, fieldsFilled(data.catalog));
  const { scenarios } = selectionsByProduct(data.categories);
  const isBest = (r, c) => {
    const v = r[c.key];
    if (v == null || a.best[c.key] == null) return false;
    return c.better === 'yes' ? v === true : v === a.best[c.key];
  };
  const findings = [
    a.wins.length ? `Ahead of the similar products on ${a.wins.join(', ').toLowerCase()}.` : 'Not ahead of the similar products on any column yet.',
    a.behind.length ? `Behind on ${a.behind.join(', ').toLowerCase()}.` : 'Not behind on any column.',
    `Simulated selections count how often each product made a top 3 across ${scenarios} synthetic shopping scenarios. Simulation only, not sales.`,
  ];
  const actions = [
    ...(a.behind.includes('Ingredients') || a.behind.includes('How to use') || a.behind.includes('Listing fields filled') ? [{ text: 'Send the missing product facts', note: 'Complete listings are easier to match and easier to compare.', go: 'edit' }] : []),
    ...(a.behind.includes('Facts confirmed') ? [{ text: 'Confirm your facts are current', note: 'Confirming in Edit product information clears the overdue re-check.', go: 'edit' }] : []),
    ...(a.behind.includes('Price') ? [{ text: 'Check the price test', note: 'Your price is above the middle of similar products; the Recommendations page shows a simulated price test.' }] : []),
    { text: 'See every product side by side', note: 'Product comparison shows the full list of similar products.' },
  ].slice(0, 3);
  return (
    <>
      <div className="ps-filters">
        <label className="ps-small" htmlFor="adv-pick">Product</label>
        <select id="adv-pick" className="ps-select" value={card.sku} onChange={(e) => setSku(e.target.value)}>
          {cards.map((c) => <option key={c.sku} value={c.sku}>{short(c.name, name)}</option>)}
        </select>
        <span className="ps-small ps-muted">Compared with the {a.rows.length - 1} most similar products on ayna. Public facts, plus simulated selections.</span>
      </div>
      <div className="ps-bento">
        <Panel className="b-8" id="adv-matrix" title="Strengths vs similar products" info="Each row is a product, each column something shoppers or the matching engine look at. The best value in each column is marked. Simulated selections come from synthetic shopping scenarios, not real activity.">
          <div className="ps-table-wrap">
            <table className="ps-table ps-rd-table ps-adv">
              <thead><tr><th>Product</th>{ADV_COLS.map((c) => <th key={c.key}>{c.label}{c.key === 'selections' ? <span className="ps-sim-mini">Simulation</span> : null}</th>)}</tr></thead>
              <tbody>
                {a.rows.map((r) => (
                  <tr key={r.id} className={r.you ? 'is-you' : ''}>
                    <td><b>{r.you ? `${short(r.name, name)} (you)` : r.name}</b><br /><span className="ps-small ps-muted">{r.brand}</span></td>
                    {ADV_COLS.map((c) => <td key={c.key} className={isBest(r, c) ? 'is-best' : ''}>{c.fmt(r[c.key])}</td>)}
                  </tr>
                ))}
                <tr className="ps-ig-peer"><td><b>Middle of similar products</b></td>{ADV_COLS.map((c) => <td key={c.key}>{c.better === 'yes' ? '' : a.medians[c.key] == null ? 'N/A' : c.fmt(a.medians[c.key])}</td>)}</tr>
              </tbody>
            </table>
          </div>
          <p className="ps-small ps-muted">Marked: the best value in each column. Lower price counts as better here; a higher price can be right for a premium product.</p>
        </Panel>
        <div className="b-4 ps-stack-col ps-col12">
          <Insights items={findings} />
          <NextSteps actions={actions} onGo={go} />
          {go ? <button type="button" className="ps-link" onClick={() => go('competitors')}>Open product comparison ›</button> : null}
        </div>
      </div>
      <Method updated="this benchmark run" scope={`${cards.length} of your products`} items={[
        'Similar products: the closest products on ayna by category and price, from any brand, partner or not. Partner status never changes the comparison.',
        'Listing fields filled counts the same 9 fields as Product information gaps (price, ingredients, how to use, warnings, who it’s for, description, photo, buy link, where to buy). Ingredients, how to use and facts confirmed come from ayna’s product records. Price is the listed price ayna has on file.',
        'Simulated selections: how often the matching engine put the product in a top 3 across the synthetic shopping scenarios in its category. Not real activity, sales or clinical suitability.',
      ]} />
    </>
  );
}
