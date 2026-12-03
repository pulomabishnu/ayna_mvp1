/* Product performance: your products against every product in the comparison,
   by name. Real ayna activity, small numbers, never purchases. Filters: the page
   row above (period, category, compare with, product) plus chart controls here. */
import React, { useMemo, useState } from 'react';
import { Kpi, Drawer, Empty } from './ui.jsx';
import { NextSteps } from './tiles.jsx';
import { Panel, SortTable, Method, FunnelBars, ViewSwitch } from './charts.jsx';
import { C } from './chartColors.js';
import { money } from './format.js';
import { nice } from './engine/market.js';
import { compareSet } from './engine/compare.js';
import { productsOf as crProductsOf } from './engine/claimsResearch.js';
import { activityHidden } from './engine/privacy.js';
import { CohortNotice } from './privacyView.jsx';
import { DEF, NAME, noun, vsAverage, VS_LABEL, SMALL } from './engine/definitions.js';
import { rangeOf, filterSummary, MONTH_SHORT } from './engine/filters.js';

const vsCmp = (mine, avg) => { if (mine == null) return null; const v = vsAverage(mine, avg); return v ? { text: VS_LABEL[v], dir: v === 'above' ? 'up' : v === 'below' ? 'down' : 'flat' } : null; };
const pct = (v) => (v == null ? '–' : `${Math.round(v)}%`);
const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);

const QUAD = {
  win: { label: 'Strong', tip: 'More product views than average and an above-average click-through rate.', move: 'Use this listing as the model for your others.' },
  look: { label: 'Views, few clicks', tip: 'More product views than average, but a below-average click-through rate.', move: 'Check price, photos and the first lines of the description against the products that get clicks.' },
  hidden: { label: 'Clicks, few views', tip: 'Fewer product views than average, but people who view it click through.', move: 'Say plainly which need it is for and complete its facts, so it is matched to more shoppers.' },
  low: { label: 'Few views, few clicks', tip: 'Fewer product views than average and few clicks to retailer.', move: 'Name the need it is for and its key ingredient in plain words, so ayna can match it more often.' },
};

/* Product views are skewed (most products have a handful, a few have dozens), so the x axis is
   logarithmic, log(1 + views), which keeps zero on the chart (SAS, Illinois library guides). Your
   products are labelled; every other dot has a hover title. */
const LABEL_W = (s) => s.length * 6.6 + 6;
function placeLabels(mine, X, Y, box) {
  const taken = mine.map((p) => ({ x: X(p.opened) - 10, y: Y(p.ctr || 0) - 10, w: 20, h: 20 }));
  const hit = (a) => taken.some((t) => a.x < t.x + t.w && a.x + a.w > t.x && a.y < t.y + t.h && a.y + a.h > t.y);
  const out = new Map();
  for (const p of [...mine].sort((a, b) => b.opened - a.opened || (b.ctr || 0) - (a.ctr || 0))) {
    const cx = X(p.opened); const cy = Y(p.ctr || 0); const w = LABEL_W(p.label); const h = 15;
    const tries = [];
    for (const dy of [-12, 22, -28, 38, -44, 54]) {
      tries.push({ x: cx + 12, y: cy + dy - 11, anchor: 'start' });
      tries.push({ x: cx - 12 - w, y: cy + dy - 11, anchor: 'end' });
    }
    const spot = tries.map((t) => ({ ...t, w, h })).find((t) => t.x >= box.l && t.x + t.w <= box.r && t.y >= box.t && t.y + t.h <= box.b && !hit(t));
    if (!spot) continue;
    taken.push(spot);
    out.set(p.id, { x: spot.anchor === 'start' ? spot.x : spot.x + w, y: spot.y + 11, anchor: spot.anchor, lx: spot.anchor === 'start' ? spot.x - 2 : spot.x + w + 2, ly: spot.y + 7 });
  }
  return out;
}
const niceMax = (v) => [10, 20, 25, 40, 50, 60, 75, 100].find((s) => s >= v) || 100;
const LOG_TICKS = [0, 1, 2, 5, 10, 20, 50, 100, 200, 500];

