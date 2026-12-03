/* Global filters (pattern: Shopify Analytics quick filters, Faire product performance). The same
   product and category apply on every page, export and Ask ayna; they live in the address bar so a
   filtered view can be shared. Date range lives on Performance, where it changes the numbers. */
import React from 'react';
import { brandCategories } from '../engine/scope.js';
import { shortName } from '../engine/intel.js';

export function FilterBar({ catalog, brand, scope, onChange, count }) {
  const own = (catalog || []).filter((p) => p.brand === brand).sort((a, b) => a.name.localeCompare(b.name));
  const cats = brandCategories(catalog, brand);
  if (own.length < 2) return null;
  const on = Boolean(scope.product || scope.category);
  return (
    <div className="bs-fbar" role="group" aria-label="Filters">
      <label>Product
        <select className="bs-select" value={scope.product} onChange={(e) => onChange({ product: e.target.value, category: '' })}>
          <option value="">All {own.length} products</option>
          {own.map((p) => <option key={p.id} value={p.id}>{shortName(p.name, brand)}</option>)}
        </select>
      </label>
      {cats.length > 1 ? (
        <label>Category
          <select className="bs-select" value={scope.category} disabled={Boolean(scope.product)} onChange={(e) => onChange({ product: '', category: e.target.value })}>
            <option value="">All categories</option>
            {cats.map((c) => <option key={c.id} value={c.id}>{c.label} ({c.count})</option>)}
          </select>
        </label>
      ) : null}
      {on ? <span className="bs-fbar-on">Showing {count} of {own.length} products <button type="button" className="bs-link" onClick={() => onChange({ product: '', category: '' })}>Clear filters</button></span> : <span className="bs-muted">Filters apply to every page and export.</span>}
    </div>
  );
}
