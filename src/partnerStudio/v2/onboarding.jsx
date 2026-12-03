/* First-run setup, three short steps: confirm your products, pick competitors to watch, see your
   top opportunity. Saved per brand in this browser (readLocal/writeLocal); reopen it any time from
   the Overview. A modal dialog with focus kept inside and Escape to close. */
import React, { useEffect, useRef, useState } from 'react';
import { closestProducts, shortName, SEVERITY_LABEL } from '../engine/intel.js';
import { readWatch, saveOnboarding } from './store.js';

export function Onboarding({ intel, data, onClose, go, onStep }) {
  const { own, brand } = intel;
  const [step, setStep] = useState(0);
  const [wrong, setWrong] = useState({});
  const [watch, setWatch] = useState(() => readWatch(brand));
  const ref = useRef(null);
  const candidates = [...new Map(own.flatMap((p) => closestProducts(p, data.catalog || [], 4)).map((p) => [p.id, p])).values()].slice(0, 12);
  const top = intel.opportunities[0];
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.querySelector('h2')?.focus();
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = [...ref.current.querySelectorAll('button, input, [tabindex="0"]')].filter((x) => !x.disabled);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); prev?.focus?.(); };
  }, [onClose]);
  useEffect(() => { ref.current?.querySelector('h2')?.focus(); onStep?.(step); }, [step]); // eslint-disable-line react-hooks/exhaustive-deps
  const finish = (to) => { saveOnboarding(brand, watch); onClose(); if (to) go(to.view, to.sku ? { sku: to.sku } : undefined); };
  const toggle = (id) => setWatch((w) => (w.includes(id) ? w.filter((x) => x !== id) : w.length >= 5 ? w : [...w, id]));
  const flagged = Object.keys(wrong).filter((k) => wrong[k]);

  return (
    <div className="bs-modal" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bs-dialog" role="dialog" aria-modal="true" aria-labelledby="bs-ob-t" ref={ref}>
        <p className="bs-steps" aria-label={`Step ${step + 1} of 3`}>{[0, 1, 2].map((i) => <i key={i} className={i <= step ? 'is-on' : ''} />)}</p>
        {step === 0 ? (
          <>
            <h2 id="bs-ob-t" tabIndex={-1}>Are these your products?</h2>
            <p className="bs-muted">This is what ayna lists for {brand}. Flag anything that is wrong or missing and we will open it for you next.</p>
            <ul className="bs-oblist">{own.map((p) => <li key={p.id}><span>{shortName(p.name, brand)}</span><label><input type="checkbox" checked={Boolean(wrong[p.id])} onChange={(e) => setWrong((w) => ({ ...w, [p.id]: e.target.checked }))} /> Something is wrong</label></li>)}</ul>
            <div className="bs-actions"><button type="button" className="bs-btn" onClick={() => finish(null)}>Skip setup</button><button type="button" className="bs-btn is-ink" onClick={() => setStep(1)}>{flagged.length ? `Next (${flagged.length} flagged)` : 'Yes, these are right'}</button></div>
          </>
        ) : null}
        {step === 1 ? (
          <>
            <h2 id="bs-ob-t" tabIndex={-1}>Which competitors do you watch?</h2>
            <p className="bs-muted">Pick up to 5. They stay in your comparisons, and price changes show in your weekly summary.</p>
            <ul className="bs-oblist is-grid">{candidates.map((p) => <li key={p.id}><label><input type="checkbox" checked={watch.includes(p.id)} onChange={() => toggle(p.id)} disabled={!watch.includes(p.id) && watch.length >= 5} /> <span><b>{p.brand}</b> {shortName(p.name, p.brand)}</span></label></li>)}</ul>
            <div className="bs-actions"><button type="button" className="bs-btn" onClick={() => setStep(0)}>Back</button><button type="button" className="bs-btn is-ink" onClick={() => setStep(2)}>{watch.length ? `Watch ${watch.length}` : 'Skip for now'}</button></div>
          </>
        ) : null}
        {step === 2 ? (
          <>
            <h2 id="bs-ob-t" tabIndex={-1}>{top ? 'Your top opportunity' : 'You are set up'}</h2>
            {top ? <div className="bs-obtop"><span className="bs-tag is-pink">{SEVERITY_LABEL[top.severity]}</span><b>{top.title}</b><p>{top.found}</p><p><i>What to do:</i> {top.todo}</p></div> : <p className="bs-muted">Nothing needs fixing right now. Brand Studio will tell you when that changes.</p>}
            <div className="bs-actions">
              <button type="button" className="bs-btn" onClick={() => finish(flagged.length ? { view: 'edit', sku: flagged[0] } : null)}>{flagged.length ? 'Open the flagged product' : 'Go to Overview'}</button>
              {top?.action ? <button type="button" className="bs-btn is-ink" onClick={() => finish(top.action)}>{top.action.label}</button> : null}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
