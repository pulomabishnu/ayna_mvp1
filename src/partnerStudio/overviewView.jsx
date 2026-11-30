/* Overview: headline numbers with a comparison each, then your products, site
   traffic, category share and next steps. Real activity uses the filter row; the
   simulation summary at the bottom is labelled and never mixed in. */
import React, { useEffect, useState } from 'react';
import { accessTokenFromBrowser } from './auth.js';
import { Empty, Drawer, Kpi } from './ui.jsx';
import { Panel, RankedBars, Method, ViewSwitch, SortTable } from './charts.jsx';
import { ActionPreview } from './actionsBoard.jsx';
import { NextSteps } from './tiles.jsx';
import { marketRollup, recommendationsFor, pct } from './engine/market.js';
import { compareSet } from './engine/compare.js';
import { groupActions } from './engine/actionGroups.js';
import { activityHidden } from './engine/privacy.js';
import { CohortNotice } from './privacyView.jsx';
import { TrafficStrip } from './trafficView.jsx';
import { DEF, NAME, noun, vsAverage, VS_LABEL, SMALL } from './engine/definitions.js';
import { rangeOf, filterSummary, previousMonth } from './engine/filters.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);
const METRIC = { opened: NAME.opened, buy: NAME.buy, ctr: NAME.ctr };
const vsText = (mine, avg, unit = '') => (avg == null ? 'No other brand to compare with' : `Average competitor: ${avg}${unit}`);
const FEW = { text: 'Too few views to compare', dir: 'flat' };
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
        <button type="button" className="ps-btn ps-btn--ink" onClick={() => (a.sku ? go('edit', { sku: a.sku, field: a.field }) : go(a.go || 'actions'))}>{a.sku ? 'Review product' : 'Open'}</button>
        {count > 1 ? <button type="button" className="ps-btn" onClick={() => go('actions')}>See all actions ({count})</button> : null}
      </div>
    </section>
  );
}

/** Updates the brand sent, with ayna's review status (Submitted, In review, Verified). */
function AwaitingReview({ brand, fetcher, go }) {
  const [rows, setRows] = useState(null);
  useEffect(() => {
    let live = true;
    const t = accessTokenFromBrowser();
    fetcher(`/api/partner-submissions?brand=${encodeURIComponent(brand)}`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })
      .then((r) => (r.ok ? r.json() : { submissions: [] }))
      .then((j) => { if (live) setRows(j.submissions || []); })
      .catch(() => { if (live) setRows([]); });
    return () => { live = false; };
  }, [brand, fetcher]);
  const open = (rows || []).filter((r) => r.status !== 'done');
  const done = (rows || []).filter((r) => r.status === 'done');
  return (
    <section className="ps-card ps-await" aria-label="Awaiting ayna review">
      <span className="ps-next-k">Awaiting ayna review</span>
      {rows == null ? <p className="ps-small ps-muted">Loading…</p> : !rows.length ? <p className="ps-small">Nothing sent yet. Updates you send appear here with their review status.</p> : (
        <ul>{[...open, ...done].slice(0, 4).map((r) => (
          <li key={r.id}><span>{r.actionTitle || 'Product update'}<small>{new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</small></span><b className={`is-${r.status}`}>{REVIEW[r.status] || r.status}</b></li>
        ))}</ul>
      )}
      {rows && rows.length ? <button type="button" className="ps-link" onClick={() => go('actions')}>See all updates</button> : null}
    </section>
  );
}

