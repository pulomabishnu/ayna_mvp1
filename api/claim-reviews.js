/* global process */
/**
 * Claim research sign-off.
 *
 *   PATCH /api/claim-reviews { brand, status: 'reviewed' | 'draft', note? }   ayna team only.
 *
 * reviewFor() is read by /api/partner-studio so brands see "Reviewed by the ayna team on <date>"
 * instead of "Draft". Off unless PARTNER_STUDIO_CLAIM_REVIEWS=1 (needs migration 20261203150000).
 */
import { verifyUser } from './_usageLimit.js';
import { accessFor } from './_partnerStudio/access.js';
import { researchMeta } from '../src/partnerStudio/engine/claimsResearch.js';

export const reviewsOn = () => process.env.PARTNER_STUDIO_ENABLED === '1' && process.env.PARTNER_STUDIO_CLAIM_REVIEWS === '1';

/** The stored sign-off for one brand, or null. Fails quietly to null (the file's draft status stands). */
export async function reviewFor(admin, brand) {
  if (!reviewsOn() || !admin || !brand) return null;
  try {
    const { data, error } = await admin.from('claim_reviews').select('brand, status, note, reviewed_by, reviewed_at').eq('brand', brand).maybeSingle();
    return error || !data ? null : { status: data.status, note: data.note || null, by: data.reviewed_by || null, at: data.reviewed_at || null };
  } catch {
    return null;
  }
}

/** Pure: apply a sign-off to the brand's catalog items so every page and export agrees. */
export function applyReview(catalog, brand, review) {
  if (!review) return catalog;
  return catalog.map((p) => (p.brand === brand && p.research ? { ...p, research: { ...p.research, review: review.status } } : p));
}

export default async function handler(req, res) {
  if (!reviewsOn()) return res.status(404).json({ error: 'not_found' });
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'PATCH') { res.setHeader('Allow', 'PATCH'); return res.status(405).json({ error: 'method_not_allowed' }); }
  const { user, error, admin } = await verifyUser(req);
  if (error || !user || !admin) return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
  const access = await accessFor(admin, user);
  if (!access.team) return res.status(403).json({ error: 'forbidden' });
  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {};
  const brand = String(body.brand || '').slice(0, 120);
  if (!researchMeta(brand)) return res.status(400).json({ error: 'not_researched' });
  if (!['reviewed', 'draft'].includes(body.status)) return res.status(400).json({ error: 'bad_status' });
  const note = body.note == null ? null : String(body.note).trim().slice(0, 1000) || null;
  const row = { brand: researchMeta(brand).brand, status: body.status, note, reviewed_by: String(user.email).toLowerCase(), reviewed_at: new Date().toISOString() };
  const { error: e } = await admin.from('claim_reviews').upsert(row, { onConflict: 'brand' });
  if (e) return res.status(502).json({ error: 'save_failed' });
  return res.status(200).json({ review: { status: row.status, note: row.note, by: row.reviewed_by, at: row.reviewed_at } });
}
