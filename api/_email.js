/* global process, Buffer */
/**
 * Notification emails: templates, unsubscribe tokens and the Resend call.
 * Used by api/send-emails.js (cron) and api/email-unsubscribe.js.
 *
 * Rules (see the "ayna notification emails" doc):
 *   - no health details in subjects or preview text
 *   - every email carries a one-click unsubscribe link (+ List-Unsubscribe headers)
 *   - brand look: butter #ffedac, espresso #3e2723, rose #f7badd, DM Serif Display / DM Sans
 */
import { renamePcos } from '../src/utils/conditionRename.js';
import crypto from 'node:crypto';
import { renderEmail, items as itemRows, photo } from './_emailDesign.js';

export const SITE = 'https://www.aynahealth.co';
export const FROM = () => process.env.NOTIFY_FROM_EMAIL || 'ayna <notifications@aynahealth.co>';
// Replies reach all three founders.
export const REPLY_TO = () => (process.env.NOTIFY_REPLY_TO ? process.env.NOTIFY_REPLY_TO.split(',').map((x) => x.trim()) : ['puloma@aynahealth.co', 'ameera@aynahealth.co', 'eliz@aynahealth.co']);
// Mailing address in every footer (US CAN-SPAM). Override with MAIL_POSTAL_ADDRESS in Vercel.
const ADDRESS = () => process.env.MAIL_POSTAL_ADDRESS || 'ayna, 312 West 119th St, New York, NY 10026';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- unsubscribe tokens (HMAC, keyed by a server-only secret) ---------- */

function unsubKey() {
  const k = process.env.EMAIL_UNSUB_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  return k ? `ayna-unsub:${k}` : '';
}

export function unsubToken(userId, group) {
  const key = unsubKey();
  if (!key || !userId) return '';
  return crypto.createHmac('sha256', key).update(`${userId}:${group}`).digest('base64url').slice(0, 32);
}

export function verifyUnsubToken(userId, group, token) {
  const want = unsubToken(userId, group);
  if (!want || typeof token !== 'string' || token.length !== want.length) return false;
  return crypto.timingSafeEqual(Buffer.from(want), Buffer.from(token));
}

export function unsubUrl(userId, group) {
  const q = new URLSearchParams({ u: userId, g: group, t: unsubToken(userId, group) });
  return `${SITE}/api/email-unsubscribe?${q}`;
}

/* ---------- light formatting (announcement bodies: **bold**, __underline__, *italic*, lists) ---------- */

function format(t) {
  return esc(t)
    .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_\n]+?)__/g, '<u>$1</u>')
    .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
}

