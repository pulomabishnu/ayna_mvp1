/* global process */
/**
 * Brand Studio usage, counted on the server so it works even when someone
 * declines cookies. One "brand_studio_visit" event each time a signed-in
 * person loads a company's Studio, at most one per person, company and hour.
 *
 * What it carries: the company name (brand), who is looking (brand, team or
 * team_preview) and a one-way code for the person (never their email or id),
 * so we can count people and return visits per company. No IP location, no
 * person profile, no product or health text. Brands are told about this on
 * the Account page and in the welcome screen.
 *
 * Only production reports, and BRAND_STUDIO_USAGE=0 turns it off.
 */
import { createHash } from 'node:crypto';

export function visitorCode(userId) {
  return `bs_${createHash('sha256').update(`brand-studio:${userId}`).digest('hex').slice(0, 16)}`;
}

export function visitEvent({ userId, brand, viewer, now = new Date() }) {
  const id = visitorCode(userId);
  const hour = now.toISOString().slice(0, 13);
  return {
    event: 'brand_studio_visit',
    timestamp: now.toISOString(),
    properties: {
      distinct_id: id,
      brand,
      viewer,
      surface: 'partner_studio',
      platform: 'web',
      source: 'server',
      $insert_id: `bsv:${id}:${brand}:${hour}`,
      $process_person_profile: false,
      $geoip_disable: true,
    },
  };
}

export function usageOn(env = process.env) {
  return env.VERCEL_ENV === 'production' && env.BRAND_STUDIO_USAGE !== '0' && Boolean(env.POSTHOG_PROJECT_KEY || env.VITE_PUBLIC_POSTHOG_KEY);
}

/** Never throws and never waits more than ~1.5s, so it can't slow or break the page. */
export async function recordVisit({ userId, brand, viewer, now }, { env = process.env, fetchImpl = fetch } = {}) {
  if (!usageOn(env) || !userId || !brand) return false;
  const key = env.POSTHOG_PROJECT_KEY || env.VITE_PUBLIC_POSTHOG_KEY;
  const host = (env.POSTHOG_HOST || 'https://us.i.posthog.com').replace(/\/$/, '');
  try {
    const r = await fetchImpl(`${host}/capture/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ api_key: key, ...visitEvent({ userId, brand, viewer, now }) }),
      signal: AbortSignal.timeout(1500),
    });
    return Boolean(r?.ok);
  } catch {
    return false;
  }
}
