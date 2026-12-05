/* Global filters (pattern: Shopify Analytics quick filters, Faire product performance). The same
   product and category apply on every page, export and Ask ayna; they live in the address bar so a
   filtered view can be shared. Date range lives on Performance, where it changes the numbers. */
import React from 'react';
import { brandCategories } from '../engine/scope.js';
import { shortName } from '../engine/intel.js';
import { DATE_PRESETS, DATA_FROM } from '../engine/period.js';

export function FilterBar({ catalog, brand, scope, onChange, count, coverage, today, noDates = false }) {
  const own = (catalog || []).filter((p) => p.brand === brand).sort((a, b) => a.name.localeCompare(b.name));
  const cats = brandCategories(catalog, brand);
  const on = Boolean(scope.product || scope.category);
  const dates = scope.dates || 'all';
  const setDates = (patch) => onChange({ ...scope, ...patch });
  return (
    <>
    <div className="bs-fbar" role="group" aria-label="Filters">
      {noDates ? null : <label>Dates
        <select className="bs-select" value={dates} onChange={(e) => setDates({ dates: e.target.value })}>
          {DATE_PRESETS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </label>}
      {dates === 'custom' && !noDates ? (
        <span className="bs-fbar-dates">
          <label>From<input className="bs-date" type="date" min={DATA_FROM} max={scope.to || today} value={scope.from || ''} onChange={(e) => setDates({ from: e.target.value })} /></label>
          <label>To<input className="bs-date" type="date" min={scope.from || DATA_FROM} max={today} value={scope.to || ''} onChange={(e) => setDates({ to: e.target.value })} /></label>
        </span>
      ) : null}
      {own.length >= 2 ? <>
      <label>Product
        <select className="bs-select" value={scope.product} onChange={(e) => onChange({ ...scope, product: e.target.value, category: '' })}>
          <option value="">All {own.length} products</option>
          {own.map((p) => <option key={p.id} value={p.id}>{shortName(p.name, brand)}</option>)}
        </select>
      </label>
      {cats.length > 1 ? (
        <label>Category
          <select className="bs-select" value={scope.category} disabled={Boolean(scope.product)} onChange={(e) => onChange({ ...scope, product: '', category: e.target.value })}>
            <option value="">All categories</option>
            {cats.map((c) => <option key={c.id} value={c.id}>{c.label} ({c.count})</option>)}
          </select>
        </label>
      ) : null}
      </> : null}
      {on ? <span className="bs-fbar-on">Showing {count} of {own.length} products <button type="button" className="bs-link" onClick={() => onChange({ ...scope, product: '', category: '' })}>Clear filters</button></span> : null}
    </div>
    {coverage && coverage.kind !== 'all' ? <p className={`bs-fbar-note${coverage.kind === 'none' ? ' is-none' : ''}`} role="status">{coverage.kind === 'none' ? <b>No data for these dates. </b> : null}{coverage.note}</p> : null}
    </>
  );
}
