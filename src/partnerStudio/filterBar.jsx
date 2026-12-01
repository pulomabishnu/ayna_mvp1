/* One filter row at the top of every page that shows real activity: time period,
   category, compare to and product. The same choices apply on every page. */
import React from 'react';
import { PERIODS, COMPARE, MINE, DEFAULT_FILTERS, categoryChoices, filtersFor } from './engine/filters.js';

export function FilterBar({ view, value, onChange, catalog, brand }) {
  const show = filtersFor(view);
  if (!show.length) return null;
  const set = (k, v) => onChange({ ...value, [k]: v, ...(k === 'product' && v ? { category: '' } : {}), ...(k === 'category' ? { product: '' } : {}) });
  const cats = categoryChoices(catalog, brand);
  const mine = (catalog || []).filter((p) => p.brand === brand).sort((a, b) => a.name.localeCompare(b.name));
  const changed = show.some((k) => (value[k] || '') !== (DEFAULT_FILTERS[k] || ''));
  return (
    <div className="ps-fbar" role="group" aria-label="Filters">
      {show.includes('period') ? (
        <div className="ps-fbar-f"><span id="fb-period">Time period</span>
          {/* Four choices: shown as one row of buttons, not hidden in a menu (NN/g, USWDS: under ~6 options). */}
          <div className="ps-seg ps-fbar-seg" role="radiogroup" aria-labelledby="fb-period">
            {PERIODS.map((p) => <button key={p.id} type="button" role="radio" aria-checked={value.period === p.id} className="ps-seg-btn" title={p.short} onClick={() => set('period', p.id)}>{p.id === 'all' ? '3 months' : p.label.slice(0, 3)}</button>)}
          </div>
        </div>
      ) : null}
      {show.includes('category') ? (
        <label className="ps-fbar-f"><span>Category</span>
          <select value={value.product ? '' : value.category} onChange={(e) => set('category', e.target.value)} disabled={Boolean(value.product)}>
            <option value="">All categories</option>
            <option value={MINE}>Your categories</option>
            <optgroup label="Categories you sell in">{cats.filter((c) => c.mine).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</optgroup>
            <optgroup label="Other categories">{cats.filter((c) => !c.mine).map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</optgroup>
          </select>
        </label>
      ) : null}
      {show.includes('compare') ? (
        <div className="ps-fbar-f"><span id="fb-compare">Compare with</span>
          <div className="ps-seg ps-fbar-seg" role="radiogroup" aria-labelledby="fb-compare">
            {COMPARE.map((c) => <button key={c.id} type="button" role="radio" aria-checked={value.compare === c.id} className="ps-seg-btn" onClick={() => set('compare', c.id)}>{c.id === 'all' ? 'All brands' : 'ayna partners'}</button>)}
          </div>
        </div>
      ) : null}
      {show.includes('product') && mine.length > 1 ? (
        <label className="ps-fbar-f"><span>Your product</span>
          <select value={value.product} onChange={(e) => set('product', e.target.value)}>
            <option value="">All your products</option>
            {mine.map((p) => <option key={p.id} value={p.id}>{p.name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? p.name.slice(String(brand).length + 1) : p.name}</option>)}
          </select>
        </label>
      ) : null}
      {changed ? <button type="button" className="ps-fbar-reset" onClick={() => onChange(DEFAULT_FILTERS)}>Reset filters</button> : null}
    </div>
  );
}
