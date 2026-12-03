/* Brand submissions (product updates, research requests) with their review status.
   Shared by Overview and Products so both show the same history. */
import { useEffect, useState } from 'react';
import { accessTokenFromBrowser } from './auth.js';

export const REVIEW_LABEL = { new: 'Sent', in_review: 'In review', done: 'Done' };

export function useSubmissions(brand, fetcher, on, refresh = 0) {
  const [rows, setRows] = useState(null);
  useEffect(() => {
    if (!on) return undefined;
    let live = true;
    const t = accessTokenFromBrowser();
    fetcher(`/api/partner-submissions?brand=${encodeURIComponent(brand)}`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })
      .then((r) => (r.ok ? r.json() : { submissions: [] }))
      .then((j) => { if (live) setRows(j.submissions || []); })
      .catch(() => { if (live) setRows([]); });
    return () => { live = false; };
  }, [brand, fetcher, on, refresh]);
  return rows;
}
