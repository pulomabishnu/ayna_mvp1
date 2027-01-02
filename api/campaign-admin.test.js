import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mockReq, mockRes, mockSupabase } from './_test-helpers.js';

vi.mock('./_campaignPool.js', () => ({ refreshGiftboxPool: vi.fn(async () => ({ ok: true, skippedSync: true })) }));
vi.mock('./_usageLimit.js', () => ({ verifyUser: vi.fn() }));
const { verifyUser } = await import('./_usageLimit.js');
const { default: adminHandler } = await import('./campaign-admin.js');
const { default: notifyHandler } = await import('./campaign-notify.js');

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv('ADMIN_EMAILS', 'team@aynahealth.co');
  vi.stubEnv('CRON_SECRET', 'cron-secret');
  vi.stubEnv('CAMPAIGN_EMAILS_ENABLED', '');
});

describe('api/campaign-admin', () => {
  it('403 for a signed-in non-admin', async () => {
    verifyUser.mockResolvedValue({ user: { id: 'u', email: 'someone@example.com' }, error: null, admin: mockSupabase() });
    const res = mockRes();
    await adminHandler(mockReq({ method: 'GET' }), res);
    expect(res.statusCode).toBe(403);
  });

  it('the campaign team (CAMPAIGN_TEAM_EMAIL) can open it too', async () => {
    const { isAdminEmail } = await import('./_campaign.js');
    vi.stubEnv('ADMIN_EMAILS', 'team@aynahealth.co');
    vi.stubEnv('CAMPAIGN_TEAM_EMAIL', 'a@aynahealth.co, B@aynahealth.co');
    expect(isAdminEmail('b@aynahealth.co')).toBe(true);
    expect(isAdminEmail('team@aynahealth.co')).toBe(true);
    expect(isAdminEmail('x@aynahealth.co')).toBe(false);
  });

  it('403 for everyone when ADMIN_EMAILS is not set', async () => {
    vi.stubEnv('ADMIN_EMAILS', '');
    verifyUser.mockResolvedValue({ user: { id: 'u', email: 'team@aynahealth.co', email_confirmed_at: '2026-10-01T00:00:00Z' }, error: null, admin: mockSupabase() });
    const res = mockRes();
    await adminHandler(mockReq({ method: 'GET' }), res);
    expect(res.statusCode).toBe(403);
  });

  it('returns the overview for an admin', async () => {
    const admin = mockSupabase({ rpcResults: { campaign_admin_overview: { data: { campaign: { id: 'free-product-2026' }, people: [], inventory: [] }, error: null } } });
    verifyUser.mockResolvedValue({ user: { id: 'u', email: 'Team@aynahealth.co', email_confirmed_at: '2026-10-01T00:00:00Z' }, error: null, admin });
    const res = mockRes();
    await adminHandler(mockReq({ method: 'GET' }), res);
    expect(res.statusCode).toBe(200);
    expect(res.body.campaign.id).toBe('free-product-2026');
  });

  it('rejects an unknown fulfillment status', async () => {
    verifyUser.mockResolvedValue({ user: { id: 'u', email: 'team@aynahealth.co', email_confirmed_at: '2026-10-01T00:00:00Z' }, error: null, admin: mockSupabase() });
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'fulfillment', claimId: '11111111-2222-4333-8444-555555555555', status: 'lost' } }), res);
    expect(res.statusCode).toBe(400);
  });
});

describe('api/campaign-admin deadline', () => {
  const team = (admin = mockSupabase()) => verifyUser.mockResolvedValue({ user: { id: 'u', email: 'team@aynahealth.co', email_confirmed_at: '2026-10-01T00:00:00Z' }, error: null, admin });
  it('rejects a date that is not in the future', async () => {
    team();
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'campaign', state: 'deadline', endsAt: '2020-01-01T00:00:00Z' } }), res);
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('bad_date');
  });
  it('rejects junk', async () => {
    team();
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'campaign', state: 'deadline', endsAt: 'soon' } }), res);
    expect(res.statusCode).toBe(400);
  });
  it('saves a future date', async () => {
    team();
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'campaign', state: 'deadline', endsAt: new Date(Date.now() + 14 * 864e5).toISOString() } }), res);
    expect(res.statusCode).toBe(200);
  });
});

describe('api/campaign-admin add_product', () => {
  const asAdmin = (admin) => verifyUser.mockResolvedValue({ user: { id: 'u', email: 'team@aynahealth.co', email_confirmed_at: '2026-10-01T00:00:00Z' }, error: null, admin });

  it('adds a reward-only item with only https links and no catalog id', async () => {
    const admin = mockSupabase({ tableResults: { 'reward_products.insert': { data: null, error: null } } });
    asAdmin(admin);
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'add_product', brand: ' Kieró ', name: 'Moisturizing  Barrier Cream', size: '1.76 oz (50 g)', inventoryTotal: 2, imageUrl: 'javascript:alert(1)', productUrl: 'https://example.com/p' } }), res);
    expect(res.statusCode).toBe(200);
    const insert = admin.tableCalls.find((c) => c.table === 'reward_products' && c.op === 'insert').payload;
    expect(insert).toMatchObject({ brand: 'Kieró', name: 'Moisturizing Barrier Cream', size: '1.76 oz (50 g)', inventory_total: 2, image_url: null, product_url: 'https://example.com/p' });
    expect(insert.product_id).toBeUndefined();
  });

  it('needs a brand and a name', async () => {
    asAdmin(mockSupabase());
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'add_product', name: 'x', inventoryTotal: 1 } }), res);
    expect(res.statusCode).toBe(400);
  });
});

