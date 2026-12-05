import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockReq, mockRes, mockSupabase } from './_test-helpers.js';

vi.mock('./_usageLimit.js', () => ({ verifyUser: vi.fn() }));
vi.mock('./_campaign.js', async (orig) => ({ ...(await orig()), getServiceClient: vi.fn() }));
vi.mock('./_giftboxSheet.js', async (orig) => ({ ...(await orig()), syncFromSheet: vi.fn(async () => ({ ok: true })) }));
const { verifyUser } = await import('./_usageLimit.js');
const { getServiceClient } = await import('./_campaign.js');
const { default: shop } = await import('./giftbox.js');
const { default: adminHandler } = await import('./giftbox-admin.js');
const { default: sweepHandler } = await import('./giftbox-sweep.js');
const { outOfStockEmail, swapUrl } = await import('./_giftbox.js');
const { findSoldOut, removeItems } = await import('./_giftboxSwap.js');
const { rowsToProducts, fetchHqStatuses, isMissingColumn, parseCsv } = await import('./_giftboxSheet.js');

const SWAP = 'SwApToKeN_abcdefghijklmn';
const ORDER_ID = '22222222-2222-4222-8222-222222222222';
const P1 = '11111111-1111-4111-8111-111111111111';
const P2 = '33333333-3333-4333-8333-333333333333';
const ADMIN = { id: 'a', email: 'team@aynahealth.co', email_confirmed_at: '2026-10-01T00:00:00Z' };
const ITEM1 = { id: P1, brand: 'NEOM', name: 'Calm Duo', qty: 1, priceCents: 2400 };
const ITEM2 = { id: P2, brand: 'B', name: 'Serum', qty: 1, priceCents: 4000 };
const ORDER = {
  id: ORDER_ID, status: 'new', ship_name: 'Alyssa Daniel', ship_email: 'alyssa@example.com', placed_by: 'Alyssa Daniel',
  items: [ITEM2], removed_items: [{ ...ITEM1, reason: 'manual' }], total_cents: 4000, budget_cents: 25000,
  swap_token: SWAP, swap_status: 'waiting', swap_credit_cents: 2400,
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
  vi.stubEnv('ADMIN_EMAILS', 'team@aynahealth.co');
  vi.stubEnv('CAMPAIGN_TEAM_EMAIL', '');
  vi.stubEnv('RESEND_API_KEY', '');
  vi.stubEnv('GIFTBOX_CC_EMAILS', undefined);
});

describe('out-of-stock email', () => {
  it('says what ran out, the room left, and links both answers to the swap page', () => {
    const m = outOfStockEmail({ name: 'Alyssa Daniel', removed: [ITEM1], roomCents: 7400, budgetCents: 25000, token: SWAP });
    expect(m.subject).toBe('One of your ayna picks ran out');
    expect(m.text).toContain('Hi Alyssa.');
    expect(m.text).toContain('You have $74 left of your $250 to pick something else.');
    expect(m.html).toContain('line-through');
    expect(m.html).toContain(swapUrl(SWAP));
    expect(m.html).toContain(`${swapUrl(SWAP)}?ok=1`);
    expect(m.html).toContain('Pick something else');
    expect(m.html).toContain("I'm ok, ship the rest");
  });
  it('escapes names and handles several items and admin orders (no limit)', () => {
    const m = outOfStockEmail({ name: '<b>A</b>', removed: [{ ...ITEM1, name: '<script>' }, ITEM2], roomCents: 6400, budgetCents: null, token: SWAP });
    expect(m.subject).toBe('Some of your ayna picks ran out');
    expect(m.html).not.toContain('<script>');
    expect(m.html).not.toContain('<b>A</b>');
    expect(m.text).toContain('You have $64 to pick something else.');
  });
});

describe('sold-out detection (Reselling HQ)', () => {
  const statuses = new Map([['ITEM-1', 'Sold'], ['ITEM-2', 'Given away'], ['ITEM-3', 'On hold'], ['ITEM-4', 'Listed']]);
  const products = [{ id: 'a', hq_id: 'ITEM-1' }, { id: 'b', hq_id: 'ITEM-2' }, { id: 'c', hq_id: 'ITEM-3' }, { id: 'd', hq_id: 'ITEM-4' }, { id: 'e', hq_id: null }];
  it('only "Sold" counts, never "Given away" or "On hold" (that is how gift box items themselves are tracked)', () => {
    const orders = [{ id: 'o1', status: 'new', items: [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }, { id: 'e' }] }];
    expect(findSoldOut(orders, products, statuses)).toEqual([{ orderId: 'o1', productIds: ['a'] }]);
  });
  it('only open orders (new / preparing)', () => {
    const orders = ['new', 'preparing', 'shipped', 'delivered', 'canceled'].map((status, i) => ({ id: `o${i}`, status, items: [{ id: 'a' }] }));
    expect(findSoldOut(orders, products, statuses).map((x) => x.orderId)).toEqual(['o0', 'o1']);
  });
});

