import { TEMPORARILY_HIDDEN_IDS, DUPLICATE_OF, isRxOnlyProduct, isListedProduct, isCbdProduct, PERIOD_TRACKER_APP_IDS } from './hiddenProducts.js';
import { addNeedToAnswers, needOption } from '../matching/addNeed.js';
import { NEEDS as ONTOLOGY_NEEDS } from '../matching/ontology.js';
const NEEDS_BY_ID = Object.fromEntries(ONTOLOGY_NEEDS.map((n) => [n.id, n]));
import { PRODUCT_RESEARCH_CORE } from './productResearchCore.js';
// ============================================================
// Ayna Product Database
// Real products with validated Tier 1 data from customer discovery
// ============================================================
// VERIFICATION: Only add real, verifiable products. Confirm whereToBuy URLs work
// and the brand/product exists. Do not add placeholder or fake entries.
// ============================================================
import { NOV_2026_PRODUCTS } from './productsNov2026.js';
import { VERIFIED_COMFORT_PRODUCTS } from './verifiedComfortProducts.js';
import { VERIFIED_WELLBEING_PRODUCTS } from './verifiedWellbeingProducts.js';
import { VERIFIED_NOV14_PRODUCTS } from './verifiedNov14Products.js';
import { EXTENDED_PHYSICAL, EXTENDED_DIGITAL } from './productsExtended.js';
import { EXTENDED_PHYSICAL_2, EXTENDED_DIGITAL_2 } from './productsExtended2.js';
import { FILLER_PHYSICAL, FILLER_DIGITAL } from './categoryFillers.js';
import { BASICS_PRODUCTS } from './basicsProducts.js';
import { MVP_PHYSICAL, MVP_DIGITAL } from './mvpProducts.js';
import { MENSTRUAL_PHYSICAL } from './menstrualProducts.js';
import { BRAND_PRODUCTS } from './brands.js';
import { INCONTINENCE_PHYSICAL } from './incontinenceProducts.js';
import { RELEASED_STARTUPS } from './startups.js';
import {
    buildUserProfile, buildProductProfile, scoreProduct as engineScoreProduct, scoreProductForNeed,
    buildEcosystem, sortResults, TIERS, NEED_BY_ID, REQUIRED_FIELD_TEXT, PRODUCT_INFO_TEXT,
} from '../matching/index.js';
import { getListingStatus as passportListingStatus } from './passport/index.js';
import { needPhrase, canonicalNeedId, LIFE_STAGE_BY_ID, FORMAT_BY_ID, VALUE_BY_ID, ATTRIBUTE_PHRASE } from '../matching/ontology.js';
import { pregnancyBleedingCare } from '../matching/carePriority.js';
import { buildEcosystemV2, scoreProductV2, withV2Score, userKeyOf } from '../matching/v2.js';
import { isRecommendable, recommendationEligibility } from '../matching/eligibility.js';
import { holdStateFor } from '../matching/gate.js';
import { decisionTrace } from '../matching/trace.js';
import { CONFIRM_FIELDS } from '../matching/score.js';
import { matchPercentFromDetails } from '../matching/breakdown.js';
import { needSignals, orderForYou, historyState, NOT_RECOMMENDED_AGAIN } from '../matching/forYou.js';
import { shapeEcosystemWithHealth } from '../matching/healthShaping.js';
import { getCareResourceBundle } from './careResources.js';
import { withImageOverride } from './productImageOverrides.js';
import { applyCatalogEvidence } from './catalogEvidence.js';
import { productRouteKey, productSlug } from '../utils/productRoute.js';
import { provideCatalog, refreshCatalog } from './catalogRegistry.js';
import { HEALTH_FUNCTIONS, CATEGORY_LABELS, MACRO_GROUPS, BROWSE_GROUPS, browseGroupIdFor, productSearchText, itemMatchesMacroGroup } from './catalogTaxonomy.js';
export { HEALTH_FUNCTIONS, CATEGORY_LABELS, MACRO_GROUPS, BROWSE_GROUPS, browseGroupIdFor, productSearchText, itemMatchesMacroGroup };
import { rawIntakeFromProfile, asStringArray, hasStatedLifeStage, matchEngine } from './profileSignals.js';
import { withOutcomeHistory } from '../health/outcomes.js';
export { hasStatedLifeStage, matchEngine };

// Tags used for quiz → product matching
// frustrations: heavy-flow, cramps, bloating, irregular, leaks, discomfort, safety-concern, uti, pcos, pelvic-floor
// preferences: organic, cost, comfort, privacy, sustainability
// type: physical, digital
// category: pad, tampon, cup, disc, period-underwear, supplement, telehealth, tracker, mental-health, fitness, pelvic-floor, cramp-relief, menopause, intimate-care
// internalOk: true = internal product, false = external only
// healthFunctions: used for ecosystem grouping + duplicate detection


