import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

const intro = { paymentMode: 'freeTrial', periodUnit: 'week', periodValue: 2, periodCount: 1, displayPrice: '$0.00' };
vi.mock('../../pro/appleIap.js', async (orig) => {
  const real = await orig();
  return {
    ...real,
    useAppleProducts: () => ({ status: 'ready', products: {
      year: { id: 'y', plan: 'year', price: 89.99, displayPrice: '$89.99', periodUnit: 'year', periodValue: 1, intro, introEligible: true },
      month: { id: 'm', plan: 'month', price: 8.99, displayPrice: '$8.99', periodUnit: 'month', periodValue: 1, intro, introEligible: true },
    } }),
  };
});

describe('Apple paywall free trial (Nov 27)', async () => {
  const { default: ApplePaywallSheet } = await import('./ApplePaywallSheet.jsx');
  it('Dec 15: button says the free trial; the plan card keeps the billed price biggest (3.1.2(c)); terms line and states price, renewal and how to cancel', () => {
    const html = renderToStaticMarkup(<ApplePaywallSheet titleId="t" onClose={() => {}} />).replace(/<!-- -->/g, '');
    expect(html).toContain('>Start my 14-day free trial</button>');
    expect(html).toContain('<s aria-label="$107.88 if paid monthly">$107.88</s><b>$89.99/year</b>'); // Dec 15: Puloma's slash-out price
    const terms = html;
    expect(terms).toContain('14 days free, then $89.99/year');
    expect(html).toContain('How the free trial works');
    expect(html).toContain('We send you a reminder');
    expect(terms).toContain('Renews automatically');
    expect(terms).toContain('Cancel anytime in Settings › Subscriptions');
    expect(html).not.toContain('No card');
    expect(html).toContain('Apple Health trends in your matches');
    expect(html).not.toContain('Patterns over time');
  });
});
