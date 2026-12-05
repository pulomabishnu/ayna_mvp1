// @vitest-environment jsdom
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('../../utils/supabaseClient', () => ({ getSupabaseClient: () => ({ auth: { getSession: async () => ({ data: { session: { access_token: 'test' } } }) } }) }));
import GiftBoxAdminPage from './GiftBoxAdminPage.jsx';

const P1 = '11111111-1111-4111-8111-111111111111';
const P2 = '22222222-2222-4222-8222-222222222222';
const order = (over = {}) => ({
  id: 'o1', kind: 'winner', placed_by: 'Alyssa Daniel', status: 'new', created_at: '2026-12-01T00:00:00Z',
  items: [{ id: P1, brand: 'NEOM', name: 'Calm Duo', qty: 1, priceCents: 2400 }, { id: P2, brand: 'B', name: 'Serum', qty: 1, priceCents: 4000 }],
  removed_items: [], total_cents: 6400, budget_cents: 25000, ship_name: 'Alyssa Daniel', ship_email: 'alyssa@example.com',
  address_line1: '1 St', city: 'NY', state: 'NY', postal_code: '10026', swap_status: 'none', ...over,
});

let root; let host; let posts; let data;
const buttons = (text) => [...document.body.querySelectorAll('button')].filter((b) => b.textContent === text);

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  posts = [];
  data = { products: [{ id: P1, name: 'Calm Duo', price_cents: 2400, max_per_order: 1, is_active: true, sort_order: 0 }], links: [], orders: [order()], sheetUrl: '', sync: { ok: true } };
  vi.stubGlobal('fetch', vi.fn(async (url, opts = {}) => {
    if (opts.method === 'POST') { posts.push(JSON.parse(opts.body)); return { ok: true, json: async () => ({ ok: true, removed: 1, emailed: true }) }; }
    return { ok: true, json: async () => data };
  }));
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  vi.spyOn(window, 'alert').mockImplementation(() => {});
  host = document.createElement('div'); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

async function mount() {
  await act(async () => root.render(<GiftBoxAdminPage user={{ id: 'a' }} authLoading={false} onSignIn={() => {}} />));
  await act(async () => { await new Promise((r) => setTimeout(r, 0)); });
}

describe('/admin/gift "Don\'t have it"', () => {
  it('shows a button per item on open orders, confirms, and sends remove_item', async () => {
    await mount();
    const btns = buttons('Don’t have it');
    expect(btns).toHaveLength(2);
    await act(async () => btns[0].click());
    expect(window.confirm.mock.calls[0][0]).toContain('email alyssa@example.com');
    expect(posts).toEqual([{ action: 'remove_item', id: 'o1', productIds: [P1], notify: true }]);
    expect(window.alert.mock.calls[0][0]).toContain('Emailed alyssa@example.com');
  });
  it('can take it off without emailing', async () => {
    await mount();
    const box = [...document.body.querySelectorAll('input[type=checkbox]')].find((c) => c.parentElement.textContent.includes('Don’t have it'));
    await act(async () => box.click());
    await act(async () => buttons('Don’t have it')[0].click());
    expect(posts[0].notify).toBe(false);
  });
  it('no button once shipped; removed items and the winner\'s answer are shown', async () => {
    data.orders = [order({ status: 'shipped', removed_items: [{ id: 'x', brand: 'C', name: 'Cream', qty: 1, priceCents: 3000, reason: 'sold_out' }], swap_status: 'kept' })];
    await mount();
    expect(buttons('Don’t have it')).toHaveLength(0);
    expect(document.body.textContent).toContain('Sold out');
    expect(document.body.textContent).toContain('The winner is ok without it');
  });
});