function Scatter({ points, xMid, yMid, highlight, onPick }) {
  const W = 680; const H = 400; const pad = { l: 56, r: 20, t: 18, b: 54 };
  const maxV = Math.max(5, ...points.map((p) => p.opened));
  const lx = (v) => Math.log10(1 + v);
  const X = (v) => pad.l + (lx(v) / lx(maxV * 1.15)) * (W - pad.l - pad.r);
  const yMax = niceMax(Math.max(yMid, ...points.map((p) => p.ctr || 0)) * 1.1);
  const Y = (v) => H - pad.b - (Math.min(v, yMax) / yMax) * (H - pad.t - pad.b);
  const others = points.filter((p) => !p.you && p.brand !== highlight);
  const hl = points.filter((p) => !p.you && p.brand === highlight);
  const mine = points.filter((p) => p.you);
  const labels = placeLabels([...mine, ...hl.slice(0, 4)], X, Y, { l: pad.l + 2, r: W - pad.r, t: pad.t, b: H - pad.b - 2 });
  const yTicks = [0, yMax / 4, yMax / 2, (3 * yMax) / 4, yMax];
  const xTicks = LOG_TICKS.filter((t) => t <= maxV * 1.15);
  const axis = { fontSize: 11, fill: 'rgba(62,39,35,.7)' };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="ps-quad" role="group" aria-label={`${points.length} products by ${NAME.opened} and ${NAME.ctr}`}>
      {yTicks.map((t) => <line key={`g${t}`} x1={pad.l} x2={W - pad.r} y1={Y(t)} y2={Y(t)} stroke="rgba(62,39,35,.08)" />)}
      {yTicks.map((t) => <text key={`y${t}`} x={pad.l - 8} y={Y(t) + 4} textAnchor="end" {...axis}>{Math.round(t)}%</text>)}
      {xTicks.map((t) => <text key={`x${t}`} x={X(t)} y={H - pad.b + 18} textAnchor="middle" {...axis}>{t}</text>)}
      <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} stroke="rgba(62,39,35,.35)" />
      <line x1={X(xMid)} x2={X(xMid)} y1={pad.t} y2={H - pad.b} stroke="rgba(62,39,35,.4)" strokeDasharray="3 4" />
      <line x1={pad.l} x2={W - pad.r} y1={Y(yMid)} y2={Y(yMid)} stroke="rgba(62,39,35,.4)" strokeDasharray="3 4" />
      <text x={X(xMid) + 5} y={pad.t + 10} fontSize="10.5" fill="rgba(62,39,35,.8)">Average: {xMid} views</text>
      <text x={W - pad.r} y={Y(yMid) - 6} textAnchor="end" fontSize="10.5" fill="rgba(62,39,35,.8)">Average: {yMid}% click-through</text>
      <text x={(W + pad.l) / 2} y={H - 10} textAnchor="middle" fontSize="12" fill="#3e2723">{NAME.opened} (log scale)</text>
      <text x={16} y={(pad.t + H - pad.b) / 2} textAnchor="middle" fontSize="12" fill="#3e2723" transform={`rotate(-90 16 ${(pad.t + H - pad.b) / 2})`}>{NAME.ctr}</text>
      {others.map((p) => <circle key={p.id} cx={X(p.opened)} cy={Y(p.ctr || 0)} r={p.partner ? 5.5 : 4.5} fill={p.partner ? C.pink : C.rival} stroke="#fff8dc" strokeWidth="1.5" opacity={p.partner ? 0.95 : 0.7}><title>{`${p.name} (${p.brand}${p.partner ? ', ayna brand partner' : ''}): ${noun('opened', p.opened)}, ${pct(p.ctr)} click-through`}</title></circle>)}
      {hl.map((p) => <circle key={p.id} cx={X(p.opened)} cy={Y(p.ctr || 0)} r="7" fill={C.skyText} stroke="#3e2723" strokeWidth="1.5"><title>{`${p.name} (${p.brand}): ${noun('opened', p.opened)}, ${pct(p.ctr)} click-through`}</title></circle>)}
      {mine.map((p) => (
        <g key={p.id} className="ps-quad-me" onClick={() => onPick(p)} role="button" tabIndex={0} aria-label={`${p.label}: ${noun('opened', p.opened)}, ${pct(p.ctr)} click-through`} onKeyDown={(e) => { if (e.key === 'Enter') onPick(p); }}>
          <circle cx={X(p.opened)} cy={Y(p.ctr || 0)} r="8" fill={C.you} stroke="#fff8dc" strokeWidth="2.5"><title>{`${p.name}: ${noun('opened', p.opened)}, ${pct(p.ctr)} click-through. Select for details.`}</title></circle>
        </g>
      ))}
      {[...mine, ...hl].map((p) => { const l = labels.get(p.id); return l ? <line key={`c${p.id}`} x1={l.lx} y1={l.ly} x2={X(p.opened)} y2={Y(p.ctr || 0)} stroke="rgba(62,39,35,.45)" strokeWidth="1" /> : null; })}
      {[...mine, ...hl].map((p) => { const l = labels.get(p.id); return l ? <text key={`l${p.id}`} x={l.x} y={l.y} textAnchor={l.anchor} fontSize="11.5" fontWeight={p.you ? 700 : 600} fill="#3e2723" paintOrder="stroke" stroke="#fff8dc" strokeWidth="3">{p.label}</text> : null; })}
    </svg>
  );
}

