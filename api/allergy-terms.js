/* global process */
/**
 * Allergies and medicines typed in the quiz that ayna did not recognize.
 *
 *   POST  /api/allergy-terms { terms?: string[], medications?: string[] }   anyone (the quiz works
 *         signed out). Counts each cleaned word once; stores no user, session or other answer.
 *         Off unless ALLERGY_TERMS_COLLECT=1.
 *   GET   /api/allergy-terms?review=1   ayna team: every word with counts and its review.
 *   PATCH /api/allergy-terms { kind, term, status, mappedTo }   ayna team: map to a known allergen
 *         or medicine ('mapped'), accept as new ('new': brands are asked about it), 'dismissed', or
 *         back to 'pending'.
 *
 * Brands see a reviewed word only once at least ALLERGY_MIN_PEOPLE devices typed it in the last
 * 90 days (allergyAsks, used by /api/partner-studio).
 */
import { verifyUser, getServiceClient } from './_usageLimit.js';
import { accessFor } from './_partnerStudio/access.js';
import { rateLimit, getClientIp } from './_rateLimit.js';
import { cleanTerm } from '../src/utils/allergyTerms.js';
import { ALLERGEN_BY_ID } from '../src/matching/ontology.js';
import { MEDICATIONS } from '../src/matching/medications.js';

export const ALLERGY_MIN_PEOPLE = 10;
export const KINDS = ['allergy', 'medication'];
export const collectOn = () => process.env.ALLERGY_TERMS_COLLECT === '1';
const STATUSES = ['pending', 'mapped', 'new', 'dismissed'];
const monthOf = (d = new Date()) => `${d.toISOString().slice(0, 7)}-01`;
const MED_BY_GENERIC = Object.fromEntries(MEDICATIONS.map((m) => [m.generic, m]));
const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);

/** Pure: a mapping target is valid for its kind. */
export const validTarget = (kind, id) => (kind === 'medication' ? Boolean(MED_BY_GENERIC[id]) : Boolean(ALLERGEN_BY_ID[id]));
/** Pure: the label brands and the team see for a mapping target. */
export const targetLabel = (kind, id) => (kind === 'medication' ? (MED_BY_GENERIC[id] ? cap(MED_BY_GENERIC[id].generic) : id) : ALLERGEN_BY_ID[id]?.option || id);

/** Pure: fold monthly rows and reviews into one list per kind and word, busiest first. */
export function summarize(counts, reviews, { now = new Date() } = {}) {
  const since = new Date(now.getTime() - 90 * 86400000).toISOString().slice(0, 7);
  const key = (r) => `${r.kind || 'allergy'}|${r.term}`;
  const by = new Map();
  for (const r of counts || []) {
    const x = by.get(key(r)) || { kind: r.kind || 'allergy', term: r.term, total: 0, last90: 0 };
    x.total += r.count;
    if (String(r.month).slice(0, 7) >= since) x.last90 += r.count;
    by.set(key(r), x);
  }
  for (const v of reviews || []) if (!by.has(key(v))) by.set(key(v), { kind: v.kind || 'allergy', term: v.term, total: 0, last90: 0 });
  const rev = Object.fromEntries((reviews || []).map((v) => [key(v), v]));
  return [...by.values()].map((x) => { const r = rev[`${x.kind}|${x.term}`]; return { ...x, status: r?.status || 'pending', mappedTo: r?.mapped_to || null, reviewedAt: r?.reviewed_at || null }; })
    .sort((a, b) => b.last90 - a.last90 || b.total - a.total || a.term.localeCompare(b.term));
}

