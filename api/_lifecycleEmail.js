/* global process */
/**
 * Email versions of ayna's notifications (Nov 28, founder: "do a lot of email things like regular notifs but for
 * email, make sure they're designed nicely"). Templates plus one sender that claims each email in
 * public.email_sends first, so nothing is ever sent twice.
 *
 * Off until LIFECYCLE_EMAILS=1 is set in Vercel (the founders approve the wording first).
 *
 * Account emails (Pro trial and billing) always go to the account holder; they can't be turned off, like a
 * receipt. The rest follow Email settings (public.email_preferences): welcome = Reminders, recalls = Safety alerts.
 * Subjects and preview text never name a product or a health topic.
 */
import { renderEmail, renderText, para, tiles, note, facts, photo, SITE, esc } from './_emailDesign.js';
import { FROM, REPLY_TO, unsubUrl, sendBatch } from './_email.js';
import { normalizeEmailPrefs } from '../src/utils/emailPrefs.js';

export const lifecycleOn = () => process.env.LIFECYCLE_EMAILS === '1';

const day = (d) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
const short = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' });
const money = (cents) => `$${(Number(cents || 0) / 100).toFixed(2)}`;
const PLAN = { year: { name: 'ayna Pro Yearly', per: 'year' }, month: { name: 'ayna Pro Monthly', per: 'month' } };
const planOf = (p) => PLAN[p] || PLAN.year;

const account = (reason) => ({ kind: 'account', reason });
const accountText = (reason) => [reason, `Manage ayna Pro: ${SITE}/pro`];
const groupFooter = (userId, group, groupLabel) => ({ kind: 'group', unsub: unsubUrl(userId, group), unsubAll: unsubUrl(userId, 'all'), groupLabel });
const groupHeaders = (userId, group) => ({ 'List-Unsubscribe': `<${unsubUrl(userId, group)}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' });

const PRO_TILES = [
  { title: 'Your health data', text: 'Cycle, sleep and steps in one place.', img: photo('tile-data') },
  { title: 'Sharper matches', text: 'Picks that use your health apps.', img: photo('tile-matches') },
  { title: '50 chats a month', text: 'Ask ayna 10x more.', img: photo('tile-chats') },
];

function pack({ to, subject, preheader, design, text, headers }) {
  return { to: [to], from: FROM(), reply_to: REPLY_TO(), subject, html: renderEmail({ preheader, ...design }), text: renderText(text), ...(headers ? { headers } : {}) };
}

const proLink = (label) => `<a href="${SITE}/pro" style="color:#3e2723;font-weight:700">${label}</a>`;

/* ---------- ayna Pro: trial and billing (account emails) ----------
   Dec 3 (founder): photo-led and short. The billing facts the law asks for stay: price, when it starts, how to cancel. */

export function trialStartedEmail({ to, plan, amount, trialEnd }) {
  const p = planOf(plan); const price = `${money(amount)}/${p.per}`;
  const reason = 'You’re getting this because you started an ayna Pro free trial.';
  return pack({
    to, subject: 'Your 14 days of ayna Pro start now', preheader: `Every Pro feature is yours until ${short(trialEnd)}.`,
    design: {
      sticker: 'ayna Pro', title: 'Pro is on.', hero: photo('pro'),
      intro: `Free until <b>${esc(day(trialEnd))}</b>. Then ${esc(price)} starts and renews each ${p.per} until you cancel.`,
      cta: { label: 'Connect your health data', href: `${SITE}/health-data` },
      blocks: [
        tiles(PRO_TILES),
        note(`Cancel before ${esc(short(trialEnd))} on your ${proLink('ayna Pro page')} and you pay nothing. We’ll remind you 3 days before.`),
      ],
      footer: account(reason),
    },
    text: { title: 'Pro is on.', lines: [`Free until ${day(trialEnd)}. Then ${price} starts and renews each ${p.per} until you cancel.`, '', `Cancel before ${short(trialEnd)} at ${SITE}/pro and you pay nothing. We'll remind you 3 days before.`], cta: { label: 'Connect your health data', href: `${SITE}/health-data` }, footerLines: accountText(reason) },
  });
}

export function trialEndingEmail({ to, plan, amount, trialEnd }) {
  const p = planOf(plan);
  const reason = 'You’re getting this because your ayna Pro free trial is ending.';
  return pack({
    to, subject: 'Your ayna Pro trial ends in 3 days', preheader: 'Nothing to do if you want to keep Pro.',
    design: {
      sticker: '3 days left', title: `Your trial ends ${short(trialEnd)}.`, hero: photo('trial-ending'),
      intro: `Then we charge <b>${esc(money(amount))}</b> for ${esc(p.name)}. Keeping Pro? Nothing to do.`,
      cta: { label: 'Keep exploring Pro', href: `${SITE}/you` },
      secondary: { label: `Cancel before ${short(trialEnd)}`, href: `${SITE}/pro` },
      blocks: [facts([['Plan', p.name], ['Price', `${money(amount)} per ${p.per}`], ['First charge', day(trialEnd)]])],
      footer: account(reason),
    },
    text: { title: `Your trial ends ${short(trialEnd)}.`, lines: [`On ${day(trialEnd)}, we charge ${money(amount)} for ${p.name}, then every ${p.per} until you cancel. Keeping Pro? Nothing to do.`, '', `Cancel before ${short(trialEnd)} and you won't be charged.`], cta: { label: 'Cancel or manage', href: `${SITE}/pro` }, footerLines: accountText(reason) },
  });
}

