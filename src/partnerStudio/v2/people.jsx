/* People on a brand's account (up to 3): everyone on the brand sees who has access; owners
   (and the ayna team) invite, resend invites and remove people. The server checks every step
   again (api/partner-members.js). */
import React, { useCallback, useEffect, useState } from 'react';
import { Card, Tag } from './ui.jsx';
import { accessTokenFromBrowser } from '../auth.js';
import { niceDate } from '../engine/intel.js';
import { inviteText } from '../engine/invite.js';

const ERR = {
  bad_email: 'That email doesn’t look right.',
  team_email: 'ayna team emails already have access.',
  already_has_access: 'That person already has access.',
  seat_limit: 'All 3 spots are used. Remove someone to invite a new person.',
  owner_only: 'Only an owner can change who has access.',
  self: 'You can’t remove yourself. Ask another owner or the ayna team.',
  rate_limited: 'That invite was sent 3 times today. Try again tomorrow.',
  sending_off: 'Invite emails are not switched on yet. Copy the invite and send it yourself.',
};
const auth = () => { const t = accessTokenFromBrowser(); return t ? { Authorization: `Bearer ${t}` } : {}; };

export function PeopleCard({ brand, fetcher }) {
  const [state, setState] = useState(null); // { members, canManage, limit, emailOn, me }
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState(null); // { tone, text, copy }
  const link = typeof window !== 'undefined' ? `${window.location.origin}/partner-studio.html?brand=${encodeURIComponent(brand)}` : '/partner-studio.html';
  const load = useCallback(() => fetcher(`/api/partner-members?brand=${encodeURIComponent(brand)}`, { headers: auth() })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j) => setState(j))
    .catch(() => setState({ failed: true })), [brand, fetcher]);
  useEffect(() => { load(); }, [load]);

  const call = async (method, payload) => {
    const r = await fetcher('/api/partner-members', { method, headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify(payload) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(ERR[j.error] || 'That didn’t work. Try again.');
    return j;
  };
  const invite = async (e) => {
    e.preventDefault();
    const to = email.trim().toLowerCase();
    setBusy('invite'); setMsg(null);
    try {
      const j = await call('POST', { email: to, brand, role: 'member' });
      setEmail('');
      setMsg(j.emailed ? { tone: 'ok', text: `Invite emailed to ${to}.` } : { tone: 'ok', text: `${to} can now sign in. Send them this invite:`, copy: inviteText(brand, to, link) });
      load();
    } catch (x) { setMsg({ tone: 'err', text: x.message }); }
    setBusy('');
  };
  const resend = async (m) => {
    setBusy(m.id); setMsg(null);
    try { await call('PATCH', { id: m.id, action: 'resend' }); setMsg({ tone: 'ok', text: `Invite sent again to ${m.email}.` }); load(); } catch (x) { setMsg({ tone: 'err', text: x.message, copy: inviteText(brand, m.email, link) }); }
    setBusy('');
  };
  const remove = async (m) => {
    if (!window.confirm(`Remove ${m.email}? They lose access right away.`)) return;
    setBusy(m.id); setMsg(null);
    try { await call('PATCH', { id: m.id, action: 'remove' }); load(); } catch (x) { setMsg({ tone: 'err', text: x.message }); }
    setBusy('');
  };
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); setMsg((m) => ({ ...m, copied: true })); } catch { /* the text stays on screen to copy by hand */ } };

  const members = state?.members || [];
  const limit = state?.limit || 3;
  const left = Math.max(0, limit - members.length);
  return (
    <Card title="People on this account" right={<Tag tone="neutral">{state && !state.failed ? `${members.length} of ${limit} spots used` : `Up to ${limit}`}</Tag>}>
      {state?.failed ? <p className="bs-muted">Couldn’t load your team just now. Refresh in a minute.</p> : null}
      {!state ? <p className="bs-muted">Loading…</p> : null}
      {members.length ? (
        <ul className="bs-people">
          {members.map((m) => {
            const isMe = state.me && m.email === state.me;
            return (
              <li key={m.id}>
                <span className="bs-people-av" aria-hidden="true">{m.email.slice(0, 1).toUpperCase()}</span>
                <span className="bs-people-t"><b>{m.email}{isMe ? ' (you)' : ''}</b><small>{m.role === 'owner' ? 'Owner' : 'Member'} · {m.joined_at ? `Joined ${niceDate(m.joined_at)}` : `Invited ${niceDate(m.created_at)}${m.last_invited_at ? `, last emailed ${niceDate(m.last_invited_at)}` : ''}`}</small></span>
                {m.joined_at ? <Tag tone="sky">Joined</Tag> : <Tag tone="butter">Invite pending</Tag>}
                {state.canManage ? (
                  <span className="bs-people-act">
                    {!m.joined_at ? (state.emailOn ? <button type="button" className="bs-link" disabled={busy === m.id} onClick={() => resend(m)}>Resend invite</button> : <button type="button" className="bs-link" onClick={() => { setMsg({ tone: 'ok', text: `Send ${m.email} this invite:`, copy: inviteText(brand, m.email, link) }); }}>Copy invite</button>) : null}
                    {!isMe ? <button type="button" className="bs-link" disabled={busy === m.id} onClick={() => remove(m)}>Remove</button> : null}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
      {state && !state.failed && state.canManage ? (left ? (
        <form className="bs-people-form" onSubmit={invite}>
          <label className="bs-sr" htmlFor="bs-invite-email">Teammate’s work email</label>
          <input id="bs-invite-email" className="bs-input" type="email" required autoComplete="off" placeholder="teammate@yourbrand.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" className="bs-btn is-ink" disabled={busy === 'invite' || !email.trim()}>{busy === 'invite' ? 'Inviting…' : 'Invite'}</button>
        </form>
      ) : <p className="bs-small">All {limit} spots are used. Remove someone to invite a new person.</p>) : null}
      {state && !state.failed && !state.canManage ? <p className="bs-small">Only an owner can invite or remove people.</p> : null}
      {msg ? (
        <div className={`bs-people-msg${msg.tone === 'err' ? ' is-err' : ''}`} role={msg.tone === 'err' ? 'alert' : 'status'}>
          <p>{msg.text}</p>
          {msg.copy ? <><pre>{msg.copy}</pre><button type="button" className="bs-btn" onClick={() => copy(msg.copy)}>{msg.copied ? 'Copied' : 'Copy invite'}</button></> : null}
        </div>
      ) : null}
    </Card>
  );
}
