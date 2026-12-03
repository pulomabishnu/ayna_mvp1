/**
 * What shoppers searched for on ayna (PostHog search_performed), for Brand Studio's
 * "What shoppers searched for" report. Approved by Ameera, Dec 3, 2026.
 *
 * Privacy: ayna never records the typed search text (it can name a condition). This file
 * holds only the fixed topic each search was sorted into and, when a search clearly matched
 * one catalog product, that product's id. Counts are different people, ayna team accounts
 * (is_internal on the event or the person) and detected bots excluded.
 *
 * people   different people who searched at least once
 * topics   people per search topic ('all' = matched no single topic, '' = sent before topics were recorded)
 * matched  people whose search clearly matched one product (topMatchedProductId)
 *
 * Refresh (execute-sql), window Aug 29 to Dec 2, 2026:
 *   SELECT toString(properties.category), uniq(person_id) ... GROUP BY 1
 *   SELECT toString(properties.topMatchedProductId), uniq(person_id) ... WHERE it is set GROUP BY 1
 *   SELECT uniq(person_id), count() ...
 *   all with event = 'search_performed' and the three exclusions above.
 */
export const SEARCH_FROM = '2026-08-29';
export const SEARCH_TO = '2026-12-02';

export const SEARCHES = {
  people: 186,
  searches: 528,
  // Different people with at least one search that fit no single topic ('all' or not recorded).
  unsorted: 161,
  topics: {
    all: 104,
    '': 61,
    menopause: 9,
    fertility: 8,
    pad: 7,
    postpartum: 6,
    'pelvic-floor': 4,
    'cramp-relief': 4,
    tampon: 1,
    'period-underwear': 1,
    supplement: 1,
  },
  matched: {
    'p-spearmint-pcos': 4,
    'p-creatine-womens': 3,
    'p-oboo-cool-spray': 3,
    's-natalist': 2,
    'p-neycher-hydrobloom-gel': 2,
    'p-buni-transform-scar-body-oil': 2,
    'p-uberlube': 1,
    'p-flo-gummies': 1,
    'p-azo-test': 1,
    'p-naya-applicator-kit': 1,
    'p-happyhead-hair-growth-supplements': 1,
    'p-neycher-vaginal-moisturizer': 1,
  },
};

/** Pure: what one brand may see. Topics are platform-wide (fixed buckets, no text); matched counts only for the brand's own products. */
export function searchesFor(ownIds, data = SEARCHES) {
  const own = new Set(ownIds || []);
  return {
    range: { from: SEARCH_FROM, to: SEARCH_TO },
    people: data.people,
    searches: data.searches,
    topics: Object.entries(data.topics).filter(([k]) => k && k !== 'all').map(([id, people]) => ({ id, people })).sort((a, b) => b.people - a.people),
    unsorted: data.unsorted ?? Math.max(data.topics.all || 0, data.topics[''] || 0),
    matched: Object.entries(data.matched).filter(([id]) => own.has(id)).map(([id, people]) => ({ id, people })).sort((a, b) => b.people - a.people),
  };
}
