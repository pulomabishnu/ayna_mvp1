# Brand Studio launch checklist (Dec 3, 2026)

Branch: `partner-studio-phase1`. Nothing here is on production. Do not merge to `main` until Ameera says so.

## Done

- Supabase (project MVP 1), applied Dec 3 with Ameera's approval. All additive, RLS on, service role only:
  - `brand_studio_subscriptions`, `brand_studio_commission_terms`
  - `brand_studio_messages`
  - `allergy_term_counts`, `allergy_terms`, function `bump_allergy_term`
  - `claim_reviews`
- Vercel env, Preview scoped to `partner-studio-phase1` only:
  - `PARTNER_STUDIO_ENABLED=1`, `PARTNER_STUDIO_SUBMISSIONS=1`, `PARTNER_STUDIO_BRAND_ACCESS=1` (Nov)
  - `PARTNER_STUDIO_MESSAGES=1`, `ALLERGY_TERMS_COLLECT=1`, `VITE_ALLERGY_TERMS=1`, `PARTNER_STUDIO_CLAIM_REVIEWS=1` (Dec 3)
- Privacy text for typed allergy and medicine words: consumer health data notice section 4 and privacy policy section 7. Nothing is sent when a shopper chose Keep analytics off or her browser sends Global Privacy Control.

## Ameera enters these herself (secrets, never handled by Claude)

| Variable | What it turns on | Where to get it |
| --- | --- | --- |
| `POSTHOG_PERSONAL_API_KEY`, `POSTHOG_PROJECT_ID` (434946) | Live Performance data and the Over time chart by week or month | PostHog > Settings > Personal API keys, read-only query scope |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Shared rate limits, including the 50 Ask ayna questions a month per brand. Without it each server counts on its own | Upstash console, or Vercel Marketplace |
| `BRAND_STUDIO_STRIPE_SECRET_KEY` (test key first), `BRAND_STUDIO_PRICE_ID` ($39/month), `BRAND_STUDIO_STRIPE_WEBHOOK_SECRET` | Billing page checkout | Stripe test mode |

## Needs a separate yes from Ameera

- `BRAND_STUDIO_BILLING_ENFORCED=1`: brands without an active subscription lose access.
- `BRAND_STUDIO_BILLING_LIVE=1` with a live Stripe key: real charges.
- Any of the flags above on Production, and merging this branch to `main`.

## Plan limits in code

- 3 people per brand (`SEAT_LIMIT`), 50 Ask ayna questions per brand per month (`ASK_MONTHLY_LIMIT`), ayna team exempt.
- Shopper counts: no rates under 30 shoppers, cohorts hidden under 10, typed words shown to brands only at 10+ people in 90 days.
