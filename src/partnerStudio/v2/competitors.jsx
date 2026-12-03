/* Competitors: where each product stands among the most similar products on ayna.
   Built from published listing facts and claim research. Never calls a competitor worse.
   Figma: Brand Studio v2 / Competitors. */
import React, { useState } from 'react';
import { PageHead, Card, Stat, Tag, Note, EmptyState, ProductLink } from './ui.jsx';
import { positionOf, factCount, shortName, LEVEL_LABEL, FACT_KEYS, competitorTakeaways } from '../engine/intel.js';

const money = (n) => (n == null ? '–' : `$${Number(n).toFixed(n % 1 ? 2 : 0)}`);
const DOC_TONE = { robust: 'sky', fair: 'sky', limited: 'butter', none: 'neutral' };

export function CompetitorsPage({ data, intel, watch = [] }) {
  const { own, brand } = intel;
  const [pick, setPick] = useState(own[0]?.id || '');
  if (!own.length) return <EmptyState title="No products listed yet" />;
  const product = own.find((p) => p.id === pick) || own[0];
  const pos = positionOf(product, data.catalog || []);
  const nm = shortName(product.name, brand);
  const watched = (data.catalog || []).filter((p) => watch.includes(p.id) && p.id !== product.id && !pos.peers.some((x) => x.id === p.id));
  const rows = [product, ...pos.peers, ...watched];
  const tk = competitorTakeaways(product, pos, brand);

  return (
    <div className="bs-page">
      <PageHead title="Competitors" sub="Where each of your products stands among similar products on ayna. Built from listing facts and product pages, never from a judgment of which product is better." />
      <div className="bs-pickrow">
        <label htmlFor="bs-cmp">Comparing</label>
        <select id="bs-cmp" className="bs-select" value={product.id} onChange={(e) => setPick(e.target.value)}>{own.map((p) => <option key={p.id} value={p.id}>{shortName(p.name, brand)}</option>)}</select>
        <span className="bs-muted">with the {pos.peers.length} {String(product.category).replace(/-/g, ' ')} products closest in price</span>
      </div>
      <div className="bs-row3">
        <Stat label="Price" value={money(pos.price)} caption={pos.pricePct == null ? 'No price on file.' : `${Math.abs(pos.pricePct)}% ${pos.pricePct >= 0 ? 'above' : 'below'} the category median of ${money(pos.categoryMedian)} (${pos.categorySize} products)`} />
        <Stat label="Label facts confirmed" value={`${pos.facts} of ${FACT_KEYS.length}`} caption={pos.peers.length ? (pos.factsRank === 1 ? `Tied for most among the ${pos.peers.length} closest products.` : `Ranks ${pos.factsRank} of ${pos.peers.length + 1}. The closest products confirm ${pos.peerFactsMin} to ${pos.peerFactsMax}.`) : 'No similar products to compare yet.'} />
        <Stat label="Where it sells" value={`${pos.stores} ${pos.stores === 1 ? 'store' : 'stores'}`} caption={pos.peerStoresMax != null ? `Similar products sell in up to ${pos.peerStoresMax}.` : ''} />
      </div>
      <Card className="bs-tablecard">
        <div className="bs-scroll">
          <table className="bs-table">
            <thead><tr><th scope="col">Product</th><th scope="col">Price</th><th scope="col">Matched to</th><th scope="col">Label facts</th><th scope="col">Claim sources</th><th scope="col">Stores</th></tr></thead>
            <tbody>
              {rows.map((p) => {
                const you = p.id === product.id;
                const lv = p.research?.level;
                return (
                  <tr key={p.id} className={you ? 'is-you' : ''}>
                    <th scope="row"><ProductLink id={p.id}>{you ? `${nm} (you)` : `${p.brand} ${shortName(p.name, p.brand)}`}</ProductLink>{watch.includes(p.id) ? <span className="bs-watch"> · watching</span> : null}</th>
                    <td>{money(p.facts?.price)}</td>
                    <td className="bs-muted">{(p.match?.needs || []).slice(0, 2).map((n) => n.label).join(', ') || 'Not matched to a need'}</td>
                    <td><b>{factCount(p).known}</b> of {FACT_KEYS.length}</td>
                    <td>{lv ? <Tag tone={DOC_TONE[lv]}>{LEVEL_LABEL[lv]}</Tag> : <span className="bs-muted">Not researched</span>}</td>
                    <td>{(p.facts?.stores || []).length}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
      {tk.length ? (
        <Card title={`What this means for ${nm}`} tone="soft">
          <ul className="bs-takeaways">{tk.map((t, i) => <li key={i}><Tag tone={t.kind === 'Strength' ? 'sky' : t.kind === 'Gap' ? 'pink' : 'neutral'}>{t.kind}</Tag><span>{t.text}</span></li>)}</ul>
        </Card>
      ) : null}
      <Note>Price and stores come from listings and brand pages checked by ayna. Label facts count the yes or no answers ayna holds for {FACT_KEYS.length} allergens and ingredients; unknown does not count. Claim sources come from claim research, a draft until reviewed. Competitor products are described only by what they publish.</Note>
    </div>
  );
}