export function Products({ data, b, go }) {
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const [pick, setPick] = useState(null);
  const [show, setShow] = useState('all');
  const [highlight, setHighlight] = useState('');
  const [topN, setTopN] = useState(8);
  const [q, setQ] = useState('');
  const range = rangeOf(data);
  const x = useMemo(() => compareSet(data.catalog, brand), [data.catalog, brand]);
  // Under 30 product views an above/below-average badge would read as a result; say so instead.
  const few = x.tot.opened > 0 && x.tot.opened < SMALL;
  if (activityHidden(data)) return <div className="ps-bento"><CohortNotice data={data} name={name} go={go} /></div>;
  if (!x.mine.length) return <Empty title="None of your products match these filters">Pick another category or product, or reset the filters.</Empty>;
  const myCats = new Set(x.mine.map((p) => p.category));
  const chartPool = x.products.filter((p) => p.you || (show === 'all' ? true : show === 'cats' ? myCats.has(p.category) : p.partner));
  const active = chartPool.filter((p) => p.opened > 0);
  const xMid = active.length ? Math.round((active.reduce((a, p) => a + p.opened, 0) / active.length) * 10) / 10 : 1;
  const yMid = active.length ? Math.round((active.reduce((a, p) => a + p.buy, 0) / (active.reduce((a, p) => a + p.opened, 0) || 1)) * 1000) / 10 : 0;
  const quadOf = (p) => (p.opened > xMid ? ((p.ctr || 0) >= yMid ? 'win' : 'look') : ((p.ctr || 0) >= yMid && p.buy ? 'hidden' : 'low'));
  const small = x.tot.opened < SMALL;
  const page = Object.fromEntries(crProductsOf(brand).map((p) => [p.sku, p]));
  const facts = Object.fromEntries((b.competitors || []).map((s) => [s.sku, s]));
  // Category averages, so each of your products is read against its own shelf.
  const catAvg = {};
  for (const c of myCats) {
    const ps = x.products.filter((p) => p.category === c && !p.you);
    const o = ps.reduce((a, p) => a + p.opened, 0);
    catAvg[c] = { ctr: o ? Math.round((ps.reduce((a, p) => a + p.buy, 0) / o) * 1000) / 10 : null, views: ps.filter((p) => p.opened).length ? Math.round((o / ps.filter((p) => p.opened).length) * 10) / 10 : null };
  }
  // With one month picked, each product shows its change in views vs the month before (explicit comparison window).
  const prevId = data.period?.id && data.period.id !== 'all' ? String(Number(data.period.id) - 1) : null;
  const prevLabel = prevId && MONTH_SHORT[prevId] ? MONTH_SHORT[prevId].split(' ')[0] : null;
  const rows = x.mine.map((p) => ({ ...p, label: short(p.name, name), quad: quadOf(p), catCtr: catAvg[p.category]?.ctr, catViews: catAvg[p.category]?.views, dViews: prevLabel ? p.opened - (p.months?.[prevId]?.opened || 0) : null }));
  const look = rows.filter((p) => p.quad === 'look');
  const brandsInChart = [...new Set(chartPool.filter((p) => !p.you && p.opened).map((p) => p.brand))].sort();
  const steps = [
    ...(look.length ? [{ text: `Review ${look[0].label}’s price, photos and opening lines`, note: QUAD.look.move, go: 'edit', sku: look[0].id }] : []),
    ...rows.filter((p) => p.quad === 'low').slice(0, 1).map((p) => ({ text: `Help shoppers find ${p.label}`, note: QUAD.low.move, go: 'edit', sku: p.id })),
    ...rows.filter((p) => p.quad === 'hidden').slice(0, 1).map((p) => ({ text: `Get ${p.label} in front of more shoppers`, note: QUAD.hidden.move, go: 'edit', sku: p.id })),
    { text: 'Update your products', note: 'ayna checks each change.', go: 'edit' },
  ];
  const all = x.products.filter((p) => p.opened || p.you).map((p) => ({ ...p, label: p.name }))
    .filter((p) => !q || `${p.name} ${p.brand}`.toLowerCase().includes(q.toLowerCase()));
  const sel = pick ? rows.find((r) => r.id === pick.id) : null;
  return (
    <>
      <p className="ps-context"><b>{filterSummary(data)}</b> · {x.products.length} products from {x.brandCount} brands · team and bots excluded</p>
      <div className="ps-bento">
        <div className="b-12 ps-kpirow">
        <div className="b-kpi"><Kpi label={NAME.opened} value={String(x.tot.opened)} den={x.avg.opened == null ? '' : `Average competitor: ${x.avg.opened}`} cmp={few ? null : vsCmp(x.tot.opened, x.avg.opened)} info={`${DEF.opened} ${DEF.avgBrand}`} calc={{ period: range }} /></div>
        <div className="b-kpi"><Kpi label={NAME.buy} value={String(x.tot.buy)} den={x.avg.buy == null ? '' : `Average competitor: ${x.avg.buy}`} cmp={few ? null : vsCmp(x.tot.buy, x.avg.buy)} info={`${DEF.buy} ${DEF.avgBrand}`} calc={{ period: range }} /></div>
        <div className="b-kpi"><Kpi label={NAME.ctr} value={pct(x.ctr)} den={x.avg.ctr == null ? '' : `Average competitor: ${pct(x.avg.ctr)}`} cmp={few ? null : vsCmp(x.ctr, x.avg.ctr)} info={DEF.ctr} calc={{ num: x.tot.buy, den: x.tot.opened, unit: 'product views', period: range }} /></div>
        <div className="b-kpi"><Kpi label={NAME.seen} value={['8', '9'].includes(data.period?.id) ? 'Not tracked' : String(x.tot.seen)} den={['8', '9'].includes(data.period?.id) ? 'tracked from Oct 28' : data.period?.id === '10' ? 'Oct 28 to 31 only' : x.avg.seen == null ? '' : `Average competitor: ${x.avg.seen}`} info={DEF.seen} calc={{ period: range }} /></div>
        <div className="b-kpi"><Kpi label="Products with views" value={`${x.mine.filter((p) => p.opened).length} of ${x.mine.length}`} den="of your products, for the filters above" /></div>
        </div>
        {small ? <p className="ps-note b-12">Fewer than {SMALL} product views in this period, so comparisons with other brands and the product chart are hidden. One shopper could swing them. Every number is in the table below.</p> : null}
        {x.tot.opened < SMALL ? null : (<>
        <Panel className="b-8" id="pp-quad" title="Product views and click-through rate" info={`Each dot is one product. Further right = more ${NAME.opened.toLowerCase()} (log scale, so small numbers stay readable). Higher = a bigger share of viewers clicked to a retailer. Dashed lines are the averages of the products shown. ${DEF.ctr}`} right={<>
          <ViewSwitch label="Show" views={[['all', 'All products'], ['cats', 'Your categories'], ['partners', 'ayna partners']]} value={show} onChange={(v) => { setShow(v); setHighlight(''); }} />
          <select className="ps-select ps-select--sm" aria-label="Highlight a brand" value={highlight} onChange={(e) => setHighlight(e.target.value)}>
            <option value="">Highlight a brand</option>
            {brandsInChart.map((br) => <option key={br} value={br}>{br}</option>)}
          </select>
        </>}>
          <Scatter points={chartPool.map((p) => ({ ...p, label: p.you ? short(p.name, name) : short(p.name, p.brand) }))} xMid={xMid} yMid={yMid} highlight={highlight} onPick={setPick} />
          <div className="ps-legend">
            <span><i style={{ background: C.you }} />{name} (you)</span>
            <span><i style={{ background: C.pink }} />ayna partners</span>
            <span><i style={{ background: C.rival }} />Other brands</span>
            {highlight ? <span><i style={{ background: C.skyText }} />{highlight}</span> : null}
            <span className="ps-muted">{chartPool.length} products, {active.length} with views</span>
          </div>
        </Panel>
        <Panel className="b-4" id="pp-read" title="How to read it" info="Each of your products falls in one of four groups, compared with the averages of the products shown.">
          <dl className="ps-groups">
            {['win', 'look', 'hidden', 'low'].map((k) => <div key={k}><dt>{QUAD[k].label}<span>{x.tot.opened < SMALL ? '' : `${rows.filter((r) => r.quad === k).length} of yours`}</span></dt><dd>{QUAD[k].tip}</dd></div>)}
          </dl>
          {x.tot.opened < SMALL ? <p className="ps-small ps-muted">Your products have {x.tot.opened} product views in this period, too few to place them in a group yet.</p> : null}
        </Panel>
        </>)}
        <Panel className="b-12" id="pp-tbl" title="Your products" info="Each of your products against the other products in its own category. Select a product for details.">
          <SortTable rows={rows} initial={{ key: 'opened', dir: 'desc' }} columns={[
            { key: 'label', label: 'Product', render: (p) => <><button type="button" className="ps-link" onClick={() => setPick(p)}>{p.label}</button><small className="ps-cell-sub">{nice(p.category)}</small></> },
            { key: 'opened', label: NAME.opened, num: true },
            ...(prevLabel ? [{ key: 'dViews', label: `Views vs ${prevLabel}`, num: true, render: (p) => (p.dViews > 0 ? `+${p.dViews}` : p.dViews < 0 ? `\u2212${Math.abs(p.dViews)}` : 'Same') }] : []),
            { key: 'buy', label: NAME.buy, num: true },
            { key: 'ctr', label: NAME.ctr, num: true, render: (p) => pct(p.ctr) },
            { key: 'catCtr', label: 'Category click-through', num: true, render: (p) => pct(p.catCtr) },
            ...(x.tot.opened < SMALL ? [] : [{ key: 'quad', label: 'Group', sortValue: (p) => p.quad, render: (p) => <span className={`ps-qpill is-${p.quad}`}>{QUAD[p.quad].label}</span> }]),
          ]} />
        </Panel>
        <Panel className="b-5" id="pp-fun" title="Product views to retailer clicks" info="Different people at each step, for your products and the filters above.">
          <FunnelBars steps={[
            { label: NAME.opened, n: x.tot.opened },
            { label: NAME.buy, n: x.tot.buy },
          ]} />
        </Panel>
        <NextSteps className="b-7" title="Next steps" actions={steps} onGo={go} />
        <Panel className="b-12" id="pp-all" title="Every product compared" info="Every product with at least one view for the filters above, named by brand. Your products are highlighted; ayna partners are tagged. Partnering never changes rankings." right={<>
          <input className="ps-input ps-input--sm" type="search" placeholder="Search product or brand" aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
          <ViewSwitch label="Rows" views={[['8', 'Top 8'], ['50', 'Top 50'], ['9999', 'All']]} value={String(topN)} onChange={(v) => setTopN(Number(v))} />
        </>}>
          <SortTable noun="products" key={`${topN}-${q}`} rows={all} rowClass={(p) => (p.you ? 'is-you' : '')} initial={{ key: 'opened', dir: 'desc' }} limit={topN} columns={[
            { key: 'label', label: 'Product', render: (p) => <>{p.name}{p.partner && !p.you ? <span className="ps-tag">ayna partner</span> : null}</> },
            { key: 'brand', label: 'Brand', render: (p) => (p.you ? `${p.brand} (you)` : p.brand) },
            { key: 'category', label: 'Category', render: (p) => nice(p.category) },
            { key: 'opened', label: NAME.opened, num: true },
            { key: 'buy', label: NAME.buy, num: true },
            { key: 'ctr', label: NAME.ctr, num: true, render: (p) => pct(p.ctr) },
          ]} />
        </Panel>
      </div>
      {sel ? (
        <Drawer title={sel.label} onClose={() => setPick(null)}>
          <p className="ps-why-verdict">{QUAD[sel.quad].label}. {QUAD[sel.quad].tip}</p>
          <ul className="ps-why-list">
            <li><span>{NAME.seen}</span><b>{sel.seen}</b></li>
            <li><span>{NAME.opened}<small>Category average {sel.catViews ?? '–'}</small></span><b>{sel.opened}</b></li>
            <li><span>{NAME.detail}</span><b>{sel.detail}</b></li>
            <li><span>{NAME.buy}<small>Not purchases</small></span><b>{sel.buy}</b></li>
            <li><span>{NAME.ctr}<small>Category {pct(sel.catCtr)}</small></span><b>{pct(sel.ctr)}</b></li>
          </ul>
          <section>
            <h3 className="ps-why-h">What to do</h3>
            <p className="ps-small">{QUAD[sel.quad].move}</p>
          </section>
          <section>
            <h3 className="ps-why-h">Listing facts</h3>
            <ul className="ps-why-list">
              <li><span>Price on ayna</span><b>{sel.facts?.price != null ? money(sel.facts.price) : facts[sel.id]?.price != null ? money(facts[sel.id].price) : 'Not on file'}</b></li>
              <li><span>Product facts complete</span><b>{facts[sel.id]?.completeness != null ? `${facts[sel.id].completeness}%` : '–'}</b></li>
              <li><span>Claims on the product page</span><b>{page[sel.id] ? (page[sel.id].claims.length ? `${page[sel.id].claims.length} ${page[sel.id].claims.length === 1 ? 'claim' : 'claims'}` : 'None') : 'Not checked yet'}</b></li>
            </ul>
          </section>
          <div className="ps-ab-row">
            <button type="button" className="ps-btn ps-btn--sm ps-btn--ink" onClick={() => { setPick(null); go?.('edit'); }}>Update this product</button>
            <button type="button" className="ps-btn ps-btn--sm" onClick={() => { setPick(null); go?.('competitors'); }}>Compare with similar products</button>
          </div>
          <p className="ps-small ps-muted">{range}. Different people per product; ayna team and bots excluded.</p>
        </Drawer>
      ) : null}
      <Method updated={range} scope={`${x.products.length} products compared`} items={[
        `Source: ayna app and website activity in PostHog, ${range}. Each number counts different people, once per product. ayna team accounts and bots are excluded.`,
        `${DEF.opened} ${DEF.buy} ${DEF.ctr}`,
        `${NAME.seen} are recorded on the Explore page only, since Oct 28, so they are not used as a denominator.`,
        'Chart: the x axis is logarithmic (log of 1 + views) because a few products have many views and most have a few. Dashed lines are the average views per product with any views and the overall click-through rate of the products shown.',
        'Clicks to retailer are not purchases. ayna does not yet receive confirmed sales from retailers or affiliate networks.',
      ]} />
    </>
  );
}
