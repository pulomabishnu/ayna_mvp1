/**
 * The next weekly focus group, so the website's "Join" buttons point at this week's Luma event
 * without anyone editing the site (Dec 5, founder: "how do u make sure itll update for each week").
 *
 *   GET /api/focus-group -> { url, eventId, name, startAt, endAt } or { url: CALENDAR_URL, fallback: true }
 *
 * Each Monday's focus group is its own event on the "ayna focus group" Luma calendar. This reads the
 * calendar's upcoming events from Luma and picks the first "weekly focus group" that hasn't ended yet
 * (other events on the calendar, like the wearables group, are left out). Once Monday's session ends,
 * the next Monday's event is picked automatically. If Luma can't be reached or nothing is scheduled,
 * the buttons fall back to the calendar page, which always works.
 *
 * Note: Luma's calendar listing (api.lu.ma/calendar/get-items) is the one its own calendar page uses,
 * not a documented public API. That's why there is always a fallback.
 */
export const CALENDAR_ID = 'cal-eRJkXgTF5a7LbsN';
export const CALENDAR_URL = 'https://luma.com/aynafocusgroup';
const LIST_URL = `https://api.lu.ma/calendar/get-items?calendar_api_id=${CALENDAR_ID}&period=future&pagination_limit=20`;
const WEEKLY = /weekly focus group/i;

/** The first weekly focus group that hasn't ended, from Luma's get-items reply. Exported for tests. */
export function pickNext(reply, now = Date.now()) {
  const events = (Array.isArray(reply?.entries) ? reply.entries : [])
    .map((e) => e?.event)
    .filter((ev) => ev && ev.api_id && ev.url && WEEKLY.test(String(ev.name || '')))
    .filter((ev) => Date.parse(ev.end_at || ev.start_at) > now)
    .sort((a, b) => Date.parse(a.start_at) - Date.parse(b.start_at));
  const ev = events[0];
  if (!ev || !/^[a-z0-9-]+$/i.test(ev.url)) return null;
  return { url: `https://luma.com/${ev.url}`, eventId: ev.api_id, name: String(ev.name), startAt: ev.start_at, endAt: ev.end_at || null };
}

export default async function handler(req, res, { fetchImpl = fetch } = {}) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'method_not_allowed' });
  // The iPhone app (capacitor://localhost) can read this too.
  res.setHeader('Access-Control-Allow-Origin', '*');
  let next = null;
  let reason = '';
  try {
    const r = await fetchImpl(LIST_URL, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(6000) });
    if (r.ok) { next = pickNext(await r.json()); if (!next) reason = 'no upcoming weekly group'; }
    else reason = `luma ${r.status}`;
  } catch (e) {
    reason = `luma ${String(e?.name || 'error')}`;
  }
  if (reason) console.error('[focus-group]', reason);
  // Cached at the edge for 10 minutes, so Luma sees a handful of requests an hour at most.
  res.setHeader('Cache-Control', next ? 'public, s-maxage=600, stale-while-revalidate=3600' : 'public, s-maxage=60');
  // `reason` only says why the calendar link is used (a status code), nothing about anyone.
  return res.status(200).json(next || { url: CALENDAR_URL, fallback: true, reason });
}
