/**
 * Momotaro Apotheca: claims quoted from each live product page, with what the
 * page itself cites. Read Dec 3, 2026. Draft until an ayna reviewer signs off
 * (review.status). Short quotes only; the page is the source of record.
 *
 * pageFacts: label facts the page states, used to flag where ayna's listing
 * disagrees with the brand's own page. They are not applied to the catalog
 * automatically: a reviewer confirms each one first.
 */
const M = 'https://momotaroapotheca.com/products';

export const BRAND = {
  brand: 'Momotaro Apotheca',
  checked: '2026-12-03',
  method: 'Read from the live product pages',
  review: { status: 'draft', by: null, at: null },
};

export const PRODUCTS = [
  {
    sku: 'p-momotaro-salve', category: 'intimate-care', brand: 'Momotaro Apotheca', name: 'Soothe & Restore Salve', url: `${M}/salve`, price: 37, format: '30 mL salve',
    study: null,
    refs: { label: 'Page links lab and human studies of single ingredients (tea tree, calendula, goldenseal, coconut monolaurin) and says none tested the finished Salve' },
    pageFacts: { fragrance: 'no', note: 'Page states "no perfumes" and no synthetic fragrance. Contains tea tree.' },
    claims: [
      { text: 'Soothes external itching, burning and irritation alongside treatment.', topic: 'irritation', backing: 'none' },
      { text: 'designed to instantly comfort vulvovaginal dryness, itching, and irritation', topic: 'dryness', backing: 'none' },
      { text: 'shown to target bacteria and yeast at the source', topic: 'microbiome', backing: 'ingredient_study', source: { label: 'Vardeman et al., 2026 (lab study of a berberine extract)' }, note: 'Lab study against Gardnerella only; not about yeast or the Salve.' },
      { text: 'without disrupting your natural flora, pH, or hormones', topic: 'ph_odor', backing: 'none' },
      { text: 'Gentle on friendly bacteria', topic: 'microbiome', backing: 'ingredient_study', source: { label: 'Hammer et al., 1999 (tea tree, lab study)' }, note: 'Lab studies of single ingredients.' },
      { text: 'one of the best-studied plants for tender skin', topic: 'irritation', backing: 'ingredient_study', source: { label: 'Pommier et al., 2004 (calendula trial)' } },
      { text: 'Doctor recommended', topic: 'experts', backing: 'unnamed_study', note: 'No doctor named.' },
      { text: 'Safe for daily and regular use', topic: 'safety', backing: 'none' },
    ],
  },
  {
    sku: 'p-momotaro-daily-probiotic', category: 'supplement', brand: 'Momotaro Apotheca', name: 'Daily Probiotic', url: `${M}/probiotic`, price: 49, format: '30 capsules',
    study: 'Page points to an open-label 36-woman study, no placebo, of a supplier blend sharing 8 of its 10 strains (Martoni et al., 2022). Not this capsule.',
    claims: [
      { text: 'Clinically Formulated to Support pH Balance, BV & Yeast Infection', topic: 'clinical', backing: 'ingredient_study', source: { label: 'Martoni et al., 2022 (related strain blend, open label)' }, note: 'Related blend, not this product.' },
      { text: '10 strain-specific bacteria clinically proven to support optimal vaginal and gut health', topic: 'microbiome', backing: 'ingredient_study', note: 'Strains studied alone or in other blends; the page says so.' },
      { text: 'Consistent use helps minimize the chance of recurring issues', topic: 'microbiome', backing: 'none' },
      { text: 'Less belly pain and more regular stools than placebo after 6 weeks', topic: 'microbiome', backing: 'ingredient_study', source: { label: 'Martoni et al., 2020 (single strain, 331 adults, randomized)' } },
      { text: '25 billion active cultures help regulate flora and promote a healthy microbiome', topic: 'microbiome', backing: 'none' },
      { text: 'Doctor recommended', topic: 'experts', backing: 'unnamed_study', note: 'No doctor named.' },
    ],
  },
  {
    sku: 'p-momotaro-urinary-tract-supplement', category: 'supplement', brand: 'Momotaro Apotheca', name: 'Urinary Tract & Pelvic Health Super Supplement', url: `${M}/the-uti-supplement`, price: 35, format: '60 capsules',
    study: null,
    claims: [
      { text: 'Reduce recurrence of UTIs', topic: 'pelvic_floor', backing: 'ingredient_study', source: { label: 'Williams et al., 2023 (Cochrane review of cranberry)' } },
      { text: '30% lower risk of urinary tract symptoms with cranberry products across 50 trials', topic: 'pelvic_floor', backing: 'ingredient_study', source: { label: 'Williams et al., 2023 (Cochrane review)' } },
      { text: 'Recognized by the European Medicines Agency for traditional use in mild, recurring lower urinary tract discomfort', topic: 'pelvic_floor', backing: 'ingredient_study', source: { label: 'EMA uva-ursi monograph, 2018' } },
      { text: 'supports UTIs, interstitial cystitis, bladder discomfort, yeast infections, and bacterial vaginosis', topic: 'microbiome', backing: 'none', note: 'Yeast and BV rest on traditional use, no citation.' },
      { text: 'Effective for both acute and recurrent symptoms', topic: 'pelvic_floor', backing: 'none' },
      { text: 'Free of E. coli, Salmonella and Staph', topic: 'safety', backing: 'unnamed_study', note: 'Names an accredited lab; no result shown.' },
      { text: 'Doctor recommended', topic: 'experts', backing: 'unnamed_study', note: 'Says developed with OB-GYNs; none named.' },
    ],
  },
  {
    sku: 'p-momotaro-vaginal-suppository', category: 'intimate-care', brand: 'Momotaro Apotheca', name: 'Vaginal Suppository', url: `${M}/the-suppository`, price: 48, format: '14 suppositories',
    study: null,
    pageFacts: { fragrance: 'no', note: 'Page shows a "Perfume-Free" badge. Contains about 2% tea tree oil.' },
    claims: [
      { text: 'Temporary relief from the itching, burning, irritation and discharge of vaginal yeast infection and bacterial vaginosis.', topic: 'irritation', backing: 'none', note: 'Footnote: based on traditional homeopathic practice.' },
      { text: 'Quick relief for acute and recurrent symptoms.', topic: 'irritation', backing: 'none' },
      { text: 'Every ingredient in the Suppository was chosen for its record in published research', topic: 'clinical', backing: 'ingredient_study', source: { label: 'Pommier et al., 2004; Lee et al., 2014; Agero & Verallo-Rowell, 2004' }, note: 'Single ingredients in other forms; the page says so.' },
      { text: 'A natural alternative to antibiotics and antifungals', topic: 'microbiome', backing: 'none' },
      { text: 'Doctor recommended', topic: 'experts', backing: 'unnamed_study', note: 'No doctor named.' },
    ],
  },
  {
    sku: 'p-momotaro-hydrosol-toner', category: 'intimate-care', brand: 'Momotaro Apotheca', name: 'Organic Hydrosol Toner', url: `${M}/hydrosol`, price: 56, format: 'Mist spray',
    study: null,
    pageFacts: { fragrance: 'no', note: 'Page states no perfumes or fragrance.' },
    claims: [
      { text: 'Neutralizes imbalance, naturally hydrates.', topic: 'ph_odor', backing: 'none' },
      { text: 'designed to soothe irritation, neutralize odor, and support the skin’s natural balance.', topic: 'ph_odor', backing: 'none' },
      { text: 'A related glyceryl ester gel left vaginal pH and lactobacilli unchanged.', topic: 'ph_odor', backing: 'ingredient_study', source: { label: 'Strandberg et al., 2010 (related gel)' } },
      { text: 'An expert panel judged 44 glyceryl esters, including ours, safe as used in cosmetics.', topic: 'safety', backing: 'ingredient_study', source: { label: 'Fiume et al., 2020 (safety review)' } },
      { text: 'Doctor recommended.', topic: 'experts', backing: 'unnamed_study', note: 'No doctor named.' },
    ],
  },
  {
    sku: 'p-momotaro-bath-body-tonic', category: 'intimate-care', brand: 'Momotaro Apotheca', name: 'Nourishing Bath & Body Tonic', url: `${M}/tonic`, price: 48, format: '55 mL oil concentrate',
    study: null,
    pageFacts: { fragrance: 'no', essential_oils: 'yes', note: 'Page states fragrance free; lists tea tree, cedarwood and sweet orange essential oils.' },
    claims: [
      { text: 'can be used as a spot treatment to address discomfort associated with yeast and bacterial infections', topic: 'irritation', backing: 'none' },
      { text: 'help prevent future irritation or infection', topic: 'irritation', backing: 'none' },
      { text: 'Tonic is safe to use on all body parts', topic: 'safety', backing: 'none' },
      { text: 'Friendly lactobacilli tolerated up to 33 times more tea tree oil than Gardnerella did.', topic: 'microbiome', backing: 'ingredient_study', source: { label: 'Hammer et al., 1999 (lab study)' } },
      { text: 'Doctor recommended', topic: 'experts', backing: 'unnamed_study', note: 'No doctor named.' },
    ],
  },
  {
    sku: 'p-momotaro-body-oil', category: 'intimate-care', brand: 'Momotaro Apotheca', name: 'Organic Body Oil', url: `${M}/body-oil`, price: 58, format: '6 oz oil',
    study: null,
    pageFacts: { essential_oils: 'yes', parabens: 'no', phthalates: 'no', note: 'No synthetic fragrance, parabens or phthalates; contains essential oils and almond (tree nut).' },
    claims: [
      { text: 'hydrates, softens, and restores skin from head to toe.', topic: 'dryness', backing: 'none' },
      { text: 'More elastic skin in postmenopausal women using argan oil for 60 days', topic: 'dryness', backing: 'ingredient_study', source: { label: 'Qiraouani Boucetta et al., 2015 (argan oil trial)' } },
      { text: 'Less itch and redness from stretch marks in pregnancy', topic: 'pregnancy', backing: 'ingredient_study', source: { label: 'Hajhashemi et al., 2018 (sweet almond oil trial)' } },
      { text: 'Doctor recommended', topic: 'experts', backing: 'unnamed_study', note: 'No doctor named.' },
    ],
  },
];
