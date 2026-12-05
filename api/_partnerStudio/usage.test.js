import { describe, it, expect, vi } from 'vitest';
import { visitEvent, visitorCode, recordVisit, usageOn } from './usage.js';

const prod = { VERCEL_ENV: 'production', VITE_PUBLIC_POSTHOG_KEY: 'phc_test' };

describe('brand studio usage', () => {
  it('never sends the user id or an email, only a one-way code', () => {
    const e = visitEvent({ userId: 'user-123', brand: 'Rael', viewer: 'brand', now: new Date('2026-12-05T10:20:00Z') });
    const s = JSON.stringify(e);
    expect(s).not.toContain('user-123');
    expect(e.properties.distinct_id).toBe(visitorCode('user-123'));
    expect(e.properties.distinct_id).toMatch(/^bs_[0-9a-f]{16}$/);
    expect(e.properties).toMatchObject({ brand: 'Rael', viewer: 'brand', $process_person_profile: false, $geoip_disable: true });
  });

  it('dedupes reloads within the same hour', () => {
    const a = visitEvent({ userId: 'u', brand: 'Rael', viewer: 'brand', now: new Date('2026-12-05T10:01:00Z') });
    const b = visitEvent({ userId: 'u', brand: 'Rael', viewer: 'brand', now: new Date('2026-12-05T10:59:00Z') });
    const c = visitEvent({ userId: 'u', brand: 'Rael', viewer: 'brand', now: new Date('2026-12-05T11:00:00Z') });
    expect(a.properties.$insert_id).toBe(b.properties.$insert_id);
    expect(a.properties.$insert_id).not.toBe(c.properties.$insert_id);
  });

  it('only reports from production and can be turned off', () => {
    expect(usageOn(prod)).toBe(true);
    expect(usageOn({ ...prod, VERCEL_ENV: 'preview' })).toBe(false);
    expect(usageOn({ ...prod, BRAND_STUDIO_USAGE: '0' })).toBe(false);
    expect(usageOn({ VERCEL_ENV: 'production' })).toBe(false);
  });

  it('posts to PostHog and swallows failures', async () => {
    const ok = vi.fn().mockResolvedValue({ ok: true });
    expect(await recordVisit({ userId: 'u', brand: 'Rael', viewer: 'brand' }, { env: prod, fetchImpl: ok })).toBe(true);
    const body = JSON.parse(ok.mock.calls[0][1].body);
    expect(ok.mock.calls[0][0]).toBe('https://us.i.posthog.com/capture/');
    expect(body).toMatchObject({ api_key: 'phc_test', event: 'brand_studio_visit' });
    const bad = vi.fn().mockRejectedValue(new Error('down'));
    expect(await recordVisit({ userId: 'u', brand: 'Rael', viewer: 'brand' }, { env: prod, fetchImpl: bad })).toBe(false);
    expect(await recordVisit({ userId: 'u', brand: 'Rael', viewer: 'brand' }, { env: { ...prod, VERCEL_ENV: 'preview' }, fetchImpl: ok })).toBe(false);
  });
});