export function Overview({ data, b, go, actionState = {}, features, fetcher = (...x) => fetch(...x) }) {
  const [metric, setMetric] = useState('opened');
  const [mode, setMode] = useState('chart');
  const [openId, setOpenId] = useState(null);
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const range = rangeOf(data);
  const x = compareSet(data.catalog, brand);
  // Under 30 product views an above/below-average badge would read as a result; say so instead.
  const few = x.tot.opened > 0 && x.tot.opened < SMALL;
  const prev = previousMonth(data, x.mine);
  const withPrev = (text, k) => (prev ? <>{text}<br />{prev.label}: {prev[k]}</> : text);
  const hidden = activityHidden(data);
  if (!x.mine.length) {
    return <Empty title={data.filters?.category || data.filters?.compare === 'partners' ? 'None of your products match these filters' : `${name} has no products listed on ayna yet`}>{data.filters?.category ? 'Pick another category, or reset the filters.' : 'Once products are in the catalog, this page shows how shoppers find and click through to them.'}</Empty>;
  }
  const small = x.tot.opened < SMALL;
  const cats = marketRollup(data.catalog, brand).filter((c) => c.mine > 0);
  const compAvgOf = (c) => (c.brandCount > 1 && c.opened ? Math.round(((100 - (c.myShare || 0)) / (c.brandCount - 1)) * 10) / 10 : null);
  const catMine = cats.reduce((n, c) => n + c.myOpened, 0);
  const catAll = cats.reduce((n, c) => n + c.opened, 0);
  const catShare = catAll ? Math.round((catMine / catAll) * 1000) / 10 : null;
  const wc = cats.filter((c) => compAvgOf(c) != null);
  const catAvg = wc.length ? Math.round((wc.reduce((n, c) => n + compAvgOf(c) * c.opened, 0) / wc.reduce((n, c) => n + c.opened, 0)) * 10) / 10 : null;
  // Month bars in the 3-month view (Nov runs to Nov 27, so it is drawn as partial).
  const series = (k) => (data.period?.id && data.period.id !== 'all' ? null : [['9', 'Sep'], ['10', 'Oct'], ['11', 'Nov*']].map(([m, label]) => ({ label, v: x.mine.reduce((n, p) => n + (p.months?.[m]?.[k] || 0), 0), partial: m === '11' })));
  const lowCtr = x.mine.filter((p) => p.opened >= 5 && x.avg.ctr != null && (p.ctr || 0) < x.avg.ctr).sort((a, c) => c.opened - a.opened)[0];
  const ctrGap = x.ctr != null && x.avg.ctr != null && !few ? (x.ctr > x.avg.ctr + 2 ? 'above' : x.ctr < x.avg.ctr - 2 ? 'below' : 'about') : null;
  const headline = !x.tot.opened ? 'No product views yet in this period. Start by naming the need each product is for.'
    : `${x.tot.opened} product views${x.rank ? `, #${x.rank} of ${x.activeBrands} brands` : ''}. ${few ? 'Too few views to compare with other brands yet.' : ctrGap ? `Click-through rate is ${ctrGap} average (${pct(x.ctr)} vs ${x.avg.ctr}%)${ctrGap === 'below' && lowCtr ? `: start with ${short(lowCtr.name, name)}.` : '.'}` : ''}`;
  const recs = recommendationsFor(data.categories, brand);
  const open = groupActions(b.actions || [], b.categories, b.brand || b.name).filter((a) => (actionState[a.id] || 'open') !== 'done' && a.effort !== 'none');
  const unseen = x.mine.filter((p) => !p.opened);
  const steps = [
    ...(unseen.length ? [{ text: `Get ${unseen.length === 1 ? short(unseen[0].name, name) : `${unseen.length} products`} viewed`, note: 'No views yet. Name the need each product is for.' }] : []),
    ...(lowCtr ? [{ text: `Review ${short(lowCtr.name, name)}’s listing`, note: `Click-through rate ${pct(lowCtr.ctr)} vs ${x.avg.ctr}% average. Check price, photos and description.` }] : []),
    { text: 'Update your product information', note: 'ayna reviews each change.', go: 'edit' },
    { text: 'Compare your listings with similar products', note: 'Price and facts side by side.', go: 'competitors' },
  ];
  const sel = openId ? x.mine.find((p) => p.id === openId) : null;
  return (
    <>
      <p className="ps-context"><b>{filterSummary(data)}</b> · ayna app and website · team and bots excluded</p>
      <div className="ps-ov-top">
        <NextAction a={open[0] || (steps[0] ? { title: steps[0].text, issue: steps[0].note, go: steps[0].go || 'products' } : null)} count={open.length} go={go} />
        {features?.submissions ? <AwaitingReview brand={brand} fetcher={fetcher} go={go} /> : null}
      </div>
      <h2 className="ps-section-h">Shopper activity on ayna</h2>
      {!hidden ? <p className="ps-headline">{headline}</p> : null}
      <div className="ps-bento">
        {hidden ? <CohortNotice data={data} name={name} go={go} /> : (
          <>
            <div className="b-12 ps-kpirow">
            <div className="b-kpi"><Kpi label={NAME.opened} value={String(x.tot.opened)} den={withPrev(vsText(x.tot.opened, x.avg.opened), 'opened')} cmp={few ? FEW : vsCmp(x.tot.opened, x.avg.opened)} spark={series('opened')} info={`${DEF.opened} ${DEF.avgBrand}`} calc={{ period: range, source: 'ayna app and website (PostHog)' }} /></div>
            <div className="b-kpi"><Kpi label={NAME.buy} value={String(x.tot.buy)} den={withPrev(vsText(x.tot.buy, x.avg.buy), 'buy')} cmp={few ? FEW : vsCmp(x.tot.buy, x.avg.buy)} spark={series('buy')} info={`${DEF.buy} ${DEF.avgBrand}`} calc={{ period: range, source: 'ayna app and website (PostHog)' }} /></div>
            <div className="b-kpi"><Kpi label={NAME.ctr} value={pct(x.ctr)} den={vsText(x.ctr, x.avg.ctr, '%')} cmp={few ? FEW : vsCmp(x.ctr, x.avg.ctr)} info={DEF.ctr} calc={{ num: x.tot.buy, den: x.tot.opened, unit: 'product views', period: range }} /></div>
            <div className="b-kpi"><Kpi label="Rank by product views" value={x.rank ? `#${x.rank}` : 'Not ranked'} den={x.rank ? `of ${x.activeBrands} brands with views` : 'No product views in this period'} info={DEF.rank} /></div>
            <div className="b-kpi"><Kpi label="Share in your categories" value={pct(catShare)} den={catAvg == null ? 'No other brand to compare with' : `Average competitor: ${catAvg}%`} cmp={few ? FEW : vsCmp(catShare, catAvg)} info={`${DEF.share} Average competitor = (100% minus your share) ÷ number of other brands in your categories.`} calc={{ num: catMine, den: catAll, unit: 'product views in your categories', period: range }} /></div>
            </div>
            {small ? <p className="ps-note b-12">Small numbers: fewer than {SMALL} product views in this period, so one person can move a rate a lot. Read comparisons as direction, not proof.</p> : null}
            <Panel className="b-8" id="ov-products" title="Your products" info="Real activity per product for the filters above. Switch the measure, or show exact numbers as a table." right={<><ViewSwitch label="Measure" views={Object.entries(METRIC)} value={metric} onChange={setMetric} /><ViewSwitch label="Show as" views={[['chart', 'Chart'], ['table', 'Table']]} value={mode} onChange={setMode} /></>}>
              {mode === 'chart' ? (
                <RankedBars unit={metric === 'ctr' ? '%' : ''} max={metric === 'ctr' ? 100 : undefined} bench={metric === 'ctr' ? x.avg.ctr : undefined} benchLabel="Other brands" rows={[...x.mine].sort((a, c) => (c[metric] || 0) - (a[metric] || 0)).slice(0, 10).map((p) => ({ label: short(p.name, name), onOpen: () => setOpenId(p.id), value: p[metric] || 0, you: true, sub: metric === 'opened' ? noun('buy', p.buy) : noun('opened', p.opened) }))} />
              ) : (
                <SortTable rows={x.mine.map((p) => ({ ...p, label: short(p.name, name) }))} initial={{ key: metric, dir: 'desc' }} limit={10} columns={[
                  { key: 'label', label: 'Product', render: (p) => <button type="button" className="ps-link" onClick={() => setOpenId(p.id)}>{p.label}</button> },
                  { key: 'seen', label: NAME.seen, num: true },
                  { key: 'opened', label: NAME.opened, num: true },
                  { key: 'buy', label: NAME.buy, num: true },
                  { key: 'ctr', label: NAME.ctr, num: true, render: (p) => pct(p.ctr) },
                ]} />
              )}
              <button type="button" className="ps-link ps-more" onClick={() => go('products')}>Product performance report</button>
            </Panel>
            <Panel className="b-4" id="ov-cats" title="Your share by category" info={`${DEF.share} Average competitor share = (100% minus your share) ÷ number of other brands in the category.`}>
              {cats.length ? (
                <table className="ps-mini">
                  <thead><tr><th>Category</th><th className="num">You</th><th className="num">Avg competitor</th></tr></thead>
                  <tbody>{cats.slice(0, 6).map((c) => { const a = compAvgOf(c); const v = vsAverage(c.myShare || 0, a); return (
                    <tr key={c.id}><td>{c.label}<small>{c.leaders[0]?.brand === brand ? 'You lead' : c.leaders[0]?.opened ? `Leader: ${c.leaders[0].brand}` : 'No views yet'}</small></td><td className="num"><b>{pct(c.myShare ?? 0)}</b>{v ? <small>{VS_LABEL[v]}</small> : null}</td><td className="num">{a == null ? '–' : `${a}%`}</td></tr>
                  ); })}</tbody>
                </table>
              ) : <p className="ps-small">No categories match the filters.</p>}
              {cats.length <= 2 && cats[0]?.leaders?.[0]?.opened ? (
                <div className="ps-mini-rank">
                  <h3>Most viewed in {cats[0].label.toLowerCase()}</h3>
                  <ol>{cats[0].leaders.filter((l) => l.opened).slice(0, 5).map((l) => (
                    <li key={l.brand} className={l.brand === brand ? 'is-you' : ''}>
                      <span>{l.brand}{l.brand === brand ? ' (you)' : ''}</span>
                      <i style={{ width: `${Math.max(4, (l.opened / cats[0].leaders[0].opened) * 100)}%` }} aria-hidden="true" />
                      <b>{l.opened}</b>
                    </li>
                  ))}</ol>
                </div>
              ) : null}
              <button type="button" className="ps-link ps-more" onClick={() => go('market')}>Market opportunities report</button>
            </Panel>
          </>
        )}
        <TrafficStrip traffic={data.traffic} period={data.period} />
        <Panel className="b-12" id="ov-recs" title="Recommendation tests" info="How often ayna’s matching engine puts your products in a shopper’s top 3, in synthetic shopping scenarios. Not real activity, sales or demand, and not affected by the filters above.">
          <span className="ps-sim-label">Simulated, not real shoppers</span>
          {recs.length ? <p className="ps-small">How your products matched across {recs.reduce((n, r) => n + (r.shoppers || 0), 0)} test shoppers, including which products were skipped and why. <button type="button" className="ps-link" onClick={() => go('losses')}>View test results</button></p> : null}
          {recs.length ? (
            <table className="ps-mini">
              <thead><tr><th>Category</th><th className="num">Top-3 spots</th><th className="num">Share</th></tr></thead>
              <tbody>{recs.map((r) => <tr key={r.id}><td>{r.label}<small>{r.listed} {r.listed === 1 ? 'product' : 'products'}, {r.shoppers} scenarios</small></td><td className="num">{r.mine}</td><td className="num">{pct(r.share)}</td></tr>)}</tbody>
            </table>
          ) : <p className="ps-small">The simulation covers period care, intimate care, and bladder and pelvic floor so far. {name}’s products aren’t in it yet.</p>}
        </Panel>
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
            <button type="button" className="ps-btn ps-btn--sm" onClick={() => { setOpenId(null); go('edit'); }}>Update product information</button>
          </div>
        </Drawer>
      ) : null}
      <Method updated={range} scope={`${x.brandCount} brands, ${x.products.length} products`} items={[
        `Source: ayna app and website activity in PostHog, ${range}. Each number counts different people, once per product. ayna team accounts and bots are excluded. No individual shopper data.`,
        `${DEF.avgBrand} Above or below average means more than 10% higher or lower than that.`,
        'Every brand and product in the catalog is compared by name, partner or not. ayna partners are tagged; partnering never changes rankings.',
        `${NAME.seen} are recorded on the Explore page only, since Oct 28. ${NAME.detail} are website-only. Saves and sales are not tracked yet.`,
        'A month filter counts people within that month, so a person active in two months counts in both.',
        'ayna site traffic is platform-wide and not split by brand. The recommendation simulation uses synthetic shopping scenarios and is never mixed into activity numbers.',
      ]} />
    </>
  );
}
