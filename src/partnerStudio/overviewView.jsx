/* Overview: headline numbers with a comparison each, then your products, site
   traffic, category share and next steps. Real activity uses the filter row; the
   simulation summary at the bottom is labelled and never mixed in. */
import React, { useEffect, useState } from 'react';
import { accessTokenFromBrowser } from './auth.js';
import { Empty, Drawer } from './ui.jsx';
import { KpiCard as Kpi } from './kpiCard.jsx';
import { Panel, RankedBars, Method, ViewSwitch, SortTable } from './charts.jsx';
import { ActionPreview } from './actionsBoard.jsx';
import { NextSteps } from './tiles.jsx';
import { pct } from './engine/market.js';
import { compareSet } from './engine/compare.js';
import { groupActions } from './engine/actionGroups.js';
import { activityHidden } from './engine/privacy.js';
import { CohortNotice } from './privacyView.jsx';
import { DEF, NAME, noun, vsAverage, VS_LABEL, SMALL } from './engine/definitions.js';
import { rangeOf, filterSummary, previousMonth } from './engine/filters.js';
import { readinessFor } from './engine/readiness.js';
import { alertsFor } from './engine/history.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);
const METRIC = { opened: NAME.opened, buy: NAME.buy, ctr: NAME.ctr };
const vsText = (mine, avg, unit = '') => (avg == null ? 'No other brand to compare with' : `Average competitor: ${unit === '%' ? Math.round(avg) : avg}${unit}`);
const vsCmp = (mine, avg) => { if (mine == null) return null; const v = vsAverage(mine, avg); return v ? { text: VS_LABEL[v], dir: v === 'above' ? 'up' : v === 'below' ? 'down' : 'flat' } : null; };

const REVIEW = { new: 'Submitted', in_review: 'In review', done: 'Verified' };

/** The one thing to do now, one click from the exact product and field. */
function NextAction({ a, count, go }) {
  if (!a) return <section className="ps-card ps-next is-clear" aria-label="Your next action"><span className="ps-next-k">Your next action</span><h2>Nothing needs attention right now</h2><p>ayna re-checks your product facts on a schedule. New issues appear here first.</p></section>;
  return (
    <section className="ps-card ps-next" aria-label="Your next action">
      <span className="ps-next-k">Your next action</span>
      <h2>{a.title}</h2>
      {a.issue ? <p>{a.issue}</p> : null}
      <div className="ps-next-btns">
        <button type="button" className="ps-btn ps-btn--ink" onClick={() => (a.sku ? go('edit', { sku: a.sku, field: a.field }) : go(a.go || 'actions'))}>{a.sku ? 'Review product' : ({ edit: 'Update products', competitors: 'Compare products', products: 'See activity', losses: 'See why', share: 'See selection share', market: 'See categories', retail: 'See stores', readiness: 'Review products' }[a.go] || 'See details')}</button>
        {count > 1 ? <button type="button" className="ps-btn" onClick={() => go('actions')}>See all actions ({count})</button> : null}
      </div>
    </section>
  );
}

/** Updates the brand sent to ayna, with their review status. */
function useSubmissions(brand, fetcher, on) {
  const [rows, setRows] = useState(null);
  useEffect(() => {
    if (!on) return undefined;
    let live = true;
    const t = accessTokenFromBrowser();
    fetcher(`/api/partner-submissions?brand=${encodeURIComponent(brand)}`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })
      .then((r) => (r.ok ? r.json() : { submissions: [] }))
      .then((j) => { if (live) setRows(j.submissions || []); })
      .catch(() => { if (live) setRows([]); });
    return () => { live = false; };
  }, [brand, fetcher, on]);
  return rows;
}

