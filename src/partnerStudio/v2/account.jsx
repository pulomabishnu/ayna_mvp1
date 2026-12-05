/* Account & billing: free during early access while billing is off (BRAND_STUDIO_BILLING_ENFORCED), then $39/month, no free trial. Stripe-hosted checkout and portal
   (test mode until approved). Payment history from Stripe. Commission shown as not active.
   Figma: Brand Studio v2 / Account & billing. */
import React, { useEffect, useState } from 'react';
import { PageHead, Card, Tag, Note } from './ui.jsx';
import { accessTokenFromBrowser } from '../auth.js';
import { niceDate } from '../engine/intel.js';
import { PeopleCard } from './people.jsx';

const INCLUDED = [
  'Matching intelligence for every product: who it can be recommended to and what holds it back',
  'Evidence and claim research for your product pages, compared with your category',
  'Competitor positioning: price, label facts, claim documentation and where they sell',
  'Product edits reviewed by the ayna team',
  'Weekly summary of what changed, plus FDA recall checks',
  'Shopper activity, recommendation share once there is enough data, and shareable reports',
  'Up to 3 people on your account, and 50 Ask ayna questions a month',
];
const STATUS = { active: ['Active', 'sky'], past_due: ['Payment due', 'pink'], canceled: ['Canceled', 'neutral'], incomplete: ['Incomplete', 'pink'], none: ['Not started', 'pink'], unknown: ['Not started', 'pink'] };

