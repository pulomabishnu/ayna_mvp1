/* Brand responses: the ayna team's review queue for what brands send (product updates,
   research summary requests, notes, links and files). Only shown when submissions are on.
   Layout follows review-queue research (Discourse's rebuilt review queue, GitHub reviews):
   one queue with counts by status, filters on top, a list beside the selected item, actions
   always in the same place, and each product change shown next to what ayna shows today. */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Empty } from './ui.jsx';
import { fileSize } from './engine/submissions.js';
import { parseEditBody } from './engine/productEdit.js';
import { accessTokenFromBrowser } from './auth.js';

const STATUS = { new: 'To review', in_review: 'In review', done: 'Done' };
const TABS = [['new', 'To review'], ['in_review', 'In review'], ['done', 'Done'], ['all', 'All']];
const ago = (iso) => {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  if (s < 86400 * 7) return `${Math.round(s / 86400)} d ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
const kindOf = (r) => (r.actionId?.startsWith('edit-') ? 'Product update' : r.actionId?.startsWith('research-') ? 'Research request' : 'Response');
const productOf = (r, catalog) => {
  const id = r.actionId?.replace(/^(edit|research)-/, '');
  return (catalog || []).find((p) => p.id === id) || null;
};
const titleOf = (r, p) => p?.name || (r.actionTitle || r.actionId || '').replace(/^(Product information update|Research summary request): /, '');

function Detail({ r, p, onStatus, onDelete, go }) {
  const parsed = r.actionId?.startsWith('edit-') ? parseEditBody(r.body, p) : null;
  const changes = parsed ? parsed.rows.filter((x) => !x.same) : [];
  const unchanged = parsed ? parsed.rows.filter((x) => x.same) : [];
  const mail = r.author ? `mailto:${r.author}?subject=${encodeURIComponent(`Your ayna update: ${titleOf(r, p)}`)}` : null;
  return (
    <article className="ps-ib-detail" aria-labelledby="ib-title">
      <header className="ps-ib-dhead">
        <div>
          <span className="ps-ib-kind">{kindOf(r)} · {r.brand}</span>
          <h2 id="ib-title">{titleOf(r, p)}</h2>
          <p className="ps-small ps-muted">Sent {new Date(r.createdAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}{r.author ? ` by ${r.author}` : ''}</p>
        </div>
        <span className={`ps-ib-status is-${r.status}`}>{STATUS[r.status] || r.status}</span>
      </header>
      <div className="ps-ib-actions">
        {r.status !== 'done' ? <button type="button" className="ps-btn ps-btn--ink" onClick={() => onStatus(r.id, 'done')}>Mark done</button> : <button type="button" className="ps-btn" onClick={() => onStatus(r.id, 'new')}>Reopen</button>}
        {r.status === 'new' ? <button type="button" className="ps-btn" onClick={() => onStatus(r.id, 'in_review')}>Start review</button> : null}
        {p && go ? <button type="button" className="ps-btn ps-btn--ghost" onClick={() => go('edit', { sku: p.id })}>Open product</button> : null}
        {mail ? <a className="ps-btn ps-btn--ghost" href={mail}>Email {r.author.split('@')[0]}</a> : null}
        {onDelete ? <button type="button" className="ps-link ps-ib-del" onClick={() => onDelete(r)}>Delete</button> : null}
      </div>
      <p className="ps-ib-hint">Mark done after the catalog is updated. The brand sees the new status on its Products page.</p>

      {parsed ? (
        <>
          {parsed.confirmed ? <p className="ps-ib-confirm"><span aria-hidden="true">✓</span> The brand confirmed the facts on ayna match its product page today.</p> : null}
          {changes.length ? (
            <section className="ps-ib-sec" aria-label="Changes">
              <h3>{changes.length} {changes.length === 1 ? 'change' : 'changes'}</h3>
              <div className="ps-ib-diff" role="table" aria-label="What ayna shows now and what the brand sent">
                <div className="ps-ib-drow is-head" role="row"><span role="columnheader">Field</span><span role="columnheader">On ayna now</span><span role="columnheader">Brand sent</span></div>
                {changes.map((x) => (
                  <div key={x.key} className={`ps-ib-drow${x.safety ? ' is-safety' : ''}`} role="row">
                    <span role="cell"><b>{x.label}</b>{x.safety ? <small>Safety fact</small> : null}</span>
                    <span role="cell" className={x.now ? 'is-old' : 'is-none'}>{x.now || 'Not on ayna yet'}</span>
                    <span role="cell" className="is-new">{x.sent}</span>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
          {parsed.addCats.length || parsed.dropCats.length ? (
            <section className="ps-ib-sec" aria-label="Categories">
              <h3>Categories</h3>
              <div className="ps-ib-tags">
                {parsed.addCats.map((c) => <span key={`a${c}`} className="ps-ib-tag is-add">+ {c}</span>)}
                {parsed.dropCats.map((c) => <span key={`d${c}`} className="ps-ib-tag is-drop">− {c}</span>)}
              </div>
            </section>
          ) : null}
          {unchanged.length ? <p className="ps-small ps-muted">Sent but already the same on ayna: {unchanged.map((x) => x.label.toLowerCase()).join(', ')}.</p> : null}
          {parsed.note ? <section className="ps-ib-sec" aria-label="Note"><h3>Note from the brand</h3><blockquote className="ps-ib-note">{parsed.note}</blockquote></section> : null}
          {parsed.other.length ? <section className="ps-ib-sec"><h3>Also sent</h3><p className="ps-ib-body">{parsed.other.join('\n')}</p></section> : null}
        </>
      ) : r.body ? <section className="ps-ib-sec" aria-label="Message"><h3>Message</h3><p className="ps-ib-body">{r.body.replace(/^Requested change to the research summary:\n/, '')}</p></section> : null}

      {r.links?.length || r.files?.length ? (
        <section className="ps-ib-sec" aria-label="Sources">
          <h3>Sources</h3>
          <ul className="ps-ib-src">
            {(r.links || []).map((l) => <li key={l}><span aria-hidden="true">↗</span><a href={l} target="_blank" rel="noopener noreferrer">{l.replace(/^https?:\/\//, '')}</a></li>)}
            {(r.files || []).map((f) => <li key={f.name}><span aria-hidden="true">▤</span>{f.url ? <a href={f.url} target="_blank" rel="noopener noreferrer">{f.name}</a> : f.name}<small>{fileSize(f.size)} · link works for 1 hour</small></li>)}
          </ul>
        </section>
      ) : parsed && changes.length ? <p className="ps-ib-warn">No source attached. Ask for the label or product page before changing a safety fact.</p> : null}
    </article>
  );
}

export function Inbox({ fetcher = fetch, catalog = [], go }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('new');
  const [brandF, setBrandF] = useState('');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);
  const auth = () => { const t = accessTokenFromBrowser(); return t ? { Authorization: `Bearer ${t}` } : {}; };
  const load = useCallback(() => {
    fetcher('/api/partner-submissions', { headers: auth() })
      .then(async (res) => { if (!res.ok) throw new Error(String(res.status)); const j = await res.json(); setRows(j.submissions || []); setError(''); })
      .catch(() => setError('Couldn’t load brand responses. Try again in a minute.'));
  }, [fetcher]);
  useEffect(() => { load(); }, [load]);
  const setStatus = async (id, status) => {
    try {
      const res = await fetcher('/api/partner-submissions', { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ id, status }) });
      if (!res.ok) throw new Error(String(res.status));
      setRows((cur) => cur.map((r) => (r.id === id ? { ...r, status } : r)));
    } catch { setError('Couldn’t update the status. Try again.'); }
  };
  // ayna team only (this page is team only, and the server checks again): remove a response sent by mistake.
  const remove = async (r) => {
    if (!window.confirm(`Delete this response from ${r.brand}? It disappears for the ayna team and the brand.`)) return;
    try {
      const res = await fetcher('/api/partner-submissions', { method: 'DELETE', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ id: r.id }) });
      if (!res.ok) throw new Error(String(res.status));
      setRows((cur) => cur.filter((x) => x.id !== r.id)); setSel(null);
    } catch { setError('Couldn’t delete the response. Try again.'); }
  };
  const all = useMemo(() => rows || [], [rows]);
  const counts = useMemo(() => ({ new: all.filter((r) => r.status === 'new').length, in_review: all.filter((r) => r.status === 'in_review').length, done: all.filter((r) => r.status === 'done').length, all: all.length }), [all]);
  const brands = useMemo(() => [...new Set(all.map((r) => r.brand))].sort(), [all]);
  const shown = all.filter((r) => (tab === 'all' || r.status === tab) && (!brandF || r.brand === brandF) && (!q || `${r.brand} ${r.actionTitle || ''} ${r.body || ''}`.toLowerCase().includes(q.toLowerCase())));
  const current = shown.find((r) => r.id === sel) || shown[0] || null;

  return (
    <section className="ps-ib b-12" aria-label="Brand responses">
      <div className="ps-ib-bar">
        <div className="ps-ib-tabs" role="tablist" aria-label="Status">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'is-on' : ''} onClick={() => { setTab(id); setSel(null); }}>
              {label}<span className="ps-ib-count">{counts[id]}</span>
            </button>
          ))}
        </div>
        <div className="ps-ib-filters">
          <select className="ps-select" aria-label="Brand" value={brandF} onChange={(e) => { setBrandF(e.target.value); setSel(null); }}>
            <option value="">All brands</option>
            {brands.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <input className="ps-input" type="search" placeholder="Search" aria-label="Search responses" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      {error ? <p className="ps-small ps-acc-err" role="alert">{error}</p> : null}
      {rows && !all.length ? <Empty title="Nothing from brands yet">When a brand sends a product update or a request, it lands here to review.</Empty> : null}
      {rows && all.length && !shown.length ? <Empty title={tab === 'new' ? 'All caught up' : 'Nothing here'}>{tab === 'new' ? 'Every response has been picked up.' : 'Try another status or brand.'}</Empty> : null}
      {shown.length ? (
        <div className="ps-ib-split">
          <ul className="ps-ib-list" aria-label="Responses">
            {shown.map((r) => {
              const p = productOf(r, catalog);
              const n = r.actionId?.startsWith('edit-') ? parseEditBody(r.body, p).rows.filter((x) => !x.same).length : 0;
              return (
                <li key={r.id}>
                  <button type="button" className={`ps-ib-item${current?.id === r.id ? ' is-on' : ''}`} aria-current={current?.id === r.id ? 'true' : undefined} onClick={() => setSel(r.id)}>
                    <span className="ps-ib-item-top"><b>{r.brand}</b><small>{ago(r.createdAt)}</small></span>
                    <span className="ps-ib-item-t">{titleOf(r, p)}</span>
                    <span className="ps-ib-item-meta"><span className={`ps-ib-dot is-${r.status}`} aria-hidden="true" />{kindOf(r)}{n ? ` · ${n} ${n === 1 ? 'change' : 'changes'}` : ''}{r.files?.length || r.links?.length ? ' · sources' : ''}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {current ? <Detail r={current} p={productOf(current, catalog)} onStatus={setStatus} onDelete={remove} go={go} /> : null}
        </div>
      ) : null}
    </section>
  );
}
