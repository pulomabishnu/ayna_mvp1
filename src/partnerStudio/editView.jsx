/* Update product information: brands send changes to their product facts and category
   tags. The ayna team checks each change before it goes live (see engine/productEdit.js). */
import React, { useEffect, useState } from 'react';
import { Empty } from './ui.jsx';
import { Panel, ViewSwitch } from './charts.jsx';
import { EDIT_FIELDS, SAFETY_FIELDS, categoryOptions, editMessage } from './engine/productEdit.js';
import { listingString } from './engine/listingText.js';
import { accessTokenFromBrowser } from './auth.js';
import { ConfirmAll } from './readinessView.jsx';
import { useSubmissions, REVIEW_LABEL } from './useSubmissions.js';
import { blobToBase64, MAX_SEND_BYTES } from './engine/submissions.js';
import { photoCount, PHOTO_GOAL } from './engine/photos.js';
import { eligibilityAudit } from './engine/eligibility.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);

/* Layout follows the review-list pattern (GOV.UK summary list, Shopify resource details):
   each fact is shown as read-only text with a Change link, and only the row being changed
   turns into a field. One send button at the end. */

/** One fact: label, what ayna shows today, and Change. Opens into a field when changing. */
function FactRow({ id, label, tag, now, value, open, onOpen, onClose, onChange, hint, rows = 3, note, flag }) {
  const [all, setAll] = useState(false);
  const edited = value != null && value.trim() !== (now || '').trim();
  const long = (now || '').length > 200 || (now || '').split('\n').length > 3;
  return (
    <div className={`ps-ed-row${open ? ' is-open' : ''}${edited ? ' is-edited' : ''}`}>
      <div className="ps-ed-key">
        {open ? <label htmlFor={`ed-${id}`}>{label}</label> : <span>{label}</span>}
        {tag}
      </div>
      <div className="ps-ed-val">
        {open ? (
          <>
            {rows > 1
              ? <textarea id={`ed-${id}`} rows={Math.max(rows, Math.min(10, (value || '').split('\n').length + 1))} value={value ?? ''} placeholder={hint} onChange={(e) => onChange(e.target.value)} />
              : <input id={`ed-${id}`} type="text" value={value ?? ''} placeholder={hint} onChange={(e) => onChange(e.target.value)} />}
            {note ? <p className="ps-ed-hint">{note}</p> : null}
            <div className="ps-ed-rowact">
              <button type="button" className="ps-btn ps-btn--sm" onClick={() => onClose(false)}>Done</button>
              <button type="button" className="ps-link" onClick={() => onClose(true)}>{edited ? 'Undo change' : 'Cancel'}</button>
            </div>
          </>
        ) : edited ? (
          <p className="ps-ed-text"><span className="ps-ed-new">New</span>{value || 'Remove this text'}</p>
        ) : now ? (
          <>
            <p className={`ps-ed-text${long && !all ? ' is-clamp' : ''}`}>{/^https?:\/\/\S+$/.test(now.trim()) ? <a href={now.trim()} target="_blank" rel="noopener noreferrer">{now.trim()}</a> : now}</p>
            {long ? <button type="button" className="ps-link ps-ed-more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show less' : 'Show all'}</button> : null}
          </>
        ) : <p className="ps-ed-text ps-ed-empty">Not on ayna yet</p>}
        {!open && flag ? <p className="ps-ed-hint">{flag}</p> : null}
      </div>
      <div className="ps-ed-act">
        {open ? null : <button type="button" className="ps-link" onClick={onOpen}>{now || edited ? 'Change' : 'Add'}<span className="ps-visually-hidden"> {label.toLowerCase()}</span></button>}
      </div>
    </div>
  );
}

/** ayna's research summary is written by the ayna team, so brands request changes instead of editing it. */
function ResearchRequest({ p, brand, text, by, fetcher, canSend }) {
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  const [what, setWhat] = useState('');
  const [links, setLinks] = useState('');
  const [state, setState] = useState('');
  const long = (text || '').length > 260;
  const body = what.trim() ? `Requested change to the research summary:\n${what.trim()}` : '';
  const send = async () => {
    if (!body) return;
    setState('sending');
    try {
      const token = accessTokenFromBrowser();
      const res = await fetcher('/api/partner-submissions', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ brand, actionId: `research-${p.id}`.slice(0, 120), actionTitle: `Research summary request: ${p.name}`, body, links: links.split(/\s+/).filter(Boolean) }) });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent'); setOpen(false); setWhat(''); setLinks('');
    } catch { setState('error'); }
  };
  const mail = body ? `mailto:team@aynahealth.co?subject=${encodeURIComponent(`Research summary request: ${p.name}`)}&body=${encodeURIComponent(`${body}\n\nSources:\n${links}`)}` : null;
  return (
    <div className={`ps-ed-row${open ? ' is-open' : ''}`}>
      <div className="ps-ed-key"><span>Research summary</span><span className="ps-small ps-muted">Written by ayna</span></div>
      <div className="ps-ed-val">
        {text ? (
          <>
            <p className={`ps-ed-text${long && !all ? ' is-clamp' : ''}`}>{text}</p>
            {long ? <button type="button" className="ps-link ps-ed-more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show less' : 'Show all'}</button> : null}
            {by && all ? <p className="ps-ed-hint">{by}</p> : null}
          </>
        ) : <p className="ps-ed-text ps-ed-empty">No research summary yet</p>}
        {open ? (
          <>
            <label className="ps-ed-lab" htmlFor="ed-research">What should change, and why</label>
            <textarea id="ed-research" rows={3} value={what} placeholder="For example, a newer study, a result that is described wrongly, or a claim that is out of date." onChange={(e) => { setWhat(e.target.value); setState(''); }} />
            <label className="ps-ed-lab" htmlFor="ed-research-links">Sources (optional)</label>
            <input id="ed-research-links" type="text" value={links} placeholder="Links to the studies or pages, separated by spaces" onChange={(e) => setLinks(e.target.value)} />
            <p className="ps-ed-hint">The ayna research team reads every request and checks the sources. The summary stays independent, so it changes only if the evidence supports it.</p>
            <div className="ps-ed-rowact">
              {canSend
                ? <button type="button" className="ps-btn ps-btn--ink ps-btn--sm" disabled={!body || state === 'sending'} onClick={send}>{state === 'sending' ? 'Sending...' : 'Send request'}</button>
                : (mail ? <a className="ps-btn ps-btn--ink ps-btn--sm" href={mail}>Email request</a> : <button type="button" className="ps-btn ps-btn--ink ps-btn--sm" disabled>Send request</button>)}
              <button type="button" className="ps-link" onClick={() => { setOpen(false); setState(''); }}>Cancel</button>
            </div>
          </>
        ) : null}
        {state === 'sent' ? <p className="ps-ed-hint" role="status">Request sent to the ayna research team.</p> : state === 'error' ? <p className="ps-ed-hint" role="status">We couldn’t send this. Please try again, or email team@aynahealth.co.</p> : null}
      </div>
      <div className="ps-ed-act">{open ? null : <button type="button" className="ps-link" onClick={() => { setOpen(true); setTimeout(() => document.getElementById('ed-research')?.focus(), 0); }}>Request a change</button>}</div>
    </div>
  );
}


