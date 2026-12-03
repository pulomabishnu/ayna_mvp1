/* Overview: headline numbers with a comparison each, then your products, site
   traffic, category share and next steps. Real activity uses the filter row; the
   simulation summary at the bottom is labelled and never mixed in. */
import React, { useState } from 'react';
import { useSubmissions } from './useSubmissions.js';
import { Empty, Drawer } from './ui.jsx';
import { KpiCard as Kpi } from './kpiCard.jsx';
import { Panel, RankedBars, Method, ViewSwitch, SortTable } from './charts.jsx';
import { ActionPreview } from './actionsBoard.jsx';
import { NextSteps } from './tiles.jsx';
import { pct, marketRollup } from './engine/market.js';
import { discoveryFor } from './engine/discovery.js';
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


const ctaFor = (a, go) => ({
  label: a.sku ? 'Review product' : ({ edit: 'Update products', competitors: 'Compare products', products: 'See activity', losses: 'See why', share: 'See selection share', market: 'See categories', retail: 'See stores', readiness: 'Review products' }[a.go] || 'See details'),
  run: () => (a.sku ? go('edit', { sku: a.sku, field: a.field }) : go(a.go || 'actions')),
});

/** One slim banner: the single most useful fix, plus how many products are ready.
    Research: lead with what needs attention, but keep it short so the numbers stay above the fold. */
function AttentionBanner({ a, count, r, go }) {
  const checked = r.products.filter((p) => p.score != null);
  const ready = checked.filter((p) => Object.entries(p.checks).every(([k, v]) => k === 'fresh' || v !== false)).length;
  const due = r.products.filter((p) => p.checks.fresh === false).length;
  const clear = !a;
  const cta = a ? ctaFor(a, go) : null;
  return (
    <section className={`ps-attn${clear ? ' is-clear' : ''}`} aria-label={clear ? 'Nothing needs attention' : 'Needs attention'}>
      <span className="ps-attn-ic" aria-hidden="true">{clear ? '✓' : '!'}</span>
      <div className="ps-attn-t">
        <span className="ps-attn-k">{clear ? 'All clear' : `Needs attention${count > 1 ? ` · 1 of ${count}` : ''}`}</span>
        <h2>{clear ? 'Nothing needs attention right now' : a.title}</h2>
        {clear ? <p>ayna re-checks your product facts on a schedule. New issues show up here first.</p> : a.issue ? <p>{a.issue}</p> : null}
      </div>
      {checked.length ? (
        <button type="button" className="ps-attn-ready" onClick={() => go('readiness')} aria-label={`${ready} of ${checked.length} products ready to be recommended${due ? `, ${due} due for a re-check` : ''}. Review products`}>
          <span><b>{ready} of {checked.length}</b> products ready</span>
          <i className="ps-attn-bar" aria-hidden="true"><i style={{ width: `${(ready / checked.length) * 100}%` }} /></i>
          {due ? <small>{due} due for a re-check</small> : null}
        </button>
      ) : null}
      {cta ? <div className="ps-attn-btns"><button type="button" className="ps-btn ps-btn--ink" onClick={cta.run}>{cta.label}</button>{count > 1 ? <button type="button" className="ps-btn ps-btn--ghost" onClick={() => go('actions')}>All {count} actions</button> : null}</div> : null}
    </section>
  );
}

/** Shown in Explore, then opened, then clicked through to a store: where shoppers drop off.
    Research: Amazon Brand Analytics shows the same funnel so brands can see which step to fix.
    Appearances are Explore-only and views come from every route, so no rate is drawn between those two. */
