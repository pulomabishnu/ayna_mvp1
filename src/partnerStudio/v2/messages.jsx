/* Messages: one shared thread per brand between the ayna team and the brand's people.
   Everyone on either side can read and reply. Checks for new messages every 30 seconds
   while the page is open. New messages email the other side when alerts are switched on. */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PageHead, Card, Tag, Note, EmptyState, Skeleton, Segmented } from './ui.jsx';
import { accessTokenFromBrowser, writeLocal } from '../auth.js';
import { seenKey } from './store.js';

const MAX = 2000;
const TOPIC = { question: ['Question', 'sky'], feedback: ['Feedback', 'pink'], product_update: ['Product update', 'butter'], other: ['Other', 'neutral'] };
const when = (iso) => {
  const d = new Date(iso);
  const today = new Date().toDateString() === d.toDateString();
  return today ? d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};

export function MessagesPage({ brand, name, fetcher, team, onSend, intel, alerts, onNeedName }) {
  const [list, setList] = useState(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [topic, setTopic] = useState('question');
  const [show, setShow] = useState('all');
  const [editing, setEditing] = useState(null); // { id, body, topic }
  const [confirmDel, setConfirmDel] = useState('');
  const end = useRef(null);
  const box = useRef(null);
  const start = (t, prefill) => { setTopic(t); if (prefill != null) setText(prefill); setTimeout(() => box.current?.focus(), 0); };
  const fixes = (intel?.opportunities || []).slice(0, 3);
  const auth = () => { const t = accessTokenFromBrowser(); return t ? { Authorization: `Bearer ${t}` } : {}; };
  const load = useCallback(() => fetcher(`/api/partner-messages?brand=${encodeURIComponent(brand)}`, { headers: auth() })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j) => { setList(j.messages || []); setErr(''); if (j.messages?.length) writeLocal(seenKey(brand), j.messages[j.messages.length - 1].at); })
    .catch((s) => { setList((l) => l || []); setErr(s === 404 ? 'off' : 'load'); }), [brand, fetcher]);
  useEffect(() => { load(); const t = setInterval(load, 30000); return () => clearInterval(t); }, [load]);
  useEffect(() => { end.current?.scrollIntoView?.({ block: 'nearest' }); }, [list?.length]);

  const send = async (e) => {
    e?.preventDefault();
    const body = text.trim();
    if (!body || busy) return;
    setBusy(true); setErr('');
    try {
      const r = await fetcher('/api/partner-messages', { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ brand, body, topic }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 409 && j.error === 'name_required') { onNeedName?.(); throw new Error('Add your name first, then send your message.'); }
      if (!r.ok) throw new Error(r.status === 429 ? 'Too many messages in an hour. Try again shortly.' : 'Your message was not sent. Try again.');
      setList((l) => [...(l || []), j.message]); setText(''); onSend?.();
    } catch (x) { setErr(x.message); }
    setBusy(false);
  };

  const change = async (method, payload) => {
    setBusy(true); setErr('');
    try {
      const r = await fetcher('/api/partner-messages', { method, headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ brand, ...payload }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(r.status === 403 ? 'You can only change your own messages.' : method === 'DELETE' ? 'The message was not deleted. Try again.' : 'Your edit was not saved. Try again.');
      if (method === 'DELETE') setList((l) => (l || []).filter((m) => m.id !== payload.id));
      else setList((l) => (l || []).map((m) => (m.id === payload.id ? j.message : m)));
      setEditing(null); setConfirmDel('');
    } catch (x) { setErr(x.message); }
    setBusy(false);
  };

  if (err === 'off') {
    return <div className="bs-page"><PageHead title="Messages" sub={`A shared thread between ${name} and the ayna team.`} /><EmptyState title="Messages are not switched on yet">Until then, email your ayna contact.</EmptyState></div>;
  }
  return (
    <div className="bs-page">
      <PageHead title="Messages" sub={team ? `Your thread with ${name}.` : 'Your thread with the ayna team.'} />
      <div className="bs-split">
      <Card className="bs-thread">
        {list?.length ? (
          <div className="bs-thread-h">
            <Segmented label="Show" value={show} onChange={setShow} options={[{ id: 'all', label: 'All', count: list.length }, ...Object.entries(TOPIC).map(([id, [label]]) => ({ id, label, count: list.filter((m) => m.topic === id).length }))]} />
          </div>
        ) : null}
        {list == null ? <Skeleton rows={3} /> : list.length ? (
          <ol className="bs-msgs" aria-live="polite">
            {list.filter((m) => show === 'all' || m.topic === show).map((m) => (
              <li key={m.id} className={`bs-msg is-${m.side}${(team ? m.side === 'ayna' : m.side === 'brand') ? ' is-mine' : ''}`}>
                <div className="bs-msg-h"><b title={m.email || undefined}>{m.author}</b>{m.side === 'ayna' ? <Tag tone="dark">ayna</Tag> : <Tag tone="neutral">{name}</Tag>}<Tag tone={(TOPIC[m.topic] || TOPIC.question)[1]}>{(TOPIC[m.topic] || TOPIC.question)[0]}</Tag><time dateTime={m.at}>{when(m.at)}</time></div>
                {editing?.id === m.id ? (
                  <form className="bs-msg-edit" onSubmit={(e) => { e.preventDefault(); if (editing.body.trim()) change('PATCH', { id: m.id, body: editing.body, topic: editing.topic }); }}>
                    <Segmented label="Message type" value={editing.topic} onChange={(t) => setEditing((x) => ({ ...x, topic: t }))} options={Object.entries(TOPIC).map(([id, [label]]) => ({ id, label }))} />
                    <label className="ps-sr" htmlFor={`bs-edit-${m.id}`}>Edit message</label>
                    <textarea id={`bs-edit-${m.id}`} rows={3} maxLength={MAX} value={editing.body} autoFocus onChange={(e) => setEditing((x) => ({ ...x, body: e.target.value }))} onKeyDown={(e) => { if (e.key === 'Escape') setEditing(null); }} />
                    <div className="bs-actions"><button type="submit" className="bs-btn is-ink" disabled={busy || !editing.body.trim()}>Save</button><button type="button" className="bs-btn" onClick={() => setEditing(null)}>Cancel</button></div>
                  </form>
                ) : <p>{m.body}{m.edited ? <small className="bs-edited"> (edited)</small> : null}</p>}
                {editing?.id !== m.id && (m.mine || team) ? (
                  confirmDel === m.id ? (
                    <div className="bs-msg-tools" role="group" aria-label="Confirm delete"><span className="bs-small">Delete this message for everyone?</span><button type="button" className="bs-link is-danger" disabled={busy} onClick={() => change('DELETE', { id: m.id })}>Delete</button><button type="button" className="bs-link" onClick={() => setConfirmDel('')}>Keep it</button></div>
                  ) : (
                    <div className="bs-msg-tools">{m.mine ? <button type="button" className="bs-link" onClick={() => { setConfirmDel(''); setEditing({ id: m.id, body: m.body, topic: m.topic }); }}>Edit</button> : null}<button type="button" className="bs-link" onClick={() => { setEditing(null); setConfirmDel(m.id); }}>Delete</button></div>
                  )
                ) : null}
              </li>
            ))}
            <li ref={end} aria-hidden="true" className="bs-msg-end" />
          </ol>
        ) : <EmptyState title="No messages yet">{team ? `Start the conversation with ${name}.` : 'Ask the ayna team anything. They reply here.'}</EmptyState>}
        <form className="bs-compose" onSubmit={send}>
          <div className="bs-compose-t"><span className="bs-small">This is a</span><Segmented label="Message type" value={topic} onChange={setTopic} options={Object.entries(TOPIC).map(([id, [label]]) => ({ id, label }))} /></div>
          <label htmlFor="bs-msg" className="bs-sr">Message</label>
          <textarea ref={box} id="bs-msg" rows={3} maxLength={MAX} value={text} placeholder={topic === 'product_update' ? (team ? `Tell ${name} what changed on ayna` : 'New product, reformulation, price or stock change') : topic === 'feedback' ? 'What is working, what is not, what you would like to see' : topic === 'other' ? (team ? `Anything else for ${name}` : 'Anything else you want to tell the ayna team') : (team ? `Ask ${name} a question` : 'Ask the ayna team anything')} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(e); }} />
          <div className="bs-compose-f">
            <span className="bs-small">{text.length > MAX - 200 ? `${MAX - text.length} characters left · ` : ''}Ctrl or Cmd + Enter to send</span>
            <button type="submit" className="bs-btn is-ink" disabled={busy || !text.trim()}>{busy ? 'Sending…' : 'Send'}</button>
          </div>
          {err && err !== 'load' ? <p role="alert" className="bs-small">{err}</p> : null}
          {err === 'load' ? <p role="status" className="bs-small">New messages could not be loaded just now. Retrying every 30 seconds.</p> : null}
        </form>
      </Card>
      <aside className="bs-side" aria-label="Message shortcuts">
        {fixes.length ? (
          <Card title="Open fixes to discuss">
            <ul className="bs-list is-plain">{fixes.map((o) => <li key={o.id}><b className="bs-cell-t">{o.title}</b><button type="button" className="bs-link" onClick={() => start('question', `About "${o.title}": `)}>Mention in a message</button></li>)}</ul>
          </Card>
        ) : null}
        <Card title="Start with">
          <ul className="bs-list is-plain">
            {(team ? [['question', `Ask ${name} about a fix`], ['product_update', 'Tell them what changed on ayna'], ['feedback', 'Ask for feedback on Brand Studio']] : [['question', 'Ask about a fix'], ['product_update', 'Tell us a product changed'], ['feedback', 'Tell us what to improve']]).map(([t, l]) => <li key={t}><button type="button" className="bs-link" onClick={() => start(t)}>{l}</button><span className="bs-small bs-block">{TOPIC[t][0]}</span></li>)}
          </ul>
        </Card>
      </aside>
      </div>
      <Note>Only the ayna team and {name} can see this thread. Do not share shopper or patient details. {alerts ? 'New messages are also sent by email.' : ''}</Note>
    </div>
  );
}
