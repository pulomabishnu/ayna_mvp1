import { describe, it, expect, vi, afterEach } from 'vitest';

vi.mock('../utils/authToken.js', () => {
  let n = 0;
  return { getAccessToken: vi.fn(async ({ forceRefresh } = {}) => (forceRefresh ? `fresh${++n}` : 'stale')) };
});

import { authFetch } from './auth.js';

describe('authFetch', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('sends a current token and retries once with a refreshed one after a 401', async () => {
    const seen = [];
    vi.stubGlobal('fetch', vi.fn(async (_u, init) => { const a = new Headers(init.headers).get('Authorization'); seen.push(a); return { status: a === 'Bearer stale' ? 401 : 200 }; }));
    const res = await authFetch('/api/partner-studio', {});
    expect(res.status).toBe(200);
    expect(seen).toEqual(['Bearer stale', 'Bearer fresh1']);
  });

  it('leaves other sites alone', async () => {
    const f = vi.fn(async () => ({ status: 200 }));
    vi.stubGlobal('fetch', f);
    await authFetch('https://example.com/x', { headers: {} });
    expect(new Headers(f.mock.calls[0][1].headers).get('Authorization')).toBeNull();
  });
});