/** Product health at a glance: how many products are ready, what is holding the rest, and what is with ayna. */
function ProductHealth({ r, rows, go, listed = 0 }) {
  // A due re-check is routine, not a gap: it gets its own line instead of making every product look not ready.
  const checked = r.products.filter((p) => p.score != null);
  const ready = checked.filter((p) => Object.entries(p.checks).every(([k, v]) => k === 'fresh' || v !== false)).length;
  const held = r.products.filter((p) => p.checks.engine === false).length;
  const due = r.products.filter((p) => p.checks.fresh === false).length;
  const gaps = r.products.filter((p) => p.checks.price === false || p.checks.materials === false || p.checks.instructions === false).length;
  const pending = (rows || []).filter((x) => x.status !== 'done');
  const lines = [
    held ? [`${held} held back by missing safety facts`, 'is-warn'] : null,
    gaps ? [`${gaps} missing listing details`, 'is-warn'] : null,
    due ? [`${due} due for a re-check`, 'is-due'] : null,
    pending.length ? [`${pending.length} ${pending.length === 1 ? 'update' : 'updates'} with ayna for review`, 'is-ok'] : null,
  ].filter(Boolean);
  if (!checked.length) {
    return (
      <section className="ps-card ps-health" aria-label="Your products on ayna">
        <span className="ps-next-k">Your products on ayna</span>
        <p className="ps-health-n"><b>{listed}</b> {listed === 1 ? 'product' : 'products'} on ayna</p>
        <p className="ps-small">Readiness checks cover the categories ayna’s recommendation tests include. Yours aren’t in one yet. Keep each listing complete and current so shoppers can find it.</p>
        <button type="button" className="ps-link" onClick={() => go('edit')}>Review products</button>
      </section>
    );
  }
  return (
    <section className="ps-card ps-health" aria-label="Your products on ayna">
      <span className="ps-next-k">Your products on ayna</span>
      <p className="ps-health-n"><b>{ready}</b> of {checked.length} ready to be recommended</p>
      <div className="ps-health-bar" role="meter" aria-valuemin={0} aria-valuemax={checked.length || 1} aria-valuenow={ready} aria-label="Products ready"><i style={{ width: `${checked.length ? (ready / checked.length) * 100 : 0}%` }} /></div>
      {lines.length ? <ul>{lines.map(([t, c]) => <li key={t}><i className={c} aria-hidden="true" />{t}</li>)}</ul> : <p className="ps-small">Every product passes every check.</p>}
      <button type="button" className="ps-link" onClick={() => go('readiness')}>{due ? 'Confirm or update products' : 'Review products'}</button>
    </section>
  );
}

