/* global process */
/**
 * POST /api/find-friends  { hashes: [sha256 hex of +E164 numbers] }   (signed in)
 *
 * "Find friends from your contacts" (founder, Dec 14: "can they link their phone numbers so friends can find
 * them"). The app hashes the numbers in the phone (SHA-256 of +1XXXXXXXXXX) and sends only the hashes. The
 * server compares them with the hashes of numbers that are verified AND opted in to "Let friends find me by my
 * phone number" (phone_numbers.discoverable), and returns those people's public Community profile.
 *
 * Nothing sent here is stored or logged. A phone number hash can be reversed by trying every number, so the
 * privacy text never calls this anonymous; it says the numbers are compared and not kept.
 * Only opted-in people can be found; blocked people (either way) never show.
 */
import { createHash } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { verifyUser } from './_usageLimit.js';
import { rateLimit } from './_rateLimit.js';

const MAX_HASHES = 2000;

let _admin = null;
function admin() {
  if (_admin) return _admin;
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  _admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return _admin;
}

export const phoneHash = (e164) => createHash('sha256').update(String(e164)).digest('hex');

export function matchHashes(rows, hashes, selfId) {
  const want = new Set(hashes);
  return (rows || []).filter((r) => r.user_id !== selfId && want.has(phoneHash(r.phone_number))).map((r) => ({ userId: r.user_id, hash: phoneHash(r.phone_number) }));
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return res.status(204).end();
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { user, error } = await verifyUser(req);
  if (!user) return res.status(401).json({ error });
  const rl = await rateLimit(`find-friends:${user.id}`, { max: 10, windowSec: 3600, failClosed: false });
  if (!rl.ok) return res.status(429).json({ error: 'too_many_attempts' });

  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  const hashes = (Array.isArray(body.hashes) ? body.hashes : []).filter((h) => /^[a-f0-9]{64}$/.test(String(h))).slice(0, MAX_HASHES);
  if (!hashes.length) return res.status(200).json({ friends: [] });

  const db = admin();
  if (!db) return res.status(503).json({ error: 'not_configured' });
  const { data: rows, error: e1 } = await db.from('phone_numbers').select('user_id, phone_number').eq('is_verified', true).eq('discoverable', true).limit(50000);
  if (e1) return res.status(200).json({ friends: [] });
  const hits = matchHashes(rows, hashes, user.id);
  if (!hits.length) return res.status(200).json({ friends: [] });
  const ids = hits.map((h) => h.userId);
  const [{ data: profiles }, { data: blocks, error: blockErr }] = await Promise.all([
    db.from('community_profiles').select('user_id, username, display_name, avatar_url').in('user_id', ids),
    db.from('community_blocks').select('blocker_id, blocked_id').or(`blocker_id.eq.${user.id},blocked_id.eq.${user.id}`),
  ]);
  // Dec 16 review: if the block list can't be read, show nobody rather than risk showing someone she blocked.
  if (blockErr || !Array.isArray(blocks)) return res.status(503).json({ error: 'try_again' });
  const blocked = new Set(blocks.flatMap((b) => [b.blocker_id, b.blocked_id]));
  const byId = new Map((profiles || []).map((p) => [p.user_id, p]));
  const friends = hits.filter((h) => !blocked.has(h.userId) && byId.get(h.userId)?.username).map((h) => {
    const p = byId.get(h.userId);
    return { userId: h.userId, hash: h.hash, username: p.username, displayName: p.display_name || null, avatarUrl: p.avatar_url || null };
  });
  return res.status(200).json({ friends });
}
