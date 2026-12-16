import { describe, it, expect } from 'vitest';
import { verifyAppTransactions, handleAppleNotification, saveAppleRow } from './_proApple.js';
import { AppleJwsError } from './_appleJws.js';

const USER = '11111111-2222-3333-4444-555555555555';
function fakeAdmin(rows = {}) {
  return {
    rows,
    from() {
      const admin = this;
      return {
        select() { return this; },
        eq(_c, v) { this.key = v; return this; },
        async maybeSingle() { return { data: admin.rows[this.key] || null, error: null }; },
        async upsert(row) { admin.rows[row.original_transaction_id] = row; return { error: null }; },
      };
    },
  };
}
const tx = (over = {}) => ({
  bundleId: 'co.aynahealth.app', productId: 'co.aynahealth.app.pro.monthly', environment: 'Production',
  transactionId: 't2', originalTransactionId: 'o1', expiresDate: Date.UTC(2027, 0, 1), appAccountToken: USER, ...over,
});
// Tests pass decoded objects straight through as the "verified" payload.
const verify = (x) => { if (x === 'bad') throw new AppleJwsError('signature'); return typeof x === 'string' ? JSON.parse(x) : x; };
const j = (o) => JSON.stringify(o);

describe('verifyAppTransactions', () => {
  it('saves her purchase', async () => {
    const admin = fakeAdmin();
    const out = await verifyAppTransactions(admin, USER, [j(tx())], verify);
    expect(out[0].result).toBe('saved');
    expect(admin.rows.o1).toMatchObject({ user_id: USER, plan: 'month' });
  });
  it('refuses a purchase made for another account', async () => {
    const out = await verifyAppTransactions(fakeAdmin(), USER, [j(tx({ appAccountToken: '99999999-2222-3333-4444-555555555555' }))], verify);
    expect(out[0].result).toBe('other_account');
  });
  it('never moves a subscription that belongs to someone else', async () => {
    const admin = fakeAdmin({ o1: { user_id: 'someone-else', expires_at: '2027-01-01T00:00:00Z' } });
    const out = await verifyAppTransactions(admin, USER, [j(tx({ appAccountToken: undefined }))], verify);
    expect(out[0].result).toBe('other_account');
  });
  it('a late, older transaction does not shorten access', async () => {
    const admin = fakeAdmin({ o1: { user_id: USER, expires_at: '2027-06-01T00:00:00Z' } });
    expect((await verifyAppTransactions(admin, USER, [j(tx())], verify))[0].result).toBe('kept');
  });
  it('reports a forged one as invalid and keeps going', async () => {
    const out = await verifyAppTransactions(fakeAdmin(), USER, ['bad', j(tx())], verify);
    expect(out.map((r) => r.result)).toEqual(['invalid', 'saved']);
  });
});

describe('handleAppleNotification', () => {
  it('a renewal extends the existing row', async () => {
    const admin = fakeAdmin({ o1: { user_id: USER, expires_at: '2027-01-01T00:00:00Z' } });
    const note = { notificationType: 'DID_RENEW', data: { signedTransactionInfo: j(tx({ transactionId: 't3', expiresDate: Date.UTC(2027, 1, 1) })), signedRenewalInfo: j({ autoRenewStatus: 1 }) } };
    const out = await handleAppleNotification(admin, j(note), verify);
    expect(out.result).toBe('saved');
    expect(admin.rows.o1.expires_at).toBe('2027-02-01T00:00:00.000Z');
  });
  it('a refund revokes access', async () => {
    const admin = fakeAdmin({ o1: { user_id: USER, expires_at: '2027-01-01T00:00:00Z' } });
    await handleAppleNotification(admin, j({ notificationType: 'REFUND', data: { signedTransactionInfo: j(tx()) } }), verify);
    expect(admin.rows.o1.revoked_at).toBeTruthy();
  });
  it('turning auto-renew off is recorded', async () => {
    const admin = fakeAdmin({ o1: { user_id: USER, expires_at: '2027-01-01T00:00:00Z' } });
    await handleAppleNotification(admin, j({ notificationType: 'DID_CHANGE_RENEWAL_STATUS', data: { signedTransactionInfo: j(tx()), signedRenewalInfo: j({ autoRenewStatus: 0 }) } }), verify);
    expect(admin.rows.o1.auto_renew).toBe(false);
  });
  it('ignores a notification it cannot tie to an account', async () => {
    const out = await handleAppleNotification(fakeAdmin(), j({ notificationType: 'SUBSCRIBED', data: { signedTransactionInfo: j(tx({ appAccountToken: undefined })) } }), verify);
    expect(out).toMatchObject({ handled: false, reason: 'unknown_user' });
  });
  it('saveAppleRow refuses to change owners', async () => {
    const admin = fakeAdmin({ o1: { user_id: 'x', expires_at: '2027-01-01T00:00:00Z' } });
    expect(await saveAppleRow(admin, { original_transaction_id: 'o1', user_id: USER, expires_at: '2028-01-01T00:00:00Z' })).toBe('other_account');
  });
});

