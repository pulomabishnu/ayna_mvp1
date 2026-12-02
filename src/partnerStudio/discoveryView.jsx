/* How shoppers find your products on ayna: search, browsing or elsewhere.
   Website product views only (the app doesn't record a source yet). */
import React, { useState } from 'react';
import { Kpi, Empty } from './ui.jsx';
import { Insights, NextSteps } from './tiles.jsx';
import { Panel, SortTable, Method, Stacked100, ViewSwitch } from './charts.jsx';
import { C } from './chartColors.js';
import { discoveryFor } from './engine/discovery.js';
import { activityHidden } from './engine/privacy.js';
import { CohortNotice } from './privacyView.jsx';

const MIN = 10;

// One plain sentence under the bar, naming only the routes that brought views.
function mixSentence(me) {
  const parts = [['search', me.search], ['browsing', me.browse], ['somewhere else on the site', me.other]].filter(([, n]) => n > 0);
  if (parts.length === 1) return `${me.total === 1 ? 'Your 1 website view' : `All ${me.total} of your website views`} came from ${parts[0][0]}.`;
  return `Of your ${me.total} website views, ${parts.map(([t, n]) => `${n} came from ${t}`).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`;
}
const pct = (v) => (v == null ? '–' : `${Math.round(v)}%`);
const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);
const KEYS = [
  { key: 'search', label: 'Search', color: C.you, dark: true },
  { key: 'browse', label: 'Browsing', color: C.rival },
  { key: 'other', label: 'Elsewhere', color: C.pink },
];
const fmtDay = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export function Discovery({ data, b, go }) {
  const [mode, setMode] = useState('chart');
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const d = discoveryFor(data.catalog, brand);
  if (activityHidden(data)) return <div className="ps-bento"><CohortNotice data={data} name={name} go={go} /></div>;
  const range = data.discoveryRange ? `${fmtDay(data.discoveryRange.from)} to ${fmtDay(data.discoveryRange.to)}` : 'the last 90 days';
  if (!d.products.length) return <Empty title={`${name} has no products listed on ayna yet`}>Once products are listed, this page shows how shoppers find them.</Empty>;
  const early = d.me.total < MIN;
  const searchGap = !early && d.peers.searchShare != null && d.me.searchShare != null ? Math.round((d.me.searchShare - d.peers.searchShare) * 10) / 10 : null;
  const topSearch = [...d.products].filter((p) => p.search).sort((x, y) => y.search - x.search)[0];
  const browseOnly = d.products.filter((p) => p.browse && !p.search);
  const unseen = d.products.filter((p) => !p.total);
  const findings = [
    d.me.total ? `${d.me.total} website product views with a known source: ${d.me.search} from search, ${d.me.browse} from browsing, ${d.me.other} from elsewhere.` : 'No website product views with a source yet.',
    early ? `Early activity: fewer than ${MIN} views, so comparisons aren’t shown yet.` : searchGap != null ? `${pct(d.me.searchShare)} of your views come from search vs ${pct(d.peers.searchShare)} for other brands in your categories.` : null,
    topSearch ? `${short(topSearch.name, name)} is found through search most often (${topSearch.search} ${topSearch.search === 1 ? 'person' : 'people'}).` : browseOnly.length ? 'None of your products has been found through search yet; every open came from browsing.' : null,
  ];
  const actions = [
    ...(browseOnly.length ? [{ text: `Help search find ${browseOnly.length === 1 ? short(browseOnly[0].name, name) : `${browseOnly.length} products`}`, note: 'Shoppers found these only by browsing. Make sure each listing names the need, format and key ingredient in plain words shoppers search for.' }] : []),
    ...(searchGap != null && searchGap < -10 ? [{ text: 'Close the search gap with your category', note: `Other brands in your categories get ${pct(d.peers.searchShare)} of views from search. Plain-language names and descriptions are the usual difference.` }] : []),
    ...(unseen.length ? [{ text: `Get ${unseen.length === 1 ? short(unseen[0].name, name) : `${unseen.length} products`} discovered`, note: 'No website product views yet. Complete the listing so it appears in more categories and searches.' }] : []),
    { text: 'See clicks to retailer per product', note: 'On By product.', go: 'products' },
  ];
  return (
    <>
      <p className="ps-context"><b>{range}</b> · website only (app views have no source yet) · team and bots excluded</p>
      <div className="ps-bento">
        {d.peers.total ? <div className="b-3"><Kpi tone="plain" icon="swap" label="Search share in your categories" value={pct(d.peers.searchShare)} den={`other brands, ${d.peers.total} views`} info="Share of website product views that came from search, for every other brand selling in your categories." /></div> : <div className="b-3"><Kpi tone="ink" icon="swap" label="Website product views" value={String(d.me.total)} den="where the source is known" /></div>}
        <div className="b-3"><Kpi tone="deep" icon="target" label="Found through search" calc={{ num: d.me.search, den: d.me.total, unit: 'website product views with a known source', period: range, source: 'ayna website (PostHog)' }} value={String(d.me.search)} den={early ? `${d.me.search} of ${d.me.total} website views` : `${pct(d.me.searchShare)} of your views`} info="Different people who viewed your product card from search results on the ayna website." /></div>
        <div className="b-3"><Kpi tone="pink" icon="grid" label="Found by browsing" value={String(d.me.browse)} den="Explore and category pages" info="Different people who viewed your product card while browsing Explore or a category page." /></div>
        <div className="b-3"><Kpi tone="butter" icon="layers" label="Found elsewhere" value={String(d.me.other)} den="for example a recommendation list" /></div>
        <Panel className="b-8" id="ds-mix" title="Discovery mix" info="Share of website product views by where the shopper was. Your brand next to other brands in your categories and everyone on ayna." right={<ViewSwitch label="Show as" views={[['chart', 'Chart'], ['table', 'Table']]} value={mode} onChange={setMode} />}>
          {mode === 'chart' ? (
            <Stacked100 rows={[
              { label: `${name} (you)`, you: true, counts: d.me },
              { label: 'Other brands in your categories', counts: d.peers },
              { label: 'Everyone on ayna', counts: d.everyone },
            ].filter((r) => r.you || r.counts.total)} keys={KEYS} />
          ) : null}
          {mode === 'chart' && d.me.total ? <p className="ps-small ps-ds-sum">{mixSentence(d.me)}</p> : null}
          {mode !== 'chart' ? (
            <SortTable rows={d.products.map((p) => ({ ...p, label: short(p.name, name) }))} initial={{ key: 'total', dir: 'desc' }} columns={[
              { key: 'label', label: 'Product' },
              { key: 'search', label: 'Search', num: true },
              { key: 'browse', label: 'Browsing', num: true },
              { key: 'other', label: 'Elsewhere', num: true },
              { key: 'searchShare', label: 'From search', num: true, render: (p) => pct(p.searchShare) },
            ]} />
          ) : null}
        </Panel>
        <div className="b-4 ps-stack-col ps-col12">
          <Insights items={findings} />
          <NextSteps actions={actions} onGo={go} />
        </div>
        <details className="ps-fold b-12"><summary>By product</summary>
        <Panel className="b-12" id="ds-products" title="By product" info="Website product views per product, split by where the shopper was." right={<button type="button" className="ps-link" onClick={() => go('products')}>Product performance report →</button>}>
          <Stacked100 rows={d.products.filter((p) => p.total).slice(0, 10).map((p) => ({ label: short(p.name, name), counts: p }))} keys={KEYS} />
          {unseen.length ? <p className="ps-small ps-muted">No website product views yet: {unseen.map((p) => short(p.name, name)).join(', ')}.</p> : null}
        </Panel>
        </details>
      </div>
      <Method updated={range} scope={`${d.products.length} products`} items={[
        `Source: product_card_opened events on the ayna website, ${range}, grouped by the page the shopper was on. Different people per product. ayna team accounts and bots excluded.`,
        'Search = viewed from search results. Browsing = Explore and category pages. Elsewhere = any other list, such as recommendations.',
        'The search text is never stored or shown, only that the open came from search.',
        'App product views don’t record a source yet, so this covers the website only. Numbers are small; read them as direction.',
      ]} />
    </>
  );
}