describe('api/campaign-notify (cron)', () => {
  it('401 without the cron secret', async () => {
    const res = mockRes();
    await notifyHandler({ headers: {} }, res);
    expect(res.statusCode).toBe(401);
  });
});

describe('api/campaign-admin vinted', () => {
  const asAdmin = (admin) => verifyUser.mockResolvedValue({ user: { id: 'u', email: 'team@aynahealth.co', email_confirmed_at: '2026-10-01T00:00:00Z' }, error: null, admin });

  it('lists the Vinted listings', async () => {
    const admin = mockSupabase({ rpcResults: { campaign_vinted_listings: { data: [{ listing_id: 1, status: 'available', claimed: false, product: 'A' }], error: null } } });
    asAdmin(admin);
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'vinted_list' } }), res);
    expect(res.body.listings).toHaveLength(1);
  });

  it('rejects anything but available, reserved or sold', async () => {
    asAdmin(mockSupabase());
    for (const results of [[], [{ listingId: 1, status: 'unknown' }], [{ listingId: 'x', status: 'sold' }], 'sold']) {
      const res = mockRes();
      await adminHandler(mockReq({ body: { action: 'vinted', results } }), res);
      expect(res.statusCode).toBe(400);
    }
  });

  it('applies the check and emails the team when a prize sold', async () => {
    vi.stubEnv('RESEND_API_KEY', 'k');
    vi.stubEnv('CAMPAIGN_TEAM_EMAIL', 'team@aynahealth.co');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true });
    const admin = mockSupabase({ rpcResults: { campaign_vinted_apply: { data: { checked: 1, changes: [{ listingId: 2, from: 'available', to: 'sold', product: 'Olay Super Cream', wonInCampaign: false }], available: 40 }, error: null } } });
    asAdmin(admin);
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'vinted', results: [{ listingId: '2', status: 'sold' }] } }), res);
    expect(res.statusCode).toBe(200);
    expect(admin.rpcCalls[0].args.p_results).toEqual([{ listingId: 2, status: 'sold' }]);
    const mail = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(mail.subject).toBe('Vinted: 1 prize taken out of the free product pool');
    expect(mail.text).toContain('Olay Super Cream');
    fetchSpy.mockRestore();
  });
});

describe('api/campaign-admin test spinner + sheet pool', () => {
  const asAdmin = (admin) => verifyUser.mockResolvedValue({ user: { id: 'u', email: 'team@aynahealth.co', email_confirmed_at: '2026-10-01T00:00:00Z' }, error: null, admin });
  const PRODUCT = { rewardProductId: '11111111-2222-4333-8444-555555555555', name: 'Glow Deep Serum', brand: 'Beauty of Joseon' };

  it('a test spin saves nothing: only the read-only test pick runs', async () => {
    const admin = mockSupabase({ rpcResults: { campaign_admin_test_spin: { data: PRODUCT, error: null } } });
    asAdmin(admin);
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'test_spin', exclude: ['aaaaaaaa-2222-4333-8444-555555555555'] } }), res);
    expect(res.statusCode).toBe(200);
    expect(res.body.product.name).toBe('Glow Deep Serum');
    expect(admin.rpcCalls.map((c) => c.name)).toEqual(['campaign_admin_test_spin']);
    expect(admin.rpcCalls[0].args.p_exclude).toEqual(['aaaaaaaa-2222-4333-8444-555555555555']);
  });

  it('rejects a test spin with junk ids', async () => {
    asAdmin(mockSupabase());
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'test_spin', exclude: ["1'; drop table x"] } }), res);
    expect(res.statusCode).toBe(400);
  });

  it('says so when nothing can be won', async () => {
    asAdmin(mockSupabase({ rpcResults: { campaign_admin_test_spin: { data: null, error: null } } }));
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'test_spin', exclude: [] } }), res);
    expect(res.statusCode).toBe(409);
    expect(res.body.error).toBe('no_inventory');
  });

  it('non-admins cannot test spin', async () => {
    verifyUser.mockResolvedValue({ user: { id: 'u', email: 'someone@example.com' }, error: null, admin: mockSupabase() });
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'test_spin', exclude: [] } }), res);
    expect(res.statusCode).toBe(403);
  });

  it('Sync now forces a sheet + pool refresh', async () => {
    const { refreshGiftboxPool } = await import('./_campaignPool.js');
    refreshGiftboxPool.mockResolvedValueOnce({ ok: true, sheet: { ok: true }, pool: { ok: true, inPool: 12 } });
    asAdmin(mockSupabase());
    const res = mockRes();
    await adminHandler(mockReq({ body: { action: 'pool_sync' } }), res);
    expect(res.statusCode).toBe(200);
    expect(refreshGiftboxPool.mock.calls.at(-1)[1]).toEqual({ force: true });
    expect(res.body.message).toMatch(/12 products can be won/);
  });
});
