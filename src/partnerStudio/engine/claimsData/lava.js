/**
 * Lava: claims quoted from each live product page, with what the page cites.
 * Read Dec 3, 2026. Draft until an ayna reviewer signs off.
 */
const L = 'https://mylavalube.com/products';

export const BRAND = {
  brand: 'Lava',
  checked: '2026-12-03',
  method: 'Read from the live product pages',
  review: { status: 'draft', by: null, at: null },
};

export const PRODUCTS = [
  {
    sku: 'p-lava-lube', category: 'intimate-care', brand: 'Lava', name: 'Lava Lube', url: `${L}/personal-lubricant`, price: 29.99, format: '4 oz silicone lubricant',
    study: null,
    pageFacts: { fragrance: 'no', preservatives: 'no', dyes: 'no', note: 'Page: preservative, dye and fragrance free. Ingredients: cyclopentasiloxane, dimethicone, dimethiconol. Says it works with condoms.' },
    claims: [
      { text: 'without interfering with your body’s natural chemistry', topic: 'ph_odor', backing: 'none' },
      { text: 'a clean, body safe formula', topic: 'safety', backing: 'none' },
      { text: 'the glide lasts longer than water based lubes', topic: 'intimacy', backing: 'none' },
      { text: 'Is it safe with condoms? Yes!', topic: 'safety', backing: 'none', where: 'FAQ', note: 'No compatibility testing named.' },
    ],
  },
  {
    sku: 'p-lava-lit-intimacy-balm', category: 'intimate-care', brand: 'Lava', name: 'Lava Lit Intimacy Balm', url: `${L}/lava-lit`, price: 34.99, format: 'Balm stick',
    study: null,
    pageFacts: { note: 'Ingredient list includes "Flavor" and menthol; no fragrance statement.' },
    claims: [
      { text: 'designed to enhance sensation and elevate your intimacy ritual', topic: 'intimacy', backing: 'none' },
      { text: 'Created by a pelvic health expert', topic: 'experts', backing: 'unnamed_study', note: 'Expert not named.' },
      { text: 'Creates a warming, tingling sensation to enhance awareness and pleasure', topic: 'intimacy', backing: 'none' },
    ],
  },
  {
    sku: 'p-lava-lush-massage-oil-bar', category: 'intimate-care', brand: 'Lava', name: 'Lava Lush Solid Body and Massage Oil Bar', url: `${L}/lava-lush`, price: 24.99, format: 'Solid oil bar',
    study: null,
    pageFacts: { fragrance: 'yes', note: 'Ingredient list includes Fragrance (Parfum); "naturally scented with amber, sandalwood and cedarwood".' },
    claims: [
      { text: 'Moisturizers and nourishes dry skin.', topic: 'dryness', backing: 'none' },
      { text: 'Deeply hydrating and built for connection.', topic: 'dryness', backing: 'none' },
    ],
  },
  {
    sku: 'p-lava-to-go', category: 'intimate-care', brand: 'Lava', name: 'Lava To-Go Lubricant Sachets', url: `${L}/lava-to-go-1`, price: 16.99, format: '7 x 2 mL sachets',
    study: null,
    pageFacts: { fragrance: 'no', preservatives: 'no', dyes: 'no', note: 'Page: no preservatives, dyes or fragrance; image says FDA 510(k) cleared and hypoallergenic.' },
    claims: [
      { text: 'Clean Care, Backed by Science', topic: 'clinical', backing: 'unnamed_study', where: 'Image caption', note: 'No study named.' },
      { text: 'hypoallergenic', topic: 'safety', backing: 'none', where: 'Image caption', note: 'No test named.' },
      { text: 'FDA 510(k) cleared', topic: 'safety', backing: 'none', where: 'Image caption', note: 'No clearance number given. A clearance covers intended use, not every claim.' },
      { text: 'works with condoms and your natural chemistry', topic: 'safety', backing: 'none' },
    ],
  },
  {
    sku: 'p-lava-ritual-bundle', category: 'intimate-care', brand: 'Lava', name: 'Lava Ritual Bundle', url: `${L}/the-lava-ritual-bundle`, price: 55, format: 'Lube, 7 sachets and towel',
    study: null,
    claims: [
      { text: 'Our premium formula for smooth glide and deeper connection.', topic: 'intimacy', backing: 'none' },
    ],
  },
];
