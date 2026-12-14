/* global process, Buffer */
import { createSign } from 'node:crypto';

/**
 * Google Play external content links program (US), Dec 6 2026.
 *
 * The Android app links to ayna's own checkout (Stripe) through Play. Play gives the app an external
 * transaction token right before each link-out; the token rides on the Stripe subscription
 * (metadata gp = '1', gpt_0..gpt_n) and every transaction that follows is reported to Google here:
 *   - the first invoice (the $0 free trial, or the first charge when there is no trial), with the token
 *   - each renewal, pointing at the first one (initialExternalTransactionId)
 *   - full refunds, on the transaction that was refunded
 * Google bills its service fee from these reports. Nothing about the person (no name, email or user id)
 * is sent: transaction ids are built from Stripe ids, the tax address is the country only.
 *
 * Needs GOOGLE_PLAY_SERVICE_ACCOUNT_JSON (a service account with "Manage orders and subscriptions" in
 * Play Console). Without it the app is never offered the Android checkout (pro.js refuses the token).
 */
export const PLAY_PACKAGE = 'co.aynahealth.app';
const API = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${PLAY_PACKAGE}/externalTransactions`;
const SCOPE = 'https://www.googleapis.com/auth/androidpublisher';
const CHUNK = 450; // Stripe metadata values are capped at 500 characters.
const MAX_CHUNKS = 10;
export const PLAY_TOKEN_PATTERN = /^[A-Za-z0-9._~+/=-]{16,4500}$/;

export function playConfigured(env = process.env) {
  try { const a = JSON.parse(env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON || ''); return Boolean(a.client_email && a.private_key); }
  catch { return false; }
}

/** The token as Stripe metadata entries: { gp: '1', gpt_0: '…', gpt_1: '…' }. */
export function playTokenMetadata(token) {
  if (!PLAY_TOKEN_PATTERN.test(token || '')) throw new Error('Invalid Play token');
  const meta = { gp: '1' };
  for (let i = 0; i * CHUNK < token.length; i++) {
    if (i >= MAX_CHUNKS) throw new Error('Invalid Play token');
    meta[`gpt_${i}`] = token.slice(i * CHUNK, (i + 1) * CHUNK);
  }
  return meta;
}
export function playTokenFrom(metadata = {}) {
  if (metadata.gp !== '1') return null;
  let token = '';
  for (let i = 0; i < MAX_CHUNKS && metadata[`gpt_${i}`]; i++) token += metadata[`gpt_${i}`];
  return token || null;
}

export const initialTransactionId = (subscriptionId) => `ayna-${subscriptionId}`;
export const renewalTransactionId = (invoiceId) => `ayna-${invoiceId}`;

const micros = (cents) => String(Math.round(cents) * 10000);
function invoiceTax(invoice) {
  if (Array.isArray(invoice.total_taxes)) return invoice.total_taxes.reduce((s, t) => s + (t.amount || 0), 0);
  return invoice.tax || 0;
}

/**
 * The create request for one paid (or $0 trial) invoice of a Play-linked subscription,
 * or null when the subscription didn't come from the Android link.
 */
export function playTransactionFor(invoice, sub, paidAt) {
  const token = playTokenFrom(sub.metadata);
  if (!token) return null;
  const tax = invoiceTax(invoice);
  const currency = (invoice.currency || 'usd').toUpperCase();
  const first = invoice.billing_reason === 'subscription_create';
  return {
    id: first ? initialTransactionId(sub.id) : renewalTransactionId(invoice.id),
    body: {
      originalPreTaxAmount: { priceMicros: micros((invoice.amount_paid || 0) - tax), currency },
      originalTaxAmount: { priceMicros: micros(tax), currency },
      transactionTime: new Date(paidAt).toISOString(),
      recurringTransaction: first
        ? { externalTransactionToken: token, externalSubscription: { subscriptionType: 'RECURRING' } }
        : { initialExternalTransactionId: initialTransactionId(sub.id) },
      userTaxAddress: { regionCode: 'US' },
      externalContentLinkDetails: { linkType: 'LINK_TO_DIGITAL_CONTENT_OFFER' },
    },
  };
}

const b64url = (v) => Buffer.from(v).toString('base64url');
let cachedAuth = null;
async function accessToken(fetchImpl, env) {
  if (cachedAuth && cachedAuth.until > Date.now() + 60e3) return cachedAuth.token;
  const account = JSON.parse(env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON);
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(JSON.stringify({
    iss: account.client_email, scope: SCOPE, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  }))}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(account.private_key).toString('base64url');
  const res = await fetchImpl('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error(`Google auth failed (${res.status})`);
  cachedAuth = { token: data.access_token, until: Date.now() + (data.expires_in || 3600) * 1000 };
  return cachedAuth.token;
}
export function _resetPlayAuth() { cachedAuth = null; }

async function call(path, init, { fetchImpl = fetch, env = process.env } = {}) {
  const token = await accessToken(fetchImpl, env);
  return fetchImpl(`${API}${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } });
}

/** Reports one transaction. A repeat (409, e.g. a Stripe webhook retry) counts as done. */
export async function reportPlayTransaction(tx, opts) {
  const res = await call(`?externalTransactionId=${encodeURIComponent(tx.id)}`, { method: 'POST', body: JSON.stringify(tx.body) }, opts);
  if (res.ok || res.status === 409) return { reported: true, repeat: res.status === 409 };
  throw new Error(`Play transaction report failed (${res.status})`);
}

/** Full refund of one reported transaction. Already refunded counts as done. */
export async function refundPlayTransaction(transactionId, refundedAt, opts) {
  const path = `/${encodeURIComponent(transactionId)}:refund`;
  const res = await call(path, { method: 'POST', body: JSON.stringify({ refundTime: new Date(refundedAt).toISOString(), fullRefund: {} }) }, opts);
  if (res.ok) return { refunded: true };
  const check = await call(`/${encodeURIComponent(transactionId)}`, { method: 'GET' }, opts);
  const state = check.ok ? (await check.json().catch(() => ({}))).transactionState : null;
  if (state === 'TRANSACTION_REFUNDED') return { refunded: true, repeat: true };
  throw new Error(`Play refund report failed (${res.status})`);
}

/** After a Play-linked invoice is granted: report it. No-op for every other subscription. */
export async function reportPlayInvoice(invoice, sub, paidAt, opts) {
  const tx = playTransactionFor(invoice, sub, paidAt);
  if (!tx) return null;
  if (!playConfigured(opts?.env)) throw new Error('Play reporting is not configured');
  return reportPlayTransaction(tx, opts);
}

/** A full refund of a Play-linked invoice: refund the transaction it was reported as. */
export async function reportPlayRefund(invoice, sub, refundedAt, opts) {
  if (!playTokenFrom(sub.metadata)) return null;
  if (!playConfigured(opts?.env)) throw new Error('Play reporting is not configured');
  const id = invoice.billing_reason === 'subscription_create' ? initialTransactionId(sub.id) : renewalTransactionId(invoice.id);
  return refundPlayTransaction(id, refundedAt, opts);
}
