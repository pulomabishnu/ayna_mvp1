/** Is the signed-in account on a brand's Brand Studio? (see BrandStudioNudge) */
import { apiUrl } from './apiUrl';
import { getAccessToken } from './authToken';

export const BRAND_STUDIO_URL = 'https://www.aynahealth.co/brand-studio';
export const hiddenKey = (id) => `ayna_bs_nudge_hidden:${id}`;
const memberKey = (id) => `ayna_bs_member:${id}`;

export const read = (store, key) => { try { return store.getItem(key); } catch { return null; } };
export const write = (store, key, val) => { try { store.setItem(key, val); } catch { /* private mode */ } };

/** Is the signed-in account a brand member? Cached for this browser session. */
export async function checkBrandMember(userId, { fetchImpl = fetch, token } = {}) {
  const cached = read(window.sessionStorage, memberKey(userId));
  if (cached === '1' || cached === '0') return cached === '1';
  const t = token || (await getAccessToken().catch(() => null));
  if (!t) return false;
  try {
    const res = await fetchImpl(apiUrl('/api/brand-studio-account'), { headers: { Authorization: `Bearer ${t}` } });
    if (!res.ok) return false;
    const member = Boolean((await res.json())?.member);
    write(window.sessionStorage, memberKey(userId), member ? '1' : '0');
    return member;
  } catch {
    return false;
  }
}
