import posthog from 'posthog-js';

/* Dec 5 (founder): the website's focus group links open the Luma calendar, which lists every
   upcoming Monday session. (Picking this week's event automatically needs Luma Plus, which we
   don't have, so the calendar page it is.) */
export const FOCUS_GROUP_URL = 'https://luma.com/aynafocusgroup';

/** Which link was clicked (only sent when the visitor has analytics on). */
export function trackFocusGroupClick(location) {
  try { posthog.capture('focus_group_clicked', { location }); } catch { /* analytics never blocks */ }
}
