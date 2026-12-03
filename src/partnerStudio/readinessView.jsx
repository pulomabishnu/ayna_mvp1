/* Product readiness: which listing facts ayna has on file for each product and
   what ayna’s matching was missing. Every check says how to fix it. */
import React, { useState } from 'react';
import { DEF, missingFact } from './engine/definitions.js';
import { Kpi, Empty, Drawer } from './ui.jsx';
import { Insights, NextSteps } from './tiles.jsx';
import { Panel, Method } from './charts.jsx';
import { money } from './format.js';
import { CHECKS, GAP_NAME, readinessFor } from './engine/readiness.js';
import { accessTokenFromBrowser } from './auth.js';

const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);
const Mark = ({ v, compact, k, onOpen }) => (v == null ? <span className="ps-rd is-na">{compact ? '–' : 'Not checked'}</span> : v ? <span className="ps-rd is-ok">{compact ? 'Yes' : k === 'fresh' ? 'Confirmed' : 'On file'}</span> : onOpen ? <button type="button" className="ps-rd is-miss ps-rd-btn" onClick={onOpen} title="See what is missing and how to fix it">{k === 'fresh' ? 'Overdue' : 'Missing'}</button> : <span className="ps-rd is-miss">{k === 'fresh' ? 'Overdue' : 'Missing'}</span>);

/** One click for the common case: nothing changed on any overdue product. Goes to the ayna team's review inbox. */
export function ConfirmAll({ brand, products, fetcher }) {
  const [state, setState] = useState('');
  if (!products.length) return null;
  const send = async () => {
    setState('sending');
    try {
      const t = accessTokenFromBrowser();
      const res = await fetcher('/api/partner-submissions', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(t ? { Authorization: `Bearer ${t}` } : {}) }, body: JSON.stringify({ brand, actionId: 'confirm-unchanged', actionTitle: `Facts confirmed unchanged: ${products.length} ${products.length === 1 ? 'product' : 'products'}`, body: `Confirmed: the facts on ayna match our product pages today for:\n${products.map((n) => `- ${n}`).join('\n')}` }) });
      if (!res.ok) throw new Error(String(res.status));
      setState('sent');
    } catch { setState('error'); }
  };
  return (
    <div className="ps-confirm-all">
      <span><b>{products.length} {products.length === 1 ? 'product is' : 'products are'} due for a re-check.</b> If nothing changed, confirm them all at once.</span>
      {state === 'sent' ? <span className="ps-row-flag">Sent to ayna for review</span> : <button type="button" className="ps-btn ps-btn--ink ps-btn--sm" disabled={state === 'sending'} onClick={send}>{state === 'sending' ? 'Sending…' : 'Confirm nothing changed'}</button>}
      {state === 'error' ? <span className="ps-small">Couldn’t send. Try again.</span> : null}
    </div>
  );
}

