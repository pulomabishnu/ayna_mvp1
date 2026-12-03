/* Performance: real shopper activity. Live from PostHog when the server has a key, otherwise the
   last export, clearly labeled. Rates, trends and comparisons only with 30+ shoppers behind them.
   Unavailable data is never shown as zero. Figma: Brand Studio v2 / Performance. */
import React, { useEffect, useMemo, useState } from 'react';
import { PageHead, Card, Stat, Segmented, Fresh, Note, Skeleton, ProductLink, Insight, TrendBars } from './ui.jsx';
import { useSort } from './useSort.jsx';
import { SearchReport } from './searchReport.jsx';
import { chartNotes } from '../engine/benchmarks.js';
import { DEF } from '../engine/definitions.js';
import { monthlyTrend, trendInsight, leaderInsight, sourceInsight } from '../engine/scope.js';
import { PRESETS, rangeFor, previousRange, rangeLabel, safeRate, safeChange, MIN_FOR_RATE, isIsoDate } from '../engine/period.js';
import { shortName } from '../engine/intel.js';
import { ENG_FROM, ENG_TO } from '../engine/engagement.js';
import { accessTokenFromBrowser } from '../auth.js';

const today = () => new Date().toISOString().slice(0, 10);
const ago = (iso) => { const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000)); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : `${Math.round(m / 60)} h ago`; };

