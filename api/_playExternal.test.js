/* global Buffer */
import { describe, expect, it, beforeEach } from 'vitest';
import { generateKeyPairSync, createVerify } from 'node:crypto';
import {
  playTokenMetadata, playTokenFrom, playTransactionFor, reportPlayInvoice, reportPlayRefund, playConfigured,
  initialTransactionId, renewalTransactionId, _resetPlayAuth,
} from './_playExternal.js';

// Dec 6: Android Pro through Google Play's US external content links program.
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const env = { GOOGLE_PLAY_SERVICE_ACCOUNT_JSON: JSON.stringify({ client_email: 'play@ayna.iam.gserviceaccount.com', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) }) };
const token = 'AQ' + 'x'.repeat(1200) + '==';
const sub = { id: 'sub_9', metadata: { flow: 'ayna_pro_v2', plan: 'year', ...playTokenMetadata(token) } };

function fakeGoogle(responses = {}) {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    if (String(url).startsWith('https://oauth2.googleapis.com/token')) {
      const assertion = new URLSearchParams(init.body).get('assertion');
      const [h, p, s] = assertion.split('.');
      const ok = createVerify('RSA-SHA256').update(`${h}.${p}`).verify(publicKey, Buffer.from(s, 'base64url'));
      return { ok, status: ok ? 200 : 401, json: async () => ({ access_token: 'ya29.test', expires_in: 3600 }) };
    }
    const r = responses[init.method || 'GET'] || { status: 200, body: {} };
    return { ok: r.status < 300, status: r.status, json: async () => r.body || {} };
  };
  return { calls, fetchImpl };
}

beforeEach(() => _resetPlayAuth());

describe('Play token on the Stripe subscription', () => {
  it('splits into 500-character metadata values and joins back exactly', () => {
    const meta = playTokenMetadata(token);
    expect(meta.gp).toBe('1');
    expect(Object.values(meta).every((v) => v.length <= 500)).toBe(true);
    expect(playTokenFrom(meta)).toBe(token);
  });
  it('refuses junk and ignores subscriptions bought elsewhere', () => {
    expect(() => playTokenMetadata('short')).toThrow();
    expect(() => playTokenMetadata('a b'.repeat(20))).toThrow();
    expect(playTokenFrom({ flow: 'ayna_pro_v2' })).toBeNull();
  });
});

describe('what is reported to Google', () => {
  it('the $0 free trial is the initial transaction, with the token', () => {
    const tx = playTransactionFor({ id: 'in_1', billing_reason: 'subscription_create', amount_paid: 0, currency: 'usd' }, sub, '2026-12-06T12:00:00.000Z');
    expect(tx.id).toBe(initialTransactionId('sub_9'));
    expect(tx.body).toEqual({
      originalPreTaxAmount: { priceMicros: '0', currency: 'USD' },
      originalTaxAmount: { priceMicros: '0', currency: 'USD' },
      transactionTime: '2026-12-06T12:00:00.000Z',
      recurringTransaction: { externalTransactionToken: token, externalSubscription: { subscriptionType: 'RECURRING' } },
      userTaxAddress: { regionCode: 'US' },
      externalContentLinkDetails: { linkType: 'LINK_TO_DIGITAL_CONTENT_OFFER' },
    });
  });
  it('a renewal points at the initial transaction, without the token, tax split out', () => {
    const tx = playTransactionFor({ id: 'in_2', billing_reason: 'subscription_cycle', amount_paid: 9539, total_taxes: [{ amount: 540 }], currency: 'usd' }, sub, '2026-12-20T00:00:00.000Z');
    expect(tx.id).toBe(renewalTransactionId('in_2'));
    expect(tx.body.originalPreTaxAmount.priceMicros).toBe('89990000');
    expect(tx.body.originalTaxAmount.priceMicros).toBe('5400000');
    expect(tx.body.recurringTransaction).toEqual({ initialExternalTransactionId: 'ayna-sub_9' });
    expect(JSON.stringify(tx.body)).not.toContain(token);
  });
  it('nothing about the person is sent', () => {
    const tx = playTransactionFor({ id: 'in_1', billing_reason: 'subscription_create', amount_paid: 0, currency: 'usd', customer_email: 'a@b.co' }, { ...sub, metadata: { ...sub.metadata, user_id: '11111111-2222-3333-4444-555555555555' } }, Date.now());
    expect(JSON.stringify(tx)).not.toMatch(/a@b\.co|11111111/);
  });
  it('website and iPhone subscriptions are not reported', async () => {
    expect(await reportPlayInvoice({ billing_reason: 'subscription_create' }, { id: 'sub_w', metadata: { flow: 'ayna_pro_v2' } }, Date.now(), { env: {} })).toBeNull();
  });
});

describe('calling Google', () => {
  it('signs in with the service account and posts the transaction', async () => {
    const g = fakeGoogle();
    const r = await reportPlayInvoice({ id: 'in_1', billing_reason: 'subscription_create', amount_paid: 0, currency: 'usd' }, sub, Date.now(), { env, fetchImpl: g.fetchImpl });
    expect(r).toEqual({ reported: true, repeat: false });
    const post = g.calls[1];
    expect(post.url).toBe('https://androidpublisher.googleapis.com/androidpublisher/v3/applications/co.aynahealth.app/externalTransactions?externalTransactionId=ayna-sub_9');
    expect(post.init.headers.Authorization).toBe('Bearer ya29.test');
  });
  it('a repeat (webhook retry) counts as reported; other errors throw so Stripe retries', async () => {
    const inv = { id: 'in_1', billing_reason: 'subscription_create', amount_paid: 0, currency: 'usd' };
    expect((await reportPlayInvoice(inv, sub, Date.now(), { env, fetchImpl: fakeGoogle({ POST: { status: 409 } }).fetchImpl })).repeat).toBe(true);
    await expect(reportPlayInvoice(inv, sub, Date.now(), { env, fetchImpl: fakeGoogle({ POST: { status: 500 } }).fetchImpl })).rejects.toThrow();
  });
  it('a Play-linked purchase with no credentials fails loudly instead of going unreported', async () => {
    expect(playConfigured({})).toBe(false);
    await expect(reportPlayInvoice({ id: 'in_1', billing_reason: 'subscription_create', amount_paid: 0 }, sub, Date.now(), { env: {} })).rejects.toThrow();
  });
  it('refunds the renewal that was refunded; an already refunded one counts as done', async () => {
    const g = fakeGoogle();
    await reportPlayRefund({ id: 'in_2', billing_reason: 'subscription_cycle' }, sub, '2026-12-21T00:00:00.000Z', { env, fetchImpl: g.fetchImpl });
    expect(g.calls[1].url).toMatch(/externalTransactions\/ayna-in_2:refund$/);
    expect(JSON.parse(g.calls[1].init.body)).toEqual({ refundTime: '2026-12-21T00:00:00.000Z', fullRefund: {} });
    const again = fakeGoogle({ POST: { status: 400 }, GET: { status: 200, body: { transactionState: 'TRANSACTION_REFUNDED' } } });
    expect(await reportPlayRefund({ id: 'in_2', billing_reason: 'subscription_cycle' }, sub, Date.now(), { env, fetchImpl: again.fetchImpl })).toEqual({ refunded: true, repeat: true });
  });
});