export function renewalSoonEmail({ to, plan, amount, renewsAt }) {
  const p = planOf(plan);
  const reason = 'You’re getting this because your yearly ayna Pro plan renews soon.';
  return pack({
    to, subject: 'Your ayna Pro year renews in 7 days', preheader: 'A heads-up before your yearly renewal.',
    design: {
      sticker: 'ayna Pro', title: `Your Pro year renews ${short(renewsAt)}.`, hero: photo('renewal'),
      intro: `Thanks for a year with ayna. On ${esc(day(renewsAt))} we charge <b>${esc(money(amount))}</b> for another year. To stop it, cancel before then.`,
      cta: { label: 'Manage ayna Pro', href: `${SITE}/pro` },
      footer: account(reason),
    },
    text: { title: `Your Pro year renews ${short(renewsAt)}.`, lines: [`On ${day(renewsAt)}, ${p.name} renews for ${money(amount)}.`, `To stop it, cancel before ${short(renewsAt)}.`], cta: { label: 'Manage ayna Pro', href: `${SITE}/pro` }, footerLines: accountText(reason) },
  });
}

export function proPaidEmail({ to, plan, amount, periodEnd, receiptUrl, firstCharge }) {
  const p = planOf(plan);
  const reason = 'You’re getting this because you paid for ayna Pro.';
  const title = firstCharge ? 'You’re officially ayna Pro.' : 'Thanks for staying with Pro.';
  return pack({
    to, subject: firstCharge ? 'You’re officially ayna Pro' : 'Your ayna Pro receipt', preheader: `${money(amount)} paid. Pro runs until ${short(periodEnd)}.`,
    design: {
      sticker: 'Receipt', title, hero: firstCharge ? photo('receipt') : null,
      intro: firstCharge ? 'Your trial is over and your plan has started. Thank you for backing ayna.' : 'Your plan renewed. Thank you.',
      cta: receiptUrl ? { label: 'View receipt', href: receiptUrl } : { label: 'Open ayna', href: `${SITE}/you` },
      blocks: [facts([['Plan', p.name], ['Paid', money(amount)], ['Pro until', day(periodEnd)], ['Then', `Renews at ${money(amount)} unless you cancel`]])],
      footer: account(reason),
    },
    text: { title, lines: [`${p.name}: ${money(amount)} paid. Pro until ${day(periodEnd)}. Renews at ${money(amount)} unless you cancel at ${SITE}/pro.`], cta: receiptUrl ? { label: 'Receipt', href: receiptUrl } : null, footerLines: accountText(reason) },
  });
}

export function paymentFailedEmail({ to, plan, amount, payUrl }) {
  const p = planOf(plan);
  const reason = 'You’re getting this because a payment for ayna Pro didn’t go through.';
  return pack({
    to, subject: 'We couldn’t charge your card for ayna Pro', preheader: 'Update your card to keep Pro.',
    design: {
      sticker: 'Action needed', title: 'Your payment didn’t go through.',
      intro: `Your card was declined for <b>${esc(money(amount))}</b> (${esc(p.name)}). Update it to keep Pro. We’ll try again over the next few days.`,
      cta: { label: 'Update your card', href: payUrl || `${SITE}/pro` },
      secondary: { label: 'Or cancel ayna Pro', href: `${SITE}/pro` },
      footer: account(reason),
    },
    text: { title: 'Your payment didn’t go through.', lines: [`Your card was declined for ${money(amount)} (${p.name}). Update it to keep Pro.`], cta: { label: 'Update your card', href: payUrl || `${SITE}/pro` }, footerLines: accountText(reason) },
  });
}

export function canceledEmail({ to, endsAt, inTrial }) {
  const reason = 'You’re getting this because you canceled ayna Pro.';
  const line = inTrial
    ? `You won’t be charged. Pro stays on until <b>${esc(day(endsAt))}</b>, then you’re on free ayna.`
    : `You won’t be charged again. Pro stays on until <b>${esc(day(endsAt))}</b>, then you’re on free ayna.`;
  return pack({
    to, subject: 'Your ayna Pro won’t renew', preheader: inTrial ? 'You won’t be charged.' : `Pro stays on until ${short(endsAt)}.`,
    design: {
      sticker: 'Canceled', title: 'Your ayna Pro won’t renew.', hero: photo('goodbye'),
      intro: `${line} Your matches, log and Daily Rundown stay free.`,
      cta: { label: 'Back to ayna', href: `${SITE}/you` },
      band: { title: 'What would have made it worth it?', text: 'Just reply. All three founders read every reply.' },
      footer: account(reason),
    },
    text: { title: 'Your ayna Pro won’t renew.', lines: [line.replace(/<\/?b>/g, ''), 'Your matches, log and Daily Rundown stay free.', '', 'What would have made Pro worth it? Just reply.'], footerLines: accountText(reason) },
  });
}

