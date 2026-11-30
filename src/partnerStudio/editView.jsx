/* Edit product information: brands send changes to their product facts and category
   tags. The ayna team checks each change before it goes live (see engine/productEdit.js). */
import React, { useEffect, useState } from 'react';
import { Empty } from './ui.jsx';
import { Panel } from './charts.jsx';
import { EDIT_FIELDS, SAFETY_FIELDS, categoryOptions, editMessage } from './engine/productEdit.js';
import { accessTokenFromBrowser } from './auth.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);

export function EditInfo({ data, b, focus, fetcher = (...a) => fetch(...a) }) {
  const brand = b.brand || b.name;
  const mine = (data.catalog || []).filter((p) => p.brand === brand && !p.aggregate).sort((x, y) => x.name.localeCompare(y.name));
  // Products ayna needs something for come first in the list and are picked by default.
  const heldFor = (sku) => { const o = new Set(); for (const c of b.categories || []) for (const sk of c.skus || []) if (sk.sku === sku) for (const k of Object.keys(sk.missing || {})) o.add(k); return [...o]; };
  mine.sort((x, y) => heldFor(y.id).length - heldFor(x.id).length);
  const [id, setId] = useState((focus?.sku && mine.some((x) => x.id === focus.sku) ? focus.sku : mine[0]?.id) || '');
  // Opened from an action: scroll to the exact field and put the cursor in it.
  useEffect(() => {
    if (!focus?.field) return;
    const el = document.getElementById(`ed-${focus.field}`);
    if (el) { el.scrollIntoView?.({ block: 'center' }); el.focus?.(); }
  }, [focus?.field, focus?.sku]);
  const [values, setValues] = useState({});
  const [cats, setCats] = useState(null);
  const [state, setState] = useState('');
  if (!mine.length) return <Empty title="No products to edit yet">Once your products are in the ayna catalog, you can update their information here.</Empty>;
  const p = mine.find((x) => x.id === id) || mine[0];
  const facts = p.facts || {};
  const current = [p.category].filter(Boolean);
  const chosen = cats ?? current;
  const options = categoryOptions(data.catalog);
  const msg = editMessage(p, values, { categories: chosen, current });
  // Safety facts the matching engine held this product for, from the simulation (scenario counts).
  const held = {};
  for (const c of b.categories || []) for (const sk of c.skus || []) if (sk.sku === p.id) for (const [k, n] of Object.entries(sk.missing || {})) held[k] = (held[k] || 0) + n;
  const card = (b.competitors || []).find((x) => x.sku === p.id);
  const overdue = card && card.freshness && card.freshness !== 'current';
  const canSend = Boolean(data.features?.submissions);
  const pick = (next) => { setId(next); setValues({}); setCats(null); setState(''); };
  const set = (k, v) => { setValues((o) => ({ ...o, [k]: v })); setState(''); };
  const send = async () => {
    if (!msg) return;
    setState('sending');
    try {
      const token = accessTokenFromBrowser();
      const res = await fetcher('/api/partner-submissions', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ brand, ...msg }) });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
    } catch { setState('error'); }
  };
  const mail = msg ? `mailto:team@aynahealth.co?subject=${encodeURIComponent(msg.actionTitle)}&body=${encodeURIComponent(msg.body)}` : null;
  return (
    <div className="ps-bento">
      <Panel className="b-4" id="ed-pick" analyze={false} title="Your products" info="Choose a product to update. Missing fields are the ones shoppers and similar listings most often have.">
        <ul className="ps-ed-list">
          {mine.map((x) => {
            const f = x.facts || {};
            const filled = EDIT_FIELDS.filter((e) => e.has(f)).length;
            return (
              <li key={x.id}>
                <button type="button" className={`ps-ed-item${x.id === p.id ? ' is-on' : ''}`} aria-pressed={x.id === p.id} onClick={() => pick(x.id)}>
                  <span>{short(x.name, brand)}</span>
                  <small>{heldFor(x.id).length ? `Missing: ${heldFor(x.id).map((k) => SAFETY_FIELDS.find((f) => f.key === k)?.label || k).join(', ').toLowerCase()}` : `${filled} of ${EDIT_FIELDS.length} fields on file`}</small>
                </button>
              </li>
            );
          })}
        </ul>
      </Panel>
      <Panel className="b-8" id="ed-form" analyze={false} title={`Edit product information: ${short(p.name, brand)}`} info="Fill in only what you want to change. The ayna team checks each change against your product page or label, usually within two business days, before it appears on ayna.">
        <form className="ps-ed-form" onSubmit={(e) => { e.preventDefault(); send(); }}>
          {overdue || Object.keys(held).length ? (
            <div className="ps-ed-todo" role="note">
              <b>What ayna needs for this product</b>
              <ul>
                {Object.entries(held).map(([k, n]) => <li key={k}>{SAFETY_FIELDS.find((f) => f.key === k)?.label || k}: missing. Held back in {n} simulated scenarios.</li>)}
                {overdue ? <li>Facts due for re-check. Nothing changed? Tick the box below.</li> : null}
              </ul>
            </div>
          ) : null}
          <label className="ps-ed-confirm"><input type="checkbox" checked={Boolean(values.confirm)} onChange={(e) => set('confirm', e.target.checked)} /> Nothing has changed</label>
          <fieldset className="ps-ed-safety">
            <legend className="ps-ed-lab">Safety facts for matching <span className="ps-small ps-muted">Needed to match shoppers with allergies, pregnancy, breastfeeding or medicines.</span></legend>
            {SAFETY_FIELDS.map((f) => (
              <label key={f.key} className="ps-ed-field">
                <span className="ps-ed-lab">{f.label} {held[f.key] ? <span className="ps-ed-status is-off">Needed for matching</span> : null}</span>
                <textarea id={`ed-${f.key}`} className={focus?.field === f.key && held[f.key] ? 'is-focus' : ''} rows={2} value={values[f.key] || ''} placeholder={f.hint} onChange={(e) => set(f.key, e.target.value)} />
              </label>
            ))}
          </fieldset>
          {EDIT_FIELDS.map((f) => {
            const on = f.has(facts);
            const cur = f.current ? f.current(facts) : null;
            return (
              <label key={f.key} className="ps-ed-field">
                <span className="ps-ed-lab">{f.label} <span className={`ps-ed-status ${on ? 'is-on' : 'is-off'}`}>{on ? (cur ? `On file: ${cur}` : 'On file') : 'Missing'}</span></span>
                {f.rows > 1
                  ? <textarea rows={f.rows} value={values[f.key] || ''} placeholder={on ? 'Only if it changed' : f.hint} onChange={(e) => set(f.key, e.target.value)} />
                  : <input type="text" value={values[f.key] || ''} placeholder={on ? 'Only if it changed' : f.hint} onChange={(e) => set(f.key, e.target.value)} />}
              </label>
            );
          })}
          <fieldset className="ps-ed-cats">
            <legend className="ps-ed-lab">Categories <span className="ps-small ps-muted">Tick every category shoppers should find this product in.</span></legend>
            <div className="ps-ed-chips">
              {options.map((o) => (
                <label key={o.id} className={`ps-ed-chip${chosen.includes(o.id) ? ' is-on' : ''}`}>
                  <input type="checkbox" checked={chosen.includes(o.id)} onChange={(e) => { setCats(e.target.checked ? [...chosen, o.id] : chosen.filter((c) => c !== o.id)); setState(''); }} />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="ps-ed-field">
            <span className="ps-ed-lab">Note for the ayna team</span>
            <textarea rows={2} value={values.note || ''} placeholder="Optional. For example, where we can confirm the change." onChange={(e) => set('note', e.target.value)} />
          </label>
          <div className="ps-ab-row">
            {canSend
              ? <button type="submit" className="ps-btn ps-btn--ink" disabled={!msg || state === 'sending'}>{state === 'sending' ? 'Sending...' : 'Send changes for review'}</button>
              : (mail ? <a className="ps-btn ps-btn--ink" href={mail}>Email changes to ayna</a> : <button type="button" className="ps-btn ps-btn--ink" disabled>Send changes for review</button>)}
            <span className="ps-small ps-muted" role="status">
              {state === 'sent' ? 'Sent. The ayna team will check it and update your listing.' : state === 'error' ? 'We couldn’t send this. Please try again, or email team@aynahealth.co.' : msg ? 'Changes stay as they are on ayna until the team has checked them.' : 'No changes yet.'}
            </span>
          </div>
        </form>
      </Panel>
    </div>
  );
}