/** Which emails you get. Saved per person; everything is on until you turn it off. */
function EmailAlerts({ fetcher, team }) {
  const [prefs, setPrefs] = useState(null);
  const [state, setState] = useState('');
  const auth = () => { const t = accessTokenFromBrowser(); return t ? { Authorization: `Bearer ${t}` } : {}; };
  useEffect(() => {
    let live = true;
    fetcher('/api/partner-profile', { headers: auth() }).then((r) => (r.ok ? r.json() : null)).then((j) => { if (live) setPrefs(j?.emails || { error: true }); }).catch(() => { if (live) setPrefs({ error: true }); });
    return () => { live = false; };
  }, [fetcher]);
  const flip = async (k) => {
    const next = { ...prefs, [k]: !prefs[k] };
    setPrefs(next); setState('saving');
    try {
      const r = await fetcher('/api/partner-profile', { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ emails: { [k]: next[k] } }) });
      if (!r.ok) throw new Error(String(r.status));
      setState('saved');
    } catch { setPrefs(prefs); setState('error'); }
  };
  const rows = team
    ? [['messages', 'Brand messages and submissions', 'When a brand writes to ayna or sends something for review.']]
    : [['messages', 'Replies from the ayna team', 'At most one email every 10 minutes.'], ['weekly', 'Weekly summary', 'What changed for your products this week.']];
  return (
    <Card title="Email alerts" right={state === 'saved' ? <span className="bs-small bs-muted" role="status">Saved</span> : state === 'error' ? <span className="bs-small" role="alert">Not saved. Try again.</span> : null}>
      {!prefs ? <p className="bs-muted">Loading…</p> : prefs.error ? <p className="bs-muted">Couldn’t load your email settings just now. Refresh in a minute.</p> : (
        <ul className="bs-toggles">
          {rows.map(([k, t, d]) => (
            <li key={k}>
              <label><input type="checkbox" checked={prefs[k] !== false} onChange={() => flip(k)} /><span><b>{t}</b><small>{d}</small></span></label>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function AccountPage({ brand, fetcher, team, onBilling, free = false }) {
  const [s, setS] = useState(null);
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const auth = () => { const t = accessTokenFromBrowser(); return t ? { Authorization: `Bearer ${t}` } : {}; };
  useEffect(() => {
    let live = true;
    fetcher(`/api/partner-billing?brand=${encodeURIComponent(brand)}`, { headers: auth() })
      .then((r) => (r.ok ? r.json() : null)).then((j) => { if (live) setS(j || { error: true }); }).catch(() => { if (live) setS({ error: true }); });
    return () => { live = false; };
  }, [brand, fetcher]);
  const go = async (action) => {
    setBusy(action); setErr(''); onBilling?.(action);
    try {
      const r = await fetcher('/api/partner-billing', { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ brand, action }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.url) { window.location.assign(j.url); return; }
      setErr(j.error === 'billing_not_configured' ? 'Payments are not switched on yet. Your ayna contact will let you know when you can subscribe.' : 'Could not open Stripe. Try again in a minute.');
    } catch { setErr('Could not open Stripe. Try again in a minute.'); }
    setBusy('');
  };
  const [label, tone] = STATUS[s?.status] || STATUS.none;
  const active = Boolean(s?.active);
  const configured = Boolean(s?.billing?.configured);
  const back = new URLSearchParams(window.location.search).get('billing') === 'done';

  return (
    <div className="bs-page">
      <PageHead title="Account & billing" sub="Your plan, payments and team." />
      {back ? <p className="bs-banner is-ok" role="status">Thanks. Stripe confirms your payment in a few seconds; refresh if the plan still says not started.</p> : null}
      <div className="bs-split">
        <Card className="bs-plan" tone="hero">
          <div className="bs-card-h"><h2>Brand Studio</h2>{free && !active ? <Tag tone="sky">Early access</Tag> : <Tag tone={tone}>{label}</Tag>}</div>
          {free && !active ? <p className="bs-price"><b>Free</b> during early access. Later $39 per month; we’ll tell you before anything changes.</p> : <p className="bs-price"><b>$39</b> per month, billed monthly. Cancel any time.</p>}
          <ul className="bs-checks">{INCLUDED.map((x) => <li key={x}>{x}</li>)}</ul>
          {free && !active ? null : <div className="bs-actions">
            {active ? <button type="button" className="bs-btn is-butter" disabled={Boolean(busy)} onClick={() => go('portal')}>{busy === 'portal' ? 'Opening Stripe…' : 'Manage subscription'}</button>
              : <button type="button" className="bs-btn is-butter" disabled={Boolean(busy) || !s || s.error} onClick={() => go('checkout')}>{busy === 'checkout' ? 'Opening Stripe…' : 'Start subscription'}</button>}
          </div>}
          {err ? <p role="alert" className="bs-onhero">{err}</p> : null}
          {s?.error && !free ? <p role="status" className="bs-onhero">Your plan details could not be loaded just now. Refresh in a minute; nothing has been charged.</p> : null}
          <p className="bs-onhero bs-small">{active ? (s.cancelAtPeriodEnd ? `Ends on ${niceDate(s.renewsOn)}.` : s.renewsOn ? `Renews on ${niceDate(s.renewsOn)}.` : '') : free ? 'No card needed.' : 'Secure payment by Stripe. No free trial: you are charged when you start, then each month.'}{team && s?.billing ? ` Team note: Stripe ${configured ? `${s.billing.mode} mode` : `not configured (${s.billing.reason})`}.` : ''}</p>
        </Card>
        <aside className="bs-side">
          <Card title="Payment method"><p className="bs-muted">{active ? 'Managed in Stripe. Use Manage subscription to update it.' : free ? 'None needed during early access.' : 'Added when you start your subscription.'}</p></Card>
          <Card title="Sales commission" right={<Tag tone="neutral">Not active</Tag>}><p className="bs-muted">ayna does not charge commission today. If tracked sales through ayna are set up later, any commission rate will be agreed with you in writing first.</p></Card>
        </aside>
      </div>
      {free && !active && !s?.payments?.length ? null : <Card title="Payment history">
        {s?.payments?.length ? (
          <table className="bs-table"><thead><tr><th scope="col">Date</th><th scope="col">Amount</th><th scope="col">Status</th><th scope="col">Invoice</th></tr></thead>
            <tbody>{s.payments.map((p) => <tr key={p.id}><td>{p.date}</td><td>${p.amount.toFixed(2)} {p.currency}</td><td>{p.status}</td><td>{p.pdf ? <a href={p.pdf} target="_blank" rel="noreferrer">PDF</a> : '–'}</td></tr>)}</tbody></table>
        ) : <p className="bs-muted">{s?.payments === null ? 'Payment history could not be loaded from Stripe just now.' : 'No payments yet. Receipts and invoices appear here, each with a PDF from Stripe.'}</p>}
      </Card>}
      <PeopleCard brand={brand} fetcher={fetcher} />
      <EmailAlerts fetcher={fetcher} team={team} />
      <Card title="How we track usage">
        <p className="bs-muted">{team ? 'Brands see this note too. ' : ''}We keep track of how your team uses Brand Studio, like which pages you open and when, grouped by company. It shows us what is useful so we can make it better. It never includes what you type, and we never sell it or share it with other brands.</p>
      </Card>
      <Note>Business information only, not legal, regulatory or medical advice.</Note>
    </div>
  );
}
