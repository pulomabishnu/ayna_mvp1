/**
 * Google / Apple sign-in leaves the page and comes back on /auth/callback.
 * Remember the page she signed in from so she lands back on it (Dec 2: signing
 * in from a page dropped her on the home page). Same-origin paths only; the
 * landing, the callback pages and the quiz are not returned to (those flows
 * already pick where to go).
 */
const KEY = 'ayna_auth_return_path';
const MAX_AGE_MS = 30 * 60 * 1000;
const SKIP = [/^\/$/, /^\/auth\//, /^\/confirmed\/?$/, /^\/mobile-preview/, /^\/quiz/];

export function safeReturnPath(p) {
  if (typeof p !== 'string' || !p || p.length > 500) return null;
  if (!p.startsWith('/') || p.startsWith('//') || p.startsWith('/\\')) return null;
  const path = p.split(/[?#]/)[0];
  if (SKIP.some((re) => re.test(path))) return null;
  return p;
}

export function rememberAuthReturnPath(win = globalThis.window, now = Date.now()) {
  try {
    const path = safeReturnPath(`${win.location.pathname}${win.location.search}`);
    if (path) win.sessionStorage.setItem(KEY, JSON.stringify({ path, at: now }));
    else win.sessionStorage.removeItem(KEY);
    return path;
  } catch { return null; }
}

/** Read once and clear. */
export function takeAuthReturnPath(win = globalThis.window, now = Date.now()) {
  try {
    const saved = JSON.parse(win.sessionStorage.getItem(KEY) || 'null');
    win.sessionStorage.removeItem(KEY);
    if (!saved || !(now - Number(saved.at || 0) < MAX_AGE_MS)) return null;
    return safeReturnPath(saved.path);
  } catch { return null; }
}
