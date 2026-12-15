/**
 * How many different people are behind Partner Studio's activity numbers, by
 * group (PostHog, ENG_FROM to ENG_TO, same filters as engagement.js: ayna team
 * accounts on the event or the person, and detected bots, excluded).
 *
 * Minimum-people rule: a brand account is shown an activity number only when
 * at least COHORT_MIN different people are behind it. Ameera turned the rule
 * off on Nov 29, 2026 for brand testing (COHORT_MIN = 0). Set it back to 100
 * to turn it on again; groups not listed here then count as under the minimum.
 *
 * Columns: group|seen|opened|detail|buy|any (different people per action, and
 * different people with any product action). Server-only. No people, dates or
 * health data are kept. Refresh with the cohort query in the Partner Studio
 * project doc whenever engagement.js is refreshed. Not refreshed on Dec 15, 2026
 * (still Aug 29 to Nov 27): it gates nothing while COHORT_MIN is 0.
 */
export const COHORT_MIN = 0;

const RAW = `all|46|171|122|61|304
brand:AZO|1|2|0|0|3
brand:Alubri|8|3|7|1|16
brand:Always|3|13|7|4|22
brand:BUNI|31|21|1|6|51
brand:Connect Pelvic Floor Fitness|17|15|3|5|30
brand:Elitone|6|10|2|3|16
brand:Elvie|1|17|0|3|18
brand:Joylux|5|10|10|2|24
brand:LOLA|8|14|3|6|27
brand:LiM Method|30|11|5|2|43
brand:Momotaro Apotheca|28|7|5|1|38
brand:My Pelvic Bra|5|13|1|2|18
brand:Neycher|24|20|2|3|47
brand:Oboo|3|12|3|3|18
brand:Proov|7|16|3|7|25
brand:SootheHer|22|13|0|0|35
brand:Winx Health|27|13|7|4|44
brand:gina|5|10|4|1|16
cat:intimate-care|30|53|31|11|96
cat:pelvic-floor|41|29|9|8|72
cat:supplement|16|39|15|14|66
cat:pad|9|32|14|18|57`;

const KEYS = ['seen', 'opened', 'detail', 'buy', 'any'];
export const COHORTS = new Map(RAW.split('\n').map((line) => {
  const [group, ...nums] = line.split('|');
  return [group, Object.fromEntries(KEYS.map((k, i) => [k, Number(nums[i]) || 0]))];
}));

/** Different people behind one metric for a group ('all', 'brand:X' or 'cat:Y'); 0 when unknown. */
export const cohortOf = (group, metric = 'any') => COHORTS.get(group)?.[metric] ?? 0;
export const meetsMin = (group, metric = 'any', min = COHORT_MIN) => cohortOf(group, metric) >= min;