/** Add photos for one product. They go to the ayna team for review, like every other change. */
function Photos({ p, brand, fetcher, canSend, subs, onSent }) {
  const have = photoCount(p);
  const [files, setFiles] = useState([]);
  const [state, setState] = useState('');
  const pending = (subs || []).filter((r) => r.actionId === `photos-${p.id}` && r.status !== 'done').length;
  const bytes = files.reduce((n, f) => n + f.size, 0);
  const tooBig = bytes > MAX_SEND_BYTES;
  const pick = (list) => { setState(''); setFiles([...files, ...[...list].filter((f) => /^image\//.test(f.type))].slice(0, 8)); };
  const send = async () => {
    if (!files.length || tooBig) return;
    setState('sending');
    try {
      const token = accessTokenFromBrowser();
      const payload = { brand, actionId: `photos-${p.id}`.slice(0, 120), actionTitle: `Photos: ${p.name}`, body: `${files.length} new ${files.length === 1 ? 'photo' : 'photos'} for ${p.name}.`, links: [], files: await Promise.all(files.map(async (f) => ({ name: f.name, type: f.type, data: await blobToBase64(f) }))) };
      const res = await fetcher('/api/partner-submissions', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      setFiles([]); setState('sent'); onSent?.();
    } catch { setState('error'); }
  };
  const short2 = have < PHOTO_GOAL;
  return (
    <section className="ps-ed-sec ps-ed-photos" aria-labelledby="ed-sec-photos">
      <header>
        <h3 id="ed-sec-photos">Photos <span className={`ps-ed-tag ${short2 ? 'is-due' : 'is-ok'}`}>{have} of {PHOTO_GOAL}+</span></h3>
        <p>{short2 ? `Add ${PHOTO_GOAL - have === 1 ? 'one more photo' : `${PHOTO_GOAL - have} photos`}. Shoppers look for the product, plus the label or it in use.` : 'Good. More angles, the label and the box all help shoppers decide.'}</p>
      </header>
      <div className="ps-ed-phgrid">
        {p.listing?.image ? <img src={p.listing.image} alt="" width="72" height="72" loading="lazy" /> : null}
        {(p.listing?.images || []).filter((u) => u !== p.listing?.image).slice(0, 5).map((u) => <img key={u} src={u} alt="" width="72" height="72" loading="lazy" />)}
        {files.map((f, i) => (
          <span key={`${f.name}-${i}`} className="ps-ed-phnew">
            <img src={URL.createObjectURL(f)} alt="" width="72" height="72" />
            <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))}>×</button>
          </span>
        ))}
        {canSend ? (
          <label className="ps-ed-phadd">
            <input type="file" accept="image/*" multiple onChange={(e) => { pick(e.target.files || []); e.target.value = ''; }} />
            <span aria-hidden="true">+</span><small>Add</small>
          </label>
        ) : null}
      </div>
      {files.length ? (
        <div className="ps-ed-phbar">
          <button type="button" className="ps-btn ps-btn--ink ps-btn--sm" disabled={state === 'sending' || tooBig} onClick={send}>{state === 'sending' ? 'Sending…' : `Send ${files.length} ${files.length === 1 ? 'photo' : 'photos'} for review`}</button>
          {tooBig ? <span className="ps-small">Too large together. Send 3 MB or less at a time.</span> : <span className="ps-small ps-muted">JPG or PNG, your own photos or ones you have rights to.</span>}
        </div>
      ) : null}
      {state === 'sent' ? <p className="ps-ed-hint" role="status">Sent. The ayna team adds them after a quick check.</p> : state === 'error' ? <p className="ps-ed-hint" role="status">Not sent. Try again.</p> : pending && !files.length ? <p className="ps-ed-hint">{pending} photo {pending === 1 ? 'upload' : 'uploads'} in review.</p> : null}
    </section>
  );
}

/** The product as a shopper sees it on ayna, with any unsent changes already applied. */
function ShopperPreview({ p, brand, text, changed }) {
  const v = (k) => (typeof changed[k] === 'string' && changed[k].trim() ? changed[k] : text(k));
  const list = (k) => v(k).split('\n').map((x) => x.replace(/^\d+\.\s*/, '').trim()).filter(Boolean);
  const img = p.listing?.image;
  const edited = Object.keys(changed).some((k) => !['note', 'confirm'].includes(k));
  return (
    <div className="ps-pv">
      {edited ? <p className="ps-pv-note">Includes your unsent changes. Nothing changes on ayna until the team has checked them.</p> : <p className="ps-pv-note">This is how the product page reads on ayna today.</p>}
      <article className="ps-pv-card" aria-label={`Preview of ${p.name}`}>
        <div className="ps-pv-img">{img ? <img src={img} alt="" /> : <span aria-hidden="true" />}</div>
        <div className="ps-pv-body">
          <span className="ps-pv-brand">{brand}</span>
          <h3>{short(p.name, brand)}</h3>
          {v('price') ? <p className="ps-pv-price">{v('price')}</p> : null}
          {v('summary') ? <p>{v('summary')}</p> : null}
          <span className="ps-pv-btn" aria-hidden="true">Shop now</span>
          {list('whoItsFor').length ? <section><h4>Who it’s for</h4><ul>{list('whoItsFor').map((x) => <li key={x}>{x}</li>)}</ul></section> : null}
          {v('ingredients') ? <section><h4>Ingredients or materials</h4><p>{v('ingredients')}</p></section> : null}
          {list('howToUse').length ? <section><h4>How to use</h4><ol>{list('howToUse').map((x) => <li key={x}>{x}</li>)}</ol></section> : null}
          {list('warnings').length ? <section><h4>Warnings</h4><ul>{list('warnings').map((x) => <li key={x}>{x}</li>)}</ul></section> : null}
          {(p.listing?.stores || []).length ? <p className="ps-pv-where">Sold at {v('stores') || p.listing.stores.join(', ')}</p> : null}
        </div>
      </article>
    </div>
  );
}

/* Same rule as the Matching page (eligibilityAudit), so the drawer never says "ready" while
   Matching and Overview say the product has limited reach. */
function ReachTag({ p }) {
  let audit = p?.match || null; // precomputed on the catalog, as Matching reads it
  if (!audit) { try { audit = eligibilityAudit(p); } catch { audit = null; } }
  if (!audit) return null;
  if (audit.status === 'eligible') return <span className="ps-ed-tag is-ok">Can be recommended to every shopper</span>;
  if (audit.status === 'not_eligible') return <span className="ps-ed-tag is-warn">Not recommended</span>;
  return <span className="ps-ed-tag is-warn" title={audit.issues[0]?.effect || ''}>Limited reach{audit.issues[0] ? `: ${audit.issues[0].title.toLowerCase()}` : ''}</span>;
}

export function EditInfo({ data, b, focus, single = false, fetcher = (...a) => fetch(...a) }) {
  const brand = b.brand || b.name;
  const mine = (data.catalog || []).filter((p) => p.brand === brand && !p.aggregate).sort((x, y) => x.name.localeCompare(y.name));
  // Products ayna needs something for come first in the list and are picked by default.
  const heldFor = (sku) => { const o = new Set(); for (const c of b.categories || []) for (const sk of c.skus || []) if (sk.sku === sku) for (const k of Object.keys(sk.missing || {})) o.add(k); return [...o]; };
  mine.sort((x, y) => heldFor(y.id).length - heldFor(x.id).length);
  const [id, setId] = useState((focus?.sku && mine.some((x) => x.id === focus.sku) ? focus.sku : mine[0]?.id) || '');
  // Opened from an action: scroll to the exact field and put the cursor in it.
  useEffect(() => {
    if (!focus?.field) return;
    setOpenRow(focus.field);
    setTimeout(() => { const el = document.getElementById(`ed-${focus.field}`); if (el) { el.scrollIntoView?.({ block: 'center' }); el.focus?.(); } }, 0);
  }, [focus?.field, focus?.sku]);
  useEffect(() => {
    if (focus?.section !== 'photos') return;
    setTimeout(() => document.getElementById('ed-sec-photos')?.closest('section')?.scrollIntoView?.({ block: 'center', behavior: 'smooth' }), 50);
  }, [focus?.section, focus?.sku]);
  const [values, setValues] = useState({});
  const [openRow, setOpenRow] = useState(focus?.field || null);
  const [catsOpen, setCatsOpen] = useState(false);
  const [pane, setPane] = useState('details');
  const [cats, setCats] = useState(null);
  const [state, setState] = useState('');
  const [sentCount, setSentCount] = useState(0);
  const subs = useSubmissions(brand, fetcher, Boolean(data.features?.submissions), sentCount);
  // Warn before leaving the page with changes that haven't been sent.
  const dirty = state !== 'sent' && (Boolean(cats) || Object.keys(values).some((k) => k !== 'note' && k !== 'confirm'));
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  // The floating save bar hides while the Send section itself is on screen, so it never covers the real send button.
  const [sendInView, setSendInView] = useState(false);
  useEffect(() => {
    const sec = typeof document !== 'undefined' ? document.getElementById('ed-sec-send')?.closest('section') : null;
    if (!sec || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setSendInView(e.isIntersecting), { rootMargin: '0px 0px -40px 0px' });
    io.observe(sec);
    return () => io.disconnect();
  });
  if (!mine.length) return <Empty title="No products to edit yet">Once your products are in the ayna catalog, you can update their information here.</Empty>;
  const p = mine.find((x) => x.id === id) || mine[0];
  const facts = p.facts || {};
  const listing = p.listing || {};
  const now = (k) => listingString(listing[k]);
  const current = [p.category].filter(Boolean);
  const chosen = cats ?? current;
  const options = categoryOptions(data.catalog);
  // Text left exactly as it is on ayna is not a change.
  const changed = Object.fromEntries(Object.entries(values).filter(([k, v]) => typeof v !== 'string' || v.trim() !== now(k).trim()));
  const msg = editMessage(p, changed, { categories: chosen, current });
  // Safety facts the matching engine held this product for, from the simulation (test shopper counts).
  const held = {};
  for (const c of b.categories || []) for (const sk of c.skus || []) if (sk.sku === p.id) for (const [k, n] of Object.entries(sk.missing || {})) held[k] = (held[k] || 0) + n;
  const card = (b.competitors || []).find((x) => x.sku === p.id);
  const overdue = card && card.freshness && card.freshness !== 'current';
  const canSend = Boolean(data.features?.submissions);
  const pick = (next) => {
    // Don't throw away unsent edits silently when switching products.
    if (next !== id && dirty && typeof window !== 'undefined' && !window.confirm('You have changes you haven’t sent. Switch products and discard them?')) return;
    setId(next); setValues({}); setCats(null); setState(''); setOpenRow(null); setCatsOpen(false);
    // On a phone the details sit below the list, so bring them into view after picking.
    if (typeof window !== 'undefined' && window.matchMedia?.('(max-width: 760px)').matches) requestAnimationFrame(() => document.getElementById('ed-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  const row = (key) => ({
    open: openRow === key,
    value: values[key],
    onOpen: () => { setOpenRow(key); if (values[key] == null) set(key, now(key)); setTimeout(() => document.getElementById(`ed-${key}`)?.focus(), 0); },
    onClose: (undo) => { if (undo) setValues((o) => { const n = { ...o }; delete n[key]; return n; }); setOpenRow(null); },
    onChange: (v) => set(key, v),
  });
  const edits = Object.keys(changed).filter((k) => k !== 'note' && k !== 'confirm').length + (cats ? 1 : 0);
  const set = (k, v) => { setValues((o) => ({ ...o, [k]: v })); setState(''); };
  const send = async () => {
    if (!msg) return;
    setState('sending');
    try {
      const token = accessTokenFromBrowser();
      const res = await fetcher('/api/partner-submissions', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ brand, ...msg }) });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
      setSentCount((n) => n + 1);
    } catch { setState('error'); }
  };
  const mail = msg ? `mailto:team@aynahealth.co?subject=${encodeURIComponent(msg.actionTitle)}&body=${encodeURIComponent(msg.body)}` : null;
  return (
    <div className="ps-bento">
      {edits && state !== 'sent' && !sendInView ? (
        // Contextual save bar (Shopify admin pattern): unsent changes stay visible wherever you scroll.
        <div className="ps-savebar" role="status">
          <span><b>{edits} {edits === 1 ? 'change' : 'changes'}</b> not sent yet</span>
          <button type="button" className="ps-btn ps-btn--ink ps-btn--sm" onClick={() => { const sec = document.getElementById('ed-sec-send')?.closest('section'); sec?.scrollIntoView({ behavior: 'smooth', block: 'center' }); sec?.querySelector('textarea')?.focus({ preventScroll: true }); }}>Review and send</button>
        </div>
      ) : null}
      {single ? null : (
      <Panel className="b-4 ps-ed-pickpanel" id="ed-pick" analyze={false} title="Your products" info="Pick a product to see what ayna shows for it. Held back means ayna’s matching skips it until a safety fact is added.">
          {canSend ? <ConfirmAll brand={brand} products={mine.filter((x) => { const f = (b.competitors || []).find((c) => c.sku === x.id)?.freshness; return f && f !== 'current'; }).map((x) => x.name)} fetcher={fetcher} /> : null}
          <ul className="ps-ed-list">
            {mine.map((x) => {
              const f = x.facts || {};
              const miss = EDIT_FIELDS.filter((e) => !e.has(f)).length;
              const hf = heldFor(x.id);
              const due = (b.competitors || []).find((c) => c.sku === x.id)?.freshness;
              const inReview = (subs || []).some((r) => r.actionId === `edit-${x.id}` && r.status !== 'done');
              const pill = hf.length ? ['is-warn', 'Held back'] : inReview ? ['is-due', 'In review'] : miss ? ['is-due', `${miss} missing`] : due && due !== 'current' ? ['is-due', 'Re-check due'] : photoCount(x) < PHOTO_GOAL ? ['is-due', 'Add photos'] : ['is-ok', 'Complete'];
              const img = x.listing?.image;
              return (
                <li key={x.id}>
                  <button type="button" className={`ps-ed-item${x.id === p.id ? ' is-on' : ''}`} aria-pressed={x.id === p.id} onClick={() => pick(x.id)}>
                    {img ? <img src={img} alt="" width="40" height="40" loading="lazy" /> : <span className="ps-ed-noimg" aria-hidden="true" />}
                    <span className="ps-ed-item-t">
                      <span>{short(x.name, brand)}</span>
                      <small>{hf.length ? `Missing: ${hf.map((k) => SAFETY_FIELDS.find((s2) => s2.key === k)?.label || k).join(', ').toLowerCase()}` : (miss ? `${EDIT_FIELDS.length - miss} of ${EDIT_FIELDS.length} fields on ayna` : `All ${EDIT_FIELDS.length} fields on ayna`)}</small>
                    </span>
                    <span className={`ps-ed-tag ${pill[0]}`}>{pill[1]}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}
      <Panel className={single ? 'b-12' : 'b-8'} id="ed-form" analyze={false} title="Product details" info="This is what ayna shows for the product today. Select Change next to anything that is wrong or out of date. Nothing changes on ayna until the team has checked it." right={<ViewSwitch label="Show" views={[['details', 'Details'], ['preview', 'Shopper view']]} value={pane} onChange={setPane} />}>
        {pane === 'preview' ? <ShopperPreview p={p} brand={brand} text={now} changed={changed} /> : null}
        <form className="ps-ed-form" hidden={pane === 'preview'} onSubmit={(e) => { e.preventDefault(); send(); }}>
          <div className="ps-ed-card">
            {listing.image ? <img src={listing.image} alt="" width="88" height="88" loading="lazy" /> : <span className="ps-ed-noimg" aria-hidden="true" />}
            <div>
              <b className="ps-ed-name">{p.name}</b>
              <span className="ps-small ps-muted">{[now('price'), (listing.stores || []).length ? `Sold at ${listing.stores.join(', ')}` : ''].filter(Boolean).join(' · ') || 'No price or stores on ayna yet'}</span>
              <div className="ps-ed-tags">
                <span className="ps-ed-tag">{options.find((o) => o.id === p.category)?.label || p.category}</span>
                {p.partner ? <span className="ps-ed-tag">ayna partner</span> : null}
                {Object.keys(held).length ? <span className="ps-ed-tag is-warn">Held back: {Object.keys(held).map((k) => (SAFETY_FIELDS.find((f) => f.key === k)?.label || k).toLowerCase()).join(', ')}</span> : <ReachTag p={p} />}
                {overdue ? <span className="ps-ed-tag is-due">Re-check due</span> : null}
              </div>
            </div>
            {overdue ? <label className="ps-ed-confirm"><input type="checkbox" checked={Boolean(values.confirm)} onChange={(e) => set('confirm', e.target.checked)} /> Confirm nothing has changed</label> : null}
          </div>
          {/* Change history with status (seller-portal pattern: every edit shows Sent, In review or Done). */}
          {(subs || []).filter((r) => r.actionId === `edit-${p.id}` || r.actionId === `research-${p.id}`).length ? (
            <section className="ps-ed-hist" aria-label="Changes you sent">
              <h3>Changes you sent</h3>
              <ul>{subs.filter((r) => r.actionId === `edit-${p.id}` || r.actionId === `research-${p.id}`).slice(0, 5).map((r) => (
                <li key={r.id}><span>{r.actionId.startsWith('research-') ? 'Research summary request' : 'Product update'}<small>{new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</small></span><b className={`ps-ed-tag ${r.status === 'done' ? 'is-ok' : 'is-due'}`}>{REVIEW_LABEL[r.status] || 'Sent'}</b></li>
              ))}</ul>
            </section>
          ) : null}

          <Photos key={p.id} p={p} brand={brand} fetcher={fetcher} canSend={canSend} subs={subs} onSent={() => setSentCount((n) => n + 1)} />

          <section className="ps-ed-sec" aria-labelledby="ed-sec-safety">
            <header><h3 id="ed-sec-safety">Safety facts</h3><p>Used to match shoppers with allergies, pregnancy, breastfeeding or medicines.</p></header>
            {SAFETY_FIELDS.map((f) => (
              <FactRow key={f.key} id={f.key} label={f.label} now={now(f.key)} hint={f.hint}
                tag={held[f.key] ? <span className="ps-ed-status is-off">Needed</span> : null}
                note={held[f.key] && now(f.key) ? 'Name the specific allergens it contains or is free from, as on the label.' : null}
                flag={held[f.key] ? `${now(f.key) ? 'Not specific enough for matching. ' : ''}Held back for ${held[f.key]} test shoppers until this is added.` : null}
                {...row(f.key)} rows={2} />
            ))}
          </section>

          <section className="ps-ed-sec" aria-labelledby="ed-sec-listing">
            <header><h3 id="ed-sec-listing">Listing</h3><p>What shoppers read on the product page.</p></header>
            {EDIT_FIELDS.filter((f) => !['buyLink', 'stores'].includes(f.key)).map((f) => (
              <FactRow key={f.key} id={f.key} label={f.label} now={now(f.key) || (f.has(facts) && f.current ? f.current(facts) : '')} hint={f.hint}
                tag={f.has(facts) ? null : <span className="ps-ed-status is-off">Missing</span>} {...row(f.key)} rows={f.rows} />
            ))}
          </section>

          <section className="ps-ed-sec" aria-labelledby="ed-sec-research">
            <header><h3 id="ed-sec-research">Research</h3><p>ayna’s independent summary of the evidence. You can ask the research team to review it.</p></header>
            <ResearchRequest key={p.id} p={p} brand={brand} text={now('research')} by={now('researchBy')} fetcher={fetcher} canSend={canSend} />
          </section>

          <section className="ps-ed-sec" aria-labelledby="ed-sec-buy">
            <header><h3 id="ed-sec-buy">Where to buy</h3><p>Where the Buy button sends shoppers.</p></header>
            {EDIT_FIELDS.filter((f) => ['buyLink', 'stores'].includes(f.key)).map((f) => (
              <FactRow key={f.key} id={f.key} label={f.key === 'stores' ? 'Stores' : f.label} now={now(f.key)} hint={f.hint}
                tag={f.has(facts) ? null : <span className="ps-ed-status is-off">Missing</span>} {...row(f.key)} rows={1} />
            ))}
          </section>

          <section className="ps-ed-sec" aria-labelledby="ed-sec-cats">
            <header><h3 id="ed-sec-cats">Categories</h3><p>Where shoppers find this product on ayna.</p></header>
            <div className={`ps-ed-row${catsOpen ? ' is-open' : ''}`}>
              <div className="ps-ed-key"><span>Shown in</span></div>
              <div className="ps-ed-val">
                {catsOpen ? null : <p className="ps-ed-text">{chosen.map((c) => options.find((o) => o.id === c)?.label || c).join(', ') || 'No category yet'}{cats ? <span className="ps-ed-new" style={{ marginLeft: 8 }}>New</span> : null}</p>}
                {catsOpen ? (
            <div className="ps-ed-chips" role="group" aria-labelledby="ed-sec-cats">
              {options.map((o) => (
                <label key={o.id} className={`ps-ed-chip${chosen.includes(o.id) ? ' is-on' : ''}`}>
                  <input type="checkbox" checked={chosen.includes(o.id)} onChange={(e) => { setCats(e.target.checked ? [...chosen, o.id] : chosen.filter((c) => c !== o.id)); setState(''); }} />
                  {o.label}
                </label>
              ))}
            </div>
                ) : null}
                {catsOpen ? <div className="ps-ed-rowact"><button type="button" className="ps-btn ps-btn--sm" onClick={() => setCatsOpen(false)}>Done</button>{cats ? <button type="button" className="ps-link" onClick={() => { setCats(null); setCatsOpen(false); }}>Undo change</button> : null}</div> : null}
              </div>
              <div className="ps-ed-act">{catsOpen ? null : <button type="button" className="ps-link" onClick={() => setCatsOpen(true)}>Change<span className="ps-visually-hidden"> categories</span></button>}</div>
            </div>
          </section>

          <section className="ps-ed-sec ps-ed-send" aria-labelledby="ed-sec-send">
            <header><h3 id="ed-sec-send">Send for review</h3><p>{edits ? `${edits} ${edits === 1 ? 'change' : 'changes'} ready.` : 'No changes yet.'} The ayna team checks each change against your label or product page, usually within two business days.</p></header>
            <label className="ps-ed-field">
              <span className="ps-ed-lab">Note for the ayna team (optional)</span>
              <textarea rows={2} value={values.note || ''} placeholder="For example, a link to the label or page that shows the change." onChange={(e) => set('note', e.target.value)} />
            </label>
          <div className="ps-ab-row">
            {canSend
              ? <button type="submit" className="ps-btn ps-btn--ink" disabled={!msg || state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send changes for review'}</button>
              : (mail ? <a className="ps-btn ps-btn--ink" href={mail}>Email changes to ayna</a> : <button type="button" className="ps-btn ps-btn--ink" disabled>Send changes for review</button>)}
            <span className="ps-small ps-muted" role="status">
              {state === 'sent' ? 'Sent. The ayna team will check it and update your listing.' : state === 'error' ? 'We couldn’t send this. Please try again, or email team@aynahealth.co.' : !msg ? 'Change something above, then send it here.' : ''}
            </span>
          </div>
          </section>
        </form>
      </Panel>
    </div>
  );
}
