/* Competitors: where each product stands among the most similar products on ayna.
   Built from published listing facts and claim research. Never calls a competitor worse.
   Figma: Brand Studio v2 / Competitors. */
import React, { useState } from 'react';
import { PageHead, Card, Stat, Tag, Note, EmptyState, ProductLink, Insight, InfoTip, PriceLadder } from './ui.jsx';
import { categoryStanding, standingInsight, peerBenchmark, PEER_MIN_BRANDS, priceLadder, ladderInsight } from '../engine/benchmarks.js';
import { DEF, SMALL } from '../engine/definitions.js';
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
  const standing = categoryStanding(data.catalog || [], brand);
  const bench = peerBenchmark(data.catalog || [], brand);
  const ladder = priceLadder(data.catalog || [], brand, product.category);

  return (
    <div className="bs-page">
      <PageHead title="Competitors" sub="Where each of your products stands among similar products on ayna. Built from listing facts and product pages, never from a judgment of which product is better." />
      {standing.length ? (
        <Card title="Your share of your categories" sub="Product views on ayna in the last export, by category. How much of the attention in your category comes to you." right={<InfoTip label="share of product views">{`${DEF.share} ${DEF.rank} ${DEF.avgBrand}`}</InfoTip>}>
          <div className="bs-standing">
            {standing.slice(0, 3).map((c) => (
              <div key={c.id} className="bs-standing-cat">
                <h3 className="bs-h3">{c.label}</h3>
                <div className="bs-standing-row">
                  <div className="bs-mini"><span>Your rank</span><b>{c.rank ? `#${c.rank} of ${c.activeBrands}` : '–'}</b><small className="bs-muted">{c.rank ? 'brands with product views' : 'no product views yet'}</small></div>
                  <div className="bs-mini"><span>Your share of views</span><b>{c.share != null ? `${Math.round(c.share)}%` : '–'}</b><small className="bs-muted">{c.mine} of {c.opened}</small></div>
                  <div className="bs-mini"><span>Average competitor</span><b>{c.avg ?? '–'}</b><small className="bs-muted">product views per brand</small></div>
                  <div className="bs-mini"><span>Brands in category</span><b>{c.brands}</b><small className="bs-muted">{c.activeBrands} with views</small></div>
                </div>
                {c.top.length ? (
                  <>
                    <p className="bs-small"><b>Most viewed in {c.label.toLowerCase()}</b></p>
                    <ol className="bs-toplist">{c.top.map((t) => <li key={t.id} className={t.you ? 'is-you' : ''}><ProductLink id={t.id}>{t.you ? `${shortName(t.name, brand)} (you)` : `${t.brand} ${shortName(t.name, t.brand)}`}</ProductLink><small>{t.opened} {t.opened === 1 ? 'view' : 'views'}</small></li>)}</ol>
                  </>
                ) : null}
              </div>
            ))}
            <Insight>{standingInsight(standing)}</Insight>
          </div>
        </Card>
      ) : null}

      <Card title="Click-through rate vs your category" sub="Where your rate falls among brands in your categories, by percentile." right={<InfoTip label="the benchmark">{`${DEF.ctr} Poor is below the 25th percentile of comparable brands, Fair 25th to 50th, Good 50th to 75th, Excellent above. Only brands with at least ${SMALL} product views count, and at least ${PEER_MIN_BRANDS} are needed.`}</InfoTip>}>
        {bench.ok ? (
          <div className="bs-bench">
            <b className="bs-stat-v">{Math.round(bench.value)}%</b>
            <div className="bs-bench-scale" role="img" aria-label={`Rated ${bench.status}`}>{['Poor', 'Fair', 'Good', 'Excellent'].map((k) => <span key={k} className={k === bench.status ? 'is-on' : ''}>{k}</span>)}</div>
            <p className="bs-small">Better than {bench.percentile}% of {bench.peers} comparable brands. Their median is {Math.round(bench.median)}%.</p>
          </div>
        ) : (
          <p className="bs-muted">{bench.reason === 'you' ? `Not enough shoppers to rate yet: your products have ${bench.opened} product ${bench.opened === 1 ? 'view' : 'views'} in this period, and a fair comparison needs ${SMALL}. ${bench.need} to go.` : `Not enough comparable brands yet: ${bench.peers} ${bench.peers === 1 ? 'brand' : 'brands'} in your categories have ${SMALL}+ product views, and ${PEER_MIN_BRANDS} are needed.`} ayna shows the rating as soon as it would be fair, instead of guessing.</p>
        )}
      </Card>

      <h2 className="bs-h2">Product by product</h2>
      <div className="bs-pickrow">
        <label htmlFor="bs-cmp">Comparing</label>
        <select id="bs-cmp" className="bs-select" value={product.id} onChange={(e) => setPick(e.target.value)}>{own.map((p) => <option key={p.id} value={p.id}>{shortName(p.name, brand)}</option>)}</select>
        <span className="bs-muted">with the {pos.peers.length} {String(product.category).replace(/-/g, ' ')} products closest in price</span>
      </div>
      <div className="bs-row3">
        <Stat def="Price on ayna's listing. Category median is the middle price of every product in the same category on ayna." label="Price" value={money(pos.price)} caption={pos.pricePct == null ? 'No price on file.' : `${Math.abs(pos.pricePct)}% ${pos.pricePct >= 0 ? 'above' : 'below'} the category median of ${money(pos.categoryMedian)} (${pos.categorySize} products)`} />
        <Stat def={`Label facts ayna has confirmed for this product (fragrance, latex, parabens and the rest), out of ${FACT_KEYS.length}. Shoppers with an allergy or preference only see products whose facts are confirmed.`} label="Label facts confirmed" value={`${pos.facts} of ${FACT_KEYS.length}`} caption={pos.peers.length ? (pos.factsRank === 1 ? `Tied for most among the ${pos.peers.length} closest products.` : `Ranks ${pos.factsRank} of ${pos.peers.length + 1}. The closest products confirm ${pos.peerFactsMin} to ${pos.peerFactsMax}.`) : 'No similar products to compare yet.'} />
        <Stat label="Where it sells" value={`${pos.stores} ${pos.stores === 1 ? 'store' : 'stores'}`} caption={pos.peerStoresMax != null ? `Similar products sell in up to ${pos.peerStoresMax}.` : ''} />
      </div>
      {ladder ? (
        <Card title={`Prices in ${String(product.category).replace(/-/g, ' ')}`} sub={`All ${ladder.items.length} priced products on ayna in this category. Hover a dot for the brand and price.`}>
          <PriceLadder ladder={ladder} focusId={product.id} name={(x) => shortName(x.name, brand)} />
          <Insight>{ladderInsight(ladder, (x) => shortName(x.name, brand))}</Insight>
        </Card>
      ) : null}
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