describe('the $0 Apple 14-Day Trial', () => {
  const TRIAL = 'co.aynahealth.app.pro.trial14';
  function tableAdmin(seed = {}) {
    const t = { pro_apple_subscriptions: {}, pro_trials: {}, ...seed };
    return {
      t,
      from(table) {
        return {
          select() { return this; },
          eq(_c, v) { this.key = v; return this; },
          async maybeSingle() { return { data: t[table][this.key] || null, error: null }; },
          async upsert(row) { t[table][row.original_transaction_id || row.user_id] = row; return { error: null }; },
        };
      },
    };
  }
  const trialTx = (over = {}) => tx({ productId: TRIAL, expiresDate: undefined, purchaseDate: Date.UTC(2026, 10, 25), transactionId: 'tt1', originalTransactionId: 'ot1', ...over });

  it('starts 14 days of Pro and marks the trial used', async () => {
    const admin = tableAdmin();
    const out = await verifyAppTransactions(admin, USER, [j(trialTx())], verify);
    expect(out[0].result).toBe('saved');
    expect(admin.t.pro_apple_subscriptions.ot1).toMatchObject({ plan: 'trial', auto_renew: false, expires_at: '2026-12-09T00:00:00.000Z' });
    expect(admin.t.pro_trials[USER]).toBeTruthy();
  });
  it('a restore replays it without extending it', async () => {
    const admin = tableAdmin({ pro_apple_subscriptions: { ot1: { user_id: USER, expires_at: '2026-12-09T00:00:00Z' } }, pro_trials: { [USER]: { user_id: USER } } });
    expect((await verifyAppTransactions(admin, USER, [j(trialTx())], verify))[0].result).toBe('kept');
  });
  it('an account that already used its trial (e.g. on the website) gets no second one', async () => {
    const admin = tableAdmin({ pro_trials: { [USER]: { user_id: USER } } });
    expect((await verifyAppTransactions(admin, USER, [j(trialTx())], verify))[0].result).toBe('trial_used');
    expect(admin.t.pro_apple_subscriptions.ot1).toBeUndefined();
  });
  it('the same Apple trial never unlocks a second ayna account', async () => {
    const admin = tableAdmin({ pro_apple_subscriptions: { ot1: { user_id: 'someone-else', expires_at: '2026-12-09T00:00:00Z' } } });
    expect((await verifyAppTransactions(admin, USER, [j(trialTx({ appAccountToken: undefined }))], verify))[0].result).toBe('other_account');
  });
});

describe('Apple notifications → PostHog (Nov 27)', async () => {
  const { appleAnalyticsEvent } = await import('./_proApple.js');
  const base = { originalTransactionId: '2000001', productId: 'co.aynahealth.app.pro.yearly', environment: 'Sandbox', currency: 'USD' };
  it('trial cancel, trial conversion, anonymous id, no unknown types', () => {
    const c = appleAnalyticsEvent({ notificationType: 'DID_CHANGE_RENEWAL_STATUS', subtype: 'AUTO_RENEW_DISABLED', notificationUUID: 'u1' }, { ...base, offerType: 1, offerDiscountType: 'FREE_TRIAL', price: 0 });
    expect(c.event).toBe('pro_apple_canceled');
    expect(c.properties.in_trial).toBe(true);
    expect(c.properties.plan).toBe('year');
    expect(c.properties.distinct_id).toMatch(/^pro_apple_[0-9a-f]{24}$/);
    expect(c.properties.$insert_id).toBe('pro_apple_canceled:u1');
    const t0 = Date.UTC(2026, 10, 1);
    const r = appleAnalyticsEvent({ notificationType: 'DID_RENEW' }, { ...base, price: 89990, originalPurchaseDate: t0, purchaseDate: t0 + 14 * 864e5 });
    expect(r.event).toBe('pro_apple_renewed');
    expect(r.properties.trial_converted).toBe(true);
    expect(r.properties.amount).toBe(89.99);
    expect(appleAnalyticsEvent({ notificationType: 'TEST' }, base)).toBeNull();
  });
});

describe('Apple notifications on her PostHog person (Dec 11)', async () => {
  const { appleAnalyticsEvent } = await import('./_proApple.js');
  const base = { originalTransactionId: '2000001', productId: 'co.aynahealth.app.pro.yearly', environment: 'Production', currency: 'USD' };
  const AID = 'ayna_0964659e-1ee9-4a74-bdc2-34a3115a5531';
  it('uses her analytics id when she has one, never the Supabase id', () => {
    const c = appleAnalyticsEvent({ notificationType: 'DID_CHANGE_RENEWAL_STATUS', subtype: 'AUTO_RENEW_DISABLED' }, base, null, AID);
    expect(c.properties.distinct_id).toBe(AID);
    expect(c.properties.linked_to_account).toBe(true);
    expect(c.properties.$process_person_profile).toBe(true);
    expect(c.properties.apple_subscription).toMatch(/^pro_apple_[0-9a-f]{24}$/);
  });
  it('stays anonymous without one, or with anything that is not an analytics id', () => {
    for (const id of [null, USER, 'junk']) {
      const c = appleAnalyticsEvent({ notificationType: 'SUBSCRIBED' }, base, null, id);
      expect(c.properties.distinct_id).toMatch(/^pro_apple_[0-9a-f]{24}$/);
      expect(c.properties.linked_to_account).toBe(false);
      expect(c.properties.$process_person_profile).toBe(false);
    }
  });
  it('handleAppleNotification keeps server events anonymous (Dec 16: no consent signal on the server)', async () => {
    const admin = fakeAdmin({ [USER]: { analytics_id: AID } });
    const out = await handleAppleNotification(admin, j({ notificationType: 'DID_CHANGE_RENEWAL_STATUS', subtype: 'AUTO_RENEW_DISABLED', data: { signedTransactionInfo: j(tx()), signedRenewalInfo: j({ autoRenewStatus: 0 }) } }), verify);
    expect(out.analytics.event).toBe('pro_apple_canceled');
    expect(out.analytics.properties.distinct_id).toMatch(/^pro_apple_/);
    expect(out.analytics.properties.linked_to_account).toBe(false);
    expect(JSON.stringify(out.analytics)).not.toContain(USER);
    expect(JSON.stringify(out.analytics)).not.toContain(AID);
  });
});
