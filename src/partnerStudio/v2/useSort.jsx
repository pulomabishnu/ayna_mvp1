/* Sortable table state for Brand Studio tables (aria-sort headers). */
import React, { useMemo, useState } from 'react';

/** Sortable table state: click a header to sort, click again to flip. */
export function useSort(rows, initial, dir0 = 'desc') {
  const [s, setS] = useState({ key: initial, dir: dir0 });
  const sorted = useMemo(() => {
    const v = (r) => r[s.key];
    return [...(rows || [])].sort((a, b) => {
      const x = v(a); const y = v(b);
      const c = typeof x === 'number' || typeof y === 'number' ? (x ?? -1) - (y ?? -1) : String(x ?? '').localeCompare(String(y ?? ''));
      return s.dir === 'asc' ? c : -c;
    });
  }, [rows, s]);
  const th = (key, label, extra = {}) => (
    <th scope="col" className={extra.className} aria-sort={s.key === key ? (s.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <button type="button" className="bs-sort" onClick={() => setS((p) => ({ key, dir: p.key === key && p.dir === 'desc' ? 'asc' : 'desc' }))}>
        {label}<span aria-hidden="true">{s.key === key ? (s.dir === 'asc' ? ' ↑' : ' ↓') : ' ↕'}</span>
      </button>
    </th>
  );
  return { rows: sorted, th };
}