/** What changed since the last data update: competitor prices, new or removed similar products, your share. */
function Changes({ items }) {
  const [all, setAll] = useState(false);
  // Only shown when something changed; an empty card is noise.
  if (!items.length) return null;
  const icon = { price: '$', new: '+', gone: '\u2212', share: '%' };
  return (
    <section className="ps-card ps-changes" aria-label="Since the last update">
      <div className="ps-changes-head"><span className="ps-next-k">Since the last update</span>{items.length > 4 ? <button type="button" className="ps-link" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${items.length}`}</button> : null}</div>
      <ul>{items.slice(0, all ? 50 : 4).map((a) => <li key={a.text}><i className={`is-${a.kind}`} aria-hidden="true">{icon[a.kind]}</i>{a.text}</li>)}</ul>
    </section>
  );
}

export function Overview({ data, b, go, actionState = {}, features, fetcher = (...x) => fetch(...x), catalogAll, filterBar = null }) {
  const [metric, setMetric] = useState('opened');
  const [mode, setMode] = useState('chart');
  const [allRows, setAllRows] = useState(false);
  const [openId, setOpenId] = useState(null);
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const range = rangeOf(data);
  const x = compareSet(data.catalog, brand);
  // Under 30 product views an above/below-average badge would read as a result; say so instead.
  const few = x.tot.opened > 0 && x.tot.opened < SMALL;
  const prev = previousMonth(data, x.mine);
  // KPI cards say what the number is compared with (research: a delta needs an explicit window, e.g. "+2 vs Oct").
  const vsPrev = (k) => {
    if (!prev || prev[k] == null) return null;
    const d = x.tot[k] - prev[k];
    return d ? { text: `${Math.abs(d)} vs ${prev.label}`, dir: d > 0 ? 'up' : 'down' } : { text: `Same as ${prev.label}`, dir: 'flat' };
  };
  const hidden = activityHidden(data);
  const subs = useSubmissions(brand, fetcher, Boolean(features?.submissions));
  const health = readinessFor(b, catalogAll || data.catalog);
  if (!x.mine.length) {
    return <Empty title={data.filters?.category || data.filters?.compare === 'partners' ? 'None of your products match these filters' : `${name} has no products listed on ayna yet`}>{data.filters?.category ? 'Pick another category, or reset the filters.' : 'Once products are in the catalog, this page shows how shoppers find and click through to them.'}</Empty>;
  }
  const small = x.tot.opened < SMALL;
  const lowCtr = x.mine.filter((p) => p.opened >= 5 && x.avg.ctr != null && (p.ctr || 0) < x.avg.ctr).sort((a, c) => c.opened - a.opened)[0];
  const ctrGap = x.ctr != null && x.avg.ctr != null && !few ? (x.ctr > x.avg.ctr + 2 ? 'above' : x.ctr < x.avg.ctr - 2 ? 'below' : 'about') : null;
  const headline = !x.tot.opened ? 'No product views yet in this period. Start by naming the need each product is for.'
    : `${x.tot.opened} product views${x.rank ? `, #${x.rank} of ${x.activeBrands} brands` : ''}. ${few ? '' : ctrGap ? `Click-through rate is ${ctrGap} average (${pct(x.ctr)} vs ${pct(x.avg.ctr)})${ctrGap === 'below' && lowCtr ? `: start with ${short(lowCtr.name, name)}.` : '.'}` : ''}`;
  const open = groupActions(b.actions || [], b.categories, b.brand || b.name).filter((a) => (actionState[a.id] || 'open') !== 'done' && a.effort !== 'none');
  const unseen = x.mine.filter((p) => !p.opened);
  const steps = [
    ...(unseen.length ? [{ text: `Help shoppers find ${unseen.length === 1 ? short(unseen[0].name, name) : `${unseen.length} of your products`}`, note: `No product views in this period. Name the need ${unseen.length === 1 ? 'it is' : 'each one is'} for in the listing so ayna can match ${unseen.length === 1 ? 'it' : 'them'}.`, go: 'edit', ...(unseen.length === 1 ? { sku: unseen[0].id } : {}) }] : []),
    ...(lowCtr ? [{ text: `Review ${short(lowCtr.name, name)}’s listing`, note: `Click-through rate ${pct(lowCtr.ctr)} vs ${pct(x.avg.ctr)} average. Check price, photos and description.`, go: 'edit', sku: lowCtr.id }] : []),
    { text: 'Update your product information', note: 'ayna reviews each change.', go: 'edit' },
    { text: 'Compare your listings with similar products', note: 'Price and facts side by side.', go: 'competitors' },
  ];
  const sel = openId ? x.mine.find((p) => p.id === openId) : null;
  return (
    <>
      <div className="ps-ov-top">
        <NextAction a={open[0] || (steps[0] ? { title: steps[0].text, issue: steps[0].note, go: steps[0].go || 'products', sku: steps[0].sku } : null)} count={open.length} go={go} />
        <ProductHealth r={health} rows={subs} go={go} listed={x.mine.length} />
      </div>
      <Changes items={alertsFor(data.history, brand, { categories: [...new Set((catalogAll || data.catalog || []).filter((p) => p.brand === brand).map((p) => p.category))] })} />
      <div className="ps-sec-head">
        <h2 className="ps-section-h">Shopper activity</h2>
        <p className="ps-small ps-muted">{filterSummary(data)} · ayna app and website</p>
      </div>
      {filterBar}
      {!hidden ? <p className="ps-headline">{headline}{small && x.tot.opened ? <small>Small numbers, so read comparisons as direction.</small> : null}</p> : null}
      <div className="ps-bento">
        {hidden ? <CohortNotice data={data} name={name} go={go} /> : (
          <>
            <div className="b-12 ps-kpirow">
            <div className="b-kpi"><Kpi label={NAME.opened} value={String(x.tot.opened)} den={vsText(x.tot.opened, x.avg.opened)} cmp={vsPrev('opened') || (few ? null : vsCmp(x.tot.opened, x.avg.opened))} onOpen={() => go('products')} openText="By product" info={`${DEF.opened} ${DEF.avgBrand}`} calc={{ period: range, source: 'ayna app and website (PostHog)' }} /></div>
            <div className="b-kpi"><Kpi label={NAME.buy} value={String(x.tot.buy)} den={vsText(x.tot.buy, x.avg.buy)} cmp={vsPrev('buy') || (few ? null : vsCmp(x.tot.buy, x.avg.buy))} onOpen={() => go('products')} openText="By product" info={`${DEF.buy} ${DEF.avgBrand}`} calc={{ period: range, source: 'ayna app and website (PostHog)' }} /></div>
            <div className="b-kpi"><Kpi label={NAME.ctr} value={pct(x.ctr)} den={vsText(x.ctr, x.avg.ctr, '%')} cmp={few ? null : vsCmp(x.ctr, x.avg.ctr)} onOpen={() => go('discovery')} openText="How shoppers find you" info={DEF.ctr} calc={{ num: x.tot.buy, den: x.tot.opened, unit: 'product views', period: range }} /></div>
            <div className="b-kpi"><Kpi label="Rank by product views" value={x.rank ? `#${x.rank}` : 'Not ranked'} den={x.rank ? `of ${x.activeBrands} brands with views` : 'No product views in this period'} info={DEF.rank} onOpen={() => go('market')} openText="All brands" /></div>
            </div>
            <Panel className="b-12" id="ov-products" title="Your products" info="Real activity per product for the filters above. Switch the measure, or show exact numbers as a table." right={<><ViewSwitch label="Measure" views={Object.entries(METRIC)} value={metric} onChange={setMetric} /><ViewSwitch label="Show as" views={[['chart', 'Chart'], ['table', 'Table']]} value={mode} onChange={setMode} /></>}>
              {mode === 'chart' ? (
                <RankedBars unit={metric === 'ctr' ? '%' : ''} max={metric === 'ctr' ? 100 : undefined} bench={metric === 'ctr' ? x.avg.ctr : undefined} benchLabel="Other brands" rows={[...x.mine].sort((a, c) => (c[metric] || 0) - (a[metric] || 0)).slice(0, allRows ? 10 : 5).map((p) => ({ label: short(p.name, name), onOpen: () => setOpenId(p.id), value: p[metric] || 0, you: true, sub: metric === 'opened' ? noun('buy', p.buy) : noun('opened', p.opened) }))} />
              ) : (
                <SortTable rows={x.mine.map((p) => ({ ...p, label: short(p.name, name) }))} initial={{ key: metric, dir: 'desc' }} limit={10} columns={[
                  { key: 'label', label: 'Product', render: (p) => <button type="button" className="ps-link" onClick={() => setOpenId(p.id)}>{p.label}</button> },
                  { key: 'seen', label: NAME.seen, num: true },
                  { key: 'opened', label: NAME.opened, num: true },
                  { key: 'buy', label: NAME.buy, num: true },
                  { key: 'ctr', label: NAME.ctr, num: true, render: (p) => pct(p.ctr) },
                ]} />
              )}
              <div className="ps-more-row">
                {mode === 'chart' && x.mine.length > 5 ? <button type="button" className="ps-link" aria-expanded={allRows} onClick={() => setAllRows(!allRows)}>{allRows ? 'Show top 5' : `Show all ${Math.min(10, x.mine.length)}`}</button> : <span />}
                <button type="button" className="ps-link" onClick={() => go('products')}>Product performance report</button>
              </div>
            </Panel>
          </>
        )}
      </div>
      {sel ? (
        <Drawer title={short(sel.name, name)} onClose={() => setOpenId(null)}>
          <p className="ps-why-verdict">{sel.opened ? `${noun('opened', sel.opened)} and ${noun('buy', sel.buy)} in this period.` : 'No product views in this period.'}</p>
          <ul className="ps-why-list">
            <li><span>{NAME.seen}<small>Explore page, since Oct 28</small></span><b>{sel.seen}</b></li>
            <li><span>{NAME.opened}<small>App and website</small></span><b>{sel.opened}</b></li>
            <li><span>{NAME.detail}<small>Website only</small></span><b>{sel.detail}</b></li>
            <li><span>{NAME.buy}<small>Not purchases</small></span><b>{sel.buy}</b></li>
            <li><span>{NAME.ctr}<small>Other brands: {pct(x.avg.ctr)}</small></span><b>{pct(sel.ctr)}</b></li>
          </ul>
          <p className="ps-small ps-muted">{range}. Different people per product; ayna team and bots excluded.</p>
          <div className="ps-ab-row">
            <button type="button" className="ps-btn ps-btn--sm ps-btn--ink" onClick={() => { setOpenId(null); go('products'); }}>Product performance</button>
            <button type="button" className="ps-btn ps-btn--sm" onClick={() => { setOpenId(null); go('edit'); }}>Update this product</button>
          </div>
        </Drawer>
      ) : null}
      <Method updated={range} scope={`${x.brandCount} brands, ${x.products.length} products`} items={[
        `Source: ayna app and website activity in PostHog, ${range}. Each number counts different people, once per product. ayna team accounts and bots are excluded. No individual shopper data.`,
        `${DEF.avgBrand} Above or below average means more than 10% higher or lower than that.`,
        'Every brand and product in the catalog is compared by name, partner or not. ayna partners are tagged; partnering never changes rankings.',
        `${NAME.seen} are recorded on the Explore page only, since Oct 28. ${NAME.detail} are website-only. Saves and sales are not tracked yet.`,
        'A month filter counts people within that month, so a person active in two months counts in both.',
        'ayna site traffic is platform-wide and not split by brand. The recommendation simulation uses test shoppers and is never mixed into activity numbers.',
      ]} />
    </>
  );
}
