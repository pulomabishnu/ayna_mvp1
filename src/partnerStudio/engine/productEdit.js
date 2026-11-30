/* Product information edits from brands (team sync, Nov 29: brands change their own
   product facts and category tags in the dashboard). Pure: builds the form fields from
   the public listing facts and the message the ayna team reviews. Nothing goes live
   until the team checks it, so a brand can never change matching or safety data alone. */
import { nice } from './market.js';

export const EDIT_FIELDS = [
  { key: 'price', label: 'Price', has: (f) => f.price != null, current: (f) => (f.price != null ? `$${Number(f.price).toFixed(2)}` : null), hint: 'Current price and pack size, for example $18.99 for 30 ml.', rows: 1 },
  { key: 'summary', label: 'Description', has: (f) => f.summary, hint: 'A short, plain description of the product.', rows: 3 },
  { key: 'whoItsFor', label: 'Who it’s for', has: (f) => f.whoItsFor, hint: 'Who the product is made for, in plain words.', rows: 2 },
  { key: 'ingredients', label: 'Ingredients or materials', has: (f) => f.ingredients, hint: 'The full list exactly as it appears on the label.', rows: 3 },
  { key: 'howToUse', label: 'How to use', has: (f) => f.howToUse, hint: 'The use instructions from the label or your site.', rows: 3 },
  { key: 'warnings', label: 'Warnings', has: (f) => f.warnings, hint: 'Warnings printed on the label.', rows: 2 },
  { key: 'buyLink', label: 'Buy link', has: (f) => f.buyLink, hint: 'The product page shoppers should buy from.', rows: 1 },
  { key: 'stores', label: 'Where to buy', has: (f) => (f.stores || []).length > 0, current: (f) => ((f.stores || []).length ? f.stores.join(', ') : null), hint: 'Stores that carry it, separated by commas.', rows: 1 },
];

/** Safety facts the matching engine asks for before it can match shoppers who give safety answers. Codes match src/matching/score.js. */
export const SAFETY_FIELDS = [
  { key: 'allergen_info', label: 'Allergen information', hint: 'Common allergens it contains or is free from (for example latex, fragrance, nuts, soy), as on the label.' },
  { key: 'pregnancy_info', label: 'Pregnancy safety', hint: 'What the label or your medical team says about use in pregnancy.' },
  { key: 'breastfeeding_info', label: 'Breastfeeding safety', hint: 'What the label or your medical team says about use while breastfeeding.' },
  { key: 'interaction_info', label: 'Medicine interactions', hint: 'Known interactions with medicines, or "none known", with the source.' },
];

/** Every category in the catalog, for cross-tagging. */
export function categoryOptions(catalog) {
  const ids = [...new Set((catalog || []).filter((p) => !p.aggregate).map((p) => p.category).filter(Boolean))];
  return ids.map((id) => ({ id, label: nice(id) })).sort((a, b) => a.label.localeCompare(b.label));
}

/** The message sent to the ayna team: only fields the brand filled in, plus category changes. */
export function editMessage(product, values, { categories = [], current = [] } = {}) {
  const lines = [];
  if (values?.confirm) lines.push('Confirmed: the facts on ayna match our product page today.');
  for (const f of [...EDIT_FIELDS, ...SAFETY_FIELDS]) {
    const v = String(values?.[f.key] ?? '').trim();
    if (v) lines.push(`${f.label}: ${v}`);
  }
  const add = categories.filter((c) => !current.includes(c));
  const drop = current.filter((c) => !categories.includes(c));
  if (add.length) lines.push(`Add to categories: ${add.map(nice).join(', ')}`);
  if (drop.length) lines.push(`Remove from categories: ${drop.map(nice).join(', ')}`);
  const note = String(values?.note ?? '').trim();
  if (note) lines.push(`Note: ${note}`);
  if (!lines.length) return null;
  return { actionId: `edit-${product.id}`.slice(0, 120), actionTitle: `Product information update: ${product.name}`, body: lines.join('\n') };
}
