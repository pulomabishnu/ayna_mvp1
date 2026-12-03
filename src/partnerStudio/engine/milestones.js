/* Milestones: progress worth celebrating, from real activity and the brand's own fixes
   (Shopify and Etsy style "you reached" moments). Each one has a stable key so the weekly
   email can mention it once. Never simulated, never a rate on small numbers. */
import { engagementOf } from './engagement.js';
import { brandQuality } from './listingQuality.js';

const VIEW_STEPS = [10, 25, 50, 100, 250, 500, 1000];
const STORE_STEPS = [1, 10, 25, 50, 100];

/** All milestones for one brand: reached ones (newest tier first) and the next one with progress. */
export function milestones({ intel, catalog, edits = [] }) {
  const own = intel?.own || [];
  const brand = intel?.brand;
  const tot = own.reduce((a, p) => { const e = engagementOf(p); return { opened: a.opened + e.opened, buy: a.buy + e.buy }; }, { opened: 0, buy: 0 });
  const reached = [];
  for (const n of VIEW_STEPS) if (tot.opened >= n) reached.push({ key: `views-${n}`, title: `${n} product views`, detail: `Shoppers opened your products ${tot.opened} times on ayna so far.` });
  for (const n of STORE_STEPS) if (tot.buy >= n) reached.push({ key: `store-${n}`, title: n === 1 ? 'Your first click to your store' : `${n} clicks to your store`, detail: 'A click is a shopper going to your store or retailer from ayna. It is not a sale.' });
  if (own.length && intel?.headline?.fullReach === own.length) reached.push({ key: 'full-reach', title: 'Every product can be recommended to every shopper', detail: 'No matching rule is holding any of your products back.' });
  const q = brandQuality(catalog || [], brand);
  if (q.rows.length && q.average >= 80) reached.push({ key: 'quality-80', title: 'Listing quality of 80 or more', detail: `Your listings average ${q.average} out of 100.` });
  const live = (edits || []).filter((e) => e.status === 'done');
  if (live.length) reached.push({ key: 'first-edit-live', title: 'Your first edit is live on ayna', detail: 'The ayna team reviewed it and shoppers now see it.' });
  if (live.length >= 5) reached.push({ key: 'edits-5', title: '5 edits live on ayna' });

  const nextView = VIEW_STEPS.find((n) => tot.opened < n);
  const nextStore = STORE_STEPS.find((n) => tot.buy < n);
  const next = [];
  if (nextView) next.push({ key: `views-${nextView}`, title: `${nextView} product views`, have: tot.opened, need: nextView, unit: 'product views' });
  if (nextStore) next.push({ key: `store-${nextStore}`, title: nextStore === 1 ? 'Your first click to your store' : `${nextStore} clicks to your store`, have: tot.buy, need: nextStore, unit: nextStore === 1 ? 'click' : 'clicks' });
  if (q.rows.length && q.average < 80) next.push({ key: 'quality-80', title: 'Listing quality of 80', have: q.average, need: 80, unit: 'points' });
  return { reached: reached.reverse(), next };
}
