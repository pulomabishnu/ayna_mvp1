/* global process */
import { describe, it, expect, vi } from 'vitest';

const runDailyTotals = vi.fn(async () => ({ from: '2026-12-03', to: '2026-12-03', steps: 4, sent: 5 }));
vi.mock('./analytics-daily.js', () => ({ runDailyTotals }));
vi.mock('./_llm.js', () => ({ callWithFallback: async () => ({ text: 'OK', provider: 'x' }), parseProviderOrder: () => ['anthropic'], providerConfigured: () => true }));
const { default: handler } = await import('./status.js');
const res = () => ({ statusCode: 200, body: null, setHeader() {}, status(c) { this.statusCode = c; return this; }, json(b) { this.body = b; return this; } });

describe('the daily status cron also sends the daily totals', () => {
  it('runs them on the cron call and reports the result', async () => {
    process.env.CRON_SECRET = 's';
    const r = res(); await handler({ method: 'GET', headers: { authorization: 'Bearer s' } }, r);
    expect(runDailyTotals).toHaveBeenCalledTimes(1);
    expect(r.body.dailyTotals).toMatchObject({ sent: 5 });
  });
  it('not on a public status check', async () => {
    runDailyTotals.mockClear();
    const r = res(); await handler({ method: 'GET', headers: {} }, r);
    expect(runDailyTotals).not.toHaveBeenCalled();
  });
  it('a failure never fails the health check itself', async () => {
    runDailyTotals.mockRejectedValueOnce(new Error('posthog down'));
    const r = res(); await handler({ method: 'GET', headers: { authorization: 'Bearer s' } }, r);
    expect(r.body.dailyTotals).toEqual({ error: 'failed' });
  });
});
