/* Metric names and formal definitions, in one place so every page uses the same
   words (Nov 28 wording guide: Product appearances, Product views, Clicks to
   retailer, Click-through rate; team sync Nov 29: put the definition in the (i)). */

/** The one name each metric has, everywhere. */
export const NAME = {
  seen: 'Product appearances',
  opened: 'Product views',
  detail: 'Website page views',
  buy: 'Clicks to retailer',
  ctr: 'Click-through rate',
  share: 'Share of product views',
};

/** Lower-case forms for sentences ("4 product views"). */
export const noun = (key, n) => {
  const one = { seen: 'product appearance', opened: 'product view', detail: 'website page view', buy: 'click to retailer' }[key];
  const many = { seen: 'product appearances', opened: 'product views', detail: 'website page views', buy: 'clicks to retailer' }[key];
  return `${n} ${n === 1 ? one : many}`;
};

export const DEF = {
  seen: 'Product appearances: different people who had the product on screen in a list on the Explore page (tracked since Oct 28). Counted once per person per product.',
  opened: 'Product views: different people who opened the product’s details in the ayna app or website. Counted once per person per product. This is the denominator of click-through rate.',
  detail: 'Website page views: different people who opened the product’s full page on the ayna website. The app shows details in a panel instead, so this is always smaller than product views.',
  buy: 'Clicks to retailer: different people who pressed Buy now or a retailer link for the product, counted once per product. A click is not a purchase: the sale happens on your site or the retailer’s.',
  ctr: 'Click-through rate = clicks to retailer ÷ product views × 100. Of the people who viewed the product, the share who clicked out to buy.',
  share: 'Share of product views = product views on your products ÷ product views on every product in the same categories × 100.',
  avgBrand: 'Average competitor = the total for every other brand in the comparison divided by the number of those brands that had at least one product view.',
  rank: 'Rank among brands by product views, out of every brand in the comparison with at least one product view. Ties share a rank.',
  fresh: 'Up to date: ayna checked this product’s facts (price, ingredients, warnings) against your own product page within the review window. "Past review" means the check is overdue, not that anything is wrong.',
  traffic: 'ayna site traffic: different people who visited the ayna website or opened the ayna app in the period, ayna team and bots excluded. Platform-wide, not specific to your brand.',
};

/** Compare a value with the competitor average: above, about the same (within 10% of it) or below. */
export function vsAverage(mine, avg) {
  if (mine == null || avg == null) return null;
  if (avg === 0) return mine > 0 ? 'above' : 'same';
  const r = mine / avg;
  return r > 1.1 ? 'above' : r < 0.9 ? 'below' : 'same';
}
export const VS_LABEL = { above: 'Above average', same: 'About average', below: 'Below average' };

/** Counts under this are shown, but flagged as too small to read much into. */
export const SMALL = 30;
