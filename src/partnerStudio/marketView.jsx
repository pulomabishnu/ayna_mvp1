/* Market opportunities: where shoppers look on ayna by category, your share of
   it, and every brand by name. Aggregate activity only, no individual data. */
import React, { useState } from 'react';
import { Kpi, Drawer } from './ui.jsx';
import { NextSteps } from './tiles.jsx';
import { Panel, SortTable, Method, RankedBars, ViewSwitch } from './charts.jsx';
import { C } from './chartColors.js';
import { marketRollup, rate, pct } from './engine/market.js';
import { compareSet } from './engine/compare.js';
import { activityHidden } from './engine/privacy.js';
import { CohortNotice } from './privacyView.jsx';
import { DEF, NAME, vsAverage, VS_LABEL } from './engine/definitions.js';
import { rangeOf, filterSummary } from './engine/filters.js';

export function Market({ data, b, go }) {
  const brand = b.brand || b.name;
  const [pick, setPick] = useState(null);
  const [mode, setMode] = useState('table');
  const [catShow, setCatShow] = useState('all');
  const [q, setQ] = useState('');
  const [topN, setTopN] = useState(15);
  const range = rangeOf(data);
  if (activityHidden(data)) return <div className="ps-bento"><CohortNotice data={data} name={b.displayName || brand} go={go} /></div>;
  const rows = marketRollup(data.catalog, brand);
  const active = rows.filter((r) => r.opened > 0);
  const totalViews = rows.reduce((a, r) => a + r.opened, 0);
  const mineCats = rows.filter((r) => r.mine > 0);
  // Average competing brand's share in a category = (100% - your share) / (brands - 1); overall weighted by category views.
  const compAvgOf = (r) => (r.brandCount > 1 && r.opened ? Math.round(((100 - (r.myShare || 0)) / (r.brandCount - 1)) * 10) / 10 : null);
  const myViews = mineCats.reduce((a, r) => a + r.myOpened, 0);
  const myShareAll = rate(myViews, mineCats.reduce((a, r) => a + r.opened, 0));
  const wCats = mineCats.filter((r) => compAvgOf(r) != null && r.opened);
  const compAvg = wCats.length ? Math.round((wCats.reduce((a, r) => a + compAvgOf(r) * r.opened, 0) / wCats.reduce((a, r) => a + r.opened, 0)) * 10) / 10 : null;
  const vs = vsAverage(myShareAll, compAvg);
  const inMine = compareSet(data.catalog.filter((p) => mineCats.some((c) => c.id === (p.category || 'other'))), brand);
  const perProd = active.map((r) => r.perProduct).sort((a, c) => a - c);
  const medPer = perProd.length ? perProd[Math.floor(perProd.length / 2)] : 0;
  const gaps = active.filter((r) => !r.mine && r.perProduct >= medPer && r.products >= 2);
  const myWeak = mineCats.filter((r) => r.opened >= 5).sort((a, c) => (a.myShare || 0) - (c.myShare || 0))[0];
  const steps = [
    ...(myWeak ? [{ text: `Grow your share in ${myWeak.label.toLowerCase()}`, note: `You have ${pct(myWeak.myShare)} of its product views; ${myWeak.leaders[0]?.brand || 'the leader'} has the most. Compare listings side by side.`, go: 'competitors' }] : []),
    ...(gaps[0] ? [{ text: `Look at ${gaps[0].label.toLowerCase()}`, note: `${gaps[0].perProduct} views per product and you have nothing listed there. One input for a product decision, not a forecast.` }] : []),
    { text: 'Check where competitors sell', note: 'Where competitors sell lists the retailers next to similar products.', go: 'retail' },
  ];
  const catRows = (catShow === 'mine' ? mineCats : rows).map((r) => ({ ...r, compAvg: compAvgOf(r), vs: r.mine ? vsAverage(r.myShare || 0, compAvgOf(r)) : null, leader: r.leaders[0]?.opened ? r.leaders[0].brand : '–', share: rate(r.opened, totalViews) }));
  const brands = compareSet(data.catalog, brand).brands
    .filter((r) => r.opened || r.you)
    .filter((r) => !q || r.brand.toLowerCase().includes(q.toLowerCase()));
  const sel = pick ? rows.find((r) => r.id === pick) : null;
  return (
    <>
      <p className="ps-context">Showing: <b>{filterSummary(data)}</b>. Product views added up by category, every brand by name. ayna team and bots excluded.</p>
      <div className="ps-bento">
        <div className="b-12 ps-kpirow">
        <div className="b-kpi"><Kpi label="Your share of product views" value={pct(myShareAll)} den={`in the ${mineCats.length} ${mineCats.length === 1 ? 'category' : 'categories'} you sell in`} info={DEF.share} calc={{ num: myViews, den: mineCats.reduce((a, r) => a + r.opened, 0), unit: 'product views in your categories', period: range }} /></div>
        <div className="b-kpi"><Kpi label="Average competitor share" value={compAvg == null ? 'N/A' : `${compAvg}%`} den={vs ? `You are ${VS_LABEL[vs].toLowerCase()}` : 'No other brand in your categories'} info="(100% minus your share) ÷ the number of other brands in each of your categories, weighted by how many product views each category gets." /></div>
        <div className="b-kpi"><Kpi label="Rank in your categories" value={inMine.rank ? `#${inMine.rank}` : 'Not ranked'} den={inMine.rank ? `of ${inMine.activeBrands} brands with views` : 'No product views yet'} info={DEF.rank} /></div>
        <div className="b-kpi"><Kpi label="Categories with views" value={`${active.length} of ${rows.length}`} den={active[0] ? `Most viewed: ${active[0].label} (${rate(active[0].opened, totalViews)}%)` : ''} /></div>
        <div className="b-kpi"><Kpi label="Open categories" value={String(gaps.length)} den="Above-median views per product, none of yours" info="Categories with above-median product views per product and at least two products listed, where you have nothing listed." /></div>
        </div>
        <Panel className="b-12" id="mk-cats" title="Categories" info="Product views by category, added up across products (a person who views two products in a category counts twice). Click a category for every brand in it." right={<>
          <ViewSwitch label="Categories" views={[['all', 'All categories'], ['mine', 'Yours only']]} value={catShow} onChange={setCatShow} />
          <ViewSwitch label="Show as" views={[['table', 'Table'], ['chart', 'Chart']]} value={mode} onChange={setMode} />
        </>}>
          {mode === 'chart' ? (
            <>
              <RankedBars unit="" rows={catRows.filter((r) => r.opened).slice(0, 15).map((r) => ({ label: r.label, onOpen: () => setPick(r.id), value: r.opened, you: r.mine > 0, color: C.rival, sub: `${r.products} products, ${r.brandCount} brands${r.mine ? `, your share ${pct(r.myShare)}` : ''}` }))} />
              <div className="ps-legend"><span><i style={{ background: C.you }} />You sell in this category</span><span><i style={{ background: C.rival }} />You don’t</span></div>
            </>
          ) : (
            <SortTable limit={15} rows={catRows} rowClass={(r) => (r.mine ? 'is-you' : '')} initial={{ key: 'myShare', dir: 'desc' }} columns={[
              { key: 'label', label: 'Category', render: (r) => <button type="button" className="ps-link" onClick={() => setPick(r.id)}>{r.label}</button> },
              { key: 'products', label: 'Products', num: true },
              { key: 'brandCount', label: 'Brands', num: true },
              { key: 'opened', label: NAME.opened, num: true },
              { key: 'perProduct', label: 'Views per product', num: true },
              { key: 'ctr', label: NAME.ctr, num: true, render: (r) => pct(r.ctr) },
              { key: 'leader', label: 'Most viewed brand' },
              { key: 'myShare', label: 'Your share', num: true, sortValue: (r) => (r.mine ? r.myShare || 0 : -1), render: (r) => (r.mine ? pct(r.myShare ?? 0) : '–') },
              { key: 'compAvg', label: 'Average competitor', num: true, sortValue: (r) => r.compAvg ?? -1, render: (r) => (r.mine && r.compAvg != null ? `${r.compAvg}%` : '–') },
              { key: 'vs', label: 'You vs average', sortValue: (r) => (r.mine ? (r.myShare || 0) - (r.compAvg || 0) : -999), render: (r) => (r.vs ? <span className={`ps-vs is-${r.vs}`}>{VS_LABEL[r.vs]}</span> : '–') },
            ]} />
          )}
        </Panel>
        <Panel className="b-12" id="mk-brands" title="Brands" info="Every brand with product views in this view, by name. ayna brand partners are tagged; partnering never changes rankings." right={<>
          <input className="ps-input ps-input--sm" type="search" placeholder="Search brand" aria-label="Search brands" value={q} onChange={(e) => setQ(e.target.value)} />
          <ViewSwitch label="Rows" views={[['15', 'Top 15'], ['50', 'Top 50'], ['9999', 'All']]} value={String(topN)} onChange={(v) => setTopN(Number(v))} />
        </>}>
          <SortTable key={`${topN}-${q}`} rows={brands.map((r) => ({ ...r, id: r.brand }))} rowClass={(r) => (r.you ? 'is-you' : '')} initial={{ key: 'opened', dir: 'desc' }} limit={topN} columns={[
            { key: 'rank', label: '#', num: true, render: (r) => r.rank ?? '–' },
            { key: 'brand', label: 'Brand', render: (r) => <>{r.brand}{r.you ? ' (you)' : ''}{r.partner && !r.you ? <span className="ps-tag">Brand partner</span> : null}</> },
            { key: 'products', label: 'Products', num: true },
            { key: 'opened', label: NAME.opened, num: true },
            { key: 'share', label: NAME.share, num: true, render: (r) => pct(r.share) },
            { key: 'buy', label: NAME.buy, num: true },
            { key: 'ctr', label: NAME.ctr, num: true, render: (r) => pct(r.ctr) },
          ]} />
        </Panel>
        <NextSteps className="b-12" title="Next steps" actions={steps} onGo={go} />
      </div>
      {sel ? (
        <Drawer title={sel.label} onClose={() => setPick(null)}>
          <p className="ps-why-verdict">{sel.mine ? `You have ${sel.mine} ${sel.mine === 1 ? 'product' : 'products'} here and ${pct(sel.myShare ?? 0)} of its product views${compAvgOf(sel) != null ? `; the average competing brand has ${compAvgOf(sel)}%` : ''}.` : 'You have no products in this category.'}</p>
          <div className="ps-why-kpis">
            <div><span className="ps-num">{sel.opened}</span><small>{NAME.opened.toLowerCase()}</small></div>
            <div><span className="ps-num">{sel.perProduct}</span><small>views per product</small></div>
            <div><span className="ps-num">{pct(sel.ctr)}</span><small>click-through rate</small></div>
          </div>
          <section>
            <h3 className="ps-why-h">Every brand in {sel.label.toLowerCase()}</h3>
            <ul className="ps-why-list">
              {[...sel.byBrand.values()].sort((a, c) => c.opened - a.opened || c.buy - a.buy).map((l) => <li key={l.brand}><span>{l.brand}{l.brand === brand ? ' (you)' : ''}<small>{l.products} {l.products === 1 ? 'product' : 'products'}{l.partner && l.brand !== brand ? ' · Brand partner' : ''}</small></span><b>{l.opened} views · {l.buy} clicks</b></li>)}
            </ul>
          </section>
          <p className="ps-small ps-muted">{range}. Small numbers: read them as direction, not proof.</p>
        </Drawer>
      ) : null}
      <Method updated={range} scope={`${rows.length} categories, ${data.catalog.length} products`} items={[
        `Source: ayna app and website activity in PostHog, ${range}, added up by product category. ayna team accounts and bots are excluded. No individual shopper data.`,
        `${DEF.share} Category totals add products together, so one person who views two products in a category counts twice.`,
        'Average competitor share: (100% minus your share) ÷ the number of other brands in that category. Above or below average means more than 10% higher or lower.',
        'Open categories: above-median product views per product, at least two products listed, and none from your brand.',
        'This shows where shoppers look on ayna today. It is not a forecast and does not cover activity outside ayna.',
      ]} />
    </>
  );
}
