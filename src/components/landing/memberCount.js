import { useEffect, useState } from 'react';
/**
 * Live member count for the home hero (Website Update #1, Dec 10 sync: "live account counter").
 * api/member-count.js counts confirmed accounts only, leaves out team and test accounts and rounds
 * DOWN to the nearest 10, so the line never overstates. Shown only from 100 up.
 */
export function membersLine(n) {
  return Number.isFinite(n) && n >= 100 ? `Join ${n}+ members on ayna` : null;
}
let cached;
export function useMemberCount() {
  const [n, setN] = useState(cached ?? null);
  useEffect(() => {
    if (cached !== undefined) return undefined;
    let live = true;
    fetch('/api/member-count').then((r) => (r.ok ? r.json() : null)).then((j) => {
      cached = Number.isFinite(j?.members) ? j.members : null;
      if (live) setN(cached);
    }).catch(() => { cached = null; });
    return () => { live = false; };
  }, []);
  return n;
}