export function Readiness({ data, b, go, fetcher = (...x) => fetch(...x) }) {
  const [pick, setPick] = useState(null);
  const name = b.displayName || b.brand || b.name;
  const r = readinessFor(b, data?.catalog);
  if (!r.products.length) {
    return <Empty title="Readiness checks run for ayna partners">ayna checks listing facts for products from ayna partners. Ask the ayna team to add {name}.</Empty>;
  }
  const checked = r.products.filter((p) => p.score != null);
  const partial = r.products.filter((p) => p.partial);
  const full = checked.filter((p) => p.score === 100).length;
  const missing = r.gaps.reduce((n, g) => n + g.products.length, 0);
  const top = r.gaps[0];
  const sel = pick ? r.products.find((p) => p.id === pick) : null;
  const findings = [
    r.score != null ? `${full} of ${checked.length} ${checked.length === 1 ? 'product is' : 'products are'} ready to be recommended. Checks passed: ${r.score}%.` : 'None of your products is in a checked category yet.',
    top ? `Most common gap: ${GAP_NAME[top.key].toLowerCase()} (${top.products.length} ${top.products.length === 1 ? 'product' : 'products'}).` : 'No gaps found in the checks ayna runs today.',
    partial.length ? `${partial.length} of your products ${partial.length === 1 ? 'is' : 'are'} outside the categories ayna checks today, so only the price is checked and ${partial.length === 1 ? 'it isn’t' : 'they aren’t'} scored.` : null,
  ];
  const actions = r.gaps.slice(0, 3).map((g) => ({ text: g.fix.replace(/\.$/, ''), note: `${GAP_NAME[g.key]}: ${g.products.map((n) => short(n, name)).join(', ')}.`, go: 'edit' }));
  return (
    <>
      <p className="ps-context">Select Missing or Overdue on a product to see exactly what to add.</p>
      {data?.features?.submissions ? <ConfirmAll brand={b.brand || b.name} products={r.products.filter((p) => p.checks.fresh === false).map((p) => p.name)} fetcher={fetcher} /> : null}
      <div className="ps-bento">
        <div className="b-4 b-hero"><Kpi tone="ink" icon="box" label="Ready to be recommended" calc={{ num: full, den: checked.length, unit: 'products', source: 'ayna product records and the matching simulation' }} value={`${full} of ${checked.length}`} den={full === checked.length ? 'every product passes every check' : `${checked.length - full} ${checked.length - full === 1 ? 'product is' : 'products are'} missing something`} meter={checked.length ? (full / checked.length) * 100 : 0} info="A product is ready when it passes every check below: price, ingredients, instructions, facts confirmed recently, safety facts and a matched need." /></div>
        <div className="b-3"><Kpi tone="pink" icon="doc" label="Checks passed" value={r.score == null ? '–' : `${r.score}%`} den="average across your products" /></div>
        <div className="b-2"><Kpi tone="butter" icon="alert" label="Open gaps" value={String(missing)} den="to fix on the Products page" /></div>
        <div className="b-3"><Kpi tone="plain" icon="target" label="Most common gap" value={top ? GAP_NAME[top.key] : 'None'} den={top ? `${top.products.length} ${top.products.length === 1 ? 'product' : 'products'}` : 'all checks pass'} /></div>
        <Panel className="b-8" id="rd-matrix" title="Readiness by product" info={`Each row is a product, each column a check. Select a product to see how to fix its gaps. ${DEF.fresh}`} right={<button type="button" className="ps-btn ps-btn--sm ps-btn--ink" onClick={() => go?.('edit')}>Update product information</button>}>
          <div className="ps-table-wrap">
            <table className="ps-table ps-rd-table">
              <thead><tr><th>Product</th>{CHECKS.map((c) => <th key={c.key} title={c.label}>{c.short}</th>)}<th className="ps-r">Ready</th></tr></thead>
              <tbody>
                {r.products.map((p) => (
                  <tr key={p.id}>
                    <td><button type="button" className="ps-link" onClick={() => setPick(p.id)}>{short(p.name, name)}</button></td>
                    {CHECKS.map((c) => <td key={c.key}><Mark v={p.checks[c.key]} compact k={c.key} onOpen={() => setPick(p.id)} /></td>)}
                    <td className="ps-r"><b>{p.score == null ? (p.partial ? 'Price only' : '–') : `${p.score}%`}</b></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <div className="b-4 ps-stack-col ps-col12">
          <Insights items={findings} />
          <NextSteps actions={actions.length ? actions : [{ text: 'Keep facts current', note: 'ayna re-checks product facts on a schedule; confirm changes when you update a label.' }]} onGo={go} />
        </div>
      </div>
      {sel ? (
        <Drawer title={short(sel.name, name)} onClose={() => setPick(null)}>
          <p className="ps-why-verdict">{sel.score == null ? (sel.partial ? 'Only the price can be checked for this product today.' : 'Not checked yet.') : sel.score === 100 ? 'Ready: every check passes.' : `${sel.passed} of ${sel.checked} checks pass.`}</p>
          {CHECKS.some((c) => sel.checks[c.key] === false) ? (
            <section>
              <h3 className="ps-why-h">What’s missing and how to fix it</h3>
              <ol className="ps-why-moves">
                {CHECKS.filter((c) => sel.checks[c.key] === false).map((c, k) => (
                  <li key={c.key}><span className="ps-steps-n">{k + 1}</span><span><b>{c.key === 'engine' && sel.missingFields.length ? sel.missingFields.map(missingFact).join(' and ') : GAP_NAME[c.key]}</b><small>{c.key === 'engine' && sel.missingFields.length ? 'Needed to match shoppers with allergies, pregnancy or medicines.' : c.fix}</small></span></li>
                ))}
              </ol>
            </section>
          ) : null}
          <ul className="ps-why-list">
            {CHECKS.map((c) => <li key={c.key}><span>{c.label}{sel.checks[c.key] === false ? <small>{c.key === 'engine' && sel.missingFields.length ? `Send ${sel.missingFields.map((f) => missingFact(f).toLowerCase()).join(' and ')}.` : c.fix}</small> : null}</span><b><Mark v={sel.checks[c.key]} k={c.key} /></b></li>)}
            <li><span>Price on ayna</span><b>{sel.price != null ? money(sel.price) : 'Not on file'}</b></li>
            <li><span>Regulatory record<small>Not every product needs one.</small></span><b>{sel.regulatory || 'Not checked'}</b></li>
            <li><span>Facts last confirmed</span><b>{sel.lastVerified ? new Date(`${sel.lastVerified}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Never'}</b></li>
          </ul>
          {!sel.inScope && sel.scopeNote ? <p className="ps-small ps-muted">{sel.scopeNote}</p> : null}
          <div className="ps-ab-row">
            <button type="button" className="ps-btn ps-btn--sm ps-btn--ink" onClick={() => { setPick(null); go?.('edit'); }}>Update product information</button>
          </div>
        </Drawer>
      ) : null}
      <Method updated={data?.run?.createdAt ? new Date(data.run.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'with the latest data'} scope={`${r.products.length} products`} items={[
        'Checks come from the ayna product passport (facts on file and when they were verified) and ayna’s matching simulation (attributes it needed but couldn’t find).',
        'A dash (not checked) means the check doesn’t apply, usually because the product is outside the categories ayna simulates today.',
        'A regulatory record is shown for information only and isn’t scored: many products don’t need one.',
        'Readiness describes listing completeness for matching, not product quality or clinical suitability.',
      ]} />
    </>
  );
}
