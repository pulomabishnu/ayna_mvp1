/* ayna team: allergies and medicines shoppers typed that ayna did not recognize. Map each to a
   known allergen or medicine (future shoppers who type it are matched after the next release),
   accept it as new (brands are asked about it once enough shoppers typed it), or dismiss it.
   Counts are devices, never people's names or other answers. */
import React, { useCallback, useEffect, useState } from 'react';
import { PageHead, Card, Tag, Note, EmptyState, Skeleton, Segmented } from './ui.jsx';
import { accessTokenFromBrowser } from '../auth.js';

const STATUS = { pending: ['To review', 'pink'], mapped: ['Mapped', 'sky'], new: ['Accepted as new', 'butter'], dismissed: ['Dismissed', 'neutral'] };

export function AllergyTermsPage({ fetcher }) {
  const [data, setData] = useState(null);
  const [show, setShow] = useState('pending');
  const [kind, setKind] = useState('allergy');
  const [pick, setPick] = useState({});
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const auth = () => { const t = accessTokenFromBrowser(); return t ? { Authorization: `Bearer ${t}` } : {}; };
  const load = useCallback(() => fetcher('/api/allergy-terms?review=1', { headers: auth() })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(setData).catch((s) => setData({ error: s === 404 ? 'off' : 'load', terms: [] })), [fetcher]);
  useEffect(() => { load(); }, [load]);

  const save = async (term, status) => {
    setBusy(term); setErr('');
    const r = await fetcher('/api/allergy-terms', { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ kind, term, status, mappedTo: pick[`${kind}|${term}`] }) }).catch(() => null);
    if (!r?.ok) setErr(r?.status === 400 ? `Pick the ${kind === 'medication' ? 'medicine' : 'allergen'} it means first.` : 'Not saved. Try again.');
    else await load();
    setBusy('');
  };

  if (data?.error === 'off') return <div className="bs-page"><PageHead title="Typed terms" /><EmptyState title="Collection is not switched on">It needs the typed-terms migration, a privacy-policy line, and ALLERGY_TERMS_COLLECT=1 with VITE_ALLERGY_TERMS=1.</EmptyState></div>;
  const terms = (data?.terms || []).filter((t) => t.kind === kind);
  const targets = data?.targets?.[kind] || [];
  const rows = terms.filter((t) => show === 'all' || t.status === show);
  const min = data?.minForBrands || 10;

  return (
    <div className="bs-page">
      <PageHead title="Typed terms" sub="Allergies and medicines shoppers typed that ayna did not recognize. Map each one to something ayna knows, or accept it as new so brands are asked about it." />
      <Segmented label="Kind" value={kind} onChange={setKind} options={[{ id: 'allergy', label: 'Allergies', count: (data?.terms || []).filter((t) => t.kind === 'allergy' && t.status === 'pending').length }, { id: 'medication', label: 'Medicines', count: (data?.terms || []).filter((t) => t.kind === 'medication' && t.status === 'pending').length }]} />
      <Segmented label="Show" value={show} onChange={setShow} options={[...Object.entries(STATUS).map(([id, [label]]) => ({ id, label, count: terms.filter((t) => t.status === id).length })), { id: 'all', label: 'All', count: terms.length }]} />
      <Card className="bs-tablecard">
        {data == null ? <Skeleton rows={3} /> : rows.length ? (
          <div className="bs-scroll" tabIndex={0} role="region" aria-label="Table, scrolls sideways"><table className="bs-table">
            <thead><tr><th scope="col">What shoppers typed</th><th scope="col" className="num">Last 90 days</th><th scope="col" className="num">All time</th><th scope="col">Status</th><th scope="col">Decide</th></tr></thead>
            <tbody>{rows.map((t) => (
              <tr key={t.term}>
                <th scope="row">{t.term}{t.last90 >= min && ['mapped', 'new'].includes(t.status) ? <span className="bs-small bs-block">Brands can see this</span> : null}</th>
                <td className="num">{t.last90}</td><td className="num">{t.total}</td>
                <td><Tag tone={STATUS[t.status][1]}>{STATUS[t.status][0]}</Tag>{t.mappedTo ? <span className="bs-small bs-block">{(targets.find((a) => a.id === t.mappedTo) || {}).label || t.mappedTo}</span> : null}</td>
                <td>
                  <div className="bs-actions">
                    <label className="bs-sr" htmlFor={`map-${t.term}`}>Means</label>
                    <select id={`map-${t.term}`} className="bs-select" value={pick[`${kind}|${t.term}`] || t.mappedTo || ''} onChange={(e) => setPick((p) => ({ ...p, [`${kind}|${t.term}`]: e.target.value }))}>
                      <option value="">Means…</option>
                      {targets.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
                    </select>
                    <button type="button" className="bs-btn is-ink" disabled={busy === t.term || !(pick[`${kind}|${t.term}`] || t.mappedTo)} onClick={() => save(t.term, 'mapped')}>Map</button>
                    <button type="button" className="bs-btn" disabled={busy === t.term} onClick={() => save(t.term, 'new')}>{kind === 'medication' ? 'New medicine' : 'New allergen'}</button>
                    <button type="button" className="bs-btn" disabled={busy === t.term} onClick={() => save(t.term, t.status === 'dismissed' ? 'pending' : 'dismissed')}>{t.status === 'dismissed' ? 'Restore' : 'Dismiss'}</button>
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <EmptyState title={show === 'pending' ? 'Nothing to review' : 'Nothing here'}>{data?.error === 'load' ? 'Terms could not be loaded just now.' : 'New words appear here as shoppers type allergies or medicines ayna does not know.'}</EmptyState>}
        {err ? <p role="alert" className="bs-small">{err}</p> : null}
      </Card>
      <Note>Counts are devices, sent once per device: no names, accounts or other answers. Brands see a mapped or new word only once at least {min} shoppers typed it in 90 days, and only as a count. A mapped word starts matching future shoppers after the next release (scripts/allergy-terms-export.mjs writes it into the matcher). Medicine names need care: map only to the exact medicine, never a guess.</Note>
    </div>
  );
}
