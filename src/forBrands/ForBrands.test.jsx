import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';

vi.mock('../utils/journeyStep.js', () => ({ countJourneyStep: vi.fn() }));
const { default: ForBrands, APPLY_URL, SIGN_IN_URL, DEMO_URL, DEMO_EMBED_URL } = await import('./ForBrands.jsx');

describe('For brands page', () => {
  const html = renderToStaticMarkup(<ForBrands />);

  it('leads with Book a free demo and keeps Apply and Sign in one tap away', () => {
    expect(html).toContain('Book a free demo');
    expect(html).toContain(`href="${APPLY_URL}"`);
    expect(html).toContain(`href="${SIGN_IN_URL}"`);
    expect(html).toContain('Already a partner?');
  });

  it('shows the booking calendar on the page, weekdays 1 to 4 PM ET', () => {
    expect(DEMO_EMBED_URL).toBe(`${DEMO_URL}?gv=true`);
    expect(html).toContain('<iframe');
    expect(html).toContain('Weekdays, 1 to 4 PM ET');
    expect(DEMO_URL).toMatch(/^https:\/\/calendar\.google\.com\/calendar\/appointments\/schedules\//);
  });

  it('states the price and labels the dashboard as example data', () => {
    expect(html).toContain('Free during early access.');
    expect(html).toContain('$39 a month');
    expect(html).toContain('Example data');
  });

  it('lets the calendar load: the site CSP allows Google Calendar frames', () => {
    const vercel = readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8');
    expect(vercel).toMatch(/frame-src [^;]*https:\/\/calendar\.google\.com/);
    expect(vercel).toContain('"destination": "/for-brands.html"');
  });
});
