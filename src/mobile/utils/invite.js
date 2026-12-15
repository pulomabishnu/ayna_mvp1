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
export const INVITE_TEXT = 'I use ayna to find women’s health products that fit me. Join me:';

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
