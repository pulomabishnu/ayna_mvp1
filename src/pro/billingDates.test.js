import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PRO_PRICES, PRO_TRIAL_DAYS, renewalDate, PRO_PAID_TERM_START_AT } from '../../api/_pro.js';
import { PLANS, TRIAL_DAYS, YEARLY_SAVING, planCopy } from './plans.js';

const html = readFileSync(new URL('../../public/pro.html', import.meta.url), 'utf8');
const plain = readFileSync(new URL('../../public/pro-pay.js', import.meta.url), 'utf8');

// Nov 28 (founder: "keep pricing exact same as app"): $89.99/year, $8.99/month, 14 days free, on every surface.
describe('website pricing matches the app', () => {
  it('server, website and /pro page agree on prices and the trial', () => {
    expect(PRO_PRICES.year.amount).toBe(8999);
    expect(PRO_PRICES.month.amount).toBe(899);
    expect(PRO_TRIAL_DAYS).toBe(14);
    expect(TRIAL_DAYS).toBe(14);
    expect(PLANS.map((p) => [p.id, p.price])).toEqual([['year', '$89.99'], ['month', '$8.99']]);
    expect(YEARLY_SAVING).toBe(16);
    expect(html).toContain('$89.99');
    expect(html).toContain('$8.99');
    expect(html).toContain('Start 14-day free trial');
    expect(plain).toContain("{ month: '$8.99', year: '$89.99' }");
  });
  it('no Early Access discount or February 2027 term is left on the website', () => {
    for (const text of [html, plain, JSON.stringify(PLANS)]) {
      expect(text).not.toMatch(/\$45\b|\$4\.99|\$90\b|50% off|Early Access|February 1, 2027|Feb 1, 2027/);
    }
  });
  it('button and fine print: trial when unused, the price when used', () => {
    expect(planCopy('year', true)).toEqual({ cta: 'Start 14-day free trial', fine: '14 days free, then $89.99/year. Renews automatically unless you cancel before the trial ends. Cancel anytime on your ayna Pro page.' });
    expect(planCopy('month', false).cta).toBe('Subscribe · $8.99/month');
  });
  it('Early Access buyers keep their renewal dates (legacy subscriptions)', () => {
    expect(new Date(renewalDate(PRO_PAID_TERM_START_AT, 'year') * 1000).toISOString()).toBe('2028-02-01T05:00:00.000Z');
  });
});
