/* One search for the whole studio: pages, your products, other brands' products and brands.
   Arrow keys move, Enter opens, Esc closes, "/" focuses it from anywhere. Anything it can't
   find can go straight to Ask ayna. Uses only what the page already has (no extra requests). */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { searchStudio } from './engine/search.js';

const GROUP = { page: 'Pages', mine: 'Your products', brand: 'Brands', other: 'Other products' };

export function SearchBox({ nav, catalog, brand, go, ask }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const input = useRef(null);
  const results = useMemo(() => searchStudio(q, { nav, catalog, brand }), [q, nav, catalog, brand]);
  const items = q.trim().length >= 2 ? [...results, { kind: 'ask', label: `Ask ayna: “${q.trim()}”` }] : [];
  useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      if (e.key === '/' && !(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement || t?.isContentEditable)) { e.preventDefault(); input.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const pick = (r) => {
    if (!r) return;
    if (r.kind === 'page') go(r.id);
    else if (r.kind === 'mine') go('edit', { sku: r.id });
    else if (r.kind === 'other') go('competitors');
    else if (r.kind === 'brand') go('market');
    else if (r.kind === 'ask') ask(q.trim());
    setQ(''); setOpen(false); input.current?.blur();
  };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setI((x) => Math.min(items.length - 1, x + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(0, x - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); pick(items[i]); }
    else if (e.key === 'Escape') { setOpen(false); input.current?.blur(); }
  };
  let last = '';
  return (
    <div className="ps-search" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input ref={input} type="search" placeholder="Search products, brands or pages" value={q} role="combobox" aria-expanded={open && items.length > 0} aria-controls="ps-search-list" aria-activedescendant={open && items[i] ? `ps-sr-${i}` : undefined} aria-label="Search products, brands and pages"
        onChange={(e) => { setQ(e.target.value); setI(0); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={onKey} />
      <kbd className="ps-search-key" aria-hidden="true">/</kbd>
      {open && items.length ? (
        <ul className="ps-search-results" id="ps-search-list" role="listbox">
          {items.map((r, n) => {
            const head = r.kind !== 'ask' && GROUP[r.kind] !== last ? GROUP[r.kind] : null;
            if (head) last = GROUP[r.kind];
            return (
              <React.Fragment key={`${r.kind}-${r.id || r.label}`}>
                {head ? <li className="ps-search-group" role="presentation">{head}</li> : null}
                <li id={`ps-sr-${n}`} role="option" aria-selected={n === i} className={`ps-search-item${n === i ? ' is-on' : ''}${r.kind === 'ask' ? ' is-ask' : ''}`}
                  onMouseEnter={() => setI(n)} onMouseDown={(e) => { e.preventDefault(); pick(r); }}>
                  <span className="ps-search-label">{r.label}{r.partner ? <span className="ps-tag">ayna partner</span> : null}</span>
                  {r.sub ? <small>{r.sub}</small> : null}
                </li>
              </React.Fragment>
            );
          })}
          {!results.length ? <li className="ps-search-empty" role="presentation">No product, brand or page matches. Ask ayna instead.</li> : null}
        </ul>
      ) : null}
    </div>
  );
}