describe('sheet: hq_id and the hq_link tab', () => {
  it('reads hq_id from the gift box sheet', () => {
    const { products } = rowsToProducts(parseCsv('id,name,value,show,hq_id\nx,Serum,20,yes,ITEM-082\ny,Cream,10,yes,'));
    expect(products.map((p) => p.hq_id)).toEqual(['ITEM-082', null]);
  });
  it('reads Item ID → Item status from hq_link', async () => {
    const csv = '"Item ID","Item title","Item status"\n"ITEM-005","Gloss","Sold"\n"ITEM-021","Brush","Given away"\n';
    const r = await fetchHqStatuses({ fetchImpl: async () => ({ ok: true, text: async () => csv }) });
    expect(r.ok).toBe(true);
    expect(r.statuses.get('ITEM-005')).toBe('Sold');
    expect(r.statuses.get('ITEM-021')).toBe('Given away');
    expect((await fetchHqStatuses({ fetchImpl: async () => ({ ok: true, text: async () => '<!doctype html>' }) })).ok).toBe(false);
  });
  it('knows a missing column error', () => {
    expect(isMissingColumn({ code: 'PGRST204', message: "Could not find the 'hq_id' column of 'giftbox_products'" }, 'hq_id')).toBe(true);
    expect(isMissingColumn({ code: '23505', message: 'duplicate key' }, 'hq_id')).toBe(false);
  });
});

describe('removeItems', () => {
  it('takes each item off in the database, then sends one email with cc and records it', async () => {
    const db = mockSupabase({ rpcResults: {
      giftbox_remove_item: (args) => ({ data: { ok: true, removed: args.p_product === P1 ? ITEM1 : ITEM2, roomCents: 7400, order: { ...ORDER, swap_token: SWAP } }, error: null }),
    } });
    const sendImpl = vi.fn(async () => ({ ok: true }));
    const r = await removeItems(db, ORDER_ID, [P1], { reason: 'manual', by: 'team@aynahealth.co', sendImpl });
    expect(r.ok).toBe(true);
    expect(db.rpcCalls[0]).toMatchObject({ name: 'giftbox_remove_item', args: { p_order: ORDER_ID, p_product: P1, p_reason: 'manual', p_by: 'team@aynahealth.co' } });
    expect(db.rpcCalls[0].args.p_token).toMatch(/^[A-Za-z0-9_-]{24}$/);
    expect(sendImpl).toHaveBeenCalledTimes(1);
    const [to, message, opts] = sendImpl.mock.calls[0];
    expect(to).toBe('alyssa@example.com');
    expect(message.text).toContain(swapUrl(SWAP));
    expect(opts.cc).toEqual(['ameera@aynahealth.co', 'puloma@aynahealth.co', 'eliz@aynahealth.co']);
    expect(db.tableCalls.find((c) => c.table === 'giftbox_orders' && c.op === 'update').payload).toHaveProperty('swap_emailed_at');
  });
  it('no email when nothing came off, or notify is false', async () => {
    const sendImpl = vi.fn(async () => ({ ok: true }));
    const none = mockSupabase({ rpcResults: { giftbox_remove_item: { data: { ok: false, error: 'not_open' }, error: null } } });
    expect((await removeItems(none, ORDER_ID, [P1], { sendImpl })).ok).toBe(false);
    const some = mockSupabase({ rpcResults: { giftbox_remove_item: { data: { ok: true, removed: ITEM1, roomCents: 2400, order: ORDER }, error: null } } });
    await removeItems(some, ORDER_ID, [P1], { notify: false, sendImpl });
    expect(sendImpl).not.toHaveBeenCalled();
  });
});

describe('admin "Don\'t have it"', () => {
  const asAdmin = (db) => verifyUser.mockResolvedValue({ user: ADMIN, error: null, admin: db });
  it('rejects bad ids', async () => {
    asAdmin(mockSupabase());
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'remove_item', id: ORDER_ID, productIds: ['nope'] } }), res);
    expect(res.statusCode).toBe(400);
  });
  it('takes the item off and reports the email (emails off without RESEND_API_KEY)', async () => {
    const db = mockSupabase({ rpcResults: { giftbox_remove_item: { data: { ok: true, removed: ITEM1, roomCents: 2400, order: ORDER }, error: null } } });
    asAdmin(db);
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'remove_item', id: ORDER_ID, productIds: [P1] } }), res);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ ok: true, removed: 1, emailed: false, emailsOff: true });
    expect(db.rpcCalls[0].args.p_by).toBe('team@aynahealth.co');
  });
  it('a shipped order says so', async () => {
    asAdmin(mockSupabase({ rpcResults: { giftbox_remove_item: { data: { ok: false, error: 'not_open' }, error: null } } }));
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'remove_item', id: ORDER_ID, productIds: [P1] } }), res);
    expect(res.statusCode).toBe(409);
    expect(res.body.error).toBe('not_open');
  });
});