// Dec 8 (founder): web addresses in an announcement are real links in the email too, the same
// pattern the Community page uses (src/components/community/richText.jsx).
const URL_RE = /((?:https?:\/\/|www\.)[^\s<>"']+[^\s<>"'.,!?)])/g;
const LINK_STYLE = 'color:#3e2723;font-weight:700;text-decoration:underline';
export function safeHref(u) {
  const href = /^https?:\/\//i.test(u) ? u : `https://${u}`;
  try { const url = new URL(href); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; } catch { return null; }
}
function inline(t) {
  return String(t ?? '').split(URL_RE).map((bit, i) => {
    if (i % 2 === 0) return format(bit);
    const href = safeHref(bit);
    return href ? `<a href="${esc(href)}" style="${LINK_STYLE}">${esc(bit.replace(/^https?:\/\//i, '').replace(/\/$/, ''))}</a>` : format(bit);
  }).join('');
}

/** An announcement's attachments (links, library reads, products, playlists), at most 8. */
export function announcementAttachments(list) {
  const out = [];
  for (const a of Array.isArray(list) ? list.slice(0, 8) : []) {
    if (!a || typeof a !== 'object') continue;
    if (a.type === 'link') {
      const href = safeHref(String(a.url || ''));
      if (href) out.push({ title: String(a.title || new URL(href).hostname.replace(/^www\./, '')).slice(0, 140), sub: new URL(href).hostname.replace(/^www\./, ''), href });
    } else if (a.type === 'read' && a.id) {
      out.push({ title: String(a.title || 'Library read').slice(0, 140), sub: 'Library read', href: `${SITE}/library/${encodeURIComponent(a.id)}` });
    } else if (a.type === 'product' || a.type === 'playlist') {
      out.push({ title: String(a.title || (a.type === 'product' ? 'Product' : 'Playlist')).slice(0, 140), sub: a.type === 'product' ? 'Product' : 'Playlist', href: `${SITE}/community?tab=announcements` });
    }
  }
  return out;
}
function attachmentsHtml(atts) {
  if (!atts.length) return '';
  return atts.map((a) => `<p style="margin:0 0 10px;padding:12px 14px;border:1.5px solid #f7badd;border-radius:14px"><a href="${esc(a.href)}" style="${LINK_STYLE}">${esc(a.title)}</a><br><span style="font-size:13px;color:#6d4c41">${esc(a.sub)}</span></p>`).join('');
}

export function richToHtml(text) {
  const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let list = null;
  const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
  for (const line of lines) {
    const b = line.match(/^\s*[-•]\s+(.*)$/);
    const n = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (b || n) {
      const kind = b ? 'ul' : 'ol';
      if (list !== kind) { close(); out.push(`<${kind} style="margin:0 0 14px;padding-left:22px">`); list = kind; }
      out.push(`<li style="margin:4px 0">${inline((b || n)[1])}</li>`);
    } else {
      close();
      if (line.trim()) out.push(`<p style="margin:0 0 14px">${inline(line)}</p>`);
    }
  }
  close();
  return out.join('');
}

export const richToText = (text) => String(text || '').replace(/\*\*([^*\n]+?)\*\*/g, '$1').replace(/__([^_\n]+?)__/g, '$1').replace(/\*([^*\n]+?)\*/g, '$1');

/* ---------- layout ---------- */

// Nov 28: every email shares one design (api/_emailDesign.js).
function layout({ preheader, title, bodyHtml, cta, userId, group, groupLabel, sticker, blocks, intro, hero }) {
  return renderEmail({
    preheader, title, sticker, cta, intro, hero,
    blocks: blocks || [`<div style="max-width:420px;margin:0 auto;font:400 16px/1.55 'Figtree','Helvetica Neue',Arial,sans-serif;color:#3e2723;text-align:left">${bodyHtml}</div>`],
    footer: { kind: 'group', unsub: unsubUrl(userId, group), unsubAll: unsubUrl(userId, 'all'), groupLabel },
  });
}

function footerText(userId, group) {
  const address = `\n${ADDRESS()}`;
  return `\n\n--\nUnsubscribe from these: ${unsubUrl(userId, group)}\nUnsubscribe from all: ${unsubUrl(userId, 'all')}\nEmail settings: ${SITE}/you#wyou-email${address}`;
}

function headers(userId, group) {
  return {
    'List-Unsubscribe': `<${unsubUrl(userId, group)}>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  };
}

/* ---------- emails ---------- */

const VERBS = {
  follow: 'followed you', followed: 'followed you',
  friend_request: 'sent you a friend request', friend_accepted: 'accepted your friend request',
  comment: 'commented on your post', reply: 'replied to you',
  reaction: 'found your post helpful', helpful: 'found your post helpful', like: 'liked your post',
  recommendation: 'recommended a product to you', recommend: 'recommended a product to you',
  mention: 'mentioned you', playlist_save: 'saved your playlist',
};

export function describeNotification(n, names) {
  const who = names.get(n.actor_id) || 'Someone';
  const verb = VERBS[String(n.type || '').toLowerCase()];
  return verb ? `${who} ${verb}` : `${who}: ${String(n.type || 'update').replace(/_/g, ' ')}`;
}

const TINTS = ['#f7badd', '#ffedac', '#c9ecff'];
const avatarUrl = (path) => {
  if (!path) return null;
  if (/^https:\/\//.test(path)) return path;
  const base = String(process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  return base ? `${base}/storage/v1/object/public/community-media/${String(path).split('/').map(encodeURIComponent).join('/')}` : null;
};

/**
 * Community roundup (weekly) or a single update (instant). Nov 28 (founder: "make the community emails prettier so
 * people can click on them and see the links and pics"): each update shows the person's photo and links to the
 * exact post (/community/p/:id) or their profile. No post or comment text, so nothing personal sits in an inbox.
 */
export function communityEmail({ to, userId, notes, names, people = new Map(), weekly }) {
  const lines = notes.map((n) => describeNotification(n, names));
  const shown = notes.slice(0, 12);
  const more = lines.length - shown.length;
  const title = weekly ? 'Your week on ayna' : lines.length === 1 ? 'New on ayna' : `${lines.length} new updates`;
  const subject = weekly ? `Your week in the ayna Community` : lines.length === 1 ? lines[0] : `${lines.length} new updates in the ayna Community`;
  const rows = shown.map((n, k) => {
    const who = people.get(n.actor_id) || {};
    const href = n.post_id ? `${SITE}/community/p/${encodeURIComponent(n.post_id)}` : who.username ? `${SITE}/community/u/${encodeURIComponent(who.username)}` : `${SITE}/community`;
    return { avatar: avatarUrl(who.avatar), initial: names.get(n.actor_id) || 'S', tint: TINTS[k % TINTS.length], text: lines[k], href, linkLabel: n.post_id ? 'See post' : 'Open' };
  });
  const blocks = [
    itemRows(rows),
    more > 0 ? `<p style="margin:0;font:400 14px/1.5 'Figtree',Arial,sans-serif;color:#3e2723;opacity:.7;text-align:center">And ${more} more in the app.</p>` : '',
  ].filter(Boolean);
  return {
    to: [to], from: FROM(), reply_to: REPLY_TO(), subject,
    html: layout({ preheader: lines[0] || 'New activity in the ayna Community', title, sticker: 'Community', intro: weekly ? 'Here’s what happened while you were away.' : null, hero: weekly ? photo('community') : null, blocks, cta: { label: 'Open Community', href: `${SITE}/community` }, userId, group: 'community', groupLabel: 'Community activity' }),
    text: `${title}\n\n${shown.map((n, k) => `- ${lines[k]}${n.post_id ? `: ${SITE}/community/p/${n.post_id}` : ''}`).join('\n')}${more > 0 ? `\nand ${more} more.` : ''}\n\nOpen Community: ${SITE}/community${footerText(userId, 'community')}`,
    headers: headers(userId, 'community'),
  };
}

export function announcementEmail({ to, userId, ann }) {
  const title = String(ann.title || 'News from ayna').slice(0, 120);
  const atts = announcementAttachments(ann.attachments);
  const attsText = atts.length ? `\n\n${atts.map((a) => `- ${a.title}: ${a.href}`).join('\n')}` : '';
  return {
    to: [to], from: FROM(), reply_to: REPLY_TO(), subject: title,
    html: layout({ sticker: 'From the ayna team', preheader: richToText(ann.body || '').replace(/^\s*(?:[-•]|\d+[.)])\s+/gm, '').replace(/\s+/g, ' ').trim().slice(0, 120) || title, title, bodyHtml: richToHtml(ann.body || '') + attachmentsHtml(atts), cta: { label: 'Read it in Community', href: `${SITE}/community?tab=announcements` }, userId, group: 'announcements', groupLabel: 'ayna announcements' }),
    text: `${title}\n\n${richToText(ann.body || '')}${attsText}\n\nRead it in Community: ${SITE}/community${footerText(userId, 'announcements')}`,
    headers: headers(userId, 'announcements'),
  };
}

/* ---------- sending ---------- */

/** Sends up to 100 emails per Resend batch call. Returns { sent, failed }. */
export async function sendBatch(emails, fetchImpl = fetch) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error('RESEND_API_KEY is not configured');
  let sent = 0; let failed = 0;
  for (let i = 0; i < emails.length; i += 100) {
    // PCOS is now PMOS in everything people read (links are left as they are).
    const chunk = emails.slice(i, i + 100).map((e) => ({
      ...e,
      ...(e.subject ? { subject: renamePcos(e.subject) } : {}),
      ...(e.html ? { html: renamePcos(e.html) } : {}),
      ...(e.text ? { text: renamePcos(e.text) } : {}),
    }));
    const r = await fetchImpl('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(chunk),
    });
    if (r.ok) sent += chunk.length;
    else {
      failed += chunk.length;
      const body = await r.text().catch(() => '');
      console.error('[send-emails] Resend batch failed:', r.status, body.slice(0, 500));
    }
  }
  return { sent, failed };
}
