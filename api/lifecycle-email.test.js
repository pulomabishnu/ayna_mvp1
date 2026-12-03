/* global process */
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { trialStartedEmail, trialEndingEmail, renewalSoonEmail, proPaidEmail, paymentFailedEmail, canceledEmail, welcomeEmail, recallEmail, sendOnce } from './_lifecycleEmail.js';
import { runLifecycleJob } from './send-emails.js';

const U = '11111111-1111-1111-1111-111111111111';
const END = Date.parse('2026-12-12T15:00:00Z');
const all = () => [
  trialStartedEmail({ to: 'a@x.com', plan: 'year', amount: 8999, trialEnd: END }),
  trialEndingEmail({ to: 'a@x.com', plan: 'year', amount: 8999, trialEnd: END }),
  renewalSoonEmail({ to: 'a@x.com', plan: 'year', amount: 8999, renewsAt: END }),
  proPaidEmail({ to: 'a@x.com', plan: 'month', amount: 899, periodEnd: END, receiptUrl: 'https://invoice.stripe.com/i/x', firstCharge: true }),
  paymentFailedEmail({ to: 'a@x.com', plan: 'month', amount: 899, payUrl: 'https://invoice.stripe.com/i/y' }),
  canceledEmail({ to: 'a@x.com', endsAt: END, inTrial: true }),
  welcomeEmail({ to: 'a@x.com', userId: U, firstName: 'Ameera' }),
  recallEmail({ to: 'a@x.com', userId: U, productId: 'p-1', productName: 'Brand Pads', reason: 'Possible contamination' }),
];

describe('ayna emails (Nov 28)', () => {
  beforeEach(() => { process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-secret'; });

  it('subjects and preview text never name a product or health topic, and have no emojis or em dashes', () => {
    for (const e of all()) {
      expect(e.subject).not.toMatch(/pads|contamination|period|pcos|pmos|cramp/i);
      const pre = e.html.match(/<div style="display:none[^>]*>([^<]*)/)[1];
      expect(pre).not.toMatch(/pads|contamination/i);
      expect(e.subject + e.html + e.text).not.toMatch(/—|\p{Extended_Pictographic}/u);
    }
  });

  it('trial emails state the price after the trial, the date and how to cancel', () => {
    const [started, ending] = all();
    expect(started.html).toContain('$89.99/year starts');
    expect(started.html).toContain('/pro');
    expect(ending.text).toContain('we charge $89.99');
    expect(ending.text).toMatch(/Cancel before Dec 12/);
  });

  it('notification emails carry one-click unsubscribe; account emails say why they are sent', () => {
    const list = all();
    for (const e of list.slice(6)) expect(e.headers['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    for (const e of list.slice(0, 6)) { expect(e.headers).toBeUndefined(); expect(e.html).toMatch(/You’re getting this because/); }
    for (const e of list) expect(e.html).toContain('312 West 119th St');
  });

  it('uses the ayna fonts and colors', () => {
    const html = all()[0].html;
    expect(html).toContain("'ayna Display'");
    expect(html).toContain('Figtree');
    expect(html).toContain('#ffedac');
    expect(html).not.toContain('DM Serif');
  });
});

function fakeAdmin({ prefs = null, confirmed = true } = {}) {
  const sends = [];
  return {
    sends,
    auth: { admin: {
      getUserById: async (id) => ({ data: { user: { id, email: 'a@x.com', email_confirmed_at: confirmed ? '2026-11-28T10:00:00Z' : null, user_metadata: {} } }, error: null }),
      listUsers: async () => ({ data: { users: [
        { id: U, email: 'a@x.com', email_confirmed_at: new Date(Date.now() - 3600e3).toISOString(), user_metadata: { first_name: 'Ana' } },
        { id: 'old', email: 'o@x.com', email_confirmed_at: '2026-01-01T00:00:00Z' },
      ] }, error: null }),
    } },
    from: (t) => ({
      select() { return this; }, eq() { return this; },
      maybeSingle: async () => ({ data: t === 'email_preferences' ? prefs : null, error: null }),
      upsert(rows) { const added = rows.filter((r) => !sends.some((s) => s.kind === r.kind && s.ref === r.ref && s.user_id === r.user_id)); sends.push(...added); return { select: async () => ({ data: added, error: null }) }; },
      delete() { return { eq() { return this; } }; },
    }),
  };
}

describe('sending', () => {
  let out;
  const send = async (list) => { out.push(...list); return { sent: list.length, failed: 0 }; };
  beforeEach(() => { out = []; process.env.LIFECYCLE_EMAILS = '1'; });
  afterEach(() => { delete process.env.LIFECYCLE_EMAILS; });

  it('is off until LIFECYCLE_EMAILS=1', async () => {
    delete process.env.LIFECYCLE_EMAILS;
    expect(await sendOnce(fakeAdmin(), { userId: U, kind: 'k', ref: 'r', build: () => ({}) }, send)).toBe('off');
    expect(out).toHaveLength(0);
  });

  it('sends once per person, kind and ref', async () => {
    const admin = fakeAdmin();
    const build = (u) => welcomeEmail({ to: u.email, userId: u.id });
    expect(await sendOnce(admin, { userId: U, kind: 'welcome', ref: 'v1', group: 'reminders', build }, send)).toBe('sent');
    expect(await sendOnce(admin, { userId: U, kind: 'welcome', ref: 'v1', group: 'reminders', build }, send)).toBe('duplicate');
    expect(out).toHaveLength(1);
  });

  it('respects Email settings for notification emails, not for account emails', async () => {
    const admin = fakeAdmin({ prefs: { prefs: { reminders: false }, unsubscribed_all: false } });
    expect(await sendOnce(admin, { userId: U, kind: 'welcome', ref: 'v1', group: 'reminders', build: () => ({}) }, send)).toBe('opted_out');
    expect(await sendOnce(admin, { userId: U, kind: 'pro_trial_started', ref: 's', build: () => ({ to: ['a'] }) }, send)).toBe('sent');
  });

  it('never emails an unconfirmed address', async () => {
    expect(await sendOnce(fakeAdmin({ confirmed: false }), { userId: U, kind: 'k', ref: 'r', build: () => ({}) }, send)).toBe('no_email');
  });

  it('welcome goes only to accounts confirmed in the last 2 days', async () => {
    const r = await runLifecycleJob(fakeAdmin(), { mode: 'instant', send });
    expect(r.welcome).toBe(1);
    expect(out[0].subject).toBe('Welcome to ayna');
  });
});