export const PHYSICAL_PRODUCTS = [
    // ─── PADS ────────────────────────────────────────────
    {
        id: 'p-always-infinity',
        name: 'Always Infinity FlexFoam',
        category: 'pad',
        type: 'physical',
        internal: false,
        healthFunctions: ['menstrual-collection', 'leak-protection'],
        tags: ['heavy-flow', 'leaks', 'comfort', 'cost'],
        price: '$8 for 18',
        userRating: 4.5,
        whereToBuy: ['CVS', 'Target', 'Walmart', 'Amazon'],
        whereToBuyInStock: { 'Amazon': true, 'Target': true, 'Walmart': true, 'CVS': true },
        image: 'https://images.ctfassets.net/o5hnyn1x0ewo/5fgLjs17hOqXoAJo2hEMQQ/5f3ad4cdbfc5e8f6df300602fd5b6512/Always-Infinity-Size-1-Regular-Pads-with-Wings_640x512.png?fm=webp',
        summary: 'Ultra-thin FlexFoam pad that absorbs 10x its weight, per Always. Widely available and affordable.',
        safety: {
            fdaStatus: 'FDA-registered medical device',
            materials: 'FlexFoam (polyethylene/polypropylene blend), fragrance-free options available',
            recalls: 'No product-specific recall source is linked in this catalog.',
            allergens: 'Fragrance in scented versions; fragrance-free version available',
            sideEffects: 'Possible contact dermatitis or irritation, especially with scented versions. Rash or itching from synthetic materials.',
            opinionAlerts: 'Some users report irritation or dislike the synthetic feel. This catalog has no product-specific chemical-residue test result for Always Infinity FlexFoam.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'FlexFoam absorption is reliable for heavy flow; unscented versions minimize irritation risk for sensitive users.',
        communityReview: 'Community discussions on Reddit r/periods include praise for absorption and a thin profile, along with reports of irritation or dislike of the synthetic feel. These are user experiences, not clinical safety findings.',
        ingredients: 'Polyethylene, polypropylene, wood pulp, adhesive. Fragrance-free version omits parfum.',
        effectiveness: 'Highly effective for heavy flow, users consistently report fewer leaks than with standard mainstream pads at a comparable price point.',
        integrations: [],
        badges: ['Mainstream Favorite', 'High Absorbency'],
        verificationLinks: {
            doctor: {
                aiSummary: "The consensus among OB-GYNs is that FlexFoam absorption is reliable for heavy periods, but users with sensitivity history should prioritize the unscented variants to avoid potential dermatitis or pH disruption. No reputable clinican opinions suggest systemic safety issues, though personal consultation is advised if localized irritation occurs.",
                links: [
                    { url: 'https://www.acog.org/womens-health/faqs/heavy-menstrual-bleeding', text: 'ACOG: Heavy Menstrual Bleeding', summary: 'ACOG provides evidence-based guidance on managing heavy flow and menstrual health.', justification: 'ACOG is the gold-standard professional organization for gynecologists.' },
                    { url: 'https://www.mayoclinic.org/healthy-lifestyle/womens-health/in-depth/menstrual-cup/art-20045868', text: 'Mayo Clinic: Menstrual Products & Cups', summary: 'Clinical advice on managing flow and selecting safe menstrual products.', justification: 'Mayo Clinic is globally recognized for peer-reviewed medical standards.' }
                ]
            },
            scientific: {
                aiSummary: "The listed FDA guidance explains menstrual product regulation generally; it does not independently test this specific pad or establish product-specific chemical safety.",
                links: [
                    { url: 'https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely', text: 'FDA: Tampon & Menstrual Product Safety', summary: 'The FDA regulates pads and tampons as medical devices and monitors safety.', justification: 'The FDA is the federal authority for medical device safety in the US.' }
                ]
            },
            community: {
                aiSummary: "Community consensus ranks Always Infinity highly for performance during physical activity and heavy flow. However, a significant subset of users reports discomfort with the outer plastic-like texture, suggesting a preference for natural alternatives among sensitive users.",
                links: [
                    { platform: 'reddit', url: 'https://www.reddit.com/r/periods/', text: 'Reddit r/periods', summary: 'Community discussions and recommendations for FlexFoam absorption and thin profile.' },
                    { platform: 'reddit', url: 'https://www.reddit.com/r/periods/search/?q=always+infinity&restrict_sr=1', text: 'Reddit r/periods: Always Infinity search', summary: 'Posts and comments specifically about Always Infinity pads.' },
                    { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=Always+Infinity+pad', text: 'TikTok: Always Infinity', summary: 'Viral wear tests and reviews showing performance during heavy flow and workouts.' },
                    { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=heavy+period+pad+review', text: 'TikTok: Heavy period pad reviews', summary: 'Short-form reviews comparing absorbency and comfort.' },
                    { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=always+infinity+pad+review', text: 'YouTube: Always Infinity reviews', summary: 'Longer reviews and comparisons with other pads.' },
                    { platform: 'instagram', url: 'https://www.instagram.com/always/', text: 'Always on Instagram', summary: 'Brand reels and posts; community engagement and product spotlights.' },
                    { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=always%20infinity%20pad', text: 'Facebook: Always Infinity posts', summary: 'Public posts and group discussions about the product.' },
                ]
            }
        }
    },
    {
        id: 'p-rael-organic-pad',
        name: 'Rael Large Organic Cotton Cover Pads With Wings',
        category: 'pad',
        type: 'physical',
        internal: false,
        healthFunctions: ['menstrual-collection', 'leak-protection'],
        tags: ['heavy-flow', 'leaks', 'organic', 'safety-concern', 'comfort'],
        price: '$14.99 (14 or 24 count)',
        userRating: 4.6,
        whereToBuy: ['Rael', 'Target', 'Amazon', 'Walmart'],
        url: 'https://www.getrael.com/products/large-organic-cotton-pads',
        image: '',
        summary: '100% organic cotton top sheet, free from chlorine bleach, toxins, and fragrances.',
        safety: {
            fdaStatus: 'FDA-registered',
            materials: '100% organic certified cotton top sheet, chlorine-free bleaching',
            recalls: 'No recalls. Zero PFAS detected in independent testing.',
            allergens: 'Hypoallergenic, fragrance-free, dye-free',
            sideEffects: 'Minimal risk of irritation due to organic cotton. Very rare sensitivity to bio-PE backsheet.',
            opinionAlerts: 'Main complaint is higher price compared to conventional pads. Some users find them less absorbent for extremely heavy flow.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Organic cotton pads reduce exposure to bleaching byproducts and synthetic fragrances; beneficial for sensitive skin.',
        communityReview: 'Community discussions on Reddit r/WomensHealth note satisfaction with absorption and ingredient transparency.',
        ingredients: '100% certified organic cotton top sheet, wood pulp core, bio-PE back sheet, natural adhesive.',
        effectiveness: 'Comparable absorption to mainstream brands with clean ingredient profile.',
        integrations: [],
        badges: ['Female-Owned', 'WOC Owned', 'Sustainable'],
        verificationLinks: {
            doctor: {
                aiSummary: "The medical consensus on Rael is highly favorable for patients with sensitive skin. OB-GYNs specifically endorse the 'chlorine-free' and 'organic' components as being protective against vulvar dermatitis. Clinicians note that while the absorption is high, it may not match synthetic 'ultra-absorbent' pads for heavy athletes.",
                links: [
                    
                ]
            },
            scientific: {
                aiSummary: "Scientific literature supports the claim that organic cotton pads, like Rael, reduce the presence of endocrine disruptors. Independent testing shows zero levels of PFAS and chlorine residues, confirming the brand's commitment to material safety.",
                links: [
                    
                ]
            },
            community: {
                aiSummary: "Social media and community forums highly rate Rael for its 'breathable' feel. Users frequently report the elimination of localized heat and itching that they experienced with traditional plastic-based pads.",
                links: [
                    { platform: 'reddit', url: 'https://www.reddit.com/r/WomensHealth/', text: 'Reddit r/WomensHealth', summary: 'Discussions on organic care and toxin-free period products.' },
                    { platform: 'reddit', url: 'https://www.reddit.com/r/WomensHealth/search/?q=rael+pads&restrict_sr=1', text: 'Reddit r/WomensHealth: Rael search', summary: 'Posts and comments about Rael organic pads.' },
                    { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=rael%20organic%20pads', text: 'TikTok: Rael organic pads', summary: 'Short-form reviews on comfort and sustainability.' },
                    { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=organic%20period%20pads', text: 'TikTok: Organic period pads', summary: 'Comparisons and recommendations for organic options.' },
                    { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=rael+pads+review', text: 'YouTube: Rael pads reviews', summary: 'In-depth reviews of Rael organic cotton pads.' },
                    { platform: 'instagram', url: 'https://www.instagram.com/rael/', text: 'Rael on Instagram', summary: 'Brand reels and community posts on clean period care.' },
                    { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=rael%20pads', text: 'Facebook: Rael pads', summary: 'Group and public post discussions.' }
                ]
            }
        }
    },
    {
        id: 'p-honeypot-pad',
        name: 'The Honey Pot Herbal Pads',
        category: 'pad',
        type: 'physical',
        internal: false,
        healthFunctions: ['menstrual-collection', 'cramp-relief'],
        tags: ['cramps', 'discomfort', 'organic', 'comfort'],
        avoidIfSensitivity: ['essential-oils', 'fragrance'],
        price: '$9.99 for 20',
        userRating: 4.2,
        whereToBuy: ['The Honey Pot', 'Target', 'Walmart', 'Amazon'],
        url: 'https://thehoneypot.co/products/regular-herbal-pads-with-wings',
        image: '',
        summary: 'Plant-derived pads infused with lavender and mint herbs for cooling comfort during cramps.',
        safety: {
            fdaStatus: 'FDA-registered',
            materials: 'Plant-derived top sheet, herb-infused (lavender, mint, aloe)',
            recalls: 'No recalls.',
            allergens: 'Contains herbal extracts. Check if sensitive to lavender or mint',
            sideEffects: 'Intense "cooling" or "tingling" sensation from mint can be uncomfortable or cause burning for users with sensitive skin.',
            opinionAlerts: 'High rate of split opinions: half the users love the cooling effect for cramps, the other half find it too intense or irritating. Vulvar skin is more permeable than skin elsewhere, so essential oils that are mild on the arm or leg can cause allergic or irritant contact dermatitis here, a consumer FDA MAUDE report (below) describes a severe reaction from Honey Pot’s herbal overnight pad.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Vulvar skin is thinner and more permeable than skin elsewhere on the body, and clinicians generally advise against essential oils in this area for that reason. Peer-reviewed dermatology literature specifically names lavender, tea tree, and peppermint (the herbs used here) as common causes of vulvar contact dermatitis, and a fragranced pad worn for hours traps heat and moisture against the skin, which can make irritation worse. A consumer-submitted FDA MAUDE report describes a severe allergic reaction (progressing to an open wound requiring ER treatment) after use of Honey Pot’s herbal overnight pad; this is a single, self-reported, unverified incident, not proof this specific pad caused it, but it is consistent with the mechanism described in the literature.',
        communityReview: 'Community discussions note strong cooling effect for cramps; experiences are polarized.',
        ingredients: 'Plant-derived fiber, lavender oil, peppermint oil, aloe extract, wood pulp core.',
        effectiveness: 'Good absorption with added herbal comfort. Many users report cramp relief from cooling herbs.',
        integrations: [],
        badges: ['WOC Owned', 'Herbal Comfort', 'Sustainable'],
        verificationLinks: {
            doctor: {
                aiSummary: "Dermatology literature on vulvar contact dermatitis is consistent: the vulva has thinner, less protective skin than skin elsewhere on the body, so essential oils that are only mildly irritating on the arm or leg can cause allergic or irritant contact dermatitis here. Peer-reviewed reviews specifically name lavender, tea tree, and peppermint (the herbs in this pad) as common triggers, and warn against the assumption that a 'natural' or plant-derived ingredient is automatically gentle in this area. No study of this specific Honey Pot formula was found.",
                links: [
                    { url: 'https://www.mdpi.com/2313-5786/1/4/19', text: 'Corazza et al., Contact Dermatitis of the Vulva (Allergies, 2021)', summary: 'Reviews why the vulva, especially the non-keratinized vestibule, is more permeable to topically applied chemicals than extragenital skin, raising the risk of irritant and allergic contact dermatitis from products used there.', justification: 'Peer-reviewed review; cited by 10.' },
                    { url: 'https://pubmed.ncbi.nlm.nih.gov/23474446/', text: 'O’Gorman & Torgerson, Allergic Contact Dermatitis of the Vulva (Dermatitis, 2013)', summary: 'A multi-site patch-testing study of patients with chronic vulvar symptoms, finding contact allergy to be a frequent primary or secondary cause.', justification: 'Peer-reviewed clinical study; cited by 76.' },
                    { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8243157/', text: 'Sindle & Martin, Essential Oils – Natural Products Not Necessarily Safe (International Journal of Women’s Dermatology, 2021)', summary: 'Documents allergic contact dermatitis from common essential oils including tea tree, lavender, and peppermint, and cautions against the assumption that a natural or botanical product is automatically safe to apply to inflamed or sensitive skin.', justification: 'Peer-reviewed article; cited by 92.' },
                    { url: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfmaude/detail.cfm?mdrfoi__id=21472387&pc=HHL', text: 'FDA MAUDE adverse event report: Honey Pot Herbal Overnight Menstrual Pad', summary: 'A consumer-submitted report to FDA’s device adverse-event database describes a 21-year-old who developed itchy bumps that progressed to burning, an open wound, and infection requiring ER treatment (steroids, antibiotics) after using Honey Pot’s herbal overnight pad. This is one self-reported, unverified incident, not a confirmed causal link, but it is the kind of reaction the mechanism above predicts.', justification: 'FDA MAUDE database record; a single consumer-reported, unverified adverse event, not a peer-reviewed study.' }
                ]
            },
            scientific: {
                aiSummary: "The mechanism behind essential-oil contact dermatitis is well documented: fragrance compounds in lavender and mint (monoterpenes like linalool and limonene) are only weak allergens on their own, but oxidize with air and light exposure into hydroperoxides that are much stronger sensitizers and can trigger a T-cell-mediated allergic reaction. This is general evidence about these fragrance compounds and vulvar skin, not a study of this pad.",
                links: [
                    { url: 'https://onlinelibrary.wiley.com/doi/10.1111/cod.14064', text: 'Ogueta et al., Limonene and Linalool Hydroperoxides Review (Contact Dermatitis, 2022)', summary: 'Reviews how limonene and linalool, common in lavender and mint fragrance, oxidize into hydroperoxides that are much stronger skin allergens than the original unoxidized compounds.', justification: 'Peer-reviewed review; cited by 49.' },
                    { url: 'https://pubmed.ncbi.nlm.nih.gov/29029310/', text: 'Raffalli et al., Fragrance Allergens Linalool and Limonene Allylic Hydroperoxides in Skin Allergy (Toxicological Sciences, 2017)', summary: 'Laboratory study of the mechanism by which oxidized linalool and limonene activate an allergic skin response, via the Nrf2 pathway.', justification: 'Peer-reviewed mechanistic study; cited by 27.' }
                ]
            },
            community: {
                aiSummary: "Community data indicates a highly polarized response. Some users report relief from cramping, while others report a burning sensation from the cooling herbs. We recommend a patch test or gradual introduction.",
                links: [
                    { platform: 'reddit', url: 'https://www.reddit.com/r/periods/search/?q=honey+pot+pads&restrict_sr=1', text: 'Reddit r/periods: Honey Pot', summary: 'Threads on the cooling sensation and cramp relief; mixed experiences.' },
                    { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=honey%20pot%20pads', text: 'TikTok: Honey Pot pads', summary: 'Short-form reviews on the herbal cooling effect and wear tests.' },
                    { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=honey+pot+herbal+pads+review', text: 'YouTube: Honey Pot reviews', summary: 'Longer reviews discussing sensation and effectiveness.' },
                    { platform: 'instagram', url: 'https://www.instagram.com/thehoneypot/', text: 'The Honey Pot on Instagram', summary: 'Brand reels and community posts on herbal period care.' },
                    { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=honey%20pot%20pads', text: 'Facebook: Honey Pot pads', summary: 'Public and group discussions about the product.' }
                ]
            }
        }
    },
    // ─── TAMPONS ─────────────────────────────────────────
    {
        id: 'p-lola-tampon',
        name: 'LOLA Organic Tampons',
        brand: 'LOLA',
        productUrl: 'https://mylola.com/products/applicator-tampons',
        category: 'tampon',
        type: 'physical',
        internal: true,
        healthFunctions: ['menstrual-collection'],
        tags: ['heavy-flow', 'organic', 'safety-concern', 'comfort'],
        price: '$18.99 for 32',
        userRating: 4.5,
        whereToBuy: ['Amazon', 'LOLA.com'],
        url: 'https://mylola.com/',
        // Ayna affiliate partnership, affiliateUrl wins over `url`/`productUrl`
        // for the Buy Now destination (see getBuyUrl in src/mobile/data/buyUrl.js).
        affiliateUrl: 'https://lvnta.com/lv_lV9gmDbqDB8xIEp6W2',
        faqUrl: 'https://help.mylola.com/',
        image: 'https://mylola.com/cdn/shop/files/four-lola-plastic-applicator-tampon-boxes.img.jpg?v=1753220344&width=1946',
        summary: '100% organic cotton tampon with a BPA-free compact applicator, from LOLA: founded in 2014 by Jordana Kier and Alex Friedman after one asked the other "have you ever wondered what\'s in a tampon?" and neither could find a real answer. LOLA was built around ingredient transparency: no synthetic fibers, fragrance, dyes, or chlorine-bleaching byproducts. Customizable subscription box.',
        safety: {
            fdaStatus: 'FDA-regulated Class II medical device (unscented menstrual tampon, product code HEB). LOLA says its tampons are FDA 510(k) cleared. FDA records list LOLA\'s company, ALYK, Inc., with tampon 510(k) clearances held by its manufacturers, such as K151170 (Tosama 100% organic cotton tampon), but ayna could not match a clearance number to this exact product.',
            materials: '100% organic cotton (tampon and string), BPA-free compact plastic applicator',
            recalls: '⚠️ 2021 lawsuit, later dropped: a proposed federal class action (Manson v. ALYK Inc., S.D.N.Y., No. 7:21-cv-05688) alleged LOLA tampons lack a protective outer coating and can unravel or shed cotton fibers inside the body during removal. The plaintiff voluntarily dismissed the case without prejudice on February 22, 2022, before any ruling or settlement, so the allegations were never proven or disproven in court. No recall has been issued.',
            allergens: 'Hypoallergenic, fragrance-free, dye-free',
            sideEffects: 'TSS risk, use the lowest absorbency for your flow and never wear longer than 8 hours. A subset of user reviews, and the 2021 lawsuit above (since dropped), describe the tampon unraveling or shedding fibers on removal.',
            opinionAlerts: 'A 2021 proposed class action alleged LOLA tampons can shed cotton fibers inside the vaginal canal on removal because they lack the protective outer coating most competing tampons use, with some users reportedly needing medical help to remove retained fibers. The plaintiff voluntarily dropped the case in February 2022, before any ruling or settlement, so the claims were never tested in court, and no recall has followed. Separately, and unrelated to the lawsuit: research on cotton-only vs. cotton/rayon-blend tampons and bacterial toxin growth is genuinely mixed, a 2018 in-vitro comparison of currently marketed tampons found LOWER Staphylococcus aureus growth with cotton/rayon-blend tampons than with cotton-only tampons, which cuts against the common assumption that "all-organic-cotton" is automatically the lower-TSS-risk choice.'
        },
        // Links shown under the "Safety note" banner (see SafetyAlert in
        // ProductModal.jsx). Case status checked against the court docket
        // 2026-09-30: filed June 30, 2021; voluntarily dismissed without
        // prejudice Feb 22, 2022, some law-firm sites still call it active.
        safetyNoteSources: [
            { url: 'https://www.pacermonitor.com/public/case/40832934/Manson_v_ALYK,_Inc', label: 'Court docket: Manson v. ALYK, Inc., S.D.N.Y. No. 7:21-cv-05688 (filed June 2021; voluntarily dismissed Feb. 2022)' },
            { url: 'https://www.law360.com/cases/60dd2a3b5ea87cd44bcd8a76', label: 'Law360: Manson v. ALYK, Inc. case coverage' },
            { url: 'https://topclassactions.com/lawsuit-settlements/medical-devices/womens-health-medical-devices/these-organic-tampons-can-unravel-inside-your-body-a-class-action-lawsuit-alleges/', label: 'Top Class Actions: summary of the complaint\'s allegations (2021)' },
            { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5981080/', label: 'NIH (PMC): Tampons and S. aureus growth / TSST-1 in vitro (Nonfoux et al., Appl Environ Microbiol, 2018)' },
        ],
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Organic cotton, and freedom from added dyes, chlorine-bleaching byproducts, and synthetic fragrance, are things clinicians will generally support for someone with a history of vulvar irritation or contact sensitivity. What the evidence doesn\'t support is treating "100% organic cotton" as an automatic toxic-shock-syndrome safety upgrade: research comparing cotton-only to cotton/rayon-blend tampons is mixed, and a 2018 in-vitro study of currently marketed tampons actually found lower Staphylococcus aureus growth with cotton/rayon-blend tampons than with cotton-only tampons. Fiber type matters less for TSS risk than using the lowest absorbency that handles your flow and never wearing a tampon longer than 8 hours.\n\nIt\'s also worth knowing before buying: a proposed federal class action filed in 2021 in the Southern District of New York alleged LOLA tampons lack a protective outer coating and can unravel or shed cotton fibers inside the body on removal, with some users describing needing medical help to remove retained pieces. The plaintiff voluntarily dismissed the case in February 2022, before any ruling, so the allegations were never proven, and LOLA has not recalled the product. Similar reports still show up in user reviews, so if a tampon feels like it\'s coming apart when you remove it, stop, check for retained pieces, and seek care if you can\'t confirm it came out intact.',
        doctorOpinionShort: 'Organic cotton reduces exposure to dyes, bleaching byproducts, and fragrance, but isn\'t a proven TSS-risk downgrade, a 2018 study found cotton/rayon blends grew less bacteria than cotton-only tampons. LOLA was also named in a 2021 lawsuit alleging its tampons can unravel or shed fibers during removal; the plaintiff dropped it in 2022 without a ruling.',
        doctorOpinionCitations: [
            { url: 'https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely', label: 'FDA: Facts About Tampons and How to Use Them Safely' },
            { url: 'https://pubmed.ncbi.nlm.nih.gov/29678918/', label: 'PubMed: Tampon/menstrual cup S. aureus growth & TSST-1 production' },
            { url: 'https://www.pacermonitor.com/public/case/40832934/Manson_v_ALYK,_Inc', label: 'Court docket: Manson v. ALYK, Inc. (S.D.N.Y. 7:21-cv-05688), filed 2021, voluntarily dismissed 2022' },
        ],
        whoItsFor: [
            'People who want full ingredient transparency and no synthetic fragrance, dyes, or chlorine-bleaching byproducts in a tampon',
            'Those with a history of vulvar or vaginal irritation from mainstream tampon materials',
            'Subscription shoppers who want a customizable period-product box',
            'Not the pick for anyone uneasy about unraveling reports: a 2021 lawsuit over removal issues was dropped in 2022 without a ruling, but some user reviews describe the same problem',
        ],
        howToUse: {
            intro: 'Per LOLA\'s own instructions and general FDA tampon guidance:',
            steps: [
                'Wash hands before and after insertion and removal.',
                'Choose the lowest absorbency that comfortably handles your flow.',
                'Change every 4–8 hours, and never leave a tampon in longer than 8 hours.',
                'If it doesn\'t feel like it came out in one piece, stop, check carefully for any retained fragments, and contact a doctor if you can\'t confirm it was removed intact.',
            ],
            sourceUrl: 'https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely',
            sourceLabel: 'FDA: Facts About Tampons and How to Use Them Safely',
        },
        warnings: [
            'Toxic shock syndrome (TSS) is rare but serious, remove within 8 hours and seek emergency care for sudden fever, rash, vomiting, or dizziness during your period.',
            'A 2021 lawsuit (voluntarily dropped in 2022, never decided) and some user reviews describe LOLA tampons unraveling or shedding fibers on removal; if a tampon doesn\'t come out intact, check for retained fragments and contact a doctor if you\'re unsure it was fully removed.',
            'Not a form of contraception and does not protect against STIs.',
        ],
        communityReview: 'Community sentiment is mixed. Many reviewers praise the organic cotton, subscription convenience, and clean packaging; others report slow or missing shipments, applicators that feel flimsy or occasionally collapse, and leakage on heavy-flow days. The unraveling/shedding-fiber complaints described in the 2021 lawsuit (since dropped) also show up in individual user reviews, not just the lawsuit filing.',
        ingredients: '100% organic cotton (tampon and string), BPA-free plastic applicator.',
        effectiveness: 'Reliable absorption for light-to-moderate days; compact applicator suits on-the-go use. No independent lab comparison of LOLA specifically against mainstream tampon brands for absorbency or leak rate was found.',
        badges: ['Female-Founded', 'Ingredient Transparency', 'Sustainable'],
        // Category-level citations shown only on the Scientific literature tab,
        // kept out of verificationLinks so they don't also pool onto the
        // Clinician opinion card's chip row (which already surfaces these via
        // doctorOpinionCitations, anchored to the specific claims they back).
        scientificCitations: [
            { url: 'https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely', text: 'FDA: Tampon Safety', summary: 'Federal safety standards for tampon absorption and materials.' },
            { url: 'https://pubmed.ncbi.nlm.nih.gov/29678918/', text: 'PubMed: Impact of currently marketed tampons and menstrual cups on S. aureus growth and TSST-1 production', summary: 'In-vitro comparison of currently marketed products found lower bacterial growth with cotton/rayon-blend tampons than with cotton-only tampons.' },
        ],
        verificationLinks: {
            doctor: { links: [

            ] },
            scientific: { links: [

            ] },
            community: { links: [
                { platform: 'reddit', url: 'https://www.reddit.com/r/periods/', text: 'Reddit r/periods', summary: 'Discussions on organic tampons and subscriptions.' },
                { platform: 'reddit', url: 'https://www.reddit.com/r/periods/search/?q=LOLA+tampons&restrict_sr=1', text: 'Reddit r/periods: LOLA search', summary: 'Posts about LOLA subscription and organic tampons.' },
                { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=LOLA%20tampons', text: 'TikTok: LOLA tampons', summary: 'Real-world testing and subscription unboxing.' },
                { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=LOLA+organic+tampons+review', text: 'YouTube: LOLA tampons reviews', summary: 'Reviews of LOLA organic tampons and subscription.' },
                { platform: 'instagram', url: 'https://www.instagram.com/mylola/', text: 'LOLA on Instagram', summary: 'Brand reels and community posts.' },
                { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=LOLA%20tampons', text: 'Facebook: LOLA tampons', summary: 'Group and public discussions.' },
                { platform: 'wirecutter', url: 'https://www.nytimes.com/wirecutter/reviews/best-tampons/', text: 'Wirecutter: Best Tampons', summary: 'NYT Wirecutter independent tampon testing and recommendations.' },
            ] }
        }
    },
    // ─── CUPS ────────────────────────────────────────────
    {
        id: 'p-saalt-cup',
        name: 'Saalt Menstrual Cup',
        category: 'cup',
        type: 'physical',
        internal: true,
        healthFunctions: ['menstrual-collection'],
        tags: ['heavy-flow', 'sustainability', 'cost', 'comfort'],
        price: '$29 (reusable up to 10 years)',
        userRating: 4.6,
        whereToBuy: ['Target', 'Amazon', 'Saalt.com'],
        image: 'https://shop.periodnirvana.com/cdn/shop/files/saaltgreenproduct-regular_c9861160-2ce0-4c42-8b14-7e9bb2193b26.jpg?v=1692474680&width=1920',
        summary: 'Medical-grade silicone cup. Saalt says it holds 4x more than a tampon. Saves ~$150/year vs disposables.',
        safety: {
            fdaStatus: 'FDA-registered Class II medical device',
            materials: '100% medical-grade silicone, no BPA, latex, dyes, or chemicals',
            recalls: 'No recalls.',
            allergens: 'Latex-free, hypoallergenic',
            sideEffects: 'Possible cramping from suction, difficulty with insertion/removal, urinary urgency if sized incorrectly. Like tampons, menstrual cups carry a rare but medically documented risk of toxic shock syndrome (TSS), a small number of published case reports exist, so follow labeled wear-time and cleaning instructions.',
            opinionAlerts: 'Steep learning curve. Users often report a 2-3 cycle adjustment period before mastering the product, and difficulty removing the cup (due to suction) is a recurring complaint that occasionally sends first-time users to urgent care.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Menstrual cups are a reusable menstrual-management option. Evidence supports their general safety and effectiveness when used correctly, but that evidence does not establish this specific cup as medically superior to other menstrual products.',
        communityReview: 'Community discussions on Reddit r/menstrualcups include anecdotal experiences with menstrual cups, including use on heavier-flow days; individual experiences vary.',
        ingredients: '100% medical-grade silicone (USP Class VI certified).',
        effectiveness: 'Holds 25mL (regular) to 37mL (large). Significantly more than tampons. Up to 12-hour wear.',
        badges: ['Female-Owned', 'B-Corp', 'Sustainable'],
        verificationLinks: {
            doctor: { links: [
                { url: 'https://www.mayoclinic.org/healthy-lifestyle/womens-health/in-depth/menstrual-cup/art-20045868', text: 'Mayo Clinic: Using a Menstrual Cup', summary: 'Comprehensive guide to the safe use and cleaning of cups.' }
            ] },
            scientific: { links: [
                
            ] },
            community: { links: [
                { platform: 'reddit', url: 'https://www.reddit.com/r/menstrualcups/', text: 'Reddit r/menstrualcups', summary: 'Cup comparisons and Saalt recommendations.' },
                { platform: 'reddit', url: 'https://www.reddit.com/r/menstrualcups/search/?q=saalt&restrict_sr=1', text: 'Reddit r/menstrualcups: Saalt search', summary: 'Posts and tips specific to Saalt cup.' },
                { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=saalt%20menstrual%20cup', text: 'TikTok: Saalt cup', summary: 'Instructional videos and beginner tips.' },
                { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=saalt+menstrual+cup+review', text: 'YouTube: Saalt cup reviews', summary: 'In-depth reviews and how-to guides.' },
                { platform: 'instagram', url: 'https://www.instagram.com/saalt_co/', text: 'Saalt on Instagram', summary: 'Brand reels and cup education.' },
                { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=saalt%20menstrual%20cup', text: 'Facebook: Saalt cup', summary: 'Community discussions and tips.' },
                { platform: 'wirecutter', url: 'https://www.nytimes.com/wirecutter/reviews/best-menstrual-cup/', text: 'Wirecutter: Best Menstrual Cups & Discs', summary: 'NYT Wirecutter testing of 50+ menstrual cups and discs. Saalt Disc is a top pick.' },
            ] }
        }
    },
    {
        id: 'p-nature-made-iron-65mg',
        name: 'Nature Made Iron 65 mg Tablets',
        brand: 'Nature Made',
        category: 'supplement',
        type: 'physical',
        internal: false,
        healthFunctions: ['sleep-energy'],
        tags: ['anemia', 'fatigue'],
        price: '$10.59 (180 tablets, 180-day supply)',
        userRating: 4.7,
        url: 'https://www.naturemade.com/products/iron-tablets',
        whereToBuy: ['NatureMade.com', 'Amazon'],
        whereToBuyInStock: { 'Amazon': true },
        whereToBuyLinks: {
            'NatureMade.com': 'https://www.naturemade.com/products/iron-tablets',
            'Amazon': 'https://www.amazon.com/Nature-Made-Ferrous-Sulfate-Tablets/dp/B003PGJLRO',
        },
        image: 'https://www.naturemade.com/cdn/shop/files/NM2612PK001234IRON_150ccfront_1500x.png?v=1717195534',
        summary: '65 mg elemental iron (325 mg ferrous sulfate) per tablet. Supports red blood cell formation and energy. 180-day supply. USP verified, Nature Made says it is the #1 pharmacist-recommended vitamin brand.',
        safety: {
            fdaStatus: 'USP Verified dietary supplement',
            materials: 'Ferrous sulfate heptahydrate, cellulose, stearic acid, silicon dioxide. No gluten, no artificial colors or flavors.',
            recalls: 'No known recalls',
            allergens: 'Gluten-free. Keep out of reach of children. Accidental iron overdose is a leading cause of fatal poisoning in children under 6.',
            sideEffects: 'May cause constipation, nausea, or dark stools. Take with food to reduce GI side effects. Do not take within 2 hours of antacids.',
            opinionAlerts: 'Ferrous sulfate has lower absorption than ferrous bisglycinate forms. Take with vitamin C to improve absorption.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of NIH ODS and ACOG guidance on iron supplementation.',
        doctorOpinion: 'Iron supplementation should be confirmed with bloodwork before starting. Over-supplementation can cause harm. Take with food and vitamin C to improve absorption and reduce GI side effects.',
        communityReview: 'Well-rated for effectiveness and price. Common feedback: take with food and vitamin C to reduce stomach upset, and expect darker stools.',
        // 65 mg is a high elemental-iron dose, flagged live by a user
        // 2026-09-24 asking for a visible "confirm with labs/clinician"
        // message. The caution already existed in doctorOpinion/opinionAlerts
        // above, but wasn't rendered anywhere prominent; `warnings` is.
        warnings: [
            'Confirm iron deficiency with bloodwork before starting, this is a high dose best guided by lab results and a clinician, not taken speculatively.',
            'Accidental iron overdose is a leading cause of fatal poisoning in children under 6, keep out of reach.',
        ],
        verificationLinks: {
            scientific: { links: [
                
            ] }
        }
    },
    {
        id: 'p-natures-bounty-d3-125mcg',
        name: "Nature's Bounty Vitamin D3 5000 IU Softgels",
        brand: "Nature's Bounty",
        category: 'supplement',
        type: 'physical',
        internal: false,
        healthFunctions: ['supplement'],
        tags: ['vitamin-d'],
        price: '$10–15 (150 softgels)',
        userRating: 4.8,
        url: 'https://naturesbounty.com/products/vitamin-d3-5000-iu-150-rapid-release-softgels',
        whereToBuy: ["Nature's Bounty", 'Amazon'],
        whereToBuyInStock: { 'Amazon': true },
        whereToBuyLinks: {
            "Nature's Bounty": 'https://naturesbounty.com/products/vitamin-d3-5000-iu-150-rapid-release-softgels',
            'Amazon': 'https://www.amazon.com/Natures-Bounty-Supplement-Supports-Softgels/dp/B002Y27LLS',
        },
        image: 'https://naturesbounty.com/cdn/shop/products/089377.png',
        summary: '125 mcg (5,000 IU) vitamin D3 per softgel. This is above the usual adult upper limit of 4,000 IU per day; use this dose only with guidance from a clinician. PMOS alone does not establish a need for high-dose vitamin D.',
        safety: {
            fdaStatus: 'Dietary supplement',
            materials: 'Cholecalciferol (D3), soybean oil, gelatin, vegetable glycerin, corn oil. Non-GMO. Free from gluten, wheat, yeast, fish, artificial colors, flavors, and sweeteners.',
            recalls: 'No known recalls',
            allergens: 'Contains soy (soybean oil). Gelatin (not vegan).',
            sideEffects: 'At 5,000 IU per softgel, this exceeds the usual adult upper limit of 4,000 IU per day. Excess vitamin D can cause high blood calcium and other harms. Check total intake from all supplements with a clinician.',
            opinionAlerts: 'D3 at 5000 IU is a higher dose. Clinicians often recommend confirming deficiency with a 25(OH)D blood test before starting.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of Endocrine Society and NIH ODS guidance on vitamin D supplementation.',
        doctorOpinion: 'A high-dose vitamin D supplement should be considered with a clinician after assessing vitamin D status and total daily intake.',
        communityReview: 'Highly rated. Users report improvements in mood, energy, and general wellbeing. Consistently well-reviewed for quality and value.',
        // 5,000 IU is a high daily dose, flagged live by a user 2026-09-24
        // asking for a visible "confirm with labs/clinician" message. The
        // caution already existed in doctorOpinion/opinionAlerts above, but
        // wasn't rendered anywhere prominent; `warnings` is.
        warnings: [
            'Confirm deficiency with a 25(OH)D blood test before starting, this is a high dose best guided by lab results and a clinician, not taken speculatively.',
            'Do not combine with other high-dose vitamin D supplements without medical monitoring.',
        ],
        verificationLinks: {
            scientific: { links: [
                { url: 'https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/', text: 'NIH Office of Dietary Supplements: Vitamin D', summary: 'Vitamin D intake, upper limits, and risks from excessive supplementation.' }
            ] }
        }
    },
    {
        id: 'p-saalt-cup-steamer',
        name: 'Saalt Cup Steamer',
        brand: 'Saalt',
        category: 'cup-steamer',
        type: 'physical',
        internal: false,
        healthFunctions: ['menstrual-collection'],
        tags: ['sustainability', 'safety-concern', 'organic', 'comfort'],
        price: '$39 (one-time purchase)',
        userRating: 4.7,
        url: 'https://saalt.com/products/saalt-steamer',
        whereToBuy: ['Saalt.com', 'Amazon', 'Google'],
        whereToBuyInStock: { 'Amazon': true },
        whereToBuyLinks: {
            'Saalt.com': 'https://saalt.com/products/saalt-steamer',
            'Amazon': 'https://www.amazon.com/s?k=Saalt+Cup+Steamer',
            'Google': 'https://www.google.com/search?q=saalt+steamer',
        },
        image: 'https://saalt.com/cdn/shop/files/Saalt-Steamer-PDP-01-Rose-Quartz.jpg?v=1725669379',
        summary: 'Portable steamer designed for menstrual cup and disc cleaning between uses. Follow the product manufacturer’s cleaning instructions for your specific cup or disc.',
        safety: {
            fdaStatus: 'N/A. Accessory for FDA-registered medical devices',
            materials: 'BPA-free plastic, stainless steel interior chamber',
            recalls: 'No known recalls',
            allergens: 'None',
            sideEffects: 'Hot steam can cause burns if handled improperly. Cleaning method should follow the menstrual product manufacturer’s instructions.',
            opinionAlerts: 'Do not use with cups made from rubber or latex. Silicone only.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of clinical guidance on menstrual cup hygiene.',
        doctorOpinion: 'Menstrual cups and discs should be cleaned according to manufacturer instructions. Evidence does not establish steamers as medically superior to other recommended cleaning methods.',
        communityReview: 'Highly rated by Saalt cup users for convenience and peace of mind between cycles.',
        verificationLinks: {
            doctor: { links: [
                { url: 'https://www.mayoclinic.org/healthy-lifestyle/womens-health/in-depth/menstrual-cup/art-20045868', text: 'Mayo Clinic: Menstrual Cup Care', summary: 'Guidance on proper cleaning and sterilization of menstrual cups.' }
            ] },
            scientific: { links: [
                { url: 'https://www.fda.gov/medical-devices/products-and-medical-procedures/menstrual-product-options-facts-and-safe-use', text: 'FDA: Menstrual Product Options, Facts, and Safe Use', summary: 'FDA guidance recommends following menstrual-product instructions and appropriate hygiene. This is category-level guidance and does not establish steamers as superior to other manufacturer-recommended cleaning methods.' }
            ] },
            community: { links: [
                { platform: 'reddit', url: 'https://www.reddit.com/r/menstrualcups/search/?q=steamer', text: 'Reddit r/menstrualcups: steamer discussion', summary: 'Community reviews of cup sterilization methods.' }
            ] }
        }
    },
    // ─── DISCS ───────────────────────────────────────────
    {
        id: 'p-flex-disc',
        name: 'Flex Disc',
        category: 'disc',
        type: 'physical',
        internal: true,
        healthFunctions: ['menstrual-collection'],
        tags: ['heavy-flow', 'leaks', 'comfort'],
        price: '$16 for 12 (disposable) / $35 reusable',
        userRating: 4.5,
        whereToBuy: ['Target', 'CVS', 'Amazon'],
        // Was the brand's own primary marketing image, which is itself a
        // customer-review screenshot composite (5-star rating graphic,
        // testimonial, reviewer name), real, but reads as a forgotten
        // placeholder next to properly photographed competitors (found live,
        // 2026-08-24 bug bash). Swapped for a clean lifestyle photo, the
        // second image in FlexFits' own product feed for the disposable
        // Flex Disc (this listing's primary/first-priced variant), verified live.
        image: 'https://cdn.shopify.com/s/files/1/1097/9960/files/person-holding-menstrual-disc-closeup.jpg?v=1763748081',
        summary: 'Sits in the vaginal fornix (not the canal). Can be worn during intimacy. 12-hour wear.',
        safety: {
            fdaStatus: 'FDA-registered',
            materials: 'Medical-grade polymer (disposable) or silicone (reusable)',
            recalls: 'No recalls.',
            allergens: 'Latex-free, BPA-free, hypoallergenic',
            sideEffects: 'Messy removal (getting fingers in contact with blood), "autodumping" when using the bathroom (intended but surprising).',
            opinionAlerts: 'Some find the disposable version too wasteful/expensive for every-cycle use.'
        },
        clinicianOpinionSource: 'mixed',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Discs are positioned differently than cups and can suit those who find cups uncomfortable; 12-hour wear is convenient.',
        communityReview: 'Community discussions on Reddit r/periods note mess-free intimacy and reliable leak protection during heavy days.',
        ingredients: 'Medical-grade polymer body, hypoallergenic adhesive rim.',
        effectiveness: 'Holds up to 6 tampons worth. Unique positioning means fewer cramps for some users.',
        badges: ['Intimacy Friendly', 'High Capacity'],
        verificationLinks: {
            doctor: { links: [
                
            ] },
            scientific: { links: [
                
            ] },
            community: { links: [
                { platform: 'reddit', url: 'https://www.reddit.com/r/menstrualcups/', text: 'Reddit r/menstrualcups', summary: 'Disc vs cup comparisons and Flex experiences.' },
                { platform: 'reddit', url: 'https://www.reddit.com/r/menstrualcups/search/?q=flex+disc&restrict_sr=1', text: 'Reddit r/menstrualcups: Flex disc', summary: 'Threads on Flex disc and period intimacy.' },
                { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=flex%20disc%20review', text: 'TikTok: Flex disc', summary: 'Short-form reviews and mess-free period experiences.' },
                { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=flex+disc+review', text: 'YouTube: Flex disc reviews', summary: 'Reviews and how-to for menstrual discs.' },
                { platform: 'instagram', url: 'https://www.instagram.com/flexfits/', text: 'Flex on Instagram', summary: 'Brand reels and disc education.' },
                { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=flex%20period%20disc', text: 'Facebook: Flex disc', summary: 'Group and public post discussions.' },
                { platform: 'wirecutter', url: 'https://www.nytimes.com/wirecutter/reviews/best-menstrual-cup/', text: 'Wirecutter: Best Menstrual Cups & Discs', summary: 'NYT Wirecutter testing of 50+ menstrual cups and discs. Flex Reusable Disc recommended for heavier flows.' },
            ] }
        }
    },
    // ─── PERIOD UNDERWEAR ────────────────────────────────
    {
        id: 'p-thinx',
        name: 'Thinx Period Underwear',
        category: 'period-underwear',
        type: 'physical',
        internal: false,
        healthFunctions: ['menstrual-collection', 'leak-protection'],
        tags: ['leaks', 'comfort', 'sustainability', 'discomfort'],
        price: '$25–$38 per pair',
        userRating: 4.0,
        whereToBuy: ['Target', 'Amazon', 'Thinx.com'],
        image: 'https://m.media-amazon.com/images/I/819zMD5-brL._AC_UY1000_.jpg',
        summary: 'Absorbent underwear that replaces pads/liners. Multiple absorbency levels. Machine washable.',
        safety: {
            fdaStatus: 'Not FDA-regulated (classified as apparel)',
            materials: 'Organic cotton, OEKO-TEX certified fabrics',
            recalls: '2022: Thinx settled a $5M class-action lawsuit over PFAS in older products. Current line is PFAS-free.',
            allergens: 'Hypoallergenic in current PFAS-free line',
            sideEffects: 'Possibility of infection if not washed correctly or changed frequently enough.',
            opinionAlerts: 'Legacy "PFAS scare" still drives some user hesitation. Complicated laundry routine compared to disposables.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Period underwear is a safe backup option; PFAS-free formulations address prior safety concerns.',
        communityReview: 'Community discussions on Reddit r/WomensHealth note PFAS-free line and satisfaction using as backup with cups.',
        ingredients: 'Organic cotton gusset, moisture-wicking layer, absorbent core, leak-proof barrier. PFAS-free.',
        effectiveness: 'Absorbs 2–5 regular tampons worth depending on style. Best as backup or for light days.',
        badges: ['Sustainable', 'B-Corp'],
        verificationLinks: {
            doctor: { links: [
                { url: 'https://www.nytimes.com/wirecutter/reviews/best-period-underwear/', text: 'Wirecutter: Period Underwear', summary: 'Independent review and material safety analysis of period underwear.' }
            ] },
            scientific: { links: [
                { url: 'https://www.sgs.com/en/consumer-goods-retail/softlines-and-accessories', text: 'SGS Textile & Softlines Testing', summary: 'Independent lab testing for textiles and product safety.' }
            ] },
            community: { links: [
                { platform: 'reddit', url: 'https://www.reddit.com/r/WomensHealth/', text: 'Reddit r/WomensHealth', summary: 'Period underwear and PFAS-free discussions.' },
                { platform: 'reddit', url: 'https://www.reddit.com/r/WomensHealth/search/?q=thinx&restrict_sr=1', text: 'Reddit r/WomensHealth: Thinx', summary: 'Posts on Thinx and the PFAS-free line.' },
                { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=thinx%20period%20underwear', text: 'TikTok: Thinx', summary: 'Style try-ons and absorbency tests.' },
                { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=thinx+period+underwear+review', text: 'YouTube: Thinx reviews', summary: 'Reviews and comparisons of Thinx styles.' },
                { platform: 'instagram', url: 'https://www.instagram.com/shethinx/', text: 'Thinx on Instagram', summary: 'Brand reels and period underwear content.' },
                { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=thinx%20period%20underwear', text: 'Facebook: Thinx', summary: 'Community discussions and recommendations.' },
                { platform: 'wirecutter', url: 'https://www.nytimes.com/wirecutter/reviews/best-period-underwear/', text: 'Wirecutter: Best Period Underwear', summary: 'NYT Wirecutter independent testing of 50+ styles across 25 brands, including PFAS analysis.' },
                { platform: 'instyle', url: 'https://www.instyle.com/fashion/clothing/the-best-period-underwear', text: 'InStyle: Best Period Underwear', summary: 'InStyle tested and reviewed period underwear picks including Thinx.' },
            ] }
        }
    },
    // ─── SUPPLEMENTS ─────────────────────────────────────
    {
        id: 'p-magnesium-glycinate',
        name: 'Nature Made Magnesium Glycinate',
        category: 'supplement',
        type: 'physical',
        internal: false,
        healthFunctions: ['cramp-relief', 'supplement'],
        tags: ['cramps', 'endometriosis', 'discomfort', 'bloating', 'cost'],
        price: '$15 for 60 capsules',
        userRating: 4.5,
        whereToBuy: ['CVS', 'Target', 'Walmart', 'Amazon'],
        // Was hotlinking a Nature Made CDN image that turned out to be a
        // different SKU (Magnesium Extra Strength 400mg softgels), mismatched
        // the real product this entry describes (High Absorption Magnesium
        // Glycinate 200mg, 60 capsules, same product productBuyUrls.js links
        // to). Flagged live by a user 2026-09-24: "I would want the image,
        // formulation, dosage, title, and purchase link to match before
        // considering a purchase." Now a local photo of the correct bottle.
        image: '/products/naturemade/magnesium-glycinate-200mg.png',
        summary: 'Magnesium glycinate for cramp relief, better sleep, and mood support. USP verified.',
        safety: {
            fdaStatus: 'USP Verified',
            materials: 'Magnesium glycinate chelate',
            recalls: 'No recalls. USP verified = third-party tested for purity and potency.',
            allergens: 'Gluten-free, no artificial colors or preservatives',
            sideEffects: 'Mild digestive issues, loose stools (if dose too high), loss of appetite, occasional nausea.',
            opinionAlerts: 'Magnesium glycinate is often chosen for its tolerability, but users find Thorne/NatureMade capsules quite large.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Magnesium has been studied for menstrual symptoms, but evidence is limited and does not establish that this specific magnesium glycinate product will relieve cramps, improve sleep, or improve mood for every user.',
        communityReview: 'Community discussions on Reddit r/Supplements note significant cramp relief and improved sleep with magnesium glycinate.',
        ingredients: 'Magnesium glycinate 200mg, cellulose capsule, magnesium stearate.',
        effectiveness: 'Clinical studies show 200-400mg magnesium daily reduces menstrual pain by 30-50%. Also improves sleep quality.',
        badges: ['Evidence Reviewed', 'USP Verified'],
        verificationLinks: {
            community: {
                aiSummary: "Reddit and health forums report strong anecdotal support for magnesium glycinate for cramps, sleep, and anxiety. Nature Made is frequently recommended for USP verification.",
                links: [
                    { platform: 'reddit', url: 'https://www.reddit.com/r/Supplements/', text: 'Reddit r/Supplements', summary: 'Supplement discussions and dosage advice.' },
                    { platform: 'reddit', url: 'https://www.reddit.com/r/Supplements/search/?q=magnesium%20cramps&restrict_sr=1', text: 'Reddit r/Supplements: magnesium cramps', summary: 'Posts on magnesium for period cramps and sleep.' },
                    { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=magnesium%20period%20cramps', text: 'TikTok: Magnesium for cramps', summary: 'Short-form tips on magnesium and period pain.' },
                    { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=magnesium+glycinate+cramps', text: 'YouTube: Magnesium glycinate', summary: 'Explainer videos and supplement reviews.' },
                    { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=magnesium%20period%20cramps', text: 'Facebook: Magnesium cramps', summary: 'Group discussions on supplements for cramps.' }
                ]
            }
        }
    },
    {
        id: 'p-ubiquinol-thorne',
        name: 'Thorne Ubiquinol (CoQ10)',
        category: 'supplement',
        type: 'physical',
        internal: false,
        healthFunctions: ['supplement'],
        tags: ['fertility', 'energy', 'discomfort', 'cost'],
        price: '$52 for 60 softgels',
        userRating: 4.4,
        whereToBuy: ['Thorne.com', 'Amazon', 'iHerb'],
        image: 'https://d1vo8zfysxy97v.cloudfront.net/media/product/sp624__v0e9c43db03041def65f6aef69118044fc2cc0839.png',
        summary: 'Highly bioavailable Ubiquinol (the active form of CoQ10) for cellular energy and egg quality. NSF Certified for Sport.',
        safety: {
            fdaStatus: 'NSF Certified for Sport',
            materials: 'Ubiquinol (Kaneka Ubiquinol™)',
            recalls: 'No recalls.',
            allergens: 'Gluten-free, soy-free',
            sideEffects: 'Generally well-tolerated. Rare reports of mild nausea, stomach upset, or diarrhea. May interact with blood thinners like warfarin.',
            opinionAlerts: 'Main complaint is the high price point compared to standard CoQ10 supplements. Some users find the large softgels difficult to swallow.'
        },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'CoQ10 and ubiquinol have been studied for mitochondrial function and reproductive-health outcomes, but ingredient-level evidence does not establish that this specific Thorne product improves egg quality or fertility outcomes.',
        communityReview: 'Community discussions on Reddit r/TTC35 note clinician recommendations and satisfaction with quality; NSF certification valued.',
        ingredients: 'Ubiquinol 100mg, Olive Oil, Gelatin, Glycerin, Water, Lycopene.',
        effectiveness: 'CoQ10 and ubiquinol have been studied for mitochondrial and reproductive-health outcomes. The evidence cited should not be interpreted as proof that this specific product improves fertility outcomes.',
        badges: ['Evidence Reviewed', 'High Bioavailability'],
        verificationLinks: {
            community: {
                aiSummary: "Fertility and TTC communities frequently recommend Ubiquinol (CoQ10) for egg quality. Nature Made is a commonly cited brand for quality and availability.",
                links: [
                    { platform: 'reddit', url: 'https://www.reddit.com/r/TryingForABaby/', text: 'Reddit r/TryingForABaby', summary: 'TTC discussions and supplement recommendations.' },
                    { platform: 'reddit', url: 'https://www.reddit.com/r/TryingForABaby/search/?q=ubiquinol&restrict_sr=1', text: 'Reddit r/TryingForABaby: ubiquinol', summary: 'Posts on Ubiquinol/CoQ10 for fertility.' },
                    { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=ubiquinol%20fertility', text: 'TikTok: Ubiquinol fertility', summary: 'Short-form content on fertility supplements.' },
                    { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=ubiquinol+fertility+review', text: 'YouTube: Ubiquinol fertility', summary: 'Reviews and explainers on CoQ10 for TTC.' },
                    { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=ubiquinol%20fertility', text: 'Facebook: Ubiquinol fertility', summary: 'Group discussions on fertility supplements.' }
                ]
            }
        }
    }
];

export const DIGITAL_PRODUCTS = [
    // ─── PERIOD TRACKERS ─────────────────────────────────
    {
        id: 'd-clue',
        name: 'Clue Period Tracker',
        category: 'tracker',
        type: 'digital',
        internal: false,
        healthFunctions: ['cycle-tracking'],
        tags: ['irregular', 'privacy', 'cost'],
        price: 'Free (Clue Plus $10/month)',
        userRating: 4.7,
        whereToBuy: ['App Store', 'Google Play'],
        platform: 'iOS, Android',
        image: 'https://images.ctfassets.net/juauvlea4rbf/23G4fZ83x3DYLiCj6rNH7o/9e791f0a130e8c69a19d0857e232a540/Group_2297__1_.png?w=1172&h=990&q=50&fm=png',
        summary: 'EU-based tracker with a focus on privacy. Accurate predictions, no ads on free tier.',
        safety: { fdaStatus: 'CE-marked in EU (medical device certification)', materials: 'N/A (software)', recalls: 'N/A', allergens: 'N/A', sideEffects: 'N/A (Software)', opinionAlerts: 'Subscription cost ($10/mo) is a common pain point compared to free trackers.' },
        privacy: { dataStorage: 'EU servers (Germany). GDPR-compliant', sellsData: 'Explicitly does NOT sell data', hipaa: 'Not HIPAA (EU-based, uses GDPR which is stricter)', keyPolicy: 'Published transparency report. Will not comply with US law enforcement requests for cycle data.' },
        clinicianOpinionSource: 'brand',
        clinicianAttribution: 'Dr. Anna Druet, Clue Research Lead. Brand-affiliated.',
        doctorOpinion: 'Clue partners with universities for menstrual health research; brand emphasizes evidence-based design.',
        communityReview: 'Community discussions on Reddit r/WomensHealth note preference for Clue over Flo for privacy and UI.',
        integrations: ['Apple Health'],
        badges: ['Privacy Focused', 'Research Backed'],
        verificationLinks: {
            doctor: { links: [
                { url: 'https://www.acog.org/search#q=period%20tracking%20apps', text: 'ACOG: Digital Health', summary: 'Clinical perspective on the role of period trackers in patient care.' }
            ] },
            scientific: { links: [
                
            ] },
            community: { links: [
                { platform: 'reddit', url: 'https://www.reddit.com/r/WomensHealth/', text: 'Reddit r/WomensHealth', summary: 'Discussions on period trackers and app privacy.' },
                { platform: 'reddit', url: 'https://www.reddit.com/r/WomensHealth/search/?q=clue+app&restrict_sr=1', text: 'Reddit r/WomensHealth: Clue', summary: 'User discussions on Clue privacy and UI.' },
                { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=clue%20period%20tracker', text: 'TikTok: Clue tracker', summary: 'Short-form reviews and privacy-focused period app content.' },
                { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=clue+period+tracker+review', text: 'YouTube: Clue app reviews', summary: 'Reviews and comparisons of period trackers including Clue.' },
                { platform: 'instagram', url: 'https://www.instagram.com/clueapp/', text: 'Clue on Instagram', summary: 'Educational content and community; 1M+ followers.' },
                { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=clue%20period%20tracker', text: 'Facebook: Clue tracker', summary: 'Group and public discussions on period apps.' },
                { platform: 'wirecutter', url: 'https://www.nytimes.com/wirecutter/reviews/the-best-fitness-trackers/', text: 'Wirecutter: Best Fitness Trackers', summary: 'NYT Wirecutter testing of 52+ fitness trackers for accuracy and comfort.' },
            ] }
        }
    },
    {
        id: 'd-stardust',
        name: 'Stardust Period Tracker',
        category: 'tracker',
        type: 'digital',
        internal: false,
        healthFunctions: ['cycle-tracking'],
        tags: ['privacy', 'comfort'],
        price: 'Free (Stardust Plus available)',
        userRating: 4.6,
        whereToBuy: ['App Store', 'Google Play'],
        platform: 'iOS, Android',
        image: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/61/f9/de/61f9deb9-a4f6-de49-96c6-84eb25541edb/Placeholder.mill/1200x630wa.jpg',
        summary: 'Period and cycle-tracking app with privacy-focused features and optional lunar-cycle features. Privacy practices should be reviewed against the app’s current policy.',
        safety: { fdaStatus: 'N/A (Software)', materials: 'N/A', recalls: 'N/A', allergens: 'N/A', sideEffects: 'N/A', opinionAlerts: 'Lunar sync features are highly aesthetic but some users find them less "scientific" than Clue.' },
        privacy: { dataStorage: 'See current Stardust privacy policy', sellsData: 'See current Stardust privacy policy', hipaa: 'Not presented here as a HIPAA-covered service', keyPolicy: 'Review Stardust’s current privacy and security documentation for encryption and data-access practices.' },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Privacy and data-security practices are important considerations when choosing a reproductive-health tracking app. Users should review the app’s current privacy policy and controls.',
        communityReview: 'Community discussions on Reddit r/periods note strong privacy features and UI design.',
        integrations: ['Apple Health'],
        badges: ['Female-Owned', 'Top Privacy'],
        verificationLinks: {
            doctor: { links: [
                { url: 'https://stardust.app/privacy', text: 'Stardust Privacy Policy', summary: 'Detailed breakdown of their end-to-end encryption model.' },
                { url: 'https://www.wired.com/story/period-tracking-apps-privacy/', text: 'Wired: Period App Privacy', summary: 'Analysis of Stardust security in the context of reproductive health privacy.' }
            ] },
            scientific: { links: [
                { url: 'https://pubmed.ncbi.nlm.nih.gov/37697855/', text: 'Menstrual Cycle Tracking Apps: Medical and Data Privacy Scoring', summary: 'A peer-reviewed evaluation found substantial variation in medical quality and privacy practices across menstrual-tracking apps. This is category-level evidence and is not a clinical validation of Stardust.' }
            ] },
            community: { links: [
                { platform: 'reddit', url: 'https://www.reddit.com/r/periods/', text: 'Reddit r/periods', summary: 'Discussions on period trackers and privacy.' },
                { platform: 'reddit', url: 'https://www.reddit.com/r/periods/search/?q=stardust+tracker&restrict_sr=1', text: 'Reddit r/periods: Stardust', summary: 'User feedback on Stardust lunar sync and UI.' },
                { platform: 'tiktok', url: 'https://www.tiktok.com/search?q=stardust%20period%20tracker', text: 'TikTok: Stardust tracker', summary: 'Educational content on privacy and cycle tracking.' },
                { platform: 'youtube', url: 'https://www.youtube.com/results?search_query=stardust+period+tracker+review', text: 'YouTube: Stardust app reviews', summary: 'Reviews of privacy-first period trackers.' },
                { platform: 'instagram', url: 'https://www.instagram.com/stardust.app/', text: 'Stardust on Instagram', summary: 'Brand content on encryption and cycle health.' },
                { platform: 'facebook', url: 'https://www.facebook.com/search/posts?q=stardust%20period%20tracker', text: 'Facebook: Stardust tracker', summary: 'Community discussions on privacy-focused apps.' }
            ] }
        }
    },
    // ─── MENOPAUSE TRACKER ─────────────────────────────────
    {
        id: 'd-balance-menopause',
        name: 'Balance: Menopause & Perimenopause',
        category: 'tracker',
        type: 'digital',
        internal: false,
        healthFunctions: ['cycle-tracking'],
        tags: ['discomfort', 'comfort'],
        price: 'Free (Premium available)',
        userRating: 4.5,
        whereToBuy: ['App Store', 'Google Play'],
        platform: 'iOS, Android',
        image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/04/8e/69/048e6912-3f1e-ece4-ab0f-40d22c4b4eb2/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg',
        summary: 'Dedicated menopause and perimenopause tracker. Log symptoms (hot flashes, sleep, mood), track patterns, and get insights. Built for midlife health.',
        safety: { fdaStatus: 'N/A (wellness app)', materials: 'N/A', recalls: 'N/A', allergens: 'N/A', sideEffects: 'N/A', opinionAlerts: 'Use alongside clinician care for diagnosis and treatment.' },
        privacy: { dataStorage: 'See current Balance privacy policy', sellsData: 'See current Balance privacy policy', hipaa: 'N/A', keyPolicy: 'Review the current privacy policy for storage, sharing, research, and partner practices.' },
        clinicianOpinionSource: 'independent',
        clinicianAttribution: 'ayna synthesis of peer-reviewed literature and clinical guidance. Not a direct clinician quote.',
        doctorOpinion: 'Symptom tracking can help people organize patterns and prepare for clinician conversations, but a wellness app does not diagnose menopause or replace clinical evaluation.',
        communityReview: 'Community discussions on Reddit r/Menopause note focus on perimenopause and value of symptom logging for clinician visits.',
        integrations: ['Apple Health'],
        badges: ['Menopause Focus', 'Symptom Tracking'],
        verificationLinks: {
            doctor: { links: [
                { url: 'https://www.menopause.org/for-women/menopause-faqs-women-s-midlife-health', text: 'NAMS – Menopause FAQs', summary: 'Clinical guidance on menopause and perimenopause care.' }
            ] },
            scientific: { links: [
                { url: 'https://pubmed.ncbi.nlm.nih.gov/24569618/', text: 'Diary of hot flashes reported upon occurrence: results of a randomized double-blind study of raloxifene, placebo, and paroxetine (Menopause, 2014)', summary: 'Research supports structured symptom diaries for measuring menopausal hot-flash frequency and severity. This evidence supports symptom tracking generally and is not specific to Balance.' },
                { url: 'https://pubmed.ncbi.nlm.nih.gov/40526898/', text: 'Digital Menopause Intervention Randomized Trial', summary: 'A randomized trial found potential benefits from a menopause-focused digital intervention. The study evaluated a different app and does not establish effectiveness of Balance itself.' }
            ] },
            community: { links: [
                { platform: 'reddit', url: 'https://www.reddit.com/r/Menopause/', text: 'Reddit r/Menopause', summary: 'Community discussions on menopause trackers and symptom management.' }
            ] }
        }
    },
];

// Master list combining all sources (MVP categories prioritized with mvpProducts).
// Ayna only does OTC health products and telehealth, prescription-only items
// (birth control requiring an Rx, HRT patches/inserts, clinician-administered
// devices like IUDs, etc.) are filtered out here so no surface in the app can
// ever show one, rather than relying on each consumer to remember to gate them.
// See isRxOnlyProduct below.
// TEMPORARILY_HIDDEN_IDS lives in ./hiddenProducts.js (shared with the live feed).

// Main's catalog corrections/packaging can rename a product (e.g. to its exact
// packaged SKU name). Users' saved intake history and avoid lists store the
// name they picked at the time, so keep the pre-correction name as
// originalName for name-keyed lookups (resolveCatalogProduct).
function withCatalogEvidence(product) {
    const corrected = applyCatalogEvidence(product);
    if (corrected && product?.name && corrected.name !== product.name && !corrected.originalName) {
        return { ...corrected, originalName: product.name };
    }
    return corrected;
}

// Retail listings are where we read a label, not evidence, so research never links to them.
const RESEARCH_RETAILER = /(^|\.)(amazon|amzn|walmart|target|ulta|sephora|cvs|walgreens|boots|superdrug|well|stopandshop|instacart|carewell|vitacost|iherb|heb|samsclub|costco|medpex|meijer|kroger|riteaid)\.[a-z.]+$/i;
const notRetail = (src) => { try { return Boolean(src?.url) && !RESEARCH_RETAILER.test(new URL(src.url).hostname); } catch { return false; } };

// Gap-filling research: only adds what a product doesn't have yet.
// `research` is PRODUCT_RESEARCH, loaded only on product pages (data/researchLoader.js)
// so the 700KB of research stays out of the first download and out of matching.
export function withResearch(product, research) {
    const r = product && research && research[product.id];
    if (!r) return product;
    const out = { ...product };
    const filled = [];
    if (!(out.whoItsFor || []).length && (r.whoItsFor || []).length) { out.whoItsFor = r.whoItsFor; filled.push('whoItsFor'); }
    if (!(out.howToUse?.steps || []).length && !String(out.howToUse?.intro || '').trim() && !out.howToUse?.sourceUrl && !String(out.howToUse?.text || '').trim() && (r.howToUse?.steps || []).length) { out.howToUse = r.howToUse.sourceUrl && !notRetail({ url: r.howToUse.sourceUrl }) ? { ...r.howToUse, sourceUrl: undefined, sourceLabel: undefined } : r.howToUse; filled.push('howToUse'); }
    // Kept in their own fields: page reading only, so matching and evidence scores don't shift.
    if ((r.clinicalSources || []).length) { out.researchClinicalSources = r.clinicalSources.map((x) => ({ url: x.url, label: x.label, summary: x.summary })); filled.push('clinicalSources'); }
    if (r.clinicalNote && !out.clinicalNote) { out.clinicalNote = r.clinicalNote; filled.push('clinicalNote'); }
    if ((r.scienceSources || []).length) { out.researchScienceSources = r.scienceSources.map((x) => ({ url: x.url, label: x.label, summary: x.summary })); filled.push('scienceSources'); }
    if (!out.communityReview && r.communityReview) {
        out.communityReview = r.communityReview;
        const src = (r.communityReviewSources || []).filter(notRetail)[0];
        if (src && !out.communityReviewSourceUrl) { out.communityReviewSourceUrl = src.url; out.communityReviewSourceLabel = src.label; }
        filled.push('communityReview');
    }
    if (!(out.ingredientScience || []).length && (r.ingredientScience || []).length) { out.ingredientScience = r.ingredientScience; filled.push('ingredientScience'); }
    if (!out.effectiveness && r.effectiveness) { out.effectiveness = r.effectiveness; filled.push('effectiveness'); }
    if (!(out.warnings || []).length && (r.warnings || []).length) { out.warnings = r.warnings; if (r.warningsSource && notRetail(r.warningsSource) && !(out.safetyNoteSources || []).length) out.safetyNoteSources = [r.warningsSource]; filled.push('warnings'); }
    if ((r.clinicalNoteSources || []).length && filled.includes('clinicalNote')) out.researchClinicalSources = [...(out.researchClinicalSources || []), ...r.clinicalNoteSources.filter((x) => !(out.researchClinicalSources || []).some((y) => y.url === x.url))];
    if ((r.effectivenessSources || []).length && filled.includes('effectiveness')) out.researchScienceSources = [...(out.researchScienceSources || []), ...r.effectivenessSources.filter((x) => !(out.researchScienceSources || []).some((y) => y.url === x.url))];
    if (filled.length) out.researchFilled = filled;
    return out;
}

// CATALOG_PRODUCTS includes entries marked `hidden: true` (unpublished while
// their copy is being fixed; see "Hidden products" in CLAUDE.md). It's what
// scripts/export-catalog.mjs writes to product_catalog, as is_active=false, so
// hiding never drops a row. ALL_PRODUCTS is what every surface shows.
export const CATALOG_PRODUCTS = [
    ...PHYSICAL_PRODUCTS,
    ...DIGITAL_PRODUCTS,
    ...MVP_PHYSICAL,
    ...MVP_DIGITAL,
    ...EXTENDED_PHYSICAL,
    ...EXTENDED_DIGITAL,
    ...EXTENDED_PHYSICAL_2,
    ...EXTENDED_DIGITAL_2,
    ...FILLER_PHYSICAL,
    ...FILLER_DIGITAL,
    ...MENSTRUAL_PHYSICAL,
    ...BRAND_PRODUCTS,
    ...INCONTINENCE_PHYSICAL,
    // Evidence-backed basics (Oct 17): facts from FDA labels and clinical sources.
    ...BASICS_PRODUCTS,
    // Founder's sheet, Nov 2 (researched from brand pages and openFDA).
    ...NOV_2026_PRODUCTS,
    ...VERIFIED_COMFORT_PRODUCTS,
    ...VERIFIED_WELLBEING_PRODUCTS,
    ...VERIFIED_NOV14_PRODUCTS,
]
    .map(withCatalogEvidence)
    // The research fields matching, search and filters read (safety rules included) ship
    // with the site; the rest fills in on the product page (data/researchLoader.js).
    .map((p) => withResearch(p, PRODUCT_RESEARCH_CORE))
    .filter((p) => !isRxOnlyProduct(p) && !TEMPORARILY_HIDDEN_IDS.has(p.id) && !DUPLICATE_OF[p.id])
    .map(withImageOverride);

const BUNDLED_PRODUCTS = CATALOG_PRODUCTS.filter((p) => !p.hidden && !isCbdProduct(p) && !PERIOD_TRACKER_APP_IDS.has(p.id));
export let ALL_PRODUCTS = BUNDLED_PRODUCTS;

const LINK_FIELDS = ['affiliateUrl', 'productUrl', 'buyUrl', 'whereToBuyLinks'];

/** The public live catalog is the same universe used by Shop and the API. */
export function adoptLiveCatalog(products, inactiveIds = []) {
    if (!Array.isArray(products) || !products.length) return;
    const byId = new Map(BUNDLED_PRODUCTS.map((p) => [p.id, p]));
    // A live row carries no buy links of its own (product_catalog has no affiliate or product-page
    // column), so it keeps the bundled ones: LOLA's Buy fell back to mylola.com's homepage (Nov 16).
    for (const p of products) {
        if (!p?.name || !isListedProduct(p)) continue;
        const bundled = byId.get(p.id);
        const links = {};
        if (bundled) for (const k of LINK_FIELDS) if (bundled[k] && !p[k]) links[k] = bundled[k];
        byId.set(p.id, Object.keys(links).length ? { ...p, ...links } : p);
    }
    // Switched off in Supabase: gone from the app without a new build (bundled copy included).
    for (const id of inactiveIds || []) byId.delete(id);
    ALL_PRODUCTS = [...byId.values()];
    productByIdIndex = null;
    productByRouteIndex = null;
    _telehealthCatalog = null;
    refreshCatalog(ALL_PRODUCTS);
}

/** Drugstore basics (basicsProducts.js), listed after other picks on Home. */
export const BASICS_PRODUCT_IDS = new Set(BASICS_PRODUCTS.map((p) => p.id));

/**
 * Look up a catalog product by id. Returns null for ids that don't exist in
 * the static catalog, callers also need to check the user's own ecosystem/
 * saved/tracked state for LLM-generated or custom products, which never
 * live here.
 * @param {string} id
 * @returns {object | null}
 */
// Built lazily: an exact-id Map first (hot path, called per product while
// scoring), then readable route keys/slugs for shared /product/:slug links.
let productByIdIndex = null;
let productByRouteIndex = null;

/**
 * Entries hidden because they were the same product as another one in a
 * different size or absorbency (Ameera, Nov 2), or a second listing of the
 * same app (Balance, Nov 4). The old id opens the one
 * product, so saved Ecosystems, routines and shared links keep working.
 */
export const MERGED_PRODUCT_IDS = Object.freeze({
    'p-cora-overnight': 'p-cora-organic-pads',
    'd-balance-balance-menopause-hormones': 'd-balance-menopause',
    ...DUPLICATE_OF,
});

export function getProductById(id) {
    if (!id) return null;

    const raw = String(id).trim();
    const key = MERGED_PRODUCT_IDS[raw] || raw;

    if (!productByIdIndex) productByIdIndex = new Map(ALL_PRODUCTS.map((p) => [p.id, p]));
    const exact = productByIdIndex.get(key);
    if (exact) return exact;

    if (!productByRouteIndex) {
        productByRouteIndex = new Map();
        for (const p of ALL_PRODUCTS) {
            const routeKey = productRouteKey(p);
            if (routeKey && !productByRouteIndex.has(routeKey)) productByRouteIndex.set(routeKey, p);
        }
        for (const p of ALL_PRODUCTS) {
            const slug = productSlug(p.name);
            if (slug && !productByRouteIndex.has(slug)) productByRouteIndex.set(slug, p);
        }
    }
    return productByRouteIndex.get(key) || null;
}

// Saved Ecosystem rows are deliberately compact and older rows omit the
// product's health tags. Restore catalog facts before using a saved row for
// matching or displaying its evidence; keep user-specific row fields.
export function hydrateCatalogProduct(product) {
    if (!product?.id) return product;
    const catalogProduct = getProductById(product.id)
        || RELEASED_STARTUPS.find((entry) => entry.id === product.id);
    if (!catalogProduct) return product;
    // The current catalog wins for every fact matching and safety read
    // (audit L): a recall, a new warning or a corrected ingredient list after
    // she saved it must reach her. Only her own row fields (saved date,
    // notes, quantity, position) come from the saved copy.
    const current = {};
    for (const k of CATALOG_AUTHORITATIVE_FIELDS) if (catalogProduct[k] !== undefined) current[k] = catalogProduct[k];
    return {
        ...catalogProduct,
        ...product,
        ...current,
        tags: catalogProduct.tags || product.tags,
        healthFunctions: catalogProduct.healthFunctions || product.healthFunctions,
        safety: catalogProduct.safety || product.safety,
    };
}
export const CATALOG_AUTHORITATIVE_FIELDS = [
    'name', 'brand', 'category', 'status', 'hidden', 'recommendable', 'validation', 'qaStatus',
    'ingredients', 'warnings', 'contraindications', 'avoidIfSensitivity', 'allergens', 'materials',
    'pregnancy', 'pregnancySafety', 'breastfeeding', 'breastfeedingSafety', 'interactions', 'drugInteractions',
    'ageRange', 'minAge', 'maxAge', 'format', 'formats', 'evidenceStrength', 'evidence', 'citations',
    'whoItsFor', 'howToUse', 'summary', 'description', 'requiresCondition', 'regulatoryStatus', 'fdaStatus',
];

/**
 * Map user-listed current products to closest products already in the catalog.
 * Avoids creating custom cards so ecosystem always uses existing product entries.
 * @param {{ currentProductBrands?: string[], currentMedications?: string[], currentSupplements?: string[] }} quizResults
 * @returns {{ [id: string]: object }} Map of id -> product for merging into myProducts
 */
export function createCustomEcosystemProducts(quizResults) {
    const out = {};
    if (!quizResults) return out;

    const allListed = [
        ...(quizResults.currentProductBrands || []),
        ...(quizResults.currentMedications || []),
        ...(quizResults.currentSupplements || []),
    ]
        .map((x) => String(x || '').trim())
        .filter(Boolean);

    allListed.forEach((name) => {
        const needle = name.toLowerCase();
        const exact = ALL_PRODUCTS.find((p) => String(p.name || '').toLowerCase() === needle);
        if (exact) {
            out[exact.id] = exact;
            return;
        }
        // Partial matches must be specific: every word of what she typed has
        // to appear in the product name (and it must be >= 2 words or a
        // distinctive brand-length token). "pads" alone used to map to the
        // first pad in the catalog and claim she already uses it.
        const words = needle.split(/[^a-z0-9]+/).filter(Boolean);
        if (words.length < 2 && needle.length < 5) return;
        const partial = ALL_PRODUCTS.find((p) => {
            const pn = String(p.name || '').toLowerCase();
            return words.every((w) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(pn))
                || (pn.length >= 8 && needle.includes(pn));
        });
        if (partial) out[partial.id] = partial;
    });

    return out;
}

// ─── CLINICAL WORKFLOW (e.g. Recurrent UTIs: prevent → test → treat → get care) ───
export const CLINICAL_WORKFLOW_STEPS = {
    uti: [
        { id: 'prevent', label: 'Prevent (supplements & daily care)', order: 1 },
        { id: 'test', label: 'Test at home', order: 2 },
        { id: 'treat', label: 'Treat & manage (suppositories, products)', order: 3 },
        { id: 'get_care', label: 'Get care (telehealth)', order: 4 },
    ],
    cramps: [
        { id: 'supplement', label: 'Supplements (magnesium, omega-3)', order: 1 },
        { id: 'heat', label: 'Heat therapy', order: 2 },
        { id: 'checkin', label: 'Track & check in', order: 3 },
    ],
};

const FRUSTRATION_TO_WORKFLOW = {
    'Recurrent UTIs': 'uti',
    'Painful cramps': 'cramps',
};

/** Assign a workflow step for a given frustration (e.g. uti, cramps) based on product attributes. */
function getWorkflowStep(product, frustrationTag) {
    if (frustrationTag === 'uti') {
        const tags = new Set(product.tags || []);
        const healthFns = new Set(product.healthFunctions || []);
        const name = (product.name || '').toLowerCase();
        const summary = (product.summary || '').toLowerCase();
        const hasUti = tags.has('uti') || healthFns.has('uti-prevention');
        if (!hasUti) return null;
        if (product.category === 'telehealth') return 'get_care';
        if (name.includes('test') || name.includes('strip') || summary.includes('test') || summary.includes('strip')) return 'test';
        if (healthFns.has('vaginal-health') || healthFns.has('intimate-care') || name.includes('suppository') || summary.includes('suppository') || product.id === 'p-boric-acid') return 'treat';
        if (product.category === 'supplement' || product.category === 'supplements') return 'prevent';
        return 'treat';
    }
    if (frustrationTag === 'cramps') {
        const tags = new Set(product.tags || []);
        const healthFns = new Set(product.healthFunctions || []);
        const name = (product.name || '').toLowerCase();
        const summary = (product.summary || '').toLowerCase();
        const hasCramps = tags.has('cramps') || healthFns.has('cramp-relief');
        if (!hasCramps) return null;
        if (product.category === 'tracker' || name.includes('track') || summary.includes('track')) return 'checkin';
        if (name.includes('heat') || name.includes('therma') || summary.includes('heat') || product.category === 'cramp-relief') return 'heat';
        if (product.category === 'supplement' || product.category === 'supplements') return 'supplement';
        return 'supplement';
    }
    return null;
}

/**
 * Returns recommendations grouped by clinical workflow when the user has a matching concern
 * (e.g. Recurrent UTIs → Prevent, Test, Treat, Get care), plus remaining by category.
 */
export function getRecommendationsGroupedByWorkflow(quizAnswers, omittedProductIds = {}, healthProfile = null) {
    const base = getRecommendations(quizAnswers || {}, healthProfile, { behavior: { omitted: omittedProductIds } });
    const filtered = base.filter(p => !omittedProductIds?.[p.id]);
    const workflowTag = quizAnswers?.frustrations?.find(f => FRUSTRATION_TO_WORKFLOW[f]);
    const tag = workflowTag ? FRUSTRATION_TO_WORKFLOW[workflowTag] : null;

    if (!tag || !CLINICAL_WORKFLOW_STEPS[tag]) {
        return { byWorkflow: [], byCategory: groupByCategory(filtered) };
    }

    const steps = CLINICAL_WORKFLOW_STEPS[tag];
    const byStep = {};
    steps.forEach(s => { byStep[s.id] = []; });
    const rest = [];

    filtered.forEach(p => {
        const step = getWorkflowStep(p, tag);
        if (step && byStep[step]) byStep[step].push(p);
        else rest.push(p);
    });

    const byWorkflow = [{
        frustration: workflowTag,
        frustrationLabel: workflowTag,
        steps: steps.map(s => ({ stepId: s.id, stepLabel: s.label, products: byStep[s.id] || [] })).filter(s => s.products.length > 0),
    }];

    return { byWorkflow, byCategory: groupByCategory(rest) };
}

function groupByCategory(products) {
    const map = {};
    products.forEach(p => {
        const cat = p.category || 'other';
        if (!map[cat]) map[cat] = [];
        map[cat].push(p);
    });
    // Sections are ordered by how many of *this user's* matched products actually landed in each
    // category (most first, alphabetical tiebreak), not a hand-typed category list. A fixed list
    // would mean some categories always render ahead of others regardless of fit for the user.
    return Object.keys(map)
        .sort((a, b) => map[b].length - map[a].length || a.localeCompare(b))
        .map(c => ({ category: c, label: CATEGORY_LABELS[c] || c, products: map[c] }));
}

// ─── RECOMMENDATION LOGIC ───────────────────────────────
// Map quiz "sensitivities" and "productsToAvoid" labels to canonical keys for filtering
const SENSITIVITY_AVOID_TO_TRIGGER = {
    'Fragrance sensitivity': 'fragrance',
    'Fragrance / scented products': 'fragrance',
    'Essential oils': 'essential-oils',
    'Latex allergy': 'latex',
    'Latex': 'latex',
    'Synthetic materials': 'synthetic',
    'Other allergies': null, // no product-level mapping by default
};
// Keywords to detect trigger in product text (ingredients, summary, safety)
const AVOID_TRIGGER_KEYWORDS = {
    'fragrance': ['fragrance', 'parfum', 'scented', 'perfume', 'scent'],
    'essential-oils': ['essential oil', 'lavender oil', 'peppermint oil', 'mint oil', 'tea tree', 'eucalyptus oil', 'herbal-infused', 'herb-infused', 'lavender', 'peppermint'],
    'latex': ['latex'],
    'synthetic': [], // only use product.avoidIfSensitivity for synthetic to avoid over-excluding
};

// "Fragrance-free", "no latex", "unscented" etc. are the OPPOSITE of the
// trigger. Before this, a fragrance-free product's own summary matched the
// 'fragrance' keyword and it was hidden from fragrance-sensitive users.
function stripNegatedTriggerPhrases(text) {
    return text
        .replace(/\b(fragrances?|scents?|perfumes?|parfum|latex|essential[\s-]oils?|dyes?)[\s-]*free\b/g, ' ')
        .replace(/\b(no|without|free of|free from|zero|0%)\s+(added\s+|synthetic\s+)?(fragrances?|scents?|perfumes?|parfum|latex|essential oils?|dyes?)\b/g, ' ')
        .replace(/\bunscented\b/g, ' ');
}

export function productMatchesAvoidTrigger(product, trigger) {
    if (product.avoidIfSensitivity && product.avoidIfSensitivity.includes(trigger)) return true;
    const keywords = AVOID_TRIGGER_KEYWORDS[trigger];
    if (!keywords || keywords.length === 0) return false;
    const text = stripNegatedTriggerPhrases([
        product.ingredients,
        product.summary,
        product.safety?.materials,
        product.safety?.allergens,
    ].flat().filter(Boolean).join(' ').toLowerCase());
    return keywords.some(kw => text.includes(kw.toLowerCase()));
}

/**
 * "Worth noting" cards for a still-eligible (not excluded) product, real,
 * actionable considerations, not the product's whole safety.sideEffects text
 * dumped in. Two sources, both already real:
 *  - A known medication/supplement interaction (getKnownInteractionAssessment)
 *    that wasn't severe enough to exclude the product outright.
 *  - A real overlap between what the user actually flagged and this
 *    product's own side-effects/allergens text, for the cases that don't
 *    already cause a hard exclusion (isProductEligibleForProfile/
 *    getExtendedAvoidSet handle the 3 mapped triggers, fragrance, latex,
 *    essential oils, so a product reaching this point already cleared
 *    those). Two schemas exist in the wild and both are checked: the
 *    current mobile intake's free-text allergyItems (matched directly
 *    against the product's text), and the legacy quiz's fixed
 *    "Other allergies" option, the one entry in
 *    SENSITIVITY_AVOID_TO_TRIGGER with no exclusion mapping since we don't
 *    know what it refers to, checked via the same keyword lists used for
 *    the mapped triggers.
 */
function buildWorthNotingNotes(product, quizAnswers, medication) {
    const notes = [];

    if (medication?.interaction?.message) {
        notes.push({ text: medication.interaction.message, cta: 'Read the interaction' });
    }

    const text = [product?.safety?.sideEffects, product?.safety?.allergens]
        .filter(Boolean).join(' ').toLowerCase();

    if (text) {
        const intake = rawIntakeFromProfile(quizAnswers);
        const freeTextAllergies = asStringArray(intake?.allergyItems)
            .map((s) => String(s).toLowerCase().trim())
            .filter((s) => s.length >= 4 && !['none known', 'not sure'].includes(s));

        const legacyOtherAllergies = asStringArray(quizAnswers?.sensitivities).includes('Other allergies');
        const legacyKeywords = legacyOtherAllergies ? Object.values(AVOID_TRIGGER_KEYWORDS).flat() : [];

        const hasOverlap =
            freeTextAllergies.some((term) => text.includes(term))
            || legacyKeywords.some((kw) => text.includes(kw.toLowerCase()));

        if (hasOverlap) {
            notes.push({
                text: 'Review the side effects before you choose. A few of them overlap with what you flagged as sensitivities.',
                cta: 'See side effects',
            });
        }
    }

    return notes;
}

/** True when the catalog item typically requires a clinician/Rx and is not itself a care-access product. */
export function isPrescriptionRestrictedProduct(p) {
    if (!p) return false;
    if (p.category === 'telehealth') return false;
    if (p.prescriptionPatientUrl || p.prescriptionSavingsUrl) return false;
    if (p.requiresPrescription === true) return true;
    const wtb = (p.whereToBuy || []).map((x) => String(x).toLowerCase());
    if (wtb.some((s) => s.includes('pharmacy with prescription'))) return true;
    return false;
}

/**
 * True for any prescription-only item, with no exceptions (unlike
 * isPrescriptionRestrictedProduct, which waives items that carry official
 * manufacturer access URLs). Ayna doesn't sell or dispense prescriptions
 * shopping/recommendation surfaces should never show these as buyable
 * products, even when a savings/patient link or telehealth care path exists
 * for them. Search for what they treat (e.g. "hormone replacement therapy")
 * should surface telehealth providers instead, see findTelehealthAccessForProduct.
 */
export { isRxOnlyProduct };

let _telehealthCatalog = null;
function getTelehealthCatalog() {
    if (!_telehealthCatalog) {
        _telehealthCatalog = ALL_PRODUCTS.filter((x) => x.category === 'telehealth');
    }
    return _telehealthCatalog;
}

/**
 * Best-effort telehealth/clinic product that could plausibly prescribe or coordinate access for this item.
 * Returns null when we should not imply a prescribing path exists.
 */
export function findTelehealthAccessForProduct(p) {
    if (!isPrescriptionRestrictedProduct(p)) return null;
    const tele = getTelehealthCatalog();
    const pTags = new Set(p.tags || []);
    const pFuncs = new Set(p.healthFunctions || []);
    const textBlob = `${p.name || ''} ${p.summary || ''}`.toLowerCase();
    let best = null;
    let bestScore = 0;
    tele.forEach((t) => {
        let s = 0;
        (t.tags || []).forEach((tt) => {
            if (pTags.has(tt)) s += 4;
        });
        (t.healthFunctions || []).forEach((h) => {
            if (pFuncs.has(h)) s += 2;
        });
        if (s > bestScore) {
            bestScore = s;
            best = t;
        }
    });
    if (bestScore >= 4 && best) return best;

    if (/uti|cystitis|bladder/i.test(textBlob)) {
        const hit = tele.find(
            (t) => /uti|planned parenthood|pp direct|wisp|lemonaid|stix/i.test(`${t.name} ${t.summary || ''}`)
        );
        if (hit) return hit;
    }
    if ((p.healthFunctions || []).includes('contraception') || /contraceptive|birth control|pill|ring|iud/i.test(textBlob)) {
        const hit = tele.find((t) => /nurx|wisp|planned parenthood|birth control|contraception/i.test(`${t.name} ${t.summary || ''}`));
        if (hit) return hit;
    }
    if (p.category === 'menopause' || (p.tags || []).includes('menopause')) {
        const hit = tele.find((t) => /evernow|midi|menopause|gennev|alloy/i.test(`${t.name} ${t.summary || ''}`));
        if (hit) return hit;
    }
    if ((p.tags || []).includes('endometriosis') || (p.tags || []).includes('heavy-flow')) {
        const hit = tele.find((t) => /visana|virtual|clinic/i.test(`${t.name} ${t.summary || ''}`));
        if (hit) return hit;
    }

    return bestScore >= 2 ? best : null;
}

function shouldExcludePrescriptionWithoutCarePath(p) {
    return isRxOnlyProduct(p);
}

export function filterPrescriptionCareGate(products) {
    return (products || []).filter((p) => !shouldExcludePrescriptionWithoutCarePath(p));
}

/**
 * When opening a prescription-type product: manufacturer / savings URLs and/or telehealth that could support access.
 */
export function getPrescriptionAccessGuidance(product) {
    if (!product || product.category === 'telehealth') return null;
    const patientUrl = product.prescriptionPatientUrl || null;
    const savingsUrl = product.prescriptionSavingsUrl || null;
    if (patientUrl || savingsUrl) {
        return { patientUrl, savingsUrl, telehealthProduct: null };
    }
    if (!isPrescriptionRestrictedProduct(product)) return null;
    const tele = findTelehealthAccessForProduct(product);
    if (!tele) return null;
    return { patientUrl: null, savingsUrl: null, telehealthProduct: tele };
}

// ─── MATCHING: the ayna matching engine (src/matching) ──────────────────────
//
// Every match, ranking and ecosystem helper below is a thin adapter over the
// engine (src/matching, documented in its ENGINE notes). Exported names,
// argument shapes (legacy quizAnswers with fullHealthIntake, healthProfile)
// and return shapes are kept so the app and the website keep working.
//
//   percent shown in UI   = the product's BEST per-need score among her
//                           selected needs (getNeedMatchesForProduct has
//                           every need's score)
//   labels / reasons      = the engine's plain-language explanations
//   recommendations       = eligible, not suppressed, best need >= 50
//                           (exploratory tier); fewer rather than weaker
//   hard exclusions       = safety, avoid list, reactions, clinician-stopped,
//                           "Not for me", recalled/removed: percent 0 + a reason
//   restricted            = a safety answer the product needs is missing
//                           (e.g. medicines for an interacting supplement):
//                           the percent stays, eligibility is 'restricted',
//                           it is held out of recommendations, never shown low
//   confidence            = separate (confidence / confidenceLevel); never
//                           part of the percent. Profile completeness never is.
//
// Optional behavior signals (last argument { behavior }):
//   saved -> small positive, omitted ("Not for me") -> hard suppress,
//   in-ecosystem / tracked -> owned (counts as purchased), purchased, reordered, viewed.

const MIN_RECOMMEND_SCORE = TIERS.find((t) => t.id === 'exploratory').min;

/**
 * Shop listing flag from the product passport:
 * { state, offShelf, label, notice }. offShelf (recalled, discontinued,
 * unavailable) products are never recommended or put on shelves; Shop can
 * still list them with `notice`.
 */
export function getListingStatus(product) {
    if (!product || typeof product !== 'object') return { state: null, offShelf: false, label: null, notice: null };
    try {
        return passportListingStatus(product);
    } catch {
        return { state: null, offShelf: false, label: null, notice: null };
    }
}
export function isOffShelfProduct(product) {
    return getListingStatus(product).offShelf;
}

/** Accepts id arrays, Sets, product arrays, or { id: truthy } maps. */
function asIdList(value) {
    if (!value) return [];
    if (value instanceof Set) return [...value].map(String);
    if (Array.isArray(value)) return value.map((v) => (v && typeof v === 'object' ? v.id : v)).filter(Boolean).map(String);
    if (typeof value === 'object') return Object.keys(value).filter((k) => value[k]);
    return [String(value)];
}

/**
 * Map caller behavior signals to the engine's behavior layer.
 * @param {{ saved?, omitted?, hidden?, notForMe?, inEcosystem?, tracked?, owned?, purchased?, reordered?, viewed?, purchasedPrices?, dismissed?, notRelevant?, routine?, inRoutine? }} [behavior]
 *   dismissed / notRelevant: "Not relevant" (ids, { id: needId | true }, or [{ id, needId }]);
 *   kept out of her recommendations (that need, or all), still in Shop with its match.
 *   routine / inRoutine: in her routine (treated like owned: not recommended as new).
 */
export function normalizeBehaviorSignals(behavior) {
    if (!behavior || typeof behavior !== 'object') return null;
    const owned = [...asIdList(behavior.inEcosystem), ...asIdList(behavior.tracked), ...asIdList(behavior.owned)];
    return {
        saved: [...asIdList(behavior.saved), ...asIdList(behavior.savedProductIds)],
        hidden: [...asIdList(behavior.omitted), ...asIdList(behavior.hidden), ...asIdList(behavior.notForMe), ...asIdList(behavior.omittedProductIds)],
        purchased: [...asIdList(behavior.purchased), ...owned],
        reordered: asIdList(behavior.reordered),
        viewed: behavior.viewed && typeof behavior.viewed === 'object' && !Array.isArray(behavior.viewed) ? behavior.viewed : {},
        purchasedPrices: Array.isArray(behavior.purchasedPrices) ? behavior.purchasedPrices : [],
        owned,
        dismissed: mergeDismissed(behavior.dismissed, behavior.notRelevant),
        routine: [...asIdList(behavior.routine), ...asIdList(behavior.inRoutine)],
    };
}
// "Not relevant" keeps its per-need shape (userProfile.js dismissedMap reads it).
function mergeDismissed(a, b) {
    const list = [];
    for (const v of [a, b]) {
        if (!v) continue;
        if (v instanceof Set) v.forEach((id) => list.push(String(id)));
        else if (Array.isArray(v)) list.push(...v);
        else if (typeof v === 'object') for (const [id, val] of Object.entries(v)) {
            if (!val) continue;
            if (Array.isArray(val)) { if (val.length) val.forEach((needId) => list.push({ id, needId })); else list.push(id); }
            else if (typeof val === 'string') list.push({ id, needId: val });
            else if (typeof val === 'object' && val.needId) list.push({ id, needId: val.needId });
            else list.push(id);
        }
    }
    return list;
}

// Imported health data (healthProfile) joins the intake as conditions,
// medicines and allergies. Conditions add context only; they never create a need.
function engineIntake(quizAnswers, healthProfile) {
    const base = quizAnswers && typeof quizAnswers === 'object' ? quizAnswers : {};
    if (!healthProfile || typeof healthProfile !== 'object') return base;
    const intake = base.fullHealthIntake && typeof base.fullHealthIntake === 'object'
        ? { ...base, ...base.fullHealthIntake, fullHealthIntake: undefined }
        : { ...base };
    const conditions = [...asStringArray(healthProfile.conditions), ...asStringArray(healthProfile.fhirSummary?.conditions)];
    const meds = [...asStringArray(healthProfile.medications), ...asStringArray(healthProfile.fhirSummary?.medications)];
    const allergies = asStringArray(healthProfile.allergies);
    // Health profile "Menstrual cycle" answer (e.g. "No (Menopause)"): tells the
    // engine whether she menstruates when the quiz did not say.
    if (healthProfile.menstrualCycle && !intake.menstrualCycle) intake.menstrualCycle = healthProfile.menstrualCycle;
    if (conditions.length) intake.conditionOtherText = [String(intake.conditionOtherText || ''), ...conditions].filter((s) => s.trim()).join('; ');
    if (meds.length && intake.takesCurrent !== 'No') {
        intake.currentMedicationItems = [...new Set([...asStringArray(intake.currentMedicationItems), ...meds])];
        intake.takesCurrent = 'Yes';
    }
    if (allergies.length && intake.allergyStatus !== 'No') {
        intake.allergyItems = [...new Set([...asStringArray(intake.allergyItems), ...allergies])];
        intake.allergyStatus = 'Yes';
    }
    return intake;
}

// Apple Health Records she reviewed and saved on her phone (src/health/records.js).
// They join the intake the same way imported records do: allergies and medicines
// for safety, conditions as context that never creates a need.
function withHealthRecords(healthProfile, records) {
    if (!records || typeof records !== 'object') return healthProfile;
    const base = healthProfile && typeof healthProfile === 'object' ? healthProfile : {};
    const merge = (a, b) => [...new Set([...asStringArray(a), ...asStringArray(b)])];
    return {
        ...base,
        conditions: merge(base.conditions, records.conditions),
        medications: merge(base.medications, records.medications),
        allergies: merge(base.allergies, records.allergies),
    };
}

const EMPTY_INTAKE = {};
const USER_PROFILE_CACHE = new WeakMap();
function userProfileFor(quizAnswers, healthProfile = null, opts = {}) {
    const key = quizAnswers && typeof quizAnswers === 'object' ? quizAnswers : EMPTY_INTAKE;
    const behaviorRaw = opts?.behavior || null;
    // Connected health data (src/health/matchContext.js). Personal matching only:
    // Browse ranking and partner placement never pass it.
    const healthContext = opts?.healthContext || null;
    const healthRecords = opts?.healthRecords || null;
    // Her recorded outcomes (src/health/outcomes.js outcomesToProductHistory):
    // join intake.productHistory, so "Worse" or "Side effect" moves that product
    // down the same way an intake answer would.
    const outcomeHistory = Array.isArray(opts?.outcomeHistory) && opts.outcomeHistory.length ? opts.outcomeHistory : null;
    let entries = USER_PROFILE_CACHE.get(key);
    if (!entries) { entries = []; USER_PROFILE_CACHE.set(key, entries); }
    const hit = entries.find((e) => e.healthProfile === healthProfile && e.behaviorRaw === behaviorRaw && e.healthContext === healthContext && e.healthRecords === healthRecords && e.outcomeHistory === outcomeHistory);
    if (hit) return hit.up;
    const intake = engineIntake(key, withHealthRecords(healthProfile, healthRecords));
    const up = buildUserProfile(outcomeHistory ? withOutcomeHistory(intake.fullHealthIntake && typeof intake.fullHealthIntake === 'object' ? { ...intake, ...intake.fullHealthIntake, fullHealthIntake: undefined } : intake, outcomeHistory) : intake, {
        catalog: ALL_PRODUCTS,
        behavior: normalizeBehaviorSignals(behaviorRaw) || undefined,
        healthContext: healthContext || undefined,
    });
    entries.push({ healthProfile, behaviorRaw, healthContext, healthRecords, outcomeHistory, up });
    if (entries.length > 6) entries.shift();
    return up;
}

// The one engine call behind every match percent (card badge, product page,
// Why this matches, Compare, Swipe, Browse, community, Best match sort).
// v2 (src/matching/v2.js scoreProductV2) everywhere since Oct 24; opts.engine
// or ?match=v1 picks v1 for comparison. The ecosystem shelves use the same
// v2 per-need numbers (buildEcosystemV2 -> withV2Score).
function engineFor(opts) {
    return (opts && opts.engine) || matchEngine();
}
const SCORE_CACHE = new WeakMap();
function engineResultFor(product, up, engine = matchEngine()) {
    let byProduct = SCORE_CACHE.get(up);
    if (!byProduct) { byProduct = new Map(); SCORE_CACHE.set(up, byProduct); }
    const key = product?.id ? `${engine}|${product.id}|${product.name || ''}` : null;
    if (key && byProduct.has(key)) return byProduct.get(key);
    const pp = buildProductProfile(product);
    const result = engine === 'v1' ? engineScoreProduct(pp, up) : scoreProductV2(pp, up);
    const entry = { pp, result, details: null };
    if (key) byProduct.set(key, entry);
    return entry;
}

function hasProfileSignals(up) {
    const s = up.shopping;
    return Boolean(
        up.healthIntent.needs.length || up.healthIntent.nothingRightNow || up.safety.conditions.length
        || up.physiology.lifeStages.length || up.physiology.age != null || up.physiology.flow
        || up.physiology.painIntensity != null || up.physiology.utiFrequency
        || up.safety.allergies.length || up.safety.avoid.length || up.safety.medications.length
        || up.experience.history.length || s.formats.preferred.length || s.budget || s.priceNotImportant
        || s.leaveOut.length || s.shouldBe.length || s.trustedBrands.length || s.fsaHsa || up.safety.urgent
    );
}

function needLabel(need) {
    return need?.label || NEED_BY_ID[need?.id]?.option || needPhrase(need?.id);
}

// Map an engine explanation to the component names the UI already groups by
// ("Your needs" / "Your profile" / "Your preferences").
function componentForExplanation(text) {
    if (/^(Matches|A secondary option|Loosely related|High capacity|Sized for)/.test(text)) return 'primaryGoal';
    if (/^You said this|helped you|brand you said you like/.test(text)) return 'triedBefore';
    if (/format you prefer/.test(text)) return 'format';
    if (/budget|over time/i.test(text)) return 'price';
    if (/brand you trust/.test(text)) return 'trustedBrands';
    if (/ranked first/.test(text)) return 'trustRanking';
    if (/which you asked for|which matters with your|matches your sensitivities/.test(text)) return 'attributes';
    if (/^Also a match for/.test(text)) return 'otherNeeds';
    return 'otherNeeds';
}
const COMPONENT_WEIGHT = { primaryGoal: 40, diagnoses: 10, lifeStage: 10, triedBefore: 10, format: 8, price: 5, trustedBrands: 8, trustRanking: 7, attributes: 8, otherNeeds: 15 };

const NOT_A_SUBSTITUTE = 'Not a substitute for getting checked';

// Confidence penalties that are not already shown as a caution, as plain "could not confirm" notes.
const UNKNOWN_TEXT = {
    medication_unknown: () => 'Medication compatibility was not fully assessed for this product.',
    leave_out_unknown: (p) => `${p.text}.`,
    ttc_pregnancy_unknown: () => 'Pregnancy safety is not confirmed, which matters while trying to conceive.',
    breastfeeding_unknown: () => 'Breastfeeding safety is not confirmed for this product.',
    low_metadata: () => 'We have limited product data for this one, so the score is held lower.',
    unusual_combination: () => 'Your age and life stage are an unusual combination, so we are less certain.',
    stage_needs_clarification: () => 'Some life stages you chose need clarifying, so life-stage fit is not used yet.',
    allergy_status_unsure: () => 'You were not sure about allergies. Check the label.',
    urgent_not_sure_high_risk: () => 'You were not sure if something is urgent. Check with a clinician before starting this.',
    pain_varies: () => 'Your period pain varies, so the cramp fit is less certain.',
    flow_contradiction: () => 'You chose period support but said you do not get periods now.',
    medications_not_shared: () => 'You did not share medicines, so we could not check this against them.',
    pregnancy_status_unknown: () => 'Your life stage is not on file, so pregnancy fit is not checked.',
    pregnancy_reported: () => 'You mentioned pregnancy outside the life-stage question. Add it there so we can check products for you.',
    stale_answers: () => 'Some of your answers are from a while ago. Update your profile to keep picks current.',
    stale_pregnancy: () => 'Your pregnancy answer is from a while ago. Update your life stage.',
    stale_medications: () => 'Your medicine list is from a while ago. Update it to keep checks current.',
};
const PROFILE_HINT = 'Add more to your health profile for more personal picks';

// What a match was based on: her actual inputs, never generic reasoning.
const BUDGET_LABEL = (b) => (b.max === Infinity ? `$${b.min}+` : b.min ? `$${b.min} to $${b.max}` : `under $${b.max}`);
function inputsFor(best, up) {
    if (!best) return [];
    const need = up.healthIntent.needs.find((n) => n.id === best.needId);
    const out = [];
    const verb = need?.source === 'free_text' ? 'you mentioned' : need?.source === 'custom' ? 'you added' : 'you selected';
    out.push({ kind: 'need', text: `${needLabel(need || { id: best.needId })} (${verb})` });
    const ctx = best.contextUsed;
    if (ctx) {
        const label = ctx.type === 'life_stage' ? `${LIFE_STAGE_BY_ID[ctx.id]?.option ? cap(LIFE_STAGE_BY_ID[ctx.id].phrase) : cap(ctx.phrase)} (you shared)`
            : ctx.type === 'condition' ? `${ctx.phrase} diagnosis (you shared)` : ctx.type === 'free_text' ? `${cap(ctx.phrase)} (you mentioned)` : `${cap(ctx.phrase)} (you shared)`;
        out.push({ kind: ctx.type === 'condition' ? 'diagnosis' : 'context', text: label });
    }
    const known = new Set(best.dimensions?.known || []);
    const sh = up.shopping;
    if (known.has('format') && sh.formats.preferred.length) out.push({ kind: 'format', text: `Preferred formats: ${sh.formats.preferred.map((f) => FORMAT_BY_ID[f]?.phrase || f).join(', ')}` });
    if (known.has('price') && sh.budget) out.push({ kind: 'price', text: `Budget per item: ${BUDGET_LABEL(sh.budget)}` });
    if (known.has('values')) {
        const vals = [...sh.shouldBe.map((v) => VALUE_BY_ID[v.id]?.phrase || v.id), ...sh.leaveOut.map((l) => `no ${ATTRIBUTE_PHRASE[l.attr] || l.attr}`)];
        if (vals.length) out.push({ kind: 'values', text: `What you asked for: ${vals.slice(0, 4).join(', ')}` });
    }
    if (known.has('brand') && sh.trustedBrands.length) out.push({ kind: 'brand', text: `Brands you trust: ${sh.trustedBrands.map((t) => t.raw).slice(0, 3).join(', ')}` });
    if (known.has('evidence') && up.trust.ranking[0]) out.push({ kind: 'trust', text: `What matters most to you: ${{ clinical: 'clinical evidence', community: 'other women\u2019s reviews', expert: 'expert and brand reputation' }[up.trust.ranking[0]]}` });
    if (known.has('context') && !ctx && up.physiology.lifeStages.length) out.push({ kind: 'context', text: `Life stage: ${up.physiology.lifeStages.map((st) => LIFE_STAGE_BY_ID[st]?.phrase || st).join(', ')}` });
    if ((best.points?.experience ?? 0) !== 0) out.push({ kind: 'history', text: 'Your product history' });
    return out;
}
function cap(t) { const s2 = String(t || ''); return s2 ? s2[0].toUpperCase() + s2.slice(1) : s2; }

function confidenceLabel(c) {
    if (c >= 0.85) return 'high';
    if (c >= 0.6) return 'medium';
    return 'limited';
}

function toNeedMatch(r, up) {
    const need = up.healthIntent.needs.find((n) => n.id === r.needId);
    return {
        needId: r.needId,
        label: needLabel(need || { id: r.needId }),
        phrase: needPhrase(r.needId),
        score: r.score,
        tier: r.tier,
        relevant: r.relevance > 0,
        relevance: r.relevance,
        relationship: r.relationship,
        explanations: r.explanations,
        safety: r.safety,
        confidence: r.confidence,
        confidenceReasons: r.confidenceReasons,
        careFirst: r.careFirst,
        careProminent: r.careProminent,
        filtered: r.filtered,
        components: r.components,
        source: need?.source || null,
        // Set only when connected health data supports a need she chose (src/health/matchContext.js).
        healthData: need?.healthData || null,
        eligibility: r.eligibility,
        restricted: r.restricted,
        confidenceLevel: r.confidenceLevel,
        contextual: r.contextual,
        contextUsed: r.contextUsed,
        explainable: r.explainable,
        outputs: r.outputs,
        v2: r.v2 || null,
        v1Score: r.v1Score ?? r.score,
    };
}

function excludedDetails(product, reasons, base) {
    return {
        ...base,
        percent: 0,
        matchStatus: 'excluded',
        score: 0,
        goalMatch: 0,
        profileFit: 0,
        healthMatch: 0,
        preferenceMatch: null,
        confidence: 'limited',
        confidenceCoverage: 0,
        labels: [],
        reasons: [],
        reasonDetails: [],
        considerations: reasons.map((text) => ({ text: /[.!?]$/.test(text) ? text : `${text}.`, cta: null })),
        unknowns: [],
        unmetNeeds: [],
        excludedBecause: reasons,
        eligible: false,
        eligibility: 'excluded',
        tier: 'browse',
        basedOn: [],
        profileHint: null,
    };
}

// ayna is 18+. Products made for teens are never matched to anyone.
const TEEN_RE = /\b(teen|teens|tween|tweens|kids|girls'|junior)\b/i;
export function isTeenProduct(p) {
    return Boolean(p) && (TEEN_RE.test(String(p.name || '')) || (Array.isArray(p.tags) && p.tags.some((t) => /^(teen|tween)s?$/i.test(String(t)))));
}
const TEEN_EXCLUDED = {
    matchKind: 'ayna_match', matchMeaning: 'fit_to_what_she_told_ayna_not_a_probability_it_works',
    percent: 0, eligible: false, matchStatus: 'excluded', reasonDetails: [], needMatches: [], unknowns: [], unmetNeeds: [], labels: [], reasons: [],
    excludedBecause: ['it is made for teens, and ayna is for adults 18 and over'],
    considerations: [{ text: 'Made for teens. ayna is for adults 18 and over, so we don’t match it to anyone.' }],
    exclusionReasons: ['Made for teens. ayna is for adults 18 and over, so we don’t match it to anyone.'],
};

// Which setup question resolves a missing safety answer (the intake step id).
const SAFETY_FIELD_STEP = { medications: 'medications', pregnancy_status: 'lifeStage', breastfeeding_status: 'lifeStage', life_stage: 'lifeStage', confirm_life_stage: 'lifeStage', pregnancy_current: 'lifeStage', medications_current: 'medications', confirm_answers: 'allergies' };
const SAFETY_FIELD_QUESTION = { medications: 'Taking any medicines or supplements?', pregnancy_status: 'Your life stage (pregnancy)', breastfeeding_status: 'Your life stage (breastfeeding)', life_stage: 'Your life stage' };

/**
 * A safety hold, said plainly: why the match is unavailable and what would
 * resolve it. `fix.step` opens that setup question; product-side gaps have
 * no step (ayna has to find the label facts first).
 */
export function safetyHoldFor(safety) {
    const state = holdStateFor(safety);
    const fields = (safety?.missingFields || []).filter((f) => REQUIRED_FIELD_TEXT[f]);
    const info = (safety?.missingProductInfo || []).filter((f) => PRODUCT_INFO_TEXT[f]);
    if (state === 'needs_answer' || state === 'confirm') {
        const ask = fields.filter((f) => (state === 'confirm') === CONFIRM_FIELDS.has(f));
        const f = ask[0] || fields[0];
        return {
            kind: 'profile',
            state,
            reason: state === 'confirm'
                ? `Please confirm ${REQUIRED_FIELD_TEXT[f]}. It decides whether this product is safe for you.`
                : `We don’t know ${ask.map((x) => REQUIRED_FIELD_TEXT[x]).join(' or ')} yet, and that decides whether this product is safe for you.`,
            fix: { label: state === 'confirm' ? 'Confirm my answers' : `Answer: ${SAFETY_FIELD_QUESTION[f] || 'one safety question'}`, step: SAFETY_FIELD_STEP[f] || null },
        };
    }
    if ((safety?.missingProductInfo || []).includes('product_facts')) {
        return { kind: 'product', state: 'researching', reason: 'You added this yourself. We’ll show your match once we’ve checked its label and safety facts.', fix: { label: 'Nothing for you to do.', step: null } };
    }
    if (state === 'in_review') {
        return { kind: 'product', state, reason: 'A clinician is reviewing this product. We’ll show your match when that’s done.', fix: { label: 'Nothing for you to do.', step: null } };
    }
    if (state === 'verified_unknown') {
        const gone = (safety?.undisclosedInfo || []).map((x) => PRODUCT_INFO_TEXT[x]).filter(Boolean);
        return { kind: 'product', state, reason: `The brand doesn’t share ${gone.join(' or ') || 'this safety fact'}, and your answers make it matter.`, fix: { label: 'Ask a pharmacist or your clinician before using it.', step: null } };
    }
    return {
        kind: 'product',
        state: 'researching',
        reason: `We don’t have ${info.map((x) => PRODUCT_INFO_TEXT[x]).join(' or ') || 'all the safety facts for this product'} yet, and your answers make that matter.`,
        fix: { label: 'ayna is checking the label. Nothing for you to do.', step: null },
    };
}

const BLEEDING_EVALUATION_TEXT = 'Bleeding or spotting 12 months or more after your last period should be checked promptly by an ob-gyn or your clinician. ayna does not suggest products for it.';

function buildMatchDetails(savedProduct, quizAnswers, healthProfile, opts) {
    if (isTeenProduct(savedProduct)) return { ...TEEN_EXCLUDED };
    const product = hydrateCatalogProduct(savedProduct);
    const up = userProfileFor(quizAnswers, healthProfile, opts);
    const engine = engineFor(opts);
    const entry = engineResultFor(product, up, engine);
    if (entry.details && !opts?.needId) return entry.details;
    const { pp, result } = entry;
    const safety = result.safety;
    const needMatches = result.needs.map((r) => toNeedMatch(r, up));
    // opts.needId: show this need's score (e.g. on that need's shelf) when the
    // product is relevant to it, so a badge never names a different need than
    // the shelf it sits on.
    const focusId = opts?.needId ? canonicalNeedId(opts.needId) : null;
    const focus = focusId ? result.needs.find((r) => r.needId === focusId && r.relevance > 0) : null;
    const best = focus || result.best;
    const hidden = Boolean(pp.product_id && up.behavior.hidden.has(pp.product_id));
    const owned = Boolean(pp.product_id && up.behavior.purchased.has(pp.product_id));
    const signals = hasProfileSignals(up);
    const careFlags = careFlagsFor(up);

    const base = {
        needId: best?.needId || null,
        needLabel: best ? needLabel(up.healthIntent.needs.find((n) => n.id === best.needId)) : null,
        healthData: best ? (up.healthIntent.needs.find((n) => n.id === best.needId)?.healthData || null) : null,
        needMatches,
        access: result.access,
        blockedClaims: safety.blockedClaims,
        careFirst: careFlags.careFirst,
        careProminent: careFlags.careProminent || Boolean(best?.careProminent),
        careFlags,
        evidenceQuality: best ? Math.round(best.components.evidence * 100) : null,
        components: { goal: {}, profile: {}, preference: {}, engine: best?.components || null, weightedPoints: best?.weightedPoints || null },
        filtered: best?.filtered || null,
        owned,
        excludedBecause: [],
        // ASK2 separate outputs. eligibility: eligible | restricted | excluded.
        eligibility: best?.eligibility || (safety.eligible ? (safety.restricted ? 'restricted' : 'eligible') : 'excluded'),
        restricted: Boolean(best?.restricted ?? safety.restricted),
        missingSafetyFields: safety.missingFields,
        missingSafetyText: safety.missingFields.map((f) => REQUIRED_FIELD_TEXT[f]).filter(Boolean),
        // Product-side safety facts the passport does not have yet (restricts, never lowers the percent).
        missingProductInfo: safety.missingProductInfo || [],
        missingProductInfoText: (safety.missingProductInfo || []).map((f) => PRODUCT_INFO_TEXT[f]).filter(Boolean),
        listingStatus: getListingStatus(product),
        safetyStatus: safety.status,
        outputs: best?.outputs || null,
        evidence: best?.evidence || null,
        contextUsed: best?.contextUsed || null,
        explainable: best ? best.explainable : null,
        profileCompleteness: up.completeness,
        contradictions: up.contradictions.map((c) => c.text),
        focusNeedId: focus ? focus.needId : null,
        // Catalog eligibility (src/matching/eligibility.js): false for an
        // accessory or a listing that failed validation. Its match still shows
        // here; it is just never put forward as a recommendation.
        recommendable: recommendationEligibility(product, pp).eligible,
        notRecommendedBecause: recommendationEligibility(product, pp).reason,
        // What she already did with it (src/matching/forYou.js historyState).
        history: pp.product_id ? historyState(up, pp.product_id, best?.needId) : null,
        // How strongly she told ayna about the need this match is for.
        needSignal: best ? (needSignals(up).get(best.needId)?.tier || null) : null,
        // Which engine produced the percent, v2's numbers for the best need
        // (health fit, evidence grade, band) and the v1 percent for comparison.
        engine: result.engine || 'v1',
        // What the percent is: an ayna match, how well the product fits what
        // she told ayna (needs, life stage, safety, history). It is NOT a
        // probability that the product will work for her.
        matchKind: 'ayna_match',
        matchMeaning: 'fit_to_what_she_told_ayna_not_a_probability_it_works',
        v2: best?.v2 || null,
        v1Percent: best ? (best.v1Score ?? best.score) : null,
        // What the engine did, step by step (src/matching/trace.js). Every
        // reason and "Checked for you" line on screen comes from here.
        trace: decisionTrace({ safety, pp, best, up }),
    };

    let details;
    if (!safety.eligible || hidden) {
        const reasons = [...safety.reasons.map((r) => r.text), ...(hidden ? ['You marked this Not for me'] : [])];
        details = excludedDetails(product, [...new Set(reasons)], base);
    } else if (!signals) {
        details = {
            ...base, percent: null, matchStatus: 'no-profile', score: 0, goalMatch: null, profileFit: null, healthMatch: null,
            preferenceMatch: null, confidence: 'limited', confidenceCoverage: 0, labels: [], reasons: [], reasonDetails: [],
            considerations: [], unknowns: [], unmetNeeds: [], eligible: true, tier: 'browse', basedOn: [], profileHint: PROFILE_HINT,
        };
    } else {
        const cautionTexts = new Set(safety.cautions.map((c) => c.text.replace(/\.$/, '')));
        const considerations = safety.cautions.map((c) => ({ text: c.text, cta: null }));
        const positive = [];
        for (const text of best ? best.explanations : []) {
            if (cautionTexts.has(text)) continue;
            if (text === NOT_A_SUBSTITUTE) {
                considerations.unshift({ text: 'Not a substitute for getting checked. With symptoms right now, get tested or see a clinician first.', cta: null });
                continue;
            }
            positive.push(text);
        }
        // Nov 16 (founder): say it when one product helps more than one of the needs she picked.
        const alsoFor = best ? needMatches.filter((other) => other.needId !== best.needId && other.relevant && other.score >= MIN_RECOMMEND_SCORE) : [];
        const helpsCount = alsoFor.length + 1;
        const countWord = ({ 2: 'two', 3: 'three', 4: 'four' })[helpsCount] || String(helpsCount);
        for (const other of alsoFor) positive.push(`Also matches the ${other.phrase} you selected, so it helps ${countWord} of your needs`);
        const reasonDetails = positive.map((text) => {
            const component = componentForExplanation(text);
            return { component, weight: COMPONENT_WEIGHT[component] || 5, score: 1, text };
        });
        considerations.push(...buildWorthNotingNotes(product, quizAnswers, null));
        if (best?.confidenceReasons?.some((c) => c.code === 'similar_reaction_caution')) {
            considerations.push({ text: 'Similar to a product that gave you a mild reaction.', cta: null });
        }
        const unknowns = [];
        for (const p of best?.confidenceReasons || safety.penalties || []) {
            const fn = UNKNOWN_TEXT[p.code];
            if (fn) unknowns.push(fn(p));
        }
        if (safety.restricted) {
            const fields = safety.missingFields.map((f) => REQUIRED_FIELD_TEXT[f]).filter(Boolean);
            const info = (safety.missingProductInfo || []).map((f) => PRODUCT_INFO_TEXT[f]).filter(Boolean);
            const notes = [];
            if (fields.length) notes.push({ text: `Safety not checked yet: add ${fields.join(' and ')} to your health profile before we recommend this.`, cta: null });
            if (info.length) notes.push({ text: `Safety not checked yet: we do not have ${info.join(' or ')} yet, so we hold it back from your picks.`, cta: null });
            // Care-first notes ("Not a substitute for getting checked") stay on top.
            const at = considerations.findIndex((c) => !/^Not a substitute for getting checked/.test(c.text));
            considerations.splice(at < 0 ? considerations.length : at, 0, ...notes);
        }
        if (product.evidenceStrength === 'limited') {
            unknowns.push('Evidence for this product’s health benefit is limited, so the match is held lower until stronger product-specific evidence is available.');
        }
        const unresolved = up.healthIntent.unresolvedNeeds.map((c) => c.raw_user_text).filter(Boolean);
        if (unresolved.length) unknowns.push(`We could not match some of what you typed yet: ${unresolved.slice(0, 3).join(', ')}.`);
        const unmetNeeds = up.healthIntent.needs
            .filter((n) => !needMatches.find((m) => m.needId === n.id)?.relevant)
            .map((n) => n.raw || needLabel(n));
        const confidence = best ? best.confidence : safety.confidence;
        const confidenceLevel = best ? best.confidenceLevel : confidenceLabel(confidence);
        details = {
            ...base,
            percent: best ? best.score : 0,
            matchStatus: best ? 'scored' : 'no-relevance',
            score: best ? best.score : 0,
            goalMatch: best ? Math.round((best.v2 ? best.v2.health : best.components.health) * 100) : 0,
            // null = not known for her (never a 0 that reads as a bad fit).
            profileFit: best && best.components.context != null ? Math.round(best.components.context * 100) : null,
            healthMatch: best ? Math.round((best.v2 ? best.v2.health : best.components.health) * 100) : 0,
            preferenceMatch: best && best.components.preference != null ? Math.round(best.components.preference * 100) : null,
            confidence: confidenceLevel,
            confidenceScore: confidence,
            confidenceCoverage: Math.round(confidence * 100),
            labels: positive.slice(0, 4),
            reasons: positive.slice(0, 4),
            reasonDetails: reasonDetails.slice(0, 4),
            considerations: Array.from(new Map(considerations.map((c) => [c.text, c])).values()),
            unknowns: [...new Set(unknowns)],
            unmetNeeds: [...new Set(unmetNeeds)],
            eligible: true,
            tier: best ? best.tier : 'browse',
            // The why view: the inputs this match used, and a soft prompt when we know little.
            basedOn: inputsFor(best, up),
            profileHint: confidenceLevel === 'high' ? null : PROFILE_HINT,
        };
        // Held back for safety (founder, Oct 24): no percent anywhere, ever.
        // The card, product page, Compare, Rundown, Ask and Why show the hold,
        // its exact reason and what resolves it. 0 is only for sorting.
        if (details.eligibility === 'restricted' && details.matchStatus === 'scored') {
            details = { ...details, percent: null, score: 0, sortScore: 0, matchStatus: 'safety-hold', tier: 'browse', goalMatch: null, healthMatch: null, needMatches: details.needMatches.map((m) => ({ ...m, score: null, held: true })), safetyHold: { ...safetyHoldFor(safety), productId: pp.product_id || null } };
        }
        // Bleeding after menopause (founder, Oct 24): a period or bleeding
        // product gets no match for it, only the prompt-evaluation message
        // (the same one Home shows; ontology.js bleedingAfterMenopause).
        if (!best && needMatches.some((m) => m.filtered === 'postmenopausal_bleeding')) {
            const note = up.contradictions.find((c) => c.code === 'period_need_vs_stage');
            details = { ...details, percent: null, score: 0, sortScore: 0, matchStatus: 'bleeding-evaluation', tier: 'browse', bleedingEvaluation: { text: note?.text || BLEEDING_EVALUATION_TEXT, source: note?.source || null } };
        }
        // ACOG: bleeding in pregnancy needs an ob-gyn evaluation. A product
        // whose only stated use is the blocked bleeding/pelvic-pain need must
        // not regain a percent through browse-if-you-needed-it.
        if (!best && needMatches.some((m) => m.filtered === 'pregnancy_bleeding_care')) {
            const note = pregnancyBleedingCare(up);
            details = { ...details, percent: null, score: 0, sortScore: 0, matchStatus: 'bleeding-evaluation', tier: 'browse',
                bleedingEvaluation: { text: note?.text || 'Contact your ob-gyn about bleeding during pregnancy.', source: note ? { label: 'ACOG: Bleeding During Pregnancy', url: note.source } : null } };
        }
    }
    // Nov 4 (founder: "just because I didn't match the Saalt Cup doesn't mean I don't match with it
    // at all, if I'm browsing and curious"): a product that isn't for anything she picked still
    // gets a number, "how it would fit you if you wanted help with what it's for". It is scored
    // exactly as if she had picked that need (same engine, same safety rules, so a hold or an
    // exclusion still wins), and it never changes her matches: matchStatus stays 'no-relevance',
    // so lists, For you and the Rundown don't treat it as one of hers.
    if (details.matchStatus === 'no-relevance' && signals && !opts?._browse) {
        const browse = browseFitFor(savedProduct, quizAnswers, healthProfile, opts, pp, up);
        if (browse) details = { ...details, browseFit: browse };
    }
    if (!focusId) entry.details = details;
    return details;
}

const BROWSE_ANSWERS = new WeakMap();

/*
 * Browse fit, v2 (founder, Nov 4: "why at 22 would I get 92% for bladder leaks if I said I
 * didn't have any"). v1 scored the product as if she HAD the need, so it showed the fit-if-
 * needed, not the fit for her. The right number is an expected fit:
 *
 *     browse % = fit if she had the need (the same engine, same safety rules)
 *              x how likely the need is for her, from what she told us
 *
 * "How likely" is a small, stated table, not a guess about her body. Not picking something in
 * "What do you want help with?" is the strongest signal we have, so it counts for most:
 *   0.75  everyday for her life stage, even unpicked (period care if she has periods,
 *         pregnancy care if pregnant, postpartum care if postpartum, menopause care in the
 *         transition, fertility if trying to conceive)
 *   0.20  she didn't pick it, and nothing in her answers rules it out
 *   0.05  she said no in a related answer (no period pain, light flow, UTIs rarely)
 *   0     it doesn't apply to her life stage (menopause care at 22, pregnancy care when not
 *         pregnant, period care with no periods): no number, "Not for your life stage"
 * Base rates alone wouldn't do it: self-reported leaks are common even in young women who've
 * never been pregnant (33.5%, n=635, PMC12177332), but she told us she doesn't want help with it.
 * The number never changes her matches: matchStatus stays 'no-relevance'.
 */
const NEEDS_PERIODS = (id) => /^(period\.|cycle\.)/.test(id) || ['pain.menstrual_cramp', 'mood.pmdd', 'bloating.cycle_related', 'mood.cycle_related', 'pain.cycle_headache'].includes(id);
const TRANSITION_NEEDS = (id) => /^(vasomotor\.|menopause\.)/.test(id);
const TRANSITION_STAGES = ['perimenopause', 'menopause', 'postmenopause'];
export function browseLikelihood(needId, up) {
    const ph = up?.physiology || {};
    const stages = new Set(ph.lifeStages || []);
    const age = Number.isFinite(ph.age) ? ph.age : null;
    const hasPeriods = ph.menstruation == null ? !['menopause', 'postmenopause', 'pregnant', 'no_periods'].some((st) => stages.has(st)) : false;
    const inTransition = TRANSITION_STAGES.some((st) => stages.has(st));
    // Doesn't apply to her life stage.
    if (NEEDS_PERIODS(needId) && !hasPeriods) return { r: 0, kind: 'not_stage' };
    if (/^pregnancy\./.test(needId) && !stages.has('pregnant')) return { r: 0, kind: 'not_stage' };
    if (/^postpartum\./.test(needId) && !stages.has('postpartum')) return { r: 0, kind: 'not_stage' };
    if (needId === 'fertility.ttc' && !stages.has('ttc')) return { r: 0, kind: 'not_stage' };
    if (TRANSITION_NEEDS(needId) && !inTransition && (age == null || age < 40)) return { r: 0, kind: 'not_stage' };
    // Everyday for her stage, even if she didn't pick it.
    if (needId === 'period.product_support' && hasPeriods) return { r: 0.75, kind: 'stage' };
    if (/^pregnancy\./.test(needId) && stages.has('pregnant')) return { r: 0.75, kind: 'stage' };
    if (/^postpartum\./.test(needId) && stages.has('postpartum')) return { r: 0.75, kind: 'stage' };
    if (/^fertility\./.test(needId) && stages.has('ttc')) return { r: 0.75, kind: 'stage' };
    if (TRANSITION_NEEDS(needId) && inTransition) return { r: 0.75, kind: 'stage' };
    // She said no in a related answer.
    if (needId === 'pain.menstrual_cramp' && ph.painIntensity === 0) return { r: 0.05, kind: 'said_no' };
    if (needId === 'period.heavy' && ['light', 'very_light'].includes(ph.flow)) return { r: 0.05, kind: 'said_no' };
    if (/^urinary\.(recurrent_uti|burning)$/.test(needId) && ph.utiFrequency === 'rarely') return { r: 0.05, kind: 'said_no' };
    return { r: 0.2, kind: 'not_picked' };
}

function browseFitFor(savedProduct, quizAnswers, healthProfile, opts, pp, up) {
    if (!quizAnswers || typeof quizAnswers !== 'object') return null;
    // The product's two strongest needs; the one with the best expected fit for her is shown.
    const cands = Object.entries(pp?.health_need_relevance || {})
        .filter(([id, e]) => e.score > 0 && needOption(id))
        .sort((a, b) => b[1].score - a[1].score).slice(0, 2).map(([id]) => id);
    if (!cands.length) return null;
    let byNeed = BROWSE_ANSWERS.get(quizAnswers);
    if (!byNeed) { byNeed = new Map(); BROWSE_ANSWERS.set(quizAnswers, byNeed); }
    let best = null; let notStage = null; let hold = null;
    for (const needId of cands) {
        const like = browseLikelihood(needId, up);
        if (like.r === 0) { notStage = notStage || { notForStage: true, needId, phrase: NEEDS_BY_ID[needId]?.phrase || '' }; continue; }
        if (!byNeed.has(needId)) byNeed.set(needId, addNeedToAnswers(quizAnswers, needId));
        const answers = byNeed.get(needId);
        if (!answers || answers === quizAnswers) continue;
        const d = buildMatchDetails(savedProduct, answers, healthProfile, { ...(opts || {}), _browse: true });
        // A product still under safety review keeps its hold here too (never a number).
        if (d.matchStatus === 'safety-hold') { hold = hold || { hold: true, safetyHold: d.safetyHold || null, needId }; continue; }
        if (d.matchStatus !== 'scored' || !Number.isFinite(d.percent) || d.percent <= 0) continue;
        const phrase = (d.needMatches || []).find((m) => m.needId === d.needId)?.phrase || NEEDS_BY_ID[needId]?.phrase || '';
        const percent = Math.round(d.percent * like.r);
        if (!best || percent > best.percent) best = { percent, fitIfPicked: d.percent, likelihood: like.r, kind: like.kind, needId, phrase };
    }
    return best || hold || notStage;
}

/**
 * Care flags for UI (care-first layout, prominent care links, safety notes).
 * Pure data; no UI decides anything from free text.
 */
function careFlagsFor(up) {
    const ph = up.physiology;
    const needIds = new Set(up.healthIntent.needs.map((n) => n.id));
    const utiNeed = [...needIds].some((id) => id.startsWith('urinary.') && id !== 'urinary.incontinence');
    const utiRightNow = ph.utiFrequency === 'right_now';
    const utiFirstTime = ph.utiFrequency === 'first_time';
    const severePain = needIds.has('pain.menstrual_cramp') && (ph.painIntensity ?? 0) >= 0.8;
    const veryHeavyFlow = ph.flow === 'very_heavy';
    // Nov 6: MedlinePlus (Frequent or urgent urination): see your provider to find and treat the cause.
    const symptomCare = ['urinary.burning', 'vaginal.discharge', 'sexual.sti', 'vaginal.bv', 'pain.pelvic', 'urinary.frequency'].filter((id) => needIds.has(id));
    // Nov 4 (50-profile run): spotting between periods got liners and no word about getting it checked.
    // MedlinePlus: call your provider about unexplained bleeding between periods.
    const spotting = needIds.has('cycle.spotting');
    const pregnancyBleeding = pregnancyBleedingCare(up);
    const notes = [];
    if (pregnancyBleeding) notes.push({ code: pregnancyBleeding.code, prominent: true, short: 'Bleeding during pregnancy needs an ob-gyn assessment before product recommendations.', text: pregnancyBleeding.text, source: pregnancyBleeding.source });
    if (up.safety.careFirst) notes.push({ code: 'urgent_yes', text: 'You said something may be urgent. Reach a clinician, urgent care, or emergency services first. Products come second.' });
    else if (up.safety.urgent === 'not_sure') notes.push({ code: 'urgent_not_sure', text: 'You were not sure if something is urgent. If symptoms are severe or getting worse, contact a clinician.' });
    if (utiRightNow) notes.push({ code: 'uti_right_now', text: 'You have UTI-like symptoms right now. Get tested or see a clinician first. Supplements are not a substitute for treatment.' });
    else if (utiFirstTime && utiNeed) notes.push({ code: 'uti_first_time', text: 'First-time UTI-like symptoms are worth checking with a clinician.' });
    if (severePain) notes.push({ code: 'severe_pain', text: 'Severe period pain is worth raising with a clinician.' });
    if (veryHeavyFlow) notes.push({ code: 'very_heavy_flow', text: 'Very heavy periods are worth raising with a clinician.' });
    if (spotting && !pregnancyBleeding) notes.push({ code: 'spotting_check', text: 'Spotting between periods is worth checking with a clinician, especially if it is new or keeps happening. Liners only help with the mess.' });
    // CDC: symptoms alone do not reliably distinguish BV from yeast or other causes.
    if (['vaginal.bv', 'vaginal.yeast', 'vaginal.discharge', 'vaginal.odor', 'vaginal.irritation'].some(id => needIds.has(id))) {
      notes.push({ code: 'vaginitis_testing', prominent: true, short: 'Vaginal symptoms alone cannot confirm BV or yeast. Testing or a clinician assessment may be needed.', text: 'Itching, discharge or odor can have several causes. Symptoms alone cannot confirm BV or yeast; a clinician may need to examine or test to identify the cause. Avoid treating an unconfirmed diagnosis as certain.', source: 'https://www.cdc.gov/std/treatment-guidelines/vaginal-discharge.htm' });
    }
    // Official DailyMed labeling: spironolactone should be avoided in pregnancy.
    const spironolactone = (up.safety.medications || []).some(m => /spironolactone/i.test([m.generic, m.raw].filter(Boolean).join(' ')));
    if (up.safety.ttc && spironolactone) notes.push({ code: 'ttc_spironolactone', prominent: true, short: 'Spironolactone needs a prescriber review when planning pregnancy.', text: 'You listed spironolactone while trying to conceive. Its US drug label warns against use during pregnancy because of potential fetal risk. Discuss your medication plan with your prescriber promptly. Do not stop a prescription based only on ayna.', source: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c45d793-6f2f-4622-b5ed-6875acfbc02b' });
    if (symptomCare.length) notes.push({ code: 'symptom_check', text: 'Some symptoms you chose are best checked by a clinician.' });
    // Care navigation for needs with limited defensible products. Sources are
    // professional clinical guidance, NOT supporting evidence for a brand.
    if (needIds.has('cycle.pms') || needIds.has('mood.cycle_related')) notes.push({
      code: 'pms_care', short: 'Track symptoms daily for 2 to 3 cycles and discuss bothersome PMS with your ob-gyn.',
      text: 'ACOG recommends recording symptoms and period dates for 2 to 3 months. Some premenstrual symptoms respond to exercise, counseling or clinician-guided treatment.',
      source: 'https://www.acog.org/womens-health/faqs/Premenstrual-Syndrome',
    });
    if (needIds.has('mood.pmdd')) notes.push({
      code: 'pmdd_care', prominent: true, short: 'PMDD symptoms deserve care, not an unverified supplement match.',
      text: 'ACOG recommends assessment and evidence-based treatment for severe premenstrual mood symptoms, including clinician-managed options such as therapy or medication. Seek prompt help if you feel unsafe.',
      source: 'https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2023/12/management-of-premenstrual-disorders',
    });
    if (needIds.has('condition_support.pcos')) notes.push({
      code: 'pcos_care', short: 'PCOS care depends on your symptoms and goals; a clinician can help choose an approach.',
      text: 'NICHD describes different approaches for cycle symptoms, insulin resistance, skin and hair changes, and fertility. No single supplement is a substitute for individualized clinical assessment.',
      source: 'https://www.nichd.nih.gov/health/topics/pcos/conditioninfo/treatments',
    });
    if (needIds.has('condition_support.adenomyosis')) notes.push({
      code: 'adenomyosis_care', short: 'A heating pad or warm bath may help cramping while a clinician assesses adenomyosis symptoms.',
      text: 'Mayo Clinic lists heat for symptom relief, while prolonged or heavy bleeding and severe pain may need clinician-guided evaluation and treatment. A heating pad does not treat the underlying adenomyosis.',
      source: 'https://www.mayoclinic.org/diseases-conditions/adenomyosis/diagnosis-treatment/drc-20369143',
    });
    if (up.safety.pregnant && needIds.has('digestive.nausea')) notes.push({
      code: 'pregnancy_nausea', short: 'Small, frequent bland meals may help pregnancy nausea. Contact your ob-gyn if you cannot keep fluids down.',
      text: 'ACOG recommends small frequent meals and hydration for pregnancy nausea. If symptoms continue, an obstetric clinician can discuss appropriate treatment. Inability to keep fluids down, very little urine or fainting needs prompt assessment.',
      source: 'https://www.acog.org/womens-health/faqs/morning-sickness-nausea-and-vomiting-of-pregnancy',
    });
    if (utiNeed && ph.utiFrequency === 'recurrent') notes.push({
      code: 'recurrent_uti_care', short: 'Repeated UTI-like symptoms deserve a clinician evaluation to confirm the cause.',
      text: 'Repeated urinary symptoms can require evaluation and a personalized prevention plan. A home test does not treat an infection. NIDDK describes clinician-directed treatment and prevention options.',
      source: 'https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/treatment',
    });
    if (needIds.has('cognition.brain_fog') && up.contexts?.menopause_transition) notes.push({
      code: 'peri_brain_fog', short: 'Brain fog is common during perimenopause, but persistent changes deserve evaluation.',
      text: 'The Menopause Society notes that temporary concentration and memory difficulties are common around perimenopause. ayna should not assume menopause is the only cause of cognitive symptoms.',
      source: 'https://menopause.org/patient-education/menopause-topics/perimenopause',
    });
    // womenshealth.gov (Body changes and discomforts): water, fiber-rich food and gentle movement for
    // constipation in pregnancy; tell your doctor if it does not go away.
    if (up.safety.pregnant && up.healthIntent.needs.some((n) => n.id === 'digestive.constipation')) notes.push({ code: 'pregnancy_constipation', short: 'Start with water, fiber-rich food and movement. Ask your doctor before a laxative.', text: 'For constipation in pregnancy, start with water, fiber-rich foods and gentle movement. Ask your doctor before a laxative or fiber supplement, and tell them if it does not go away.', source: 'https://www.womenshealth.gov/pregnancy/youre-pregnant-now-what/body-changes-and-discomforts' });
    // Nov 6 (founder: hot flashes are for everyone, context only changes what they're filed under).
    // Outside the menopause transition, MedlinePlus (Skin blushing/flushing) lists other causes:
    // some medicines, alcohol, hot or spicy food, heat; contact a provider for persistent flushing.
    if (!up.contexts?.menopause_transition && up.healthIntent.needs.some((n) => n.id === 'vasomotor.hot_flashes' || n.id === 'vasomotor.night_sweats')) {
      const timing = up.vasomotorTiming || [];
      const periodTimed = timing.some(t => ['before_period', 'during_period', 'around_period_reported'].includes(t));
      const stressTimed = timing.some(t => ['stress_anxiety', 'with_stress_reported'].includes(t));
      // Co-selected PMS/anxiety are NOT proof that flushing follows either.
      // Only explicitly reported temporal context enters this explanation.
      // Nov 9 (founder: "don't tell people things they don't need to hear"): say what helps, briefly.
      const timingLine = periodTimed && stressTimed
        ? 'You noticed them around your period and when stressed.'
        : periodTimed ? 'You noticed them around your period.'
          : stressTimed ? 'You noticed them when anxious or stressed.'
            : '';
      const guide = timingLine
        ? `${timingLine} Tracking when they happen helps you and your clinician.`
        : 'Hot flashes can happen at any age. Tracking when they happen helps you and your clinician.';
      notes.push({
        code: 'vasomotor_other_causes',
        short: guide,
        text: `${guide} Some medicines, heat and strong emotions can cause flushing too. If it keeps happening or changes, check with a clinician.`,
        source: 'https://medlineplus.gov/ency/article/003241.htm',
      });
    }
    // Nov 5 (10-person runs: migraine with aura on the pill got no word about it). CDC US MEC: estrogen-
    // containing methods are not recommended with migraine with aura, high blood pressure or a past
    // blood clot. "Birth control pill" may be progestin-only, so the note asks rather than tells.
    const ESTROGEN_BC_RISK = { migraine_with_aura: 'migraine with aura', hypertension: 'high blood pressure', blood_clot_history: 'a history of blood clots' };
    const riskCond = (up.safety.conditions || []).find((c) => ESTROGEN_BC_RISK[c.id]);
    const hormonalBc = (up.safety.medications || []).some((m) => (m.all_classes || m.classes || []).some((c) => c === 'hormonal_contraceptive' || c === 'combined_hormonal_contraceptive'));
    if (riskCond && hormonalBc) notes.push({ code: 'estrogen_bc_condition', prominent: true, short: `Birth control with estrogen isn’t advised with ${ESTROGEN_BC_RISK[riskCond.id]} (CDC). If yours has estrogen, ask your clinician.`, text: `You shared ${ESTROGEN_BC_RISK[riskCond.id]} and hormonal birth control. The CDC generally advises against birth control with estrogen for people with ${ESTROGEN_BC_RISK[riskCond.id]}. If yours has estrogen, talk to your clinician about other options.`, source: 'https://www.cdc.gov/contraception/hcp/usspr/classifications-mec-contraception.html' });
    // Dec 16 audit (#046): trying to conceive (or pregnant) while taking isotretinoin got ovulation tests with no word
    // about it. NHS: "You must not take isotretinoin during pregnancy, or if you're trying to get pregnant" and
    // "stop taking it for at least one month before trying to get pregnant". Conception products are held too
    // (eligibility.js teratogenHold). Never tells her to stop a prescription herself.
    const teratogen = (up.safety.medications || []).find((m) => (m.all_classes || m.classes || []).includes('oral_retinoid'));
    if (teratogen && (up.safety.ttc || up.safety.pregnant)) notes.push({ code: 'teratogen_ttc', prominent: true, short: 'Talk to your prescriber first: isotretinoin isn’t taken during pregnancy or while trying to get pregnant (NHS).', text: 'You shared isotretinoin and that you are trying to get pregnant or are pregnant. The NHS says isotretinoin must not be taken during pregnancy or while trying to get pregnant, and is stopped at least one month before trying. Please talk to your prescriber before trying to conceive, and don’t stop or change it on your own. We’re holding back conception products until then.', source: 'https://www.nhs.uk/medicines/isotretinoin-roaccutane/' });
    if (up.safety.pregnant) notes.push({ code: 'pregnancy_unknown', text: 'Pregnancy safety is not confirmed for most products. Check new products with your clinician.' });
    if (up.safety.breastfeeding === 'yes') notes.push({ code: 'breastfeeding_unknown', text: 'Breastfeeding safety is not confirmed for most products. Check new products with your clinician.' });
    if (up.physiology.confidenceFlags.includes('needs_clarification')) notes.push({ code: 'stage_needs_clarification', text: 'Some life stages you chose do not usually go together. Update your profile so we can match better.' });
    for (const c of up.contradictions.filter((x) => x.code === 'period_need_vs_stage')) notes.push({ code: c.code, text: c.text, source: c.source || null, prominent: Boolean(c.prominent) });
    return {
        urgent: up.safety.urgent,
        careFirst: up.safety.careFirst,
        careProminent: Boolean(up.safety.careProminent || pregnancyBleeding || notes.some(n => n.prominent) || up.contradictions.some((x) => x.code === 'period_need_vs_stage') || utiRightNow || (utiFirstTime && utiNeed) || severePain || veryHeavyFlow || symptomCare.length || spotting),
        utiRightNow,
        utiFirstTime,
        severePain,
        veryHeavyFlow,
        pregnant: up.safety.pregnant,
        trimester: up.safety.trimester,
        breastfeeding: up.safety.breastfeeding,
        ttc: up.safety.ttc,
        confidenceFlags: up.physiology.confidenceFlags,
        contradictions: up.contradictions,
        profileCompleteness: up.completeness,
        notes,
    };
}

/** Her selected needs as the engine reads them: [{ id, label, phrase, source, raw }]. */
export function getSelectedNeeds(quizAnswers, healthProfile = null, opts = {}) {
    return userProfileFor(quizAnswers, healthProfile, opts).healthIntent.needs.map((n) => ({
        id: n.id, label: needLabel(n), phrase: needPhrase(n.id), source: n.source, raw: n.raw || null,
    }));
}

/** Care flags for this profile: { urgent, careFirst, careProminent, utiRightNow, pregnant, ..., notes[] }. */
export function getMatchCareFlags(quizAnswers, healthProfile = null, opts = {}) {
    return careFlagsFor(userProfileFor(quizAnswers, healthProfile, opts));
}

/**
 * Per-need breakdown for one product, best first:
 * [{ needId, label, score, tier, explanations, safety, confidence, relevant, careFirst, careProminent, ... }]
 * Needs the product does not serve are included with score 0 (relevant: false).
 */
export function getNeedMatchesForProduct(product, quizAnswers, healthProfile = null, opts = {}) {
    return buildMatchDetails(product, quizAnswers, healthProfile, opts).needMatches;
}

export function getProductMatchDetailsForProduct(product, quizAnswers, healthProfile = null, opts = {}) {
    return buildMatchDetails(product, quizAnswers, healthProfile, opts);
}

/**
 * Can this product sit in a list that implies it fits her (a For you
 * fallback, a "Products" row under her profile)? No for "Not for me", an
 * exclusion, or bleeding after menopause (B1). True without a profile.
 */
export function fitsHerProfile(product, quizAnswers, healthProfile = null, opts = {}) {
    if (!product || !quizAnswers) return true;
    const d = buildMatchDetails(product, quizAnswers, healthProfile, opts);
    // A safety hold is not a fit yet (P0, Nov 2): it never sits in a list that implies one.
    if (d.eligible === false || d.matchStatus === 'excluded' || d.matchStatus === 'bleeding-evaluation' || d.matchStatus === 'safety-hold' || d.eligibility === 'restricted' || d.recommendable === false) return false;
    // Bleeding after menopause: no period product or accessory (a cup steamer) either.
    if (d.careFlags?.contradictions?.some((c) => c.code === 'period_need_vs_stage') && PERIOD_PRODUCT_CATEGORIES.has(String(product.category || '').toLowerCase())) return false;
    return true;
}
const PERIOD_PRODUCT_CATEGORIES = new Set(['pad', 'tampon', 'cup', 'disc', 'period-underwear', 'cup-steamer', 'liner', 'pantyliner']);

export function getProductRelevanceScore(product, quizAnswers, healthProfile = null, opts = {}) {
    const d = buildMatchDetails(product, quizAnswers, healthProfile, opts);
    // A safety hold has no percent to show; 0 keeps it last when sorting.
    return d.matchStatus === 'safety-hold' || d.matchStatus === 'bleeding-evaluation' ? 0 : d.percent;
}

/**
 * Rank the catalog for this profile.
 * matches: eligible products whose best need scores >= 50, best first (tie-break: FSA/HSA, preference, trust, brand exploration).
 * others: the rest of the eligible catalog (weaker related products first, then unrelated in catalog order).
 * Excluded and "Not for me" products are in neither list.
 */
function rankCatalog(quizAnswers, healthProfile, opts) {
    const up = userProfileFor(quizAnswers, healthProfile, opts);
    const candidates = filterPrescriptionCareGate(ALL_PRODUCTS).filter((p) => !isTeenProduct(p));
    const profilesById = new Map();
    const matched = [];
    const weaker = [];
    const unrelated = [];
    const offShelf = [];
    const engine = engineFor(opts);
    for (const product of candidates) {
        const { pp, result } = engineResultFor(product, up, engine);
        if (['recalled', 'discontinued', 'unavailable', 'removed'].includes(pp.status?.state)) {
            offShelf.push(product);
            continue;
        }
        if (!result.safety.eligible) continue;
        if (pp.product_id && up.behavior.hidden.has(pp.product_id)) continue;
        profilesById.set(pp.product_id, pp);
        const best = result.best;
        // Catalog eligibility (accessories, failed validation) and her history
        // ("Not relevant", tried without help) keep a product out of her
        // matches; it stays in Shop with its percent (src/matching/forYou.js).
        const recommendable = isRecommendable(product, pp) && !NOT_RECOMMENDED_AGAIN.has(historyState(up, pp.product_id, best?.needId));
        if (recommendable && best && !best.filtered && !best.restricted && best.explainable && best.score >= MIN_RECOMMEND_SCORE) matched.push({ product, best });
        else if (best && best.score > 0) weaker.push({ product, best, related: recommendable && !best.filtered && !best.restricted });
        else unrelated.push(product);
    }
    // Engine order, then the For you rules (forYou.js): strongest needs first
    // within a percent, weak needs capped, curated discovery, fresh before
    // what she already has.
    const sorted = orderForYou(sortResults(matched.map((m) => m.best), up, profilesById), up, { profileOf: (id) => profilesById.get(id), commodityIds: BASICS_PRODUCT_IDS });
    const order = new Map(sorted.map((r, i) => [r.productId, i]));
    matched.sort((a, b) => order.get(a.best.productId) - order.get(b.best.productId));
    weaker.sort((a, b) => b.best.score - a.best.score);
    return { up, matches: matched.map((m) => m.product), related: weaker.filter((w) => w.related).map((w) => w.product), others: [...weaker.map((w) => w.product), ...unrelated], offShelf };
}

/** Ranked lists using the same per-need score shown in personalization UI. */
/**
 * offShelf: recalled / discontinued / unavailable products, never in matches
 * or others. Shop may list them last with getListingStatus(product).notice.
 */
export function getRecommendationMatchesAndRest(quizAnswers, healthProfile = null, opts = {}) {
    const { up, matches, others, offShelf } = rankCatalog(quizAnswers, healthProfile, opts);
    if (!hasProfileSignals(up) || !up.healthIntent.needs.length) return { matches: [], others: [...matches, ...others], offShelf };
    return { matches, others, offShelf };
}

export function getRecommendations(quizAnswers, healthProfile = null, opts = {}) {
    const { matches, others } = getRecommendationMatchesAndRest(quizAnswers, healthProfile, opts);
    return [...matches, ...others];
}

/**
 * The IDs a "Personalized" filter should restrict to: products whose best
 * need reaches the exploratory tier (>= 50). Not getRecommendations(), which
 * appends the rest of the catalog as a fallback tail.
 */
export function getPersonalizedProductIds(quizAnswers, healthProfile = null, opts = {}) {
    // Nov 9 (founder: symptom management, every product accounted for): her matches first, then every
    // other product that helps with one of her needs and passed her checks (a lower %, still hers).
    const { up, matches, related } = rankCatalog(quizAnswers, healthProfile, opts);
    if (!hasProfileSignals(up) || !up.healthIntent.needs.length) return [];
    return [...matches, ...related].map((p) => p.id);
}

/**
 * Her single top match (Ask's "explain my top match", the Rundown): the
 * first product of her For you order, skipping what she already has when a
 * fresh match exists. null without a profile or a match.
 */
export function getTopMatch(quizAnswers, healthProfile = null, opts = {}) {
    const { up, matches } = rankCatalog(quizAnswers, healthProfile, opts);
    if (!hasProfileSignals(up) || !up.healthIntent.needs.length || !matches.length) return null;
    return matches.find((p) => !['owned', 'saved'].includes(historyState(up, p.id))) || matches[0];
}

const categoryForId = (id) => { const p = getProductById(id); return p ? buildProductProfile(p)?.category : null; };

function ecosystemFor(quizAnswers, healthProfile, opts = {}) {
    const up = userProfileFor(quizAnswers, healthProfile, opts);
    const engine = engineFor(opts);
    // Catalog eligibility (src/matching/eligibility.js) before matching:
    // accessories and listings that failed validation never reach a shelf.
    const built = (engine === 'v1' ? buildEcosystem : buildEcosystemV2)(up, filterPrescriptionCareGate(ALL_PRODUCTS).filter((p) => isRecommendable(p)), {
        getCareResourceBundle,
        commodityIds: BASICS_PRODUCT_IDS,
        ...(opts.picksPerNeed ? { picksPerNeed: opts.picksPerNeed } : {}),
        ...(opts.minTier ? { minTier: opts.minTier } : {}),
    });
    // Connected health data re-orders within what the engine chose (both
    // engines, website and app): src/matching/healthShaping.js.
    const eco = shapeEcosystemWithHealth(built, up, { categoryFor: categoryForId });
    return { up, eco };
}

/** Picks per selected need (one section per need, deduped across sections). */
export function getRecommendationsByFrustration(quizAnswers, healthProfile = null, perFrustrationCap = 6, opts = {}) {
    const { eco } = ecosystemFor(quizAnswers, healthProfile, { ...opts, picksPerNeed: perFrustrationCap });
    const seen = new Set();
    const sections = [];
    for (const shelf of eco.shelves) {
        const products = shelf.picks
            .filter((r) => !seen.has(r.productId))
            .map((r) => { seen.add(r.productId); return getProductById(r.productId); })
            .filter(Boolean);
        if (products.length) {
            sections.push({ frustration: shelf.label, tag: shelf.needId, needId: shelf.needId, products, careFirst: shelf.careFirst, careProminent: shelf.careProminent });
        }
    }
    return sections;
}

/**
 * Ecosystem seed after the quiz: one shelf per selected need (buildEcosystem).
 * "Picks per need" controls quantity only; a shelf is shorter rather than
 * filled with products under the exploratory bar (50).
 * @returns {{ mergedProducts: object, seedMeta: object, shelves: object[], careFirst: boolean, careProminent: boolean, care: object|null, careFlags: object }}
 *   seedMeta[productId] = { frustration, tag, needId, needLabel, needIds, score, tier, careProminent }
 *   seedMeta.shelves (non-enumerable) = the shelves summary.
 */
// "Nothing right now" (founder, Nov 10: "why can't it still match if they don't put anything",
// "ayna Wrapped should be the first thing you see"): someone who still gets periods gets everyday
// period basics as her shelf, ranked by her answers and preferences, so the reveal, Wrapped, Home and
// My ecosystem all show the same picks. The engine itself still builds no shelf for "Nothing right now".
export const EVERYDAY_BASICS_LABEL = 'Everyday period basics';
export function withEverydayBasics(quizAnswers) {
    const fi = quizAnswers?.fullHealthIntake;
    const support = Array.isArray(fi?.supportSelections) ? fi.supportSelections : null;
    if (!fi || !support || support.length !== 1 || support[0] !== 'Nothing right now') return null;
    const stages = Array.isArray(fi.lifeStageSelections) ? fi.lifeStageSelections : [];
    // Dec 16 audit (#030): /get periods/ also matched "I do not currently get periods", so someone with no periods
    // got pads, tampons and a cup as "everyday basics". Match the positive answers only.
    if (stages.some((x) => /\b(do not|don['’]t|not currently)\b.*periods|no periods/i.test(String(x)))) return null;
    if (!stages.some((x) => /get periods regularly|irregular|hormonal birth control/i.test(String(x)))) return null;
    if (stages.some((x) => /pregnant|postpartum|menopause/i.test(String(x)))) return null;
    return { ...quizAnswers, fullHealthIntake: { ...fi, supportSelections: ['Period product support'] } };
}

export function getEcosystemSeedFromQuiz(quizAnswers, healthProfile = null, opts = {}) {
    const basicsAnswers = withEverydayBasics(quizAnswers);
    if (basicsAnswers) {
        const seed = getEcosystemSeedFromQuiz(basicsAnswers, healthProfile, opts);
        return { ...seed, everydayBasics: true, shelves: (seed.shelves || []).map((sh) => ({ ...sh, label: EVERYDAY_BASICS_LABEL })) };
    }
    const mergedProducts = {};
    const seedMeta = {};
    const { up, eco } = ecosystemFor(quizAnswers, healthProfile, opts);
    const careFlags = careFlagsFor(up);
    const shelves = eco.shelves.map((shelf) => {
        const picks = shelf.picks.map((r) => ({
            productId: r.productId, score: r.score, tier: r.tier, explanations: r.explanations, access: r.access,
            confidence: r.confidence, confidenceLevel: r.confidenceLevel, roles: r.roles || [], aboveNext: r.aboveNext || [],
            ...(r.v2 ? { v2: r.v2, alsoCovers: r.alsoCovers || [] } : {}),
            ...(r.healthBacked ? { healthBacked: r.healthBacked } : {}),
        }));
        for (const r of shelf.picks) {
            const product = getProductById(r.productId);
            if (!product) continue;
            if (seedMeta[r.productId]) {
                seedMeta[r.productId].needIds.push(shelf.needId);
                continue;
            }
            mergedProducts[r.productId] = product;
            seedMeta[r.productId] = {
                frustration: shelf.label,
                tag: shelf.needId,
                needId: shelf.needId,
                needLabel: shelf.label,
                needIds: [shelf.needId],
                score: r.score,
                tier: r.tier,
                careProminent: shelf.careProminent,
                ...(r.healthBacked ? { healthBacked: r.healthBacked } : {}),
            };
        }
        return {
            needId: shelf.needId,
            label: shelf.label,
            productIds: picks.map((p) => p.productId),
            picks,
            qualifiedCount: shelf.qualifiedCount,
            shortBy: shelf.shortBy,
            emptyReason: shelf.emptyReason,
            quality: shelf.quality,
            qualityNote: shelf.qualityNote,
            restrictedCount: shelf.restrictedCount,
            missingSafetyText: shelf.missingSafetyText,
            missingProductInfoText: shelf.missingProductInfoText || [],
            roles: shelf.roles,
            careFirst: shelf.careFirst,
            careProminent: shelf.careProminent,
            care: shelf.care,
            healthData: shelf.healthData || null,
        };
    });
    Object.defineProperty(seedMeta, 'shelves', { value: shelves, enumerable: false });
    // What her connected health data changed (null when nothing): for the
    // "Shaped by your health data" note (src/components/health/HealthShapedNote.jsx).
    Object.defineProperty(seedMeta, 'healthShaped', { value: eco.healthShaped || null, enumerable: false });
    return { mergedProducts, seedMeta, shelves, careFirst: eco.careFirst, careProminent: eco.careProminent, care: eco.care, careFlags, picksPerNeed: eco.picksPerNeed, minScore: eco.minScore, healthShaped: eco.healthShaped || null };
}

/**
 * Up to `limit` other products for the same need (excludes current product).
 * `tag` may be a need id (from seedMeta) or a legacy product tag. With a
 * need, only eligible products scoring >= 50 for that need are returned.
 */
export function getEcosystemAlternatives(productId, tag, quizAnswers, healthProfile = null, limit = 3, opts = {}) {
    const up = userProfileFor(quizAnswers || {}, healthProfile, opts);
    const engine = engineFor(opts);
    let needId = tag && NEED_BY_ID[canonicalNeedId(tag)] ? canonicalNeedId(tag) : null;
    if (!needId && productId) {
        const current = getProductById(productId);
        const best = current ? engineResultFor(hydrateCatalogProduct(current), up, engine).result.best : null;
        if (best && best.score > 0) needId = best.needId;
    }
    if (needId) {
        const profilesById = new Map();
        const rows = [];
        for (const product of filterPrescriptionCareGate(ALL_PRODUCTS)) {
            if (product.id === productId) continue;
            const pp = buildProductProfile(product);
            if (!pp.health_need_relevance[needId]) continue;
            if (up.behavior.hidden.has(pp.product_id)) continue;
            if (!isRecommendable(product, pp) || NOT_RECOMMENDED_AGAIN.has(historyState(up, pp.product_id, needId))) continue;
            const { result } = engineResultFor(product, up, engine);
            if (!result.safety.eligible) continue;
            let r = result.needs.find((n) => n.needId === needId);
            if (!r) {
                r = scoreProductForNeed(pp, up, needId, { safety: result.safety });
                if (engine !== 'v1') r = withV2Score(pp, r, new Set(up.healthIntent.needs.map((n) => n.id)), userKeyOf(up), needSignals(up));
            }
            if (r.filtered || r.restricted || !r.explainable || r.score < MIN_RECOMMEND_SCORE) continue;
            profilesById.set(pp.product_id, pp);
            rows.push(r);
        }
        return sortResults(rows, up, profilesById).slice(0, limit).map((r) => getProductById(r.productId)).filter(Boolean);
    }
    if (!tag) return [];
    const recs = getRecommendations(quizAnswers || {}, healthProfile, opts);
    return recs.filter((p) => p.id !== productId && (p.tags || []).includes(tag)).slice(0, limit);
}

function getProfileMatchStatsForProduct(product, quizAnswers, healthProfile = null, opts = {}) {
    const stats = buildMatchDetails(product, quizAnswers, healthProfile, opts);
    return {
        labels: stats.labels,
        percent: stats.percent,
        matches: stats.labels.length,
        signals: stats.percent == null ? 0 : 1,
    };
}

/** Plain-language reasons this product fits her best need (empty when it fits none). */
export function getProfileMatchLabelsForProduct(product, quizAnswers, healthProfile = null, opts = {}) {
    return getProfileMatchStatsForProduct(product, quizAnswers, healthProfile, opts).labels;
}

/**
 * Personalized match shown across the app and the website: the product's
 * best per-need score (0..100). A relevance score, not a diagnosis or a
 * probability. The app's matchPercentFor reads the same function
 * (matching/breakdown.js matchPercentFromDetails), so both platforms print the
 * same number. null when there is no profile, a hold, an exclusion or no fit.
 */
export function getProfileMatchPercentForProduct(product, quizAnswers, healthProfile = null, opts = {}) {
    if (!product || !quizAnswers) return null;
    return matchPercentFromDetails(buildMatchDetails(product, quizAnswers, healthProfile, opts));
}

/**
 * Short explanation for why a product could work (or not) for this profile.
 * @returns {{ whyItWorks: string|null, considerations: string|null }}
 */
export function getRecommendationExplanation(product, quizAnswers, healthProfile = null, opts = {}) {
    const d = buildMatchDetails(product, quizAnswers, healthProfile, opts);
    if (d.matchStatus === 'no-profile') return { whyItWorks: null, considerations: null };
    if (d.matchStatus === 'excluded') {
        return { whyItWorks: null, considerations: d.excludedBecause.length ? `Not a fit right now: ${d.excludedBecause[0]}.` : null };
    }
    let whyItWorks = null;
    if (d.matchStatus === 'scored') {
        const detail = typeof product?.recommendationWhyDetail === 'string' ? product.recommendationWhyDetail.trim() : '';
        whyItWorks = detail
            ? `Why it could work: ${detail}`
            : d.reasons.length ? `Why it could work: ${d.reasons.slice(0, 2).join('. ')}.` : null;
    }
    let considerations = d.considerations[0]?.text ? `Consideration: ${d.considerations[0].text}` : null;
    if (!considerations) {
        if (product?.safety?.recalls && product.safety.recalls.includes('⚠️')) {
            considerations = 'Consideration: Check the Safety tab for current recalls or concerns.';
        } else if (product?.safety?.sideEffects) {
            considerations = 'Consideration: Review side effects in Details to ensure it fits you.';
        }
    }
    return { whyItWorks, considerations };
}

// Focus area (check-in) → tag + human reason
const FOCUS_TO_TAG_AND_REASON = {
    'Heavier flow': { tag: 'heavy-flow', reason: 'Recommended for heavier flow from your check-in.' },
    'More cramps': { tag: 'cramps', reason: 'Recommended for cramp relief from your check-in.' },
    'Irregular cycles': { tag: 'irregular', reason: 'Recommended for cycle tracking or irregular cycles from your check-in.' },
    'UTIs': { tag: 'uti', reason: 'Recommended for UTI care from your check-in.' },
    'Mood or sleep': { tag: 'comfort', reason: 'Recommended for mood or sleep support from your check-in.' },
    'Skin irritation': { tag: 'organic', reason: 'Recommended for gentle, low-irritant options from your check-in.' },
    'Different period product': { tag: 'heavy-flow', reason: 'Suggested period product swap from your check-in.' },
    'Different supplement': { tag: 'discomfort', reason: 'Suggested supplement option from your check-in.' },
    'Different app': { tag: 'privacy', reason: 'Suggested app or tracker from your check-in.' },
    'More bloating': { tag: 'bloating', reason: 'Recommended for the bloating you noted in your check-in.' },
};

/**
 * Recommendations for the "check-in" list under My Account. Uses check-in focus areas,
 * quiz profile, and optional tracker data (period + menopause). Returns both physical and
 * digital products with clear reasons so users see telehealth and apps as well as physical.
 */
export function getCheckinRecommendations(profile, checkinData, cycleData, menopauseData = []) {
    const userTags = new Set();
    const reasonByTag = {};

    if (profile?.frustrations) {
        const FRUSTRATION_MAP = {
            'Heavy flow': 'heavy-flow', 'Painful cramps': 'cramps', 'Hormonal bloating': 'bloating', 'Irregular cycles': 'irregular',
            'Leaks & staining': 'leaks', 'General discomfort': 'discomfort', 'Not sure if products are safe': 'safety-concern',
            'Recurrent UTIs': 'uti', 'PCOS symptoms': 'pcos', 'Pelvic pain': 'pelvic-floor',
            'Menopause symptoms': 'menopause', 'Endometriosis': 'endometriosis', 'Fertility / TTC': 'fertility',
            'Pregnancy': 'pregnancy', 'Postpartum recovery': 'postpartum'
        };
        profile.frustrations.forEach(f => {
            const tag = FRUSTRATION_MAP[f];
            if (tag) userTags.add(tag);
        });
    }

    const focusAreas = checkinData?.focusAreas || [];
    focusAreas.forEach(focus => {
        const entry = FOCUS_TO_TAG_AND_REASON[focus];
        if (entry) {
            userTags.add(entry.tag);
            reasonByTag[entry.tag] = entry.reason;
        }
    });

    // Tracker use is behavior, not health context (ASK2): using the menopause
    // tracker does not mean menopause, and logging periods does not mean
    // irregular cycles. Menopause products are only boosted when she shared
    // that life stage herself.
    const stages = asStringArray(rawIntakeFromProfile(profile)?.lifeStageSelections);
    if (stages.some((st) => /perimenopause|menopause|post-menopause/i.test(st)) && Array.isArray(menopauseData) && menopauseData.length > 0) {
        userTags.add('menopause');
        reasonByTag['menopause'] = 'Matches the life stage you shared.';
    }

    // Exclude products that match user's sensitivities or productsToAvoid
    const userAvoidSet = new Set();
    [...(profile?.sensitivities || []), ...(profile?.productsToAvoid || [])].forEach(label => {
        const key = SENSITIVITY_AVOID_TO_TRIGGER[label];
        if (key) userAvoidSet.add(key);
    });
    const checkinPool = userAvoidSet.size > 0
        ? ALL_PRODUCTS.filter(p => ![...userAvoidSet].some(trigger => productMatchesAvoidTrigger(p, trigger)))
        : ALL_PRODUCTS;

    const scored = checkinPool.map(p => {
        let score = 0;
        const matchedTags = [];
        (p.tags || []).forEach(t => {
            if (userTags.has(t)) {
                score += 2;
                matchedTags.push(t);
            }
        });
        const reason = matchedTags.length > 0
            ? (reasonByTag[matchedTags[0]] || `Matches your focus: ${matchedTags[0]}.`)
            : 'Suggested for your health profile.';
        return { product: p, score, reason, matchedTags };
    });

    const withScore = scored.filter(s => s.score > 0).sort((a, b) => b.score - a.score);
    const physical = withScore.filter(s => s.product.type === 'physical');
    const digital = withScore.filter(s => s.product.type === 'digital');
    const maxPerType = 4;
    const combined = [
        ...physical.slice(0, maxPerType),
        ...digital.slice(0, maxPerType)
    ];
    const seen = new Set();
    const deduped = combined.filter(({ product }) => {
        if (seen.has(product.id)) return false;
        seen.add(product.id);
        return true;
    });
    return deduped.slice(0, 8).map(({ product, reason }) => ({ product, reason }));
}

// Editor-chosen products per need (not usage data: no claim about what other users use).
export const SIMILAR_PROFILES = {
    'heavy-flow': {
        label: 'Heavy flow',
        topProducts: ['p-saalt-cup', 'p-flex-disc', 'p-always-infinity'],
    },
    'cramps': {
        label: 'Period pain',
        topProducts: ['p-magnesium-glycinate', 'p-honeypot-pad', 'p-thermacare'],
    },
    'bloating': {
        label: 'Bloating',
        topProducts: ['p-pink-stork-bloat', 'p-love-wellness-bloat', 'p-flo-gummies', 'p-hum-flatter-me'],
    },
    'uti': {
        label: 'Recurrent UTIs',
        topProducts: ['p-azo-test', 'p-boric-acid', 'p-cranberry-supplement'],
    },
    'irregular': {
        label: 'Irregular cycles',
        topProducts: ['d-clue', 'd-natural-cycles', 'p-vitex'],
    },
    'pcos': {
        label: 'PMOS',
        topProducts: ['p-inositol-wholesome', 'p-spearmint-pcos', 'd-maven'],
    }
};

/** Symptom → product IDs for supplement/symptom browse. Used when category=supplement. */
export const SYMPTOM_TO_SUPPLEMENTS = {
    cramps: ['p-magnesium-glycinate', 'p-fish-oil', 'p-thermacare'],
    bloating: ['p-pink-stork-bloat', 'p-love-wellness-bloat', 'p-flo-gummies', 'p-hum-flatter-me'],
    uti: ['p-cranberry-supplement', 'p-d-mannose-now', 'p-uqora-control', 'p-probiotics-women', 'p-azo-test', 'p-boric-acid', 'p-cystex'],
    pcos: ['p-inositol-wholesome', 'p-spearmint-pcos'],
    menopause: ['p-estroven-mood', 'p-remifemin', 'p-creatine-womens'],
    irregular: ['p-inositol-wholesome'],
    fertility: ['p-ubiquinol-thorne'],
};

// Filter options for checking in
export const CHECK_IN_CATEGORIES = [
    { id: 'menstrual', label: 'Menstrual Cycle', icon: '' },
    { id: 'vaginal', label: 'Vaginal Health', icon: '' },
    { id: 'fertility', label: 'Fertility & TTC', icon: '' },
    { id: 'urinary', label: 'Urinary Health', icon: '' },
    { id: 'wellness', label: 'General Wellness', icon: '' },
];
// Helper to detect functionality overlaps in a set of products.
// Overlap warnings apply only to digital apps and telehealth services (not physical goods).
// productMap: optional id -> product (for custom ecosystem items not in ALL_PRODUCTS).
export function detectDuplicates(productIds, productMap = {}) {
    const functionMap = {};
    const seenInCategory = {}; // brand|name → dedup within each health function category

    productIds.forEach(id => {
        let p = ALL_PRODUCTS.find(item => item.id === id);
        if (!p && productMap[id]) p = productMap[id];
        if (!p) return;

        const fns = p.healthFunctions || [];
        const nameKey = `${String(p.brand || '').toLowerCase().trim()}|${String(p.name || '').toLowerCase().trim()}`;
        fns.forEach(fn => {
            if (!functionMap[fn]) { functionMap[fn] = []; seenInCategory[fn] = new Set(); }
            if (seenInCategory[fn].has(nameKey)) return; // skip identical product in same category
            seenInCategory[fn].add(nameKey);
            functionMap[fn].push(p);
        });
    });

    return { functionMap };
}

// Tell the site shell the catalog is here (data/catalog.js), whichever chunk
// loaded this file: the parts of this API the shell reads through it.
provideCatalog({
    ALL_PRODUCTS,
    BASICS_PRODUCT_IDS,
    getProductById,
    getRecommendations,
    getPersonalizedProductIds,
    getTopMatch,
    getSelectedNeeds,
    getProductMatchDetailsForProduct,
    getProfileMatchLabelsForProduct,
    getEcosystemSeedFromQuiz,
    SYMPTOM_TO_SUPPLEMENTS,
    filterPrescriptionCareGate,
    getProfileMatchPercentForProduct,
    getProductRelevanceScore,
    fitsHerProfile,
    isTeenProduct,
});