function Funnel({ x, go }) {
  const { seen, opened, buy } = x.tot;
  const max = Math.max(seen, opened, buy, 1);
  const belowAvg = x.avg.ctr != null && opened > 0 && (x.ctr || 0) < x.avg.ctr;
  const stages = [
    { k: NAME.seen, v: seen, note: 'times shown on the Explore page (counted since Oct 28)' },
    { k: NAME.opened, v: opened, note: 'app and website, from every route' },
    { k: NAME.buy, v: buy, note: opened ? `${pct(x.ctr)} of product views${x.avg.ctr != null ? ` · average competitor ${pct(x.avg.ctr)}` : ''}` : 'no product views yet', warn: belowAvg },
  ];
  const tip = !opened ? 'No product views yet. Listings that name the need they are for get matched more often.'
    : !buy ? 'Shoppers open your products but none have clicked through to a store yet. Check price, photos and the opening lines of each listing.'
      : belowAvg ? 'Fewer shoppers click through than for other brands. Price, photos and the opening lines are the usual reasons.'
        : 'Shoppers who open your products click through at least as often as for other brands.';
  return (
    <section className="ps-card ps-panel ps-funnel b-8" aria-labelledby="ov-funnel">
      <div className="ps-panel-head"><h2 id="ov-funnel">From shown to clicked</h2></div>
      <ol className="ps-funnel-steps">
        {stages.map((st) => (
          <li key={st.k} className={st.warn ? 'is-warn' : ''}>
            <span className="ps-funnel-k">{st.k}</span>
            <b className="ps-funnel-v">{st.v.toLocaleString('en-US')}</b>
            <i className="ps-funnel-bar" aria-hidden="true"><i style={{ width: `${(st.v / max) * 100}%` }} /></i>
            <small>{st.note}</small>
          </li>
        ))}
      </ol>
      <p className="ps-small ps-muted">{tip} <button type="button" className="ps-link" onClick={() => go('products')}>By product</button></p>
    </section>
  );
}

/** Where website shoppers came from. Research: Etsy Stats leads with traffic sources. */
function Sources({ d, go }) {
  const me = d.me;
  const rows = [['Browsing', me.browse], ['Search', me.search], ['Elsewhere', me.other]];
  const used = rows.filter(([, n]) => n > 0);
  const sentence = !me.total ? 'No website views with a known source yet.'
    : used.length === 1 ? `All ${me.total === 1 ? '' : `${me.total} `}website ${me.total === 1 ? 'view' : 'views'} came from ${used[0][0].toLowerCase()}.`
      : (() => { const [k, n] = [...used].sort((p, q) => q[1] - p[1])[0]; return `${n} of ${me.total} website views came from ${k.toLowerCase()}.`; })();
  return (
    <section className="ps-card ps-panel ps-sources b-4" aria-labelledby="ov-src">
      <div className="ps-panel-head"><h2 id="ov-src">How did shoppers find you?</h2></div>
      <ul className="ps-src-list">
        {rows.map(([k, n]) => (
          <li key={k}><span>{k}</span><i aria-hidden="true"><i style={{ width: `${me.total ? (n / me.total) * 100 : 0}%` }} /></i><b>{n}</b></li>
        ))}
      </ul>
      <p className="ps-small ps-muted">{sentence} Website only; the app doesn’t record a source yet. <button type="button" className="ps-link" onClick={() => go('discovery')}>More</button></p>
    </section>
  );
}

/** Your share of each category's product views next to the average competing brand. Research: Amazon Brand Analytics "brand share". */
function CategoryShare({ data, brand, go }) {
  const rows = marketRollup(data.catalog, brand).filter((r) => r.mine > 0 && r.opened > 0).sort((a, c) => c.opened - a.opened).slice(0, 3);
  if (!rows.length) return null;
  const compAvgOf = (r) => (r.brandCount > 1 ? Math.round(((100 - (r.myShare || 0)) / (r.brandCount - 1)) * 10) / 10 : null);
  return (
    <section className="ps-card ps-panel ps-catshare b-12" aria-labelledby="ov-cat">
      <div className="ps-panel-head"><h2 id="ov-cat">What share of each category’s views do you get?</h2><div className="ps-panel-right ps-legend-inline"><span><i className="is-you" />You</span><span><i className="is-avg" />Average competitor</span></div></div>
      <div className="ps-catshare-grid">
        {rows.map((r) => {
          const avg = compAvgOf(r); const v = vsAverage(r.myShare || 0, avg);
          const scale = Math.max(r.myShare || 0, avg || 0, 1);
          return (
            <button type="button" key={r.id} className="ps-catshare-c" onClick={() => go('market')}>
              <span className="ps-catshare-h"><b>{r.label}</b>{v ? <span className={`ps-vs is-${v}`}>{VS_LABEL[v]}</span> : null}</span>
              <span className="ps-catshare-r"><span>You</span><i aria-hidden="true"><i className="is-you" style={{ width: `${((r.myShare || 0) / scale) * 100}%` }} /></i><b>{pct(r.myShare || 0)}</b></span>
              <span className="ps-catshare-r"><span>Avg competitor</span><i aria-hidden="true"><i className="is-avg" style={{ width: `${((avg || 0) / scale) * 100}%` }} /></i><b>{avg == null ? '–' : pct(avg)}</b></span>
              <small>{r.opened.toLocaleString('en-US')} product views in {r.label.toLowerCase()}</small>
            </button>
          );
        })}
      </div>
    </section>
  );
}

