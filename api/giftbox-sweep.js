/* global process */
/**
 * Hourly cron: takes gift box items off open orders when they sold out on a
 * resale platform (Reselling HQ status "Sold") and emails the winner a link to
 * pick something else or say "I'm ok" (api/_giftboxSwap.js).
 *
 * Safety gates, same idea as api/campaign-notify.js:
 *   1. CRON_SECRET must be set and sent as the Bearer token.
 *   2. GIFTBOX_AUTO_SOLD_OUT must be "1", otherwise this is a dry run: it
 *      reports what it WOULD take off and changes nothing.
 */
import { getServiceClient, setPrivateHeaders } from './_campaign.js';
import { isMissingColumn } from './_giftboxSheet.js';
import { sweepSoldOut } from './_giftboxSwap.js';

export default async function handler(req, res) {
  setPrivateHeaders(res);
  const secret = process.env.CRON_SECRET;
  if (!secret || (req.headers.authorization || '') !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  const db = getServiceClient();
  if (!db) return res.status(503).json({ error: 'unavailable' });
  try {
    const result = await sweepSoldOut(db);
    // Cron logs don't show response bodies, so say what happened (or would have).
    console.log('[giftbox-sweep]', JSON.stringify(result));
    return res.status(result.ok ? 200 : 502).json(result);
  } catch (e) {
    if (isMissingColumn(e, 'hq_id') || isMissingColumn(e, 'swap_')) {
      return res.status(200).json({ ok: false, error: 'migration_not_run', detail: 'Run supabase/migrations/20261205120000_giftbox_swap.sql' });
    }
    console.error('[giftbox-sweep]', e?.message || e);
    return res.status(500).json({ error: 'server_error' });
  }
}
