// @vitest-environment jsdom
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, afterEach, describe, it, expect, vi } from 'vitest';

// Dec 29: one shopper's searches kept re-running every ~6 seconds behind an open product page
// (App.jsx keeps the shop mounted but hidden) and used up the hourly AI search limit.
const { search } = vi.hoisted(() => ({ search: vi.fn() }));
vi.mock('../utils/fetchSearchSuggestions', () => ({ fetchSearchSuggestions: search }));
vi.mock('../utils/fetchDsldProducts', () => ({ fetchDsldProducts: async () => [] }));
vi.mock('../utils/resolveProductImage', async (orig) => ({ ...(await orig()), resolveProductImage: async () => '' }));
import Discovery from './Discovery';

let root, host, n, delay;
const noop = () => {};
const none = {}; // one shared object: a new {} per render would re-filter the grid forever
const noIds = [];
const rounds = () => search.mock.calls.filter(([a]) => a.source === 'discovery_live').length;
const button = (text) => [...host.querySelectorAll('button')].find((b) => b.textContent.trim() === text);
const settle = async (ms = 400) => { await act(async () => { await new Promise((r) => setTimeout(r, ms)); }); };
const show = async (active) => {
  await act(async () => root.render(
    <Discovery active={active} initialSearch="elitone" aynaReviews={none} savedProducts={none} recommendedProductIds={noIds} trackedProducts={none} toggleTrackProduct={noop} myProducts={none} onToggleProduct={noop}
      joinedWaitlists={none} toggleJoinWaitlist={noop} omittedProducts={none} toggleOmitProduct={noop} setCurrentView={noop} onOpenProduct={noop} inExplore lockType initialType="products" />
  ));
};

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  window.scrollTo = noop;
  globalThis.IntersectionObserver ??= class { observe() {} unobserve() {} disconnect() {} };
  globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} };
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 503, json: async () => ({}) })));
  n = 0; delay = 20;
  search.mockReset();
  // Every round finds one new product, so nothing but the round budget stops the loop.
  search.mockImplementation(async () => {
    await new Promise((r) => setTimeout(r, delay));
    n += 1;
    return { suggestions: [{ id: `ai-${n}`, name: `Elitone test find ${n}`, brand: `Brand ${n}`, category: 'pelvic-floor', summary: 'x', tags: [] }] };
  });
  host = document.createElement('div'); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });

describe('automatic AI search rounds', () => {
  it('runs 3 by itself, then waits for "Load more"', async () => {
    await show(true);
    await vi.waitFor(async () => { await settle(50); expect(rounds()).toBeGreaterThan(0); }, { timeout: 15000 });
    await settle(1500);
    expect(rounds()).toBe(3);
    await act(async () => button('Load more').click());
    await settle(1500);
    expect(rounds()).toBe(6);
  }, 30000);

  it('starts none while the shop is hidden behind a product page, and resumes on return', async () => {
    delay = 400;
    await show(true);
    await vi.waitFor(async () => { await settle(20); expect(rounds()).toBe(1); }, { timeout: 15000, interval: 20 });
    await show(false);
    await settle(1500);
    expect(rounds()).toBe(1); // the one already on its way finishes; no new ones start
    await show(true);
    await settle(2500);
    expect(rounds()).toBe(3);
  }, 30000);
});
