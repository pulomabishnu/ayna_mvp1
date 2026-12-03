/* Fix a listing without leaving the page: every "fix this" link opens the edit form for that one
   product in a side panel, so the brand keeps their place. Same form and review flow as Your products. */
import React, { useEffect, useRef } from 'react';
import { EditInfo } from '../editView.jsx';
import { shortName } from '../engine/intel.js';

export function EditDrawer({ data, b, focus, fetcher, onClose, onAll }) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  const brand = b.brand || b.name;
  const p = (data.catalog || []).find((x) => x.id === focus?.sku);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.querySelector('h2')?.focus();
    const key = (e) => { if (e.key === 'Escape') closeRef.current?.(); };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); prev?.focus?.(); };
  }, []);
  if (!p) return null;
  return (
    <>
      <div className="bs-drawer-bg" onMouseDown={onClose} />
      <aside className="bs-drawer is-wide" role="dialog" aria-modal="true" aria-labelledby="bs-ed-t" ref={ref}>
        <div className="bs-drawer-h">
          <div><p className="bs-small">Update listing</p><h2 id="bs-ed-t" tabIndex={-1}>{shortName(p.name, brand)}</h2></div>
          <div className="bs-actions"><button type="button" className="bs-link" onClick={onAll}>All products</button><button type="button" className="bs-btn" onClick={onClose}>Close</button></div>
        </div>
        <p className="bs-small">Change anything that is wrong or missing, then send it. The ayna team reviews it before it goes live.</p>
        <div className="bs-legacy"><EditInfo key={`${p.id}-${focus.field || ''}`} data={data} b={b} focus={focus} single fetcher={fetcher} /></div>
      </aside>
    </>
  );
}