/* ---------- notification-style emails (follow Email settings) ---------- */

export function welcomeEmail({ to, userId, firstName }) {
  const hi = firstName ? `Welcome, ${String(firstName).slice(0, 40)}.` : 'Welcome to ayna.';
  return pack({
    to, subject: 'Welcome to ayna', preheader: 'Here’s where to start.',
    design: {
      sticker: 'You’re in', title: hi, hero: photo('welcome'),
      intro: 'Women’s health can be complicated. Finding what works for you shouldn’t be.',
      cta: { label: 'Find your matches', href: `${SITE}/quiz` },
      blocks: [
        tiles([
          { title: 'Take the quiz', text: 'One minute. Every match shows why.', img: photo('tile-quiz') },
          { title: 'Log your day', text: 'Period, mood, pain, sleep.', img: photo('tile-log') },
          { title: 'Ask ayna', text: 'Clear answers, any time.', img: photo('tile-ask') },
        ]),
        para('ayna is wellness information and product discovery, not medical advice.', { muted: true, size: 12 }),
      ],
      footer: groupFooter(userId, 'reminders', 'Reminders'),
    },
    text: { title: hi, lines: ['Women’s health can be complicated. Finding what works for you shouldn’t be.', '', '- Take the quiz: one minute, every match shows why.', '- Log your day: period, mood, pain, sleep.', '- Ask ayna: clear answers, any time.'], cta: { label: 'Find your matches', href: `${SITE}/quiz` }, footerLines: [`Unsubscribe: ${unsubUrl(userId, 'reminders')}`] },
    headers: groupHeaders(userId, 'reminders'),
  });
}

export function recallEmail({ to, userId, productId, productName, reason }) {
  const href = productId ? `${SITE}/product/${encodeURIComponent(productId)}` : `${SITE}/you`;
  return pack({
    to, subject: 'A product you saved has a safety update', preheader: 'Open ayna for the details.',
    design: {
      sticker: 'Safety alert', title: 'A product you saved has a safety update.',
      intro: `The FDA posted a recall or warning that matches <b>${esc(productName || 'a product you saved')}</b>.`,
      cta: { label: 'See the details', href },
      blocks: [
        reason ? note(`<b>What the FDA says:</b> ${esc(String(reason).slice(0, 300))}`) : '',
        para('Questions about your health? Ask a clinician or pharmacist.', { muted: true, size: 13 }),
      ].filter(Boolean),
      footer: groupFooter(userId, 'safety', 'Safety alert'),
    },
    text: { title: 'A product you saved has a safety update.', lines: [`The FDA posted a recall or warning that matches ${productName || 'a product you saved'}.`, reason ? `What the FDA says: ${String(reason).slice(0, 300)}` : ''], cta: { label: 'See the details', href }, footerLines: [`Unsubscribe from safety alerts: ${unsubUrl(userId, 'safety')}`] },
    headers: groupHeaders(userId, 'safety'),
  });
}

/* ---------- sending ---------- */

async function emailOf(admin, userId) {
  const { data, error } = await admin.auth.admin.getUserById(userId);
  if (error || !data?.user?.email || !data.user.email_confirmed_at) return null;
  return data.user;
}

/** Does Email settings allow this group? Account emails pass group null. */
export async function emailAllowed(admin, userId, group) {
  if (!group) return true;
  const { data, error } = await admin.from('email_preferences').select('prefs, unsubscribed_all').eq('user_id', userId).maybeSingle();
  if (error) return false;
  if (data?.unsubscribed_all) return false;
  return normalizeEmailPrefs(data?.prefs)[group] !== false;
}

/**
 * Sends one email at most once per (user, kind, ref). build(user) returns the email.
 * Returns 'off' | 'no_email' | 'opted_out' | 'duplicate' | 'sent' | 'failed'. Never throws (email must not break billing).
 */
export async function sendOnce(admin, { userId, kind, ref, group = null, build }, send = sendBatch) {
  try {
    if (!lifecycleOn()) return 'off';
    const user = await emailOf(admin, userId);
    if (!user) return 'no_email';
    if (!(await emailAllowed(admin, userId, group))) return 'opted_out';
    const row = { user_id: userId, kind, ref: String(ref) };
    const { data, error } = await admin.from('email_sends').upsert([row], { onConflict: 'user_id,kind,ref', ignoreDuplicates: true }).select('user_id');
    if (error) return 'failed';
    if (!data?.length) return 'duplicate';
    const r = await send([build(user)]);
    if (r.sent) return 'sent';
    await admin.from('email_sends').delete().eq('user_id', userId).eq('kind', kind).eq('ref', String(ref));
    return 'failed';
  } catch (e) {
    console.error('[lifecycle-email]', kind, e?.message);
    return 'failed';
  }
}
