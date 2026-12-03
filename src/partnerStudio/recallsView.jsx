/* Recalls & safety: a live check of your products against FDA recall records
   (openFDA). Public data. A failed lookup is never shown as "no recalls". */
import React, { useEffect, useState } from 'react';
import { Kpi, Empty } from './ui.jsx';
import { Panel, Method } from './charts.jsx';
import { accessTokenFromBrowser } from './auth.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);
const fmtDate = (d) => { const s = String(d || ''); const iso = /^\d{8}$/.test(s) ? `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}` : s; const t = new Date(`${iso.slice(0, 10)}T12:00:00`); return Number.isNaN(t.getTime()) ? s || 'Date not given' : t.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); };
const STATE = {
  ok: ['Checked', 'is-ok'],
  partial: ['Partly checked', 'is-na'],
  failed: ['Couldn’t check', 'is-miss'],
  skipped: ['Not an FDA product', 'is-na'],
};

export function Recalls({ b, fetcher = fetch }) {
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const [state, setState] = useState({ loading: true, data: null, error: '' });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true;
    const t = accessTokenFromBrowser();
    fetcher(`/api/partner-studio?brand=${encodeURIComponent(brand)}&recalls=1`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })
      .then(async (res) => { if (!res.ok) throw new Error(String(res.status)); const j = await res.json(); if (live) setState({ loading: false, data: j, error: '' }); })
      .catch(() => { if (live) setState({ loading: false, data: null, error: 'Couldn’t reach the recall check. Try again in a minute.' }); });
    return () => { live = false; };
  }, [brand, fetcher, tick]);
  if (state.loading) return <div className="ps-bento"><Panel className="b-12" id="rc-load" title="Checking FDA recall records"><p className="ps-small" role="status">Looking up each of {name}’s products in openFDA. This takes a few seconds.</p></Panel></div>;
  if (state.error) return <div className="ps-bento"><Panel className="b-12" id="rc-err" title="Recall check unavailable"><p className="ps-small" role="alert">{state.error} This is not the same as “no recalls”.</p><div className="ps-ab-row"><button type="button" className="ps-btn ps-btn--ink ps-btn--sm" onClick={() => { setState({ loading: true, data: null, error: '' }); setTick((n) => n + 1); }}>Try again</button><a className="ps-btn ps-btn--sm" href="https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts" target="_blank" rel="noopener noreferrer">Search FDA recalls yourself</a></div></Panel></div>;
  const d = state.data;
  if (!d?.products?.length) return <Empty title={`${name} has no products listed on ayna yet`}>Once products are listed, this page checks them against FDA recall records.</Empty>;
  const active = d.products.filter((p) => p.active.length);
  const failed = d.products.filter((p) => p.status === 'failed' || p.status === 'partial');
  const checked = d.products.filter((p) => p.status === 'ok');
  const historical = d.products.filter((p) => p.historical.length);
  // Every lookup failed: one calm message instead of a red card per product.
  if (!checked.length && !active.length && failed.length === d.products.length) {
    return <div className="ps-bento"><Panel className="b-12" id="rc-err" analyze={false} title="Recall check didn’t run"><p className="ps-small" role="status">The FDA database didn’t answer for any of {name}’s {d.products.length} products just now. This says nothing about your products either way.</p><div className="ps-ab-row"><button type="button" className="ps-btn ps-btn--ink ps-btn--sm" onClick={() => { setState({ loading: true, data: null, error: '' }); setTick((n) => n + 1); }}>Try again</button><a className="ps-btn ps-btn--sm" href="https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts" target="_blank" rel="noopener noreferrer">Search FDA recalls yourself</a></div></Panel></div>;
  }
  return (
    <>
      <p className="ps-context">FDA recall records · checked {new Date(d.checkedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })} · matched by name, so open each record to confirm</p>
      <div className="ps-bento">
        <div className="b-4 b-hero"><Kpi tone="ink" icon="alert" label="Active recall matches" value={checked.length || active.length ? String(active.length) : 'Unknown'} den={checked.length || active.length ? `among ${checked.length + failed.filter((p) => p.active.length).length} products with an answer` : 'the FDA lookups didn’t answer'} info="Products with an ongoing or recent FDA recall record. Matched by name, so read the record to confirm it is your product." /></div>
        <div className="b-4"><Kpi tone="pink" icon="doc" label="Fully checked" value={`${checked.length} of ${d.products.length}`} den={failed.length ? `${failed.length} couldn’t be fully checked` : 'every lookup answered'} /></div>
        <div className="b-4"><Kpi tone="butter" icon="layers" label="Older closed recalls" value={String(historical.length)} den="products with a closed or old record" /></div>
        <Panel className="b-12" id="rc-list" title="Your products" info="Each product is looked up in the FDA datasets that cover it (devices, drugs or food and supplements). Apps and services aren’t FDA products and are skipped.">
          <ul className="ps-rows">
            {d.products.map((p) => {
              const [label, cls] = STATE[p.status] || STATE.failed;
              return (
                <li key={p.id} className="ps-row is-open">
                  <div className="ps-row-body" style={{ paddingTop: 12 }}>
                    <div className="ps-ab-row"><b>{short(p.name, name)}</b><span className={`ps-rd ${cls}`}>{label}</span>{p.active.length ? <span className="ps-row-flag">{p.active.length} active {p.active.length === 1 ? 'match' : 'matches'}</span> : null}</div>
                    {p.active.map((r) => <p key={r.recallNumber || r.description} className="ps-small" style={{ margin: 0 }}><b>{fmtDate(r.date)}</b> {r.classification ? `· ${r.classification} ` : ''}{r.recallNumber ? `· ${r.recallNumber} ` : ''}· {r.reason || r.description}</p>)}
                    {!p.active.length && p.status === 'ok' ? <p className="ps-small ps-muted" style={{ margin: 0 }}>No active recall records found for this product.</p> : null}
                    {p.status === 'failed' ? <p className="ps-small" style={{ margin: 0 }}>The FDA lookup didn’t answer. This is not an all-clear; it will be retried.</p> : null}
                    {p.status === 'partial' ? <p className="ps-small" style={{ margin: 0 }}>Some FDA datasets didn’t answer ({p.failedDatasets.join(', ')}), so this check is incomplete.</p> : null}
                    {p.historical.length ? <p className="ps-small ps-muted" style={{ margin: 0 }}>{p.historical.length} older or closed {p.historical.length === 1 ? 'record' : 'records'} on file.</p> : null}
                  </div>
                </li>
              );
            })}
          </ul>
          {d.total > d.products.length ? <p className="ps-small ps-muted">Showing the first {d.products.length} of {d.total} products.</p> : null}
        </Panel>
      </div>
      <Method updated={new Date(d.checkedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} scope={`${d.products.length} products`} items={[
        'Source: openFDA device recall, device enforcement, drug enforcement and food enforcement datasets, queried live and cached for up to 6 hours.',
        'Three outcomes are kept apart: checked, partly checked and couldn’t check. Only a full check with no match reads as no active recall.',
        'Records are matched by product and brand name, the same check ayna uses for shopper recall alerts. Always open the FDA record before acting.',
      ]} />
    </>
  );
}
