/* Brand access: the ayna team invites brand people to Partner Studio and removes
   access. Team only; the server (api/partner-members.js) checks it again.
   Invites are emailed when BRAND_STUDIO_INVITES is on; otherwise the team copies a ready message. */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Empty } from './ui.jsx';
import { Panel } from './charts.jsx';
import { accessTokenFromBrowser } from './auth.js';
import { inviteText } from './engine/invite.js';

const ERR = {
  bad_email: 'That email doesn’t look right.',
  team_email: 'ayna team emails already see every brand. Use the brand person’s own email.',
  unknown_brand: 'Pick a brand from the list.',
  already_has_access: 'That email already has access to this brand.',
  seat_limit: 'This brand already has 3 people, the most the plan includes. Remove someone to add a new person.',
  rate_limited: 'That invite was sent 3 times today. Try again tomorrow.',
  send_failed: 'The email didn’t send. Copy the invite and send it yourself.',
};
const day = (d) => (d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '');

export function BrandAccess({ fetcher = fetch, brands = [], current = '' }) {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ email: '', brand: current, role: 'member' });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [copied, setCopied] = useState('');
  const [q, setQ] = useState('');
  const [emailOn, setEmailOn] = useState(false);
  const [apps, setApps] = useState(null);
  const link = typeof window !== 'undefined' ? `${window.location.origin}/brand-studio` : '/brand-studio';
  const auth = () => { const t = accessTokenFromBrowser(); return t ? { Authorization: `Bearer ${t}` } : {}; };
  const load = useCallback(() => {
    fetcher('/api/partner-members', { headers: auth() })
      .then(async (res) => { if (!res.ok) throw new Error(String(res.status)); const j = await res.json(); setRows(j.members || []); setEmailOn(Boolean(j.emailOn)); setError(''); })
      .catch(() => setError('Couldn’t load who has access. Try again in a minute.'));
  }, [fetcher]);
  useEffect(() => { load(); }, [load]);
  // Applications from /brand-studio/apply.
  const loadApps = useCallback(() => {
    fetcher('/api/brand-applications', { headers: auth() })
      .then(async (res) => { if (!res.ok) throw new Error(String(res.status)); const j = await res.json(); setApps(j.applications || []); })
      .catch(() => setApps([]));
  }, [fetcher]);
  useEffect(() => { loadApps(); }, [loadApps]);
  const appCall = async (method, payload) => {
    const res = await fetcher('/api/brand-applications', { method, headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify(payload) });
    if (!res.ok) throw new Error(String(res.status));
  };
  const inviteFromApp = (a) => {
    const match = names.find((n) => n.toLowerCase() === String(a.brand).toLowerCase()) || '';
    setForm({ email: a.email, brand: match, role: 'owner' });
    setError(match ? '' : `${a.brand} isn’t a brand on ayna yet. Add its products to the catalog first, then pick it here.`);
    document.getElementById('acc-invite')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  };
  const setAppStatus = async (a, status) => { try { await appCall('PATCH', { id: a.id, status }); setApps((cur) => cur.map((x) => (x.id === a.id ? { ...x, status } : x))); } catch { setError('Couldn’t update the application. Try again.'); } };
  const deleteApp = async (a) => {
    if (!window.confirm(`Delete the application from ${a.brand}? It disappears from this list.`)) return;
    try { await appCall('DELETE', { id: a.id }); setApps((cur) => cur.filter((x) => x.id !== a.id)); } catch { setError('Couldn’t delete the application. Try again.'); }
  };
  const names = useMemo(() => [...new Set(brands.map((b) => b.name))].sort((a, b) => a.localeCompare(b)), [brands]);

  const invite = async (e) => {
    e.preventDefault();
    setBusy(true); setError(''); setDone(null);
    try {
      const res = await fetcher('/api/partner-members', { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify(form) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) { setError(ERR[j.error] || 'Couldn’t give access. Try again.'); return; }
      setDone({ email: form.email.trim().toLowerCase(), brand: form.brand, emailed: Boolean(j.emailed) });
      const fromApp = (apps || []).find((a) => a.email === form.email.trim().toLowerCase() && a.status === 'new');
      if (fromApp) setAppStatus(fromApp, 'invited');
      setForm((f) => ({ ...f, email: '' }));
      load();
    } catch { setError('Couldn’t give access. Try again.'); } finally { setBusy(false); }
  };
  const remove = async (r) => {
    if (!window.confirm(`Remove ${r.email}’s access to ${r.brand}? They lose access right away.`)) return;
    try {
      const res = await fetcher('/api/partner-members', { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ id: r.id }) });
      if (!res.ok) throw new Error(String(res.status));
      setRows((cur) => cur.filter((x) => x.id !== r.id));
    } catch { setError('Couldn’t remove access. Try again.'); }
  };
  const resend = async (r) => {
    try {
      const res = await fetcher('/api/partner-members', { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ id: r.id, action: 'resend' }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) { setError(ERR[j.error] || 'Couldn’t resend. Try again.'); return; }
      setCopied(`sent-${r.id}`); setTimeout(() => setCopied(''), 2500); load();
    } catch { setError('Couldn’t resend. Try again.'); }
  };
  const copy = async (key, text) => {
    try { await navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(''), 2000); } catch { setError('Couldn’t copy. Select the text and copy it instead.'); }
  };
  const shown = (rows || []).filter((r) => !q || `${r.email} ${r.brand}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="ps-bento">
      {apps && apps.length ? (
        <Panel className="b-12" id="acc-apps" analyze={false} title={`Applications (${apps.filter((a) => a.status === 'new').length} new)`} info="Brands that applied at aynahealth.co/brand-studio/apply. Invite as owner fills in the form below.">
          <ul className="ps-apps">
            {apps.map((a) => (
              <li key={a.id} className={a.status !== 'new' ? 'is-done' : ''}>
                <div className="ps-apps-t">
                  <span><b>{a.brand}</b>{a.website ? <> · <a href={a.website} target="_blank" rel="noreferrer">{a.website.replace(/^https?:\/\//, '')}</a></> : null}</span>
                  <small>{a.contact_name}{a.title ? `, ${a.title}` : ''} · {a.email} · {day(a.created_at)}</small>
                  <small>{(a.categories || []).join(', ')}{a.product_count ? ` · ${a.product_count} products` : ''}{a.sells_at ? ` · Sells at ${a.sells_at}` : ''}</small>
                  {a.message ? <span className="ps-apps-msg">{a.message}</span> : null}
                </div>
                <div className="ps-acc-actions">
                  {a.status === 'new' ? <>
                    <button type="button" className="ps-btn ps-btn--sm ps-btn--ink" onClick={() => inviteFromApp(a)}>Invite as owner</button>
                    <button type="button" className="ps-link" onClick={() => setAppStatus(a, 'declined')}>Decline</button>
                  </> : <span className="ps-small ps-muted">{a.status === 'invited' ? 'Invited' : 'Declined'}</span>}
                  <button type="button" className="ps-link" onClick={() => deleteApp(a)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}
      <Panel className="b-12" id="acc-invite" analyze={false} title="Invite a brand" info="Gives one email access to one brand and emails them an invite (when invite emails are on). They sign in with that email and see that brand only. Owners can invite up to 3 people from Account & billing.">
        <form className="ps-acc-form" onSubmit={invite}>
          <label className="ps-field-label">Their email
            <input className="ps-input" type="email" required autoComplete="off" placeholder="name@brand.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="ps-field-label">Brand
            <select className="ps-select" required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}>
              <option value="">Pick a brand</option>
              {names.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <label className="ps-field-label">Role
            <select className="ps-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="member">Member</option>
              <option value="owner">Owner</option>
            </select>
          </label>
          <button type="submit" className="ps-btn ps-btn--ink" disabled={busy || !form.email || !form.brand}>{busy ? 'Giving access…' : 'Give access'}</button>
        </form>
        {error ? <p className="ps-small ps-acc-err" role="alert">{error}</p> : null}
        {done ? (
          <div className="ps-acc-done" role="status">
            {done.emailed ? <p>Invite emailed to <b>{done.email}</b> for <b>{done.brand}</b>.</p> : (
              <>
                <p><b>{done.email}</b> can now open <b>{done.brand}</b>. Send them this message:</p>
                <pre className="ps-acc-msg">{inviteText(done.brand, done.email, link)}</pre>
                <button type="button" className="ps-btn ps-btn--sm" onClick={() => copy('done', inviteText(done.brand, done.email, link))}>{copied === 'done' ? 'Copied' : 'Copy message'}</button>
              </>
            )}
          </div>
        ) : null}
      </Panel>
      <Panel className="b-12" id="acc-list" analyze={false} title="Who has access" info="Everyone outside the ayna team who can open a brand. Removing access takes effect right away." right={<input className="ps-input ps-acc-search" type="search" placeholder="Search email or brand" aria-label="Search email or brand" value={q} onChange={(e) => setQ(e.target.value)} />}>
        {rows && !rows.length ? <Empty title="No brands invited yet">Invite someone above. They show up here once they have access.</Empty> : null}
        {shown.length ? (
          <div className="ps-tablewrap">
            <table className="ps-table">
              <thead><tr><th scope="col">Email</th><th scope="col">Brand</th><th scope="col">Role</th><th scope="col">Added</th><th scope="col">Status</th><th scope="col"><span className="ps-sr">Actions</span></th></tr></thead>
              <tbody>
                {shown.map((r) => (
                  <tr key={r.id}>
                    <td>{r.email}</td>
                    <td>{r.brand}</td>
                    <td>{r.role === 'owner' ? 'Owner' : 'Member'}</td>
                    <td>{day(r.created_at)}{r.invited_by ? <small className="ps-muted"> · by {r.invited_by.split('@')[0]}</small> : null}</td>
                    <td>{r.joined_at ? `Joined ${day(r.joined_at)}` : `Invite pending${r.last_invited_at ? ` · emailed ${day(r.last_invited_at)}` : ''}`}</td>
                    <td className="ps-acc-actions">
                      {!r.joined_at && emailOn ? <button type="button" className="ps-link" onClick={() => resend(r)}>{copied === `sent-${r.id}` ? 'Sent' : 'Resend invite'}</button> : null}
                      <button type="button" className="ps-link" onClick={() => copy(r.id, inviteText(r.brand, r.email, link))}>{copied === r.id ? 'Copied' : 'Copy invite'}</button>
                      <button type="button" className="ps-link" onClick={() => remove(r)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {rows && rows.length && !shown.length ? <p className="ps-small ps-muted">No one matches “{q}”.</p> : null}
      </Panel>
    </div>
  );
}
