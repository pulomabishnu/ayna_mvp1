import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';

vi.mock('../utils/journeyStep.js', () => ({ countJourneyStep: vi.fn() }));
const { default: ForBrands, SIGN_IN_URL, DEMO_URL, DEMO_EMBED_URL } = await import('./ForBrands.jsx');

describe('For brands page', () => {
  const html = renderToStaticMarkup(<ForBrands />);

  it('leads with Book your free demo, plus Email us and Sign in', () => {
    expect(html).toContain('Book your free demo');
    expect(html).toContain('See what it does');
    expect(html).toContain('/for-brands/overview.webp');
    expect(html).toContain('href="/contact?reason=Partnerships"');
    expect(html).not.toContain('early access');
    expect(html).toContain(`href="${SIGN_IN_URL}"`);
    expect(html).toContain('Already a partner?');
  });

  it('shows the booking calendar on the page, weekdays 1 to 4 PM ET', () => {
    expect(DEMO_EMBED_URL).toBe(`${DEMO_URL}?gv=true`);
    expect(html).toContain('<iframe');
    expect(html).toContain('Weekdays, 1 to 4 PM ET');
    expect(DEMO_URL).toMatch(/^https:\/\/calendar\.google\.com\/calendar\/appointments\/schedules\//);
  });

  it('shows no price or early access (plans are set on the call) and labels the dashboard as example data', () => {
    expect(html).not.toContain('$39');
    expect(html).toContain('Example data');
    expect(html).toContain('beta');
  });

  it('lets the calendar load: the site CSP allows Google Calendar frames', () => {
    const vercel = readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8');
    expect(vercel).toMatch(/frame-src [^;]*https:\/\/calendar\.google\.com/);
    expect(vercel).toContain('"destination": "/for-brands.html"');
  });
});
