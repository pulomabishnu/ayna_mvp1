/**
 * ayna platform traffic (PostHog), for the Overview's "ayna site traffic" tile
 * (team sync, Nov 29: show brands how much traffic ayna brings). Platform-wide
 * totals only: no people, no brand split, no health data. ayna team accounts
 * (is_internal on the event or the person) and detected bots are excluded.
 *
 * people     different people with any event on the website or in the app
 * web        different people with a website page view
 * openers    different people who opened at least one product card
 * pageviews  website page views
 * months     per calendar month (Aug starts Aug 29; Dec runs to Dec 14), with
 *            people, product openers and page views for the period filter
 *
 * Refresh: SELECT uniq(person_id), uniqIf(person_id, event='$pageview'),
 * uniqIf(person_id, event='product_card_opened'), countIf(event='$pageview')
 * FROM events WHERE <window> AND coalesce(properties.is_internal,false) != true
 * AND coalesce(person.properties.is_internal,false) != true
 * AND coalesce(properties.$virt_is_bot,false) != true (and GROUP BY toStartOfMonth(timestamp) for months).
 */
export const TRAFFIC = {
  from: '2026-08-29',
  to: '2026-12-14',
  people: 8851,
  web: 8576,
  openers: 229,
  pageviews: 13414,
  months: [
    { month: '2026-08', people: 166, openers: 18, pageviews: 270, partial: true },
    { month: '2026-09', people: 1113, openers: 101, pageviews: 2034 },
    { month: '2026-10', people: 1165, openers: 96, pageviews: 2975 },
    { month: '2026-11', people: 4626, openers: 17, pageviews: 5613 },
    { month: '2026-12', people: 1899, openers: 13, pageviews: 2522, partial: true },
  ],
};