describe('winner swap page (api/giftbox?swap=)', () => {
  it('shows what is left, the room, and products without the one that ran out', async () => {
    getServiceClient.mockReturnValue(mockSupabase({ tableResults: {
      'giftbox_orders.select': { data: ORDER, error: null },
      'giftbox_products.select': { data: [
        { id: P1, brand: 'NEOM', name: 'Calm Duo', price_cents: 2400, max_per_order: 1, is_active: true },
        { id: P2, brand: 'B', name: 'Serum', price_cents: 4000, max_per_order: 1, is_active: true },
      ], error: null },
    } }));
    const res = mockRes();
    await shop(mockReq({ method: 'GET', query: { swap: SWAP }, headers: { authorization: '' } }), res);
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ mode: 'swap', firstName: 'Alyssa', roomCents: 21000, budgetCents: 25000 });
    expect(res.body.products.map((p) => p.id)).toEqual([P2]);
    expect(res.body.removed[0]).not.toHaveProperty('reason');
  });
  it('an answered link says so; an unknown one is 404', async () => {
    getServiceClient.mockReturnValue(mockSupabase({ tableResults: { 'giftbox_orders.select': { data: { ...ORDER, swap_status: 'kept' }, error: null } } }));
    let res = mockRes();
    await shop(mockReq({ method: 'GET', query: { swap: SWAP } }), res);
    expect(res.statusCode).toBe(410);
    expect(res.body.error).toBe('already_used');
    getServiceClient.mockReturnValue(mockSupabase({ tableResults: { 'giftbox_orders.select': { data: null, error: null } } }));
    res = mockRes();
    await shop(mockReq({ method: 'GET', query: { swap: SWAP } }), res);
    expect(res.statusCode).toBe(404);
  });
  it('"I\'m ok" goes to the database as keep, and a shipped order is closed', async () => {
    const db = mockSupabase({
      rpcResults: { giftbox_swap_checkout: { data: { ok: true, kept: true, items: [ITEM2] }, error: null } },
      tableResults: { 'giftbox_orders.select': { data: ORDER, error: null } },
    });
    getServiceClient.mockReturnValue(db);
    let res = mockRes();
    await shop(mockReq({ body: { swap: SWAP, keep: true, seen: 1 } }), res);
    expect(res.statusCode).toBe(200);
    expect(db.rpcCalls[0]).toEqual({ name: 'giftbox_swap_checkout', args: { p_token: SWAP, p_items: [], p_keep: true, p_seen: 1 } });
    getServiceClient.mockReturnValue(mockSupabase({ rpcResults: { giftbox_swap_checkout: { data: { ok: false, error: 'closed' }, error: null } } }));
    res = mockRes();
    await shop(mockReq({ body: { swap: SWAP, items: [{ id: P2, qty: 1 }] } }), res);
    expect(res.statusCode).toBe(410);
  });
  it('a pick needs a cart', async () => {
    getServiceClient.mockReturnValue(mockSupabase());
    const res = mockRes();
    await shop(mockReq({ body: { swap: SWAP, items: [] } }), res);
    expect(res.statusCode).toBe(400);
  });
});

describe('hourly sweep', () => {
  const HQ = '"Item ID","Item status"\n"ITEM-1","Sold"\n"ITEM-2","Given away"\n';
  const db = () => mockSupabase({
    rpcResults: { giftbox_remove_item: { data: { ok: true, removed: ITEM1, roomCents: 2400, order: ORDER }, error: null } },
    tableResults: {
      'giftbox_orders.select': { data: [{ id: ORDER_ID, status: 'preparing', items: [ITEM1, ITEM2], ship_name: 'Alyssa Daniel' }], error: null },
      'giftbox_products.select': { data: [{ id: P1, hq_id: 'ITEM-1', brand: 'NEOM', name: 'Calm Duo' }, { id: P2, hq_id: 'ITEM-2' }], error: null },
    },
  });
  beforeEach(() => {
    vi.stubEnv('CRON_SECRET', 'cron-secret');
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, text: async () => HQ })));
  });
  it('needs the cron secret', async () => {
    getServiceClient.mockReturnValue(db());
    const res = mockRes();
    await sweepHandler(mockReq({ method: 'GET', headers: { authorization: 'Bearer wrong' } }), res);
    expect(res.statusCode).toBe(401);
  });
  it('is a dry run until GIFTBOX_AUTO_SOLD_OUT=1', async () => {
    const d = db();
    getServiceClient.mockReturnValue(d);
    const res = mockRes();
    await sweepHandler(mockReq({ method: 'GET', headers: { authorization: 'Bearer cron-secret' } }), res);
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true, dryRun: true, wouldRemove: [{ orderId: ORDER_ID, shipName: 'Alyssa Daniel', items: ['NEOM · Calm Duo'] }] });
    expect(d.rpcCalls).toHaveLength(0);
  });
  it('takes sold-out items off when switched on', async () => {
    vi.stubEnv('GIFTBOX_AUTO_SOLD_OUT', '1');
    const d = db();
    getServiceClient.mockReturnValue(d);
    const res = mockRes();
    await sweepHandler(mockReq({ method: 'GET', headers: { authorization: 'Bearer cron-secret' } }), res);
    expect(res.statusCode).toBe(200);
    expect(res.body.dryRun).toBe(false);
    expect(d.rpcCalls).toHaveLength(1);
    expect(d.rpcCalls[0].args).toMatchObject({ p_product: P1, p_reason: 'sold_out' });
  });
});