// Why a matched product was not picked, in brand words, with where to fix it.
const REC_REASON = {
  insufficient_info: { label: 'A product is held back by a missing safety fact', fix: 'Add the missing fact', go: 'edit' },
  relevance: { label: 'Listing doesn’t clearly name the need', fix: 'Name the need in your listing', go: 'edit' },
  below_cutoff: { label: 'Match score too low', fix: 'Check each listing’s need and facts', go: 'edit' },
  budget: { label: 'Price above the shopper’s budget', fix: 'Compare your price', go: 'competitors' },
  format: { label: 'A different format was preferred', fix: 'See which formats get picked', go: 'needs' },
  evidence: { label: 'Weaker research than the picks', fix: 'Send your product research', go: 'edit' },
};

/** The thing only ayna can show: how its AI recommends this brand to shoppers, and what to fix.
    From ayna's recommendation test (simulated shoppers), so it is labelled and kept apart from real activity. */
function RecommendCard({ b, go }) {
  const cats = (b.categories || []).filter((c) => c.funnel);
  if (!(b.categories || []).length) return null;
  const sum = (k) => cats.reduce((a, c) => a + (c.funnel[k] || 0), 0);
  // Same denominator as Recommendations > Why not selected: test shoppers at least one of your products matched.
  const matched = sum('eligible');
  const picked = sum('placed');
  const tested = (b.categories || []).reduce((a, c) => a + (c.scenarios || 0), 0);
  const counts = {};
  let heldSku = null; let heldMax = 0;
  for (const c of cats) {
    for (const x of c.skus || []) if ((x.insufficient_info || 0) > heldMax) { heldMax = x.insufficient_info; heldSku = x.sku; }
    for (const r of c.funnel.reasons || []) counts[r.id] = (counts[r.id] || 0) + r.n;
    // A single product can be held back even when the brand's other products still match, so count the most-held product too.
    const held = Math.max(c.funnel.insufficient_info || 0, ...(c.skus || []).map((x) => x.insufficient_info || 0));
    if (held) counts.insufficient_info = (counts.insufficient_info || 0) + held;
  }
  const fixable = Object.entries(counts).filter(([id, n]) => n > 0 && REC_REASON[id]).sort((x, y) => y[1] - x[1]).slice(0, 3);
  const tied = (counts.diversity_tie || 0) + (counts.shelf_rules || 0);
  const share = matched ? Math.round((picked / matched) * 100) : 0;
  return (
    <section className="ps-rec" aria-labelledby="ov-rec">
      <div className="ps-rec-main">
        <span className="ps-rec-k">How ayna’s AI recommends you <span className="ps-rec-sim">Simulated shoppers</span></span>
        {matched ? (
          <>
            <h2 id="ov-rec"><b>{picked}</b> of {matched} test shoppers your products matched got one of yours in their top 3</h2>
            <i className="ps-rec-bar" aria-hidden="true"><i style={{ width: `${share}%` }} /></i>
            <p>{share}% of matched test shoppers{tested ? `, out of ${tested.toLocaleString('en-US')} tested across your categories` : ''}. ayna runs the same test after every update, so fixes show up here.</p>
          </>
        ) : (
          <>
            <h2 id="ov-rec">None of ayna’s test shoppers matched your listings yet</h2>
            <p>Listings that name the need they are for, with complete ingredients and safety facts, get matched. Start with your products.</p>
          </>
        )}
        <button type="button" className="ps-link" onClick={() => go('losses')}>See why, shopper by shopper</button>
      </div>
      <div className="ps-rec-fix">
        <span className="ps-rec-k">What would get you picked more</span>
        {fixable.length ? (
          <ol>
            {fixable.map(([id, n]) => (
              <li key={id}>
                <span><b>{REC_REASON[id].label}</b><small>{n} test {n === 1 ? 'shopper' : 'shoppers'}</small></span>
                <button type="button" className="ps-btn ps-btn--sm" onClick={() => (id === 'insufficient_info' && heldSku ? go('edit', { sku: heldSku }) : go(REC_REASON[id].go))}>{REC_REASON[id].fix}</button>
              </li>
            ))}
          </ol>
        ) : <p className="ps-small">{matched ? 'Nothing on your listings is holding you back right now.' : 'Complete your listings first. Reasons show up here once shoppers match.'}</p>}
        {tied ? <p className="ps-small ps-muted">{tied} more went to another brand on ties or shelf variety. Nothing on your listing changes those.</p> : null}
      </div>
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
  const lowCtr = x.mine.filter((p) => p.opened >= 5 && x.avg.ctr != null && (p.ctr || 0) < x.avg.ctr - 2).sort((a, c) => c.opened - a.opened)[0];
  const open = groupActions(b.actions || [], b.categories, b.brand || b.name).filter((a) => (actionState[a.id] || 'open') !== 'done' && a.effort !== 'none');
  const unseen = x.mine.filter((p) => !p.opened);
  const steps = [
    ...(unseen.length ? [{ text: `Help shoppers find ${unseen.length === 1 ? short(unseen[0].name, name) : `${unseen.length} of your products`}`, note: `No product views in this period. Name the need ${unseen.length === 1 ? 'it is' : 'each one is'} for in the listing so ayna can match ${unseen.length === 1 ? 'it' : 'them'}.`, go: 'edit', ...(unseen.length === 1 ? { sku: unseen[0].id } : {}) }] : []),
    ...(lowCtr ? [{ text: `Review ${short(lowCtr.name, name)}’s listing`, note: `Click-through rate ${pct(lowCtr.ctr)} vs ${pct(x.avg.ctr)} average. Check price, photos and description.`, go: 'edit', sku: lowCtr.id }] : []),
    { text: 'Update your product information', note: 'ayna reviews each change.', go: 'edit' },
    { text: 'Compare your listings with similar products', note: 'Price and facts side by side.', go: 'competitors' },
  ];
  const disc = discoveryFor(data.catalog, brand);
  const srcUsed = [['browsing', disc.me.browse], ['search', disc.me.search], ['other routes', disc.me.other]].filter(([, n]) => n > 0);
  const heldN = health.products.filter((p) => p.checks.engine === false).length;
  const summary = [
    `${noun('opened', x.tot.opened)} and ${noun('buy', x.tot.buy)} in this period${srcUsed.length === 1 && disc.me.total === x.tot.opened ? `, all from ${srcUsed[0][0]}` : ''}.`,
    heldN ? `${heldN} ${heldN === 1 ? 'product is' : 'products are'} held back by a missing safety fact, so that is the quickest fix.` : (x.rank ? `You rank #${x.rank} of ${x.activeBrands} brands by product views.` : ''),
  ].join(' ');
  const changes = alertsFor(data.history, brand, { categories: [...new Set((catalogAll || data.catalog || []).filter((p) => p.brand === brand).map((p) => p.category))] });
  const sel = openId ? x.mine.find((p) => p.id === openId) : null;
  return (
    <>
      {!hidden ? <p className="ps-ov-sum"><span className="ps-ov-spark" aria-hidden="true" /><span><b>In short:</b> {summary}</span></p> : null}
      {health.products.some((p) => p.score != null)
        ? <AttentionBanner a={open[0] || (steps[0] ? { title: steps[0].text, issue: steps[0].note, go: steps[0].go || 'products', sku: steps[0].sku } : null)} count={open.length} r={health} go={go} />
        : <div className="ps-ov-top"><NextAction a={open[0] || (steps[0] ? { title: steps[0].text, issue: steps[0].note, go: steps[0].go || 'products', sku: steps[0].sku } : null)} count={open.length} go={go} /><ProductHealth r={health} rows={subs} go={go} listed={x.mine.length} /></div>}
      <RecommendCard b={b} go={go} />
      <div className="ps-sec-head">
        <h2 className="ps-section-h">Shopper activity</h2>
        <p className="ps-small ps-muted">{filterSummary(data)} · ayna app and website</p>
      </div>
      {filterBar}
      {!hidden && small && x.tot.opened ? <p className="ps-ov-note">Small numbers, so read comparisons as direction, not proof.</p> : null}
      <div className="ps-bento">
        {hidden ? <CohortNotice data={data} name={name} go={go} /> : (
          <>
            <div className="b-12 ps-kpirow">
            <div className="b-kpi"><Kpi tone="ink" label={NAME.opened} value={String(x.tot.opened)} den={vsText(x.tot.opened, x.avg.opened)} cmp={vsPrev('opened') || (few ? null : vsCmp(x.tot.opened, x.avg.opened))} onOpen={() => go('products')} openText="By product" info={`${DEF.opened} ${DEF.avgBrand}`} calc={{ period: range, source: 'ayna app and website (PostHog)' }} /></div>
            <div className="b-kpi"><Kpi label={NAME.buy} value={String(x.tot.buy)} den={vsText(x.tot.buy, x.avg.buy)} cmp={vsPrev('buy') || (few ? null : vsCmp(x.tot.buy, x.avg.buy))} onOpen={() => go('products')} openText="By product" info={`${DEF.buy} ${DEF.avgBrand}`} calc={{ period: range, source: 'ayna app and website (PostHog)' }} /></div>
            <div className="b-kpi"><Kpi tone={x.avg.ctr != null && x.tot.opened > 0 && (x.ctr || 0) < x.avg.ctr ? 'pink' : undefined} label={NAME.ctr} value={pct(x.ctr)} den={vsText(x.ctr, x.avg.ctr, '%')} cmp={few ? null : vsCmp(x.ctr, x.avg.ctr)} onOpen={() => go('discovery')} openText="Traffic sources" info={DEF.ctr} calc={{ num: x.tot.buy, den: x.tot.opened, unit: 'product views', period: range }} /></div>
            <div className="b-kpi"><Kpi label="Rank by product views" value={x.rank ? `#${x.rank}` : 'Not ranked'} den={x.rank ? `of ${x.activeBrands} brands with views` : 'No product views in this period'} info={DEF.rank} onOpen={() => go('market')} openText="All brands" /></div>
            </div>
            <Funnel x={x} go={go} />
            <Sources d={disc} go={go} />
            <Panel className="b-8" id="ov-products" title="Your products" info="Real activity per product for the filters above. Switch the measure, or show exact numbers as a table." right={<><ViewSwitch label="Measure" views={Object.entries(METRIC)} value={metric} onChange={setMetric} /><ViewSwitch label="Show as" views={[['chart', 'Chart'], ['table', 'Table']]} value={mode} onChange={setMode} /></>}>
              {mode === 'chart' ? (
                <RankedBars unit={metric === 'ctr' ? '%' : ''} max={metric === 'ctr' ? 100 : undefined} bench={metric === 'ctr' ? x.avg.ctr : undefined} benchLabel="Other brands" rows={[...x.mine].sort((a, c) => (c[metric] || 0) - (a[metric] || 0)).slice(0, allRows ? 10 : 5).map((p) => ({ label: short(p.name, name), onOpen: () => setOpenId(p.id), value: p[metric] || 0, you: true, sub: metric === 'opened' ? noun('buy', p.buy) : noun('opened', p.opened) }))} />
              ) : (
                <SortTable noun="products" rows={x.mine.map((p) => ({ ...p, label: short(p.name, name) }))} initial={{ key: metric, dir: 'desc' }} limit={10} columns={[
                  { key: 'label', label: 'Product', render: (p) => <button type="button" className="ps-link" onClick={() => setOpenId(p.id)}>{p.label}</button> },
                  { key: 'seen', label: NAME.seen, num: true },
                  { key: 'opened', label: NAME.opened, num: true },
                  { key: 'buy', label: NAME.buy, num: true },
                  { key: 'ctr', label: NAME.ctr, num: true, render: (p) => pct(p.ctr) },
                ]} />
              )}
              <div className="ps-more-row">
                {mode === 'chart' && x.mine.length > 5 ? <button type="button" className="ps-link" aria-expanded={allRows} onClick={() => setAllRows(!allRows)}>{allRows ? 'Show top 5' : (x.mine.length > 10 ? 'Show top 10 products' : `Show all ${x.mine.length} products`)}</button> : <span />}
                <button type="button" className="ps-link" onClick={() => go('products')}>Product performance report</button>
              </div>
            </Panel>
            <div className="b-4 ps-stack-col">
              <NextSteps actions={steps} onGo={go} />
              <Changes items={changes} />
            </div>
            <CategoryShare data={data} brand={brand} go={go} />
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
