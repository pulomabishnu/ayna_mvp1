/** How many photos ayna shows for a product. Shoppers want at least two: the product, and the label or it in use. */
export const PHOTO_GOAL = 2;
export const photoCount = (p) => new Set([p?.listing?.image, ...((p?.listing?.images) || [])].filter(Boolean)).size;
/** Products with fewer photos than the goal. */
export const needPhotos = (products = []) => products.filter((p) => photoCount(p) < PHOTO_GOAL);