function usePerf(fetcher, brand, range, on, ids = '') {
  const key = on && range ? `${brand}|${range.from}|${range.to}|${ids}` : null;
  const [state, setState] = useState({ key: null, data: null });
  useEffect(() => {
    if (!key) return undefined;
    let live = true;
    const t = accessTokenFromBrowser();
    fetcher(`/api/partner-studio?brand=${encodeURIComponent(brand)}&perf=1&from=${range.from}&to=${range.to}${ids ? `&ids=${encodeURIComponent(ids)}` : ''}`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })
      .then((r) => (r.ok ? r.json() : { available: false, reason: 'unavailable' }))
      .then((j) => { if (live) setState({ key, data: j }); })
      .catch(() => { if (live) setState({ key, data: { available: false, reason: 'unavailable' } }); });
    return () => { live = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!key) return { loading: false, data: null };
  return state.key === key ? { loading: false, data: state.data } : { loading: true, data: null };
}

/* Month over month from the export (Shopify "compare to previous period"): the last two full months only. */
const FULL = [['9', 'Sep'], ['10', 'Oct']];
const monthPair = (own, key) => {
  const sum = (m) => own.reduce((n, p) => n + (p.months?.[m]?.[key] || 0), 0);
  const [a, b] = [sum(FULL[0][0]), sum(FULL[1][0])];
  if (!a && !b) return null;
  return `Oct ${b} vs Sep ${a}${a && b !== a ? ` (${b > a ? '+' : ''}${Math.round(((b - a) / a) * 100)}%)` : ''}. Small counts move a lot.`;
};

/* A tiny line of one product's monthly product views (Faire product performance). Sep, Oct, Nov; Nov runs to Nov 27. */
function Spark({ months, label }) {
  const keys = ['9', '10', '11'];
  const v = keys.map((k) => months?.[k]?.opened || 0);
  if (!v.some(Boolean)) return <span className="bs-muted">None</span>;
  const max = Math.max(1, ...v); const W = 64; const H = 20;
  const pts = v.map((n, i) => `${4 + (i * (W - 8)) / (v.length - 1)},${H - 3 - (n / max) * (H - 6)}`).join(' ');
  return <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}: product views Sep ${v[0]}, Oct ${v[1]}, Nov to the 27th ${v[2]}`}><polyline points={pts} fill="none" stroke="#3e2723" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />{v.map((n, i) => <circle key={keys[i]} cx={4 + (i * (W - 8)) / (v.length - 1)} cy={H - 3 - (n / max) * (H - 6)} r="2.2" fill="#769ebe" />)}</svg>;
}

const rateText = (num, den, what) => { const r = safeRate(num, den); return r.ok ? `${r.value}% ${what}` : r.reason === 'too_few' ? `Too few shoppers for ${what === 'opened' ? 'an open' : 'a click'} rate yet` : 'Not available'; };

export function PerformancePage({ data, intel, fetcher, liveOn, onRange, edits }) {
  const [preset, setPreset] = useState('90d');
  const [custom, setCustom] = useState({ from: '', to: '' });
  const [compare, setCompare] = useState(false);
  const range = useMemo(() => rangeFor(preset, today(), custom), [preset, custom]);
  const prev = useMemo(() => (compare ? previousRange(range) : null), [compare, range]);
  const ids = intel.own.map((p) => p.id).join(',');
  const now = usePerf(fetcher, intel.brand, range, liveOn, ids);
  const before = usePerf(fetcher, intel.brand, prev, liveOn && compare, ids);
  const live = now.data?.available ? now.data : null;
  const { own, brand } = intel;
  const byId = Object.fromEntries((live?.products || []).map((p) => [p.id, p]));
  const exportRows = own.map((p) => ({ id: p.id, name: p.name, saw: p.eng ? (p.eng.seen ?? 0) : null, opened: p.eng ? (p.eng.opened ?? 0) : null, store: p.eng ? (p.eng.buy ?? 0) : null }));
  const rows = live ? own.map((p) => ({ id: p.id, name: p.name, saw: byId[p.id]?.saw ?? 0, opened: byId[p.id]?.opened ?? 0, store: byId[p.id]?.store ?? 0 })) : exportRows;
  const sorted = useSort(rows.map((r) => ({ ...r, short: shortName(r.name, brand), rate: safeRate(r.opened, r.saw).ok ? safeRate(r.opened, r.saw).value : null })), 'saw');
  const fmtWeek = (s) => { const d = new Date(`${s}T00:00:00Z`); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }); };
  const trend = live?.trend?.points?.length ? live.trend.points.map((p) => ({ start: p.start, label: live.trend.unit === 'week' ? `Wk of ${fmtWeek(p.start)}` : fmtWeek(p.start).split(' ')[0], seen: p.saw, opened: p.opened, store: p.store })) : monthlyTrend(own);
  const t = live?.totals;
  const pt = before.data?.available ? before.data.totals : null;
  const change = (k) => { if (!compare || !t || !pt) return null; const c = safeChange(t[k], pt[k]); return c.ok ? `${c.pct > 0 ? '+' : ''}${c.pct}% vs previous period` : 'Too few shoppers to compare periods'; };
  const recShare = live?.recommendation?.categoryPeople >= MIN_FOR_RATE ? safeRate(live.recommendation.brandPeople, live.recommendation.categoryPeople) : null;
  const reason = now.data?.reason;

  return (
    <div className="bs-page">
      <PageHead title="Performance" sub="Real shopper activity for your products on ayna. Counts only until there are enough shoppers to compare." />
      <div className="bs-controls">
        {liveOn ? <Segmented label="Date range" value={preset} onChange={(v) => { setPreset(v); onRange?.(v); }} options={PRESETS.map((p) => ({ id: p.id, label: p.label }))} /> : <span className="bs-muted">Date ranges open when live activity is on.</span>}
        <div className="bs-controls-r">
          {liveOn ? <label className="bs-switch"><input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} /><span aria-hidden="true" />Compare with previous period</label> : null}
          {live ? <Fresh>{`Live · updated ${ago(live.refreshedAt)}`}</Fresh> : <Fresh tone="static">{liveOn ? (now.loading ? 'Loading live data…' : 'Live data unavailable right now') : `Last export · ${rangeLabel({ from: ENG_FROM, to: ENG_TO })}`}</Fresh>}
        </div>
      </div>
      {preset === 'custom' ? (
        <div className="bs-daterow">
          <label>From <input type="date" value={custom.from} max={today()} onChange={(e) => setCustom((c) => ({ ...c, from: e.target.value }))} /></label>
          <label>To <input type="date" value={custom.to} max={today()} onChange={(e) => setCustom((c) => ({ ...c, to: e.target.value }))} /></label>
          {!range ? <span className="bs-muted">Pick both dates.</span> : <span className="bs-muted">{rangeLabel(range)} · {range.days} days</span>}
          {custom.from && custom.to && !isIsoDate(custom.from) ? <span role="alert">Check the start date.</span> : null}
        </div>
      ) : null}
      {!liveOn ? <p className="bs-banner is-draft">Live activity is not switched on for this site yet, so this page shows the last export ({rangeLabel({ from: ENG_FROM, to: ENG_TO })}). Export counts are per product, so a shopper who saw two products counts twice.</p> : null}
      {liveOn && reason && reason !== 'not_configured' && !now.loading ? <p className="bs-banner is-draft" role="status">Live activity could not be loaded just now. Nothing below is a zero; it is simply unavailable. Try again in a few minutes.</p> : null}

      {now.loading ? <Skeleton rows={4} /> : (
        <div className="bs-row4">
          <Stat def={DEF.seen} label={t ? 'Shoppers who saw your products' : 'Times your products were seen'} value={t ? String(t.saw) : String(exportRows.reduce((a, r) => a + (r.saw || 0), 0))} caption={t ? (change('saw') || `Each shopper counted once across your ${own.length} products`) : 'Each product counted on its own. Tracked since Oct 28, so no month comparison.'} />
          <Stat def={DEF.opened} label={t ? 'Opened a product' : 'Product opens'} value={t ? String(t.opened) : String(exportRows.reduce((a, r) => a + (r.opened || 0), 0))} caption={t ? (change('opened') || rateText(t.opened, t.saw, 'opened')) : (monthPair(own, 'opened') || 'Each product counted on its own (export)')} />
          <Stat def={DEF.buy} label={t ? 'Went to your store' : 'Clicks to your store'} value={t ? String(t.store) : String(exportRows.reduce((a, r) => a + (r.store || 0), 0))} caption={t ? (change('store') || rateText(t.store, t.opened, 'clicked through')) : (monthPair(own, 'buy') ? `${monthPair(own, 'buy')} A store click is not a sale.` : 'A store click is not a sale')} />
          <Stat def="Different shoppers who were shown at least one of your products in a recommendation (the matched picks on Explore or after the quiz), out of everyone shown any recommendation in the period." label="Saw you in a recommendation" value={t ? String(t.rec) : '–'} caption={t ? (recShare?.ok ? `${recShare.value}% of shoppers who saw recommendations in your categories` : 'Share appears at 30 shoppers in your categories') : 'Live data only'} />
        </div>
      )}

      {trend.length ? (
        <Card title="Over time" sub={live ? `Different shoppers per ${live.trend.unit}, across the products in view.` : 'Per month from the last export, each product counted on its own. August and November are partial months.'}>
          <TrendBars notes={chartNotes(trend, { edits: edits || [], evidenceChecked: intel.evidence?.checked })} label="Shopper activity over time" points={trend} series={[{ key: 'seen', label: 'Saw your products', tone: 'sky' }, { key: 'opened', label: 'Opened one', tone: 'ink' }, { key: 'store', label: 'Went to your store', tone: 'pink' }]} />
          <Insight>{trendInsight(trend, { noun: live ? 'shoppers who saw your products' : 'views', partialLast: !live && trend[trend.length - 1]?.key === '11' })}</Insight>
        </Card>
      ) : null}

      <Card className="bs-tablecard" title="By product" sub="Click a column to sort. Click a product for everything ayna knows about it.">
        <div className="bs-scroll"><table className="bs-table">
          <thead><tr>{sorted.th('short', 'Product')}{sorted.th('saw', 'Saw it', { className: 'num' })}{sorted.th('opened', 'Opened', { className: 'num' })}{sorted.th('store', 'To store', { className: 'num' })}{sorted.th('rate', 'Open rate')}{live ? null : <th scope="col">Views by month</th>}</tr></thead>
          <tbody>{sorted.rows.map((r) => <tr key={r.id}><th scope="row"><ProductLink id={r.id}>{r.short}</ProductLink></th><td className="num">{r.saw ?? '–'}</td><td className="num">{r.opened ?? '–'}</td><td className="num">{r.store ?? '–'}</td><td className="bs-muted">{r.rate != null ? `${r.rate}%` : 'Too few shoppers'}</td>{live ? null : <td><Spark months={own.find((p) => p.id === r.id)?.months} label={r.short} /></td>}</tr>)}</tbody>
        </table></div>
        <Insight>{leaderInsight(rows, { key: 'saw', noun: live ? 'shoppers' : 'views', name: (r) => shortName(r.name, brand) })}</Insight>
      </Card>

      <div className="bs-row2">
        <Card title="How shoppers found you" sub={live ? 'Shoppers who opened a product, by where they opened it.' : 'Website opens in the export, by where they came from.'}>
          {(() => {
            const s = live ? live.sources : own.reduce((a, p) => ({ search: a.search + (p.src?.search || 0), browse: a.browse + (p.src?.browse || 0), other: a.other + (p.src?.other || 0) }), { search: 0, browse: 0, other: 0 });
            return <><ul className="bs-kv">{[['Browsing ayna', s.browse], ['Search', s.search], ['App or somewhere else', s.other]].map(([l, n]) => <li key={l}><span>{l}</span><b>{n}</b></li>)}</ul><Insight>{sourceInsight(s)}</Insight></>;
          })()}
        </Card>
        <Card title="Recommendation share" tone="soft">
          {recShare?.ok ? (
            <p><b className="bs-big">{recShare.value}%</b> of shoppers who saw a recommendation in your categories saw one of your products ({live.recommendation.brandPeople} of {live.recommendation.categoryPeople}).</p>
          ) : (
            <p>Not enough recommendation data yet. Your share appears here once at least {MIN_FOR_RATE} shoppers in your categories see recommendations in the period you choose.{live?.recommendation?.categoryPeople != null ? ` This period: ${live.recommendation.categoryPeople}.` : ''}</p>
          )}
          <p className="bs-small">How it is calculated: shoppers who saw one of your products on a recommendation shelf, divided by shoppers who saw any recommendation in the same categories. It describes presence, not sales.</p>
        </Card>
      </div>
      <SearchReport searches={data.searches} own={own} brand={brand} />
      <Note>Shopper counts exclude ayna team accounts and detected bots. A rate or comparison needs at least {MIN_FOR_RATE} shoppers behind it. Activity is never split by health need or condition. A click to a store is not a purchase.</Note>
    </div>
  );
}
