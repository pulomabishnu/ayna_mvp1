/* Formal metric definitions shown in the (i) tips (team sync, Nov 29: "include the
   definition in the eye" so smaller brands know exactly what each number means).
   One place, so every page words a metric the same way. */
export const DEF = {
  seen: 'Card appearances: different people who had one of your product cards on screen in a list (Explore page only, tracked since Oct 28). Counted once per person per product.',
  opened: 'Product card opens: different people who tapped a product card to open its details panel in the ayna app or website. Counted once per person per product. This is the "impression" in click-through rate.',
  detail: 'Full product page views: different people who went one step further and opened the product’s own full page on the ayna website. The app shows details in the card panel only, so this number is always smaller than card opens.',
  buy: 'Clicks to retailer: different people who pressed Buy now or a retailer link on one of your products, counted once per product. A click is not a purchase; the sale happens on your site or the retailer’s.',
  ctr: 'Click-through rate (CTR) = clicks to retailer ÷ product card opens × 100. The same idea as CTR on Amazon or Shopify: of the people who opened your listing, the share who clicked out to buy.',
  share: 'Share of card opens = card opens on your products ÷ all card opens on products in the same categories × 100.',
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
