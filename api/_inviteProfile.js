/* global process */
/**
 * Who sent an invite link (aynahealth.co/join?ref=CODE), for the link preview (Dec 15, Ameera:
 * "can it be their pfp, like {name} is inviting you"). The code is the first 10 hex characters of
 * the inviter's user id (src/utils/badges.js referralCodeFor).
 *
 * Only what she already shows publicly in the ayna Community: her display name (first word) or
 * @username, and her profile photo. Nothing else leaves the server. No profile = a generic preview.
 */
import { getServiceClient } from './_usageLimit.js';

export function codeFromQuery(raw) {
  const code = String(raw || '').trim().toLowerCase();
  return /^[0-9a-f]{10}$/.test(code) ? code : '';
}

/** The uuid range that starts with these 10 hex characters (8 + first 2 of the second group). */
export function uuidRangeFor(code) {
  const a = code.slice(0, 8);
  const b = code.slice(8, 10);
  return { lo: `${a}-${b}00-0000-0000-000000000000`, hi: `${a}-${b}ff-ffff-ffff-ffffffffffff` };
}

/** "Maya Kapoor" -> "Maya"; falls back to @username. */
export function inviterName(profile) {
  const first = String(profile?.display_name || '').trim().split(/\s+/)[0] || '';
  const clean = first.replace(/[^\p{L}\p{N}'.-]/gu, '').slice(0, 20);
  if (clean) return clean;
  const u = String(profile?.username || '').trim().slice(0, 24);
  return u ? `@${u}` : '';
}

export function avatarPublicUrl(path, base = process.env.SUPABASE_URL) {
  const p = String(path || '');
  if (!p || !base) return '';
  if (/^https:\/\//.test(p)) return p;
  return `${base.replace(/\/+$/, '')}/storage/v1/object/public/community-media/${p.split('/').map(encodeURIComponent).join('/')}`;
}

export async function findInviter(code) {
  if (!code) return null;
  const admin = getServiceClient();
  if (!admin) return null;
  const { lo, hi } = uuidRangeFor(code);
  try {
    const { data, error } = await admin.from('community_profiles')
      .select('user_id, username, display_name, avatar_url')
      .gte('user_id', lo).lte('user_id', hi).limit(2);
    if (error || !data || data.length !== 1) return null; // none, or ambiguous: generic preview
    const p = data[0];
    const name = inviterName(p);
    return name ? { name, avatar: avatarPublicUrl(p.avatar_url) } : null;
  } catch { return null; }
}
