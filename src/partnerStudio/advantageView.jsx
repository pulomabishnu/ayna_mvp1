/* Product advantage matrix: one of your products next to the most similar
   products on ayna, column by column, best value marked. Public facts plus
   the product match simulation (labeled). */
import React, { useState } from 'react';
import { Empty } from './ui.jsx';
import { Insights, NextSteps } from './tiles.jsx';
import { Panel, Method } from './charts.jsx';
import { ADV_COLS, advantageRows, fieldsFilled } from './engine/competitive.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);

export function Advantage({ data, b, go }) {
  const cards = b.competitors || [];
  const [sku, setSku] = useState(cards[0]?.sku || '');
  const name = b.displayName || b.brand || b.name;
  if (!cards.length) return <Empty title="Strengths vs similar products covers ayna partners in simulated categories">It compares each product with the most similar products on ayna. {name} isn’t in a simulated category yet.</Empty>;
  const card = cards.find((c) => c.sku === sku) || cards[0];
  const a = advantageRows(card, data.categories, fieldsFilled(data.catalog), Object.fromEntries((data.catalog || []).filter((p) => p.facts).map((p) => [p.id, p.facts])));
  // Hide columns where every product has the same value: they don't separate anyone.
  const cols = ADV_COLS.filter((c) => c.key === 'price' || c.key === 'selections' || new Set(a.rows.map((r) => String(r[c.key]))).size > 1);
  const isBest = (r, c) => {
    const v = r[c.key];
    if (v == null || a.best[c.key] == null) return false;
    return c.better === 'yes' ? v === true : v === a.best[c.key];
  };
  const findings = [
    a.wins.length ? `Ahead on: ${a.wins.join(', ').toLowerCase()}.` : 'Not ahead on any column.',
    a.behind.length ? `Behind on: ${a.behind.join(', ').toLowerCase()}.` : 'Not behind on any column.',
  ];
  const actions = [
    ...(a.behind.includes('Ingredients') || a.behind.includes('How to use') || a.behind.includes('Listing fields filled') ? [{ text: 'Send the missing product facts', note: 'Complete listings match more often.', go: 'edit' }] : []),
    ...(a.behind.includes('Facts confirmed') ? [{ text: 'Confirm your facts are current', note: 'Clears the overdue re-check.', go: 'edit' }] : []),
    ...(a.behind.includes('Price') ? [{ text: 'Check the price test', note: 'Your price is above the middle.', go: 'losses' }] : []),
    { text: 'See every product side by side', note: 'On Compare products.', go: 'competitors' },
  ].slice(0, 3);
  return (
    <>
      <div className="ps-filters">
        <label className="ps-small" htmlFor="adv-pick">Product</label>
        <select id="adv-pick" className="ps-select" value={card.sku} onChange={(e) => setSku(e.target.value)}>
          {cards.map((c) => <option key={c.sku} value={c.sku}>{short(c.name, name)}</option>)}
        </select>
        <span className="ps-small ps-muted">vs the {a.rows.length - 1} most similar products</span>
      </div>
      <div className="ps-bento">
        <Panel className="b-8" id="adv-matrix" title="Strengths vs similar products" info="Each row is a product, each column something shoppers or ayna’s matching look at. The best value in each column is marked. Simulated selections come from test shoppers, not real activity.">
          <div className="ps-table-wrap">
            <table className="ps-table ps-rd-table ps-adv">
              <thead><tr><th>Product</th>{cols.map((c) => <th key={c.key}>{c.label}{c.key === 'selections' ? <span className="ps-sim-mini">Simulation</span> : null}</th>)}</tr></thead>
              <tbody>
                {a.rows.map((r) => (
                  <tr key={r.id} className={r.you ? 'is-you' : ''}>
                    <td><b>{r.you ? `${short(r.name, name)} (you)` : r.name}</b><br /><span className="ps-small ps-muted">{r.brand}</span></td>
                    {cols.map((c) => <td key={c.key} className={isBest(r, c) ? 'is-best' : ''}>{c.fmt(r[c.key])}</td>)}
                  </tr>
                ))}
                <tr className="ps-ig-peer"><td><b>Middle of similar products</b></td>{cols.map((c) => <td key={c.key}>{c.better === 'yes' ? '\u2013' : a.medians[c.key] == null ? '–' : c.fmt(a.medians[c.key])}</td>)}</tr>
              </tbody>
            </table>
          </div>
          <p className="ps-small ps-muted">Underlined: best in column (lowest price, highest otherwise). Columns where every product ties are hidden.</p>
        </Panel>
        <div className="b-4 ps-stack-col ps-col12">
          <Insights items={findings} />
          <NextSteps actions={actions} onGo={go} />
        </div>
      </div>
      <Method updated={data?.run?.createdAt ? new Date(data.run.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'with the latest data'} scope={`${cards.length} of your products`} items={[
        'Similar products: the closest products on ayna by category and price, from any brand, partner or not. Partner status never changes the comparison.',
        'Listing fields filled counts the same 9 fields as Listing fields (price, ingredients, how to use, warnings, who it’s for, description, photo, buy link, where to buy). Ingredients, how to use and facts confirmed come from ayna’s product records. Price is the listed price ayna has on file.',
        'Simulated selections: how often ayna’s matching put the product in a top 3 across the test shoppers in its category. Not real activity, sales or clinical suitability.',
      ]} />
    </>
  );
}
