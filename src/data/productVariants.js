import { PRODUCT_VARIANTS_NOV2026 } from './productVariantsNov2026.js';
// Verified manufacturer/retailer options. Never construct a size link from guessed labels.
export const PRODUCT_VARIANTS = {
  // Liv Labs (Melody, Dec 29): list the Fit Kit by default (far more popular) and link to
  // the Starter Kit from it. One ayna listing (the Fit Kit card); the Starter Kit is an
  // option that opens Liv Labs' Starter Kit page. Prices and pages read on livlabsfitness.com
  // (products.json and both product pages), December 29, 2026.
  "p-livlabs-pippa-fit-kit": {
    "sourceUrl": "https://livlabsfitness.com/products/pippa-fit-kit",
    "verifiedAt": "2026-12-29",
    "familyName": "Pippa Resistance Spring",
    "defaultVariantId": "46908442280185",
    "variants": [
      {
        "id": "46908442280185",
        "label": "Fit Kit (light + medium springs)",
        "priceLabel": "$149.00",
        "url": "https://livlabsfitness.com/products/pippa-fit-kit?variant=46908442280185",
        "image": "/products/livlabs/pippa-two-sizes.webp"
      },
      {
        "id": "46991152087289",
        "label": "Starter Kit (light spring)",
        "priceLabel": "$119.00",
        "url": "https://livlabsfitness.com/products/pippa-resistance-spring-starter-kit?variant=46991152087289",
        "image": "/products/livlabs/pippa-spring-in-hand.webp"
      }
    ]
  },
  "p-belly-bandit": {
    "sourceUrl": "https://bellybandit.com/products/upsie-belly",
    "verifiedAt": "2026-09-26",
    "familyName": "Belly Bandit Upsie Belly",
    "variants": [
      {
        "id": "51315890630",
        "label": "Cream / S",
        "url": "https://bellybandit.com/products/upsie-belly?variant=51315890630",
        "amazonAsin": "B005XNCE12"
      },
      {
        "id": "51315890694",
        "label": "Cream / M",
        "url": "https://bellybandit.com/products/upsie-belly?variant=51315890694",
        "amazonAsin": "B005XNCFKW"
      },
      {
        "id": "51315890758",
        "label": "Cream / L",
        "url": "https://bellybandit.com/products/upsie-belly?variant=51315890758",
        "amazonAsin": "B005XNCH3W"
      },
      {
        "id": "51315890822",
        "label": "Cream / XL",
        "url": "https://bellybandit.com/products/upsie-belly?variant=51315890822",
        "amazonAsin": "B00EO7LSS8"
      },
      {
        "id": "51315890182",
        "label": "Black / S",
        "url": "https://bellybandit.com/products/upsie-belly?variant=51315890182",
        "amazonAsin": "B009EEWGVO"
      },
      {
        "id": "51315890310",
        "label": "Black / M",
        "url": "https://bellybandit.com/products/upsie-belly?variant=51315890310",
        "amazonAsin": "B009EEWJSE"
      },
      {
        "id": "51315890374",
        "label": "Black / L",
        "url": "https://bellybandit.com/products/upsie-belly?variant=51315890374",
        "amazonAsin": "B009EEWI7Q"
      },
      {
        "id": "51315890502",
        "label": "Black / XL",
        "url": "https://bellybandit.com/products/upsie-belly?variant=51315890502",
        "amazonAsin": "B00LMIER30"
      }
    ]
  },
  "p-boppy-pillow": {
    "sourceUrl": "https://www.boppy.com/products/nursing-pillow",
    "verifiedAt": "2026-09-26",
    "familyName": "Boppy Nursing Pillow",
    "variants": [
      {
        "id": "41628692250690",
        "label": "Green Sage Leaves",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41628692250690",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066004210490-4206272.webp?v=1776861492"
      },
      {
        "id": "41872243621954",
        "label": "Blue Speckled Current",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41872243621954",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066023210490-1483190.webp?v=1776861493"
      },
      {
        "id": "41859162472514",
        "label": "Pink Field Flowers",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41859162472514",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066020210490-9184589.webp?v=1776861494"
      },
      {
        "id": "41628692316226",
        "label": "Colorful Forest Animals",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41628692316226",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066016210490-7416334.webp?v=1776861493"
      },
      {
        "id": "41628692283458",
        "label": "Cream Retro Squiggles",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41628692283458",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066015210490-4117851.webp?v=1776861494"
      },
      {
        "id": "41628692054082",
        "label": "Pink Garden Flowers",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41628692054082",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066003210490-1330071.webp?v=1776861493"
      },
      {
        "id": "41859162669122",
        "label": "Clay & Gold Suns",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41859162669122",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066019210490-9400229.webp?v=1776861493"
      },
      {
        "id": "41851296645186",
        "label": "Green Forest Animal Sketches",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41851296645186",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066022210490-4986980.webp?v=1776861494"
      },
      {
        "id": "41872243261506",
        "label": "Forest Green Dinos",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41872243261506",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/MAIN-ForestGreenDinos-on-dove.jpg?v=1771461428"
      },
      {
        "id": "41872243753026",
        "label": "Neutral Plants & Animals",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41872243753026",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066006210490-2949252.webp?v=1776861553"
      },
      {
        "id": "41872243130434",
        "label": "Gray Gentle Leaves",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41872243130434",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066005210490-4182971.webp?v=1776861492"
      },
      {
        "id": "42020980097090",
        "label": "Sand Safari Animals",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=42020980097090",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066012120490-7680979.webp?v=1776861554"
      },
      {
        "id": "42020980555842",
        "label": "Soft Pink Daisies",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=42020980555842",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066013210490-6323462.webp?v=1776861554"
      },
      {
        "id": "42020979671106",
        "label": "Gray Beige Leaves",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=42020979671106",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066002120490-5012854.webp?v=1776861554"
      },
      {
        "id": "41851306639426",
        "label": "Sand Stick & Leaf",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41851306639426",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066008260490-2938751.webp?v=1776861554"
      },
      {
        "id": "41628692086850",
        "label": "Tan Checkered Stripes",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41628692086850",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066009140490-1976119.webp?v=1776861555"
      },
      {
        "id": "41628692152386",
        "label": "Gray Geo Dinos",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41628692152386",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066010140490-7661197.webp?v=1776861555"
      },
      {
        "id": "41628692185154",
        "label": "Clay Boho Arches",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=41628692185154",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066011140490-3069423.webp?v=1776861555"
      },
      {
        "id": "42989080510530",
        "label": "Beige Foliage",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=42989080510530",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066027210490-9656428.webp?v=1776861554"
      },
      {
        "id": "43092347781186",
        "label": "Vintage Blue Stripe",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=43092347781186",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066029120490-1631262.webp?v=1776861555"
      },
      {
        "id": "43092349255746",
        "label": "Bright Pink Tropical Flowers",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=43092349255746",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066028210490-8347459.webp?v=1776861617"
      },
      {
        "id": "44550209536066",
        "label": "Beige Woodland Tapestry",
        "url": "https://www.boppy.com/products/nursing-pillow?variant=44550209536066",
        "image": "https://cdn.shopify.com/s/files/1/0039/7043/3094/files/boppy-nursing-pillow00066024210490-6876159.webp?v=1785479436"
      }
    ]
  },
  "p-cranberry-supplement": {
    "sourceUrl": "https://azoproducts.com/products/azo-cranberry-caplets",
    "verifiedAt": "2026-09-26",
    "familyName": "AZO Cranberry Urinary Health",
    "variants": [
      {
        "id": "40105098674225",
        "label": "50 Caplets",
        "url": "https://azoproducts.com/products/azo-cranberry-caplets?variant=40105098674225",
        "image": "https://cdn.shopify.com/s/files/1/0209/0378/8593/files/azo-cran-caps-NOct.webp?v=1788192491",
        "amazonAsin": "B0012JY42I"
      },
      {
        "id": "40115544195121",
        "label": "100 Caplets - 2pk",
        "url": "https://azoproducts.com/products/azo-cranberry-caplets?variant=40115544195121",
        "image": "https://cdn.shopify.com/s/files/1/0209/0378/8593/files/azo-cran-caps-NOct.webp?v=1788192491",
        "amazonAsin": "B0C61VBVJC"
      }
    ]
  },
  "p-dame-arc": {
    "sourceUrl": "https://dame.com/products/arc",
    "verifiedAt": "2026-09-26",
    "familyName": "Dame Arc G-Spot Vibrator",
    "variants": [
      {
        "id": "41519397273783",
        "label": "Plum",
        "url": "https://dame.com/products/arc?variant=41519397273783",
        "image": "https://cdn.shopify.com/s/files/1/1027/2873/files/arc-6-plum.png?v=1776325687",
        "amazonAsin": "B0BG8WG6FG"
      },
      {
        "id": "41519634153655",
        "label": "Ice",
        "url": "https://dame.com/products/arc?variant=41519634153655",
        "image": "https://cdn.shopify.com/s/files/1/1027/2873/files/arc-6-ice.png?v=1776325629",
        "amazonAsin": "B0BG6C8KW4"
      }
    ]
  },
  "p-estroven-mood": {
    "sourceUrl": "https://estroven.com/products/menopause-relief-mood-memory-boost",
    "verifiedAt": "2026-09-26",
    "familyName": "Estroven Menopause Relief Mood Boost",
    "variants": [
      {
        "id": "29388646678598",
        "label": "30",
        "url": "https://estroven.com/products/menopause-relief-mood-memory-boost?variant=29388646678598",
        "image": "https://cdn.shopify.com/s/files/1/0038/4188/4230/products/estroven-mood-boost-front-view.jpg?v=1699478289"
      },
      {
        "id": "39984302227528",
        "label": "60",
        "url": "https://estroven.com/products/menopause-relief-mood-memory-boost?variant=39984302227528",
        "image": "https://cdn.shopify.com/s/files/1/0038/4188/4230/products/estroven-mood-boost-front-view.jpg?v=1699478289"
      }
    ]
  },
  "p-flex-cup": {
    "sourceUrl": "https://flexfits.com/products/flex-cup",
    "verifiedAt": "2026-09-26",
    "familyName": "Flex Cup",
    "variants": [
      {
        "id": "39775383093344",
        "label": "Size 01",
        "url": "https://flexfits.com/products/flex-cup?variant=39775383093344",
        "image": "https://cdn.shopify.com/s/files/1/1097/9960/files/flex-period-cup-with-packaging-and-review.png?v=1763752341",
        "amazonAsin": "B07QD4W7RQ"
      },
      {
        "id": "39775383126112",
        "label": "Size 02",
        "url": "https://flexfits.com/products/flex-cup?variant=39775383126112",
        "image": "/products/packaging/target-75665024.jpg",
        "amazonAsin": "B07QHG6ZY8"
      }
    ]
  },
  "p-flex-disc": {
    "sourceUrl": "https://flexfits.com/products/flex-disc",
    "verifiedAt": "2026-09-26",
    "familyName": "Flex Disc",
    "variants": [
      {
        "id": "42412049825888",
        "label": "12",
        "url": "https://flexfits.com/products/flex-disc?variant=42412049825888",
        "image": "/products/packaging/p-flex-disc.jpg",
        "amazonAsin": "B07QHS3PL8"
      },
      {
        "id": "42412049858656",
        "label": "24",
        "url": "https://flexfits.com/products/flex-disc?variant=42412049858656",
        "amazonAsin": "B0FBTH6RHH"
      }
    ]
  },
  "p-good-kitty-uti-biome-shield": {
    "sourceUrl": "https://goodkittyco.com/products/uti-biome-shield",
    "verifiedAt": "2026-09-26",
    "familyName": "Good Kitty UTI Biome Shield",
    "variants": [
      {
        "id": "51606908174648",
        "label": "60 caps",
        "url": "https://goodkittyco.com/products/uti-biome-shield?variant=51606908174648"
      },
      {
        "id": "51679438537016",
        "label": "120 caps",
        "url": "https://goodkittyco.com/products/uti-biome-shield?variant=51679438537016"
      },
      {
        "id": "51679443026232",
        "label": "180 caps",
        "url": "https://goodkittyco.com/products/uti-biome-shield?variant=51679443026232"
      }
    ]
  },
  "p-hello-disc": {
    "sourceUrl": "https://helloperiod.com/products/hello-disc%E2%84%A2",
    "verifiedAt": "2026-09-26",
    "familyName": "Hello Disc",
    "variants": [
      {
        "id": "50103351836919",
        "label": "Bubblegum",
        "url": "https://helloperiod.com/products/hello-disc%E2%84%A2?variant=50103351836919",
        "image": "https://cdn.shopify.com/s/files/1/0280/3413/8205/files/pink_hello_disc_in_hand.png?v=1783065791",
        "amazonAsin": "B0GCBHWY24"
      },
      {
        "id": "44308103102711",
        "label": "Sea Fog",
        "url": "https://helloperiod.com/products/hello-disc%E2%84%A2?variant=44308103102711",
        "image": "https://cdn.shopify.com/s/files/1/0280/3413/8205/files/hello_period_menstrual_disc_with_loop_tabs.jpg?v=1783065980",
        "amazonAsin": "B09RTMNJLH"
      },
      {
        "id": "44308103135479",
        "label": "Black",
        "url": "https://helloperiod.com/products/hello-disc%E2%84%A2?variant=44308103135479",
        "amazonAsin": "B0GKBK3FS9",
        "image": "https://cdn.shopify.com/s/files/1/0280/3413/8205/files/black_menstrual_disc_by_hello_period.jpg?v=1783065936"
      }
    ]
  },
  "p-inositol-wholesome": {
    "sourceUrl": "https://wholesomestory.com/products/myo-d-chiro-inositol",
    "verifiedAt": "2026-09-26",
    "familyName": "Wholesome Story Myo & D-Chiro Inositol",
    "variants": [
      {
        "id": "35171000287394",
        "label": "360 Capsules (90-Servings)",
        "url": "https://wholesomestory.com/products/myo-d-chiro-inositol?variant=35171000287394",
        "image": "https://cdn.shopify.com/s/files/1/0412/0094/3266/files/Myo_D360ctFrontPanelV.ARev12_25.png?v=1769496959",
        "amazonAsin": "B07YYLM1KZ"
      },
      {
        "id": "35171000254626",
        "label": "120 Capsules (30-Servings)",
        "url": "https://wholesomestory.com/products/myo-d-chiro-inositol?variant=35171000254626",
        "image": "https://cdn.shopify.com/s/files/1/0412/0094/3266/files/Myo_D120ctFrontPanelV.ARev12_25.png?v=1769496959",
        "amazonAsin": "B07HX2DMY8"
      }
    ]
  },
  "p-lansinoh-pads": {
    "sourceUrl": "https://lansinoh.com/products/stay-dry-disposable-nursing-pads",
    "verifiedAt": "2026-09-26",
    "familyName": "Lansinoh Stay Dry Nursing Pads",
    "variants": [
      {
        "id": "28396272058440",
        "label": "100 Pads",
        "url": "https://lansinoh.com/products/stay-dry-disposable-nursing-pads?variant=28396272058440",
        "image": "https://cdn.shopify.com/s/files/1/0054/1989/2808/files/23_ff408736-b8a9-4bf7-a7af-5edd7cf71afb.png?v=1758734582",
        "amazonAsin": "B0070SKP1O"
      },
      {
        "id": "29251765862472",
        "label": "60 Pads",
        "url": "https://lansinoh.com/products/stay-dry-disposable-nursing-pads?variant=29251765862472",
        "image": "https://cdn.shopify.com/s/files/1/0054/1989/2808/files/22_baef2a6a-0889-43bb-913f-9f9aa649a574.jpg?v=1758734582",
        "amazonAsin": "B09VC8TCWW"
      },
      {
        "id": "29251765829704",
        "label": "36 Pads",
        "url": "https://lansinoh.com/products/stay-dry-disposable-nursing-pads?variant=29251765829704",
        "image": "https://cdn.shopify.com/s/files/1/0054/1989/2808/files/21.jpg?v=1758734582",
        "amazonAsin": "B003U3SWEA"
      }
    ]
  },
  "p-lena-cup": {
    "sourceUrl": "https://lenacup.com/products/lena-cup",
    "verifiedAt": "2026-09-26",
    "familyName": "Lena Menstrual Cup",
    "variants": [
      {
        "id": "33551045197",
        "label": "Pink / Small",
        "url": "https://lenacup.com/products/lena-cup?variant=33551045197",
        "image": "https://cdn.shopify.com/s/files/1/1274/0057/files/WhatsApp_Image_2026-07-28_at_16.19.07_45426fb0-4c21-4d7e-a69d-d957c1563bb9.jpg?v=1785341397",
        "amazonAsin": "B00YNYH8F4"
      },
      {
        "id": "33551045581",
        "label": "Pink / Large",
        "url": "https://lenacup.com/products/lena-cup?variant=33551045581",
        "image": "https://cdn.shopify.com/s/files/1/1274/0057/files/WhatsApp_Image_2026-07-28_at_16.19.08_b0d17a7f-7b28-4380-9e54-087c09939d2c.jpg?v=1785341374",
        "amazonAsin": "B00YNYH8EK"
      },
      {
        "id": "33551045325",
        "label": "Purple / Small",
        "url": "https://lenacup.com/products/lena-cup?variant=33551045325",
        "image": "https://cdn.shopify.com/s/files/1/1274/0057/files/Lena_Cup_PUR-S.png?v=1775990773",
        "amazonAsin": "B01JWMWSMY"
      },
      {
        "id": "33551045773",
        "label": "Purple / Large",
        "url": "https://lenacup.com/products/lena-cup?variant=33551045773",
        "image": "https://cdn.shopify.com/s/files/1/1274/0057/files/Lena_Cup_Pur-L.png?v=1775990773",
        "amazonAsin": "B01JWMWSII"
      },
      {
        "id": "33551045517",
        "label": "Turquoise / Small",
        "url": "https://lenacup.com/products/lena-cup?variant=33551045517",
        "image": "https://cdn.shopify.com/s/files/1/1274/0057/files/Lena_Cup_Turquoise_Small_bacf0152-3456-4c0f-a26f-cd434e8341cb.jpg?v=1783007349",
        "amazonAsin": "B01FV0N9BK"
      },
      {
        "id": "33551045965",
        "label": "Turquoise / Large",
        "url": "https://lenacup.com/products/lena-cup?variant=33551045965",
        "image": "https://cdn.shopify.com/s/files/1/1274/0057/files/Lena_Cup_Turquoise_Large_52a7243c-a21f-4b64-a3df-de3810ba13ac.jpg?v=1783007318",
        "amazonAsin": "B01FW9NEGA"
      },
      {
        "id": "32308037386305",
        "label": "Gray / Small",
        "url": "https://lenacup.com/products/lena-cup?variant=32308037386305",
        "image": "https://cdn.shopify.com/s/files/1/1274/0057/files/Lena_Cup_BLK-S_ed1c1f7f-df91-41c0-82cf-bbeec40c8078.png?v=1775990773",
        "amazonAsin": "B08HSLY3M6"
      },
      {
        "id": "32308038402113",
        "label": "Gray / Large",
        "url": "https://lenacup.com/products/lena-cup?variant=32308038402113",
        "image": "https://cdn.shopify.com/s/files/1/1274/0057/files/Lena_Cup_BLK-L_f3ffc915-e8da-42df-a0d4-2d8190b60937.png?v=1775990773",
        "amazonAsin": "B08HW1VFFZ"
      }
    ]
  },
  "p-lim-method-bundle": {
    "sourceUrl": "https://www.limmethod.com/products/the-lim-bundle-2",
    "verifiedAt": "2026-09-26",
    "familyName": "The LiM Bundle",
    "variants": [
      {
        "id": "50286421115168",
        "label": "Shadow Gray",
        "url": "https://www.limmethod.com/products/the-lim-bundle-2?variant=50286421115168",
        "image": "https://cdn.shopify.com/s/files/1/0764/6573/3920/files/lim-bundle-product-image-1-gray_624d3a0a-be10-4cbe-a491-94d6caa283e8.png?v=1750363955"
      },
      {
        "id": "50286421147936",
        "label": "Cobalt Blue",
        "url": "https://www.limmethod.com/products/the-lim-bundle-2?variant=50286421147936",
        "image": "https://cdn.shopify.com/s/files/1/0764/6573/3920/files/lim-bundle-product-image-1-blue_0c6c59a3-681f-4f34-9dfa-847bcddb5382.png?v=1750363944"
      }
    ]
  },
  "p-love-wellness-bloat": {
    "sourceUrl": "https://lovewellness.com/products/bye-bye-bloat",
    "verifiedAt": "2026-09-26",
    "familyName": "Love Wellness Bye Bye Bloat",
    "variants": [
      {
        "id": "42677789524083",
        "label": "Standard",
        "url": "https://lovewellness.com/products/bye-bye-bloat?variant=42677789524083",
        "image": "https://cdn.shopify.com/s/files/1/1288/3849/files/01_LW_PDP_BBB_Silo_d91565b2-159b-4249-8db3-633000ab49bf.jpg?v=1762521813",
        "amazonAsin": "B07TCQS4QJ"
      },
      {
        "id": "42677789556851",
        "label": "Jumbo",
        "url": "https://lovewellness.com/products/bye-bye-bloat?variant=42677789556851",
        "image": "https://cdn.shopify.com/s/files/1/1288/3849/files/01_LW_PDP_BBB_Silo-JUMBO.jpg?v=1765469181"
      }
    ]
  },
  "p-lumma-disc": {
    "sourceUrl": "https://mylumma.com/products/menstrual-disc",
    "verifiedAt": "2026-09-26",
    "familyName": "Lumma Unique Menstrual Disc",
    "variants": [
      {
        "id": "46904675533057",
        "label": "Short / Pink Love",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675533057",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-pinklove-background.webp?v=1762928416"
      },
      {
        "id": "46904675565825",
        "label": "Short / Unicorn",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675565825",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-unicorn-background.webp?v=1762928416"
      },
      {
        "id": "46904675598593",
        "label": "Short / Clear",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675598593",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-clear-background.webp?v=1762928416"
      },
      {
        "id": "46904675631361",
        "label": "Medium / Pink Love",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675631361",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-pinklove-background.webp?v=1762928416"
      },
      {
        "id": "46904675664129",
        "label": "Medium / Unicorn",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675664129",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-unicorn-background.webp?v=1762928416"
      },
      {
        "id": "46904675696897",
        "label": "Medium / Clear",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675696897",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-clear-background.webp?v=1762928416"
      },
      {
        "id": "46904675729665",
        "label": "High / Pink Love",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675729665",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-pinklove-background.webp?v=1762928416"
      },
      {
        "id": "46904675762433",
        "label": "High / Unicorn",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675762433",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-unicorn-background.webp?v=1762928416"
      },
      {
        "id": "46904675795201",
        "label": "High / Clear",
        "url": "https://mylumma.com/products/menstrual-disc?variant=46904675795201",
        "image": "https://cdn.shopify.com/s/files/1/0788/5298/0993/files/bogo-pack-lumma-disc-clear-background.webp?v=1762928416"
      }
    ]
  },
  "p-lunette-cup": {
    "sourceUrl": "https://www.lunette.com/products/menstrual-cup",
    "verifiedAt": "2026-09-26",
    "familyName": "Lunette Menstrual Cup",
    "variants": [
      {
        "id": "33056100646989",
        "label": "1. Light to medium flow",
        "url": "https://www.lunette.com/products/menstrual-cup?variant=33056100646989",
        "image": "https://cdn.shopify.com/s/files/1/1826/3849/files/LUNETTE_Cup_Size_1_Lunette_grey_VIOLET.png?v=1784305836",
        "amazonAsin": "B002MA4SI6"
      },
      {
        "id": "33056100679757",
        "label": "2. Medium to heavy flow",
        "url": "https://www.lunette.com/products/menstrual-cup?variant=33056100679757",
        "image": "https://cdn.shopify.com/s/files/1/1826/3849/files/LUNETTE_Cup_Size_2_Lunette_grey_VIOLET.png?v=1784305836",
        "amazonAsin": "B0054SQ02K"
      }
    ]
  },
  "p-mypelvicbra-classic-plus": {
    "sourceUrl": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus",
    "verifiedAt": "2026-09-26",
    "familyName": "Classic Plus Pelvic Bra®",
    "variants": [
      {
        "id": "43433312157757",
        "label": "XS / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43433312157757"
      },
      {
        "id": "43603903217725",
        "label": "XS / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43603903217725"
      },
      {
        "id": "43433312223293",
        "label": "Small / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43433312223293"
      },
      {
        "id": "43603903250493",
        "label": "Small / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43603903250493"
      },
      {
        "id": "43433312288829",
        "label": "Medium / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43433312288829"
      },
      {
        "id": "43603903283261",
        "label": "Medium / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43603903283261"
      },
      {
        "id": "43433312354365",
        "label": "Large / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43433312354365"
      },
      {
        "id": "43603903316029",
        "label": "Large / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43603903316029"
      },
      {
        "id": "43533744996413",
        "label": "XL / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43533744996413"
      },
      {
        "id": "43603903348797",
        "label": "XL / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43603903348797"
      },
      {
        "id": "43533745029181",
        "label": "XXL / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43533745029181"
      },
      {
        "id": "43603903381565",
        "label": "XXL / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43603903381565"
      },
      {
        "id": "43534242447421",
        "label": "3XL (XXL + 2\" Extenders) / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43534242447421"
      },
      {
        "id": "43603903414333",
        "label": "3XL (XXL + 2\" Extenders) / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43603903414333"
      },
      {
        "id": "43534242480189",
        "label": "4XL (XXL + 4\" Extenders) / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43534242480189"
      },
      {
        "id": "43603903447101",
        "label": "4XL (XXL + 4\" Extenders) / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE-classic-plus?variant=43603903447101"
      }
    ]
  },
  "p-mypelvicbra-classic": {
    "sourceUrl": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE",
    "verifiedAt": "2026-09-26",
    "familyName": "Classic Pelvic Bra",
    "variants": [
      {
        "id": "42741900148797",
        "label": "XS / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE?variant=42741900148797"
      },
      {
        "id": "42741900181565",
        "label": "XS / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE?variant=42741900181565"
      },
      {
        "id": "42741900083261",
        "label": "Small / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE?variant=42741900083261"
      },
      {
        "id": "42741900116029",
        "label": "Small / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE?variant=42741900116029"
      },
      {
        "id": "42741900279869",
        "label": "Medium / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE?variant=42741900279869"
      },
      {
        "id": "42741900312637",
        "label": "Medium / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE?variant=42741900312637"
      },
      {
        "id": "42741900017725",
        "label": "Large / White",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE?variant=42741900017725"
      },
      {
        "id": "42741900050493",
        "label": "Large / Black",
        "url": "https://www.mypelvicbra.shop/products/classic-pelvic-bra%C2%AE?variant=42741900050493"
      }
    ]
  },
  "p-mypelvicbra-sports": {
    "sourceUrl": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE",
    "verifiedAt": "2026-09-26",
    "familyName": "Sports Pelvic Bra®",
    "variants": [
      {
        "id": "42725565202493",
        "label": "XS / White",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=42725565202493"
      },
      {
        "id": "43084634816573",
        "label": "XS / Black",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=43084634816573"
      },
      {
        "id": "42725564907581",
        "label": "Small / White",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=42725564907581"
      },
      {
        "id": "43084634849341",
        "label": "Small / Black",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=43084634849341"
      },
      {
        "id": "42725565300797",
        "label": "Medium / White",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=42725565300797"
      },
      {
        "id": "43084634882109",
        "label": "Medium / Black",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=43084634882109"
      },
      {
        "id": "42725564842045",
        "label": "Large / White",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=42725564842045"
      },
      {
        "id": "43084634914877",
        "label": "Large / Black",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=43084634914877"
      },
      {
        "id": "42725565005885",
        "label": "XL / White",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=42725565005885"
      },
      {
        "id": "43084634947645",
        "label": "XL / Black",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=43084634947645"
      },
      {
        "id": "43059242336317",
        "label": "XXL / White",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=43059242336317"
      },
      {
        "id": "43084634980413",
        "label": "XXL / Black",
        "url": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE?variant=43084634980413"
      }
    ]
  },
  "p-mypelvicbra-waistband-extenders": {
    "sourceUrl": "https://www.mypelvicbra.shop/products/waistband-extenders",
    "verifiedAt": "2026-09-26",
    "familyName": "Pelvic Bra® Waistband Extenders",
    "variants": [
      {
        "id": "42742021881917",
        "label": "S1 — Classic | 2\" Extenders / Black",
        "url": "https://www.mypelvicbra.shop/products/waistband-extenders?variant=42742021881917",
        "image": "https://cdn.shopify.com/s/files/1/0640/1513/8877/files/WaistbandExtenders.jpg?v=1766335110"
      },
      {
        "id": "43235780558909",
        "label": "S1 — Classic | 2\" Extenders / White",
        "url": "https://www.mypelvicbra.shop/products/waistband-extenders?variant=43235780558909"
      },
      {
        "id": "42742022176829",
        "label": "S2 — Classic | 4\" Extenders / Black",
        "url": "https://www.mypelvicbra.shop/products/waistband-extenders?variant=42742022176829",
        "image": "https://cdn.shopify.com/s/files/1/0640/1513/8877/files/WaistbandExtenders_3.jpg?v=1766335110"
      },
      {
        "id": "43235780591677",
        "label": "S2 — Classic | 4\" Extenders / White",
        "url": "https://www.mypelvicbra.shop/products/waistband-extenders?variant=43235780591677"
      },
      {
        "id": "42742028337213",
        "label": "L1 — Classic Plus | 2\" Extenders / Black",
        "url": "https://www.mypelvicbra.shop/products/waistband-extenders?variant=42742028337213",
        "image": "https://cdn.shopify.com/s/files/1/0640/1513/8877/files/WaistbandExtenders_2.jpg?v=1766335110"
      },
      {
        "id": "43235780624445",
        "label": "L1 — Classic Plus | 2\" Extenders / White",
        "url": "https://www.mypelvicbra.shop/products/waistband-extenders?variant=43235780624445"
      },
      {
        "id": "42742028369981",
        "label": "L2 — Classic Plus | 4\" Extenders / Black",
        "url": "https://www.mypelvicbra.shop/products/waistband-extenders?variant=42742028369981"
      },
      {
        "id": "43235780657213",
        "label": "L2 — Classic Plus | 4\" Extenders / White",
        "url": "https://www.mypelvicbra.shop/products/waistband-extenders?variant=43235780657213"
      }
    ]
  },
  "p-natracare-pad": {
    "sourceUrl": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus",
    "verifiedAt": "2026-09-26",
    "familyName": "Natracare Ultra Pads",
    "variants": [
      {
        "id": "48659752354140",
        "label": "Regular / 1 Pack",
        "url": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus?variant=48659752354140",
        "image": "https://cdn.shopify.com/s/files/1/0830/8821/2316/files/natracare-ultra-pads-regular-800.jpg?v=1715939406",
        "amazonAsin": "B000VI3LNE"
      },
      {
        "id": "49098168205660",
        "label": "Regular / 4 Pack",
        "url": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus?variant=49098168205660",
        "image": "https://cdn.shopify.com/s/files/1/0830/8821/2316/files/0782126003058-Icon.jpg?v=1726134616"
      },
      {
        "id": "48659752386908",
        "label": "Super / 1 Pack",
        "url": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus?variant=48659752386908",
        "image": "https://cdn.shopify.com/s/files/1/0830/8821/2316/files/natracare-ultra-pads-super-800.jpg?v=1715938321",
        "amazonAsin": "B000QVDLKO"
      },
      {
        "id": "49098168238428",
        "label": "Super / 4 Pack",
        "url": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus?variant=49098168238428",
        "image": "https://cdn.shopify.com/s/files/1/0830/8821/2316/files/0782126003089-Icon.jpg?v=1726134616"
      },
      {
        "id": "48659752419676",
        "label": "Long / 1 Pack",
        "url": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus?variant=48659752419676",
        "image": "https://cdn.shopify.com/s/files/1/0830/8821/2316/files/natracare-ultra-pads-long-800.jpg?v=1715938292"
      },
      {
        "id": "49098168271196",
        "label": "Long / 4 Pack",
        "url": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus?variant=49098168271196",
        "image": "https://cdn.shopify.com/s/files/1/0830/8821/2316/files/0782126003102-Icon.jpg?v=1726134617"
      },
      {
        "id": "48659752452444",
        "label": "Super Plus / 1 Pack",
        "url": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus?variant=48659752452444",
        "image": "https://cdn.shopify.com/s/files/1/0830/8821/2316/files/natracare-ultra-pads-super-plus-800.jpg?v=1715938262"
      },
      {
        "id": "49098168303964",
        "label": "Super Plus / 4 Pack",
        "url": "https://shop.natracare.com/products/ultra-pads-regular-super-long-plus?variant=49098168303964",
        "image": "https://cdn.shopify.com/s/files/1/0830/8821/2316/files/0782126003119-Icon.jpg?v=1726134617"
      }
    ]
  },
  "p-nixit": {
    "sourceUrl": "https://nixit.com/products/nixit-menstrual-disc",
    "verifiedAt": "2026-09-26",
    "familyName": "Nixit Menstrual Disc",
    "variants": [
      {
        "id": "15856471801928",
        "label": "Teal / Single",
        "url": "https://nixit.com/products/nixit-menstrual-disc?variant=15856471801928",
        "image": "https://cdn.shopify.com/s/files/1/0015/4478/1896/files/website_-_condoms_1.png?v=1770330830",
        "amazonAsin": "B0DGW9R5XR"
      },
      {
        "id": "42370132148317",
        "label": "Teal / 2 Pack",
        "url": "https://nixit.com/products/nixit-menstrual-disc?variant=42370132148317",
        "image": "https://cdn.shopify.com/s/files/1/0015/4478/1896/files/website_-_bundles.png?v=1770816865"
      }
    ]
  },
  "p-oboo-loob-arousal": {
    "sourceUrl": "https://oboo.love/products/loob-arousal",
    "verifiedAt": "2026-09-26",
    "familyName": "Loob Arousal Moisturizer",
    "variants": [
      {
        "id": "45133459390517",
        "label": "4 oz / 120 ml",
        "url": "https://oboo.love/products/loob-arousal?variant=45133459390517",
        "image": "https://cdn.shopify.com/s/files/1/0620/2726/8149/files/1_LoobAOpt.webp?v=1777048741"
      },
      {
        "id": "45133459980341",
        "label": "2 oz / 60 ml",
        "url": "https://oboo.love/products/loob-arousal?variant=45133459980341",
        "image": "https://cdn.shopify.com/s/files/1/0620/2726/8149/files/1_LoobAOpt.webp?v=1777048741"
      }
    ]
  },
  "p-oboo-loob-daily": {
    "sourceUrl": "https://oboo.love/products/loob-daily",
    "verifiedAt": "2026-09-26",
    "familyName": "Loob Daily Moisturizer",
    "variants": [
      {
        "id": "45133448642613",
        "label": "4 oz / 120 ml",
        "url": "https://oboo.love/products/loob-daily?variant=45133448642613",
        "image": "https://cdn.shopify.com/s/files/1/0620/2726/8149/files/LoobDaily1_1_1.webp?v=1776815937"
      },
      {
        "id": "45133461192757",
        "label": "2 oz / 60 ml",
        "url": "https://oboo.love/products/loob-daily?variant=45133461192757",
        "image": "https://cdn.shopify.com/s/files/1/0620/2726/8149/files/LoobDaily1_1_1.webp?v=1776815937"
      }
    ]
  },
  "p-organicup": {
    "sourceUrl": "https://allmatters.com/en-us/products/menstrual-cup",
    "verifiedAt": "2026-09-26",
    "familyName": "OrganiCup",
    "variants": [
      {
        "id": "42702906392788",
        "label": "A",
        "url": "https://allmatters.com/en-us/products/menstrual-cup?variant=42702906392788",
        "amazonAsin": "B071NCXFMG"
      },
      {
        "id": "42702906425556",
        "label": "B",
        "url": "https://allmatters.com/en-us/products/menstrual-cup?variant=42702906425556",
        "amazonAsin": "B072KZM9P3"
      },
      {
        "id": "42702906458324",
        "label": "Mini",
        "url": "https://allmatters.com/en-us/products/menstrual-cup?variant=42702906458324",
        "amazonAsin": "B07SC244TV"
      }
    ]
  },
  "p-period-co-underwear": {
    "sourceUrl": "https://period.co/products/the-bikini",
    "verifiedAt": "2026-09-26",
    "familyName": "The Bikini Period. in Organic Cotton For Heavy Flows",
    "variants": [
      {
        "id": "34035511984187",
        "label": "Black / XS",
        "url": "https://period.co/products/the-bikini?variant=34035511984187",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712",
        "amazonAsin": "B0CLSXCD1K"
      },
      {
        "id": "34035512016955",
        "label": "Black / S",
        "url": "https://period.co/products/the-bikini?variant=34035512016955",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712",
        "amazonAsin": "B0CLSTBLVN"
      },
      {
        "id": "34035512049723",
        "label": "Black / M",
        "url": "https://period.co/products/the-bikini?variant=34035512049723",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712"
      },
      {
        "id": "34035512082491",
        "label": "Black / L",
        "url": "https://period.co/products/the-bikini?variant=34035512082491",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712",
        "amazonAsin": "B0CLSJDG22"
      },
      {
        "id": "34035512115259",
        "label": "Black / XL",
        "url": "https://period.co/products/the-bikini?variant=34035512115259",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712"
      },
      {
        "id": "34035512148027",
        "label": "Black / 2X",
        "url": "https://period.co/products/the-bikini?variant=34035512148027",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712",
        "amazonAsin": "B0CLSGCQHJ"
      },
      {
        "id": "34035512180795",
        "label": "Black / 3X",
        "url": "https://period.co/products/the-bikini?variant=34035512180795",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712"
      },
      {
        "id": "34439908556859",
        "label": "Black / 4X",
        "url": "https://period.co/products/the-bikini?variant=34439908556859",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712"
      },
      {
        "id": "34439908819003",
        "label": "Black / 5X",
        "url": "https://period.co/products/the-bikini?variant=34439908819003",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712"
      },
      {
        "id": "34439909179451",
        "label": "Black / 6X",
        "url": "https://period.co/products/the-bikini?variant=34439909179451",
        "image": "https://cdn.shopify.com/s/files/1/0306/8837/8939/products/20-0928_PERIOD_FLATS_BIKINI_0962_FINAL.jpg?v=1761336712"
      }
    ]
  },
  "p-rael-liners": {
    "sourceUrl": "https://www.getrael.com/products/regular-organic-cotton-liners",
    "verifiedAt": "2026-09-26",
    "familyName": "Rael Regular Organic Cotton Cover Panty Liners",
    "variants": [
      {
        "id": "51779703603565",
        "label": "60 Count",
        "url": "https://www.getrael.com/products/regular-organic-cotton-liners?variant=51779703603565",
        "image": "https://cdn.shopify.com/s/files/1/2246/3213/files/ORGANIC_COTTON_COVER_PANTY_LINERS_RAEL-LN-03_DTC_60COUNT_REGULAR_PACK_FRONT_6f4b0e7e-aa38-482b-8206-02e3ab8fa67f.webp?v=1738800023"
      },
      {
        "id": "51779703636333",
        "label": "40 Count",
        "url": "https://www.getrael.com/products/regular-organic-cotton-liners?variant=51779703636333"
      },
      {
        "id": "51779703669101",
        "label": "20 Count",
        "url": "https://www.getrael.com/products/regular-organic-cotton-liners?variant=51779703669101"
      }
    ]
  },
  "p-rael-organic-pad": {
    "sourceUrl": "https://www.getrael.com/products/large-organic-cotton-pads",
    "verifiedAt": "2026-09-26",
    "familyName": "Rael Large Organic Cotton Cover Pads With Wings",
    "variants": [
      {
        "id": "51779703243117",
        "label": "24 Count",
        "url": "https://www.getrael.com/products/large-organic-cotton-pads?variant=51779703243117",
        "image": "https://cdn.shopify.com/s/files/1/2246/3213/files/ORGANIC_COTTON_COVER_PADS_RAEL-LG-02_DTC__24COUNT_LARGE_PACK_FRONT_9b6b4418-69d7-478b-a992-1bb229f01085.webp?v=1755193727",
        "amazonAsin": "B0771Y7YQ1"
      },
      {
        "id": "51779703275885",
        "label": "14 Count",
        "url": "https://www.getrael.com/products/large-organic-cotton-pads?variant=51779703275885"
      }
    ]
  },
  "p-rituals-prenatal": {
    "sourceUrl": "https://ritual.com/products/essential-prenatal-multivitamin",
    "verifiedAt": "2026-09-26",
    "familyName": "Ritual Prenatal Vitamin",
    "variants": [
      {
        "id": "42291520569438",
        "label": "Citrus",
        "url": "https://ritual.com/products/essential-prenatal-multivitamin?variant=42291520569438",
        "amazonAsin": "B09W363MVD"
      },
      {
        "id": "42291520602206",
        "label": "Mint",
        "url": "https://ritual.com/products/essential-prenatal-multivitamin?variant=42291520602206",
        "amazonAsin": "B0BFGZ8NS2"
      }
    ]
  },
  "p-ruby-cup": {
    "sourceUrl": "https://rubycup.com/products/menstrual-cup",
    "verifiedAt": "2026-09-26",
    "familyName": "Ruby Cup",
    "variants": [
      {
        "id": "39843284418614",
        "label": "Ruby / S",
        "url": "https://rubycup.com/products/menstrual-cup?variant=39843284418614",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/07_Ruby_Cup_image_of_a_red_Ruby_Cup.jpg?v=1765449269"
      },
      {
        "id": "39843284516918",
        "label": "Ruby / M",
        "url": "https://rubycup.com/products/menstrual-cup?variant=39843284516918",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/07_Ruby_Cup_image_of_a_red_Ruby_Cup.jpg?v=1765449269"
      },
      {
        "id": "32718016675894",
        "label": "Black / S",
        "url": "https://rubycup.com/products/menstrual-cup?variant=32718016675894",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/13.png?v=1765449262"
      },
      {
        "id": "32718017101878",
        "label": "Black / M",
        "url": "https://rubycup.com/products/menstrual-cup?variant=32718017101878",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/13.png?v=1765449262"
      },
      {
        "id": "44215155949879",
        "label": "Transparent / S",
        "url": "https://rubycup.com/products/menstrual-cup?variant=44215155949879",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/ruby_clear_medium_78a70d78-23a4-4789-9105-be107c319df3.jpg?v=1765449274"
      },
      {
        "id": "44215155982647",
        "label": "Transparent / M",
        "url": "https://rubycup.com/products/menstrual-cup?variant=44215155982647",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/ruby_clear_medium_78a70d78-23a4-4789-9105-be107c319df3.jpg?v=1765449274"
      },
      {
        "id": "32718016741430",
        "label": "Blue / S",
        "url": "https://rubycup.com/products/menstrual-cup?variant=32718016741430",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/14_191b7deb-8716-492d-8d04-16e663f4887a.png?v=1765449267"
      },
      {
        "id": "32718017167414",
        "label": "Blue / M",
        "url": "https://rubycup.com/products/menstrual-cup?variant=32718017167414",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/14_191b7deb-8716-492d-8d04-16e663f4887a.png?v=1765449267"
      },
      {
        "id": "32718016479286",
        "label": "Purple / S",
        "url": "https://rubycup.com/products/menstrual-cup?variant=32718016479286",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/15_25186c61-adf8-49c7-99d0-d7a96bdcbd25.png?v=1765449269"
      },
      {
        "id": "32718016905270",
        "label": "Purple / M",
        "url": "https://rubycup.com/products/menstrual-cup?variant=32718016905270",
        "image": "https://cdn.shopify.com/s/files/1/0147/2724/9974/files/15_25186c61-adf8-49c7-99d0-d7a96bdcbd25.png?v=1765449269"
      }
    ]
  },
  "p-saalt-cup-steamer": {
    "sourceUrl": "https://saalt.com/products/saalt-steamer",
    "verifiedAt": "2026-09-26",
    "familyName": "Saalt Cup Steamer",
    "variants": [
      {
        "id": "40384758382673",
        "label": "Blue Dusk",
        "url": "https://saalt.com/products/saalt-steamer?variant=40384758382673",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Steamer-PDP-02-Blue-Dusk.jpg?v=1762199384",
        "amazonAsin": "B0CGX2Y8WM"
      },
      {
        "id": "40384758317137",
        "label": "Arctic Mist",
        "url": "https://saalt.com/products/saalt-steamer?variant=40384758317137",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Steamer-PDP-03-Arctic-Mist.jpg?v=1725669379",
        "amazonAsin": "B0CGX1MGR8"
      },
      {
        "id": "40384758349905",
        "label": "Rose Quartz",
        "url": "https://saalt.com/products/saalt-steamer?variant=40384758349905",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Steamer-PDP-01-Rose-Quartz.jpg?v=1725669379",
        "amazonAsin": "B0CGWZRXG5"
      }
    ]
  },
  "p-saalt-cup": {
    "sourceUrl": "https://saalt.com/products/saalt-cup",
    "verifiedAt": "2026-09-26",
    "familyName": "Saalt Menstrual Cup",
    "variants": [
      {
        "id": "32616289566801",
        "label": "Seafoam Green / Regular",
        "url": "https://saalt.com/products/saalt-cup?variant=32616289566801",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Cup-PDP-No-Bag-Seafoam-Green-Regular_01.png?v=1776187271"
      },
      {
        "id": "32616289042513",
        "label": "Seafoam Green / Small",
        "url": "https://saalt.com/products/saalt-cup?variant=32616289042513",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Cup-PDP-No-Bag-Seafoam-Green-Small_02.jpg?v=1776187271"
      },
      {
        "id": "32014539653201",
        "label": "Himalayan Pink / Regular",
        "url": "https://saalt.com/products/saalt-cup?variant=32014539653201",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Cup-PDP-No-Bag-Himalayan-Pink-Reg_01.jpg?v=1776187271"
      },
      {
        "id": "32014576418897",
        "label": "Himalayan Pink / Small",
        "url": "https://saalt.com/products/saalt-cup?variant=32014576418897",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Cup-PDP-No-Bag-Himalayan-Pink-Small_01.png?v=1776187271",
        "amazonAsin": "B079DYK334"
      },
      {
        "id": "32014539620433",
        "label": "Ocean Blue / Regular",
        "url": "https://saalt.com/products/saalt-cup?variant=32014539620433",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Cup-PDP-No-Bag-Ocean-Blue-Regular_01.png?v=1776187271",
        "amazonAsin": "B079DVXSP8"
      },
      {
        "id": "32014576386129",
        "label": "Ocean Blue / Small",
        "url": "https://saalt.com/products/saalt-cup?variant=32014576386129",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Cup-PDP-No-Bag-Ocean-Blue-Small_02.jpg?v=1776187271"
      }
    ]
  },
  "p-saalt-disc": {
    "sourceUrl": "https://saalt.com/products/saalt-disc",
    "verifiedAt": "2026-09-26",
    "familyName": "Saalt Menstrual Disc",
    "variants": [
      {
        "id": "39701604106321",
        "label": "Coastal Blue (Regular)",
        "url": "https://saalt.com/products/saalt-disc?variant=39701604106321",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Disc-PDP-Coastal-Blue-01_01.jpg?v=1775642489",
        "amazonAsin": "B0B13WT3KV"
      },
      {
        "id": "39701604171857",
        "label": "Sunset Coral (Small)",
        "url": "https://saalt.com/products/saalt-disc?variant=39701604171857",
        "image": "https://cdn.shopify.com/s/files/1/2705/9430/files/Saalt-Disc-PDP-Sunset-Coral-01_02.jpg?v=1775642489",
        "amazonAsin": "B0B13XG62P"
      }
    ]
  },
  "p-silverette-cups": {
    "sourceUrl": "https://silveretteusa.com/products/silverette-nursing-cups",
    "verifiedAt": "2026-09-26",
    "familyName": "Silverette Nursing Cups",
    "variants": [
      {
        "id": "40049460641897",
        "label": "S / No O Feel",
        "url": "https://silveretteusa.com/products/silverette-nursing-cups?variant=40049460641897",
        "image": "https://cdn.shopify.com/s/files/1/0403/8465/files/Design.jpg?v=1777454452",
        "amazonAsin": "B00D4MWKNQ"
      },
      {
        "id": "40106524606569",
        "label": "S / Add O Feel",
        "url": "https://silveretteusa.com/products/silverette-nursing-cups?variant=40106524606569",
        "amazonAsin": "B0B4H75CJZ"
      },
      {
        "id": "40049460707433",
        "label": "M / No O Feel",
        "url": "https://silveretteusa.com/products/silverette-nursing-cups?variant=40049460707433",
        "image": "https://cdn.shopify.com/s/files/1/0403/8465/files/Medium.jpg?v=1777454452",
        "amazonAsin": "B07XGC8RBB"
      },
      {
        "id": "40106524704873",
        "label": "M / Add O Feel",
        "url": "https://silveretteusa.com/products/silverette-nursing-cups?variant=40106524704873",
        "amazonAsin": "B0B4H6GXCW"
      },
      {
        "id": "43154864472169",
        "label": "L / Add O Feel",
        "url": "https://silveretteusa.com/products/silverette-nursing-cups?variant=43154864472169",
        "amazonAsin": "B0GFX7239Z"
      },
      {
        "id": "43154864701545",
        "label": "L / No O Feel",
        "url": "https://silveretteusa.com/products/silverette-nursing-cups?variant=43154864701545",
        "amazonAsin": "B0FTGGL64M"
      }
    ]
  },
  "p-spearmint-pcos": {
    "sourceUrl": "https://www.traditionalmedicinals.com/products/spearmint-tea",
    "verifiedAt": "2026-09-26",
    "familyName": "Traditional Medicinals Organic Spearmint Tea",
    "variants": [
      {
        "id": "42304109510837",
        "label": "1 box (16 tea bags)",
        "url": "https://www.traditionalmedicinals.com/products/spearmint-tea?variant=42304109510837",
        "image": "https://cdn.shopify.com/s/files/1/0506/7037/0997/files/Spearmint_3D_Front_Facing-P103484-02.png?v=1761600246"
      },
      {
        "id": "42304109576373",
        "label": "3-Pack (3 x 16 tea bags)",
        "url": "https://www.traditionalmedicinals.com/products/spearmint-tea?variant=42304109576373",
        "image": "https://cdn.shopify.com/s/files/1/0506/7037/0997/files/Spearmint-3pack_2000x2000_c6835c4a-c9d5-40db-bbc4-3cd33d51f7b9.jpg?v=1693261445",
        "amazonAsin": "B09CFLYXZL"
      },
      {
        "id": "42304109609141",
        "label": "6-Pack (6 x 16 tea bags)",
        "url": "https://www.traditionalmedicinals.com/products/spearmint-tea?variant=42304109609141",
        "image": "https://cdn.shopify.com/s/files/1/0506/7037/0997/files/Spearmint_6pack_2000x2000_5b9cef02-aabb-4c0f-af51-b744859bc98e.jpg?v=1761600246",
        "amazonAsin": "B000EJPDMC"
      }
    ]
  },
  "p-veeda-pad": {
    "sourceUrl": "https://www.veedausa.com/products/pads",
    "verifiedAt": "2026-09-26",
    "familyName": "Veeda Natural Cotton Ultra-Thin Pads With Wings",
    "variants": [
      {
        "id": "1148173689",
        "label": "14 Count",
        "url": "https://www.veedausa.com/products/pads?variant=1148173689",
        "image": "https://cdn.shopify.com/s/files/1/0394/7497/products/thumbnail_dae04116-e126-4d9c-9ea5-2b6e851c9620.png?v=1626101539",
        "amazonAsin": "B0HJ6MG534"
      },
      {
        "id": "8716363858019",
        "label": "42 Count",
        "url": "https://www.veedausa.com/products/pads?variant=8716363858019",
        "image": "https://cdn.shopify.com/s/files/1/0394/7497/products/thumbnail_32c14e67-cb7f-44ef-a04d-94a38d301c4f.png?v=1626101539",
        "amazonAsin": "B0HJSPVWMF"
      }
    ]
  },
  "p-vitex": {
    "sourceUrl": "https://www.gaiaherbs.com/collections/women/products/vitex-berry",
    "verifiedAt": "2026-09-26",
    "familyName": "Gaia Herbs Vitex Berry (Chasteberry)",
    "variants": [
      {
        "id": "20669342449775",
        "label": "60 ct",
        "url": "https://www.gaiaherbs.com/collections/women/products/vitex-berry?variant=20669342449775",
        "image": "https://cdn.shopify.com/s/files/1/0058/0252/4783/files/Gaia-Herbs-Vitex-Berry_LAE14060_201_PDP_medium_a92caced-37bf-44c9-8867-45588c4e7cb7.png?v=1771958409",
        "amazonAsin": "B003VT3YP0"
      },
      {
        "id": "31067684896904",
        "label": "120 ct",
        "url": "https://www.gaiaherbs.com/collections/women/products/vitex-berry?variant=31067684896904",
        "image": "https://cdn.shopify.com/s/files/1/0058/0252/4783/files/Gaia-Herbs-Vitex-Berry_LAE14120_201_PDP_medium_e5e0d44b-3a8d-4912-abfb-f3f9b290a525.png?v=1763130236",
        "amazonAsin": "B07YLKKSGX"
      },
      {
        "id": "41289579921544",
        "label": "180 ct",
        "url": "https://www.gaiaherbs.com/collections/women/products/vitex-berry?variant=41289579921544",
        "image": "https://cdn.shopify.com/s/files/1/0058/0252/4783/files/Gaia-Herbs-Vitex-Berry_LAE14180_201_PDP_medium_7b5b35f5-07b8-4b4a-9527-17e17e954ba8.png?v=1763130236",
        "amazonAsin": "B0BRTBBK5K"
      }
    ]
  },
  "p-winx-pregnancy-tests": {
    "sourceUrl": "https://hellowinx.com/products/pregnancy-tests",
    "verifiedAt": "2026-09-26",
    "familyName": "Winx Health Early Pregnancy Tests",
    "variants": [
      {
        "id": "33032204320811",
        "label": "2 tests",
        "url": "https://hellowinx.com/products/pregnancy-tests?variant=33032204320811"
      },
      {
        "id": "40043200675883",
        "label": "10 tests",
        "url": "https://hellowinx.com/products/pregnancy-tests?variant=40043200675883"
      }
    ]
  },
  "p-cora-organic-pads": {
    "sourceUrl": "https://www.target.com/p/-/A-76155164",
    "verifiedAt": "2026-09-26",
    "familyName": "Cora Organic Cotton Pads",
    "defaultVariantId": "target-76155164",
    "image": "/products/packaging/cora-76155164.jpg",
    "variants": [
      {
        "id": "target-76155164",
        "label": "Regular — 32 count",
        "url": "https://www.target.com/p/-/A-76155164",
        "image": "/products/packaging/cora-76155164.jpg",
        "amazonAsin": "B07XR7DVL4"
      },
      {
        "id": "target-90569336",
        "label": "Super — 30 count",
        "url": "https://www.target.com/p/-/A-90569336",
        "image": "/products/packaging/cora-90569336.jpg",
        "amazonAsin": "B08288RTFX"
      },
      {
        "id": "target-76155166",
        "label": "Overnight — 28 count",
        "url": "https://www.target.com/p/-/A-76155166",
        "image": "/products/packaging/cora-76155166.jpg",
        "amazonAsin": "B07XL578S2"
      },
      {
        "id": "target-93261793",
        "label": "Extra Heavy Overnight — 20 count",
        "url": "https://www.target.com/p/-/A-93261793",
        "image": "/products/packaging/cora-93261793.jpg",
        "amazonAsin": "B0DH6S25DP"
      }
    ]
  },
  "p-cora-overnight": {
    "sourceUrl": "https://www.target.com/p/-/A-76155166",
    "verifiedAt": "2026-09-26",
    "familyName": "Cora Organic Cotton Pads",
    "defaultVariantId": "target-76155166",
    "image": "/products/packaging/cora-76155166.jpg",
    "variants": [
      {
        "id": "target-76155164",
        "label": "Regular — 32 count",
        "url": "https://www.target.com/p/-/A-76155164",
        "image": "/products/packaging/cora-76155164.jpg",
        "amazonAsin": "B07XR7DVL4"
      },
      {
        "id": "target-90569336",
        "label": "Super — 30 count",
        "url": "https://www.target.com/p/-/A-90569336",
        "image": "/products/packaging/cora-90569336.jpg",
        "amazonAsin": "B08288RTFX"
      },
      {
        "id": "target-76155166",
        "label": "Overnight — 28 count",
        "url": "https://www.target.com/p/-/A-76155166",
        "image": "/products/packaging/cora-76155166.jpg",
        "amazonAsin": "B07XL578S2"
      },
      {
        "id": "target-93261793",
        "label": "Extra Heavy Overnight — 20 count",
        "url": "https://www.target.com/p/-/A-93261793",
        "image": "/products/packaging/cora-93261793.jpg",
        "amazonAsin": "B0DH6S25DP"
      }
    ]
  },
  "p-cora-organic-tampons": {
    "sourceUrl": "https://www.target.com/p/-/A-82032071",
    "verifiedAt": "2026-09-26",
    "familyName": "Cora Organic Cotton Tampons",
    "defaultVariantId": "target-82032071",
    "image": "/products/packaging/cora-82032071.jpg",
    "variants": [
      {
        "id": "target-82032071",
        "label": "Regular — 32 count",
        "url": "https://www.target.com/p/-/A-82032071",
        "image": "/products/packaging/cora-82032071.jpg",
        "amazonAsin": "B06XKF4RMW"
      },
      {
        "id": "target-53062312",
        "label": "Regular / Super — 32 count",
        "url": "https://www.target.com/p/-/A-53062312",
        "image": "/products/packaging/cora-53062312.jpg",
        "amazonAsin": "B06ZYRXLNV"
      },
      {
        "id": "target-75665033",
        "label": "Light / Regular — 32 count",
        "url": "https://www.target.com/p/-/A-75665033",
        "image": "/products/packaging/cora-75665033.jpg",
        "amazonAsin": "B0742LBKKS"
      }
    ]
  },
  "p-diva-cup": {
    "sourceUrl": "https://shopdiva.com/collections/diva-cup-series",
    "verifiedAt": "2026-09-26",
    "familyName": "DIVA Menstrual Cup",
    "image": "/products/packaging/diva-1.png",
    "variants": [
      {
        "id": "40325944410193",
        "label": "Model 0",
        "url": "https://shopdiva.com/products/diva-cup-model-0?variant=40325944410193",
        "image": "/products/packaging/diva-0.png",
        "amazonAsin": "B08TLT6BF7"
      },
      {
        "id": "40325946015825",
        "label": "Model 1",
        "url": "https://shopdiva.com/products/diva-cup-model-1?variant=40325946015825",
        "image": "/products/packaging/diva-1.png",
        "amazonAsin": "B08TLJPR71"
      },
      {
        "id": "40325949063249",
        "label": "Model 2",
        "url": "https://shopdiva.com/products/diva-cup-model-2?variant=40325949063249",
        "image": "/products/packaging/diva-2.png",
        "amazonAsin": "B08TLMWZB4"
      }
    ]
  },
  "p-lava-lube": {
    "sourceUrl": "https://mylavalube.com/products/personal-lubricant",
    "verifiedAt": "2026-11-23",
    "familyName": "Lava Lube",
    "defaultVariantId": "44206281982124",
    "variants": [
      {
        "id": "44206281982124",
        "label": "4 oz bottle",
        "priceLabel": "$29.99",
        "url": "https://mylavalube.com/products/personal-lubricant?variant=44206281982124",
        "image": "/products/lava/lava-lube-bottle.webp"
      },
      {
        "id": "47260369813676",
        "label": "2-pack (two 4 oz bottles)",
        "priceLabel": "$54.99",
        "url": "https://mylavalube.com/products/lava-lube-2-pack?variant=47260369813676",
        "image": "/products/lava/lava-lube-2-pack.webp"
      }
    ]
  }
};

export function applyProductVariants(product) {
  const base = PRODUCT_VARIANTS[product?.id];
  const added = PRODUCT_VARIANTS_NOV2026[product?.id];
  const options = base && added ? { ...base, variants: [...base.variants, ...added.variants] } : (base || added);
  if (!options) return product;
  return {
    ...product,
    ...(options.image ? { image: options.image } : {}),
    variantFamilyName: options.familyName,
    variantSourceUrl: options.sourceUrl,
    variantsVerifiedAt: options.verifiedAt,
    defaultVariantId: options.defaultVariantId || '',
    variants: options.variants,
  };
}
