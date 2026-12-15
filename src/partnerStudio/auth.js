/** Supabase keeps the session in localStorage on this origin (the main site's sign-in). */
export function accessTokenFromBrowser() {
  for (const store of [window.localStorage, window.sessionStorage]) {
    try {
      for (let i = 0; i < store.length; i += 1) {
        const key = store.key(i);
        if (!key || !/auth-token/i.test(key)) continue;
        let parsed;
        try { parsed = JSON.parse(store.getItem(key)); } catch { continue; }
        const t = parsed?.access_token || parsed?.session?.access_token || parsed?.currentSession?.access_token;
        if (typeof t === 'string' && t.split('.').length === 3) return t;
      }
    } catch { /* storage blocked */ }
  }
  return null;
}

export function readLocal(key) {
  try { return JSON.parse(window.localStorage.getItem(key) || '{}'); } catch { return {}; }
}
export function writeLocal(key, val) {
  try { window.localStorage.setItem(key, JSON.stringify(val)); } catch { /* private mode */ }
}

/**
 * Every Brand Studio request goes through here (founder, Dec 14: sign-in was glitching).
 * The token saved in the browser expires after about an hour. Reading it raw sent an
 * expired token after a break, so the page showed the sign-in screen, and live numbers,
 * messages and edits failed, while she was still signed in. This asks Supabase for a
 * current token (it refreshes an expired one), and on a 401 refreshes once and retries.
 * Only /api/ requests on this site get a token; anything else is passed through.
 */
export async function authFetch(url, init = {}) {
  const local = typeof url === 'string' && url.startsWith('/api/');
  if (!local) return fetch(url, init);
  const { getAccessToken } = await import('../utils/authToken.js');
  const send = (token) => {
    const headers = new Headers(init.headers || {});
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return fetch(url, { ...init, headers });
  };
  const first = (await getAccessToken().catch(() => null)) || accessTokenFromBrowser();
  const res = await send(first);
  if (res.status !== 401) return res;
  const next = await getAccessToken({ forceRefresh: true }).catch(() => null);
  if (!next || next === first) return res;
  return send(next);
}
