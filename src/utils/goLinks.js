/**
 * Tracked links for emails (Puloma, PR #207, Dec 23; founder: "make sure every CTA is being tracked in posthog").
 * Link format: https://www.aynahealth.co/?go=<target>&utm_source=email&utm_campaign=<email name>
 * (the home page always loads the site, so no hosting rewrite is needed). /go/<target> also works if a rewrite
 * for it is ever added in vercel.json. Either one loads the site so the visit (with its UTMs) is
 * recorded like any other, counts the anonymous step go_<target> (journeyStep.js: no cookie, account or id, so
 * it counts everyone, even people who never answered the analytics question), then forwards to the real place.
 * Only the targets below are allowed, so this can't be used to send people to other sites.
 */
export const GO_TARGETS = Object.freeze({
  appstore: 'https://apps.apple.com/us/app/ayna-health/id6811648781',
  review: 'https://apps.apple.com/us/app/ayna-health/id6811648781?action=write-review',
  focusgroup: 'https://luma.com/aynafocusgroup',
  wefunder: 'https://wefunder.com/ayna',
});
export const GO_HOME = 'https://www.aynahealth.co/';

/** { key, step, dest } for /?go=<target> or /go/<target>; an unknown target goes home with no step. null otherwise. */
export function goLink(pathname, search = '') {
  const path = String(pathname || '');
  let target = null;
  const m = path.match(/^\/go\/([a-z-]+)\/?$/);
  if (m) target = m[1];
  else if (path === '/' || path === '') {
    try { target = new URLSearchParams(String(search || '')).get('go'); } catch { target = null; }
    if (target == null) return null;
  } else return null;
  const key = Object.hasOwn(GO_TARGETS, target) ? target : null;
  return { key, step: key ? `go_${key}` : null, dest: key ? GO_TARGETS[key] : GO_HOME };
}
