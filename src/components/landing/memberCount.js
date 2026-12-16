import { useEffect, useState } from 'react';
/**
 * Live member count for the home hero (Website Update #1, Dec 10 sync: "live account counter").
 * api/member-count.js counts confirmed accounts only, leaves out team and test accounts and rounds
 * DOWN to the nearest 10, so the line never overstates. Shown only from 100 up.
 */
export function membersLine(n) {
  return Number.isFinite(n) && n >= 100 ? `Join ${n}+ members on ayna` : null;
}
/** Pro line, shown only from 10 up (a tiny number reads worse than none). */
export const proShown = (n) => (Number.isFinite(n) && n >= 10 ? n : null);

let cached;
let request;
function load() {
  if (!request) {
    request = fetch('/api/member-count').then((r) => (r.ok ? r.json() : null)).then((j) => {
      cached = { members: Number.isFinite(j?.members) ? j.members : null, pro: Number.isFinite(j?.pro) ? j.pro : null };
      return cached;
    }).catch(() => { cached = { members: null, pro: null }; return cached; });
  }
  return request;
}
/** { members, pro } from api/member-count.js (null until loaded or when unknown). */
export function useCommunityCounts() {
  const [c, setC] = useState(cached ?? { members: null, pro: null });
  useEffect(() => {
    if (cached) return undefined;
    let live = true;
    load().then((v) => { if (live) setC(v); });
    return () => { live = false; };
  }, []);
  return c;
}
export function useMemberCount() {
  return useCommunityCounts().members;
}
