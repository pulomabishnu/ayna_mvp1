// Inviting friends (Dec 14 app sync: "connect contacts so people can invite friends", and "the share link on
// the invite-a-friend badge doesn't work").
//
// Why the old link broke: in the iPhone app the page lives at capacitor://localhost, so invite links built
// from window.location.origin pointed at the phone itself. Links always use the public site now.
//
// Contacts: she picks ONE person in Apple's own contact picker, and Messages opens with the invite typed in.
// She presses send herself. ayna never reads, uploads or stores her contact list (Apple guideline 5.1.1:
// contact data only for the feature she asked for; nothing sent without her tapping send).
// iPhone only: on Android the share sheet (which already lists her contacts in Messages) is used instead,
// so the Play listing doesn't need a contacts permission.
import { Capacitor } from '@capacitor/core';

export const PUBLIC_SITE = 'https://www.aynahealth.co';
// Dec 15 (founder: "send them a cute message like Frenzy"): warm, personal, says what ayna is and that it's free.
export const INVITE_TEXT = 'Hey! I’ve been using ayna to find women’s health products that actually fit my body, and it’s free. Come join me:';

const platform = () => { try { return Capacitor.getPlatform(); } catch { return 'web'; } };
const isNative = () => { try { return Capacitor.isNativePlatform(); } catch { return false; } };

/** The website's own origin on the web (previews link to themselves); the public site everywhere else. */
export function publicOrigin() {
  try {
    const { protocol, origin, pathname } = window.location;
    if (/^https?:$/.test(protocol) && !/^https?:\/\/(localhost|127\.0\.0\.1)/.test(origin) && !pathname.startsWith('/mobile-preview')) return origin;
  } catch { /* no window */ }
  return PUBLIC_SITE;
}

/** True when "Text a friend from contacts" can be offered (the iPhone app). */
export function canPickContact() {
  return isNative() && platform() === 'ios';
}

/** Best number to text: mobile first, then any. Digits and a leading + only. */
export function bestPhone(contact) {
  const phones = Array.isArray(contact?.phones) ? contact.phones : [];
  const pick = phones.find((p) => /mobile|iphone|cell/i.test(String(p?.type || p?.label || ''))) || phones[0];
  const raw = String(pick?.number || '').trim();
  if (!raw) return null;
  const clean = raw.replace(/(?!^\+)[^\d]/g, '');
  return clean.replace(/\D/g, '').length >= 7 ? clean : null;
}

/** Opens Messages to one number with the invite typed in (Capacitor hands sms: links to iOS). */
export function openSms(phone, text) { window.location.assign(smsHref(phone, text)); }

/** sms: link with the invite typed in. iOS reads "&body=" after the number. */
export function smsHref(phone, text) {
  return `sms:${phone}&body=${encodeURIComponent(text)}`;
}

/**
 * Opens the share sheet (native share in the app, Web Share on phones' browsers), else copies the link.
 * Returns 'shared' | 'copied' | 'cancelled' | 'failed'.
 */
export async function shareInvite({ url, text = INVITE_TEXT, title = 'ayna' } = {}) {
  if (!url) return 'failed';
  if (isNative()) {
    try {
      const { Share } = await import('@capacitor/share');
      await Share.share({ title, text, url, dialogTitle: 'Invite a friend' });
      return 'shared';
    } catch (e) {
      if (/cancel/i.test(String(e?.message || e))) return 'cancelled';
    }
  }
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try { await navigator.share({ title, text, url }); return 'shared'; } catch (e) { if (e?.name === 'AbortError') return 'cancelled'; }
  }
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(`${text} ${url}`); return 'copied'; }
  } catch { /* blocked */ }
  return 'failed';
}

/**
 * Apple's contact picker, then Messages with the invite filled in.
 * Returns 'texted' | 'emailed' | 'no-number' | 'cancelled' | 'unavailable' | 'denied'.
 */
export async function inviteFromContacts({ url, text = INVITE_TEXT } = {}) {
  if (!url || !canPickContact()) return 'unavailable';
  let contact;
  try {
    const { Contacts } = await import('@capacitor-community/contacts');
    const res = await Contacts.pickContact({ projection: { name: true, phones: true, emails: true } });
    contact = res?.contact;
  } catch (e) {
    const msg = String(e?.message || e);
    if (/denied|permission/i.test(msg)) return 'denied';
    return 'cancelled';
  }
  if (!contact) return 'cancelled';
  const body = `${text} ${url}`;
  const phone = bestPhone(contact);
  if (phone) { window.location.href = smsHref(phone, body); return 'texted'; }
  const email = String(contact?.emails?.[0]?.address || '').trim();
  if (email) { window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Join me on ayna')}&body=${encodeURIComponent(body)}`; return 'emailed'; }
  return 'no-number';
}

// ---- Find friends from contacts (Dec 14) ----
// Reads the phone's contacts only after she taps "Find friends" and allows it. Numbers are turned into
// SHA-256 hashes on the phone; only the hashes go to /api/find-friends, which keeps nothing.

/** US numbers to +1XXXXXXXXXX (matches api/_otp.js normalizeE164 with the default country list). */
export function toE164(raw) {
  const s = String(raw || '').trim();
  if (/^\+[1-9]\d{6,14}$/.test(s.replace(/[\s().-]/g, ''))) {
    const e = s.replace(/[\s().-]/g, '');
    return e.startsWith('+1') && e.length === 12 ? e : null;
  }
  const d = s.replace(/\D/g, '');
  if (d.length === 10) return `+1${d}`;
  if (d.length === 11 && d.startsWith('1')) return `+${d}`;
  return null;
}

export async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Contacts as [{ name, phone (E.164), hash }], one row per person (first usable number). */
export async function readContactsForMatching() {
  const { Contacts } = await import('@capacitor-community/contacts');
  const perm = await Contacts.requestPermissions();
  if (perm?.contacts !== 'granted' && perm?.contacts !== 'limited') { const e = new Error('denied'); e.code = 'denied'; throw e; }
  const { contacts = [] } = await Contacts.getContacts({ projection: { name: true, phones: true } });
  const out = [];
  const seen = new Set();
  for (const c of contacts) {
    const name = String(c?.name?.display || [c?.name?.given, c?.name?.family].filter(Boolean).join(' ') || '').trim();
    const phone = (c?.phones || []).map((p) => toE164(p?.number)).find(Boolean);
    if (!phone || seen.has(phone)) continue;
    seen.add(phone);
    out.push({ name: name || phone, phone });
  }
  out.sort((a, b) => a.name.localeCompare(b.name));
  for (const row of out) row.hash = await sha256Hex(row.phone);
  return out;
}

/* Dec 15 (founder: "after you sign up it asks to add contacts or invite... invite 3 friends, it counts toward
   your badge for a free product"): a new account gets ONE friendly prompt, never a gate (App Review 5.1.1;
   forced invites backfired for Amo). Marked when the username step finishes; shown once, then forgotten. */
const FRIENDS_PROMPT = 'ayna:friends-prompt:';
export function markFriendsPrompt(userId) {
  if (!userId) return;
  try { localStorage.setItem(FRIENDS_PROMPT + userId, 'pending'); } catch { /* storage off: no prompt */ }
}
export function takeFriendsPrompt(userId) {
  if (!userId) return false;
  try {
    if (localStorage.getItem(FRIENDS_PROMPT + userId) !== 'pending') return false;
    localStorage.setItem(FRIENDS_PROMPT + userId, 'shown');
    return true;
  } catch { return false; }
}
