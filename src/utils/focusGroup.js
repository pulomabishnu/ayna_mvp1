import { useEffect, useState } from 'react';
import posthog from 'posthog-js';
import { apiUrl } from './apiUrl.js';

/* Dec 5 (founder): the website's focus group buttons open this week's Luma event, and move to
   next week's by themselves (api/focus-group.js). Until that answers, or if it can't, they open
   the Luma calendar, which always works. */
export const FOCUS_GROUP_CALENDAR = 'https://luma.com/aynafocusgroup';

let cached = null;
let pending = null;
function load() {
  if (cached) return Promise.resolve(cached);
  if (!pending) {
    pending = fetch(apiUrl('/api/focus-group'))
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && typeof d.url === 'string' && /^https:\/\/luma\.com\//.test(d.url)) cached = d; return cached; })
      .catch(() => null)
      .finally(() => { pending = null; });
  }
  return pending;
}

/** "Mon, Dec 7, 8 PM ET" from an ISO time, in New York time. Empty if missing. */
export function focusGroupWhen(iso) {
  const t = Date.parse(iso || '');
  if (!Number.isFinite(t)) return '';
  const d = new Date(t);
  const day = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', month: 'short', day: 'numeric' }).format(d);
  const time = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).format(d).replace(':00', '');
  return `${day}, ${time} ET`;
}

/** { url, startAt?, eventId? } for the next weekly focus group. */
export function useNextFocusGroup() {
  const [next, setNext] = useState(cached || { url: FOCUS_GROUP_CALENDAR });
  useEffect(() => {
    let live = true;
    load().then((d) => { if (live && d) setNext(d); });
    return () => { live = false; };
  }, []);
  return next;
}

/** Which button was clicked (only sent when the visitor has analytics on). */
export function trackFocusGroupClick(location, next) {
  try { posthog.capture('focus_group_clicked', { location, event_id: next?.eventId || null, fallback: !next?.eventId }); } catch { /* analytics never blocks */ }
}

/** Tests reset the shared cache. */
export function resetFocusGroupForTests() { cached = null; pending = null; }
