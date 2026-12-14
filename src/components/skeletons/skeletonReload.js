// One automatic reload per minute per tab when a page's code never arrives (Dec 14, AYNA-390).
export const RELOAD_KEY = 'ayna_skeleton_reload_at';
export function shouldAutoReload(now = Date.now(), store = typeof sessionStorage !== 'undefined' ? sessionStorage : null) {
  try {
    const last = Number(store?.getItem(RELOAD_KEY) || 0);
    if (last && now - last < 60000) return false;
    store?.setItem(RELOAD_KEY, String(now));
    return true;
  } catch { return false; }
}
