/* Monthly brief numbers. Pure, so the page, the text copy and the CSV agree. */
import { brandSnapshot, recommendationsFor } from './market.js';
import { discoveryFor } from './discovery.js';
import { readinessFor } from './readiness.js';
import { groupActions } from './actionGroups.js';
import { rangeOf } from './filters.js';
import { activityHidden } from './privacy.js';

export const short = (name, brand) => (name.toLowerCase().startsWith(`${String(brand).toLowerCase()} `) ? name.slice(String(brand).length + 1) : name);
const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

/** Pure: every number in the brief, so the page, the text copy and the CSV agree. */
export function buildBrief(data, b, actionState = {}) {
  const brand = b.brand || b.name;
  const name = b.displayName || brand;
  const s = brandSnapshot(data.catalog, brand);
  const d = discoveryFor(data.catalog, brand);
  const r = readinessFor(b, data.catalog);
  const recs = recommendationsFor(data.categories, brand);
  const actions = groupActions(b.actions || [], b.categories, b.brand || b.name).filter((a) => (actionState[a.id] || 'open') !== 'done' && a.effort !== 'none').slice(0, 3);
  const top = s.products.find((p) => p.opened) || null;
  const bestCat = [...s.categories].sort((x, y) => (y.myShare || 0) - (x.myShare || 0))[0] || null;
  // Bottom line up front: three plain sentences a busy reader can stop after.
  const checked = (r.products || []).filter((p) => p.score != null);
  const ready = checked.filter((p) => Object.entries(p.checks || {}).every(([k, v]) => k === 'fresh' || v !== false)).length;
  const hidden = activityHidden(data);
  const bestRec = [...recs].sort((x, y) => (y.share || 0) - (x.share || 0))[0];
  const summary = [
    hidden ? null : `${s.tot.opened} product views and ${s.tot.buy} clicks to retailer, ${rangeOf(data)}.`,
    checked.length ? `${ready} of ${checked.length} products are ready to be recommended.` : null,
    bestRec ? `In the recommendation test, you fill ${Math.round(bestRec.share || 0)}% of top-3 spots in ${String(bestRec.label).toLowerCase()}.` : null,
  ].filter(Boolean);
  return { name, brand, s, d, r, recs, actions, top, bestCat, hidden, range: rangeOf(data), summary };
}

export function briefText(x) {
  const activity = x.hidden ? ['Real activity on ayna', '- Private: too few different people behind these numbers', ''] : [
    'Real activity on ayna',
    `- Product views: ${x.s.tot.opened}`,
    `- Clicks to retailer: ${x.s.tot.buy} (clicks, not purchases)`,
    `- Website page views: ${x.s.tot.detail}`,
    x.top ? `- Most viewed product: ${short(x.top.name, x.name)} (${x.top.opened})` : '- No product views yet',
    '',
    'How shoppers found you (website)',
    `- Search: ${x.d.me.search}, browsing: ${x.d.me.browse}, elsewhere: ${x.d.me.other}`,
    '',
  ];
  const lines = [
    `${x.name}: ayna Partner Studio brief (${x.range})`,
    '',
    ...(x.summary?.length ? ['In short', ...x.summary.map((t) => `- ${t}`), ''] : []),
    ...activity,
    'Product information',
    x.r.score != null ? `- Listing checks passed: ${x.r.score}%` : '- Not checked yet',
    ...x.r.gaps.slice(0, 3).map((g) => `- ${g.label}: ${g.products.map((n) => short(n, x.name)).join(', ')}`),
    '',
    'Product match simulation (test shoppers, not actual activity)',
    ...(x.recs.length ? x.recs.map((rc) => `- ${rc.label}: ${rc.mine} selections, ${Math.round(rc.share ?? 0)}% of top-3 spots`) : ['- Not in the simulation yet']),
    '',
    'Recommended actions',
    ...(x.actions.length ? x.actions.map((a, k) => `${k + 1}. ${a.title}`) : ['- Nothing open']),
  ];
  return lines.join('\n');
}

export function briefCsv(x) {
  const rows = [
    ['section', 'metric', 'value'],
    ...(x.hidden ? [['activity', 'private_below_minimum_people', 'yes']] : [
    ['activity', 'product_views', x.s.tot.opened],
    ['activity', 'clicks_to_retailer', x.s.tot.buy],
    ['activity', 'website_page_views', x.s.tot.detail],
    ['activity', 'product_appearances', x.s.tot.seen],
    ['discovery', 'from_search', x.d.me.search],
    ['discovery', 'from_browsing', x.d.me.browse],
    ['discovery', 'from_elsewhere', x.d.me.other],
    ]),
    ['readiness', 'average_percent', x.r.score ?? ''],
    ...x.recs.map((rc) => ['simulation', `${rc.id}_selections`, rc.mine]),
    ...(x.hidden ? [] : x.s.products.map((p) => ['product', p.name, `views=${p.opened}; clicks=${p.buy}`])),
  ];
  return rows.map((r) => r.map(csvCell).join(',')).join('\n');
}