/** Reviewed words enough shoppers typed, for brands. Counts only; never who. */
export async function allergyAsks(admin, { min = ALLERGY_MIN_PEOPLE, now = new Date() } = {}) {
  if (!collectOn() || !admin) return [];
  try {
    const [{ data: counts, error: e1 }, { data: reviews, error: e2 }] = await Promise.all([
      admin.from('allergy_term_counts').select('kind, term, month, count').limit(5000),
      admin.from('allergy_terms').select('kind, term, status, mapped_to, reviewed_at').in('status', ['mapped', 'new']),
    ]);
    if (e1 || e2) return [];
    const ok = new Set((reviews || []).map((r) => `${r.kind || 'allergy'}|${r.term}`));
    return summarize(counts, reviews, { now }).filter((x) => ok.has(`${x.kind}|${x.term}`) && x.last90 >= min)
      .map((x) => ({ kind: x.kind, term: x.term, people: x.last90, status: x.status, mappedTo: x.mappedTo, label: x.mappedTo ? targetLabel(x.kind, x.mappedTo) : x.kind === 'medication' ? cap(x.term) : x.term }));
  } catch {
    return [];
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method === 'POST') {
    if (!collectOn()) return res.status(404).json({ error: 'not_found' });
    const limit = await rateLimit(`allergy-terms:${getClientIp(req)}`, { max: 10, windowSec: 3600 });
    if (!limit.ok) return res.status(429).json({ error: 'rate_limited' });
    const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : req.body || {};
    const clean = (xs) => [...new Set((Array.isArray(xs) ? xs : []).slice(0, 5).map(cleanTerm).filter(Boolean))];
    const rows = [...clean(body.terms).map((t) => ['allergy', t]), ...clean(body.medications).map((t) => ['medication', t])];
    if (!rows.length) return res.status(204).end();
    const admin = getServiceClient();
    if (!admin) return res.status(503).json({ error: 'unavailable' });
    const m = monthOf();
    for (const [k, t] of rows) {
      const { error } = await admin.rpc('bump_allergy_term', { k, t, m });
      if (error) return res.status(502).json({ error: 'save_failed' });
    }
    return res.status(204).end();
  }

  if (req.method !== 'GET' && req.method !== 'PATCH') { res.setHeader('Allow', 'GET, POST, PATCH'); return res.status(405).json({ error: 'method_not_allowed' }); }
  if (process.env.PARTNER_STUDIO_ENABLED !== '1' || !collectOn()) return res.status(404).json({ error: 'not_found' });
  const { user, error, admin } = await verifyUser(req);
  if (error || !user || !admin) return res.status(error === 'auth_required' || error === 'invalid_session' ? 401 : 503).json({ error: error || 'auth_required' });
  const access = await accessFor(admin, user);
  if (!access.team) return res.status(403).json({ error: 'forbidden' });

  if (req.method === 'GET') {
    const [{ data: counts, error: e1 }, { data: reviews, error: e2 }] = await Promise.all([
      admin.from('allergy_term_counts').select('kind, term, month, count').limit(5000),
      admin.from('allergy_terms').select('kind, term, status, mapped_to, reviewed_at'),
    ]);
    if (e1 || e2) return res.status(502).json({ error: 'load_failed' });
    return res.status(200).json({
      terms: summarize(counts, reviews),
      targets: {
        allergy: Object.values(ALLERGEN_BY_ID).map((a) => ({ id: a.id, label: a.option })),
        medication: MEDICATIONS.map((x) => ({ id: x.generic, label: `${cap(x.generic)}${x.brands?.length ? ` (${x.brands.slice(0, 2).join(', ')})` : ''}` })).sort((a, b) => a.label.localeCompare(b.label)),
      },
      minForBrands: ALLERGY_MIN_PEOPLE,
    });
  }

  const body = req.body || {};
  const kind = KINDS.includes(body.kind) ? body.kind : 'allergy';
  const term = cleanTerm(body.term);
  if (!term || !STATUSES.includes(body.status)) return res.status(400).json({ error: 'bad_request' });
  if (body.status === 'mapped' && !validTarget(kind, body.mappedTo)) return res.status(400).json({ error: 'pick_target' });
  const row = { kind, term, status: body.status, mapped_to: body.status === 'mapped' ? body.mappedTo : null, reviewed_by: String(user.email).toLowerCase(), reviewed_at: new Date().toISOString() };
  const { error: e } = await admin.from('allergy_terms').upsert(row, { onConflict: 'kind,term' });
  if (e) return res.status(502).json({ error: 'save_failed' });
  return res.status(200).json({ term: row });
}
