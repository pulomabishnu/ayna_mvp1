// Gap-filling research from the Nov 16 2026 catalog pass (founder request: every product
// researched). Same shape as PRODUCT_RESEARCH; merged in researchLoader.js so it only fills
// a field that neither the team nor productResearch.js already has. Every URL was opened by
// the researcher; studies were read as abstracts (OpenAlex / Europe PMC / NCBI).
export const PRODUCT_RESEARCH_NOV16 = {
 "d-twentyeight-health-birth-control-emergency-contr": {
  "whoItsFor": [
   "People who want the pill, patch, ring or shot prescribed online and delivered, with $0 copay on many insurance plans or from $16/pack without insurance",
   "Anyone who wants a morning-after pill (Ella or Plan B type) added to a birth control delivery",
   "People who also want online urgent-care prescriptions for UTI, BV, yeast infection or herpes",
   "Not the pick if you need STI protection: FDA says the pill, patch, ring and shot do not protect against STIs, and a provider only prescribes if you are eligible after the medical questionnaire"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31977782/",
    "label": "DeNicola 2020, Obstetrics & Gynecology",
    "summary": "systematic review of 47 studies (31,967 participants); telehealth improved contraception continuation and medication-abortion access, with outcomes similar to in-person care. Not specific to Twentyeight Health; no formal evidence grade and few studies for some outcomes."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/consumers/womens-health-topics/birth-control",
    "label": "FDA: Birth Control",
    "summary": "Typical-use pregnancy rates per 100 women a year are about 7 for the pill, patch and ring and up to 4 for the shot. Tell your provider if you smoke or have a history of blood clots, stroke, heart disease, migraines or breast cancer. The pill, patch, ring and shot do not protect against STIs."
   }
  ]
 },
 "p-kindra-condoms-dame-ultra-thin-condoms-sold-by-kindra": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/15356939/",
    "label": "Holmes 2004, Bulletin of the WHO",
    "summary": "review building on a 2000 NIH expert panel; condoms are effective against HIV and reduce gonorrhoea risk, and later prospective studies linked condom use to protection against chlamydia, HSV-2 and syphilis. No protection against genital HPV was shown. A review of observational studies, not a trial of this brand."
   }
  ],
  "ingredientScience": [
   {
    "name": "Natural rubber latex",
    "text": "Physical barrier that blocks semen and genital fluids. CDC says lab studies show latex is an effective barrier even to very small STD pathogens, and consistent correct use is highly effective against HIV, though it lowers rather than removes risk. FDA lists a typical-use pregnancy rate of 13 per 100 women a year for male condoms.",
    "citations": [
     {
      "url": "https://www.cdc.gov/condom-use/index.html",
      "label": "cdc.gov"
     }
    ]
   },
   {
    "name": "Silicone-based lubricant (pre-applied)",
    "text": "Reduces friction; compatible with latex. ACOG says to use only water-based or silicone lubricants with latex condoms, because oil-based products weaken latex and raise breakage risk.",
    "citations": [
     {
      "url": "https://www.acog.org/womens-health/faqs/barrier-methods-of-birth-control-spermicide-condom-sponge-diaphragm-and-cervical-cap",
      "label": "acog.org"
     }
    ]
   }
  ]
 },
 "p-beurer-menstrual-relief-em50-tens-heat-sold-outside-the-us-as-em-50": {
  "ingredientScience": [
   {
    "name": "TENS (100 Hz, 15 intensity levels)",
    "text": "Mild electrical pulses through the skin that interrupt pain signals. A 2026 meta-analysis of 13 RCTs (779 women) found TENS lowered period-pain scores and reduced ibuprofen use; another 2026 review rated the certainty as low because of very high heterogeneity.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41790650/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Heat (43 C / 109 F)",
    "text": "Warms the lower belly to ease cramping. A 2026 meta-analysis of 57 RCTs (5,359 women) found heat likely reduces period pain versus no treatment, about as well as NSAIDs with fewer side effects.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-cora-the-simply-soothing-heat-patch": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22913409/",
    "label": "Navabi Rigi 2012, BMC Women's Health",
    "summary": "RCT in 147 students (18-30) with primary dysmenorrhea; an iron-chip heat patch gave pain relief comparable to ibuprofen. Single trial, different patch brand."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
    "label": "Yuan 2026, Frontiers in Medicine",
    "summary": "systematic review and meta-analysis of 57 RCTs (5,359 women); heat likely reduces period pain versus no treatment and is comparable to or slightly better than NSAIDs with fewer adverse effects (8 RCTs, RR 0.30). Mixed heat methods, not this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30389956/",
    "label": "Jo 2018, Scientific Reports",
    "summary": "systematic review and meta-analysis of 6 RCTs; heat beat unheated placebo and analgesics for period pain, but the trials were few and small."
   }
  ],
  "ingredientScience": [
   {
    "name": "Iron powder heat activators (with vermiculite, activated carbon, salt, water)",
    "text": "Air-activated mix that produces steady heat once the pouch is opened. An RCT of 147 students found an iron-chip heat patch relieved period pain about as well as ibuprofen; heat on the lower belly is first-line self-care per NHS.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/22913409/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-istim-s1-wireless-tens-unit-for-menstrual-relief-and-back-pain-relie": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41790650/",
    "label": "Ahmed 2026, Medicine",
    "summary": "systematic review and meta-analysis of 13 RCTs (779 patients); TENS reduced period-pain scores (MD -1.97), prolonged relief and cut ibuprofen use. No certainty rating in the abstract; not this device."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42568115/",
    "label": "Wulf 2026, Pain Management",
    "summary": "systematic review and meta-analysis of 8 studies; TENS reduced period pain regardless of pad placement with no serious adverse events, but heterogeneity was very high (I2 94%) and GRADE certainty low."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
    "label": "Yuan 2026, Frontiers in Medicine",
    "summary": "meta-analysis of 57 RCTs (5,359 women); heat likely reduces period pain and is comparable to NSAIDs. Supports the heat function only."
   }
  ],
  "ingredientScience": [
   {
    "name": "TENS (100 Hz, 15 intensity levels)",
    "text": "Mild electrical pulses through the skin that interrupt pain signals. A 2026 meta-analysis of 13 RCTs found TENS lowered period pain and ibuprofen use; NHS lists TENS as an option for period pain.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41790650/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Heat function",
    "text": "Warms the lower belly to ease cramping. A 2026 meta-analysis of 57 RCTs found heat likely reduces period pain versus no treatment. The brand does not state the temperature.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-nomisk-maia-for-periods": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
    "label": "Yuan 2026, Frontiers in Medicine",
    "summary": "meta-analysis of 57 RCTs (5,359 women); heat likely reduces period pain versus no treatment and is comparable to NSAIDs. Supports the heat; no trial tested this belt or its massage mode."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30654775/",
    "label": "Armour 2019, BMC Complementary and Alternative Medicine",
    "summary": "meta-analysis of 23 trials (~2,302 women); self-delivered heat, exercise and acupressure reduced period symptoms versus control, but effect sizes varied, CIs were wide and risk of bias was often unclear."
   }
  ],
  "ingredientScience": [
   {
    "name": "Heat (up to 55 C)",
    "text": "Warms the lower belly or back to ease cramping. A 2026 meta-analysis of 57 RCTs found heat likely reduces period pain versus no treatment; MedlinePlus advises a heating pad on the lower belly but not falling asleep with it on.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Massage (vibration modes)",
    "text": "Gentle massage over the belly or back. NHS and MedlinePlus say gently massaging the belly and back may help period pain; no study of this device's massage was found.",
    "citations": [
     {
      "url": "https://www.nhs.uk/conditions/period-pain/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-obws-woman-cycle-tea-hormonal-balance-herbal-blend": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26177393/",
    "label": "Daily 2015, Pain Medicine",
    "summary": "systematic review and meta-analysis of 7 RCTs; 4 placebo-controlled trials of 750-2000 mg ginger powder in the first 3-4 days of the period reduced pain scores. Small number of trials; capsule doses, not tea."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32603204/",
    "label": "Xu 2020, Journal of International Medical Research",
    "summary": "meta-analysis of 9 RCTs (647 patients); cinnamon, fennel and ginger each reduced period-pain intensity versus placebo or control. Supplement forms; does not show a tea blend works."
   }
  ]
 },
 "p-pixie-cup-pulse-relief-device-pixie-pulse-tens-unit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41790650/",
    "label": "Ahmed 2026, Medicine",
    "summary": "systematic review and meta-analysis of 13 RCTs (779 patients); TENS reduced period-pain scores (MD -1.97), prolonged relief and cut ibuprofen use. No certainty rating in the abstract; not this device."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42568115/",
    "label": "Wulf 2026, Pain Management",
    "summary": "systematic review and meta-analysis of 8 studies; TENS reduced period pain with no serious adverse events, but heterogeneity was very high (I2 94%) and GRADE certainty low."
   }
  ],
  "ingredientScience": [
   {
    "name": "TENS (electrical nerve stimulation via gel pads)",
    "text": "Mild electrical pulses that interrupt pain signals from the belly or lower back. A 2026 meta-analysis of 13 RCTs found TENS lowered period pain and ibuprofen use, though another review rated certainty low. openFDA shows the Pixie Pulse 510(k) K241365 (substantially equivalent, 2024-08-12).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41790650/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-popmask-big-hug-self-heating-patches": {
  "whoItsFor": [
   "People who want drug-free heat for period cramps without a bulky heating pad",
   "Anyone who needs long-lasting warmth on the go: the brand says up to 12 hours on the belly or back",
   "Not the pick if you want to stick it on bare skin: the brand says it goes on clothing or underwear, never directly on skin"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22913409/",
    "label": "Navabi Rigi 2012, BMC Women's Health",
    "summary": "RCT in 147 students (18-30) with primary dysmenorrhea; an iron-chip heat patch gave pain relief comparable to ibuprofen. Single trial, different patch brand."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
    "label": "Yuan 2026, Frontiers in Medicine",
    "summary": "meta-analysis of 57 RCTs (5,359 women); heat likely reduces period pain versus no treatment and is comparable to or slightly better than NSAIDs with fewer adverse effects. Mixed heat methods."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/period-pain/",
    "label": "NHS: Period pain",
    "summary": "Heat on the tummy, gentle massage, light exercise and painkillers can ease period pain. See a GP if pain stops usual activities, gets worse, or comes with bleeding between periods or pain during sex; endometriosis and adenomyosis can cause painful periods."
   },
   {
    "url": "https://medlineplus.gov/ency/article/003150.htm",
    "label": "MedlinePlus: Painful menstrual periods",
    "summary": "Home care includes a heating pad on the lower belly (don't fall asleep with it on), light massage, exercise and warm drinks. Call a provider if pain is sudden or severe, comes with fever, or isn't better after 3 months of treatment."
   }
  ],
  "ingredientScience": [
   {
    "name": "Iron powder (with water, vermiculite, activated carbon, salt)",
    "text": "Air-activated mix that produces steady heat once the pouch is opened. An RCT of 147 students found an iron-chip heat patch relieved period pain about as well as ibuprofen; heat on the lower belly is first-line self-care per NHS.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/22913409/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-portable-heating": {
  "ingredientScience": [
   {
    "name": "Electric heating element (3 settings, 104-149 F per Comfytemp US listing)",
    "text": "Rechargeable wearable heat on the lower belly or back. A 2026 meta-analysis of 57 RCTs found heat likely reduces period pain versus no treatment, comparable to NSAIDs; NHS lists a heat pad as self-care for period pain.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-rael-extra-coverage-heating-patch": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22913409/",
    "label": "Navabi Rigi 2012, BMC Women's Health",
    "summary": "RCT in 147 students (18-30) with primary dysmenorrhea; an iron-chip heat patch gave pain relief comparable to ibuprofen. Single trial, different patch brand."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41657584/",
    "label": "Yuan 2026, Frontiers in Medicine",
    "summary": "meta-analysis of 57 RCTs (5,359 women); heat likely reduces period pain versus no treatment and is comparable to or slightly better than NSAIDs with fewer adverse effects. Mixed heat methods."
   }
  ],
  "ingredientScience": [
   {
    "name": "Iron (with activated charcoal, vermiculite, sodium chloride, water)",
    "text": "Air-activated mix that produces steady heat. An RCT of 147 students found an iron-chip heat patch relieved period pain about as well as ibuprofen; heat on the lower belly is first-line self-care per NHS.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/22913409/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-rael-pain-relief-roll-on-for-cramps": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29524352/",
    "label": "Pergolizzi 2018, Journal of Clinical Pharmacy and Therapeutics",
    "summary": "narrative review of 31 reports; menthol activates TRPM8 cold receptors and acts as a counter-irritant in topical pain products. Not a systematic review and not about period cramps; no published trial of this roll-on was found."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36277488/",
    "label": "Li 2022, Frontiers in Molecular Neuroscience",
    "summary": "narrative review of menthol's pain mechanisms and clinical trials in musculoskeletal, neuropathic and postoperative pain; high concentrations can cause cold hypersensitivity. No pooled data and nothing specific to dysmenorrhea."
   }
  ]
 },
 "p-sootheher-elaris-pod": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/treatments/15840-transcutaneous-electrical-nerve-stimulation-tens",
    "label": "Cleveland Clinic: TENS",
    "summary": "Explains how TENS may block pain signals and raise endorphins, lists chronic pelvic pain among uses, and lists who should not use it (pregnancy, pacemaker or implanted device, epilepsy, heart disease, DVT, bleeding disorders) plus possible adhesive skin reactions."
   },
   {
    "url": "https://www.nhs.uk/conditions/period-pain/",
    "label": "NHS: Period pain",
    "summary": "Self-help is heat, massage, gentle exercise and painkillers; NHS lists TENS as an option a GP may suggest for severe period pain, and says to see a GP if periods get more painful, heavier or irregular."
   }
  ]
 },
 "p-sootheher-gel-pad-refills": {
  "warnings": [
   "Brand: the Elaris Pod these pads are used with is not suitable if you are pregnant, have a pacemaker, have epilepsy, or have a heart rhythm condition.",
   "Pads have an adhesive that can cause an allergic skin reaction; stop and contact a provider for a rash or itchy skin (Cleveland Clinic).",
   "Do not place TENS pads on broken or infected skin, numb areas, or the neck, head or genitals (Cleveland Clinic).",
   "Safety source: https://my.clevelandclinic.org/health/treatments/15840-transcutaneous-electrical-nerve-stimulation-tens"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42568115/",
    "label": "de Oliveira Wulf 2026, Pain Management",
    "summary": "systematic review and meta-analysis of TENS trials for primary dysmenorrhea; TENS reduced pain intensity (SMD -1.85 in the registered dataset version) regardless of electrode placement, but heterogeneity was very high (I2 94%) and GRADE certainty was low; adverse events likely underreported. Evidence is for TENS in general, not this device."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/treatments/15840-transcutaneous-electrical-nerve-stimulation-tens",
    "label": "Cleveland Clinic: TENS",
    "summary": "TENS pads have an adhesive backing placed over the painful area; possible side effects include allergic reaction to the adhesive, prickling and rare electrode burns."
   },
   {
    "url": "https://www.nhs.uk/conditions/period-pain/",
    "label": "NHS: Period pain",
    "summary": "NHS lists TENS as an option a GP may suggest for severe period pain, alongside heat, massage and gentle exercise as self-help."
   }
  ]
 },
 "p-tens-7000-heat-tens-machine-for-menstrual-pain": {
  "ingredientScience": [
   {
    "name": "TENS electrical stimulation (100 Hz, 100 µs)",
    "text": "Mild electrical pulses through skin pads to dampen pain signals. Cleveland Clinic says TENS may block pain signals and boost the body's own pain-relieving chemicals. A 2026 meta-analysis found TENS reduced period pain, but certainty was low and results varied a lot between trials.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/42568115/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Built-in heat",
    "text": "Warms the belly or lower back to relax muscles. Cleveland Clinic says heat increases blood flow and relaxes tight muscles, and heat on the lower belly or back can ease cramps. A 2026 meta-analysis of 57 RCTs found heat likely reduces period pain, comparable to NSAIDs with fewer side effects.",
    "citations": [
     {
      "url": "https://health.clevelandclinic.org/should-you-use-ice-or-heat-for-pain-infographic/",
      "label": "health.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-the-tea-spot-cramp-comfort-organic": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33182553/",
    "label": "Lee 2020, Nutrients",
    "summary": "systematic review and meta-analysis of 12 RCTs on fennel (one of 8 herbs in this tea) for period pain; fennel beat placebo and was similar to conventional drugs, but risk of bias was moderate, heterogeneity high, and small positive studies suggest publication bias. Fennel extracts/capsules, not this tea."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27000311/",
    "label": "Pattanittum 2016, Cochrane",
    "summary": "systematic review of 27 RCTs (about 3,101 women) on herbal and dietary supplements for period pain; evidence was low or very low quality and there is no high-quality support for any supplement. None of the trials tested this blend."
   }
  ]
 },
 "p-thermacare": {
  "ingredientScience": [
   {
    "name": "Iron heat cells (about 2 g iron per cell, per label)",
    "text": "Self-heating cells that warm up after the pouch is opened and give up to 8 hours of low-level heat. The label says it provides heat therapy for temporary relief of minor menstrual cramp pain. An RCT of an iron-chip heat patch (n=147) found pain relief comparable to ibuprofen, and a 2026 meta-analysis of 57 RCTs supports heat for period pain.",
    "citations": [
     {
      "url": "https://www.thermacare.com/product-labels/LBL-00000248-WEB-READY-THERMACARE-MENSTRUAL.PDF",
      "label": "thermacare.com"
     }
    ]
   }
  ]
 },
 "p-warmies-warmies-weighted-heatable-plush-product-line-hamster-warmies": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30389956/",
    "label": "Jo 2018, Scientific Reports",
    "summary": "systematic review and meta-analysis of 6 small RCTs; heat beat unheated/placebo controls in two trials and heating pads compared favorably with analgesics in pooled data (n=274); authors note few, small trials."
   },
   {
    "url": "https://doi.org/10.1016/j.aimed.2026.100716",
    "label": "Lenzi 2026, Advances in Integrative Medicine",
    "summary": "systematic review and meta-analysis of 35 RCTs; inhaled or massage lavender oil gave small-to-moderate sleep-quality gains vs placebo/standard care, low GRADE certainty and high heterogeneity. Tested lavender oil, not dried lavender inside a plush."
   }
  ],
  "ingredientScience": [
   {
    "name": "Flaxseed fill",
    "text": "Holds heat (or cold) after microwaving or freezing and adds gentle weight. Warmies says the plush is weighted with flaxseed and warmed in the microwave. Heat on the lower belly is recommended self-care for period pain, with small RCTs supporting heat.",
    "citations": [
     {
      "url": "https://www.warmies.com/pages/faq",
      "label": "warmies.com"
     }
    ]
   },
   {
    "name": "Dried French lavender",
    "text": "Light relaxing scent. Trials show small sleep benefits from inhaled lavender oil with low certainty; the light scent from dried flowers in a plush has not been studied.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.aimed.2026.100716",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-august-period-cup": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
    "label": "van Eijk 2019, Lancet Public Health",
    "summary": "systematic review and meta-analysis of 43 studies (3,319 participants); leakage similar to or lower than pads/tampons in 4 comparative studies, about 73% wanted to keep using cups, no effect on vaginal flora; rare serious events (TSS case reports). Mostly low-quality studies; mainly cups, not specific brands."
   }
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Soft, flexible body that collects menstrual flow instead of absorbing it. FDA notes cups are usually silicone or rubber and advises silicone for people sensitive to latex. A 2019 systematic review found cup use had no effect on vaginal flora and leakage similar to or lower than pads or tampons.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-cora-the-easy-does-it-cup": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Soft, flexible body that collects menstrual flow instead of absorbing it. FDA notes cups are usually silicone or rubber and advises silicone for people sensitive to latex. A 2019 systematic review found cup use had no effect on vaginal flora and leakage similar to or lower than pads or tampons.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-flex-reusable-disc": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42470118/",
    "label": "Masvawure 2026, American Journal of Health Promotion",
    "summary": "qualitative pilot study, 14 US college students using a menstrual disc for two cycles; most liked longer wear time and fewer changes, insertion got easier with practice, removal was messy and a few had leaks when overfull. Very small, qualitative, not brand-specific."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
    "label": "van Eijk 2019, Lancet Public Health",
    "summary": "systematic review and meta-analysis of 43 studies (3,319 participants); leakage similar to or lower than pads/tampons in 4 comparative studies, about 73% wanted to keep using cups, no effect on vaginal flora; rare serious events (TSS case reports). Mostly low-quality studies; mainly cups, not specific brands."
   }
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Soft, flexible body that collects menstrual flow instead of absorbing it. FDA notes cups are usually silicone or rubber and advises silicone for people sensitive to latex. A 2019 systematic review found cup use had no effect on vaginal flora and leakage similar to or lower than pads or tampons.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-intimina-lily-cup-compact": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Soft, flexible body that collects menstrual flow instead of absorbing it. FDA notes cups are usually silicone or rubber and advises silicone for people sensitive to latex. A 2019 systematic review found cup use had no effect on vaginal flora and leakage similar to or lower than pads or tampons.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-intimina-ziggy-cup-2": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Soft, flexible body that collects menstrual flow instead of absorbing it. FDA notes cups are usually silicone or rubber and advises silicone for people sensitive to latex. A 2019 systematic review found cup use had no effect on vaginal flora and leakage similar to or lower than pads or tampons.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-pixie-cup-pixie-period-cup-classic-cup-xs-small-large-xl": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Flexible, non-absorbent body of the cup that collects (rather than absorbs) menstrual flow. A systematic review of 43 studies (3,319 participants) found leakage with cups similar to or lower than disposable pads/tampons and no effect on vaginal flora, with rare adverse events including one TSS case (van Eijk 2019). A sponsor-funded crossover trial of a silicone cup (n=65) found no clinically relevant pH change and no effect on S. aureus growth or TSST-1 production (Sica 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-pixie-cup-pixie-period-disc-small-medium-large-combo-period-disc": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone (disc form)",
    "text": "Flexible disc that sits in the vaginal fornix at the base of the cervix and collects menstrual flow. FDA groups menstrual discs with menstrual cups. Cup evidence (van Eijk 2019 review: leakage similar or lower vs disposables, no effect on vaginal flora) is the closest available; disc-specific studies found were only small qualitative or pilot studies, so disc-specific evidence is limited.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-saalt-cup": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
    "label": "FDA: Menstrual Cups",
    "summary": "FDA regulates cups; wash before insertion, empty about every 8 to 12 hours, boil reusable cups 1 to 2 minutes at the end of each cycle, talk to a gynecologist first if you have an IUD, and stop use and call a provider for itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/menstrual-cup",
    "label": "Cleveland Clinic: Menstrual cups",
    "summary": "Cups collect rather than absorb flow and can be worn up to 12 hours; irritation, allergy and UTIs are uncommon; possible IUD dislodgement; uterine prolapse can affect fit; insertion should not hurt."
   }
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Flexible, non-absorbent body of the cup that collects (rather than absorbs) menstrual flow. A systematic review of 43 studies (3,319 participants) found leakage with cups similar to or lower than disposable pads/tampons and no effect on vaginal flora, with rare adverse events including one TSS case (van Eijk 2019). A sponsor-funded crossover trial of a silicone cup (n=65) found no clinically relevant pH change and no effect on S. aureus growth or TSST-1 production (Sica 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-saalt-soft-cup": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone (softer firmness)",
    "text": "Softer cup body that collects menstrual flow; brand says the softer firmness is for bladder sensitivity, cramping or discomfort with firmer cups. Cup evidence: systematic review of 43 studies found leakage similar or lower vs disposables and no effect on vaginal flora (van Eijk 2019). No study found that tests whether a softer cup reduces bladder or cramping discomfort; that is a brand claim only.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-tampontribe-menstrual-cup": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
    "label": "FDA: Menstrual Cups",
    "summary": "FDA regulates cups; wash before insertion, empty about every 8 to 12 hours, boil reusable cups 1 to 2 minutes at the end of each cycle, talk to a gynecologist first if you have an IUD, and stop use and call a provider for itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/menstrual-cup",
    "label": "Cleveland Clinic: Menstrual cups",
    "summary": "Cups collect rather than absorb flow and can be worn up to 12 hours; irritation, allergy and UTIs are uncommon; possible IUD dislodgement; uterine prolapse can affect fit; insertion should not hurt."
   }
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade TPE (thermoplastic elastomer)",
    "text": "Flexible cup body that collects menstrual flow; silicone- and latex-free alternative. FDA and Cleveland Clinic describe cups as silicone or rubber and do not address TPE; no TPE-specific safety or performance study was found or read. General cup evidence (van Eijk 2019 review) is mostly on silicone/rubber cups.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-the-honey-pot-menstrual-cup-size-2-also-size-1": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
    "label": "van Eijk 2019, Lancet Public Health",
    "summary": "systematic review and meta-analysis, 43 studies, 3,319 participants. Leakage similar or lower vs disposables (4 comparison studies, n=293), no effect on vaginal flora; rare adverse events incl. one TSS case and IUD dislodgement reports. Only 3 of 22 syntheses moderate-to-high quality."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42172920/",
    "label": "van Eijk 2026, EBioMedicine",
    "summary": "systematic review and meta-analysis, 11 studies, 10,268 participants. No increase in any infection evaluated; pooled BV PR 0.79 (5 studies); lower STI risk in two Kenyan trials. Few studies, most low quality."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36670496/",
    "label": "Bowman 2023, Contraception and Reproductive Medicine",
    "summary": "systematic review of 7 publications on cups and IUD expulsion; reported expulsion rates 3.7% to 18.6%, studies disagree on association. Evidence scarce, mostly observational."
   }
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Flexible, non-absorbent body of the cup that collects (rather than absorbs) menstrual flow. A systematic review of 43 studies (3,319 participants) found leakage with cups similar to or lower than disposable pads/tampons and no effect on vaginal flora, with rare adverse events including one TSS case (van Eijk 2019). A sponsor-funded crossover trial of a silicone cup (n=65) found no clinically relevant pH change and no effect on S. aureus growth or TSST-1 production (Sica 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-viv-for-your-v-viv-menstrual-cup": {
  "whoItsFor": [
   "First-time cup users (brand says it is designed with beginners in mind)",
   "People wanting a reusable option worn up to 12 hours, sized X Small, Small or Large",
   "Anyone who prefers a ring stem for removal",
   "Not the pick if you have an IUD and haven't checked with a gynecologist, or for bleeding after childbirth (FDA)"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
    "label": "van Eijk 2019, Lancet Public Health",
    "summary": "systematic review and meta-analysis, 43 studies, 3,319 participants. Leakage similar or lower vs disposables (4 comparison studies, n=293), no effect on vaginal flora; rare adverse events incl. one TSS case and IUD dislodgement reports. Only 3 of 22 syntheses moderate-to-high quality."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36670496/",
    "label": "Bowman 2023, Contraception and Reproductive Medicine",
    "summary": "systematic review of 7 publications on cups and IUD expulsion; reported expulsion rates 3.7% to 18.6%, studies disagree on association. Evidence scarce, mostly observational."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
    "label": "FDA: Menstrual Cups",
    "summary": "FDA regulates cups; wash before insertion, empty about every 8 to 12 hours, boil reusable cups 1 to 2 minutes at the end of each cycle, talk to a gynecologist first if you have an IUD, and stop use and call a provider for itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/menstrual-cup",
    "label": "Cleveland Clinic: Menstrual cups",
    "summary": "Cups collect rather than absorb flow and can be worn up to 12 hours; irritation, allergy and UTIs are uncommon; possible IUD dislodgement; uterine prolapse can affect fit; insertion should not hurt."
   }
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Flexible, non-absorbent body of the cup that collects (rather than absorbs) menstrual flow. A systematic review of 43 studies (3,319 participants) found leakage with cups similar to or lower than disposable pads/tampons and no effect on vaginal flora, with rare adverse events including one TSS case (van Eijk 2019). A sponsor-funded crossover trial of a silicone cup (n=65) found no clinically relevant pH change and no effect on S. aureus growth or TSST-1 production (Sica 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-saalt-cup-steamer": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
    "label": "FDA: Menstrual Cups",
    "summary": "Wash cups with soap and water before insertion and after each use, and boil reusable cups for 1 to 2 minutes at the end of each cycle; follow the cup's own instructions."
   },
   {
    "url": "https://health.clevelandclinic.org/menstrual-cup",
    "label": "Cleveland Clinic: Menstrual cups",
    "summary": "Clean with mild, fragrance-free soap and water each time, then sanitize after your period, usually by boiling a few minutes; let cool and air dry before storing."
   }
  ]
 },
 "d-function-health-function-health-membership": {
  "whoItsFor": [
   "Adults who want broad preventive lab testing twice a year with clinician-reviewed results",
   "Women curious about hormone markers included in membership: AMH, FSH, LH, estradiol, prolactin, SHBG and testosterone",
   "People with HSA/FSA funds (membership is HSA/FSA eligible, $365/year)",
   "Not the pick if you need a diagnosis or treatment: Function says it does not provide medical advice, diagnosis or treatment"
  ],
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/14651858.CD009009.pub3",
    "label": "Krogsbøll 2019, Cochrane Database Syst Rev",
    "summary": "systematic review of 17 RCTs (about 251,891 participants) of general health checks in adults; no effect on all-cause mortality (RR 1.00, 95% CI 0.97-1.03, high certainty), cancer or cardiovascular mortality. Trials tested general checkups, not this product's 160+ lab panel."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://medlineplus.gov/ency/article/007462.htm",
    "label": "MedlinePlus: Health screenings for women ages 18 to 39",
    "summary": "Recommended screening is targeted: blood pressure, cholesterol from age 20, diabetes from 35 if overweight, cervical cancer, STI and one-time HIV/hepatitis C tests, tailored by your provider to your risk factors."
   },
   {
    "url": "https://medlineplus.gov/ency/article/007062.htm",
    "label": "MedlinePlus: Ovulation home test",
    "summary": "Finding the fertile window relies on urine LH testing over several days around expected ovulation, not periodic blood draws."
   }
  ]
 },
 "p-azo-test": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/15175113/",
    "label": "Devillé 2004, BMC Urology",
    "summary": "meta-analysis of 70 studies of nitrite and leukocyte-esterase dipsticks; combined-test sensitivity 68% to 88% across groups. Both pads negative helps exclude infection, but the authors say usefulness for ruling out is still doubtful at high pre-test probability. Lab-read studies, not home self-testing."
   }
  ],
  "ingredientScience": [
   {
    "name": "Nitrite test pad",
    "text": "Turns color when bacteria in urine have converted nitrate to nitrite. Nitrite dipstick accuracy was high in some groups (DOR 165 in pregnant women, 108 in elderly) in a 70-study meta-analysis (Devillé 2004). Brand notes false negatives if urine wasn't held 4 hours, with vitamin C over 500 mg, or if bacteria don't make nitrite.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/15175113/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Leukocyte esterase test pad",
    "text": "Detects white blood cells in urine, a sign of inflammation or infection. Combined with nitrite, a negative result on both pads helps exclude UTI (Devillé 2004). Brand says menstrual blood can cause false positives and tetracycline false negatives.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/15175113/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-azo-uti-and-vaginal-ph-test-kit": {
  "ingredientScience": [
   {
    "name": "Vaginal pH indicator strip",
    "text": "Color change shows vaginal pH; normal is 3.8 to 4.5 per the brand, and 5.0 or higher usually needs a provider. In 1,216 pregnant women, pH above 5 had only 21.9% sensitivity and 84.5% specificity for BV vs Nugent score (Hoffman 2017), so pH alone is a weak predictor of BV.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/28293099/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "UTI strip (nitrite and leukocyte pads)",
    "text": "Screens urine for nitrite and white blood cells, signs of a urinary tract infection. In a 70-study meta-analysis, negative results on both pads helped exclude infection, with combined sensitivity 68% to 88% (Devillé 2004).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/15175113/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-clinicalguard-ovulation-test-strips": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37709293/",
    "label": "Gibbons 2023, Cochrane Database Syst Rev",
    "summary": "systematic review of 7 RCTs (2,464 women/couples). Timed intercourse using urinary ovulation detection probably increases live birth (RR 1.36, 95% CI 1.02-1.81; 1 RCT, n=844) and pregnancy (RR 1.28; 4 RCTs, n=2,202), moderate certainty. Not specific to this brand; little data on stress or harms."
   }
  ],
  "ingredientScience": [
   {
    "name": "LH immunoassay strip (25 mIU/mL)",
    "text": "Detects the urine luteinizing hormone surge that comes before ovulation. FDA says home ovulation tests detect the LH surge about 9 times out of 10 when instructions are followed; ovulation usually follows 24 to 36 hours after a positive (MedlinePlus).",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-clinicalguard-pregnancy-test-strips": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25100881/",
    "label": "Gnoth 2014, Geburtshilfe und Frauenheilkunde",
    "summary": "narrative review of home urine hCG pregnancy tests; claims of detection about 8 days before the missed period are unrealistic, there are no standard criteria for checking performance claims, and preliminary German data suggest many tests do not match their package inserts. Not a product-specific study."
   }
  ],
  "ingredientScience": [
   {
    "name": "hCG immunoassay test line",
    "text": "Detects the pregnancy hormone hCG in urine and shows a yes/no line. FDA says home tests detect hCG qualitatively and are most reliable 1-2 weeks after a missed period; 10 to 20 of every 100 pregnant women will not get a positive on the first day of a missed period, so a negative is only tentative.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-diagnox-health-uti-test-strips": {
  "ingredientScience": [
   {
    "name": "Leukocyte esterase pad",
    "text": "Changes color when white blood cells (a sign the body is fighting infection) are in urine. A review of 70 studies (Deville 2004, BMC Urology) found leukocyte esterase sensitivity of about 48-86% and specificity of 17-93%; leukocytes can also appear without infection.",
    "citations": [
     {
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK70576/",
      "label": "ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Nitrite pad",
    "text": "Changes color when nitrite, made by many UTI bacteria, is in urine. The same review found nitrite sensitivity of about 45-60% but specificity of 85-98%; a negative on both pads helps rule out infection, while positives still need confirmation by a clinician.",
    "citations": [
     {
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK70576/",
      "label": "ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-easy-home-50-ovulation-test-strips-and-20-pregnancy-test-strips-comb": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25775926/",
    "label": "Manders 2015, Cochrane Database of Systematic Reviews",
    "summary": "systematic review of RCTs, 4 trials (n=1,387) meta-analysed; timed intercourse using ovulation prediction (mostly urinary LH tests) raised clinical or self-reported pregnancy (RR 1.35, 95% CI 1.06-1.71). Live birth data too sparse (1 study, 17 women); evidence rated low quality."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25100881/",
    "label": "Gnoth 2014, Geburtshilfe und Frauenheilkunde",
    "summary": "narrative review of home urine hCG pregnancy tests; claims of detection about 8 days before the missed period are unrealistic, there are no standard criteria for checking performance claims, and preliminary German data suggest many tests do not match their package inserts. Not a product-specific study."
   }
  ],
  "ingredientScience": [
   {
    "name": "LH immunoassay test line",
    "text": "Detects the luteinizing hormone (LH) surge in urine that comes about 1 to 1.5 days before ovulation. FDA says urine ovulation tests detect the LH surge reliably about 9 times out of 10 when done carefully, but they are not reliable for preventing pregnancy.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "hCG immunoassay test line",
    "text": "Detects the pregnancy hormone hCG in urine and shows a yes/no line. FDA says home tests detect hCG qualitatively and are most reliable 1-2 weeks after a missed period; 10 to 20 of every 100 pregnant women will not get a positive on the first day of a missed period, so a negative is only tentative.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-easyhome-lh-strips-50": {
  "whoItsFor": [
   "People trying to conceive who want a low-cost way to find their LH surge and most fertile days",
   "People who can test daily at about the same time, between 10 AM and 8 PM",
   "Anyone who wants to log and read results in the Premom app",
   "Not the pick if you want birth control: the label says it is not a form of birth control, and FDA says these tests are not reliable for preventing pregnancy"
  ],
  "howToUse": {
   "intro": "Easy@Home (Premom) directions for LH strips:",
   "steps": [
    "Start testing on the day equal to your average cycle length minus 17 (about day 11 for a 28-day cycle).",
    "Test at the same time each day between about 10 AM and 8 PM; avoid first-morning urine and limit fluids for about 2 hours before.",
    "Collect urine in a clean, dry cup and dip the strip up to the MAX line for 5 to 10 seconds, without going past the line.",
    "Lay the strip flat on a clean, dry surface and read it within 5 minutes; do not read after 5 minutes.",
    "Positive: the test line is as dark as or darker than the control line, so ovulation is likely in 24 to 48 hours. Lighter or no test line is negative; keep testing daily (twice a day as the line darkens).",
    "No control line means the strip is invalid; retest with a new strip."
   ],
   "sourceUrl": "https://premom.com/how-to-use-ovulation-test/",
   "sourceLabel": "premom.com"
  },
  "ingredientScience": [
   {
    "name": "LH immunoassay test line",
    "text": "Detects the luteinizing hormone (LH) surge in urine that comes about 1 to 1.5 days before ovulation. FDA says urine ovulation tests detect the LH surge reliably about 9 times out of 10 when done carefully, but they are not reliable for preventing pregnancy.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-elladx-anemia-and-blood-panel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/12763985/",
    "label": "Verdon 2003, BMJ",
    "summary": "double-blind placebo-controlled RCT, 144 non-anaemic women with unexplained fatigue; 4 weeks of oral iron cut fatigue 29% vs 13% on placebo, with benefit only in women with ferritin at or below 50 ug/L. Supports checking ferritin in fatigue; short trial, iron not tested in the panel itself."
   }
  ]
 },
 "p-elladx-autoimmune-and-inflammation-panel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22237992/",
    "label": "Satoh 2012, Arthritis & Rheumatism",
    "summary": "cross-sectional NHANES analysis, n=4,754; 13.8% of the US population had a positive ANA (17.8% of females), rising with age. Shows a positive ANA is common in people without autoimmune disease, so results need clinical context."
   }
  ]
 },
 "p-elladx-cardiovascular-panel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21091808/",
    "label": "Holewijn 2010, Journal of Internal Medicine",
    "summary": "population-based cohort, n=1,517 adults aged 50-70; apoB (AUC 0.60) and non-HDL cholesterol tracked prevalent cardiovascular disease and subclinical atherosclerosis better than LDL cholesterol (AUC 0.54). Observational, Dutch cohort, CVD links seen only in men."
   }
  ]
 },
 "p-elladx-hormones-and-longevity-panel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22343510/",
    "label": "Harlow 2012, Menopause",
    "summary": "STRAW+10 consensus workshop (expert review of midlife cohort data, not a trial) updating reproductive-aging stages; staging of the menopause transition rests mainly on simplified bleeding-pattern criteria, with FSH, AMH, inhibin B and antral follicle count as supportive markers."
   }
  ]
 },
 "p-elladx-metabolic-and-organ-function-panel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34427595/",
    "label": "Jonas 2021, JAMA",
    "summary": "USPSTF systematic review, 89 publications (N=68,882); screening trials showed no mortality benefit at 10 years, but in people with prediabetes, lifestyle programs cut diabetes incidence (pooled RR 0.78) and metformin did too (RR 0.73). Supports finding prediabetes so lifestyle change can follow; not specific to this panel."
   }
  ]
 },
 "p-elladx-micronutrients-and-cellular-health-panel": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.18370/2309-4117.2024.73.74-78",
    "label": "Endocrine Society 2024 clinical practice guideline on vitamin D (reprint read)",
    "summary": "GRADE-based panel review of mainly placebo-controlled trials; suggests against routine 25(OH)D testing in all populations considered and found no clear target level for preventing disease."
   }
  ]
 },
 "p-elladx-thyroid-panel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31735166/",
    "label": "Reyes Domingo 2019, Systematic Reviews",
    "summary": "update of the USPSTF review, 22 studies; RCTs of treating screen-detected subclinical hypothyroidism in adults without symptoms showed no benefit for most outcomes (evidence moderate to very low quality). Applies to screening without symptoms, not to testing for symptoms."
   }
  ]
 },
 "p-everlywell-perimenopause-check": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22343510/",
    "label": "Harlow 2012, Menopause (STRAW+10 executive summary)",
    "summary": "international expert consensus review of midlife cohort data; stages of the menopause transition are defined mainly by menstrual bleeding patterns, with FSH and other markers as supportive criteria. Consensus document, not a trial."
   }
  ]
 },
 "p-evvy-vaginal-microbiome-test": {
  "ingredientScience": [
   {
    "name": "Shotgun metagenomic sequencing of a vaginal swab",
    "text": "Identifies 700+ bacteria and fungi to describe the vaginal microbiome (Lactobacillus dominance vs mixed anaerobes). A sequencing study of 396 healthy women found five vaginal community types, four dominated by Lactobacillus and one with more anaerobes linked to higher Nugent (BV) scores; the authors note large normal variation, so a profile is not a diagnosis by itself.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/20534435/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Optional Expanded PCR Panel (chlamydia, gonorrhea, trichomoniasis, M. genitalium)",
    "text": "Nucleic acid test for common STIs from the same self-collected vaginal swab. CDC says NAATs are the most sensitive tests for chlamydia and that patient-collected vaginal swabs are as sensitive and specific as clinician-collected swabs.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-letsgetchecked-female-hormone-test": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22343510/",
    "label": "Harlow 2012, Menopause (STRAW+10 executive summary)",
    "summary": "expert consensus on staging reproductive aging; menstrual bleeding pattern is the main staging criterion, with FSH and other markers supportive. Consensus, not a trial; not about this kit."
   }
  ],
  "ingredientScience": [
   {
    "name": "FSH (follicle-stimulating hormone)",
    "text": "Pituitary hormone that drives egg development; high early-cycle levels can point to reduced ovarian function or the menopause transition. MedlinePlus says FSH testing helps look for causes of infertility and irregular or absent periods, but must be read with age, cycle timing and LH, and levels fluctuate monthly.",
    "citations": [
     {
      "url": "https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/",
      "label": "medlineplus.gov"
     }
    ]
   },
   {
    "name": "LH (luteinizing hormone)",
    "text": "Works with FSH and triggers ovulation; read alongside FSH. MedlinePlus says FSH results should be interpreted with LH and other hormone tests rather than alone.",
    "citations": [
     {
      "url": "https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/",
      "label": "medlineplus.gov"
     }
    ]
   },
   {
    "name": "Prolactin",
    "text": "Milk-production hormone; high levels can stop or disrupt periods. MedlinePlus says prolactin is tested to find causes of irregular or absent periods and infertility; pregnancy, medicines, stress, hypothyroidism and PCOS can raise it, so a high result needs follow-up.",
    "citations": [
     {
      "url": "https://medlineplus.gov/lab-tests/prolactin-levels/",
      "label": "medlineplus.gov"
     }
    ]
   },
   {
    "name": "Estradiol",
    "text": "Main estrogen made by the ovaries. Brand page says estradiol helps with egg release and thickens the uterine lining; hormonal birth control or HRT in the past 3 months can change results.",
    "citations": [
     {
      "url": "https://www.letsgetchecked.com/home-female-hormone-test/",
      "label": "letsgetchecked.com"
     }
    ]
   }
  ]
 },
 "p-mira-hormone-monitor-max-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37709293/",
    "label": "Cochrane 2023 (Timed intercourse for couples trying to conceive)",
    "summary": "systematic review of 7 RCTs, 2,464 women/couples; timing sex with urinary LH tests probably increases live birth vs timing without (RR 1.36, 95% CI 1.02-1.81; one trial, n=844, moderate-certainty evidence). Not specific to this brand."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39202489/",
    "label": "2024, Medicina",
    "summary": "small study of 4 women comparing daily serum LH, estradiol and progesterone with Mira monitor urinary LH, E3G and PdG across ovulatory cycles; urine pairs helped mark the ovulation/luteal transition, but urinary E3G did not predict the start of the fertile window like serum estradiol and urine values fluctuated more. Very small, Mira-device study."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42974274/",
    "label": "2026, Frontiers in Endocrinology",
    "summary": "lab bench comparison of four commercial quantitative at-home urine hormone systems in artificial urine (no human participants); performance varied by device and hormone, some precision values were poor (CV above 50% at times), camera-read strips were affected by lighting, and one LH device read hCG as LH. Authors say clinical validation is still needed."
   }
  ],
  "ingredientScience": [
   {
    "name": "LH (luteinizing hormone) immunoassay strip",
    "text": "Detects the urine LH surge that comes shortly before ovulation. FDA says urine ovulation tests detect the LH surge reliably about 9 times out of 10 if done carefully, and are not reliable for preventing pregnancy. A Cochrane review found timing sex with urine LH tests probably raises live birth rates (moderate-certainty evidence).",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "E3G (estrone-3-glucuronide)",
    "text": "Urine estrogen metabolite that rises in the days before ovulation to open the fertile window. In a 4-woman study, Mira urinary E3G did not give a fertile-window start signal comparable to daily serum estradiol, and urine values fluctuated more than serum.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39202489/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "PdG (pregnanediol glucuronide)",
    "text": "Urine progesterone metabolite that rises after ovulation, used to confirm ovulation happened. In a 25-woman pilot, a home urine PdG test showed 85-100% sensitivity/specificity against serum markers for confirming ovulation; small and not powered for efficacy.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31133596/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-mira-hormone-monitor-ultra4-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37709293/",
    "label": "Cochrane 2023 (Timed intercourse for couples trying to conceive)",
    "summary": "systematic review of 7 RCTs, 2,464 women/couples; timing sex with urinary LH tests probably increases live birth vs timing without (RR 1.36, 95% CI 1.02-1.81; one trial, n=844, moderate-certainty evidence). Not specific to this brand."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39202489/",
    "label": "2024, Medicina",
    "summary": "small study of 4 women comparing daily serum LH, estradiol and progesterone with Mira monitor urinary LH, E3G and PdG across ovulatory cycles; urine pairs helped mark the ovulation/luteal transition, but urinary E3G did not predict the start of the fertile window like serum estradiol and urine values fluctuated more. Very small, Mira-device study."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42974274/",
    "label": "2026, Frontiers in Endocrinology",
    "summary": "lab bench comparison of four commercial quantitative at-home urine hormone systems in artificial urine (no human participants); performance varied by device and hormone, some precision values were poor (CV above 50% at times), camera-read strips were affected by lighting, and one LH device read hCG as LH. Authors say clinical validation is still needed."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37893460/",
    "label": "2023, Medicina",
    "summary": "retrospective case series of 42 women aged 40-50 tracking cycles with a quantitative urine hormone monitor; perimenopausal cycles showed distinct hormone patterns vs earlier years. Descriptive only, no comparison group."
   }
  ],
  "ingredientScience": [
   {
    "name": "LH (luteinizing hormone) immunoassay strip",
    "text": "Detects the urine LH surge that comes shortly before ovulation. FDA says urine ovulation tests detect the LH surge reliably about 9 times out of 10 if done carefully, and are not reliable for preventing pregnancy. A Cochrane review found timing sex with urine LH tests probably raises live birth rates (moderate-certainty evidence).",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "E3G (estrone-3-glucuronide)",
    "text": "Urine estrogen metabolite that rises in the days before ovulation to open the fertile window. In a 4-woman study, Mira urinary E3G did not give a fertile-window start signal comparable to daily serum estradiol, and urine values fluctuated more than serum.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39202489/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "PdG (pregnanediol glucuronide)",
    "text": "Urine progesterone metabolite that rises after ovulation, used to confirm ovulation happened. In a 25-woman pilot, a home urine PdG test showed 85-100% sensitivity/specificity against serum markers for confirming ovulation; small and not powered for efficacy.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31133596/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "FSH (follicle-stimulating hormone)",
    "text": "Pituitary hormone; higher levels can reflect the menopause transition. MedlinePlus says home urine FSH tests can only show higher-than-normal FSH and cannot show whether you can get pregnant or are ovulating.",
    "citations": [
     {
      "url": "https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/",
      "label": "medlineplus.gov"
     }
    ]
   }
  ]
 },
 "p-mylab-box-v-box-5-panel-vaginal-health-test-pack": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34736269/",
    "label": "2021, Obstetrics & Gynecology",
    "summary": "cross-sectional diagnostic accuracy study, 489 participants at 5 sites; a molecular vaginal panel assay found BV and yeast infections that clinical assessment missed, with very high specificity for trichomonas but lower sensitivity. Different (BD) panel, industry-funded; not myLAB Box's own test."
   }
  ],
  "ingredientScience": [
   {
    "name": "DNA-based (NAAT) testing for chlamydia and gonorrhea",
    "text": "Detects STI bacteria in a self-collected sample. CDC says NAATs are the most sensitive chlamydia tests and self-collected vaginal swabs perform as well as clinician-collected ones.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm",
      "label": "cdc.gov"
     }
    ]
   },
   {
    "name": "Molecular BV, yeast and trichomonas detection",
    "text": "Identifies the three most common causes of vaginitis. A 489-person study found a molecular vaginal panel picked up BV and candidiasis missed on clinical exam, with high trichomonas specificity.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34736269/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-paloma-health-complete-thyroid-blood-test-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/7641412/",
    "label": "Vanderpump 1995, Clinical Endocrinology (Whickham Survey 20-year follow-up)",
    "summary": "community cohort of 2,779 adults; raised TSH and positive thyroid antibodies each raised the odds of later hypothyroidism, highest with both (women OR 38). Supports why TSH plus TPO antibodies are measured together."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42913873/",
    "label": "2026, Clinica Chimica Acta",
    "summary": "pan-European pilot of mailed self-collected capillary blood vs same-day lab samples; 66 enrolled, paired data for only 16-19 per test; TSH showed acceptable but weaker agreement than CRP, and low sample volume was the main problem. Small pilot, not Paloma's kit."
   }
  ],
  "ingredientScience": [
   {
    "name": "TSH",
    "text": "Pituitary signal that rises when the thyroid is underactive; the main screening test. MedlinePlus says TSH is checked for symptoms like fatigue, weight gain, thinning hair and irregular periods; it shows a problem but not its cause.",
    "citations": [
     {
      "url": "https://medlineplus.gov/lab-tests/tsh-thyroid-stimulating-hormone-test/",
      "label": "medlineplus.gov"
     }
    ]
   },
   {
    "name": "Free T4 and free T3",
    "text": "The thyroid hormones themselves. MedlinePlus says T4 and T3 tests follow an abnormal TSH to show how much hormone the thyroid is making.",
    "citations": [
     {
      "url": "https://medlineplus.gov/lab-tests/tsh-thyroid-stimulating-hormone-test/",
      "label": "medlineplus.gov"
     }
    ]
   },
   {
    "name": "TPO antibodies",
    "text": "Marker of autoimmune thyroid disease (Hashimoto's). In the Whickham cohort, positive thyroid antibodies plus raised TSH strongly predicted later hypothyroidism; MedlinePlus says antibody tests help find autoimmune causes.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/7641412/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-pregmate-ovulation-test-strips": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37709293/",
    "label": "Cochrane 2023 (Timed intercourse for couples trying to conceive)",
    "summary": "systematic review of 7 RCTs, 2,464 women/couples; timing sex with urinary LH tests probably increases live birth vs timing without (RR 1.36, 95% CI 1.02-1.81; one trial, n=844, moderate-certainty evidence). Not specific to this brand."
   }
  ],
  "ingredientScience": [
   {
    "name": "LH immunoassay strip (25 mIU/mL, per brand)",
    "text": "Detects the urine LH surge that comes shortly before ovulation. FDA says urine ovulation tests detect the LH surge reliably about 9 times out of 10 if done carefully, and are not reliable for preventing pregnancy. A Cochrane review found timing sex with urine LH tests probably raises live birth rates (moderate-certainty evidence).",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-pregmate-pregnancy-test-strips": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21812725/",
    "label": "Cole 2011, Clinical Chemistry and Laboratory Medicine",
    "summary": "lab comparison of six over-the-counter pregnancy tests on early pregnancy urine samples; the tests detected most pregnancies around the day of the missed period, but the data did not support '99% accurate before the missed period' claims. Not a study of Pregmate."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25100881/",
    "label": "Gnoth 2014, Geburtshilfe und Frauenheilkunde",
    "summary": "narrative review of home pregnancy test accuracy; many tests sold in Germany did not match their package claims and there are no standard criteria for checking performance claims. Not product-specific."
   }
  ],
  "ingredientScience": [
   {
    "name": "hCG immunoassay strip (25 mIU/mL, per brand)",
    "text": "Detects the pregnancy hormone hCG in urine as a yes/no line. FDA says home tests are most reliable 1-2 weeks after a missed period and 10 to 20 of every 100 pregnant women will not get a positive on the first day of a missed period, so a negative is tentative.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-premom-quantitative-lh-ovulation-test-strips": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37709293/",
    "label": "Cochrane 2023 (Timed intercourse for couples trying to conceive)",
    "summary": "systematic review of 7 RCTs, 2,464 women/couples; timing sex with urinary LH tests probably increases live birth vs timing without (RR 1.36, 95% CI 1.02-1.81; one trial, n=844, moderate-certainty evidence). Not specific to this brand."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42974274/",
    "label": "2026, Frontiers in Endocrinology",
    "summary": "lab bench comparison of four commercial quantitative at-home urine hormone systems in artificial urine (no human participants); performance varied by device and hormone, some precision values were poor (CV above 50% at times), camera-read strips were affected by lighting, and one LH device read hCG as LH. Authors say clinical validation is still needed."
   }
  ],
  "ingredientScience": [
   {
    "name": "LH immunoassay strip read by phone camera (app estimates 0-65 mIU/mL)",
    "text": "Detects the urine LH surge that comes shortly before ovulation. FDA says urine ovulation tests detect the LH surge reliably about 9 times out of 10 if done carefully, and are not reliable for preventing pregnancy. A Cochrane review found timing sex with urine LH tests probably raises live birth rates (moderate-certainty evidence).",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-premom-quantitative-ovulation-test-strips-combo-kit": {
  "ingredientScience": [
   {
    "name": "LH immunoassay strip read by phone camera (app estimates 0-65 mIU/mL)",
    "text": "Detects the urine LH surge that comes shortly before ovulation. FDA says urine ovulation tests detect the LH surge reliably about 9 times out of 10 if done carefully, and are not reliable for preventing pregnancy. A Cochrane review found timing sex with urine LH tests probably raises live birth rates (moderate-certainty evidence).",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "hCG immunoassay strip",
    "text": "Detects the pregnancy hormone hCG in urine as a yes/no line. FDA says home tests are most reliable 1-2 weeks after a missed period and 10 to 20 of every 100 pregnant women will not get a positive on the first day of a missed period, so a negative is tentative.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-proov-complete": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
    "label": "FDA: Ovulation (urine test)",
    "summary": "Urine LH (and some E3G) tests detect the hormone surge before ovulation about 9 times out of 10 if done carefully; they cannot tell you if you will get pregnant and are not reliable for birth control."
   },
   {
    "url": "https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/",
    "label": "MedlinePlus: FSH levels test",
    "summary": "FSH helps look into infertility, irregular periods and the menopause transition, but must be read with age, cycle timing and LH; home urine FSH tests only show high FSH and cannot confirm ovulation or fertility."
   }
  ]
 },
 "p-proov-confirm-ovulation-pdg-test-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31133596/",
    "label": "2019, BMJ Open",
    "summary": "pilot prospective cohort, 25 women aged 18-42 analysed (28 recruited); a home urine PdG test to confirm ovulation showed sensitivity/specificity of 85-100% depending on the serum reference marker. Small, single group, not powered to prove efficacy."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42935701/",
    "label": "2026, Frontiers in Endocrinology",
    "summary": "retrospective secondary analysis of 283 ultrasound-confirmed ovulatory cycles in 102 women; timing urine PdG checks from the urine LH rise matched ultrasound-dated ovulation in 74-82% of cycles on days +6 to +9 (AUC 0.76-0.84). Hypothesis-generating, not a decision rule."
   }
  ],
  "ingredientScience": [
   {
    "name": "PdG (pregnanediol glucuronide) immunoassay strip",
    "text": "Urine progesterone metabolite that rises after ovulation, used to confirm ovulation happened. Proov's PdG test was FDA 510(k) cleared in 2020 (K191462, product code QKE); a 25-woman pilot found 85-100% sensitivity/specificity vs serum markers, and a 2026 analysis found LH-timed PdG checks matched ultrasound ovulation in 74-82% of cycles.",
    "citations": [
     {
      "url": "https://api.fda.gov/device/510k.json?search=k_number:K191462",
      "label": "api.fda.gov"
     }
    ]
   }
  ]
 },
 "p-proov-empower": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21608-perimenopause",
    "label": "Cleveland Clinic: Perimenopause",
    "summary": "Perimenopause is usually identified from age, symptoms and cycle history; hormone tests are not needed and are not reliable because levels swing, though a consistently high FSH can suggest menopause is near."
   },
   {
    "url": "https://www.fda.gov/medical-devices/home-use-tests/menopause",
    "label": "FDA: Menopause (home test)",
    "summary": "Home urine FSH tests detect FSH about 9 in 10 times but do not detect menopause or perimenopause; hormonal birth control or HRT affect results, and you should not stop contraception based on them."
   },
   {
    "url": "https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/",
    "label": "MedlinePlus: FSH levels test",
    "summary": "FSH helps look into infertility, irregular periods and the menopause transition, but must be read with age, cycle timing and LH; home urine FSH tests only show high FSH and cannot confirm ovulation or fertility."
   }
  ]
 },
 "p-proov-his-hers": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
    "label": "FDA: Ovulation (urine test)",
    "summary": "Urine LH (and some E3G) tests detect the hormone surge before ovulation about 9 times out of 10 if done carefully; they cannot tell you if you will get pregnant and are not reliable for birth control."
   },
   {
    "url": "https://medlineplus.gov/lab-tests/semen-analysis/",
    "label": "MedlinePlus: Semen analysis",
    "summary": "A lab semen analysis checks count, concentration, motility, shape and more; home sperm tests can estimate count or motility but give less information than a full analysis, and abnormal results need a provider."
   },
   {
    "url": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
    "label": "FDA: Pregnancy (home test)",
    "summary": "Home tests detect hCG in urine; most reliable 1-2 weeks after a missed period, 10-20 of 100 pregnant women test negative on the first day of a missed period, so treat a negative as tentative and retest."
   }
  ]
 },
 "p-proov-predict-lh-tests": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37709293/",
    "label": "Cochrane 2023 (Timed intercourse for couples trying to conceive)",
    "summary": "systematic review of 7 RCTs, 2,464 women/couples; timing sex with urinary LH tests probably increases live birth vs timing without (RR 1.36, 95% CI 1.02-1.81; one trial, n=844, moderate-certainty evidence). Not specific to Proov."
   }
  ],
  "ingredientScience": [
   {
    "name": "LH immunoassay strip",
    "text": "Detects the urine LH surge that comes shortly before ovulation. FDA says urine ovulation tests detect the LH surge about 9 times out of 10 when done carefully; a Cochrane review found LH-timed sex probably raises live birth rates (moderate certainty).",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-tiny-health-vaginal-health-test-separate-product-adult-gut-health-te": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/20534435/",
    "label": "Ravel 2010, PNAS",
    "summary": "16S sequencing of vaginal samples from 396 asymptomatic women; found five community types, four Lactobacillus-dominated and one with more anaerobes linked to higher Nugent (BV) scores; large normal variation between healthy women. Not a test of this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32520883/",
    "label": "2020, Sexually Transmitted Diseases",
    "summary": "16S sequencing of 609 reproductive-age women in Brazil; about 27% had Lactobacillus-depleted CST IV, linked to smoking, more partners and douching. Cross-sectional, associations only."
   }
  ],
  "ingredientScience": [
   {
    "name": "Shotgun metagenomic sequencing of a vaginal swab",
    "text": "Reports community state type, Lactobacillus levels and microbes linked to BV, yeast and UTIs. Sequencing studies show healthy vaginal communities are usually Lactobacillus-dominated, with an anaerobe-rich type linked to BV scores, but normal variation is large, so a profile educates rather than diagnoses.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/20534435/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-visby-womens-sti-test": {
  "whoItsFor": [
   "Women 14 and older in the US who want a fast at-home check for chlamydia, gonorrhea and trichomoniasis",
   "Sexually active women under 25, who CDC says should be screened for chlamydia every year",
   "Anyone with a new or more than one partner who wants results in about 30 minutes plus a same-day telehealth visit if positive",
   "Not the pick if you need testing for HIV, syphilis, herpes or other STIs: it covers only these three infections"
  ],
  "howToUse": {
   "intro": "Per Visby's product page; follow the full instructions in the kit and app.",
   "steps": [
    "Collect a vaginal sample yourself with the included swab.",
    "Mix the swab in the provided buffer vial.",
    "Plug the single-use device into the power adapter, add the sample and close the switch.",
    "Wait about 30 minutes.",
    "View your results in the Visby Medical app; if positive, book the included same-day telehealth visit."
   ],
   "sourceUrl": "https://visby.com/products/visby-womens-at-home-sti-test-kit",
   "sourceLabel": "visby.com"
  },
  "ingredientScience": [
   {
    "name": "Single-use PCR (nucleic acid) test",
    "text": "Amplifies and detects DNA of chlamydia, gonorrhea and trichomonas from a self-collected vaginal swab. CDC says nucleic acid tests are the most sensitive for chlamydia and self-collected vaginal swabs work as well as clinician-collected; Visby reports about 97-100% positive and 98-99% negative agreement in a 2,293-woman study vs FDA-cleared tests (brand data). FDA granted De Novo DEN240020 for lay-user use in 2025.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-vivoo-vaginal-ph-test": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34829343/",
    "label": "2021, Diagnostics",
    "summary": "narrative review of vaginal pH in diagnosing and treating BV, trichomoniasis and yeast infection; pH reflects the vaginal microbial balance and is one part of the workup. Review, no new data."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25568514/",
    "label": "2013, Medical Archives",
    "summary": "prospective study of 100 women with vaginitis symptoms; aerobic vaginitis was found in about half, and raised pH was seen in 94% of those cases, showing a high pH is not specific to BV. Small, single-centre."
   }
  ],
  "ingredientScience": [
   {
    "name": "pH indicator pad",
    "text": "Changes color with vaginal fluid acidity; matched to a chart. Healthy vaginal pH is usually about 3.8-4.5; higher pH is seen in BV, trichomoniasis and aerobic vaginitis, so a high reading is a non-specific sign and a normal reading does not rule out infection.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34829343/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-winx-pregnancy-tests": {
  "whoItsFor": [
   "Anyone whose period is late or who thinks they might be pregnant",
   "People trying to conceive who want an early check",
   "Not the pick as your only answer if you test very early: FDA says a negative before or on the day of a missed period is tentative, so retest in a few days"
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
    "label": "FDA: Pregnancy (home test)",
    "summary": "Home tests detect hCG in urine; most reliable 1-2 weeks after a missed period, 10-20 of 100 pregnant women test negative on the first day of a missed period, so treat a negative as tentative and retest."
   },
   {
    "url": "https://medlineplus.gov/ency/article/001219.htm",
    "label": "MedlinePlus: Absent menstrual periods (secondary)",
    "summary": "Pregnancy is the most common cause of missed periods; a provider will start with a pregnancy test and may check hormones if you have missed more than one period."
   }
  ]
 },
 "p-winx-uti-test-treat": {
  "whoItsFor": [
   "Adults with UTI-type symptoms like burning when peeing, pressure or needing to go constantly",
   "People who want to connect with a telehealth provider the same day for possible prescription treatment",
   "Not the pick if you have fever or back, side or groin pain: NIDDK says these can mean a kidney infection that needs prompt care"
  ],
  "warnings": [
   "The brand page lists no warnings or directions; read the kit instructions.",
   "A home strip suggests but does not diagnose a UTI; NIDDK says clinicians diagnose with history, exam and lab tests.",
   "Seek prompt care for fever or pain in the back, side or groin, which can mean a kidney infection (NIDDK).",
   "Safety source: https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-infection-pyelonephritis"
  ],
  "clinicalSources": [
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults",
    "label": "NIDDK: Bladder infection (UTI) in adults",
    "summary": "Symptoms include burning when you pee, frequent urges and lower belly pain; diagnosis uses history, exam and lab tests, and antibiotics are the main treatment. Untreated bladder infections can spread to the kidneys."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-infection-pyelonephritis",
    "label": "NIDDK: Kidney infection",
    "summary": "Fever and pain in the back, side or groin with painful urination can signal a kidney infection; early treatment prevents most complications."
   }
  ]
 },
 "p-winx-vaginal-health-test-treat": {
  "whoItsFor": [
   "People with unusual discharge, itching or odor who want a first check before choosing next steps",
   "People who want same-day online access to a provider for possible BV or yeast prescriptions",
   "Not the pick if you might have an STI: a pH test cannot detect chlamydia, gonorrhea or trich, and ACOG says those need testing and prescription treatment"
  ],
  "warnings": [
   "The brand page lists no warnings or directions; read the kit instructions.",
   "A pH result cannot diagnose BV, yeast or trich on its own; CDC says a provider confirms BV by testing vaginal fluid.",
   "See a clinician if unsure, if symptoms persist after 72 hours of home yeast treatment, if pregnant, or with 5+ infections a year (ACOG, CDC).",
   "Safety source: https://www.acog.org/womens-health/experts-and-stories/the-latest/think-you-have-a-vaginal-infection-heres-what-you-need-to-know"
  ],
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/bacterial-vaginosis/about/index.html",
    "label": "CDC: About bacterial vaginosis",
    "summary": "BV can cause thin white or gray discharge and a fishy odor; a provider diagnoses it by exam and testing vaginal fluid and treats it with antibiotics."
   },
   {
    "url": "https://www.acog.org/womens-health/experts-and-stories/the-latest/think-you-have-a-vaginal-infection-heres-what-you-need-to-know",
    "label": "ACOG: Think you have a vaginal infection?",
    "summary": "Yeast, BV, trichomoniasis and STIs can cause similar symptoms; BV, trich and STIs need prescription treatment, so see your ob-gyn if unsure, if home treatment fails in 72 hours or if you have 5+ infections a year."
   }
  ]
 },
 "p-cora-the-soft-fit-disc": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Soft, flexible body that collects (not absorbs) menstrual fluid. In a P&G-funded trial of one silicone cup (n=62), there were no safety concerns from extractables and no effect on S. aureus growth or TSST-1 toxin production. A 2019 systematic review found cups leak about as much as or less than pads and tampons.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36370636/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Disc shape (sits behind the pubic bone, below the cervix)",
    "text": "Holds flow in a wide shallow basin; Cora lists 47.5 mL. In a lab test of 21 period products, discs held the most fluid on average (about 61 mL) versus about 20 to 50 mL for tampons, pads and cups.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-diva-disc-reusable-menstrual-disc": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Soft, flexible body that collects (not absorbs) menstrual fluid. In a P&G-funded trial of one silicone cup (n=62), there were no safety concerns from extractables and no effect on S. aureus growth or TSST-1 toxin production. A 2019 systematic review found cups leak about as much as or less than pads and tampons.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36370636/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Disc shape with pull tab",
    "text": "Wide basin tucked behind the pubic bone; tab helps level removal. Diva lists 36 to 37 mL. In a lab test of 21 period products, discs held the most fluid on average (about 61 mL) versus about 20 to 50 mL for tampons, pads and cups.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-flex-disc": {
  "warnings": [
   "Flex says to check with your doctor before using with an IUD, that it is not a contraceptive and does not protect against STIs, and to use only water-based lube. https://flexfits.com/products/flex-12-pack",
   "One size only and runs larger than many discs, so it may not fit every body (brand). https://flexfits.com/products/flex-12-pack",
   "FDA: empty within 12 hours, stop and see a provider for itching, rash, pain or swelling, ask your gynecologist first if you have an IUD, and do not use for non-period bleeding such as after childbirth. https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
   "Toxic shock syndrome is rare but has been reported with menstrual cups; remove the product and get urgent care for sudden high fever, vomiting, diarrhea, rash or dizziness. https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade polymer blend (with mineral oil, under 2% carbon black)",
    "text": "Soft single-use disc body that collects flow; Flex says it is ISO 10993 tested and free of latex, BPA and phthalates. No published study of this specific polymer was found. In a lab test of 21 period products, discs as a group held the most fluid (about 61 mL on average).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-lumma-disc": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
    "label": "van Eijk 2019, Lancet Public Health",
    "summary": "systematic review and meta-analysis of 43 studies (3,319 people), mostly on cups; leakage was similar to or lower than pads or tampons in 4 direct comparisons (n=293) and about 73% wanted to keep using cups. Rare harms included wounds, allergy, urinary complaints, one TSS report and 8 IUD dislodgement case reports. Only 3 syntheses were moderate-to-high quality and very few data were disc-specific."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sexual & Reproductive Health",
    "summary": "lab test of 21 period products using expired packed red blood cells; discs held the most (about 61 mL on average, up to 80 mL) versus roughly 20 to 50 mL for tampons, pads and cups. Bench test only, small product sample, not tested in users."
   }
  ]
 },
 "p-pixie-cup-disc-applicator": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
    "label": "van Eijk 2019, Lancet Public Health",
    "summary": "systematic review of 43 studies (3,319 people) on cups and discs; getting used to insertion took several cycles and peer support helped uptake. No study has tested a disc applicator; this backs the disc approach only."
   }
  ]
 },
 "p-softdisc": {
  "ingredientScience": [
   {
    "name": "Medical-grade polymer blend (no silicone or natural rubber latex)",
    "text": "Single-use disc body that collects flow; retailer lists 70 mL volume and 12-hour wear. No published study of this specific polymer was found. In a lab test of 21 period products, discs as a group held the most fluid (about 61 mL on average).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-viv-for-your-v-viv-disc": {
  "whoItsFor": [
   "First-time disc users who want a pull tab for easier removal (brand calls it beginner-friendly)",
   "People who want up to 12 hours of reusable period protection",
   "Anyone who prefers a dark disc that hides staining",
   "Not the pick if you have an IUD and haven't checked with your gynecologist, or if you have uterine prolapse, where cups and discs may not sit well"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
    "label": "van Eijk 2019, Lancet Public Health",
    "summary": "systematic review and meta-analysis of 43 studies (3,319 people), mostly on cups; leakage was similar to or lower than pads or tampons in 4 direct comparisons (n=293) and about 73% wanted to keep using cups. Rare harms included wounds, allergy, urinary complaints, one TSS report and 8 IUD dislodgement case reports. Only 3 syntheses were moderate-to-high quality and very few data were disc-specific."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sexual & Reproductive Health",
    "summary": "lab test of 21 period products using expired packed red blood cells; discs held the most (about 61 mL on average, up to 80 mL) versus roughly 20 to 50 mL for tampons, pads and cups. Bench test only, small product sample, not tested in users."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36370636/",
    "label": "Sica 2022, eBioMedicine",
    "summary": "safety assessment of one medical-grade silicone cup, including lab tests and a randomized double-blind crossover trial (65 enrolled, 62 completed); no safety concerns from extractables, only mild product-related effects, no pH change and no effect on S. aureus growth or TSST-1 toxin. Single product, funded and run by Procter & Gamble."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-cups",
    "label": "FDA: Menstrual cups",
    "summary": "FDA treats menstrual discs as menstrual cups; empty every 8 to 12 hours, wash with soap and water and boil between cycles, check with a gynecologist if you have an IUD, and stop if you get itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/menstrual-cup",
    "label": "Cleveland Clinic: Menstrual cups",
    "summary": "Cups can be worn up to about 12 hours and leak about as often as tampons or less; most people need about 3 cycles to get used to them. Not a good fit with uterine prolapse; rare problems include irritation, allergy, UTI and possible IUD dislodgement."
   }
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade silicone",
    "text": "Soft, flexible body that collects (not absorbs) menstrual fluid. In a P&G-funded trial of one silicone cup (n=62), there were no safety concerns from extractables and no effect on S. aureus growth or TSST-1 toxin production. A 2019 systematic review found cups leak about as much as or less than pads and tampons.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36370636/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-viv-for-your-v-viv-menstrual-cup-and-disc-wash": {
  "ingredientScience": [
   {
    "name": "Tea tree oil",
    "text": "Plant oil included in the wash (per the Viv starter kit listing). NCCIH says small studies suggest topical tea tree oil may help acne and athlete's foot, but it has not been studied for cleaning menstrual products, and it can cause skin redness or irritation in some people.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/tea-tree-oil",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-foodmarble-aire-2": {
  "ingredientScience": [
   {
    "name": "Hydrogen breath sensor",
    "text": "Measures breath hydrogen after meals to show gut fermentation. In a validation study (n=19), the first-generation AIRE's hydrogen readings correlated strongly with a lab analyzer (r > 0.8) during lactose and milk challenges, but about 26% of readings hit the device's ceiling (81 ppm).",
    "citations": [
     {
      "url": "https://doi.org/10.3390/nu11071636",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Methane breath sensor",
    "text": "Measures breath methane, linked to slower transit. No independent validation of the methane sensor was found; a FoodMarble-coauthored conference abstract (about 700 users) reported breath gases fell after bowel movements, most in people with constipation.",
    "citations": [
     {
      "url": "https://doi.org/10.14309/01.ajg.0001032476.15556.90",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-miralax-peg-3350": {
  "whoItsFor": [
   "Adults and teens 17+ with occasional constipation who want relief in 1 to 3 days",
   "People who want a tasteless powder that mixes into any drink",
   "Not the pick if you are allergic to polyethylene glycol, have kidney disease (unless a doctor supervises), or need a laxative for more than 7 days",
   "Ask a doctor first if you have nausea, vomiting, belly pain, IBS or a bowel change lasting over 2 weeks"
  ],
  "howToUse": {
   "intro": "Adults and children 17 and older, once a day. Children 16 and under: ask a doctor.",
   "steps": [
    "Fill the cap to the top of the white section (17 g).",
    "Stir and fully dissolve in 4 to 8 oz of any hot, cold or room-temperature drink, with no clumps, then drink.",
    "Do not mix with starch-based thickeners used for swallowing problems.",
    "Do not use for more than 7 days unless your doctor says so."
   ],
   "sourceUrl": "https://www.miralax.com/products/miralax",
   "sourceLabel": "miralax.com"
  },
  "ingredientScience": [
   {
    "name": "Polyethylene glycol 3350 (17 g)",
    "text": "Osmotic laxative that holds water in the stool to soften it. A meta-analysis of 20 RCTs in adults found PEG added about 2 bowel movements a week versus placebo and about 1 more than lactulose; a 14-day placebo-controlled trial (n=65) found no mucosal harm and similar side effects to placebo.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/20584228/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-seeking-health-dao-enzyme-formerly-histamine-dig": {
  "whoItsFor": [
   "People who get gut symptoms after high-histamine foods or drinks and want to try an enzyme before meals",
   "People already working with a clinician on a low-histamine or elimination plan",
   "Not the pick if you are vegetarian or vegan, avoid pork (the DAO is from pork kidney), or are pregnant without your provider's OK"
  ],
  "scienceSources": [
   {
    "url": "https://doi.org/10.1007/s10068-019-00627-3",
    "label": "Schnedl 2019, Food Science and Biotechnology",
    "summary": "open-label pilot study, 28 people with histamine intolerance took DAO capsules before meals for 4 weeks; all 22 symptom scores improved and worsened again after stopping. No control group, small, self-reported."
   },
   {
    "url": "https://doi.org/10.3390/nu14132621",
    "label": "Kettner 2022, Nutrients",
    "summary": "lab study of a yeast-derived DAO tablet; about 30% of histamine broke down in 90 minutes under simulated gut conditions. No human data, and a different DAO source from this porcine product."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/histamine-intolerance",
    "label": "Cleveland Clinic: Histamine intolerance",
    "summary": "Symptoms can include diarrhea, bloating, nausea, headache and flushing; there is no proven test, the AAAAI does not recognize it as a condition, and treatment is finding and avoiding trigger foods with a provider."
   }
  ],
  "ingredientScience": [
   {
    "name": "Diamine oxidase (porcine kidney extract, 30,000 HDU)",
    "text": "Enzyme that breaks down histamine from food in the gut. One open-label pilot (n=28) reported fewer symptoms over 4 weeks of DAO before meals; there are no placebo-controlled trials in the sources read, and Cleveland Clinic says the low-DAO theory has not been validated.",
    "citations": [
     {
      "url": "https://doi.org/10.1007/s10068-019-00627-3",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-squatty-potty-original-7-toilet-stool": {
  "ingredientScience": [
   {
    "name": "Knees-above-hips posture (7 inch stool)",
    "text": "Raises the knees to straighten the angle of the rectum during a bowel movement. In a crossover study of 52 healthy adults, using a toilet stool for 2 weeks was linked to more complete emptying (OR 3.64) and less straining (OR 0.23), and shorter time on the toilet. Healthy volunteers only, not a randomized trial.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/30346317/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-aveda-invati-ultra-advanced-revitalizing-scalp-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1159/000481141",
    "label": "Dhurat 2017, Skin Pharmacology and Physiology",
    "summary": "open-label randomized trial in 210 men with pattern hair loss; a 0.2% caffeine liquid was non-inferior to 5% minoxidil on change in anagen hairs at 6 months (about 10.6% vs 11.7%). Men only, unblinded, and a different caffeine product."
   },
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   }
  ],
  "ingredientScience": [
   {
    "name": "Caffeine",
    "text": "Topical stimulant studied for hair follicles. In an open-label trial of 210 men, a 0.2% caffeine liquid was non-inferior to 5% minoxidil on anagen hairs at 6 months; no trial has tested caffeine in a women's scalp serum like this one.",
    "citations": [
     {
      "url": "https://doi.org/10.1159/000481141",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Panax ginseng, ginger, turmeric, amla and eclipta extracts",
    "text": "Botanical blend marketed for scalp and follicle 'vitality'. No human trial of this blend was found; a 2025 review notes most botanical hair actives are backed only by small, combination-product studies.",
    "citations": [
     {
      "url": "https://doi.org/10.4103/ijt.ijt_8_23",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-bigvita-scalp-serum-plus": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
    "label": "AAD: Female pattern hair loss",
    "summary": "Minoxidil (FDA-approved 2% and 5%) is the most-recommended treatment and takes 6 to 12 months; FDA-cleared at-home laser devices may help; biotin and folic acid generally showed no effect, and hair loss shampoos can make hair look fuller but cannot regrow hair."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/hair-loss/diagnosis-treatment/drc-20372932",
    "label": "Mayo Clinic: Hair loss diagnosis and treatment",
    "summary": "Minoxidil takes at least 6 months and must be continued; an FDA-cleared low-level laser device is an option for hereditary hair loss, but evidence is limited to a few small studies; see a doctor to find the cause."
   }
  ]
 },
 "p-bonafide-silvessa-hair-serum-silvessa-strengthening-hair-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1093/cdn/nzab037_084",
    "label": "Sylla 2021, Current Developments in Nutrition (conference abstract)",
    "summary": "open-label, no control, 12 healthy women used a capsule plus hair serum with magnesium biotinate and inositol-stabilized arginine silicate for 3 months; 92% self-reported more volume and 82% more thickness. Tiny, self-reported, paid participants, funded by Bonafide's parent JDS Therapeutics, and not the serum alone."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39148962/",
    "label": "Yelich 2024, J Clin Aesthet Dermatol",
    "summary": "systematic review of 3 studies; the best one, a double-blind placebo-controlled trial, found no difference between biotin and placebo for hair growth."
   }
  ]
 },
 "p-california-naturals-re-gro-anti-thinning-scalp-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   },
   {
    "url": "https://doi.org/10.1159/000509905",
    "label": "Evron 2020, Skin Appendage Disorders",
    "summary": "systematic review of 5 RCTs and 2 cohort studies of oral and topical saw palmetto products; reported improvements in hair quality and count, but the authors say robust high-quality data are lacking and most products were combinations."
   },
   {
    "url": "https://doi.org/10.1159/000481141",
    "label": "Dhurat 2017, Skin Pharmacology and Physiology",
    "summary": "open-label randomized trial in 210 men with pattern hair loss; a 0.2% caffeine liquid was non-inferior to 5% minoxidil on change in anagen hairs at 6 months (about 10.6% vs 11.7%). Men only, unblinded, and a different caffeine product."
   }
  ],
  "ingredientScience": [
   {
    "name": "Capixyl (5%; acetyl tetrapeptide-3 plus red clover extract)",
    "text": "Cosmetic peptide marketed to support follicles and density. A 2025 review found studies of branded peptide and botanical actives (Capixyl, Procapil, Redensyl) were small, mostly of combination products and rarely compared with minoxidil.",
    "citations": [
     {
      "url": "https://doi.org/10.4103/ijt.ijt_8_23",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Caffeine",
    "text": "Topical stimulant studied for hair follicles. In an open-label trial of 210 men, a 0.2% caffeine liquid was non-inferior to 5% minoxidil on anagen hairs at 6 months; no trial has tested caffeine in a women's scalp serum like this one.",
    "citations": [
     {
      "url": "https://doi.org/10.1159/000481141",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Saw palmetto (Serenoa serrulata) extract",
    "text": "Botanical said to block DHT. A systematic review of 5 RCTs and 2 cohort studies saw some benefit from saw palmetto products, but the authors said high-quality data are lacking.",
    "citations": [
     {
      "url": "https://doi.org/10.1159/000509905",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-caudalie-hair-density-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/ptr.6528",
    "label": "Grothe 2019, Phytotherapy Research",
    "summary": "2% topical pea sprout extract on 10 volunteers raised hair-growth gene markers (FGF7, noggin); a separate oral pilot (n=21) found less hair shedding at 8 weeks. Tiny, uncontrolled, run by the ingredient maker (Mibelle)."
   },
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hydroxylated hydrolyzed grape seed oil (VineOxyl)",
    "text": "Brand-patented grapeseed-derived active marketed for density. No independent study of VineOxyl was found; Caudalie's own figures come from a 39-person, 90-day test with dermatological scoring.",
    "citations": [
     {
      "url": "https://us.caudalie.com/p/581R2/581r2.html",
      "label": "us.caudalie.com"
     }
    ]
   },
   {
    "name": "Pea sprout extract (Pisum sativum)",
    "text": "Botanical marketed (as AnaGain) to support the hair growth phase. A 2% topical extract raised hair-growth gene markers in 10 volunteers and an oral version cut shedding in a 21-person pilot; studies were tiny, uncontrolled and run by the ingredient maker.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/ptr.6528",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-cecred-restoring-hair-and-edge-drops": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   },
   {
    "url": "https://doi.org/10.1159/000462981",
    "label": "Patel 2017, Skin Appendage Disorders",
    "summary": "review found biotin helped hair only in 18 case reports of people with an underlying deficiency or disorder; no evidence it helps hair loss in healthy people."
   }
  ]
 },
 "p-cocoandeve-tripeptide-hair-density-serum": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
    "label": "AAD: Female pattern hair loss",
    "summary": "Minoxidil (FDA-approved 2% and 5%) is the most-recommended treatment and takes 6 to 12 months; FDA-cleared at-home laser devices may help; biotin and folic acid generally showed no effect, and hair loss shampoos can make hair look fuller but cannot regrow hair."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/hair-loss/diagnosis-treatment/drc-20372932",
    "label": "Mayo Clinic: Hair loss diagnosis and treatment",
    "summary": "Minoxidil takes at least 6 months and must be continued; an FDA-cleared low-level laser device is an option for hereditary hair loss, but evidence is limited to a few small studies; see a doctor to find the cause."
   }
  ]
 },
 "p-everist-everboost-multi-peptide-scalp-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   },
   {
    "url": "https://doi.org/10.1159/000481141",
    "label": "Dhurat 2017, Skin Pharmacology and Physiology",
    "summary": "open-label randomized trial in 210 men with pattern hair loss; a 0.2% caffeine liquid was non-inferior to 5% minoxidil on change in anagen hairs at 6 months (about 10.6% vs 11.7%). Men only, unblinded, and a different caffeine product."
   }
  ],
  "ingredientScience": [
   {
    "name": "Biotinoyl tripeptide-1",
    "text": "Cosmetic peptide marketed to support follicles and density. A 2025 review found studies of branded peptide and botanical actives (Capixyl, Procapil, Redensyl) were small, mostly of combination products and rarely compared with minoxidil.",
    "citations": [
     {
      "url": "https://doi.org/10.4103/ijt.ijt_8_23",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Caffeine",
    "text": "Topical stimulant studied for hair follicles. In an open-label trial of 210 men, a 0.2% caffeine liquid was non-inferior to 5% minoxidil on anagen hairs at 6 months; no trial has tested caffeine in a women's scalp serum like this one.",
    "citations": [
     {
      "url": "https://doi.org/10.1159/000481141",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-hairmax-laserband-82-comfortflex": {
  "ingredientScience": [
   {
    "name": "Low-level red laser light (82 diodes, 655 nm)",
    "text": "Light therapy aimed at hair follicles in pattern hair loss. A sham-controlled RCT of HairMax Lasercomb models (n=269, 141 women) found more terminal hair density gain than sham over 26 weeks; Mayo Clinic calls laser evidence limited to a few small studies.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/24474647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-infiniwell-ptd-dbm": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.3390/cells12040555",
    "label": "Ryu 2023, Cells",
    "summary": "lab and mouse study; blocking CXXC5, by gene knockout or the PTD-DBM peptide, reversed prostaglandin D2-linked suppression of hair growth and helped wound-induced hair regrowth. Preclinical only, no human data."
   },
   {
    "url": "https://doi.org/10.3390/cells14110779",
    "label": "Mehta 2025, Cells",
    "summary": "narrative review of Wnt/beta-catenin-targeting approaches including PTD-DBM; the authors say efficacy and safety still need validation in people."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
    "label": "AAD: Female pattern hair loss",
    "summary": "Minoxidil (FDA-approved 2% and 5%) is the most-recommended treatment and takes 6 to 12 months; FDA-cleared at-home laser devices may help; biotin and folic acid generally showed no effect, and hair loss shampoos can make hair look fuller but cannot regrow hair."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/hair-loss/diagnosis-treatment/drc-20372932",
    "label": "Mayo Clinic: Hair loss diagnosis and treatment",
    "summary": "Minoxidil takes at least 6 months and must be continued; an FDA-cleared low-level laser device is an option for hereditary hair loss, but evidence is limited to a few small studies; see a doctor to find the cause."
   }
  ]
 },
 "p-irestore-professional-hair-growth-system": {
  "ingredientScience": [
   {
    "name": "Low-level red light (82 laser diodes plus 200 LEDs)",
    "text": "Light therapy aimed at follicles in hereditary hair thinning. A sham-controlled RCT of a home laser helmet (n=40, 20 women) found greater gains in hair density and diameter at 24 weeks; Mayo Clinic says laser evidence is limited to a few small studies.",
    "citations": [
     {
      "url": "https://doi.org/10.1007/s10103-018-02699-9",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-kerastase-chronologiste-longevity-potion-scalp-serum": {
  "ingredientScience": [
   {
    "name": "Pro-Xylane (hydroxypropyl tetrahydropyrantriol), 3%",
    "text": "L'Oreal molecule said to boost glycosaminoglycans at the hair root and scalp. Published work on Pro-Xylane covers facial skin aging, mostly in L'Oreal-affiliated studies; no published study on hair or scalp outcomes was found.",
    "citations": [
     {
      "url": "https://doi.org/10.12677/acm.2026.16103477",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-kerastase-specifique-potentialiste-hair-and-scalp-serum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27315170/",
    "label": "Szollosi 2016, Experimental Dermatology",
    "summary": "lab study in human skin cells; Bifidobacterium longum extracts raised skin barrier and antimicrobial peptide markers. Cells only, no scalp or hair data, co-funded by L'Oreal."
   }
  ],
  "ingredientScience": [
   {
    "name": "Bifidus prebiotic (10%)",
    "text": "Bacterial ferment marketed to balance the scalp microbiome and soothe. Lab work shows B. longum extract supports skin cell barrier markers, but no human scalp or hair trial was found.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27315170/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Vitamin C derivative (1%)",
    "text": "Antioxidant (brand says it neutralizes daily oxidative stress). No study of this ingredient on scalp or hair was found; the brand's claims come from a consumer feel survey.",
    "citations": [
     {
      "url": "https://www.kerastase-usa.com/collections/specifique/potentialiste-hair-and-scalp-serum.html",
      "label": "kerastase-usa.com"
     }
    ]
   }
  ]
 },
 "p-le-jardin-switzerland-the-hair-multiplier-hair-growth-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1159/000481141",
    "label": "Dhurat 2017, Skin Pharmacology and Physiology",
    "summary": "open-label randomized trial in 210 men with pattern hair loss; a 0.2% caffeine liquid was non-inferior to 5% minoxidil on change in anagen hairs at 6 months (about 10.6% vs 11.7%). Men only, unblinded, and a different caffeine product."
   },
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   }
  ],
  "ingredientScience": [
   {
    "name": "Caffeine",
    "text": "Topical stimulant studied for hair follicles. In an open-label trial of 210 men, a 0.2% caffeine liquid was non-inferior to 5% minoxidil on anagen hairs at 6 months; no trial has tested caffeine in this serum or in women.",
    "citations": [
     {
      "url": "https://doi.org/10.1159/000481141",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Edelweiss (Leontopodium alpinum), amaranth seed extract and sodium hyaluronate",
    "text": "Botanical and hydrating actives in the brand's 'Swiss 7-Stem Concentrate'. No human hair study of these ingredients was found; the brand's only data are an 80-person self-reported survey.",
    "citations": [
     {
      "url": "https://lejardinswitzerland.com/products/the-hair-multiplier",
      "label": "lejardinswitzerland.com"
     }
    ]
   }
  ]
 },
 "p-lilyeve-growturn-ampoule": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1159/000481141",
    "label": "Dhurat 2017, Skin Pharmacology and Physiology",
    "summary": "open-label randomized trial in 210 men with pattern hair loss; a 0.2% caffeine liquid was non-inferior to 5% minoxidil on change in anagen hairs at 6 months (about 10.6% vs 11.7%). Men only, unblinded, and a different caffeine product."
   },
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
    "label": "AAD: Female pattern hair loss",
    "summary": "Minoxidil (FDA-approved 2% and 5%) is the most-recommended treatment and takes 6 to 12 months; FDA-cleared at-home laser devices may help; biotin and folic acid generally showed no effect, and hair loss shampoos can make hair look fuller but cannot regrow hair."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/hair-loss/diagnosis-treatment/drc-20372932",
    "label": "Mayo Clinic: Hair loss diagnosis and treatment",
    "summary": "Minoxidil takes at least 6 months and must be continued; an FDA-cleared low-level laser device is an option for hereditary hair loss, but evidence is limited to a few small studies; see a doctor to find the cause."
   }
  ]
 },
 "p-maelove-full-follicle-advanced-scalp-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   },
   {
    "url": "https://doi.org/10.1159/000481141",
    "label": "Dhurat 2017, Skin Pharmacology and Physiology",
    "summary": "open-label randomized trial in 210 men with pattern hair loss; a 0.2% caffeine liquid was non-inferior to 5% minoxidil on change in anagen hairs at 6 months (about 10.6% vs 11.7%). Men only, unblinded, and a different caffeine product."
   }
  ],
  "ingredientScience": [
   {
    "name": "Caffeine",
    "text": "Topical stimulant studied for hair follicles. In an open-label trial of 210 men, a 0.2% caffeine liquid was non-inferior to 5% minoxidil on anagen hairs at 6 months; no trial has tested caffeine in this serum or in women.",
    "citations": [
     {
      "url": "https://doi.org/10.1159/000481141",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Acetyl tetrapeptide-3 with red clover extract",
    "text": "Peptide plus botanical pair (the components of Capixyl) marketed to reduce shedding. A 2025 review found studies of Capixyl-type actives were small, mostly of combination products and rarely compared with minoxidil.",
    "citations": [
     {
      "url": "https://doi.org/10.4103/ijt.ijt_8_23",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-mdhair-regrowth-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1159/000509905",
    "label": "Evron 2020, Skin Appendage Disorders",
    "summary": "systematic review of 5 RCTs and 2 cohort studies of oral and topical saw palmetto products; reported improvements in hair quality and count, but the authors say robust high-quality data are lacking and most products were combinations."
   },
   {
    "url": "https://doi.org/10.4103/ijt.ijt_8_23",
    "label": "Bikash 2025, International Journal of Trichology",
    "summary": "review of 24 articles and technical files on marketed topical actives (Redensyl, Procapil, Capixyl, Baicapil, AnaGain, saw palmetto, pumpkin seed oil, rosemary oil and others); results looked promising but studies were small, mostly of combination products, rarely compared with standard treatment and some had conflicts of interest."
   }
  ]
 },
 "p-najeau-follicle-drops": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
    "label": "AAD: Female pattern hair loss",
    "summary": "Minoxidil (FDA-approved 2% and 5%) is the most-recommended treatment and takes 6 to 12 months; FDA-cleared at-home laser devices may help; biotin and folic acid generally showed no effect, and hair loss shampoos can make hair look fuller but cannot regrow hair."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/hair-loss/diagnosis-treatment/drc-20372932",
    "label": "Mayo Clinic: Hair loss diagnosis and treatment",
    "summary": "Minoxidil takes at least 6 months and must be continued; an FDA-cleared low-level laser device is an option for hereditary hair loss, but evidence is limited to a few small studies; see a doctor to find the cause."
   }
  ]
 },
 "p-nutrafol-balance": {
  "whoItsFor": [
   "Women 45+ with thinning hair around perimenopause or menopause",
   "People who want a daily supplement backed by a placebo-controlled trial in menopausal women",
   "Not the pick if you are pregnant or breastfeeding (brand says not intended for them)",
   "Not the pick if you have a thyroid or autoimmune condition, since it contains ashwagandha"
  ],
  "howToUse": {
   "intro": "Nutrafol's directions for its hair growth supplements, including Women's Balance.",
   "steps": [
    "Take 4 capsules once a day, all at once.",
    "Take with a meal that includes some healthy fat (for example olive oil, avocado or nut butter).",
    "Use daily for 3 to 6 months to judge results."
   ],
   "sourceUrl": "https://help.nutrafol.com/hc/en-us/articles/52458995467027-What-is-the-best-way-to-take-Nutrafol-Hair-Growth-Nutraceuticals-Women-Men-Men-50-Women-s-Balance-Postpartum-Women-s-Vegan",
   "sourceLabel": "help.nutrafol.com"
  },
  "warnings": [
   "Brand: not intended for pregnant or breastfeeding women; check with a doctor before starting, especially if you use a GLP-1 medication. https://nutrafol.com/hair/women/product/core/balance/",
   "Contains ashwagandha: NIH reports rare liver injury, advises avoiding it with thyroid or autoimmune conditions, and notes interactions with diabetes, blood pressure, thyroid and sedative drugs. https://www.nccih.nih.gov/health/ashwagandha",
   "Contains saw palmetto and marine collagen; check the label if you have fish allergies or take other medicines. https://www.nccih.nih.gov/health/saw-palmetto"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33400421/",
    "label": "Ablon 2021, Journal of Drugs in Dermatology",
    "summary": "6-month double-blind placebo-controlled RCT of Nutrafol Women's Balance in 70 peri-, meno- and postmenopausal women with self-perceived thinning (40 active, 30 placebo); total hair counts rose vs placebo at 90 and 180 days and shedding fell about 32% by day 180; well tolerated. Small, brand-linked authors."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41171588/",
    "label": "Draelos 2025, Dermatology and Therapy",
    "summary": "6-month prospective multi-arm study (244 completers) of Nutrafol formulas including Balance and Postpartum subgroups; hair shaft diameter rose and broken and shed hairs fell in all groups. No placebo arm, authors from the maker (Nutraceutical Wellness)."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
    "label": "AAD: Female pattern hair loss",
    "summary": "Minoxidil (FDA-approved 2% and 5%) is the most-recommended treatment and takes 6 to 12 months; FDA-cleared at-home laser devices may help; biotin and folic acid generally showed no effect, and hair loss shampoos can make hair look fuller but cannot regrow hair."
   },
   {
    "url": "https://www.nccih.nih.gov/health/ashwagandha",
    "label": "NCCIH: Ashwagandha",
    "summary": "May be safe for up to about 3 months; rare liver injury cases reported; avoid in pregnancy and breastfeeding and with thyroid or autoimmune conditions; may interact with diabetes, blood pressure, thyroid and sedative drugs."
   },
   {
    "url": "https://www.nccih.nih.gov/health/saw-palmetto",
    "label": "NCCIH: Saw palmetto",
    "summary": "Generally well tolerated with mild side effects, but evidence for hair loss is too limited to draw conclusions; may be unsafe in pregnancy or breastfeeding."
   }
  ]
 },
 "p-nutrafol-hair-serum-women-s-scalp-serum-1-oz": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/ptr.6528",
    "label": "Grothe 2019, Phytotherapy Research",
    "summary": "2% topical pea sprout extract on 10 volunteers raised hair-growth gene markers (FGF7, noggin); a separate oral pilot (n=21) found less hair shedding at 8 weeks. Tiny, uncontrolled, run by the ingredient maker (Mibelle)."
   }
  ],
  "ingredientScience": [
   {
    "name": "Pea sprout extract",
    "text": "Botanical marketed to support the hair growth phase. A 2% topical extract raised hair-growth gene markers in 10 volunteers and an oral version cut shedding in a 21-person pilot; studies were tiny, uncontrolled and run by the ingredient maker.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/ptr.6528",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Ashwagandha exosomes and Irish moss peptides",
    "text": "Brand actives marketed for thicker, fuller-looking hair. No published human study of either ingredient on hair was found; Nutrafol cites internal unpublished data.",
    "citations": [
     {
      "url": "https://nutrafol.com/hair/women/product/scalp/hair-serum/",
      "label": "nutrafol.com"
     }
    ]
   }
  ]
 },
 "p-nutrafol-postpartum": {
  "whoItsFor": [
   "Women in the first year after giving birth who are noticing extra shedding",
   "People who want a daily supplement made for postpartum hair changes",
   "Not the pick if you are pregnant (brand says it is for after childbirth only)",
   "Not the pick if you are breastfeeding unless your doctor agrees: the page says it is not intended for lactating women even though it is marketed as breastfeeding friendly"
  ],
  "howToUse": {
   "intro": "Nutrafol's directions for its hair growth supplements, including Postpartum.",
   "steps": [
    "Take 4 capsules once a day, all at once.",
    "Take with a meal that includes some healthy fat.",
    "The brand suggests 3 to 6 months of use or longer."
   ],
   "sourceUrl": "https://help.nutrafol.com/hc/en-us/articles/52458995467027-What-is-the-best-way-to-take-Nutrafol-Hair-Growth-Nutraceuticals-Women-Men-Men-50-Women-s-Balance-Postpartum-Women-s-Vegan",
   "sourceLabel": "help.nutrafol.com"
  },
  "warnings": [
   "Brand page says it is not intended for pregnant or lactating women and is for use after childbirth; ask your doctor before using while breastfeeding. https://nutrafol.com/hair/women/product/core/postpartum/",
   "Contains marine collagen and DHA omega-3s; the page does not state fish or shellfish sources, so check the label if you have allergies. https://nutrafol.com/hair/women/product/core/postpartum/",
   "AAD notes postpartum shedding usually resolves on its own by the first birthday; see a dermatologist if it does not. https://www.aad.org/public/diseases/hair-loss/insider/new-moms"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41171588/",
    "label": "Draelos 2025, Dermatology and Therapy",
    "summary": "6-month prospective multi-arm study (244 completers) of Nutrafol formulas including Balance and Postpartum subgroups; hair shaft diameter rose and broken and shed hairs fell in all groups. No placebo arm, authors from the maker (Nutraceutical Wellness)."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/hair-loss/insider/new-moms",
    "label": "AAD: Hair loss in new moms",
    "summary": "Postpartum shedding is temporary telogen effluvium that peaks around 4 months after birth and usually resolves by the baby's first birthday without treatment; see a dermatologist if fullness has not returned after a year."
   }
  ]
 },
 "p-patricks-plus-set-anti-hair-loss-shampoo-and-conditioner": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.7454/jdvi.v8i2.1200",
    "label": "Prospective study 2024, J Gen-Proced Dermatol Venereol Indones",
    "summary": "uncontrolled, 110 enrolled, 70 completed; a leave-on mix of Procapil, Redensyl, Capixyl, Baicapil and AnaGain raised hair density and anagen:telogen ratio over 16 weeks. No control group, high dropout, not a rinse-off shampoo."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37292551/",
    "label": "Pavithra 2023, Cureus",
    "summary": "RCT, n=54 men; topical Procapil vs Redensyl/saw palmetto/biotin, both with PRP injections; graded photo scores differed between groups. Men only, combined with PRP, no effect sizes."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37990760/",
    "label": "Samadi 2023, J Cosmet Dermatol",
    "summary": "single-group trial, n=20 men; caffeine plus Procapil 3% leave-on cut hair fall 26.9% at 12 weeks, but hair count and density did not change. No control, sponsor-affiliated author."
   }
  ],
  "ingredientScience": [
   {
    "name": "Redensyl, Capixyl, Procapil and Baicapil (peptide and plant-extract complexes)",
    "text": "Supplier-branded actives marketed to support follicles and reduce shedding. Published human data are small, mostly uncontrolled studies of leave-on products, often in men only; no controlled trial of this rinse-off shampoo and conditioner was found.",
    "citations": [
     {
      "url": "https://doi.org/10.7454/jdvi.v8i2.1200",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-popmask-popband-cherry-pie-no-dent-hair-ties": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34467569/",
    "label": "Afifi 2021, Pediatr Dermatol",
    "summary": "narrative review; traction alopecia comes from styles that repeatedly pull on follicles, is reversible early, and education and less tension can prevent permanent scarring. Not a study of any hair tie."
   }
  ]
 },
 "p-prose-custom-scalp-serum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25842469/",
    "label": "Panahi 2015, Skinmed",
    "summary": "randomized single-blind trial, n=100 with androgenetic alopecia; rosemary oil and minoxidil 2% both raised hair count at 6 months with no difference between groups. Single small trial of rosemary oil, not this custom serum."
   }
  ],
  "ingredientScience": [
   {
    "name": "Rosemary extract (in some custom formulas)",
    "text": "Botanical included for scalp and hair support. One randomized trial (n=100) found rosemary oil comparable to minoxidil 2% for hair count at 6 months; the dose and form in a Prose formula are not published.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25842469/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-refilled-cytokine-effector-plus": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
    "label": "AAD: Female pattern hair loss",
    "summary": "Topical minoxidil 2% or 5% is the most-recommended treatment for women and needs 6 to 12 months of continuous use; hair loss shampoos and similar products can make hair look fuller but cannot regrow hair."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/hair-loss/diagnosis-treatment/drc-20372932",
    "label": "Mayo Clinic: Hair loss diagnosis and treatment",
    "summary": "Over-the-counter minoxidil applied once daily for women can take six months or more to work and must be continued; possible side effects include scalp irritation and unwanted hair growth nearby."
   }
  ]
 },
 "p-revian-red-hair-growth-system": {
  "ingredientScience": [
   {
    "name": "Red (660 nm) and orange (620 nm) LED light, 1.0 J/cm2",
    "text": "Photobiomodulation aimed at follicles in pattern hair loss. A 2021 review says several randomized trials show light therapy is safe and potentially effective for hair loss, with limits including cost, nonstandard protocols and bias risk; AAD notes long-term safety and effectiveness are not yet known.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33377535/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-stripes-the-crown-pleaser-ectoine-densifying-and-hydrating-hair-mask": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35038127/",
    "label": "Kauth 2022, Dermatol Ther",
    "summary": "systematic review of 6 studies (5 atopic dermatitis, 1 retinoid dermatitis); 5.5-7% ectoine creams improved dryness and itch and were well tolerated. Skin, not hair; first author works for an ectoine maker."
   }
  ],
  "ingredientScience": [
   {
    "name": "Ectoine",
    "text": "Moisture-binding protectant. Ectoine creams improved dryness and itch in barrier-impaired skin in a 6-study systematic review; no studies on hair thickness or hair loss were found.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/35038127/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-the-ordinary-multi-peptide-serum-for-hair-density": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.7454/jdvi.v8i2.1200",
    "label": "Prospective study 2024, J Gen-Proced Dermatol Venereol Indones",
    "summary": "uncontrolled, 70 of 110 completed; a leave-on mix of Procapil, Redensyl, Capixyl, Baicapil and AnaGain improved hair density and thickness over 16 weeks. Similar actives to this serum, but not this product; no control."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29055953/",
    "label": "Dhurat 2017, Skin Pharmacol Physiol",
    "summary": "open-label RCT, n=210 men; 0.2% caffeine liquid was noninferior to 5% minoxidil for anagen hair change at 6 months. Men only, unblinded."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37990760/",
    "label": "Samadi 2023, J Cosmet Dermatol",
    "summary": "single-group trial, n=20 men; caffeine plus Procapil 3% cut hair fall 26.9% at 12 weeks, but count and density did not change. No control."
   }
  ],
  "ingredientScience": [
   {
    "name": "Redensyl, Procapil, Capixyl, Baicapil, AnaGain",
    "text": "Peptide and plant-extract complexes marketed to support the hair growth phase. Only small uncontrolled studies of combination products, mostly in men; no controlled trial of this serum.",
    "citations": [
     {
      "url": "https://doi.org/10.7454/jdvi.v8i2.1200",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Caffeine",
    "text": "Scalp stimulant studied for androgenetic alopecia. One open-label RCT in 210 men found a 0.2% caffeine liquid noninferior to 5% minoxidil on anagen hairs at 6 months; women were not studied.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29055953/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-vegamour-gro-advanced-gel-serum-pen": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29055953/",
    "label": "Dhurat 2017, Skin Pharmacol Physiol",
    "summary": "open-label RCT, n=210 men; 0.2% caffeine liquid was noninferior to 5% minoxidil for anagen hair change at 6 months. Men only, unblinded, different product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37990760/",
    "label": "Samadi 2023, J Cosmet Dermatol",
    "summary": "single-group trial, n=20 men; caffeine plus Procapil 3% cut hair fall 26.9% at 12 weeks; no control and density unchanged."
   }
  ],
  "ingredientScience": [
   {
    "name": "Caffeine",
    "text": "Scalp stimulant studied for androgenetic alopecia. An open-label RCT in 210 men found 0.2% caffeine liquid noninferior to 5% minoxidil at 6 months; Vegamour does not state its caffeine level.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29055953/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Biotinoyl tripeptide-1 and acetyl tetrapeptide-3 (Procapil/Capixyl-type peptides)",
    "text": "Peptides marketed to reduce shedding. Only small uncontrolled studies of combination products, mostly in men.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37990760/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-vegamour-gro-advanced-hair-serum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29055953/",
    "label": "Dhurat 2017, Skin Pharmacol Physiol",
    "summary": "open-label RCT, n=210 men; 0.2% caffeine liquid was noninferior to 5% minoxidil for anagen hair change at 6 months. Men only, unblinded, different product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37990760/",
    "label": "Samadi 2023, J Cosmet Dermatol",
    "summary": "single-group trial, n=20 men; caffeine plus Procapil 3% cut hair fall 26.9% at 12 weeks; no control and density unchanged."
   }
  ],
  "ingredientScience": [
   {
    "name": "Caffeine",
    "text": "Scalp stimulant studied for androgenetic alopecia. An open-label RCT in 210 men found 0.2% caffeine liquid noninferior to 5% minoxidil at 6 months; Vegamour does not state its caffeine level.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29055953/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Biotinoyl tripeptide-1 and acetyl tetrapeptide-3",
    "text": "Peptides marketed to reduce shedding. Only small uncontrolled studies of combination products, mostly in men.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37990760/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-vegamour-gro-hair-serum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29055953/",
    "label": "Dhurat 2017, Skin Pharmacol Physiol",
    "summary": "open-label RCT, n=210 men; 0.2% caffeine liquid was noninferior to 5% minoxidil for anagen hair change at 6 months. Men only, unblinded, different product."
   }
  ]
 },
 "p-womens-rogaine-foam": {
  "whoItsFor": [
   "Women 18+ with gradual, hereditary thinning on the top of the scalp",
   "Anyone ready to apply it every day for 3 to 6 months, and keep using it to keep the regrowth",
   "Not the pick if your hair loss is sudden, patchy, linked to childbirth, of unknown cause, or you have no family history of hair loss",
   "Not the pick if you are pregnant, planning a pregnancy or breastfeeding, or have heart disease without asking a doctor first"
  ],
  "howToUse": {
   "intro": "From the Drug Facts label. Using more, or more often, will not improve results.",
   "steps": [
    "Apply half a capful once a day directly to the scalp in the thinning area.",
    "Massage it in with your fingers.",
    "Wash your hands well after applying.",
    "Keep using it daily: results may take about 3 months, or 6 months for some women, and hair loss returns if you stop.",
    "Stop and ask a doctor if there is no regrowth after 6 months."
   ],
   "sourceUrl": "https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22womens+rogaine%22&limit=3",
   "sourceLabel": "api.fda.gov"
  },
  "ingredientScience": [
   {
    "name": "Minoxidil 5%",
    "text": "FDA-approved OTC drug that regrows hair in female pattern hair loss. AAD calls topical minoxidil the most-recommended treatment for female pattern hair loss; it needs 6 to 12 months of continuous use and shedding can rise for the first 2 to 8 weeks.",
    "citations": [
     {
      "url": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-elitone": {
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor muscle training for at least 3 months is the main first treatment for stress incontinence; electrical stimulation is used mainly if you cannot contract your pelvic floor on your own, and pads only manage leaks."
   },
   {
    "url": "https://www.nice.org.uk/guidance/htg636/informationforpublic",
    "label": "NICE: Transcutaneous electrical neuromuscular stimulation for urinary incontinence",
    "summary": "NICE says there is not enough evidence about how well external electrical stimulation works for urinary incontinence, so it should only be used with special arrangements and follow-up."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment",
    "label": "NIDDK: Treatments for bladder control problems",
    "summary": "Self-care includes lifestyle changes, Kegel exercises and bladder training; biofeedback or electrical stimulation can help confirm you are doing pelvic floor exercises correctly."
   }
  ]
 },
 "p-elitone-urge": {
  "clinicalSources": [
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment",
    "label": "NIDDK: Treatments for bladder control problems",
    "summary": "Bladder training, urge suppression and lifestyle changes come first for urge leaks; electrical nerve stimulation, which uses mild pulses to change the bladder's reflexes, is an option when medicines and lifestyle changes don't help."
   },
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Bladder training for at least 6 weeks is usually the first treatment for urge incontinence, followed by medicines if needed; pads only manage leaks."
   },
   {
    "url": "https://www.nice.org.uk/guidance/htg636/informationforpublic",
    "label": "NICE: Transcutaneous electrical neuromuscular stimulation for urinary incontinence",
    "summary": "NICE says there is not enough evidence about how well external electrical stimulation works for urinary incontinence, so it should only be used with special arrangements and follow-up."
   }
  ]
 },
 "p-k-fit-kegel-toner-for-women-model-km518": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29271482/",
    "label": "Stewart 2017, Cochrane Database Syst Rev",
    "summary": "56 trials, 3,781 women; non-implanted electrical stimulation probably improves stress incontinence vs no treatment (moderate certainty, RR 2.31) and may vs sham (low certainty); no clear benefit added to pelvic floor training. Not specific to this device."
   }
  ],
  "ingredientScience": [
   {
    "name": "Intravaginal electrical muscle stimulation",
    "text": "Makes pelvic floor muscles contract to build strength. A Cochrane review found it probably beats no treatment for stress incontinence, but adds no clear benefit to pelvic floor training; NHS uses it mainly when women cannot contract the muscles themselves.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29271482/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-alubri-calming-cream": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33898486/",
    "label": "Raef 2021, Front Med",
    "summary": "narrative review; vulvar itch has many causes (contact and atopic dermatitis, lichen sclerosus, psoriasis, infections) and harms sleep, sex and quality of life, so management means finding the cause. No study of this cream."
   }
  ]
 },
 "p-alubri-intimate-serum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid gel performed similarly to vaginal estrogen on atrophy measures. Few, varied studies; internal use, not an external serum."
   },
   {
    "url": "https://doi.org/10.1002/ijgo.70887",
    "label": "Dahab 2026, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 11 RCTs; vs placebo (3 RCTs) hyaluronic acid improved vaginal health, dryness-related quality of life and sexual function (moderate certainty for QoL), but did less than active comparators. Vaginal use, not this product."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Low estrogen from menopause, breastfeeding or some medicines is the usual cause; OTC moisturizers and lubricants are first steps, along with avoiding scented products, using gentle soap and cotton underwear."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers every few days and water- or silicone-based lubricants are first-line; low-dose vaginal estrogen is an option if symptoms persist."
   }
  ]
 },
 "p-alubri-moisture-renewal-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid gel performed similarly to vaginal estrogen on atrophy measures. Few, varied studies; not this product."
   },
   {
    "url": "https://doi.org/10.1002/ijgo.70887",
    "label": "Dahab 2026, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 11 RCTs; vs placebo (3 RCTs) vaginal hyaluronic acid improved vaginal health, dryness-related quality of life and sexual function (moderate certainty for QoL), but did less than active comparators."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers used every few days and water- or silicone-based lubricants are first-line; low-dose vaginal estrogen is an option if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Low estrogen from menopause, breastfeeding or some medicines is the usual cause; OTC moisturizers and lubricants are first steps. See a clinician if dryness persists or affects sex or daily life."
   }
  ]
 },
 "p-alubri-rejuvenate-restore-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid gel performed similarly to vaginal estrogen. Internal use, not this external kit."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33898486/",
    "label": "Raef 2021, Front Med",
    "summary": "narrative review; vulvar itch has many causes (dermatitis, lichen sclerosus, psoriasis, infections), so management means finding the cause. No study of this product."
   }
  ]
 },
 "p-alubri-vaginal-moisturizing-gel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid gel performed similarly to vaginal estrogen on atrophy, pH and cell maturation. Few, varied studies, no meta-analysis; not this product."
   },
   {
    "url": "https://doi.org/10.1002/ijgo.70887",
    "label": "Dahab 2026, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 11 RCTs; vs placebo (3 RCTs) vaginal hyaluronic acid improved vaginal health, dryness-related quality of life and sexual function (moderate certainty for QoL and sex), but did less than active comparators."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers used every few days and water- or silicone-based lubricants before sex are first-line; low-dose vaginal estrogen is an option if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Low estrogen from menopause, breastfeeding, anti-estrogen drugs or some cancer treatments is the usual cause; OTC moisturizers come first, and see a clinician if dryness persists or affects sex or daily life."
   }
  ]
 },
 "p-alubri-vaginal-wellness-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid gel performed similarly to vaginal estrogen. Few, varied studies; not this product."
   },
   {
    "url": "https://doi.org/10.1002/ijgo.70887",
    "label": "Dahab 2026, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 11 RCTs; vs placebo vaginal hyaluronic acid improved dryness-related quality of life and sexual function (moderate certainty), but did less than active comparators."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers used every few days and water- or silicone-based lubricants before sex are first-line; low-dose vaginal estrogen is an option if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "OTC moisturizers and lubricants are first steps; avoid scented products, use gentle soap and cotton underwear, and see a clinician if dryness persists."
   }
  ]
 },
 "p-bonafide-revaree": {
  "whoItsFor": [
   "Women with vaginal dryness, itching or pain with sex, often from menopause",
   "Anyone wanting a hormone-free option, including dryness from breastfeeding or birth control pills",
   "Not the pick if you rely on condoms: Bonafide says it is not condom compatible",
   "Not the pick if you need contraception or want a lubricant to use during sex"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid performed similarly to vaginal estrogen on atrophy, pH and cell maturation. Few, varied studies; not this product."
   },
   {
    "url": "https://doi.org/10.1002/ijgo.70887",
    "label": "Dahab 2026, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 11 RCTs; vs placebo vaginal hyaluronic acid improved vaginal health, dryness-related quality of life and sexual function (moderate certainty), but did less than active comparators."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers used every few days are first-line for dryness; low-dose vaginal estrogen is an option if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Low estrogen from menopause, breastfeeding or birth control pills is the usual cause; see a clinician if dryness doesn't improve with OTC products."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hyaluronic acid 5 mg per insert",
    "text": "Water-binding moisturizer for vaginal tissue. A systematic review of 5 studies found vaginal hyaluronic acid comparable to vaginal estrogen for atrophy, and a meta-analysis of placebo-controlled RCTs found better dryness-related quality of life and sexual function.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bonafide-revaree-plus": {
  "whoItsFor": [
   "Women with vaginal dryness or pain with sex who want a stronger hormone-free option",
   "Anyone who tried 5 mg Revaree and wants twice the hyaluronic acid",
   "Not the pick if you have an almond allergy (it contains sweet almond oil); choose Revaree instead",
   "Not the pick if you use latex, polyurethane or polyisoprene condoms: it is not compatible"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid performed similarly to vaginal estrogen. Few, varied studies; not this product."
   },
   {
    "url": "https://doi.org/10.1002/ijgo.70887",
    "label": "Dahab 2026, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 11 RCTs; vs placebo vaginal hyaluronic acid improved dryness-related quality of life and sexual function (moderate certainty), but did less than active comparators."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers used every few days are first-line for dryness; low-dose vaginal estrogen is an option if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Low estrogen is the usual cause; see a clinician if dryness doesn't improve with OTC products or affects sex or daily life."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hyaluronic acid 10 mg per insert",
    "text": "Water-binding moisturizer for vaginal tissue. Vaginal hyaluronic acid was comparable to vaginal estrogen in a 5-study systematic review and beat placebo for dryness-related quality of life in a meta-analysis of RCTs.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/ijgo.70887",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Sweet almond oil",
    "text": "Emollient in the insert base. No study of almond oil for vaginal dryness was found; Bonafide advises avoiding it with an almond allergy.",
    "citations": [
     {
      "url": "https://hellobonafide.com/products/revaree-plus",
      "label": "hellobonafide.com"
     }
    ]
   }
  ]
 },
 "p-buni-rejuvenate-vulva-balm": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Low estrogen from menopause or breastfeeding is the usual cause; OTC moisturizers come first, along with gentle soap, cotton underwear and avoiding scented products. See a clinician if it persists."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33898486/",
    "label": "Raef 2021, Frontiers in Medicine: Vulvar pruritus review",
    "summary": "Vulvar itch has many causes, including contact and atopic dermatitis, lichen sclerosus, psoriasis and infections, so persistent itch needs a cause found rather than only soothing."
   }
  ]
 },
 "p-conceive-plus-fertility-lubricant-2-5-fl-oz-tube": {
  "ingredientScience": [
   {
    "name": "Isotonic, pH 7.2-8.0 hypromellose gel with calcium and magnesium salts",
    "text": "Lubricant made to be gentle on sperm. ASRM notes some lubricants reduce sperm survival in lab tests, but lubricant use did not lower per-cycle conception odds in couples; no evidence shows the added ions raise pregnancy rates.",
    "citations": [
     {
      "url": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021",
      "label": "asrm.org"
     }
    ]
   }
  ]
 },
 "p-conceive-plus-fertility-lubricant-pre-filled-applicators": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22914390/",
    "label": "Steiner 2012, Obstet Gynecol",
    "summary": "prospective cohort, n=296 women 30-44 trying to conceive; lubricant use during the fertile window did not change fecundability (FR 1.05, 95% CI 0.59-1.85). Wide CI, self-reported use, lubricant types not compared; not this product."
   }
  ],
  "ingredientScience": [
   {
    "name": "Isotonic, pH 7.2-8.0 hypromellose gel with calcium and magnesium salts",
    "text": "Lubricant made to be gentle on sperm. ASRM notes some lubricants reduce sperm survival in lab tests, but lubricant use did not lower per-cycle conception odds in couples; no evidence shows the added ions raise pregnancy rates.",
    "citations": [
     {
      "url": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021",
      "label": "asrm.org"
     }
    ]
   }
  ]
 },
 "p-gina-insertion-applicator-refills": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers every few days are first-line for dryness; oil-based products can break down latex condoms."
   }
  ]
 },
 "p-gina-starter-kit": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers every few days are first-line for dryness; avoid oil-based products if you use latex condoms because they can break the condom."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Low estrogen from menopause, breastfeeding or some medicines is the usual cause; OTC moisturizers and lubricants come first, and see a clinician if dryness persists."
   }
  ]
 },
 "p-gina-vaginal-moisturizing-glides": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Vaginal moisturizers every few days are first-line for dryness; avoid oil-based products if you use latex condoms because they can break the condom."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Low estrogen from menopause, breastfeeding or some medicines is the usual cause; OTC moisturizers and lubricants come first, and see a clinician if dryness persists."
   }
  ]
 },
 "p-good-clean-love-rehydrate-vaginal-moisturizing-gel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid gel performed similarly to vaginal estrogen. Few, varied studies; not this product."
   },
   {
    "url": "https://doi.org/10.1002/ijgo.70887",
    "label": "Dahab 2026, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 11 RCTs; vs placebo vaginal hyaluronic acid improved dryness-related quality of life and sexual function (moderate certainty), but did less than active comparators."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hyaluronic acid",
    "text": "Water-binding moisturizer for vaginal tissue. Vaginal hyaluronic acid was comparable to vaginal estrogen in a 5-study systematic review and beat placebo for dryness-related quality of life in a meta-analysis; the amount in this gel is not stated.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Lactic acid (pH 3.8-4.1)",
    "text": "Keeps the gel at a vaginal-like acidic pH. The brand states pH 3.8-4.1 and 250-400 mOsm/kg; no independent study of this formula was found.",
    "citations": [
     {
      "url": "https://goodcleanlove.com/products/bionourish-moisturizing-vaginal-gel-with-hyaluronic-acid",
      "label": "goodcleanlove.com"
     }
    ]
   }
  ]
 },
 "p-honeypot-wash": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
    "label": "Cleveland Clinic: Vaginal odor",
    "summary": "A mild changing scent is normal; clean the vulva with mild unscented soap and warm water and avoid douching and scented products. A strong, fishy or lasting odor with discharge, itching or burning needs a provider."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis",
    "label": "Cleveland Clinic: Vulvar dermatitis",
    "summary": "Soaps, perfumes, douches and scented hygiene products are common vulvar irritants; wash with mild unscented soap and water at most once a day and avoid scented feminine products."
   }
  ]
 },
 "p-joylux-juicy-like-a-peach": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hypromellose aqueous gel (VagiVital formula, pH 3.8)",
    "text": "Hormone-free gel that coats and moisturizes vaginal tissue. In a 12-week double-blind RCT of 157 postmenopausal women, the hormone-free hypromellose VagiVital gel reduced the most bothersome atrophy symptom about as much as an oxytocin gel (no placebo arm). openFDA lists this product under clearance K200098 (VagiVital Aktivgel, personal lubricant).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33116956/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-joylux-reliefher": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hyaluronic acid (15 mg per melt)",
    "text": "Holds water in vaginal tissue as a non-hormonal moisturizer. A 2021 systematic review (5 studies, 335 postmenopausal women) found vaginal hyaluronic acid performed similarly to estrogen on epithelial atrophy, but studies were few and varied.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.jsxm.2020.10.016",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Vitamin E",
    "text": "Antioxidant and emollient. In a 12-week RCT of 52 postmenopausal women, a 100 IU vitamin E vaginal suppository improved vaginal maturation, though less than estrogen cream (76.9% vs 100% success).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27904630/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Coconut oil and cocoa butter",
    "text": "Oil base that melts at body temperature and softens tissue. Coconut oil improved skin hydration as well as mineral oil in a small double-blind RCT (n=34) on dry skin; it has not been tested in the vagina. Mayo warns oil-based products can break down latex condoms.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/15724344/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-joylux-revitalizher": {
  "clinicalSources": [
   {
    "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
    "label": "Leeds Teaching Hospitals NHS: Vulval care advice",
    "summary": "Avoid soap, perfumes and bath additives on the vulva; a soap substitute leaves skin less dry than soap; wet wipes can be very irritating; emollients can soothe; try a lubricant if sex is painful."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis",
    "label": "Cleveland Clinic: Vulvar dermatitis",
    "summary": "Soaps, perfumes, douches and scented hygiene products are common vulvar irritants; wash with mild unscented soap and water at most once a day and avoid scented feminine products."
   }
  ],
  "ingredientScience": [
   {
    "name": "Coconut oil (with caprylic/capric triglyceride, jojoba)",
    "text": "Emollient oil base for dry external skin. In a double-blind RCT (n=34) on dry skin, coconut oil improved hydration as well as mineral oil with no adverse reactions; not studied on the vulva.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/15724344/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Sea buckthorn oil",
    "text": "Fatty-acid-rich plant oil. Evidence is for oral use: in a 3-month RCT (116 postmenopausal women) 3 g/day by mouth improved vaginal epithelial integrity vs placebo in the full group but not among compliant users only. No data for topical vulvar use.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25104582/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-joylux-shebar": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
    "label": "Cleveland Clinic: Vaginal odor",
    "summary": "A mild changing scent is normal; clean the vulva with mild unscented soap and warm water and avoid douching and scented products. A strong, fishy or lasting odor with discharge, itching or burning needs a provider."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis",
    "label": "Cleveland Clinic: Vulvar dermatitis",
    "summary": "Soaps, perfumes, douches and scented hygiene products are common vulvar irritants; wash with mild unscented soap and water at most once a day and avoid scented feminine products."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium cocoyl isethionate (soap-free cleansing base)",
    "text": "Mild synthetic cleanser used instead of soap. NHS vulval care advice says soap dries and irritates vulval skin and that a soap substitute leaves skin less dry; this bar is soap-free but is not one of the named substitutes and contains fragrance.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   }
  ]
 },
 "p-joylux-vfit": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/newsevents/newsroom/pressannouncements/ucm615130.htm",
    "label": "FDA: Statement on devices marketed for 'vaginal rejuvenation'",
    "summary": "FDA has not evaluated energy-based devices for vaginal rejuvenation, menopause symptoms, incontinence or sexual function, and reports burns, scarring and pain with some of them."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   }
  ]
 },
 "p-joylux-vfit-plus": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/newsevents/newsroom/pressannouncements/ucm615130.htm",
    "label": "FDA: Statement on devices marketed for 'vaginal rejuvenation'",
    "summary": "FDA has not evaluated energy-based devices for vaginal rejuvenation, menopause symptoms, incontinence or sexual function, and reports burns, scarring and pain with some of them."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   }
  ]
 },
 "p-kindra-body-wipes-dame-products-aloe-infused-wipes-sold-by-kindra": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29566756/",
    "label": "Crann 2018, BMC Women's Health",
    "summary": "national cross-sectional survey, n=1,435 Canadian women; over 95% used a vaginal product (washes, wipes, sprays) and product users had about 3x higher odds of reporting a gynecological condition. Self-report, cannot show cause."
   }
  ],
  "ingredientScience": [
   {
    "name": "Aloe barbadensis leaf juice",
    "text": "Soothing plant ingredient. A dermatology review describes aloe's soothing and moisturizing uses but says controlled trials are still needed to establish real efficacy.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/19882025/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-kindra-boric-acid-suppositories": {
  "whoItsFor": [
   "People with recurring yeast infections a clinician has confirmed, especially non-albicans or azole-resistant types",
   "People told by a clinician to use boric acid after antibiotics for repeated BV",
   "Not the pick if you are pregnant, trying to conceive or breastfeeding, have never had an infection confirmed, or might be swallowed by a child: it is toxic by mouth"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21774671/",
    "label": "Iavazzo 2011, J Womens Health",
    "summary": "review of 14 studies (2 RCTs, 9 case series, 4 reports); boric acid cured 40-100% of recurrent yeast infections, not significantly different from comparators, with mild burning in under 10%. Mostly small uncontrolled studies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/7328233/",
    "label": "Van Slyke 1981, J Am Coll Health",
    "summary": "double-blind trial of 600 mg boric acid capsules vs nystatin for 14 days; cure 92% vs 64% at 7-10 days and 72% vs 53% at 30 days. Old study, size unclear."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
    "label": "CDC STI Treatment Guidelines: Vulvovaginal candidiasis",
    "summary": "Uncomplicated yeast infections are treated with OTC vaginal azoles or oral fluconazole; boric acid 600 mg vaginally daily for 3 weeks is an option for recurrent non-albicans yeast (about 70% eradication)."
   },
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/bv.htm",
    "label": "CDC STI Treatment Guidelines: Bacterial vaginosis",
    "summary": "BV is treated with metronidazole or clindamycin; for repeated recurrences, vaginal boric acid 600 mg for 21 days after antibiotics, then suppressive metronidazole gel, is an option supported by limited data."
   },
   {
    "url": "https://my.clevelandclinic.org/health/drugs/19641-boric-acid-vaginal-suppository",
    "label": "Cleveland Clinic: Boric acid vaginal suppositories",
    "summary": "Vaginal use only, never by mouth; avoid sex during treatment as it may weaken condoms and diaphragms; tell your care team if pregnant, trying to conceive or breastfeeding; see a provider if no improvement in a few days."
   }
  ],
  "ingredientScience": [
   {
    "name": "Boric acid 600 mg",
    "text": "Antiseptic acid that is active against Candida, including azole-resistant species. CDC lists 600 mg vaginal boric acid daily for 3 weeks for recurrent non-albicans yeast infection (about 70% eradication) and, with limited data, as an add-on after antibiotics for recurrent BV.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-kindra-soothe-shower-gel-and-soak-page-title-soothe-vulva-friendly-b": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32484623/",
    "label": "Capone 2020, J Drugs Dermatol",
    "summary": "randomized study, n=61 with eczema; a 1% colloidal oat cream improved skin pH, barrier function and hydration over 14 days, while severity fell similarly to a standard moisturizer. Cream on eczema, not a vulvar wash."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29566756/",
    "label": "Crann 2018, BMC Women's Health",
    "summary": "national cross-sectional survey, n=1,435 Canadian women; over 95% used a vaginal product (washes, wipes, sprays) and product users had about 3x higher odds of reporting a gynecological condition. Self-report, cannot show cause."
   }
  ],
  "ingredientScience": [
   {
    "name": "Avena sativa (oat) kernel flour",
    "text": "Soothing, barrier-supporting skin ingredient. A 1% colloidal oat cream improved skin barrier function and hydration in a 61-person randomized eczema study; rinse-off wash use on the vulva is untested.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/32484623/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-kindra-v-lube-silicone-lubricant": {
  "whoItsFor": [
   "People who want a long-lasting, waterproof lube for sex",
   "People with dryness during sex from menopause, postpartum, medicines or birth control",
   "Works with latex, polyisoprene and polyurethane condoms",
   "Not the pick if you use silicone toys, which it can damage"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21143591/",
    "label": "Herbenick 2011, J Sex Med",
    "summary": "prospective double-blind daily-diary study, n=2,453 women randomized to one of six water- or silicone-based lubes for 5 weeks; lube use was linked to higher sexual pleasure and satisfaction, and water-based lubes to fewer genital symptoms than silicone-based. Not this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35315312/",
    "label": "2022, Sex Reprod Health Matters",
    "summary": "systematic review (7 effectiveness, 21 preference studies); two RCTs found lubricants improved women's sexual well-being, very-low-certainty evidence for dryness and painful sex in breast cancer survivors. Evidence limited."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ],
  "ingredientScience": [
   {
    "name": "Dimethicone, dimethiconol and cyclopentasiloxane (silicone)",
    "text": "Silicone lubricant that reduces friction and lasts longer than water-based gels. Mayo Clinic names silicone-based lubricants as a first-line option for painful sex from dryness. In a 2,453-woman diary study, silicone lubes were linked to slightly more genital symptoms than water-based ones.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-kindra-v-lube-water-based-lubricant": {
  "whoItsFor": [
   "People with dryness during sex from menopause, postpartum, medicines or birth control",
   "People who had irritation or recurring infections with other lubes and want a glycerin-free, pH-balanced gel",
   "Safe with all toy materials, wands and dilators",
   "Not the pick if you use polyurethane condoms or want an everyday vaginal moisturizer"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21143591/",
    "label": "Herbenick 2011, J Sex Med",
    "summary": "prospective double-blind daily-diary study, n=2,453 women randomized to one of six water- or silicone-based lubes for 5 weeks; lube use was linked to higher sexual pleasure and satisfaction, and water-based lubes to fewer genital symptoms than silicone-based. Not this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35315312/",
    "label": "2022, Sex Reprod Health Matters",
    "summary": "systematic review (7 effectiveness, 21 preference studies); two RCTs found lubricants improved women's sexual well-being, very-low-certainty evidence for dryness and painful sex in breast cancer survivors. Evidence limited."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ],
  "ingredientScience": [
   {
    "name": "Water-based hydroxyethylcellulose gel, glycerin-free",
    "text": "Slippery water-based gel that reduces friction and rinses off. Mayo Clinic recommends water- or silicone-based lubes without glycerin for painful sex from dryness; in a 2,453-woman diary study water-based lubes were linked to fewer genital symptoms than silicone.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-kindra-v-relief-serum": {
  "whoItsFor": [
   "People with dryness, itching or sensitivity on the vulva from menopause, postpartum or hormonal birth control",
   "People who want a fragrance-free, hormone-free daily vulvar moisturizer",
   "Not the pick if you have new burning, itching or unusual discharge that hasn't been checked, since an infection needs its own treatment"
  ],
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.jsxm.2020.10.016",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review, 5 studies, 335 postmenopausal women; vaginal hyaluronic acid performed similarly to estrogen on atrophy and cell maturation. Few, varied studies, no meta-analysis; used inside the vagina, not on the vulva."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
    "label": "Leeds Teaching Hospitals NHS: Vulval care advice",
    "summary": "Avoid soap, perfumes and bath additives on the vulva; a soap substitute leaves skin less dry than soap; wet wipes can be very irritating; emollients can soothe; try a lubricant if sex is painful."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant that holds water in skin and mucosa. A systematic review of 5 studies (335 women) found vaginal hyaluronic acid comparable to estrogen on atrophy measures; vulvar use in a serum has not been studied.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.jsxm.2020.10.016",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Dimethicone, shea butter, glycerin",
    "text": "Emollient and occlusive base that softens and protects dry skin. NHS vulval care advice says emollients can be used any time to soothe and protect dry, irritated vulval skin.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   }
  ]
 },
 "p-livi-after-sex-absorption-device": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
    "label": "FDA: Tampons, facts and safe use",
    "summary": "Never leave a tampon in more than 8 hours, use the lowest absorbency that works, and remove it and seek care for sudden fever, rash, vomiting, dizziness or low blood pressure (signs of toxic shock syndrome)."
   },
   {
    "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
    "label": "Cleveland Clinic: Vaginal odor",
    "summary": "A mild changing scent is normal; clean the vulva with mild unscented soap and warm water and avoid douching and scented products. A strong, fishy or lasting odor with discharge, itching or burning needs a provider."
   }
  ],
  "ingredientScience": [
   {
    "name": "Absorbent medical-grade foam with applicator and strings",
    "text": "Soaks up semen and fluid after sex so it doesn't drip out. openFDA lists Livi as 510(k) K252005 (Liviwell, cleared 2026-03-20) under product code HEB, the menstrual tampon category; no peer-reviewed study of the device was found and the brand cites only data on file.",
    "citations": [
     {
      "url": "https://api.fda.gov/device/510k.json?search=k_number:K252005",
      "label": "api.fda.gov"
     }
    ]
   }
  ]
 },
 "p-love-wellness-intimate-skin-support": {
  "ingredientScience": [
   {
    "name": "Hypochlorous acid in saline",
    "text": "Mild antimicrobial skin cleanser. A 2025 narrative review describes hypochlorous acid use for wounds, ulcers, eczema and acne with useful but not entirely consistent results; openFDA lists this product under 510(k) K160095 as an antimicrobial skin cleanser (wound dressing category).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41462936/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-luna-wash": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
    "label": "Cleveland Clinic: Vaginal odor",
    "summary": "A mild changing scent is normal; clean the vulva with mild unscented soap and warm water and avoid douching and scented products. A strong, fishy or lasting odor with discharge, itching or burning needs a provider."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis",
    "label": "Cleveland Clinic: Vulvar dermatitis",
    "summary": "Soaps, perfumes, douches and scented hygiene products are common vulvar irritants; wash with mild unscented soap and water at most once a day and avoid scented feminine products."
   }
  ]
 },
 "p-luvena-vaginal-moisturizer-and-lubricant": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.jsxm.2016.04.009",
    "label": "Krychman 2016, J Sex Med (conference abstract)",
    "summary": "single-site case series, n=25 women with menopausal atrophy; a combined plan of moisturizers and lubricants (including Luvena), low-dose vaginal estrogen and dilators left 92% pain-free during sex in 3-4 weeks. No control, combination treatment."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35315312/",
    "label": "2022, Sex Reprod Health Matters",
    "summary": "systematic review (7 effectiveness, 21 preference studies); two RCTs found lubricants improved women's sexual well-being, very-low-certainty evidence for dryness and painful sex in breast cancer survivors. Evidence limited."
   }
  ],
  "ingredientScience": [
   {
    "name": "Water-based, glycerin-free gel (xanthan gum, PEG)",
    "text": "Coats vaginal tissue to relieve dryness and acts as a lubricant. Mayo Clinic lists nonhormonal moisturizers used every few days and glycerin-free water-based lubricants as first-line care for vaginal dryness. openFDA lists Luvena under 510(k) K162235 as a personal lubricant.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-medicine-mama-vmagic-lips-stick-0-65-oz": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22995032/",
    "label": "Danby 2012, Pediatr Dermatol",
    "summary": "two randomized forearm-controlled studies, n=19 adults; topical olive oil reduced skin barrier integrity and caused mild redness, while sunflower seed oil preserved the barrier and improved hydration. Small mechanistic study on forearm skin."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25742878/",
    "label": "Jull 2015, Cochrane",
    "summary": "26 trials, 3,011 people; honey healed partial-thickness burns about 4.7 days faster than conventional dressings, but overall evidence for other wounds was low quality and not a robust basis for decisions. Wound care, not vulvar dryness."
   }
  ],
  "ingredientScience": [
   {
    "name": "Olive oil and avocado oil",
    "text": "Oil base that softens and coats dry skin. In a small randomized forearm study (n=19), topical olive oil weakened the skin barrier and caused mild redness, so it is not clearly helpful for fragile skin.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/22995032/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Honey and propolis blend",
    "text": "Traditional soothing and wound-care ingredients. A Cochrane review found honey helps partial-thickness burns heal faster, but evidence for other wounds is low quality; it has not been studied for vulvar dryness.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25742878/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Sea buckthorn oil",
    "text": "Fatty-acid-rich plant oil. Evidence is for oral use: 3 g/day by mouth modestly improved vaginal epithelial integrity in a 3-month RCT of postmenopausal women; topical vulvar use is unstudied.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25104582/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-medicine-mama-vmagic-vulva-balm": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22995032/",
    "label": "Danby 2012, Pediatr Dermatol",
    "summary": "two randomized forearm-controlled studies, n=19 adults; topical olive oil reduced skin barrier integrity and caused mild redness, while sunflower seed oil preserved the barrier and improved hydration. Small mechanistic study on forearm skin."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25742878/",
    "label": "Jull 2015, Cochrane",
    "summary": "26 trials, 3,011 people; honey healed partial-thickness burns about 4.7 days faster than conventional dressings, but overall evidence for other wounds was low quality and not a robust basis for decisions. Wound care, not vulvar dryness."
   }
  ],
  "ingredientScience": [
   {
    "name": "Olive oil and avocado oil",
    "text": "Oil base that softens and coats dry skin. In a small randomized forearm study (n=19), topical olive oil weakened the skin barrier and caused mild redness, so it is not clearly helpful for fragile skin.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/22995032/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Honey and propolis blend",
    "text": "Traditional soothing and wound-care ingredients. A Cochrane review found honey helps partial-thickness burns heal faster, but evidence for other wounds is low quality; it has not been studied for vulvar dryness.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25742878/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Sea buckthorn oil",
    "text": "Fatty-acid-rich plant oil. Evidence is for oral use: 3 g/day by mouth modestly improved vaginal epithelial integrity in a 3-month RCT of postmenopausal women; topical vulvar use is unstudied.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25104582/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-megelin-megelin-red-light-therapy-for-intimate-area-wellness": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1089/photob.2019.4618",
    "label": "Lanzafame 2019, Photobiomodul Photomed Laser Surg",
    "summary": "narrative review of photobiomodulation for genitourinary syndrome of menopause; suggests it appears safe and possibly effective, but calls the clinical evidence preliminary. Mostly intravaginal light, not external pads."
   }
  ],
  "ingredientScience": [
   {
    "name": "Red (660 nm) and near-infrared (850 nm) LEDs",
    "text": "Low-level light said to support circulation and relaxation. A review of vaginal photobiomodulation calls the evidence preliminary, and it covers intravaginal light rather than an external strap-on pad; FDA warns it has not evaluated energy-based devices for vaginal rejuvenation or sexual function.",
    "citations": [
     {
      "url": "https://doi.org/10.1089/photob.2019.4618",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-momotaro-bath-body-tonic": {
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
    "label": "CDC STI Treatment Guidelines: Vulvovaginal candidiasis",
    "summary": "Uncomplicated yeast infections are treated with OTC vaginal azoles or oral fluconazole; boric acid 600 mg vaginally daily for 3 weeks is an option for recurrent non-albicans yeast (about 70% eradication)."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis",
    "label": "Cleveland Clinic: Vulvar dermatitis",
    "summary": "Soaps, perfumes, douches and scented hygiene products are common vulvar irritants; wash with mild unscented soap and water at most once a day and avoid scented feminine products."
   }
  ]
 },
 "p-momotaro-body-oil": {
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/stretch-marks/",
    "label": "NHS: Stretch marks in pregnancy",
    "summary": "There is limited evidence that oils or creams prevent stretch marks and no reliable evidence that creams remove them; marks usually fade after birth."
   }
  ]
 },
 "p-momotaro-hydrosol-toner": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
    "label": "Cleveland Clinic: Vaginal odor",
    "summary": "A mild changing scent is normal; clean the vulva with mild unscented soap and warm water and avoid douching and scented products. A strong, fishy or lasting odor with discharge, itching or burning needs a provider."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis",
    "label": "Cleveland Clinic: Vulvar dermatitis",
    "summary": "Soaps, perfumes, douches and scented hygiene products are common vulvar irritants; wash with mild unscented soap and water at most once a day and avoid scented feminine products."
   }
  ]
 },
 "p-momotaro-salve": {
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
    "label": "CDC STI Treatment Guidelines: Vulvovaginal candidiasis",
    "summary": "Uncomplicated yeast infections are treated with OTC vaginal azoles or oral fluconazole; boric acid 600 mg vaginally daily for 3 weeks is an option for recurrent non-albicans yeast (about 70% eradication)."
   },
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/bv.htm",
    "label": "CDC STI Treatment Guidelines: Bacterial vaginosis",
    "summary": "BV is treated with metronidazole or clindamycin; for repeated recurrences, vaginal boric acid 600 mg for 21 days after antibiotics, then suppressive metronidazole gel, is an option supported by limited data."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis",
    "label": "Cleveland Clinic: Vulvar dermatitis",
    "summary": "Soaps, perfumes, douches and scented hygiene products are common vulvar irritants; wash with mild unscented soap and water at most once a day and avoid scented feminine products."
   }
  ]
 },
 "p-momotaro-vaginal-suppository": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/drugs/understanding-over-counter-medicines/homeopathic-products",
    "label": "FDA: Homeopathic products",
    "summary": "No product labeled homeopathic is FDA-approved, and FDA has not reviewed them for safety or effectiveness; don't use one in place of a proven treatment."
   },
   {
    "url": "https://www.nccih.nih.gov/health/homeopathy",
    "label": "NCCIH: Homeopathy",
    "summary": "There is little evidence homeopathy works for any specific condition; using it instead of effective treatment can cause harm."
   },
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
    "label": "CDC STI Treatment Guidelines: Vulvovaginal candidiasis",
    "summary": "Uncomplicated yeast infections are treated with OTC vaginal azoles or oral fluconazole; boric acid 600 mg vaginally daily for 3 weeks is an option for recurrent non-albicans yeast (about 70% eradication)."
   }
  ]
 },
 "p-monistat-3-combo": {
  "whoItsFor": [
   "Adults and teens 12+ who have had a yeast infection diagnosed before and recognize the same symptoms",
   "People who want a 3-night treatment plus a cream for itching outside the vagina",
   "Not the pick if you have never had a yeast infection diagnosed, are pregnant (ask a doctor first), or get no relief in 3 days"
  ],
  "howToUse": {
   "intro": "Monistat label directions (adults and children 12 and over; read the enclosed leaflet first):",
   "steps": [
    "Insert 1 prefilled applicatorful into the vagina at bedtime for 3 nights in a row.",
    "Throw the applicator away after each use.",
    "For itching outside the vagina, squeeze a small amount of the external cream onto your fingertip and apply to itchy, irritated skin twice daily for up to 7 days as needed.",
    "Stop and see a healthcare professional if there is no relief within 3 days or symptoms are not gone within 7 days."
   ],
   "sourceUrl": "https://www.target.com/p/monistat-3-dose-yeast-infection-treatment-3-prefilled-applicators-38-external-itch-cream-0-84oz/-/A-93324897",
   "sourceLabel": "target.com"
  },
  "ingredientScience": [
   {
    "name": "Miconazole nitrate 4% (200 mg vaginal dose) and 2% external cream",
    "text": "Azole antifungal that kills Candida yeast. CDC lists OTC miconazole 4% cream for 3 days (or 200 mg suppository for 3 days) among recommended treatments for uncomplicated vaginal yeast infection.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-monistat-maintain-feminine-cleanser-with-boric-acid-fragrance-free": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29566756/",
    "label": "Crann 2018, BMC Women's Health",
    "summary": "national cross-sectional survey, n=1,435 Canadian women; over 95% used a vaginal product (washes, wipes, sprays) and product users had about 3x higher odds of reporting a gynecological condition. Self-report, cannot show cause."
   }
  ],
  "ingredientScience": [
   {
    "name": "Boric acid complex (amount not disclosed)",
    "text": "Mild acid for a lower-pH wash. Boric acid's evidence is as a 600 mg vaginal suppository for recurrent yeast infection (CDC); there is no evidence that small amounts in an external rinse-off wash prevent or treat infection.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-neycher-hydrobloom-gel": {
  "whoItsFor": [
   "People with vaginal or vulvar dryness from menopause, perimenopause, postpartum or breastfeeding",
   "People who want a hormone-free gel they can use alongside hormone therapy",
   "Not the pick if you have an untreated infection or ongoing irritation; the brand says stop and check with your doctor if anything feels irritated"
  ],
  "howToUse": {
   "intro": "Neycher directions:",
   "steps": [
    "External: apply a fingertip amount with clean hands to cleansed skin around the vulva.",
    "Internal: screw the applicator onto the tube, gently insert it into the vagina and squeeze lightly until a comfortable amount is released.",
    "Unscrew and rinse the applicator with warm water after use.",
    "Start with one application a day for 6 days in a row, then once every few days as needed."
   ],
   "sourceUrl": "https://www.helloneycher.com/product/hydrobloom-moisturizing-gel",
   "sourceLabel": "helloneycher.com"
  },
  "warnings": [
   "Brand: if anything feels irritated or does not settle, stop and check with your doctor.",
   "Brand: check with your doctor first if you use a prescription treatment.",
   "See a provider if dryness persists, affects sex or daily life, or comes with bleeding (Cleveland Clinic: https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness)."
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant that holds water in vaginal tissue. A systematic review of 5 studies (335 postmenopausal women) found vaginal hyaluronic acid comparable to estrogen on atrophy and cell maturation, though studies were few and varied.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.jsxm.2020.10.016",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Vitamin E (tocopheryl acetate)",
    "text": "Antioxidant and emollient. In a 12-week RCT of 52 postmenopausal women, 100 IU vitamin E vaginal suppositories improved vaginal maturation, though less than estrogen cream.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27904630/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Aloe vera",
    "text": "Soothing plant extract. A dermatology review describes aloe's soothing uses but says controlled trials are still needed to confirm efficacy.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/19882025/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-neycher-odor-be-gone": {
  "whoItsFor": [
   "People bothered by vaginal odor who have already been checked for BV, trichomoniasis or other infections",
   "People told by a clinician to use boric acid as a follow-up after antibiotics",
   "Not the pick if you are pregnant or nursing (brand says check with your doctor), have a new strong or fishy odor that hasn't been tested, or react to tea tree oil"
  ],
  "howToUse": {
   "intro": "Neycher directions:",
   "steps": [
    "Lie down and insert one suppository into the vagina at bedtime.",
    "Stay lying down for about 30 minutes so it absorbs.",
    "Use one each night for the first 10 nights, avoiding your period.",
    "After that, use as needed."
   ],
   "sourceUrl": "https://www.helloneycher.com/product/odor-be-gone",
   "sourceLabel": "helloneycher.com"
  },
  "warnings": [
   "Brand: for vaginal use only.",
   "Brand: check with your doctor first if you are pregnant, nursing or on any treatment.",
   "Boric acid is toxic if swallowed; keep away from children and avoid sex during use, since it may weaken condoms and diaphragms (Cleveland Clinic: https://my.clevelandclinic.org/health/drugs/19641-boric-acid-vaginal-suppository).",
   "Contains tea tree oil, which Cleveland Clinic lists as a common vulvar irritant; stop if you get burning or itching (https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis)."
  ],
  "ingredientScience": [
   {
    "name": "Boric acid 300 mg",
    "text": "Acidic antiseptic. CDC mentions 600 mg vaginal boric acid only as a limited-evidence add-on after antibiotics for repeated BV and for recurrent non-albicans yeast; this product uses half that dose.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/bv.htm",
      "label": "cdc.gov"
     }
    ]
   },
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant that holds water in vaginal tissue. A systematic review of 5 studies (335 postmenopausal women) found vaginal hyaluronic acid comparable to estrogen on atrophy and cell maturation, though studies were few and varied.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.jsxm.2020.10.016",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-neycher-vaginal-moisturizer": {
  "whoItsFor": [
   "People with vaginal dryness from menopause, perimenopause, postpartum, breastfeeding or estrogen-lowering medicines",
   "People who want a hormone-free suppository, with or without hormone therapy",
   "Not the pick if strong or lasting irritation occurs (brand says stop and check with your doctor) or if you react to tea tree oil"
  ],
  "howToUse": {
   "intro": "Neycher directions:",
   "steps": [
    "Lie down and insert one suppository into the vagina.",
    "Stay lying down for about 30 minutes so it absorbs.",
    "Use one each night for the first 5 nights.",
    "Then use one every 2 to 3 days or as needed."
   ],
   "sourceUrl": "https://www.helloneycher.com/product/vaginal-moisturizer",
   "sourceLabel": "helloneycher.com"
  },
  "warnings": [
   "Brand: if irritation is strong or lasts, stop and check with your doctor.",
   "Brand: light white residue and brief mild tingling after insertion can happen.",
   "Brand: check with your doctor if you are on any treatment.",
   "Contains tea tree oil, which Cleveland Clinic lists as a common vulvar irritant; stop if you get burning or itching (https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis)."
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ]
 },
 "p-o-positiv-uro-intimate-deodorant-intimate-cream-deodorant-whole-body": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19735518/",
    "label": "Dumas 2009, J Cosmet Dermatol",
    "summary": "lab tests plus a trained-panel sniff test of an underarm stick combining hops extract and zinc ricinoleate; odor scores fell from 6.28 to 1.80 at 8 hours. Underarm use, combination product, small panel, no control described."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29566756/",
    "label": "Crann 2018, BMC Women's Health",
    "summary": "national cross-sectional survey, n=1,435 Canadian women; over 95% used a vaginal product (washes, wipes, sprays) and product users had about 3x higher odds of reporting a gynecological condition. Self-report, cannot show cause."
   }
  ],
  "ingredientScience": [
   {
    "name": "Zinc ricinoleate",
    "text": "Binds odor molecules on skin. An underarm stick combining zinc ricinoleate with hops extract cut odor scores over 8 to 24 hours in a small sensory study; it has not been tested on vulvar skin.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/19735518/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-oboo-loob-arousal": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ]
 },
 "p-oboo-loob-daily": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers every few days and water- or silicone-based lubricants (without glycerin or warming ingredients) before sex come first; vaginal estrogen and other prescriptions if symptoms persist."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Falling estrogen (menopause, breastfeeding, some medicines) is the main cause; moisturizers go inside every few days, lubricants just before sex; see a provider if dryness affects daily life or sex, or OTC products don't help."
   }
  ]
 },
 "p-panic-panties-flex-fit-thong-single-2-pack-flex-fit-thong": {
  "ingredientScience": [
   {
    "name": "Cotton lining",
    "text": "Breathable fabric against the vulva. NHS vulval care advice says cotton underwear tends to be less irritating than synthetic, and Cleveland Clinic advises cotton underwear that won't hold in heat and moisture. The brand's 'antimicrobial' lining claim has no test data on the page.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   }
  ]
 },
 "p-panic-panties-mid-rise-lace-thong-single-2-pack-mid-rise-lace-thong": {
  "ingredientScience": [
   {
    "name": "Cotton lining",
    "text": "Breathable fabric against the vulva. NHS vulval care advice says cotton underwear tends to be less irritating than synthetic, and Cleveland Clinic advises cotton underwear that won't hold in heat and moisture. The brand's 'antimicrobial' lining claim has no test data on the page.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   }
  ]
 },
 "p-panic-panties-no-show-bikini-cut-single-2-pack-no-show-bikini-cut": {
  "ingredientScience": [
   {
    "name": "Cotton lining",
    "text": "Breathable fabric against the vulva. NHS vulval care advice says cotton underwear tends to be less irritating than synthetic, and Cleveland Clinic advises cotton underwear that won't hold in heat and moisture. The brand's 'antimicrobial' lining claim has no test data on the page.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   }
  ]
 },
 "p-pantibiotic-pantibiotic-wearable-intimate-hygiene-underwear-worn-wit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32402161/",
    "label": "Cohen 2020, N Engl J Med",
    "summary": "phase 2b double-blind RCT, n=228 women after BV treatment; a vaginal L. crispatus CTV-05 product (Lactin-V) cut BV recurrence at 12 weeks (30% vs 45%). It was placed inside the vagina; Pantibiotic's pad is external and untested in published trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/20534435/",
    "label": "Ravel 2010, PNAS",
    "summary": "16S sequencing of vaginal samples from 396 asymptomatic women; most communities were dominated by Lactobacillus species, including L. crispatus, with lactic acid production common to all. Descriptive; does not test any product."
   }
  ]
 },
 "p-ph-d-feminine-health-vaginal-moisturizing-gel": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2020, J Sex Med",
    "summary": "systematic review of 5 studies, 335 postmenopausal women; vaginal hyaluronic acid performed similarly to vaginal estrogen for atrophy and painful sex. No meta-analysis (studies too different), few small trials, and these used vaginal HA products, not this brand."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hyaluronic acid",
    "text": "Water-binding moisturizer. A systematic review of 5 studies (335 postmenopausal women) found vaginal hyaluronic acid performed similarly to vaginal estrogen for atrophy symptoms, though studies were few and varied.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Aloe barbadensis leaf juice powder, tocopherol (vitamin E)",
    "text": "Soothing and skin-conditioning additives. No study on these in vaginal gels was found; the brand describes them as hydrating. Cleveland Clinic recommends vaginal moisturizers used every few days for ongoing dryness.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-phd-wash": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29566756/",
    "label": "Crann 2018, BMC Women's Health",
    "summary": "national online cross-sectional survey, n=1,435 Canadian women; over 95% used a vaginal or genital product (washes, wipes, moisturizers), and product users had about 3x higher odds of reporting an adverse gynecological condition. Exploratory; cannot show cause and effect."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21774671/",
    "label": "Iavazzo 2011, J Womens Health",
    "summary": "review of 14 reports (2 RCTs, 9 case series); boric acid inserted vaginally cured 40-100% of recurrent yeast infections. Evidence is about vaginal capsules, not an external wash with an unstated amount of boric acid."
   }
  ],
  "ingredientScience": [
   {
    "name": "Boric acid",
    "text": "Mild acid the brand says helps control odor. Boric acid evidence is for vaginal capsules used for recurrent yeast infections (cure rates 40-100% across 14 small reports); there is no evidence for it in an external wash, and the amount here is not stated.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/21774671/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Decyl glucoside, coco glucoside",
    "text": "Gentle surfactants (cleansers). Cleveland Clinic advises mild, unscented soap and warm water for the vulva and avoiding scented products.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Lavandula angustifolia (lavender) oil",
    "text": "Scent; brand says it calms. NHS vulval care advice says to avoid perfumes and non-prescribed products that can irritate vulval skin.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   }
  ]
 },
 "p-queen-of-the-thrones-ritual-starter-liver-castor": {
  "whoItsFor": [
   "Anyone who wants a calming, no-heat self-care ritual for the belly",
   "People happy to wear an oiled cotton pack for an hour or overnight",
   "Not the pick if you are pregnant (brand says avoid), or if you want proven relief for bloating, constipation or liver problems"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29084706/",
    "label": "Marwat 2017, Pak J Pharm Sci",
    "summary": "narrative review of the castor plant's traditional uses and lab-reported activities (anti-inflammatory, antimicrobial); notes ricin toxicity. No clinical trials of castor oil packs; mostly lab and traditional-use data."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://medlineplus.gov/ency/article/002768.htm",
    "label": "MedlinePlus: Castor oil overdose",
    "summary": "Castor oil is used in laxatives; large amounts swallowed can be poisonous, causing cramps, diarrhea, nausea and dizziness. Keep the oil away from children."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/treatment",
    "label": "NIDDK: Treatment for gas",
    "summary": "Evidence-based steps for gas and bloating are swallowing less air, smaller meals, limiting trigger foods and treating causes like IBS or lactose intolerance."
   }
  ],
  "ingredientScience": [
   {
    "name": "Castor oil (Ricinus communis seed oil)",
    "text": "Oil soaked into the pack and held on the skin. Reviews report lab anti-inflammatory and antimicrobial activity of castor plant extracts, but there are no good trials of castor oil packs; swallowed castor oil is a stimulant laxative and is not meant to be taken from this kit.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29084706/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-stripes-oh-my-glide-intimate-play-oil": {
  "whoItsFor": [
   "People with vaginal dryness, including from menopause, who want an oil to use during sex or any time",
   "Those who prefer a fragrance-free, hormone-free product",
   "Not the pick if you use latex condoms or sex toys (the brand says don't use with latex), or if you get yeast infections often"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35315312/",
    "label": "Kennedy 2022, Sex Reprod Health Matters",
    "summary": "WHO-commissioned systematic review (7 effectiveness, 21 preference studies); two RCTs found lubricants improved women's sexual well-being. Evidence limited and low certainty; not product-specific."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23635677/",
    "label": "Brown 2013, Obstet Gynecol",
    "summary": "prospective cohort, n=141 US women followed 12 months; oil use in the vagina was linked to Candida colonization (44% vs 5%, unadjusted), and intravaginal product use to 2.2x higher BV risk. Small observational study; not about this product."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Use moisturizers every few days for ongoing dryness and lubricants just before sex; avoid scented products, and see a provider if dryness doesn't improve or comes with bleeding."
   },
   {
    "url": "https://www.cdc.gov/condom-use/resources/external.html",
    "label": "CDC: How to use an external condom",
    "summary": "Don't use oil-based products like baby oil, lotion or cooking oil with condoms, because they can make the condom break."
   }
  ],
  "ingredientScience": [
   {
    "name": "Coconut, avocado and grapefruit seed oils, shea butter",
    "text": "Oils that lubricate and soften. Lubricants improved women's sexual well-being in two RCTs (low-certainty review), but in a US cohort, oil use in the vagina was linked to more Candida colonization.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23635677/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Squalane",
    "text": "Lightweight emollient. No vulvovaginal trial found; it adds slip and softness. Cleveland Clinic advises using products made for the vagina.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Bisabolol",
    "text": "Chamomile-derived soothing agent. No vulvovaginal study found; included by the brand for comfort.",
    "citations": [
     {
      "url": "https://stripesbeauty.com/products/oh-my-glide",
      "label": "stripesbeauty.com"
     }
    ]
   }
  ]
 },
 "p-stripes-vag-of-honor-vaginal-moisturizer": {
  "whoItsFor": [
   "Women in or around menopause with external vulvar dryness or irritation",
   "People who want a daily, fragrance-free, hormone-free gel",
   "Not the pick if you need a lubricant for sex (the brand says it isn't one) or have symptoms like unusual discharge, sores or bleeding"
  ],
  "warnings": [
   "Brand directions: for external intimate areas only, 1-2 pumps once daily; the page lists no other warnings.",
   "Stop using it and see a clinician if dryness persists, affects daily life or sex, or comes with bleeding (Cleveland Clinic).",
   "Source: https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35038127/",
    "label": "Kauth 2022, Dermatol Ther",
    "summary": "systematic review of 6 clinical studies, mostly atopic dermatitis; ectoine creams improved skin dryness and itch and were well tolerated. Not vulvar studies; first author works for an ectoine maker."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2020, J Sex Med",
    "summary": "systematic review of 5 studies, 335 postmenopausal women; vaginal hyaluronic acid performed similarly to vaginal estrogen for atrophy and painful sex. No meta-analysis (studies too different), few small trials, and these used vaginal HA products, not this brand."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25535963/",
    "label": "Mirmonsef 2014, Menopause",
    "summary": "exploratory study of 23 women (11 pre-, 12 postmenopausal); postmenopausal women had much lower free vaginal glycogen, and glycogen tracked with Lactobacillus levels. Small observational study of the body's own glycogen, not of applied glycogen."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Over half of people have vaginal dryness after menopause; moisturizers help ongoing dryness, and prescription estrogen may work better if other menopause symptoms are present."
   },
   {
    "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
    "label": "NHS (Leeds): Vulval care advice",
    "summary": "Avoid soaps, perfumes and wipes on vulval skin, wear loose cotton underwear, and use plain emollients to soothe."
   }
  ],
  "ingredientScience": [
   {
    "name": "Ectoine",
    "text": "Water-binding skin-barrier protectant. A systematic review of 6 studies found ectoine creams eased dryness and itch, mostly in eczema; it has not been studied on vulvar skin.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/35038127/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant moisturizer. Vaginal hyaluronic acid performed similarly to estrogen for postmenopausal atrophy in a 5-study review, though this product is applied externally.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Glycogen, lactic acid",
    "text": "The brand says glycogen supports a healthy pH. Observational studies link the body's own vaginal glycogen with Lactobacillus and lower pH, and levels drop after menopause; no study shows applied glycogen changes pH.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25535963/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-summer-s-eve-daily-refreshing-wash-delicate-blossom-daily-cleansing": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29566756/",
    "label": "Crann 2018, BMC Women's Health",
    "summary": "national online cross-sectional survey, n=1,435 Canadian women; over 95% used a vaginal or genital product (washes, wipes, moisturizers), and product users had about 3x higher odds of reporting an adverse gynecological condition. Exploratory; cannot show cause and effect."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium laureth sulfate, lauryl glucoside, cocamidopropyl betaine",
    "text": "Surfactants (cleansers). NHS vulval care advice says soap can dry and irritate vulval skin, and Cleveland Clinic advises mild, unscented soap and warm water.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   },
   {
    "name": "Lactic acid",
    "text": "Adjusts the wash to an acidic pH. The brand says it is pH-balanced but gives no pH value or study.",
    "citations": [
     {
      "url": "https://www.summerseve.com/feminine-hygiene-products/vaginal-wash/simply-sensitive-daily-cleansing-wash",
      "label": "summerseve.com"
     }
    ]
   },
   {
    "name": "Fragrance",
    "text": "Scent. Cleveland Clinic advises avoiding scented soaps, which can irritate and change odor.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-sweet-spot-wipes": {
  "clinicalSources": [
   {
    "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
    "label": "NHS (Leeds): Vulval care advice",
    "summary": "Wet wipes of any sort can irritate vulval skin and are best avoided if you have vulval symptoms; wash with water and a soap substitute instead."
   },
   {
    "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
    "label": "Cleveland Clinic: Vaginal odor",
    "summary": "Clean the vulva with mild unscented soap and water, avoid douching and scented products, and see a provider if odor lasts several days or comes with discharge, burning or itching."
   }
  ]
 },
 "p-taro-clotrimazole-7": {
  "whoItsFor": [
   "Adults and teens 12+ who have had a yeast infection diagnosed by a doctor before and recognize the same symptoms",
   "People who prefer a gentler 7-night course, including during pregnancy after checking with a clinician (CDC recommends only 7-day topical azoles in pregnancy)",
   "Not the pick if this is your first vaginal itch or discomfort, or you have fever, pelvic pain or foul-smelling discharge (label says ask a doctor first)"
  ],
  "howToUse": {
   "intro": "From the standard OTC label for clotrimazole 1% 7-day vaginal cream (Walmart's listing for the Taro version shows no directions). Read the enclosed leaflet first.",
   "steps": [
    "Fill the applicator and insert one applicatorful into the vagina at bedtime for 7 nights in a row.",
    "Wash the applicator after each use.",
    "For itching on the skin outside the vagina, rub a small amount on the itchy area up to twice a day for up to 7 days.",
    "Don't use tampons, douches or spermicides during treatment, and avoid vaginal sex; condoms and diaphragms may fail.",
    "Stop and see a doctor if symptoms don't improve in 3 days or last more than 7 days."
   ],
   "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=388f7e35-efbe-496b-a8d6-518caa22328d",
   "sourceLabel": "dailymed.nlm.nih.gov"
  },
  "ingredientScience": [
   {
    "name": "Clotrimazole 1%",
    "text": "Azole antifungal that kills Candida yeast. CDC's STI treatment guidelines list OTC clotrimazole 1% cream, 5 g in the vagina daily for 7-14 days, as a recommended treatment for uncomplicated yeast infections, and say only 7-day topical azoles are recommended in pregnancy.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-the-cycle-pre-period-comfort": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, European Psychiatry (abstract of a systematic review and meta-analysis)",
    "summary": "14 RCTs; Vitex agnus-castus extracts beat placebo for PMS symptoms (Hedges' g -1.21), but heterogeneity was very high (I2 91%), most trials had high risk of bias and publication bias was likely, so the effect may be overestimated. Tested standardized extracts, not a drink with undisclosed amounts."
   }
  ]
 },
 "p-vagisil-odor-block-daily-freshening-wipes": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29566756/",
    "label": "Crann 2018, BMC Women's Health",
    "summary": "national online cross-sectional survey, n=1,435 Canadian women; over 95% used a vaginal or genital product (washes, wipes, moisturizers), and product users had about 3x higher odds of reporting an adverse gynecological condition. Exploratory; cannot show cause and effect."
   }
  ],
  "ingredientScience": [
   {
    "name": "Witch hazel water, tea tree leaf oil, chamomile and calendula extracts",
    "text": "Botanical astringent and scent/soothing additives. No vulvar study supports these for odor; NHS vulval care advice says wipes of any sort can be very irritating.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   },
   {
    "name": "Alcohol, fragrance, menthol",
    "text": "Fast-drying base, scent and cooling feel. Cleveland Clinic advises avoiding scented products on the vulva and notes irritants can themselves cause odor.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Lactic acid, sodium lactate",
    "text": "Keeps the wipe acidic (brand: pH balanced). The brand gives no pH value or study for its 'Odor Block' claim.",
    "citations": [
     {
      "url": "https://www.vagisil.com/product/odor-block-wipes",
      "label": "vagisil.com"
     }
    ]
   }
  ]
 },
 "p-vagisil-ph-balance-daily-intimate-wash-page-title-ph-balance-daily-f": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29566756/",
    "label": "Crann 2018, BMC Women's Health",
    "summary": "national online cross-sectional survey, n=1,435 Canadian women; over 95% used a vaginal or genital product (washes, wipes, moisturizers), and product users had about 3x higher odds of reporting an adverse gynecological condition. Exploratory; cannot show cause and effect."
   }
  ],
  "ingredientScience": [
   {
    "name": "Lactitol (LactoPrebiotic), lactic acid",
    "text": "Prebiotic sugar alcohol and acid the brand says help keep a healthy pH. The brand says it is 'clinically proven' to help maintain pH but shows no study on the page.",
    "citations": [
     {
      "url": "https://www.vagisil.com/product/ph-balance-daily-therapeutic-wash",
      "label": "vagisil.com"
     }
    ]
   },
   {
    "name": "Sodium laureth sulfate, lauryl glucoside, cocamidopropyl betaine",
    "text": "Surfactants (cleansers). NHS vulval care advice says soap dries and irritates vulval skin and suggests water with a soap substitute.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   },
   {
    "name": "Fragrance, chamomile, aloe",
    "text": "Scent and soothing botanicals. Cleveland Clinic advises mild, unscented soap and warm water and avoiding scented soaps.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-vella-everslide-personal-lubricant": {
  "whoItsFor": [
   "Women who want a long-lasting silicone lube for sex, solo or partnered",
   "People with dryness during sex, including in menopause",
   "Not the pick if you use polyurethane condoms (the FAQ says it isn't compatible) or are sensitive to lavender oil"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35315312/",
    "label": "Kennedy 2022, Sex Reprod Health Matters",
    "summary": "WHO-commissioned systematic review (7 effectiveness, 21 preference studies); two RCTs found lubricants improved women's sexual well-being. Evidence limited and low certainty; not product-specific."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Over half of people have vaginal dryness after menopause; use moisturizers every few days for ongoing dryness and lubricants just before sex, avoid scented products, and see a provider if it doesn't improve or comes with bleeding."
   },
   {
    "url": "https://api.fda.gov/device/510k.json?search=applicant:vella+OR+device_name:everslide&limit=5",
    "label": "openFDA: 510(k) K260117 Everslide",
    "summary": "Everslide was cleared by FDA as a personal lubricant (product code NUC) on 2026-09-23 under K260117."
   }
  ],
  "ingredientScience": [
   {
    "name": "Dimethicone, dimethiconol",
    "text": "Silicone base that adds long-lasting slip without evaporating. Lubricants improved women's sexual well-being in two RCTs (low-certainty review); Cleveland Clinic notes silicone lubricants are an option alongside water-based ones.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/35315312/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Squalane, sea buckthorn seed oil, vitamin E",
    "text": "Emollients the brand says protect and soothe. No vulvovaginal trials found for these in a lubricant.",
    "citations": [
     {
      "url": "https://vellabio.com/products/lube-for-women",
      "label": "vellabio.com"
     }
    ]
   },
   {
    "name": "Lavender oil",
    "text": "Plant oil (brand calls the product scentless). NHS vulval care advice suggests avoiding perfumed products if the vulva is sensitive.",
    "citations": [
     {
      "url": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
      "label": "leedsth.nhs.uk"
     }
    ]
   }
  ]
 },
 "p-vella-meltwater-vaginal-emollient": {
  "whoItsFor": [
   "Women with low-estrogen dryness, especially in menopause",
   "People who want a water-based, fragrance-free moisturizer that also works as a lube and is safe with condoms and toys",
   "Not the pick if you react to propylene glycol or herbal extracts (it contains chasteberry and goldenseal)"
  ],
  "warnings": [
   "The brand page lists no warnings.",
   "See a provider if dryness affects daily life or sex, doesn't improve with OTC products, or comes with bleeding (Cleveland Clinic).",
   "Source: https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35315312/",
    "label": "Kennedy 2022, Sex Reprod Health Matters",
    "summary": "WHO-commissioned systematic review (7 effectiveness, 21 preference studies); two RCTs found lubricants improved women's sexual well-being. Evidence limited and low certainty; not product-specific."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2020, J Sex Med",
    "summary": "systematic review of 5 studies, 335 postmenopausal women; vaginal hyaluronic acid performed similarly to vaginal estrogen for atrophy and painful sex. No meta-analysis (studies too different), few small trials; not this brand."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Over half of people have vaginal dryness after menopause; use moisturizers every few days for ongoing dryness and lubricants just before sex, avoid scented products, and see a provider if it doesn't improve or comes with bleeding."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal moisturizers and water-based lubricants are first options for menopause-related dryness; vaginal estrogen is used if they aren't enough."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant moisturizer. Vaginal hyaluronic acid performed similarly to estrogen for postmenopausal atrophy in a 5-study review, though trials were small.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Glycerin, propylene glycol, hydroxyethyl cellulose",
    "text": "Water-based gel and slip. Water-based lubricants are what providers mainly recommend for dryness during sex.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Chasteberry and goldenseal extracts, aloe",
    "text": "Botanicals the brand calls anti-irritant. No study found on these applied to the vulva or vagina.",
    "citations": [
     {
      "url": "https://vellabio.com/products/water-based-lube",
      "label": "vellabio.com"
     }
    ]
   }
  ]
 },
 "p-womaness-coco-bliss-external-vaginal-moisturizer": {
  "whoItsFor": [
   "Menopausal women with external vaginal dryness",
   "People who like a rich oil balm that doubles as a massage oil",
   "Not the pick if you use latex condoms or dental dams, or have a tree nut or coconut allergy (label: contains nuts)"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23635677/",
    "label": "Brown 2013, Obstet Gynecol",
    "summary": "prospective cohort, n=141 US women followed 12 months; oil use in the vagina was linked to Candida colonization (44% vs 5%, unadjusted), and intravaginal product use to 2.2x higher BV risk. Small observational study; not about this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35315312/",
    "label": "Kennedy 2022, Sex Reprod Health Matters",
    "summary": "WHO-commissioned systematic review (7 effectiveness, 21 preference studies); two RCTs found lubricants improved women's sexual well-being. Evidence limited and low certainty; not product-specific."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Over half of people have vaginal dryness after menopause; use moisturizers every few days for ongoing dryness and lubricants just before sex, avoid scented products, and see a provider if it doesn't improve or comes with bleeding."
   },
   {
    "url": "https://www.cdc.gov/condom-use/resources/external.html",
    "label": "CDC: How to use an external condom",
    "summary": "Don't use oil-based products like baby oil, lotion or oils with condoms, because they can make the condom break."
   }
  ],
  "ingredientScience": [
   {
    "name": "Coconut oil, sweet almond oil, shea butter",
    "text": "Occlusive oils that soften and hold in moisture. No trials of this blend; in a US cohort, oil use in the vagina was linked to more Candida colonization, and oils break latex condoms (CDC).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23635677/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Jojoba esters, sunflower seed wax",
    "text": "Waxy emollients for texture. No vulvovaginal study found; they mainly thicken and soften.",
    "citations": [
     {
      "url": "https://womaness.com/collections/light-leakage-vaginal-dryness/products/coco-bliss",
      "label": "womaness.com"
     }
    ]
   }
  ]
 },
 "p-womaness-daily-v-soothe": {
  "whoItsFor": [
   "Women with everyday external vaginal dryness, including in midlife",
   "People who want a hormone-free, condom-safe, non-sticky water-based gel",
   "Not the pick if you need a lubricant for sex (you may still need one) or have sensitive skin and haven't patch-tested (the brand advises a patch test)"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2020, J Sex Med",
    "summary": "systematic review of 5 studies, 335 postmenopausal women; vaginal hyaluronic acid performed similarly to vaginal estrogen for atrophy and painful sex. No meta-analysis (studies too different), few small trials; not this brand."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Over half of people have vaginal dryness after menopause; use moisturizers every few days for ongoing dryness and lubricants just before sex, avoid scented products, and see a provider if it doesn't improve or comes with bleeding."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant moisturizer. Vaginal hyaluronic acid performed similarly to estrogen for postmenopausal atrophy in a 5-study review; this gel is labeled for external use.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Glycerin, propanediol, hydroxyethylcellulose",
    "text": "Water-based moisturizing gel. Cleveland Clinic recommends regular use of vaginal moisturizers for ongoing dryness.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Glycolic acid",
    "text": "Acid that adjusts pH. No study found on glycolic acid in vulvar moisturizers; acids can sting broken skin.",
    "citations": [
     {
      "url": "https://womaness.com/collections/light-leakage-vaginal-dryness/products/daily-v-soothe",
      "label": "womaness.com"
     }
    ]
   }
  ]
 },
 "p-womaness-melt-for-you-vaginal-inserts": {
  "whoItsFor": [
   "Women with vaginal dryness, irritation or discomfort during sex who want a hormone-free insert",
   "People already on hormone therapy who want extra moisture (the brand says it can be used with HRT)",
   "Not the pick if you rely on latex or polyisoprene condoms or diaphragms, or have a cocoa/chocolate allergy"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2020, J Sex Med",
    "summary": "systematic review of 5 studies, 335 postmenopausal women; vaginal hyaluronic acid performed similarly to vaginal estrogen for atrophy and painful sex. No meta-analysis (studies too different), few small trials; not this brand."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23635677/",
    "label": "Brown 2013, Obstet Gynecol",
    "summary": "prospective cohort, n=141 US women followed 12 months; oil use in the vagina was linked to Candida colonization (44% vs 5%, unadjusted), and intravaginal product use to 2.2x higher BV risk. Small observational study; not about this product."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
    "label": "Cleveland Clinic: Vaginal dryness",
    "summary": "Over half of people have vaginal dryness after menopause; use moisturizers every few days for ongoing dryness and lubricants just before sex, avoid scented products, and see a provider if it doesn't improve or comes with bleeding."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy treatment",
    "summary": "Nonhormonal vaginal moisturizers and lubricants are first options for menopause-related dryness; vaginal estrogen is used if they aren't enough."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant released inside the vagina. A systematic review of 5 studies (335 postmenopausal women) found vaginal hyaluronic acid performed similarly to vaginal estrogen for atrophy and painful sex.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Cocoa butter, hard fat",
    "text": "Oil base that melts at body temperature. Oils weaken latex condoms (the brand and CDC say so), and a US cohort linked vaginal oil use with more Candida colonization.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23635677/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Lactic acid",
    "text": "Keeps the insert acidic, like the normal vagina. No product study found; included by the brand for pH.",
    "citations": [
     {
      "url": "https://womaness.com/collections/light-leakage-vaginal-dryness/products/melt-for-you",
      "label": "womaness.com"
     }
    ]
   }
  ]
 },
 "d-caria-caria-menopause-midlife": {
  "whoItsFor": [
   "Women in perimenopause or menopause who want to log symptoms and spot patterns",
   "People who want short CBT-style and mindfulness lessons and audio exercises for hot flashes and sleep",
   "Not the pick if you need medical treatment advice; the app says it is not a replacement for professional medical help"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22336748/",
    "label": "Ayers 2012, Menopause (MENOS 2)",
    "summary": "RCT, n=140 women with 10+ problematic hot flushes/night sweats a week; group CBT and guided self-help CBT both cut the problem rating vs no treatment at 6 weeks (about 2 points on a 1-10 scale) and 26 weeks, and improved mood and quality of life. Tested a structured CBT program, not this app."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); recommends CBT and clinical hypnosis (Level I) for hot flashes and does not recommend cooling techniques, paced breathing, mindfulness, or supplements and herbal remedies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37773133/",
    "label": "Paripoorani 2023, BMC Women's Health",
    "summary": "systematic review of 28 menopause apps (of 236 screened); average quality 3.1/5 and functionality 4.57/11, and readability suited university graduates. Rates app quality, not health outcomes."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
    "label": "NIA: Hot flashes, what can I do?",
    "summary": "Try lifestyle steps first: keep the bedroom cool, use a fan, dress in layers, sip cold water and limit alcohol, spicy food and caffeine. Hormone therapy is very effective, and paroxetine and fezolinetant are FDA-approved nonhormonal options."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Menopause Society 2023 nonhormone therapy position statement",
    "summary": "Recommends CBT, clinical hypnosis, certain antidepressants, gabapentin and fezolinetant for hot flashes; does not recommend cooling techniques, supplements or herbal remedies."
   }
  ]
 },
 "d-perry-perry-perimenopause-community": {
  "whoItsFor": [
   "People in perimenopause or menopause who want peer support and to share experiences",
   "Those who like expert-led courses and live Q&A events",
   "Not the pick if you want a clinician-led treatment plan, or prefer not to share health topics in a user-generated community (the app is rated 16+)"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37773133/",
    "label": "Paripoorani 2023, BMC Women's Health",
    "summary": "systematic review of 28 menopause apps (of 236 screened); average quality 3.1/5 and functionality 4.57/11, and readability suited university graduates. Rates app quality, not health outcomes."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); recommends CBT and clinical hypnosis (Level I) for hot flashes and does not recommend cooling techniques, paced breathing, mindfulness, or supplements and herbal remedies."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671",
    "label": "Mayo Clinic: Perimenopause diagnosis and treatment",
    "summary": "Hormone tests usually don't help confirm perimenopause because levels change unpredictably; talk to a clinician about symptoms and treatment options."
   },
   {
    "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
    "label": "NIA: Hot flashes, what can I do?",
    "summary": "Try lifestyle steps first: keep the bedroom cool, use a fan, dress in layers, sip cold water and limit alcohol, spicy food and caffeine. Hormone therapy is very effective, and paroxetine and fezolinetant are FDA-approved nonhormonal options."
   }
  ]
 },
 "d-stella-stella-menopause-relief": {
  "whoItsFor": [
   "Women with menopause symptoms whose insurer, employer or other partner offers Stella",
   "People who want a coached, step-by-step habit plan (sleep, stress, mood, pelvic floor) and can use it alongside HRT",
   "Not the pick if you don't have partner access; the listing says logins come through a partner"
  ],
  "howToUse": {
   "intro": "From the App Store listing: Stella is accessed through a partner such as a health insurer or employer.",
   "steps": [
    "Get a Stella username and password from your partner (insurer, employer or community program).",
    "Download the app and log in with those details.",
    "Follow your personal plan of symptom-targeted habits, and use the coach chat, articles, workouts and meditations.",
    "For login help, email hello@onstella.com."
   ],
   "sourceUrl": "https://apps.apple.com/us/app/id1577904186",
   "sourceLabel": "apps.apple.com"
  },
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22336748/",
    "label": "Ayers 2012, Menopause (MENOS 2)",
    "summary": "RCT, n=140 women with 10+ problematic hot flushes/night sweats a week; group CBT and guided self-help CBT both cut the problem rating vs no treatment at 6 weeks (about 2 points on a 1-10 scale) and 26 weeks, and improved mood and quality of life. Tested a structured CBT program, not this app."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); recommends CBT and clinical hypnosis (Level I) for hot flashes and does not recommend cooling techniques, paced breathing, mindfulness, or supplements and herbal remedies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37773133/",
    "label": "Paripoorani 2023, BMC Women's Health",
    "summary": "systematic review of 28 menopause apps (of 236 screened); average quality 3.1/5 and functionality 4.57/11, and readability suited university graduates. Rates app quality, not health outcomes."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
    "label": "NIA: Hot flashes, what can I do?",
    "summary": "Try lifestyle steps first: keep the bedroom cool, use a fan, dress in layers, sip cold water and limit alcohol, spicy food and caffeine. Hormone therapy is very effective, and paroxetine and fezolinetant are FDA-approved nonhormonal options."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Menopause Society 2023 nonhormone therapy position statement",
    "summary": "Recommends CBT, clinical hypnosis, certain antidepressants, gabapentin and fezolinetant for hot flashes; does not recommend cooling techniques, supplements or herbal remedies."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment",
    "label": "NIDDK: Treatment for bladder control problems",
    "summary": "Pelvic floor muscle exercises (Kegels) help women with urinary leaks; in a study, women who trained had fewer daily leaks."
   }
  ]
 },
 "p-bedjet-3-climate-comfort-sleep-system": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.3389/frsle.2025.1587801",
    "label": "Weaver 2025, Frontiers in Sleep",
    "summary": "non-randomized pre-post pilot, n=64 hot sleepers (89% women, mean age 48) using cooling bed sheets for 6 weeks; sleep quality (PSQI) improved by 1.9 points and trouble sleeping due to heat fell from 83% to 40%, with fewer night sweats. No control group; sheets, not an air system."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); recommends CBT and clinical hypnosis (Level I) for hot flashes and does not recommend cooling techniques, paced breathing, mindfulness, or supplements and herbal remedies."
   }
  ],
  "ingredientScience": [
   {
    "name": "Forced-air bed cooling and warming",
    "text": "Blows room-temperature or heated air under the sheets to change bed temperature. NIA advises keeping the bedroom cool and using a fan for hot flashes; a small uncontrolled pilot of cooling sheets improved heat-related sleep trouble, but the Menopause Society does not count cooling as a treatment for hot flashes.",
    "citations": [
     {
      "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
      "label": "nia.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bonafide-thermella": {
  "whoItsFor": [
   "Women with menopause hot flashes or night sweats who want a hormone-free supplement",
   "People who can wait 2-3 months to judge whether it helps (the brand says best results at month three)",
   "Not the pick if you have liver problems, are pregnant, or take regular medicines without checking with a clinician (green tea extract and enhanced-absorption curcumin have been linked to liver injury)"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36053717/",
    "label": "Yousefi-Nodeh 2022, Health Care Women Int",
    "summary": "triple-blind RCT, n=84 postmenopausal women; curcumin 500 mg twice daily for 8 weeks reduced hot flashes vs placebo with no liver or kidney harm seen. Small, short trial of plain curcumin, not Thermella's combination."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); recommends CBT and clinical hypnosis (Level I) for hot flashes and does not recommend cooling techniques, paced breathing, mindfulness, or supplements and herbal remedies."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
    "label": "NIA: Hot flashes, what can I do?",
    "summary": "Try lifestyle steps first: keep the bedroom cool, use a fan, dress in layers, sip cold water and limit alcohol, spicy food and caffeine. Hormone therapy is very effective, and paroxetine and fezolinetant are FDA-approved nonhormonal options."
   },
   {
    "url": "https://www.nccih.nih.gov/health/green-tea",
    "label": "NCCIH: Green tea",
    "summary": "Liver injury has been reported in some people using green tea extract pills, and evidence for most uses is not conclusive."
   },
   {
    "url": "https://www.nccih.nih.gov/health/turmeric",
    "label": "NCCIH: Turmeric",
    "summary": "There isn't enough evidence that curcumin helps any health purpose; liver damage has been reported with enhanced-absorption forms, and turmeric supplements aren't advised in pregnancy."
   }
  ],
  "ingredientScience": [
   {
    "name": "Longvida curcumin extract 600 mg",
    "text": "Turmeric compound in an enhanced-absorption form. A small 8-week RCT (n=84) found curcumin 500 mg twice daily reduced hot flashes vs placebo, but NCCIH says evidence is insufficient overall and liver damage has been reported with bioavailable forms.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36053717/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Decaffeinated green tea extract 150 mg",
    "text": "Polyphenol extract. No hot-flash evidence found; NCCIH notes rare liver injury mostly with green tea extract pills.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/green-tea",
      "label": "nccih.nih.gov"
     }
    ]
   },
   {
    "name": "Spirulina extract 85 mg",
    "text": "Algae extract. No study on spirulina for hot flashes was found; the Menopause Society does not recommend supplements for hot flashes.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-cool-jams-women-s-nightcool-v-neck-nightshirt": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38627879/",
    "label": "Li 2024, J Sleep Res",
    "summary": "systematic review of 9 studies on sleepwear and bedding fibre; effects on sleep were inconsistent and depended on fibre and room temperature. Studies were small and varied; none tested this brand."
   },
   {
    "url": "https://doi.org/10.3389/frsle.2025.1587801",
    "label": "Weaver 2025, Frontiers in Sleep",
    "summary": "non-randomized pre-post pilot, n=64 hot sleepers (89% women, mean age 48) using cooling bed sheets for 6 weeks; sleep quality (PSQI) improved by 1.9 points and trouble sleeping due to heat fell from 83% to 40%, with fewer night sweats. No control group; sheets, not sleepwear."
   }
  ],
  "ingredientScience": [
   {
    "name": "Polyester microfiber (Kottinu) fabric",
    "text": "Moisture-wicking, quick-drying sleepwear. A systematic review of 9 studies found sleepwear and bedding fibre effects on sleep were inconsistent; no study of this fabric was found. NIA suggests light layers and a cool bedroom for night-time hot flashes.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/38627879/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-embr-labs-embr-wave-2": {
  "ingredientScience": [
   {
    "name": "Thermoelectric (Peltier) wrist cooling and warming",
    "text": "Cools or warms the skin on the inside of the wrist to change how hot you feel; the brand says it does not change core temperature. A single-arm 4-week study of a wrist thermal device in 39 men with prostate cancer found less hot-flash interference and better sleep scores, with no control group and maker-affiliated authors; the Menopause Society does not recommend cooling techniques as a hot-flash treatment.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/38086919/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-joylux-coldher": {
  "clinicalSources": [
   {
    "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
    "label": "NIA: Hot flashes, what can I do?",
    "summary": "Try lifestyle steps first: keep the bedroom cool, use a fan, dress in layers, sip cold water and limit alcohol, spicy food and caffeine. Hormone therapy is very effective, and paroxetine and fezolinetant are FDA-approved nonhormonal options."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Menopause Society 2023 nonhormone therapy position statement",
    "summary": "Recommends CBT, clinical hypnosis, certain antidepressants, gabapentin and fezolinetant for hot flashes; does not recommend cooling techniques, supplements or herbal remedies."
   },
   {
    "url": "https://www.nhs.uk/conditions/breast-pain/",
    "label": "NHS: Breast pain",
    "summary": "For cyclical breast pain, wear a well-fitted supportive bra by day and a soft bra at night; see a GP for a lump, nipple changes, new or different pain, or pain that doesn't ease."
   }
  ]
 },
 "p-kindra-lotion": {
  "ingredientScience": [
   {
    "name": "Glycerin, sodium hyaluronate (hyaluronic acid)",
    "text": "Humectants that draw and hold water. A 5-study review found vaginal hyaluronic acid performed similarly to vaginal estrogen for postmenopausal atrophy and painful sex, though trials were small.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Dimethicone and other silicones",
    "text": "Form a thin moisture-holding layer. No vaginal trial of this blend; Cleveland Clinic recommends regular vaginal moisturizers for ongoing dryness.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Niacinamide, panthenol",
    "text": "Skin-conditioning vitamins the brand says support repair. No study found on these for vaginal tissue; claims come from the brand.",
    "citations": [
     {
      "url": "https://ourkindra.com/blogs/journal/our-key-ingredients-in-the-daily-vaginal-lotion",
      "label": "ourkindra.com"
     }
    ]
   },
   {
    "name": "Coconut, sunflower and safflower seed oils",
    "text": "Emollient oils. Oils can weaken latex condoms (CDC), and the brand page doesn't address condom use.",
    "citations": [
     {
      "url": "https://www.cdc.gov/condom-use/resources/external.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-oboo-cool-spray": {
  "clinicalSources": [
   {
    "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
    "label": "NIA: Hot flashes, what can I do?",
    "summary": "Try lifestyle steps first: keep the bedroom cool, use a fan, dress in layers, sip cold water and limit alcohol, spicy food and caffeine. Hormone therapy is very effective, and paroxetine and fezolinetant are FDA-approved nonhormonal options."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Menopause Society 2023 nonhormone therapy position statement",
    "summary": "Recommends CBT, clinical hypnosis, certain antidepressants, gabapentin and fezolinetant for hot flashes; does not recommend cooling techniques, supplements or herbal remedies."
   }
  ]
 },
 "p-oova-perimenopause-hormone-kit-perimenopause-hormone-tracking-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/15181033/",
    "label": "Santoro 2004, J Clin Endocrinol Metab (SWAN Daily Hormone Study)",
    "summary": "848 midlife women collected daily first-morning urine for one cycle; urinary hormone metabolites showed less luteal (ovulatory) activity and different hormone patterns in the early menopause transition. Research-lab assays, not a phone-read home strip."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29313033/",
    "label": "Su 2017, Bioeng Transl Med",
    "summary": "narrative review of ovulation-detection methods (urinary LH, urinary PdG, salivary ferning and others); notes prior studies are small and use inconsistent reference standards."
   }
  ],
  "ingredientScience": [
   {
    "name": "Urine test strips for LH, E3G (estrogen metabolite) and PdG (progesterone metabolite), read by phone camera",
    "text": "Track day-to-day hormone patterns at home. Research using daily urine metabolites shows hormone patterns shift in the early menopause transition, but Mayo Clinic says hormone tests usually don't help confirm perimenopause because levels change unpredictably.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-ovul-ai-ai-saliva-based-perimenopause-hormone-monitor-membership-sam": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40763349/",
    "label": "Peebles 2025, J Med Internet Res",
    "summary": "remote feasibility study of at-home AI-read salivary ferning; of 29 women who got kits only 7 finished, and no accuracy results were reported. Fertility-focused, not perimenopause."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29313033/",
    "label": "Su 2017, Bioeng Transl Med",
    "summary": "narrative review of ovulation-detection methods (urinary LH, urinary PdG, salivary ferning and others); notes prior studies are small and use inconsistent reference standards."
   }
  ],
  "ingredientScience": [
   {
    "name": "Salivary ferning read by AI",
    "text": "Looks for fern-like crystal patterns in dried saliva that the brand links to estrogen. Salivary ferning studies are small with inconsistent reference standards, and an at-home AI ferning study had only 7 of 29 women finish with no accuracy reported; FDA notes home menopause tests cannot detect perimenopause.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/home-use-tests/menopause",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-perelel-perimenopause-support-pack": {
  "whoItsFor": [
   "Women in perimenopause who want one daily pack covering a multivitamin, omega-3 and a stress-support botanical",
   "People who want vitamin D and DHA in a single routine",
   "Not the pick if you already take vitamin D (this pack gives 4,000 IU, the adult upper limit), are pregnant or nursing, take medications, or avoid fish (the softgel contains anchovy and sardine)"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34553463/",
    "label": "Gopal 2021, J Obstet Gynaecol Res",
    "summary": "8-week double-blind placebo-controlled RCT, n=100 (91 completed) perimenopausal women; ashwagandha root extract 300 mg twice daily lowered total Menopause Rating Scale scores and improved menopause quality of life vs placebo. Single small trial at a higher dose than the 125 mg Sensoril in this pack."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); recommends CBT, clinical hypnosis, SSRIs/SNRIs, gabapentin and fezolinetant for hot flashes and does not recommend supplements or herbal remedies."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
    "label": "NIA: Hot flashes, what can I do?",
    "summary": "Lifestyle steps and hormone therapy or FDA-approved nonhormonal drugs are the proven options; it is unknown whether 'natural' herbs and supplements help or are safe, so talk with a doctor first."
   },
   {
    "url": "https://ods.od.nih.gov/factsheets/VitaminD-Consumer/",
    "label": "NIH ODS: Vitamin D fact sheet",
    "summary": "Women 19-70 need 600 IU a day and the upper limit from all sources is 4,000 IU. Vitamin D with calcium slightly increases bone strength in older adults; it can interact with statins, steroids and thiazide diuretics."
   },
   {
    "url": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/",
    "label": "NIH ODS: Ashwagandha fact sheet",
    "summary": "Small, short trials suggest ashwagandha may lower stress and slightly improve sleep; long-term safety is unknown, with rare liver injury and thyroid effects reported."
   }
  ],
  "ingredientScience": [
   {
    "name": "Vitamin D3 (4,000 IU)",
    "text": "Helps the body absorb calcium for bone health. ODS says vitamin D with calcium slightly increases bone strength in older adults, but it is unclear whether it prevents falls or fractures; 4,000 IU is the adult upper limit from all sources.",
    "citations": [
     {
      "url": "https://ods.od.nih.gov/factsheets/VitaminD-Consumer/",
      "label": "ods.od.nih.gov"
     }
    ]
   },
   {
    "name": "Ashwagandha root and leaf extract (Sensoril, 125 mg)",
    "text": "Botanical marketed for stress and mood. ODS reports small, short trials linking ashwagandha to lower stress and slightly better sleep, with stronger effects at 500-600 mg a day; one 8-week RCT in perimenopausal women (600 mg/day) improved menopause symptom scores.",
    "citations": [
     {
      "url": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/",
      "label": "ods.od.nih.gov"
     }
    ]
   }
  ]
 },
 "p-sleepme-chilipad-2-0-water-cooled-mattress-topper-and-bed-cooling-sy": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41425186/",
    "label": "Weaver 2025, Frontiers in Sleep",
    "summary": "non-randomized pre-post pilot, n=64 hot sleepers using cooling bed sheets for 6 weeks; PSQI sleep quality improved by 1.9 points and trouble sleeping from feeling too hot fell from 83% to 40%, with fewer night sweats. No control group; sheets, not a water-cooled system."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); does not recommend cooling techniques as a treatment for hot flashes, while recommending CBT, hypnosis and several medicines."
   }
  ],
  "ingredientScience": [
   {
    "name": "Water-cooled mattress pad (Hydrolayer + Dock)",
    "text": "Circulates temperature-controlled water (55-115°F) under the sheet to cool or warm your side of the bed. NIA suggests lowering the bedroom temperature and layering bedding for hot flashes at night; a small uncontrolled pilot of cooling bedding improved heat-related sleep trouble, but the Menopause Society does not count cooling as a hot flash treatment.",
    "citations": [
     {
      "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
      "label": "nia.nih.gov"
     }
    ]
   }
  ]
 },
 "p-slumber-cloud-ultracool-pillow": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38627879/",
    "label": "Li 2024, J Sleep Res",
    "summary": "systematic review of 9 studies on sleepwear and bedding fibres; some fabrics (wool sleepwear, linen sheets) improved sleep measures in warm or cool conditions, but designs were too varied for firm conclusions. Did not test phase-change pillows."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); does not recommend cooling techniques as a treatment for hot flashes."
   }
  ],
  "ingredientScience": [
   {
    "name": "Outlast phase-change coating on polyester cover",
    "text": "Phase-change material meant to absorb body heat as you warm up and release it as you cool. No independent study of this pillow was found; NIA suggests a cooler bed setup for hot flashes at night, and a systematic review found bedding fabric can affect sleep in warm conditions, with mixed, small studies.",
    "citations": [
     {
      "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
      "label": "nia.nih.gov"
     }
    ]
   }
  ]
 },
 "p-womaness-me": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23447917/",
    "label": "Kohama 2013, J Reprod Med",
    "summary": "double-blind placebo-controlled RCT, n=170 perimenopausal women; Pycnogenol 30 mg twice daily (the same 60 mg/day as this capsule) for 12 weeks cut the Kupperman menopause index 56% vs 39% with placebo. Single trial, of Pycnogenol alone, not this combination."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "North American Menopause Society nonhormone therapy position statement (expert panel grading the evidence); does not recommend supplements or herbal remedies for hot flashes, and recommends CBT, hypnosis, SSRIs/SNRIs, gabapentin and fezolinetant."
   }
  ]
 },
 "d-betterhelp": {
  "clinicalSources": [
   {
    "url": "https://www.nimh.nih.gov/health/publications/what-is-telemental-health",
    "label": "NIMH: Getting mental health support virtually",
    "summary": "Therapy by video, phone or text can effectively treat anxiety, depression and other conditions. Check insurance coverage, use a secure platform, and call or text 988 in a crisis."
   },
   {
    "url": "https://www.nimh.nih.gov/health/topics/psychotherapies",
    "label": "NIMH: Psychotherapies",
    "summary": "Talk therapy such as CBT has research support for depression and anxiety. Ask a therapist about credentials, approach, goals and fees; a checkup can rule out physical causes."
   }
  ]
 },
 "p-aura-cacia-aura-cacia-aromatherapy-room-diffuser": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25584799/",
    "label": "Hwang 2015, J Altern Complement Med",
    "summary": "meta-analysis of 13 RCTs and quasi-experimental studies (12 pooled); aromatherapy, including inhalation, improved sleep quality. Small, mostly Korean studies of mixed quality; not this diffuser."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33655928/",
    "label": "Cheong 2021, Medicine",
    "summary": "meta-analysis of 34 studies of inhaled aromatherapy for sleep problems; moderate improvement in sleep quality (effect size 0.65) and lower stress and anxiety, with lavender showing the largest effect. Studies varied widely in design and quality."
   }
  ],
  "ingredientScience": [
   {
    "name": "Passive pad diffusion of essential oils (oils sold separately)",
    "text": "Spreads scent from oil-soaked pads into a room. NCCIH says it is unclear whether lavender aromatherapy helps anxiety or sleep; inhaled lavender is possibly safe but can cause headache or coughing.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/lavender",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-aura-health-aura-meditation-and-sleep-cbt": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38056219/",
    "label": "Linardon 2023, Clin Psychol Rev",
    "summary": "meta-analysis of 45 RCTs of mindfulness apps; small benefits over controls for depression (g=0.24, n=5,852) and anxiety (g=0.28, n=6,082), but no clear advantage over active treatments. Not specific to Aura."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34537477/",
    "label": "Huberty 2021, Gen Hosp Psychiatry",
    "summary": "secondary analysis of an RCT, n=239 adults with insomnia symptoms; an 8-week commercial meditation app reduced depression and anxiety vs control. Different app; secondary analysis."
   }
  ]
 },
 "p-finch-self-care-pet": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31496095/",
    "label": "Linardon 2019, World Psychiatry",
    "summary": "meta-analysis of 66 RCTs of smartphone mental health apps; small benefits over controls for depressive symptoms (g=0.28) and generalized anxiety (g=0.30), larger with professional guidance or reminders. Not specific to Finch."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33574573/",
    "label": "Wu 2021, npj Digit Med",
    "summary": "meta-analysis of 25 RCTs (n=4,159) of apps for depression and anxiety; pooled small-to-medium effect (g=0.29), and apps using more engagement techniques had larger effects. No study of Finch itself."
   }
  ]
 },
 "p-flare-audio-calmer": {
  "ingredientScience": [
   {
    "name": "Hollow soft-silicone ear insert",
    "text": "Meant to change how sound resonates in the ear canal without blocking much volume. No study of Calmer was found. NHS advises against wearing earplugs all the time for noise sensitivity because it can make you more sensitive, and lists sound therapy and CBT as treatments.",
    "citations": [
     {
      "url": "https://www.nhs.uk/conditions/hyperacusis/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-focuscalm-eeg-headband": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40246295/",
    "label": "Treves 2025, JMIR",
    "summary": "preregistered meta-analysis of 16 RCTs (n=763) and 5 within-person studies of consumer-grade neurofeedback with mindfulness meditation; no evidence of improved cognition (g=0.07), mindfulness (g=0.02) or physiological health vs controls, and brain-target changes were not found. Authors suggest effects may be placebo ('neurosuggestion')."
   }
  ],
  "ingredientScience": [
   {
    "name": "Consumer EEG neurofeedback",
    "text": "Reads brain activity and turns it into a calm score to guide meditation and games. A 2025 meta-analysis of consumer neurofeedback meditation devices found no clear benefit over control conditions for cognition or mindfulness; mindfulness itself may help anxiety and sleep, per NCCIH.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/40246295/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-heartmath-inner-balance-coherence-plus-with-heartmath-app": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28478782/",
    "label": "Goessl 2017, Psychol Med",
    "summary": "meta-analysis of 24 studies (n=484); HRV biofeedback training reduced self-reported stress and anxiety vs controls (g=0.83). Small studies; authors call for better-controlled trials. Not specific to HeartMath."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33758260/",
    "label": "Pizzoli 2021, Sci Rep",
    "summary": "meta-analysis of 14 RCTs (n=794); HRV biofeedback reduced depressive symptoms (g=0.38), with moderate heterogeneity."
   }
  ],
  "ingredientScience": [
   {
    "name": "HRV biofeedback (ear pulse sensor + app)",
    "text": "Shows your heart rhythm in real time so you can pace your breathing to a calmer pattern. NCCIH cites a 2017 review of 24 studies in which HRV biofeedback reduced self-reported stress and anxiety; studies were small.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/relaxation-techniques-what-you-need-to-know",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-hoolest-verelief-prime": {
  "whoItsFor": [
   "Healthy adults with high daily stress, overwhelm or occasional panic who want a drug-free, on-the-spot tool (brand)",
   "People who like guided slow-exhale breathing paired with a device",
   "Not the pick if you have metal implants in the head or neck, very sensitive skin, a diagnosed neurological condition, or conditions like POTS, long COVID or tinnitus (brand says check with a provider)"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36438376/",
    "label": "Zhang 2022, Front Psychol",
    "summary": "single-blind sham-controlled crossover trial, n=21 healthy adults; transcutaneous cervical vagus nerve stimulation improved memory, language and attention scores and changed brain activity on fMRI. Very small; different device."
   },
   {
    "url": "https://doi.org/10.1016/j.jadr.2021.100233",
    "label": "Guerriero 2021, J Affect Disord Rep",
    "summary": "systematic review of transcutaneous VNS for depression (one RCT n=37, one cohort n=160); self-rated depression and anxiety improved vs sham but clinician ratings did not, and the authors say benefit remains uncertain. Side effects were mild and short-lived."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38362860/",
    "label": "Gerges 2024, Disabil Rehabil",
    "summary": "scoping review of 109 studies of ear-based vagus nerve stimulation; it appeared safe and tolerable, but stimulation settings were poorly reported and only 2 of 54 sham-controlled studies checked that the sham worked."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nimh.nih.gov/health/topics/psychotherapies",
    "label": "NIMH: Psychotherapies",
    "summary": "Talk therapy such as CBT has research support for anxiety and depression and teaches stress-coping and relaxation skills."
   },
   {
    "url": "https://www.nccih.nih.gov/health/relaxation-techniques-what-you-need-to-know",
    "label": "NCCIH: Relaxation techniques",
    "summary": "Slow breathing and HRV biofeedback may reduce stress and anxiety; relaxation alone is not promising for insomnia, where CBT-I is first-line. See a provider if symptoms are severe or persistent."
   }
  ],
  "ingredientScience": [
   {
    "name": "Electrical stimulation below the earlobe (25-100 Hz modes)",
    "text": "Sends pulses through gel tips toward the vagus nerve area of the neck. Small sham-controlled trials of noninvasive vagus nerve stimulation show possible effects on mood and attention, but reviews rate the evidence as limited and uncertain.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.jadr.2021.100233",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-intelligent-change-the-five-minute-journal": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37585888/",
    "label": "Diniz 2023, Einstein (Sao Paulo)",
    "summary": "systematic review and meta-analysis of 64 RCTs of gratitude interventions; linked to fewer symptoms of depression and anxiety. The abstract gives no effect sizes; interventions varied and none tested this journal."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41827556/",
    "label": "Sarca 2026, Healthcare",
    "summary": "meta-analysis of 30 RCTs and quasi-experimental studies of mindfulness techniques (24,000+ participants); improvements in anxiety (g=-0.56) and depression (g=-0.45), with gratitude-integrated programs showing slightly larger emotional benefits. Mixed designs; no separate estimate for gratitude journaling alone."
   }
  ],
  "ingredientScience": [
   {
    "name": "Gratitude and reflection prompts (morning and evening)",
    "text": "Short daily writing prompts that shift attention to positive events and intentions. A 2023 meta-analysis of 64 randomized trials linked gratitude interventions with fewer depression and anxiety symptoms; effects in this field are generally small and no study tested this journal.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37585888/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-komuso-classic-shift-anxiety-breathing-necklace": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36624160/",
    "label": "Fincham 2023, Sci Rep",
    "summary": "meta-analysis of 12 RCTs (n=785) of breathwork; small reductions in self-reported stress (g=-0.35), anxiety (g=-0.32) and depressive symptoms (g=-0.40) vs controls. Most studies at moderate risk of bias; none tested this necklace."
   }
  ],
  "ingredientScience": [
   {
    "name": "Breath-resistance pendant (316 stainless steel)",
    "text": "Adds resistance so you breathe out more slowly. NCCIH reports preliminary evidence that slow diaphragmatic breathing may reduce stress, and a 2023 meta-analysis found breathwork gives small reductions in stress and anxiety; the pendant itself is unstudied.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/relaxation-techniques-what-you-need-to-know",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-lief-smart-patch": {
  "ingredientScience": [
   {
    "name": "ECG-based HRV biofeedback with haptic breathing cues",
    "text": "Tracks heart rate variability and coaches slow breathing when stress rises. NCCIH cites a 2017 review of 24 studies in which HRV biofeedback reduced self-reported stress and anxiety; the studies were small and none tested Lief.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/relaxation-techniques-what-you-need-to-know",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-luminette-3-light-therapy-glasses": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31574513/",
    "label": "Pjrek 2019, Psychother Psychosom",
    "summary": "meta-analysis of 19 RCTs of bright light therapy for seasonal affective disorder; light reduced depression scores (SMD -0.37, 18 trials, n=610) and raised response rates (RR 1.42). Trials were small with moderate-to-high risk of bias; mostly light boxes, not glasses."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31792259/",
    "label": "Comtet 2019, Sci Rep",
    "summary": "crossover study, n=18 young adults after a night of sleep deprivation; 30 minutes of 2,000 lux blue-enriched light glasses improved sleepiness and sustained attention about as much as a 10,000 lux box vs dim light. Small, short, healthy volunteers."
   }
  ],
  "ingredientScience": [
   {
    "name": "Blue-enriched white LED light (peak 468 nm, no UV)",
    "text": "Shines light toward the eyes in the morning to shift the body clock and boost alertness. Mayo Clinic advises about 10,000 lux for 20-30 minutes within an hour of waking for seasonal depression; glasses delivering about 2,000 lux reduced sleepiness like a light box in one small study.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/seasonal-affective-disorder/in-depth/seasonal-affective-disorder-treatment/art-20048298",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-muse-2": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40246295/",
    "label": "Treves 2025, JMIR",
    "summary": "preregistered meta-analysis of 16 RCTs (n=763) and 5 within-person studies of consumer-grade neurofeedback with mindfulness meditation; no evidence of improved cognition (g=0.07), mindfulness (g=0.02) or physiological health vs controls, and brain-target changes were not found. Authors suggest effects may be placebo ('neurosuggestion')."
   },
   {
    "url": "https://doi.org/10.1001/jamainternmed.2013.13018",
    "label": "Goyal 2014, JAMA Intern Med",
    "summary": "systematic review of 47 RCTs (n=3,515) of meditation programs; moderate evidence of small improvements in anxiety (SMD 0.38), depression (0.30) and pain, and no better than active treatments such as exercise or drugs. Insufficient evidence for sleep."
   }
  ],
  "ingredientScience": [
   {
    "name": "Consumer EEG, heart rate and breath sensing with audio neurofeedback",
    "text": "Plays sounds that shift as your brain activity and body settle, to guide meditation. Meditation programs give small improvements in anxiety and depression, but a 2025 meta-analysis of consumer neurofeedback devices found no added benefit from the feedback over control conditions.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/40246295/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-nuropod-nuropod": {
  "ingredientScience": [
   {
    "name": "Transcutaneous auricular vagus nerve stimulation (tragus ear clip)",
    "text": "Sends mild electrical pulses through the ear to the vagus nerve branch there. A 2024 sham-controlled RCT (n=72) found ear vagus stimulation improved sleep quality in chronic insomnia, but reviews note poorly reported settings and limited evidence overall; no Nuropod-specific study was found.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39680406/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-pulsetto-vagus-nerve-stimulation-device-pulsetto-lite": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39680406/",
    "label": "Zhang 2024, JAMA Netw Open",
    "summary": "single-center sham-controlled RCT, n=72 adults with chronic insomnia; 8 weeks of ear (auricular) vagus nerve stimulation improved PSQI sleep scores about 4 points more than sham, with benefits lasting to 20 weeks. Stimulated the ear, not the neck like Pulsetto."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36438376/",
    "label": "Zhang 2022, Front Psychol",
    "summary": "single-blind sham-controlled crossover trial, n=21 healthy adults; transcutaneous cervical (neck) vagus nerve stimulation improved memory, language and attention scores. Very small; different device."
   },
   {
    "url": "https://doi.org/10.1016/j.jadr.2021.100233",
    "label": "Guerriero 2021, J Affect Disord Rep",
    "summary": "systematic review of transcutaneous VNS for depression (one RCT n=37, one cohort n=160); self-rated depression and anxiety improved vs sham but clinician ratings did not, and benefit remains uncertain."
   }
  ],
  "ingredientScience": [
   {
    "name": "Neck-worn electrical stimulation with conductive gel",
    "text": "Sends mild pulses through two electrodes toward the vagus nerve in the neck. Small sham-controlled trials of noninvasive vagus stimulation suggest possible sleep and mood effects, mostly with ear devices; reviews call the evidence limited, and Pulsetto's own study is an uncontrolled brand pilot.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.jadr.2021.100233",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-sensate-sensate-2": {
  "ingredientScience": [
   {
    "name": "Low-frequency chest vibration synced with app soundscapes",
    "text": "Rests on the breastbone and pairs gentle vibration with audio to guide relaxation. No independent study of Sensate was found; NCCIH says relaxation and music may ease anxiety, but relaxation on its own is not promising for insomnia, where CBT-I is first-line.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/relaxation-techniques-what-you-need-to-know",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-ten-percent-happier-happier-meditation-formerly-ten-percent-happier": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38056219/",
    "label": "Linardon 2023, Clin Psychol Rev",
    "summary": "meta-analysis of 45 RCTs of mindfulness apps; small benefits over controls for depression (g=0.24, n=5,852) and anxiety (g=0.28, n=6,082), but no clear advantage over active treatments. Not specific to this app."
   },
   {
    "url": "https://doi.org/10.1001/jamainternmed.2013.13018",
    "label": "Goyal 2014, JAMA Intern Med",
    "summary": "systematic review of 47 RCTs (n=3,515) of meditation programs; moderate evidence of small improvements in anxiety (SMD 0.38) and depression (0.30); insufficient evidence for sleep, and not better than active treatments."
   }
  ]
 },
 "p-verve-culture-block-print-meditation-cushion-square": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1001/jamainternmed.2013.13018",
    "label": "Goyal 2014, JAMA Intern Med",
    "summary": "systematic review of 47 RCTs (n=3,515) of meditation programs; moderate evidence of small improvements in anxiety (SMD 0.38) and depression (0.30). Evidence is for meditation practice, not for any cushion."
   }
  ],
  "ingredientScience": [
   {
    "name": "Firm cotton-filled floor cushion (18 x 18 x 4 in)",
    "text": "Raises the hips for a more comfortable seated meditation or yoga posture. No study tests meditation cushions; the evidence is for meditation itself, which NCCIH says may help anxiety, depression and sleep and is generally low-risk.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-always-infinity": {
  "ingredientScience": [
   {
    "name": "FlexFoam absorbent core (unscented option)",
    "text": "Thin foam core that pulls fluid away from the skin; sizes 1-5 cover regular to extra heavy overnight flow. FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow; some people react to added scents, so the unscented version avoids that.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-always-liners": {
  "ingredientScience": [
   {
    "name": "Thin absorbent core with breathable top layer (unscented option)",
    "text": "Absorbs light flow, spotting and daily discharge. FDA says liners are for light flow days or as backup to tampons or cups, should be changed every few hours, and some people react to added scents.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-always-radiant-flexfoam-pads-with-wings-light-clean-scent": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23474446/",
    "label": "O'Gorman 2013, Dermatitis",
    "summary": "patch-test review of 90 patients with vulvar symptoms at 3 sites; 39% had a relevant allergy, and fragrance mixes and balsam of Peru were among the most frequent culprits. Small clinic sample; not specific to pads."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber were key allergens, and evidence on irritants was limited."
   },
   {
    "url": "https://doi.org/10.19100/jdvi.v5i1.175",
    "label": "Gondokaryono 2020, JDVI (Indonesian dermatology journal)",
    "summary": "single-blind randomized crossover trial, n=64 women with mild-to-moderate genital irritant dermatitis; a pad with a 3D-pore top layer reduced irritation scores (4.77 vs 3.10 points) and wetness more than a comparator pad. Small, single-country; a different pad."
   }
  ],
  "ingredientScience": [
   {
    "name": "FlexFoam absorbent core",
    "text": "Thin foam core that absorbs and locks away flow; Size 3 extra heavy and Size 5 extra heavy overnight. FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow, and stopping use if itching, rash or swelling occurs.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "Added fragrance (Light Clean Scent)",
    "text": "Scent intended to mask odor. FDA notes some people react to scents in pads, and fragrance mixes are among the most common allergens found in women with vulvar symptoms.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23474446/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-carefree-liners": {
  "ingredientScience": [
   {
    "name": "Qwik-Dry cellulose core with sodium polyacrylate; odor neutralizer",
    "text": "Thin absorbent liner for light flow, spotting and daily discharge. FDA says liners are for light flow or backup, should be changed every few hours, and some people react to scents; the 'unscented' version still contains a low-level fragrance odor neutralizer per the brand Q&A.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-cora-organic-pads": {
  "ingredientScience": [
   {
    "name": "Organic cotton topsheet (fragrance- and dye-free)",
    "text": "Soft top layer that touches the skin. FDA notes some people react to scents and added materials in pads; fragrances are among the most common vulvar allergens. No study shows an organic cotton topsheet itself lowers irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Wood pulp and sodium polyacrylate core",
    "text": "Absorbs and locks in flow; Regular, Super, Overnight and Extra Heavy Overnight options (up to 8-12 hours, brand). FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-cora-the-got-you-covered-liner-cora-period-liners-regular-and-long": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber were key allergens, and evidence on irritants was limited. Supports choosing fragrance-free products; not a study of liners."
   },
   {
    "url": "https://doi.org/10.19100/jdvi.v5i1.175",
    "label": "Gondokaryono 2020, JDVI (Indonesian dermatology journal)",
    "summary": "single-blind randomized crossover trial, n=64 women with mild-to-moderate genital irritant dermatitis; a pad with a 3D-pore top layer reduced irritation and wetness more than a comparator. Shows top-layer design can matter; different product."
   }
  ],
  "ingredientScience": [
   {
    "name": "Organic cotton topsheet (no dyes or fragrance)",
    "text": "Soft top layer that touches the skin. Fragrances are among the most common vulvar allergens, so fragrance-free liners avoid that trigger; no study shows organic cotton itself lowers irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Wood pulp and sodium polyacrylate core",
    "text": "Absorbs light flow, spotting and discharge. FDA says liners suit light flow days or backup and should be changed every few hours.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-cora-the-made-to-move-pad": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber were key allergens, and evidence on irritants was limited. Supports fragrance-free choices; not a pad study."
   },
   {
    "url": "https://doi.org/10.19100/jdvi.v5i1.175",
    "label": "Gondokaryono 2020, JDVI (Indonesian dermatology journal)",
    "summary": "single-blind randomized crossover trial, n=64 women with mild-to-moderate genital irritant dermatitis; a pad with a 3D-pore top layer reduced irritation and wetness more than a comparator. Different product."
   }
  ],
  "ingredientScience": [
   {
    "name": "Organic cotton topsheet (no dyes or fragrance)",
    "text": "Soft top layer that touches the skin. Fragrances are among the most common vulvar allergens, so fragrance-free pads avoid that trigger; no study shows organic cotton itself lowers irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Wood pulp and sodium polyacrylate core with raised sides",
    "text": "Absorbs flow (Regular or Super) while side walls help it stay put during activity. FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow; Cora's stay-in-place results come from its own testing.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-kotex-security": {
  "ingredientScience": [
   {
    "name": "Elevated CushionCore with cottony cover (fragrance- and lotion-free)",
    "text": "Absorbent core for regular to heavy and overnight flow. FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow; fragrance-free pads avoid the scent reactions FDA notes some people have.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-l-pad": {
  "ingredientScience": [
   {
    "name": "US-grown organic cotton top layer (no fragrance, dyes or elemental chlorine)",
    "text": "Soft top layer that touches the skin. Fragrances are among the most common vulvar allergens, so fragrance-free pads avoid that trigger; no study shows organic cotton itself lowers irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Cellulose pulp core with polyethylene backsheet",
    "text": "Absorbs flow and keeps it off underwear. FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-lola-pad": {
  "whoItsFor": [
   "People who want fragrance- and dye-free pads with a GOTS-certified organic cotton top layer",
   "Regular (240 mm) or Heavy (290 mm) flow, including light post-pregnancy leakage (brand)",
   "Not the pick if you get itching, rash or swelling with pads; FDA says stop using the product and see a provider"
  ],
  "ingredientScience": [
   {
    "name": "GOTS-certified organic cotton topsheet (no fragrance or dyes)",
    "text": "Soft top layer that touches the skin. Fragrances are among the most common vulvar allergens, so fragrance-free pads avoid that trigger; no study shows organic cotton itself lowers irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Cellulose and superabsorbent polymer core, polyethylene backsheet",
    "text": "Absorbs and locks in flow. FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-natracare-pad": {
  "ingredientScience": [
   {
    "name": "Certified organic cotton cover (no perfumes or dyes)",
    "text": "Soft top layer that touches the skin. Fragrances are among the most common vulvar allergens, so fragrance-free pads avoid that trigger; no study shows organic cotton itself lowers irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Certified cellulose pulp core with bioplastic layer",
    "text": "Absorbs flow without petroleum-based plastics (brand). FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-organyc-pad": {
  "ingredientScience": [
   {
    "name": "100% certified organic cotton (no SAP or plastics, per retailer listing)",
    "text": "Cotton absorbent pad without superabsorbent polymer or fragrance. Fragrances are among the most common vulvar allergens, so fragrance-free pads avoid that trigger; FDA advises changing pads every few hours. No study shows all-cotton pads lower irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-pinkie-tween-and-teen-ultra-thin-organic-topsheet-pads-with-wings-co": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber were key allergens, and evidence on irritants was limited. Supports fragrance-free choices; not a pad or teen study."
   },
   {
    "url": "https://doi.org/10.19100/jdvi.v5i1.175",
    "label": "Gondokaryono 2020, JDVI (Indonesian dermatology journal)",
    "summary": "single-blind randomized crossover trial, n=64 adult women with genital irritant dermatitis; a pad with a 3D-pore top layer reduced irritation and wetness more than a comparator. Different product and population."
   }
  ],
  "ingredientScience": [
   {
    "name": "Organic cotton topsheet (no fragrance, dye or chlorine)",
    "text": "Soft top layer that touches the skin. Fragrances are among the most common vulvar allergens, so fragrance-free pads avoid that trigger; no study shows organic cotton itself lowers irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Plant-based superabsorbent core, PE backsheet, smaller fit",
    "text": "Absorbs flow in a pad sized for youth underwear 8-14+. FDA regulates pads as medical devices and advises changing them every few hours, more often with heavy flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-rael-liners": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37743685/",
    "label": "Marroquin 2023, BJOG",
    "summary": "systematic review of 15 papers; pads, tampons and other menstrual products contained measurable phthalates, VOCs, parabens, phenols, fragrance chemicals and dioxin-like compounds. No pooled analysis or risk estimates, so health effects are unknown."
   }
  ],
  "ingredientScience": [
   {
    "name": "Organic cotton top sheet",
    "text": "Soft layer that touches the skin. No study we found shows an organic cotton top sheet causes less irritation than a conventional one; fragrances are among the main vulvar allergens, so a fragrance-free pad avoids that known trigger (Vandeweege 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Non-woven felt core with polyethylene backsheet",
    "text": "Thin absorbent layer with a waterproof back for light flow and discharge. FDA regulates liners with pads and advises changing every few hours even with light flow; Cleveland Clinic says liners are best for very light days or spotting.",
    "citations": [
     {
      "url": "https://health.clevelandclinic.org/sanitary-pads",
      "label": "health.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-rael-organic-pad": {
  "ingredientScience": [
   {
    "name": "Organic cotton top sheet",
    "text": "Soft layer that touches the skin. No study we found shows an organic cotton top sheet causes less irritation than a conventional one; fragrances are among the main vulvar allergens, so a fragrance-free pad avoids that known trigger (Vandeweege 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Chlorine-free wood pulp core",
    "text": "Absorbs and holds flow. FDA says absorbent fibers bleached without elemental chlorine avoid dangerous dioxin levels (stated for tampons); FDA regulates pads and advises changing them every few hours, more often with heavy flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "Superabsorbent polymer (sodium polyacrylate)",
    "text": "Gel-forming core that locks fluid away to keep the surface dry. No product-specific study was found; FDA regulates pads as medical devices and advises changing every few hours and stopping use if itching, rash or swelling occurs.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-rael-overnight": {
  "ingredientScience": [
   {
    "name": "Organic cotton top sheet",
    "text": "Soft layer that touches the skin. No study we found shows an organic cotton top sheet causes less irritation than a conventional one; fragrances are among the main vulvar allergens, so a fragrance-free pad avoids that known trigger (Vandeweege 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Chlorine-free wood pulp core",
    "text": "Absorbs and holds flow. FDA says absorbent fibers bleached without elemental chlorine avoid dangerous dioxin levels (stated for tampons); FDA regulates pads and advises changing them every few hours, more often with heavy flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "Superabsorbent polymer (sodium polyacrylate)",
    "text": "Gel-forming core that locks fluid away to keep the surface dry. No product-specific study was found; FDA regulates pads as medical devices and advises changing every few hours and stopping use if itching, rash or swelling occurs.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-rif-care-20-count-organic-hemp-fiber-organic-cotton-thong-panty-line": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37743685/",
    "label": "Marroquin 2023, BJOG",
    "summary": "systematic review of 15 papers; pads, tampons and other menstrual products contained measurable phthalates, VOCs, parabens, phenols, fragrance chemicals and dioxin-like compounds. No pooled analysis or risk estimates, so health effects are unknown."
   }
  ],
  "ingredientScience": [
   {
    "name": "Organic hemp fiber and organic cotton",
    "text": "Plant-fiber absorbent layers in a plastic-free liner. No study of hemp or cotton liners was found; fragrance-free and dye-free products avoid fragrance, a leading vulvar allergen (Vandeweege 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-rif-care-organic-cotton-and-hemp-fiber-menstrual": {
  "whoItsFor": [
   "People with moderate flow who want a winged, plastic-free pad",
   "Anyone who prefers a hemp and organic cotton top sheet without SAP or added fragrance",
   "Not the pick if your flow is heavy or overnight: this listing is Regular absorbency for moderate days, and a reviewer found it too short for heavy days"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37743685/",
    "label": "Marroquin 2023, BJOG",
    "summary": "systematic review of 15 papers; pads, tampons and other menstrual products contained measurable phthalates, VOCs, parabens, phenols, fragrance chemicals and dioxin-like compounds. No pooled analysis or risk estimates, so health effects are unknown."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
    "label": "FDA: Menstrual pads and liners",
    "summary": "FDA regulates pads; change every few hours even with light flow, more often with heavy flow, and stop use and call a provider if you get itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/sanitary-pads",
    "label": "Cleveland Clinic: Sanitary pads",
    "summary": "Liners suit very light days and spotting, super or overnight pads suit heavy days; change at least every 4 to 6 hours, choose unscented to lower rash risk, and see a provider if you soak a regular pad in an hour or less."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829",
    "label": "Mayo Clinic: Heavy menstrual bleeding",
    "summary": "Soaking a pad or tampon every hour for several hours, needing two products at once, changing at night or bleeding over a week are signs of heavy bleeding to raise with a doctor."
   }
  ],
  "ingredientScience": [
   {
    "name": "50/50 hemp and organic cotton top sheet",
    "text": "Skin-contact layer. No study of hemp or organic cotton top sheets was found; avoiding fragrance removes a common vulvar allergen (Vandeweege 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Air-laid paper and pulp core (no SAP)",
    "text": "Absorbs flow without a superabsorbent gel. No product study found; without a gel core the pad may need changing more often, and FDA advises changing pads every few hours, more often with heavy flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-scarlet-by-reddrop-period-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
    "label": "van Eijk 2019, Lancet Public Health",
    "summary": "systematic review and meta-analysis of 43 studies (3,319 participants); cups leaked about the same as or less than pads or tampons in 4 direct comparisons (n=293), did not disturb vaginal flora, and 73% wanted to keep using them. Rare harms included 5 TSS reports; few high-quality studies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   }
  ],
  "ingredientScience": [
   {
    "name": "Soft silicone menstrual cup",
    "text": "Reusable cup that collects flow. A 43-study review found cups leak about as much as or less than pads or tampons, with rare harms including TSS; FDA advises emptying every 8 to 12 hours and boiling between cycles.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31324419/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Tampons",
    "text": "Internal absorbent for flow. FDA advises using the lowest absorbency needed and changing every 4 to 8 hours to lower the rare risk of toxic shock syndrome.",
    "citations": [
     {
      "url": "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "Pads in 4 sizes",
    "text": "External protection from light to heavy flow. Cleveland Clinic says pads suit heavier days and liners lighter ones, changed every 4 to 8 hours, and suggests keeping a ready kit for a first period.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/body/menarche",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-seventh-gen-pad": {
  "ingredientScience": [
   {
    "name": "Chlorine-free absorbent pulp",
    "text": "Absorbs flow. FDA says fibers bleached without elemental chlorine avoid dangerous dioxin levels (stated for tampons); FDA advises changing pads every few hours.",
    "citations": [
     {
      "url": "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "No fragrance, dyes or deodorants",
    "text": "Reduces exposure to common irritants. FDA notes some people react to scents or deodorants added to pads, and fragrances are a leading vulvar allergen.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-stayfree-ultra": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.19100/jdvi.v5i1.175",
    "label": "Gondokaryono 2020, J Gen-Proced Dermatol Venereol Indones",
    "summary": "single-blind randomized crossover trial, n=64 completers with mild-to-moderate genital irritant dermatitis; a pad with a 3D-pore top layer reduced irritation and wetness more than a comparator pad. Small, single-country, different pad."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   }
  ],
  "ingredientScience": [
   {
    "name": "Cellulose and sodium polyacrylate core",
    "text": "Absorbs and locks in flow. FDA regulates pads and advises changing every few hours, more often with heavy flow; Stayfree says the pad is for light to moderate flow.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "Tri-Block odor protection",
    "text": "Odor-neutralizing components. FDA notes some people react to scents, deodorants or other materials added to pads; stop use if itching, rash or swelling occurs.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-tampontribe-pads-bulk-buy": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
    "label": "FDA: Menstrual pads and liners",
    "summary": "FDA regulates pads; change every few hours even with light flow, more often with heavy flow, and stop use and call a provider if you get itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/sanitary-pads",
    "label": "Cleveland Clinic: Sanitary pads",
    "summary": "Liners suit very light days and spotting, super or overnight pads suit heavy days; change at least every 4 to 6 hours, choose unscented to lower rash risk, and see a provider if you soak a regular pad in an hour or less."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829",
    "label": "Mayo Clinic: Heavy menstrual bleeding",
    "summary": "Soaking a pad or tampon every hour for several hours, needing two products at once, changing at night or bleeding over a week are signs of heavy bleeding to raise with a doctor."
   }
  ]
 },
 "p-tampontribe-reusable-pads": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
    "label": "FDA: Menstrual pads and liners",
    "summary": "FDA regulates pads; change every few hours even with light flow, more often with heavy flow, and stop use and call a provider if you get itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/sanitary-pads",
    "label": "Cleveland Clinic: Sanitary pads",
    "summary": "Liners suit very light days and spotting, super or overnight pads suit heavy days; change at least every 4 to 6 hours, choose unscented to lower rash risk, and see a provider if you soak a regular pad in an hour or less."
   }
  ]
 },
 "p-tampontribe-teen-pads": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/body/menarche",
    "label": "Cleveland Clinic: Menarche (first period)",
    "summary": "Pads suit heavier days and liners lighter ones; change them every 4 to 8 hours, and keep a small kit with pads and spare underwear ready for a first period."
   },
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
    "label": "FDA: Menstrual pads and liners",
    "summary": "FDA regulates pads; change every few hours even with light flow, more often with heavy flow, and stop use and call a provider if you get itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/sanitary-pads",
    "label": "Cleveland Clinic: Sanitary pads",
    "summary": "Liners suit very light days and spotting, super or overnight pads suit heavy days; change at least every 4 to 6 hours, choose unscented to lower rash risk, and see a provider if you soak a regular pad in an hour or less."
   }
  ]
 },
 "p-the-honey-pot-organic-cotton-comfort-cover-regular-pads-cotton-comfo": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37743685/",
    "label": "Marroquin 2023, BJOG",
    "summary": "systematic review of 15 papers; pads, tampons and other menstrual products contained measurable phthalates, VOCs, parabens, phenols, fragrance chemicals and dioxin-like compounds. No pooled analysis or risk estimates, so health effects are unknown."
   }
  ],
  "ingredientScience": [
   {
    "name": "Organic cotton top sheet",
    "text": "Soft layer that touches the skin. No study we found shows an organic cotton top sheet causes less irritation than a conventional one; fragrances are among the main vulvar allergens, so a fragrance-free pad avoids that known trigger (Vandeweege 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Chlorine-free wood pulp with sodium polyacrylate",
    "text": "Absorbent core. FDA says fibers bleached without elemental chlorine avoid dangerous dioxin levels (stated for tampons) and advises changing pads every few hours.",
    "citations": [
     {
      "url": "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-the-honey-pot-organic-cotton-cover-cooling-herbal-infusion-regular-l": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23474446/",
    "label": "O'Gorman 2013, Dermatitis",
    "summary": "patch-test database review of 90 women with vulvar symptoms at 3 sites; 39% had a relevant allergy, with fragrance mixes and balsam of Peru among the most frequent. Referral-clinic sample; not specific to pads."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   }
  ],
  "ingredientScience": [
   {
    "name": "Menthol, menthyl lactate and corn mint oil",
    "text": "Cooling sensation on the skin. No study of menthol on vulvar skin was found; FDA notes some people react to scents or other materials added to pads.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "Lavender oil, linalool, limonene and other fragrance compounds",
    "text": "Herbal scent. Fragrance mixes were among the most frequent relevant allergens in women patch-tested for vulvar symptoms (O'Gorman 2013), and fragrances are key vulvar allergens in a systematic review.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23474446/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Organic cotton top sheet",
    "text": "Soft layer that touches the skin. No study we found shows an organic cotton top sheet causes less irritation than a conventional one; fragrances are among the main vulvar allergens, so a fragrance-free pad avoids that known trigger (Vandeweege 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-u-kotex-pad": {
  "ingredientScience": [
   {
    "name": "Absorbent core with soft cover",
    "text": "Absorbs flow; the brand now calls the core CushionCore. The brand lists no ingredients; FDA regulates pads and advises changing every few hours, more often with heavy flow, and stopping use for itching, rash or swelling.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-veeda-pad": {
  "ingredientScience": [
   {
    "name": "Natural cotton top sheet",
    "text": "Skin-contact layer. No study shows a cotton top sheet lowers irritation versus conventional pads; Veeda's pads are fragrance-free, which avoids a leading vulvar allergen (Vandeweege 2022).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Chlorine-free wood pulp core",
    "text": "Absorbs flow. FDA says fibers bleached without elemental chlorine avoid dangerous dioxin levels (stated for tampons) and advises changing pads every few hours.",
    "citations": [
     {
      "url": "https://www.fda.gov/consumers/consumer-updates/facts-tampons-and-how-use-them-safely",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-viv-for-your-v-bamboo-liners": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37743685/",
    "label": "Marroquin 2023, BJOG",
    "summary": "systematic review of 15 papers; pads, tampons and other menstrual products contained measurable phthalates, VOCs, parabens, phenols, fragrance chemicals and dioxin-like compounds. No pooled analysis or risk estimates, so health effects are unknown."
   }
  ],
  "ingredientScience": [
   {
    "name": "Bamboo and corn fiber with wood pulp",
    "text": "Plant-fiber absorbent layers. No study of bamboo or corn fiber pads was found; FDA regulates pads and advises changing every few hours and stopping use for itching, rash or swelling.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "Sumitomo SAP (superabsorbent polymer)",
    "text": "Locks fluid into a gel to keep the surface dry. No product-specific study was found; the brand says the SAP lets its pads absorb about 4 times more than traditional pads, which was not independently verified.",
    "citations": [
     {
      "url": "https://vivforyourv.com/products/viv-bamboo-pads-delivered-to-your-door?variant=45086501601509",
      "label": "vivforyourv.com"
     }
    ]
   },
   {
    "name": "PLA and PBAT (plant-based bioplastics)",
    "text": "Backsheet and wrapper. A systematic review found pads and other menstrual products can carry measurable chemicals such as phthalates and VOCs; Viv says its pads are BPA- and phthalate-free, which we could not independently verify.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37743685/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-viv-for-your-v-viv-bamboo-pads-liners": {
  "whoItsFor": [
   "People who want a plant-fiber disposable pad in a compostable wrapper",
   "Day pads for regular days, double-winged Night pads for heavy flow or overnight",
   "Not the pick if you need a strong hold: some reviewers found the adhesive weaker than usual pads and had side leaks"
  ],
  "warnings": [
   "The brand lists no warnings; throw used pads in the trash, not compost or recycling.",
   "FDA: change pads every few hours, more often with heavy flow, and stop use and call a provider if you get itching, rash, pain or swelling. https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
   "See a doctor if you soak a pad every hour for more than 2 hours (Mayo Clinic). https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36458568/",
    "label": "Vandeweege 2022, Contact Dermatitis",
    "summary": "systematic review of vulvar allergic and irritant contact dermatitis; fragrances, preservatives, metals, topical drugs and rubber components were key allergens, and little data exist on irritants. Not specific to pads."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37743685/",
    "label": "Marroquin 2023, BJOG",
    "summary": "systematic review of 15 papers; pads, tampons and other menstrual products contained measurable phthalates, VOCs, parabens, phenols, fragrance chemicals and dioxin-like compounds. No pooled analysis or risk estimates, so health effects are unknown."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
    "label": "FDA: Menstrual pads and liners",
    "summary": "FDA regulates pads; change every few hours even with light flow, more often with heavy flow, and stop use and call a provider if you get itching, rash, pain or swelling."
   },
   {
    "url": "https://health.clevelandclinic.org/sanitary-pads",
    "label": "Cleveland Clinic: Sanitary pads",
    "summary": "Liners suit very light days and spotting, super or overnight pads suit heavy days; change at least every 4 to 6 hours, choose unscented to lower rash risk, and see a provider if you soak a regular pad in an hour or less."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829",
    "label": "Mayo Clinic: Heavy menstrual bleeding",
    "summary": "Soaking a pad or tampon every hour for several hours, needing two products at once, changing at night or bleeding over a week are signs of heavy bleeding to raise with a doctor."
   }
  ],
  "ingredientScience": [
   {
    "name": "Bamboo and corn fiber with wood pulp",
    "text": "Plant-fiber absorbent layers. No study of bamboo or corn fiber pads was found; FDA regulates pads and advises changing every few hours and stopping use for itching, rash or swelling.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   },
   {
    "name": "Sumitomo SAP (superabsorbent polymer)",
    "text": "Locks fluid into a gel to keep the surface dry. No product-specific study was found; the brand says the SAP lets its pads absorb about 4 times more than traditional pads, which was not independently verified.",
    "citations": [
     {
      "url": "https://vivforyourv.com/products/viv-bamboo-pads-delivered-to-your-door?variant=45086501601509",
      "label": "vivforyourv.com"
     }
    ]
   },
   {
    "name": "PLA and PBAT (plant-based bioplastics)",
    "text": "Backsheet and wrapper. A systematic review found pads and other menstrual products can carry measurable chemicals such as phthalates and VOCs; Viv says its pads are BPA- and phthalate-free, which we could not independently verify.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37743685/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bala-bala-balance-blocks": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28076926/",
    "label": "Wieland 2017, Cochrane",
    "summary": "12 RCTs (1,080 adults with chronic low back pain); yoga gave small-to-moderate improvements in back function at 3 to 6 months (low to moderate certainty), pain changes fell short of a clinically important difference, and minor side effects were more common. About yoga practice, not props."
   }
  ],
  "ingredientScience": [
   {
    "name": "Yoga and stretching (supported by EVA foam blocks)",
    "text": "Props that make poses and stretches easier to reach and hold. NCCIH says yoga may modestly help low-back pain, stress, sleep and balance; benefits come from the practice, and no study tested these blocks.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bala-bala-bangles": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33433148/",
    "label": "Lopez 2021, Med Sci Sports Exerc",
    "summary": "systematic review and network meta-analysis of 28 studies (747 healthy adults); muscle growth was similar across light, moderate and heavy loads taken to failure, but strength gains were larger with moderate and heavy loads. Mixed men and women; not about any one tool."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32218059/",
    "label": "Roberts 2020, J Strength Cond Res",
    "summary": "systematic review and meta-analysis (10 to 23 studies per outcome); women gained muscle and lower-body strength similarly to men with resistance training and gained relatively more upper-body strength. Short studies, high heterogeneity for the upper-body result."
   }
  ],
  "ingredientScience": [
   {
    "name": "Light added load (1 to 3 lb wrist or ankle weights)",
    "text": "Adds resistance to walking, Pilates and everyday moves. CDC says muscle-strengthening work helps keep muscle and strength; a meta-analysis found heavier loads build more strength than very light ones, so 1 to 3 lb adds only modest challenge (Lopez 2021).",
    "citations": [
     {
      "url": "https://www.cdc.gov/physical-activity-basics/benefits/index.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-bala-the-capsule-sliders": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32218059/",
    "label": "Roberts 2020, J Strength Cond Res",
    "summary": "systematic review and meta-analysis (10 to 23 studies per outcome); women gained muscle and lower-body strength similarly to men with resistance training and gained relatively more upper-body strength. Short studies, high heterogeneity for the upper-body result."
   }
  ],
  "ingredientScience": [
   {
    "name": "Bodyweight resistance training (sliding lunges, core and push-up variations)",
    "text": "Makes bodyweight moves harder by reducing friction. NIH lists bodyweight moves like push-ups and lunges as resistance and balance training; no study tested these sliders.",
    "citations": [
     {
      "url": "https://www.niams.nih.gov/health-topics/exercise-your-bone-health",
      "label": "niams.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bala-the-power-ring": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33433148/",
    "label": "Lopez 2021, Med Sci Sports Exerc",
    "summary": "systematic review and network meta-analysis of 28 studies (747 healthy adults); muscle growth was similar across light, moderate and heavy loads taken to failure, but strength gains were larger with moderate and heavy loads. Mixed men and women; not about any one tool."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32218059/",
    "label": "Roberts 2020, J Strength Cond Res",
    "summary": "systematic review and meta-analysis (10 to 23 studies per outcome); women gained muscle and lower-body strength similarly to men with resistance training and gained relatively more upper-body strength. Short studies, high heterogeneity for the upper-body result."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28975661/",
    "label": "Watson 2018, J Bone Miner Res (LIFTMOR)",
    "summary": "RCT, n=101 postmenopausal women with low bone mass; 8 months of supervised high-intensity resistance and impact training raised lumbar spine bone density (+2.9% vs -1.2%) and improved function versus home low-intensity exercise. Heavy supervised lifting, not light home weights."
   }
  ],
  "ingredientScience": [
   {
    "name": "Free-weight resistance training (5 to 10 lb ring)",
    "text": "Load for presses, squats and swings. CDC says muscle-strengthening activities such as lifting weights help increase or maintain muscle mass and strength; a meta-analysis found heavier loads build more strength than very light ones (Lopez 2021).",
    "citations": [
     {
      "url": "https://www.cdc.gov/physical-activity-basics/benefits/index.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-compex-edge-3-0-muscle-stimulator-with-tens-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41790650/",
    "label": "Ahmed 2026, Medicine",
    "summary": "systematic review and meta-analysis of 13 RCTs (779 patients); TENS lowered period-pain scores (MD -1.97 on a 10-point scale), prolonged relief and cut ibuprofen use. No certainty grading in the abstract; not this device."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34106246/",
    "label": "Rahmati 2021, Phys Ther",
    "summary": "scoping review of 37 RCTs (919 healthy adults); NMES improved quadriceps strength in young adults but less than voluntary resistance training, and evidence in older adults was limited and inconclusive."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19821296/",
    "label": "Rutjes 2009, Cochrane",
    "summary": "18 small trials (813 people with knee osteoarthritis); transcutaneous electrostimulation did not clearly relieve pain versus sham or no treatment, with high heterogeneity and questionable quality."
   }
  ],
  "ingredientScience": [
   {
    "name": "TENS (pain program)",
    "text": "Mild electrical pulses through skin pads to dull pain signals. A 13-RCT meta-analysis found TENS lowered period pain and ibuprofen use, but a Cochrane review could not confirm pain relief for knee osteoarthritis; Cleveland Clinic says results vary and placebo sometimes works as well.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/treatments/15840-transcutaneous-electrical-nerve-stimulation-tens",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "NMES (strength and recovery programs)",
    "text": "Electrical pulses that make muscles contract. A review of 37 RCTs found NMES raised quadriceps strength in healthy young adults, though less than voluntary strength training.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34106246/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-concept2-concept2-rowerg-rowing-machine": {
  "howToUse": {
   "intro": "Concept2's technique guide breaks each stroke into four phases. Don't pull hard until the basics feel comfortable.",
   "steps": [
    "Catch: arms straight, shoulders relaxed, lean forward from the hips with shins vertical (never past).",
    "Drive: push with the legs first, then swing the back past vertical, then pull with the arms, keeping hands in a straight line.",
    "Finish: lean back slightly, legs straight, handle held lightly below the ribs with flat wrists.",
    "Recovery: straighten the arms, lean forward from the hips, then bend the knees and slide back to the catch."
   ],
   "sourceUrl": "https://www.concept2.com/training/rowing-technique",
   "sourceLabel": "concept2.com"
  },
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36833933/",
    "label": "Araujo 2023, IJERPH",
    "summary": "randomized controlled study, n=33 postmenopausal women (23 rowing, 10 control); 10 weeks of indoor rowing 3 times a week at 60-80% of peak heart rate improved aerobic capacity and heart-rate recovery. Small, unequal groups."
   }
  ],
  "ingredientScience": [
   {
    "name": "Indoor rowing (aerobic plus whole-body muscle work)",
    "text": "Low-impact cardio that uses legs, core and arms. In a small randomized study, 10 weeks of rowing improved aerobic fitness in postmenopausal women; CDC recommends 150 minutes of moderate aerobic activity a week.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36833933/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-firefly-firefly-portable-recovery-devices-firefly-t-2": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/24552796/",
    "label": "Malone 2014, J Strength Cond Res",
    "summary": "systematic review of 13 small studies in healthy people; NMES after exercise sometimes eased muscle soreness or lowered creatine kinase, was no better than active recovery for lactate clearance, and did not convincingly improve later performance."
   }
  ],
  "ingredientScience": [
   {
    "name": "Peroneal nerve NMES",
    "text": "Pulses below the knee make the calf muscles contract rhythmically. A review of 13 small studies found NMES after exercise sometimes eased soreness but was no better than active recovery and did not convincingly improve later performance.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/24552796/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-joylux-ilyeo-body": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/articles/22114-red-light-therapy",
    "label": "Cleveland Clinic: Red light therapy",
    "summary": "Red light is being studied for arthritis, knee osteoarthritis and tendon pain, but evidence is not strong enough for most uses; brief use as directed appears safe, and long-term safety of home devices is unknown."
   },
   {
    "url": "https://health.clevelandclinic.org/should-you-use-ice-or-heat-for-pain-infographic/",
    "label": "Cleveland Clinic: Ice or heat for pain",
    "summary": "Heat suits stiff joints, arthritis and tight muscles; keep heat sessions under 20 minutes and remove it if it gets uncomfortably warm."
   }
  ]
 },
 "p-manduka-manduka-pro-yoga-mat-6mm": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28076926/",
    "label": "Wieland 2017, Cochrane",
    "summary": "12 RCTs (1,080 adults with chronic low back pain); yoga gave small-to-moderate improvements in back function at 3 to 6 months (low to moderate certainty), pain changes fell short of a clinically important difference, and minor side effects were more common. About yoga practice, not props."
   }
  ],
  "ingredientScience": [
   {
    "name": "Yoga and floor exercise practice (6 mm PVC mat)",
    "text": "Cushioned, non-slip surface for yoga, Pilates and floor work. NCCIH says yoga may modestly help low-back pain, stress, sleep and balance; the benefit comes from the practice, and no study tested this mat.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-omron-pocket-pain-pro-tens-unit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19821296/",
    "label": "Rutjes 2009, Cochrane",
    "summary": "18 small trials (813 people with knee osteoarthritis); transcutaneous electrostimulation did not clearly relieve pain versus sham or no treatment, with high heterogeneity and questionable quality."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41790650/",
    "label": "Ahmed 2026, Medicine",
    "summary": "systematic review and meta-analysis of 13 RCTs (779 patients); TENS lowered period-pain scores (MD -1.97 on a 10-point scale), prolonged relief and cut ibuprofen use. No certainty grading in the abstract; not this device."
   }
  ],
  "ingredientScience": [
   {
    "name": "TENS (transcutaneous electrical nerve stimulation)",
    "text": "Mild electrical pulses through skin pads to dull pain signals. Cleveland Clinic says some studies show TENS relieves pain while others find placebo works about as well; a Cochrane review could not confirm relief for knee osteoarthritis.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/treatments/15840-transcutaneous-electrical-nerve-stimulation-tens",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-p-volve-signature-bundle": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32218059/",
    "label": "Roberts 2020, J Strength Cond Res",
    "summary": "systematic review and meta-analysis (10 to 23 studies per outcome); women gained muscle and lower-body strength similarly to men with resistance training and gained relatively more upper-body strength. Short studies, high heterogeneity for the upper-body result."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33433148/",
    "label": "Lopez 2021, Med Sci Sports Exerc",
    "summary": "systematic review and network meta-analysis of 28 studies (747 healthy adults); muscle growth was similar across light, moderate and heavy loads taken to failure, but strength gains were larger with moderate and heavy loads. Mixed men and women; not about any one tool."
   }
  ],
  "ingredientScience": [
   {
    "name": "Resistance band and bodyweight training",
    "text": "Bands, ankle band, ball and gliders add resistance to strength and mobility moves. NIH lists resistance bands and bodyweight moves as resistance training that strengthens muscles; resistance training builds strength in women as well as men (Roberts 2020).",
    "citations": [
     {
      "url": "https://www.niams.nih.gov/health-topics/exercise-your-bone-health",
      "label": "niams.nih.gov"
     }
    ]
   }
  ]
 },
 "p-renpho-eyeris-1-eye-massager": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
    "label": "Fang 2021, J Adv Nurs",
    "summary": "systematic review and meta-analysis of 13 RCTs (797 adult ICU patients); eye masks alone improved self-rated sleep quality (SMD 1.56). Hospital ICU setting, no certainty rating, and no heat or vibration masks tested."
   }
  ],
  "ingredientScience": [
   {
    "name": "Light-blocking eye cover",
    "text": "Keeps light out while resting or sleeping. A meta-analysis of 13 RCTs in ICU patients found eye masks improved self-rated sleep quality; Mayo suggests a darkened room for migraine.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Gentle heat",
    "text": "Warmth around the eyes and temples for relaxation. Cleveland Clinic says heat can ease tension headaches by relaxing tight muscles and suggests sessions under 20 minutes; no study tested this device.",
    "citations": [
     {
      "url": "https://health.clevelandclinic.org/should-you-use-ice-or-heat-for-pain-infographic/",
      "label": "health.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-roll-recovery-r8-plustm-deep-tissue-massage-tool": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31024339/",
    "label": "Wiewelhove 2019, Front Physiol",
    "summary": "meta-analysis of 21 studies; rolling before exercise slightly improved sprint and flexibility (+4%), and rolling after exercise modestly reduced muscle pain (+6%, g=0.47) with small strength recovery gains. Effects were mostly small; foam rollers trended better than handheld massagers."
   }
  ],
  "ingredientScience": [
   {
    "name": "Spring-loaded roller massage",
    "text": "Rolls pressure along leg and arm muscles before or after activity. A meta-analysis found rolling after exercise modestly reduced muscle soreness, with small effects overall and handheld massagers trending weaker than foam rollers.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31024339/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-saje-natural-wellness-peppermint-halo-cooling-head-roll-on": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/20456191/",
    "label": "Borhani-Haghighi 2010, Int J Clin Pract",
    "summary": "randomized, triple-blind, placebo-controlled crossover trial, n=35 (118 migraine attacks, about 80% women); 10% menthol solution on the forehead and temples gave more 2-hour pain freedom and relief than placebo with similar side effects. Small, single-center; menthol alone, not this blend."
   }
  ]
 },
 "p-stakt-the-stakt-mat": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28076926/",
    "label": "Wieland 2017, Cochrane",
    "summary": "12 RCTs (1,080 adults with chronic low back pain); yoga gave small-to-moderate improvements in back function at 3 to 6 months (low to moderate certainty), pain changes fell short of a clinically important difference, and minor side effects were more common. About yoga practice, not props."
   }
  ],
  "ingredientScience": [
   {
    "name": "Yoga and floor exercise practice (12 mm EVA foam mat)",
    "text": "Cushioned, non-slip surface for yoga, Pilates and floor work. NCCIH says yoga may modestly help low-back pain, stress, sleep and balance; the benefit comes from the practice, and no study tested this mat.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-therabody-smartgoggles-2nd-gen": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
    "label": "Fang 2021, J Adv Nurs",
    "summary": "systematic review and meta-analysis of 13 RCTs (797 adult ICU patients); eye masks alone improved self-rated sleep quality (SMD 1.56). Hospital ICU setting, no certainty rating, and no heat or vibration masks tested."
   }
  ],
  "ingredientScience": [
   {
    "name": "Light-blocking eye cover",
    "text": "Keeps light out while resting or sleeping. A meta-analysis of 13 RCTs in ICU patients found eye masks improved self-rated sleep quality; Mayo suggests a darkened room for migraine.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Gentle heat",
    "text": "Warmth around the eyes and temples for relaxation. Cleveland Clinic says heat can ease tension headaches by relaxing tight muscles and suggests sessions under 20 minutes; no study tested this device.",
    "citations": [
     {
      "url": "https://health.clevelandclinic.org/should-you-use-ice-or-heat-for-pain-infographic/",
      "label": "health.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-theraice-headache-hat": {
  "ingredientScience": [
   {
    "name": "Freezable gel insert (cold therapy)",
    "text": "Cools the forehead, eyes and head. Mayo Clinic lists a cool cloth or wrapped ice pack on the forehead as migraine self-care, and Cleveland Clinic says ice is usually better for headaches and migraines, for 10 to 20 minutes at a time.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/migraine-headache/diagnosis-treatment/drc-20360207",
      "label": "mayoclinic.org"
     }
    ]
   },
   {
    "name": "Dark light-blocking fabric",
    "text": "Blocks light while you rest. Mayo Clinic advises resting in a quiet, darkened room when a migraine starts.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/migraine-headache/diagnosis-treatment/drc-20360207",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-theraspec-theraspecs-fl-pro-fl-41-tinted-migraine-glasses": {
  "ingredientScience": [
   {
    "name": "FL-41 rose tint (filters 480-520 nm light)",
    "text": "Cuts the blue-green light from screens and indoor lighting that bothers light-sensitive people. A 2025 review says tinted lenses are used for light sensitivity in migraine but study results conflict; the brand says the glasses are not evaluated by FDA or meant to treat migraine.",
    "citations": [
     {
      "url": "https://doi.org/10.3341/kjo.2025.0077",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-triggerpoint-triggerpoint-grid-1-0-foam-roller": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31024339/",
    "label": "Wiewelhove 2019, Front Physiol",
    "summary": "meta-analysis of 21 studies; rolling before exercise slightly improved sprint and flexibility (+4%), and rolling after exercise modestly reduced muscle pain (+6%, g=0.47) with small strength recovery gains. Effects were mostly small; foam rollers trended better than handheld massagers."
   }
  ],
  "ingredientScience": [
   {
    "name": "Foam rolling (EVA foam over hollow core)",
    "text": "Self-massage to ease muscle tightness before or after exercise. A meta-analysis found rolling before exercise slightly improved flexibility and rolling after modestly reduced soreness; effects were small.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31024339/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-trx-home2-system": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29684926/",
    "label": "Campa 2018, Int J Sports Med",
    "summary": "randomized trial of 30 older women; 12 weeks of suspension training raised handgrip strength and phase angle versus controls; very small, short study, not this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30605922/",
    "label": "Jimenez-Garcia 2019, Int J Sports Med",
    "summary": "randomized trial of 82 older adults; 12 weeks of high-intensity suspension training improved gait speed and several quality-of-life domains, with handgrip gains less clearly different from control; older adults only."
   }
  ],
  "ingredientScience": [
   {
    "name": "Suspension (bodyweight) resistance training",
    "text": "Uses your body weight against straps; changing body angle changes difficulty. Small randomized trials in older adults found 12 weeks of suspension training improved handgrip strength and gait speed versus no training; no study tested this specific kit.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29684926/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "d-connect-pelvic-floor-fitness": {
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor training (at least 8 squeezes 3 times a day for 3 months) is first-line; cones and electrical stimulation may help some women; NHS says there is not much good evidence that biofeedback adds benefit beyond motivation."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment",
    "label": "NIDDK (NIH): Treatment for bladder control problems",
    "summary": "Kegels strengthen the muscles that hold in urine; biofeedback checks you are doing them right; vaginal inserts support the urethra in stress incontinence; washable absorbent underwear helps manage leaks that remain."
   },
   {
    "url": "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
    "label": "CDC: Physical activity guidelines for adults",
    "summary": "Adults need 150 minutes of moderate activity a week plus muscle-strengthening activity on 2 or more days that works all major muscle groups."
   }
  ]
 },
 "p-elvie-trainer": {
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor training (at least 8 squeezes 3 times a day for 3 months) is first-line; cones and electrical stimulation may help some women; NHS says there is not much good evidence that biofeedback adds benefit beyond motivation."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment",
    "label": "NIDDK (NIH): Treatment for bladder control problems",
    "summary": "Kegels strengthen the muscles that hold in urine; biofeedback checks you are doing them right; vaginal inserts support the urethra in stress incontinence; washable absorbent underwear helps manage leaks that remain."
   },
   {
    "url": "https://medlineplus.gov/ency/patientinstructions/000141.htm",
    "label": "MedlinePlus (NIH): Kegel exercises",
    "summary": "Squeeze 3-5 seconds, relax 3-5 seconds, 10 times, 3 times a day; expect change in 4-6 weeks; doing them too hard can cause pain with sex, so see a pelvic floor PT if unsure."
   }
  ],
  "ingredientScience": [
   {
    "name": "Pelvic floor muscle training with app biofeedback",
    "text": "Insertable sensor shows each squeeze on your phone so you can check you are using the right muscles. Pelvic floor training is first-line for stress incontinence; adding biofeedback made women less likely to report no improvement in a Cochrane review, but the extra benefit is uncertain and NHS says evidence for biofeedback is weak.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/21735442/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Medical-grade silicone casing",
    "text": "Body-safe covering with no exposed parts, per Elvie. Elvie says the trainer is fully covered in medical-grade silicone and is safe to use with an IUD or coil.",
    "citations": [
     {
      "url": "https://www.elvie.com/en-us/shop/elvie-trainer",
      "label": "elvie.com"
     }
    ]
   }
  ]
 },
 "p-intimate-rose": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/treatments/24971-vaginal-dilators",
    "label": "Cleveland Clinic: Vaginal dilators",
    "summary": "Used for vaginismus, painful sex, menopause changes, pelvic floor dysfunction and after radiation or surgery; use water-based lube, start small, 10-15 minute sessions; light spotting is common, stop if it hurts and call for heavy bleeding."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15723-vaginismus",
    "label": "Cleveland Clinic: Vaginismus",
    "summary": "Treated with pelvic floor physical therapy, talk or sex therapy and graduated dilators at home; many causes of painful sex exist, so get a diagnosis first."
   }
  ],
  "ingredientScience": [
   {
    "name": "Graduated vaginal dilators (8 sizes, medical-grade silicone)",
    "text": "Gradually stretch and relax pelvic floor muscles and get the body used to penetration. Cleveland Clinic lists dilators as a standard home treatment for vaginismus and painful sex, but reviews find no proven standard protocol and few controlled trials.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/32014450/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-intimate-rose-pelvic-wand-with-vibration": {
  "ingredientScience": [
   {
    "name": "Internal pelvic floor trigger point massage",
    "text": "Curved wand lets you press on tight pelvic floor muscles yourself, with optional vibration. An open-label pilot of a different internal wand found pelvic muscle tenderness fell from 7.5 to 4 out of 10 over 6 months, with no control group.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/21613956/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-intimina-kegelsmart-2": {
  "ingredientScience": [
   {
    "name": "Guided pelvic floor muscle training (vibration cues)",
    "text": "Vibrates to tell you when to squeeze and rest, and steps up through 5 levels. Pelvic floor training beats no treatment for stress incontinence with moderate-to-high certainty in Cochrane reviews; no trial tested this device.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Strength-sensing touch sensors",
    "text": "Measure your squeeze to set the routine level. Feedback added to training made women less likely to report no improvement, but the extra benefit is uncertain.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/21735442/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-kgoal-boost-sit-on-top-kegel-trainer-for-women": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21735442/",
    "label": "Herderschee 2011, Cochrane Database Syst Rev",
    "summary": "systematic review of 24 trials (1,583 women); adding feedback or biofeedback to pelvic floor muscle training made women less likely to report no improvement (RR 0.75), but cure rates did not differ, many trials had moderate-to-high risk of bias, and the benefit may come from extra clinician contact rather than the device."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
    "label": "Todhunter-Brown 2022, Cochrane overview",
    "summary": "29 reviews (about 112 trials, 8,975 women); for stress incontinence, pelvic floor muscle training (including with biofeedback or cones) beat control with moderate-to-high certainty for several outcomes; evidence for urge and mixed incontinence was less consistent and often low certainty."
   }
  ],
  "ingredientScience": [
   {
    "name": "External (sit-on) pressure biofeedback",
    "text": "Air-pillow sensors detect pelvic floor squeezes through clothing and show them in the app. Biofeedback added to pelvic floor training made women less likely to report no improvement, but NHS says there is not much good evidence it adds benefit beyond motivation.",
    "citations": [
     {
      "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-lim-method-bundle": {
  "whoItsFor": [
   "Women who want guided, insert-free pelvic floor and lower-body movement at home",
   "People before or after pregnancy who like short (about 10 minute) equipment-based sessions",
   "Not the pick if you are pregnant or recently gave birth without your clinician's OK, or have pelvic pain from tight muscles; the brand lists no contraindications"
  ],
  "howToUse": {
   "intro": "The kit comes with a 7-day video series of about 10-minute Movement Sessions.",
   "steps": [
    "Day 1: getting connected with kneeling and standing basics",
    "Day 2: lunges and squats",
    "Day 3: kneeling work",
    "Day 4: gliding on the board with the shoe covers on",
    "Day 5: posterior pelvic floor and glutes",
    "Day 6: full-body flow including upper body",
    "Day 7: combined training",
    "Use the blocks to limit range of motion and the mat to anchor kneeling and standing moves"
   ],
   "sourceUrl": "https://www.limmethod.com/products/the-lim-bundle-2",
   "sourceLabel": "limmethod.com"
  },
  "warnings": [
   "The brand page lists no safety warnings or contraindications; its session disclaimer says to move at your own pace and see a physician before any new exercise program.",
   "If you are pregnant, avoid lying flat on your back for long in later pregnancy and stop if you feel unwell (NHS).",
   "Pelvic floor work done too hard can cause pain with sex; ask a pelvic floor PT if unsure (MedlinePlus)."
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
    "label": "Todhunter-Brown 2022, Cochrane overview",
    "summary": "29 reviews (about 112 trials, 8,975 women); for stress incontinence, pelvic floor muscle training (including with biofeedback or cones) beat control with moderate-to-high certainty for several outcomes; evidence for urge and mixed incontinence was less consistent and often low certainty."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32378735/",
    "label": "Woodley 2020, Cochrane Database Syst Rev",
    "summary": "pelvic floor muscle training in pregnancy probably cuts late-pregnancy urinary incontinence (RR 0.38, moderate certainty) and slightly reduces it 3 to 6 months after birth (RR 0.71, high certainty); evidence beyond 6 months is weak."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor training (at least 8 squeezes 3 times a day for 3 months) is first-line; cones and electrical stimulation may help some women; NHS says there is not much good evidence that biofeedback adds benefit beyond motivation."
   },
   {
    "url": "https://www.nhs.uk/pregnancy/keeping-well/exercise/",
    "label": "NHS: Exercise in pregnancy",
    "summary": "Aim for 150 minutes of moderate activity and two strength sessions a week; avoid lying flat on your back for long in later pregnancy and sports with fall risk; stop if you feel unwell, and ask your midwife if you have a health condition."
   },
   {
    "url": "https://medlineplus.gov/ency/patientinstructions/000141.htm",
    "label": "MedlinePlus (NIH): Kegel exercises",
    "summary": "Squeeze 3-5 seconds, relax 3-5 seconds, 10 times, 3 times a day; expect change in 4-6 weeks; doing them too hard can cause pain with sex, so see a pelvic floor PT if unsure."
   }
  ]
 },
 "p-lim-method-kneeling-pad": {
  "howToUse": {
   "intro": "The kneeling pad is an accessory for LiM Method Movement Sessions.",
   "steps": [
    "Place the 1-inch pad under your knees for low-to-the-ground positions during LiM Movement Sessions"
   ],
   "sourceUrl": "https://www.limmethod.com/products/kneeling-pad",
   "sourceLabel": "limmethod.com"
  },
  "warnings": [
   "The brand's session disclaimer says to listen to your body, move at your own pace and see a physician before starting a new exercise program.",
   "For leaks, NHS advises supervised pelvic floor training for at least 3 months; an accessory alone does not treat incontinence."
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
    "label": "Todhunter-Brown 2022, Cochrane overview",
    "summary": "29 reviews (about 112 trials, 8,975 women); for stress incontinence, pelvic floor muscle training (including with biofeedback or cones) beat control with moderate-to-high certainty for several outcomes; evidence for urge and mixed incontinence was less consistent and often low certainty."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor training (at least 8 squeezes 3 times a day for 3 months) is first-line; cones and electrical stimulation may help some women; NHS says there is not much good evidence that biofeedback adds benefit beyond motivation."
   },
   {
    "url": "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
    "label": "CDC: Physical activity guidelines for adults",
    "summary": "Adults need 150 minutes of moderate activity a week plus muscle-strengthening activity on 2 or more days that works all major muscle groups."
   }
  ]
 },
 "p-lim-method-shoe-covers": {
  "howToUse": {
   "intro": "The shoe covers is an accessory for LiM Method Movement Sessions.",
   "steps": [
    "Stretch the elastic band around each shoe",
    "Use them on the LiM sliding board so your feet can glide during Movement Sessions"
   ],
   "sourceUrl": "https://www.limmethod.com/products/shoe-covers",
   "sourceLabel": "limmethod.com"
  },
  "warnings": [
   "The brand's session disclaimer says to listen to your body, move at your own pace and see a physician before starting a new exercise program.",
   "For leaks, NHS advises supervised pelvic floor training for at least 3 months; an accessory alone does not treat incontinence."
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
    "label": "Todhunter-Brown 2022, Cochrane overview",
    "summary": "29 reviews (about 112 trials, 8,975 women); for stress incontinence, pelvic floor muscle training (including with biofeedback or cones) beat control with moderate-to-high certainty for several outcomes; evidence for urge and mixed incontinence was less consistent and often low certainty."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor training (at least 8 squeezes 3 times a day for 3 months) is first-line; cones and electrical stimulation may help some women; NHS says there is not much good evidence that biofeedback adds benefit beyond motivation."
   },
   {
    "url": "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
    "label": "CDC: Physical activity guidelines for adults",
    "summary": "Adults need 150 minutes of moderate activity a week plus muscle-strengthening activity on 2 or more days that works all major muscle groups."
   }
  ]
 },
 "p-mypelvicbra-classic": {
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/pelvic-organ-prolapse/",
    "label": "NHS: Pelvic organ prolapse",
    "summary": "Heaviness, pressure or a bulge in the vagina, leaks or needing to pee more are common symptoms; regular pelvic floor exercises, healthy weight and avoiding constipation help; see a GP for a lump or other prolapse symptoms."
   },
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor training (at least 8 squeezes 3 times a day for 3 months) is first-line; cones and electrical stimulation may help some women; NHS says there is not much good evidence that biofeedback adds benefit beyond motivation."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment",
    "label": "NIDDK (NIH): Treatment for bladder control problems",
    "summary": "Kegels strengthen the muscles that hold in urine; biofeedback checks you are doing them right; vaginal inserts support the urethra in stress incontinence; washable absorbent underwear helps manage leaks that remain."
   }
  ]
 },
 "p-mypelvicbra-classic-plus": {
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/pelvic-organ-prolapse/",
    "label": "NHS: Pelvic organ prolapse",
    "summary": "Heaviness, pressure or a bulge in the vagina, leaks or needing to pee more are common symptoms; regular pelvic floor exercises, healthy weight and avoiding constipation help; see a GP for a lump or other prolapse symptoms."
   },
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor training (at least 8 squeezes 3 times a day for 3 months) is first-line; cones and electrical stimulation may help some women; NHS says there is not much good evidence that biofeedback adds benefit beyond motivation."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment",
    "label": "NIDDK (NIH): Treatment for bladder control problems",
    "summary": "Kegels strengthen the muscles that hold in urine; biofeedback checks you are doing them right; vaginal inserts support the urethra in stress incontinence; washable absorbent underwear helps manage leaks that remain."
   }
  ]
 },
 "p-mypelvicbra-sports": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41586016/",
    "label": "Donnelly 2026, Front Sports Act Living",
    "summary": "randomized crossover of 13 postpartum runners with pelvic floor symptoms; a pelvic compression garment raised perceived pelvic support and lowered fear of symptoms, but symptoms themselves did not change; small exploratory study of a different garment."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25533442/",
    "label": "Wiegersma 2014, BMJ",
    "summary": "RCT of 287 women aged 55+ with mild prolapse; pelvic floor muscle training improved symptom scores 9.1 points more than watchful waiting at 3 months, below the 15-point change thought clinically meaningful."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/pelvic-organ-prolapse/",
    "label": "NHS: Pelvic organ prolapse",
    "summary": "Heaviness, pressure or a bulge in the vagina, leaks or needing to pee more are common symptoms; regular pelvic floor exercises, healthy weight and avoiding constipation help; see a GP for a lump or other prolapse symptoms."
   },
   {
    "url": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/",
    "label": "NHS: Urinary incontinence treatment",
    "summary": "Supervised pelvic floor training (at least 8 squeezes 3 times a day for 3 months) is first-line; cones and electrical stimulation may help some women; NHS says there is not much good evidence that biofeedback adds benefit beyond motivation."
   },
   {
    "url": "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
    "label": "CDC: Physical activity guidelines for adults",
    "summary": "Adults need 150 minutes of moderate activity a week plus muscle-strengthening activity on 2 or more days that works all major muscle groups."
   }
  ]
 },
 "p-mypelvicbra-waistband-extenders": {
  "howToUse": {
   "intro": "Removable hook-on extenders that add waistband length to a Pelvic Bra.",
   "steps": [
    "Pick the series that matches your style: S-series for the Classic (2-inch waistband), L-series for the Classic Plus (3-inch waistband); they are not interchangeable",
    "Choose 2-inch extenders (up to 4 inches more) or 4-inch extenders (up to 8 inches more)",
    "Hook them onto the waistband and remove them when not needed"
   ],
   "sourceUrl": "https://www.mypelvicbra.shop/products/waistband-extenders",
   "sourceLabel": "mypelvicbra.shop"
  },
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41586016/",
    "label": "Donnelly 2026, Front Sports Act Living",
    "summary": "randomized crossover of 13 postpartum runners with pelvic floor symptoms; a pelvic compression garment raised perceived pelvic support and lowered fear of symptoms, but symptoms themselves did not change; small exploratory study of a different garment."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/pelvic-organ-prolapse/",
    "label": "NHS: Pelvic organ prolapse",
    "summary": "Heaviness, pressure or a bulge in the vagina, leaks or needing to pee more are common symptoms; regular pelvic floor exercises, healthy weight and avoiding constipation help; see a GP for a lump or other prolapse symptoms."
   }
  ]
 },
 "p-pelvic-wand": {
  "clinicalSources": [
   {
    "url": "https://my.clevelandclinic.org/health/diseases/22870-hypertonic-pelvic-floor",
    "label": "Cleveland Clinic: Hypertonic pelvic floor",
    "summary": "Tight pelvic floor muscles can cause pelvic pain, painful sex and urinary or bowel symptoms; pelvic floor physical therapy with relaxation, massage and stretching is the main treatment."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15723-vaginismus",
    "label": "Cleveland Clinic: Vaginismus",
    "summary": "Treated with pelvic floor physical therapy, talk or sex therapy and graduated dilators at home; many causes of painful sex exist, so get a diagnosis first."
   }
  ],
  "ingredientScience": [
   {
    "name": "Internal pelvic floor trigger point massage (medical-grade silicone wand)",
    "text": "Lets you press on tight pelvic floor muscles to reduce tension. An open-label pilot of a different internal wand found pelvic muscle tenderness fell from 7.5 to 4 out of 10 over 6 months, with no control group; Cleveland Clinic names pelvic floor PT with massage and stretching as the main treatment for tight pelvic floor muscles.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/21613956/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-perifit-care-smart-kegel-exerciser": {
  "ingredientScience": [
   {
    "name": "Pelvic floor muscle training with game-based biofeedback",
    "text": "Superficial and deep sensors turn squeezes into app games so you can see you are using the right muscles. Biofeedback added to training made women less likely to report no improvement in a Cochrane review; a real-world Perifit analysis of about 6,060 users reported rising symptom improvement but had no control group.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/38516650/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Medical-grade silicone body",
    "text": "Body-safe insertable casing, BPA- and phthalate-free per brand. Perifit Care+ is 510(k) cleared as a perineometer (K231780, December 2023).",
    "citations": [
     {
      "url": "https://api.fda.gov/device/510k.json?search=k_number:K231780",
      "label": "api.fda.gov"
     }
    ]
   }
  ]
 },
 "p-uresta-bladder-support-starter-kit": {
  "ingredientScience": [
   {
    "name": "Self-fitted vaginal bladder support (pessary)",
    "text": "Sits under the urethra as a support shelf so coughing, laughing or exercise does not push urine out. Reviews find pessaries an effective nonsurgical option for stress incontinence with mostly minor side effects; Uresta is 510(k) cleared (K233548, 2024).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29713205/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Medical-grade thermoplastic elastomer",
    "text": "Non-absorbent, latex-free material, per brand. The brand says the material does not soak up bacteria; this is a maker claim, not a cited finding.",
    "citations": [
     {
      "url": "https://uresta.com/products/the-uresta-starter-kit",
      "label": "uresta.com"
     }
    ]
   }
  ]
 },
 "p-yarlap-kegel-exercise-kit-and-system": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29271482/",
    "label": "Stewart 2017, Cochrane Database Syst Rev",
    "summary": "56 trials (3,781 women); electrical stimulation with non-implanted devices was probably better than no active treatment for stress incontinence (moderate certainty) but not clearly better than pelvic floor training or cones; most evidence low to very low certainty, some trials industry funded."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
    "label": "Todhunter-Brown 2022, Cochrane overview",
    "summary": "29 reviews (about 112 trials, 8,975 women); for stress incontinence, pelvic floor muscle training (including with biofeedback or cones) beat control with moderate-to-high certainty for several outcomes; evidence for urge and mixed incontinence was less consistent and often low certainty."
   }
  ],
  "ingredientScience": [
   {
    "name": "Vaginal neuromuscular electrical stimulation (NMES)",
    "text": "Mild electric pulses make the pelvic floor contract for you in about 20-minute sessions. A Cochrane review found non-implanted electrical stimulation probably beats no treatment for stress incontinence but is not clearly better than pelvic floor training; evidence mostly low certainty.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29271482/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-intimina-kegel": {
  "warnings": [
   "If you are pregnant or gave birth in the last 12 months, check with your clinician before using (Intimina manual).",
   "Ask your doctor first if you have an implanted device or have had intimate surgery.",
   "Remove right away and stop if it causes pain or discomfort; see a clinician if it continues.",
   "Do not share exercisers, to avoid spreading infection; use only water-based lubricant; do not use if damaged.",
   "Daily use should not exceed 60 minutes (manual).",
   "Some women find vaginal cones uncomfortable (NHS), and overdoing pelvic floor squeezes can cause pain with sex (MedlinePlus)."
  ],
  "ingredientScience": [
   {
    "name": "Weighted vaginal exercisers (28 g, 38 g, 48 g)",
    "text": "You squeeze to hold and lift the weight, building pelvic floor strength progressively. A Cochrane review found weighted cones beat no treatment for stress incontinence, with little or no difference from pelvic floor training; trials were small.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23836411/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Medical-grade silicone coating",
    "text": "Smooth, body-safe outer layer, per brand. Intimina says the exercisers are coated in 100% medical-grade silicone with a sealed weight inside.",
    "citations": [
     {
      "url": "https://www.intimina.com/laselle",
      "label": "intimina.com"
     }
    ]
   }
  ]
 },
 "p-always-zzz-disposable-overnight-period-underwear-for-women-s-m-l-xl": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   }
  ],
  "ingredientScience": [
   {
    "name": "Disposable absorbent core ('soft and breathable material' per brand)",
    "text": "Absorbs overnight flow front, back and sides. FDA regulates menstrual pads, says to change them every few hours and to stop use if itching, rash or pain occurs; full materials are only on P&G's SmartLabel.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-dear-kate-underwear": {
  "ingredientScience": [
   {
    "name": "Micro-polyester absorbent lining (no plastic or PUL film)",
    "text": "Wicks and absorbs light flow and dries quickly. Dear Kate says fully lined pairs hold up to 3 teaspoons and are not designed for heavy flow; in a lab test period underwear held far less blood than pads or tampons.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Silver salt antimicrobial finish",
    "text": "Fabric odor control, per brand. Dear Kate says its fibers are infused with a silver salt compound that acts on the fabric only; no study on this product was found.",
    "citations": [
     {
      "url": "https://www.dearkate.com/pages/technology",
      "label": "dearkate.com"
     }
    ]
   }
  ]
 },
 "p-hanes-period": {
  "ingredientScience": [
   {
    "name": "Absorbent center panel (58% cotton, 37% polyester, 5% spandex garment)",
    "text": "Moderate pairs hold about 3 regular tampons' worth, per listing. Hanes says it does not intentionally add PFAS; lab testing shows period underwear holds much less blood than pads or tampons, so heavy days may need backup.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-knix-underwear": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Absorbent middle layer (Knix levels Light to Ultra)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Knix says Ultra holds about 7-11 super tampons.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Leak-resistant barrier layer",
    "text": "Keeps absorbed fluid from reaching clothes. Knix describes a wicking top layer, absorbent middle layer and leakproof bottom layer with sealed edges; Knix says it does not intentionally use PFAS and that its August 2026 tests found none at its limits.",
    "citations": [
     {
      "url": "https://knix.com/pages/shop-leakproof-underwear",
      "label": "knix.com"
     }
    ]
   }
  ]
 },
 "p-modibodi": {
  "ingredientScience": [
   {
    "name": "Patented 3 mm absorbent lining (microfibre middle, waterproof base)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Merino wool top layer",
    "text": "Wicks moisture from skin and helps with odor, per Modibodi. This is the brand's own claim; no study on this product was found.",
    "citations": [
     {
      "url": "https://us.modibodi.com/products/classic-bikini-multi-absorbency-5-pack",
      "label": "us.modibodi.com"
     }
    ]
   }
  ]
 },
 "p-modibodi-period-basic-boyshort-super-black": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Patented absorbent lining (polyester/polyamide microfibre middle, polyester waterproof base)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Modibodi rates Super at 50 mL.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-modibodi-period-classic-bikini-super-single-multi-absorbency-5-pack": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Patented absorbent lining (polyester/polyamide microfibre middle, polyester waterproof base)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Modibodi rates Super at 50 mL.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Merino wool top layer",
    "text": "Wicks moisture from skin and helps with odor, per Modibodi. This is the brand's own claim; no study on this product was found.",
    "citations": [
     {
      "url": "https://us.modibodi.com/products/classic-bikini-multi-absorbency-5-pack",
      "label": "us.modibodi.com"
     }
    ]
   }
  ]
 },
 "p-modibodi-period-classic-boyshort-moderate-super-multi-absorbency-5-p": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Patented absorbent lining (polyester/polyamide microfibre middle, polyester waterproof base)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Modibodi rates Super at 50 mL.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Merino wool top layer",
    "text": "Wicks moisture from skin and helps with odor, per Modibodi. This is the brand's own claim; no study on this product was found.",
    "citations": [
     {
      "url": "https://us.modibodi.com/products/classic-bikini-multi-absorbency-5-pack",
      "label": "us.modibodi.com"
     }
    ]
   }
  ]
 },
 "p-modibodi-period-sleep-short-super-black": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Patented absorbent lining (polyester/polyamide microfibre middle, polyester waterproof base)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Modibodi rates Super at 50 mL.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Merino wool top layer",
    "text": "Wicks moisture from skin and helps with odor, per Modibodi. This is the brand's own claim; no study on this product was found.",
    "citations": [
     {
      "url": "https://us.modibodi.com/products/classic-bikini-multi-absorbency-5-pack",
      "label": "us.modibodi.com"
     }
    ]
   }
  ]
 },
 "p-period-co-underwear": {
  "ingredientScience": [
   {
    "name": "100% polyester absorbent layer",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Period Company says this pair holds up to 9 tampons' worth.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Leak-resistant barrier layer",
    "text": "Keeps absorbed fluid from reaching clothes. Period Company lists a 100% polyester PUL leak-resistant layer under the absorbent layer.",
    "citations": [
     {
      "url": "https://period.co/products/the-bikini",
      "label": "period.co"
     }
    ]
   }
  ]
 },
 "p-pixie-cup-bloatfit-period-underwear": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "100% polyester absorbent layer under an organic cotton top layer",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Pixie rates size M at 30 mL.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Leak-resistant barrier layer",
    "text": "Keeps absorbed fluid from reaching clothes. Pixie lists a polyester plus TPU leak-proof layer and says the pair has no added PFAS.",
    "citations": [
     {
      "url": "https://itspixie.com/products/bloatfit-period-underwear",
      "label": "itspixie.com"
     }
    ]
   }
  ]
 },
 "p-proof-period": {
  "ingredientScience": [
   {
    "name": "Absorbent lining (Super Light to Super Heavy levels)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Proof rates its levels from 1 light tampon to 5 regular tampons.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-rif-care-leakproof-period-boxers-organic-cotton-and-hemp-fiber-pfa-f": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "PFA-free absorbent layer (no fiber breakdown given)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Leak-resistant barrier layer",
    "text": "Keeps absorbed fluid from reaching clothes. Rif Care lists an 88% polyester/12% nylon leakproof layer under a 67% organic cotton, 28% hemp body.",
    "citations": [
     {
      "url": "https://rifcare.com/products/new-venice-leakproof-period-postpartum-bottom-organic-cotton-hemp",
      "label": "rifcare.com"
     }
    ]
   }
  ]
 },
 "p-rif-care-organic-cotton-and-hemp-fiber-leakproof": {
  "whoItsFor": [
   "People with light to moderate flow who want reusable cotton-and-hemp underwear",
   "Anyone looking for a backup to a tampon or cup on heavier days",
   "Not the pick for heavy flow on its own: the brand says up to 4 hours on heavy days or pair it with another product"
  ],
  "warnings": [
   "The brand page lists no warnings; it says wear time is all day for light flow, up to 8 hours for moderate, and up to 4 hours for heavy flow.",
   "FDA: don't reuse beyond the maker's directions, and stop use if you get itching, rash, pain or swelling.",
   "Cleveland Clinic: don't wear the same pair more than 12 hours."
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners",
    "label": "FDA: Menstrual pads and liners",
    "summary": "FDA regulates menstrual pads, including period underwear; change them every few hours, don't reuse past the maker's directions, and stop use if you get itching, rash or pain."
   },
   {
    "url": "https://health.clevelandclinic.org/does-period-underwear-work",
    "label": "Cleveland Clinic: Does period underwear work?",
    "summary": "Most pairs hold about 1-2 tampons' worth; good for light days, as backup or for postpartum bleeding; change within 12 hours, wash gently and air-dry; for bladder leaks alone choose a product designed for that."
   }
  ],
  "ingredientScience": [
   {
    "name": "PFA-free absorbent layer (no fiber breakdown given)",
    "text": "Absorbs and holds menstrual flow outside the body. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand mL ratings may overstate real holding; FDA regulates period underwear as a menstrual pad. Rif Care says it holds about two regular tampons' or pads' worth.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Leak-resistant barrier layer",
    "text": "Keeps absorbed fluid from reaching clothes. Rif Care lists an 88% polyester/12% nylon leakproof layer and says no PFAs, SAP, titanium dioxide, chlorine or bleach; no third-party certificate is shown.",
    "citations": [
     {
      "url": "https://rifcare.com/products/period-leakproof-underwear-pfa-free",
      "label": "rifcare.com"
     }
    ]
   }
  ]
 },
 "p-rubylove": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL; blood cells are thicker than real menstrual fluid, so brand ratings in mL may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire with 30 women, interviews, 4 focus groups) in a refugee camp in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, citing absorbency and washing as concerns; single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Built-in organic cotton absorbent layer plus proprietary super-absorbent layer",
    "text": "Soaks up flow; brand says up to 8 tampons' worth. Ruby Love describes five layers including dri-tech mesh and a leak-resistant barrier and says no PFAs or PUL; lab testing shows period underwear generally holds far less blood than pads or tampons.",
    "citations": [
     {
      "url": "https://www.rubylove.com/how-it-works",
      "label": "rubylove.com"
     }
    ]
   }
  ]
 },
 "p-saalt-leakproof-cotton-sleep-short-super-absorbency": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL and discs about 61 mL; packed cells are thicker than real menstrual fluid, so brand ratings may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire, interviews and focus groups with 30 refugee women and 5 staff) in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, not a replacement; hypothetical acceptability only, single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Polyester gusset with recycled polyester/elastane/polyurethane lining",
    "text": "Absorbs flow and blocks leaks through to clothing. Saalt lists a 100% polyester gusset and a recycled polyester, elastane and polyurethane lining, rated 8-10 tsp (about 1-1.5 overnight pads). In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand capacity claims may overstate real holding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://saalt.com/products/leakproof-cotton-sleep-short-super",
      "label": "saalt.com"
     }
    ]
   },
   {
    "name": "Cotton body (95% cotton, 5% elastane)",
    "text": "Breathable outer fabric. Saalt says the cotton fibers are OEKO-TEX Standard 100 certified and the short is not treated with PFAS; FDA advises stopping use and seeing a clinician if itching, rash or swelling occurs.",
    "citations": [
     {
      "url": "https://saalt.com/products/leakproof-cotton-sleep-short-super",
      "label": "saalt.com"
     }
    ]
   }
  ]
 },
 "p-the-period-company-the-boyshort-period-in-microfiber-for-medium-flow": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL and discs about 61 mL; packed cells are thicker than real menstrual fluid, so brand ratings may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire, interviews and focus groups with 30 refugee women and 5 staff) in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, not a replacement; hypothetical acceptability only, single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "100% polyester absorbent layer under organic cotton lining",
    "text": "Absorbs medium flow. The Period Company rates this pair at up to 6 tablespoons or 4-6 tampons' worth (the page also says 'up to 4 tampons'). In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand capacity claims may overstate real holding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://period.co/products/the-boyshort-period-in-microfiber-for-medium-flows",
      "label": "period.co"
     }
    ]
   },
   {
    "name": "100% polyester PUL leak-resistant layer",
    "text": "Keeps absorbed fluid off clothes. The brand lists a polyester PUL leak-resistant layer beneath the absorbent layer; FDA says not to wear reusable pads or period underwear longer than the maker recommends.",
    "citations": [
     {
      "url": "https://period.co/products/the-boyshort-period-in-microfiber-for-medium-flows",
      "label": "period.co"
     }
    ]
   }
  ]
 },
 "p-thinx": {
  "ingredientScience": [
   {
    "name": "Absorbent core with LeakSafe barrier",
    "text": "Absorbs flow and helps prevent leaks. Thinx says its period underwear absorbs up to 12 regular tampons' worth (results vary by style). In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand capacity claims may overstate real holding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://www.thinx.com/collections/period-shop-all",
      "label": "thinx.com"
     }
    ]
   },
   {
    "name": "PFAS-free, OEKO-TEX certified fabrics",
    "text": "Lower chemical-exposure materials. Thinx says products are third-party tested for PFAS and certified to OEKO-TEX STANDARD 100 since 2020; this is a brand claim, not independently verified here.",
    "citations": [
     {
      "url": "https://thinx.com/pages/product-safety-standards",
      "label": "thinx.com"
     }
    ]
   }
  ]
 },
 "p-thinx-active-mesh-bikini": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL and discs about 61 mL; packed cells are thicker than real menstrual fluid, so brand ratings may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire, interviews and focus groups with 30 refugee women and 5 staff) in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, not a replacement; hypothetical acceptability only, single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Built-in absorbent layer (3-in-1 design)",
    "text": "Absorbs period flow, light bladder leaks and sweat. Thinx says it is leakproof for up to 12 hours for moderate periods or light bladder leaks; fabric composition is not listed. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand capacity claims may overstate real holding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://www.thinx.com/products/active-mesh-bikini",
      "label": "thinx.com"
     }
    ]
   }
  ]
 },
 "p-thinx-everyday-comfort-bikini": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL and discs about 61 mL; packed cells are thicker than real menstrual fluid, so brand ratings may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire, interviews and focus groups with 30 refugee women and 5 staff) in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, not a replacement; hypothetical acceptability only, single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Absorbent layer with LeakSafe barrier",
    "text": "Absorbs flow and helps prevent leaks. Thinx says it is leakproof for up to 12 hours with odor-control and moisture-wicking fabric; composition is not listed. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand capacity claims may overstate real holding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://www.thinx.com/products/period-all-day-everyday-comfort-bikini",
      "label": "thinx.com"
     }
    ]
   },
   {
    "name": "PFAS-free, OEKO-TEX certified fabrics",
    "text": "Lower chemical-exposure materials. Thinx says it tests for PFAS through third-party labs and holds OEKO-TEX STANDARD 100 certification; brand claim only.",
    "citations": [
     {
      "url": "https://thinx.com/pages/product-safety-standards",
      "label": "thinx.com"
     }
    ]
   }
  ]
 },
 "p-thinx-everyday-comfort-hi-waist": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL and discs about 61 mL; packed cells are thicker than real menstrual fluid, so brand ratings may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire, interviews and focus groups with 30 refugee women and 5 staff) in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, not a replacement; hypothetical acceptability only, single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Absorbent layer with LeakSafe barrier",
    "text": "Absorbs flow and helps prevent leaks. Thinx says it is leakproof for up to 12 hours with odor-control and moisture-wicking fabric; composition is not listed. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand capacity claims may overstate real holding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://www.thinx.com/products/period-all-day-everyday-comfort-hi-waist",
      "label": "thinx.com"
     }
    ]
   },
   {
    "name": "PFAS-free, OEKO-TEX certified fabrics",
    "text": "Lower chemical-exposure materials. Thinx says it tests for PFAS through third-party labs and holds OEKO-TEX STANDARD 100 certification; brand claim only.",
    "citations": [
     {
      "url": "https://thinx.com/pages/product-safety-standards",
      "label": "thinx.com"
     }
    ]
   }
  ]
 },
 "p-thinx-ultra-soft-sleep-shorts": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
    "label": "DeLoughery 2023, BMJ Sex Reprod Health",
    "summary": "lab test of 21 menstrual products with expired packed red blood cells; period underwear held the least (under 3 mL) while pads, tampons and cups held about 20-50 mL and discs about 61 mL; packed cells are thicker than real menstrual fluid, so brand ratings may not match this test."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30034256/",
    "label": "VanLeeuwen 2018, Int J Womens Health",
    "summary": "qualitative study (questionnaire, interviews and focus groups with 30 refugee women and 5 staff) in Greece; women accepted reusable menstrual underwear as a concept and saw it as a complement to pads, not a replacement; hypothetical acceptability only, single setting."
   }
  ],
  "ingredientScience": [
   {
    "name": "Built-in period underwear with LeakSafe barrier",
    "text": "Absorbs overnight flow. Thinx says it is leakproof for up to 12 hours with odor control; the product page gives no absorbency rating or fiber percentages. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand capacity claims may overstate real holding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://www.thinx.com/products/period-all-night-ultra-soft-sleep-shorts",
      "label": "thinx.com"
     }
    ]
   },
   {
    "name": "PFAS-free, OEKO-TEX certified fabrics",
    "text": "Lower chemical-exposure materials. Thinx says it tests for PFAS through third-party labs and holds OEKO-TEX STANDARD 100 certification; brand claim only.",
    "citations": [
     {
      "url": "https://thinx.com/pages/product-safety-standards",
      "label": "thinx.com"
     }
    ]
   }
  ]
 },
 "p-tomboyx-period": {
  "ingredientScience": [
   {
    "name": "Polyester/spandex gusset with inner floating gusset",
    "text": "Absorbs flow. TomboyX says the First Line Period Bikini absorbs up to 8 tsp (6-7 regular tampons) and is PFA-free and OEKO-TEX certified. In a lab test with packed red blood cells, period underwear held under 3 mL versus about 20-50 mL for pads and tampons, so brand capacity claims may overstate real holding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://tomboyx.com/products/first-line-period-bikini-x-black",
      "label": "tomboyx.com"
     }
    ]
   },
   {
    "name": "Cotton body (95% cotton, 5% spandex)",
    "text": "Breathable outer fabric. TomboyX lists a 95% cotton, 5% spandex main fabric; FDA advises stopping use if itching, rash or swelling occurs.",
    "citations": [
     {
      "url": "https://tomboyx.com/products/first-line-period-bikini-x-black",
      "label": "tomboyx.com"
     }
    ]
   }
  ]
 },
 "p-ameda-mya-joy-hospital-strength-portable-electric-breast-pump": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Becker 2016, Cochrane Database Syst Rev",
    "summary": "41 randomised or quasi-randomised trials (2,293 participants); no pump type consistently gave more milk, low-cost pumps may work as well as expensive electric ones, and relaxation, warmth, massage, earlier and more frequent expression helped in some trials; small, heterogeneous studies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42588219/",
    "label": "Warden 2026, Healthcare",
    "summary": "unblinded randomised crossover trial, n=28 mothers of term infants; milk removal did not differ between a hospital-grade and a personal-use pump after adjusting for breast fullness, though mothers rated the hospital-grade vacuum smoother; Medela-funded, small."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39861496/",
    "label": "Gridneva 2025, Nutrients",
    "summary": "observational study of 93 predominantly pumping mothers plus comparison groups; exclusive pumping with an effective pump did not lower 24-hour milk production; observational, single research group."
   }
  ],
  "ingredientScience": [
   {
    "name": "Two-phase electric suction (up to 250 mmHg; 6 stimulation and 12 expression levels)",
    "text": "Removes milk from one or both breasts. A Cochrane review found no pump type consistently yields more milk; comfort, fit and pumping frequency matter more (Becker 2016). FDA says pumps are used to maintain or increase supply and relieve engorgement.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "HygieniKit closed collection system",
    "text": "Keeps milk out of the motor and tubing. Ameda describes the HygieniKit as a closed system; CDC advises taking parts apart, cleaning after every use and sanitizing daily for babies under 2 months or premature babies.",
    "citations": [
     {
      "url": "https://www.cdc.gov/hygiene/about/about-breast-pump-hygiene.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-belly-bandit-original-postpartum-belly-wrap": {
  "ingredientScience": [
   {
    "name": "Polyester/latex-free spandex compression wrap (Power Compress Core)",
    "text": "Gives external abdominal support and compression. A meta-analysis of 6 RCTs found binders lowered pain and distress scores 24-48 hours after cesarean (Abd-ElGawad 2021); Cleveland Clinic says wraps can add stability and comfort but won't shrink your waist long term.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33471362/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bodily-kit": {
  "ingredientScience": [
   {
    "name": "Angled peri wash bottle (14 oz, BPA-free plastic)",
    "text": "Rinses the perineum instead of wiping. Cleveland Clinic lists a peri bottle for cleaning after the toilet, and NHS advises pouring warm water over the area while peeing and after to rinse and ease stinging.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/treatments/22904-episiotomy",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Inflatable vinyl sitting cushion",
    "text": "Takes pressure off a sore perineum when sitting. Cleveland Clinic lists a donut pillow or waffle cushion as home care after an episiotomy or tear.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/treatments/22904-episiotomy",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Mesh underwear (90% nylon, 10% spandex)",
    "text": "Holds large postpartum pads in place. Comfort item; no clinical studies found. Bodily lists the fabric and care.",
    "citations": [
     {
      "url": "https://itsbodily.com/products/postpartum-recovery-kit-save-11",
      "label": "itsbodily.com"
     }
    ]
   }
  ]
 },
 "p-boppy-pillow": {
  "ingredientScience": [
   {
    "name": "Polyester fiberfill pillow with polyester/cotton slipcover",
    "text": "Raises and supports the baby during feeds to ease the parent's arms, back and shoulders. An RCT of 70 mothers found a breastfeeding pillow reduced maternal body discomfort scores (Widiastuti 2020); CPSC links nursing pillows to 154 infant deaths (2010-2022), mostly when used for sleep.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/32904997/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-buni-bundle": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23152199/",
    "label": "Brennan 2012, Cochrane Database Syst Rev",
    "summary": "6 trials (about 800 pregnant women); topical creams and oils did not significantly prevent stretch marks versus placebo or nothing (RR 0.74, 95% CI 0.53-1.03); low-quality evidence."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25506813/",
    "label": "Dennis 2014, Cochrane Database Syst Rev",
    "summary": "4 trials, 656 breastfeeding women; lanolin, glycerine pads, shells and ointments did not clearly reduce nipple pain versus usual care, and expressed breast milk helped only briefly; low-certainty evidence, single small trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42278799/",
    "label": "Kirimlidou 2026, Healthcare",
    "summary": "systematic review of 22 studies (2020-2026) on nipple trauma; olive oil, coconut oil, beeswax products, lanolin, expressed milk, nipple shields and latch education were reported to reduce pain or aid healing; studies very heterogeneous, no meta-analysis."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38429932/",
    "label": "Singh 2024, J Cosmet Dermatol",
    "summary": "narrative review of snail mucin in skin care; reported benefits for wound healing, scars and hydration come mostly from preclinical or small clinical studies, and allergy risk is noted; no pooled data."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/cosmetic/scars-stretch-marks/stretch-marks-why-appear",
    "label": "AAD: Stretch marks",
    "summary": "Stretch marks are permanent; creams work better on early marks, almond oil, cocoa butter, olive oil and vitamin E did not fade or prevent them, and pregnant or breastfeeding people should check with a doctor because some ingredients such as retinol can harm a baby."
   },
   {
    "url": "https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/sore-nipples/",
    "label": "NHS: Sore nipples",
    "summary": "Sore nipples usually come from poor positioning and attachment; get help early if pain occurs at every feed or nipples crack or bleed, and avoid nipple shields where possible."
   },
   {
    "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care",
    "label": "AAD: Pregnancy skin care",
    "summary": "AAD advises avoiding retinoids, including OTC retinol products, during pregnancy and using essential oils sparingly or after talking to a dermatologist."
   }
  ]
 },
 "p-buni-soothe-nipple-lip-balm": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25506813/",
    "label": "Dennis 2014, Cochrane Database Syst Rev",
    "summary": "4 trials, 656 breastfeeding women; lanolin, glycerine pads, shells and ointments did not clearly reduce nipple pain versus usual care, and expressed breast milk helped only briefly; low-certainty evidence, single small trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42278799/",
    "label": "Kirimlidou 2026, Healthcare",
    "summary": "systematic review of 22 studies (2020-2026) on nipple trauma; olive oil, coconut oil, beeswax products, lanolin, expressed milk, nipple shields and latch education were reported to reduce pain or aid healing; studies very heterogeneous, no meta-analysis."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/sore-nipples/",
    "label": "NHS: Sore nipples",
    "summary": "Sore nipples usually come from poor positioning and attachment; get help early if pain occurs at every feed or nipples crack or bleed, and avoid nipple shields where possible."
   },
   {
    "url": "https://medlineplus.gov/ency/article/002452.htm",
    "label": "MedlinePlus: Overcoming breastfeeding problems",
    "summary": "A good latch eases soreness; olive oil, expressed milk and lanolin ointments can soothe dry or cracked nipples, and breathable bras help."
   }
  ]
 },
 "p-buni-transform-scar-body-oil": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23152199/",
    "label": "Brennan 2012, Cochrane Database Syst Rev",
    "summary": "6 trials (about 800 pregnant women); topical creams and oils did not significantly prevent stretch marks versus placebo or nothing (RR 0.74, 95% CI 0.53-1.03); low-quality evidence."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38429932/",
    "label": "Singh 2024, J Cosmet Dermatol",
    "summary": "narrative review of snail mucin in skin care; reported benefits for wound healing, scars and hydration come mostly from preclinical or small clinical studies, and allergy risk is noted; no pooled data."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/cosmetic/scars-stretch-marks/stretch-marks-why-appear",
    "label": "AAD: Stretch marks",
    "summary": "Stretch marks are permanent; creams work better on early marks, almond oil, cocoa butter, olive oil and vitamin E did not fade or prevent them, and pregnant or breastfeeding people should check with a doctor because some ingredients such as retinol can harm a baby."
   },
   {
    "url": "https://health.clevelandclinic.org/how-to-prevent-scarring",
    "label": "Cleveland Clinic: How to prevent scarring",
    "summary": "Keep healing wounds moist, protect scars from sun, consider silicone gel sheets, and gently massage scars with a simple moisturizer within the first year; talk to a doctor early about scar concerns."
   },
   {
    "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care",
    "label": "AAD: Pregnancy skin care",
    "summary": "AAD advises avoiding retinoids, including OTC retinol products, during pregnancy and using essential oils sparingly or after talking to a dermatologist."
   }
  ]
 },
 "p-earth-mama-herbal-perineal-spray": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/9621139/",
    "label": "Hughes-Formella 1998, Dermatology",
    "summary": "30 healthy volunteers, UVB erythema test; a 10% witch hazel distillate lotion reduced skin redness by about 20-27% and beat comparison lotions; healthy skin, not perineal or postpartum use."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40649262/",
    "label": "Wójciak 2025, Molecules",
    "summary": "narrative review of witch hazel in skin care; tannins and proanthocyanidins show anti-inflammatory, astringent and antioxidant activity mainly in lab and animal work, with limited clinical data."
   },
   {
    "url": "https://doi.org/10.1002/14651858.cd006304.pub4",
    "label": "East 2020, Cochrane Database Syst Rev",
    "summary": "10 RCTs, 1,233 women; ice packs and cold gel pads may reduce perineal pain at 4-6 and 24-48 hours after birth versus no treatment; low to very low certainty, no clear effect on healing."
   }
  ],
  "ingredientScience": [
   {
    "name": "Witch hazel (Hamamelis virginiana) leaf extract",
    "text": "Astringent, soothing. A 10% witch hazel lotion reduced UVB skin redness by about 20-27% in 30 volunteers (Hughes-Formella 1998), and Cleveland Clinic lists witch hazel pads for irritation after an episiotomy; the spray's concentration is not stated.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/9621139/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Lavender flower and peppermint leaf oils",
    "text": "Scent and cooling sensation. No trials of these oils for perineal pain were found; AAD lists essential oils among ingredients to use sparingly in pregnancy.",
    "citations": [
     {
      "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-earth-mama-herbal-sitz-bath": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39310654/",
    "label": "Ramesh 2024, Cureus",
    "summary": "RCT, 208 first-time mothers with episiotomy in India comparing far-infrared therapy with sitz baths; pain fell and wounds healed in both groups (about 89-90% mild or no pain by week 6); no plain-water or no-treatment control."
   },
   {
    "url": "https://doi.org/10.20884/1.jks.2021.16.1.1124",
    "label": "Girsang 2021, Jurnal Keperawatan Soedirman",
    "summary": "quasi-experimental study, 40 postpartum mothers; a cold sitz bath reduced perineal wound pain (p=0.004); small, non-randomised."
   }
  ],
  "ingredientScience": [
   {
    "name": "Warm sitz soak (sea salt in water)",
    "text": "Soothes and cleans a sore perineum. Cleveland Clinic recommends sitz baths twice a day after an episiotomy or tear; trials of sitz baths are small and lack plain-water controls.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/treatments/22904-episiotomy",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Witch hazel leaf",
    "text": "Astringent. Witch hazel lotion reduced skin redness in a 30-person UVB test (Hughes-Formella 1998); no trial tested it in a sitz bath.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/9621139/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-earth-mama-organic-nipple-butter": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25506813/",
    "label": "Dennis 2014, Cochrane Database Syst Rev",
    "summary": "4 trials, 656 breastfeeding women; lanolin, glycerine pads, shells and ointments did not clearly reduce nipple pain versus usual care, and expressed breast milk helped only briefly; low-certainty evidence, single small trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42278799/",
    "label": "Kirimlidou 2026, Healthcare",
    "summary": "systematic review of 22 studies (2020-2026) on nipple trauma; olive oil, coconut oil, beeswax products, lanolin, expressed milk, nipple shields and latch education were reported to reduce pain or aid healing; studies very heterogeneous, no meta-analysis."
   }
  ],
  "ingredientScience": [
   {
    "name": "Olive oil with cocoa, shea and mango butters",
    "text": "Emollient that softens dry nipple skin. MedlinePlus says olive oil can soothe dry or cracked nipples; a 2026 systematic review found olive oil and plant oils reported to ease pain, with heterogeneous studies.",
    "citations": [
     {
      "url": "https://medlineplus.gov/ency/article/002452.htm",
      "label": "medlineplus.gov"
     }
    ]
   },
   {
    "name": "Beeswax",
    "text": "Occlusive barrier against friction. Beeswax products were among topicals reported to reduce nipple pain or aid healing in a 2026 systematic review (Kirimlidou), though a Cochrane review found no topical clearly beats usual care.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/42278799/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-earth-mama-organic-perineal-balm": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/9621139/",
    "label": "Hughes-Formella 1998, Dermatology",
    "summary": "30 healthy volunteers, UVB erythema test; a 10% witch hazel distillate lotion reduced skin redness by about 20-27% and beat comparison lotions; healthy skin, not perineal or postpartum use."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40649262/",
    "label": "Wójciak 2025, Molecules",
    "summary": "narrative review of witch hazel in skin care; tannins and proanthocyanidins show anti-inflammatory, astringent and antioxidant activity mainly in lab and animal work, with limited clinical data."
   }
  ],
  "ingredientScience": [
   {
    "name": "Witch hazel leaf extract",
    "text": "Astringent, soothing. A 10% witch hazel lotion reduced UVB skin redness in 30 volunteers (Hughes-Formella 1998); Cleveland Clinic lists witch hazel pads after an episiotomy; the balm's amount is not stated.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/9621139/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Lavender and peppermint oils",
    "text": "Scent and cooling sensation. No trials for perineal pain were found; AAD lists essential oils among ingredients to use sparingly in pregnancy.",
    "citations": [
     {
      "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-elvie-catch-leak-free-collection-cups": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Becker 2016, Cochrane Database Syst Rev",
    "summary": "41 trials (2,293 participants) of milk expression methods; no pump type consistently gave more milk and nipple pain was similar across methods; small, heterogeneous studies; passive milk collectors were not studied."
   }
  ],
  "ingredientScience": [
   {
    "name": "Silicone cups with skirt seal (1 oz each)",
    "text": "Catch milk leaking between feeds. Elvie says to remove them every 2-3 hours so nipples can air-dry; CDC advises cleaning milk-contact parts after every use. No studies on passive collectors were found.",
    "citations": [
     {
      "url": "https://www.cdc.gov/hygiene/about/about-breast-pump-hygiene.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-elvie-pump": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Becker 2016, Cochrane Database Syst Rev",
    "summary": "41 trials (2,293 participants) of milk expression methods; no pump type consistently gave more milk and nipple pain was similar across methods; small, heterogeneous studies; passive milk collectors were not studied."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42588219/",
    "label": "Warden 2026, Healthcare",
    "summary": "unblinded randomised crossover trial, n=28 mothers; milk removal did not differ between a hospital-grade and a personal-use pump after adjusting for fullness; Medela-funded, small."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39861496/",
    "label": "Gridneva 2025, Nutrients",
    "summary": "observational study of 93 predominantly pumping mothers plus comparison groups; exclusive pumping with an effective pump did not lower 24-hour milk production; observational."
   }
  ],
  "ingredientScience": [
   {
    "name": "Wearable in-bra electric suction (7 levels, stimulation and expression modes)",
    "text": "Removes milk hands-free. A Cochrane review found no pump type consistently gives more milk; Elvie says wrong fit or high suction can lower volume or cause pain.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "BPA-free bottles and silicone parts",
    "text": "Collect milk. CDC advises taking parts apart, cleaning after every use and sanitizing daily for young or premature babies.",
    "citations": [
     {
      "url": "https://www.cdc.gov/hygiene/about/about-breast-pump-hygiene.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-elvie-stride-hospital-grade-electric-breast-pump": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Becker 2016, Cochrane Database Syst Rev",
    "summary": "41 trials (2,293 participants) of milk expression methods; no pump type consistently gave more milk and nipple pain was similar across methods; small, heterogeneous studies; passive milk collectors were not studied."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42588219/",
    "label": "Warden 2026, Healthcare",
    "summary": "unblinded randomised crossover trial, n=28 mothers; milk removal did not differ between a hospital-grade and a personal-use pump after adjusting for fullness; Medela-funded, small."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39861496/",
    "label": "Gridneva 2025, Nutrients",
    "summary": "observational study of 93 predominantly pumping mothers plus comparison groups; exclusive pumping with an effective pump did not lower 24-hour milk production; observational."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hub-driven double electric suction (up to -300 mmHg, 10 levels per mode)",
    "text": "Removes milk hands-free. A Cochrane review found no pump type consistently gives more milk, and a small crossover trial found hospital-grade and personal pumps removed similar amounts.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "BPA-free cups, valves and tubing",
    "text": "Collect milk. CDC advises cleaning parts after every use and discarding tubing that contains milk or mold.",
    "citations": [
     {
      "url": "https://www.cdc.gov/hygiene/about/about-breast-pump-hygiene.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-frida-mom-breast-care-hot-and-cold-packs": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27351423/",
    "label": "Mangesi 2016, Cochrane Database Syst Rev",
    "summary": "13 studies, 919 women with breast engorgement; chilled gel packs and chilled cabbage leaves gave similar relief, and alternating hot/cold packs beat acupressure in one study; low-quality evidence, high risk of bias."
   }
  ],
  "ingredientScience": [
   {
    "name": "Reusable hot/cold packs (filling not named)",
    "text": "Cold eases engorgement swelling; brief warmth before feeds helps flow. NHS advises a warm cloth just before expressing and a cold compress between feeds for engorgement; a Cochrane review found low-quality evidence that chilled gel packs give relief.",
    "citations": [
     {
      "url": "https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/breast-pain/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-frida-mom-high-waist-disposable-postpartum-underwear": {
  "ingredientScience": [
   {
    "name": "Microfiber and spandex high-waist brief (mesh-free, latex-free)",
    "text": "Holds pads and cold packs in place; waistband sits above a C-section incision. Comfort item with no clinical studies; Frida says the waist is designed not to roll over an incision.",
    "citations": [
     {
      "url": "https://frida.com/products/disposable-high-waist-brief-underwear",
      "label": "frida.com"
     }
    ]
   }
  ]
 },
 "p-frida-mom-instant-ice-maxi-pads": {
  "ingredientScience": [
   {
    "name": "Built-in instant cold pack (fold to activate; 30+ minutes)",
    "text": "Cools and numbs a sore, swollen perineum. Cochrane found ice packs and cold gel pads may reduce perineal pain in the first two days after birth (low to very low certainty), and NHS advises wrapped ice for perineal pain.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/14651858.cd006304.pub4",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Absorbent maxi pad layer (no dyes or fragrance)",
    "text": "Absorbs postpartum bleeding. In a lab test, a perineal ice-activated cold pack held under 3 mL of packed red cells versus 20-50 mL for regular pads, so pair it with or switch to a full pad for heavy bleeding (DeLoughery 2023).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37550075/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-frida-mom-kit": {
  "ingredientScience": [
   {
    "name": "Witch hazel 50% (cooling pad liners and healing foam)",
    "text": "Astringent for perineal soreness and swelling. Cleveland Clinic lists witch hazel pads for irritation after an episiotomy; a 10% witch hazel lotion reduced skin redness in 30 volunteers (Hughes-Formella 1998).",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/treatments/22904-episiotomy",
      "label": "my.clevelandclinic.org"
     }
    ]
   },
   {
    "name": "Instant Ice maxi pads",
    "text": "Cold therapy for the perineum. Cochrane found ice packs and cold gel pads may reduce perineal pain in the first two days after birth (low to very low certainty).",
    "citations": [
     {
      "url": "https://doi.org/10.1002/14651858.cd006304.pub4",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Disposable high-waist underwear",
    "text": "Holds pads and liners in place. Comfort item; no clinical studies found.",
    "citations": [
     {
      "url": "https://frida.com/products/disposable-high-waist-brief-underwear",
      "label": "frida.com"
     }
    ]
   }
  ]
 },
 "p-frida-mom-perineal-healing-foam": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/9621139/",
    "label": "Hughes-Formella 1998, Dermatology",
    "summary": "30 healthy volunteers, UVB erythema test; a 10% witch hazel distillate lotion reduced skin redness by about 20-27% and beat comparison lotions; healthy skin, not perineal or postpartum use."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40649262/",
    "label": "Wójciak 2025, Molecules",
    "summary": "narrative review of witch hazel in skin care; tannins and proanthocyanidins show anti-inflammatory and astringent activity mainly in lab and animal work, with limited clinical data."
   }
  ]
 },
 "p-frida-mom-postpartum-abdominal-support-binder": {
  "ingredientScience": [
   {
    "name": "Three-strap adjustable compression (mesh outer, knit jersey inner)",
    "text": "External abdominal support after vaginal or cesarean birth. A meta-analysis of 6 RCTs found binders reduced pain and distress 24-48 hours after cesarean (Abd-ElGawad 2021); Cleveland Clinic says wraps add stability but should be removed if painful and not worn overnight for long periods.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33471362/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-frida-mom-upside-down-peri-bottle": {
  "ingredientScience": [
   {
    "name": "10 oz upside-down squeeze bottle (warm water rinse)",
    "text": "Rinses the vulva and perineum instead of wiping. Cleveland Clinic lists a peri bottle so you don't need to wipe, and NHS advises pouring warm water over the area while peeing and after to ease stinging and keep stitches clean.",
    "citations": [
     {
      "url": "https://www.nhs.uk/pregnancy/labour-and-birth/episiotomy-and-perineal-tears/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-frida-mom-witch-hazel-perineal-cooling-pad-liners": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/9621139/",
    "label": "Hughes-Formella 1998, Dermatology",
    "summary": "30 healthy volunteers, UVB erythema test; a 10% witch hazel distillate lotion reduced skin redness by about 20-27% and beat comparison lotions; healthy skin, not perineal or postpartum use."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40649262/",
    "label": "Wójciak 2025, Molecules",
    "summary": "narrative review of witch hazel in skin care; tannins and proanthocyanidins show anti-inflammatory and astringent activity mainly in lab and animal work, with limited clinical data."
   },
   {
    "url": "https://doi.org/10.1002/14651858.cd006304.pub4",
    "label": "East 2020, Cochrane Database Syst Rev",
    "summary": "10 RCTs, 1,233 women; ice packs and cold gel pads may reduce perineal pain at 4-6 and 24-48 hours after birth versus no treatment; low to very low certainty, no clear effect on healing."
   }
  ]
 },
 "p-haakaa-ladybug-silicone-milk-collector-2-5-oz-75-ml": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Becker 2016, Cochrane Database Syst Rev",
    "summary": "41 trials (2,293 participants) of milk expression methods; low-cost pumps may work as well as expensive electric pumps and no method consistently gave more milk; small, heterogeneous studies; passive silicone collectors were not specifically studied."
   }
  ],
  "ingredientScience": [
   {
    "name": "Medical-grade silicone cup (BPA, PVC and phthalate-free)",
    "text": "Catches milk that would otherwise leak into a pad. Haakaa says it uses only light suction and does not draw extra milk; CDC advises cleaning milk-contact parts after every use and sanitizing daily for young or premature babies.",
    "citations": [
     {
      "url": "https://www.cdc.gov/hygiene/about/about-breast-pump-hygiene.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-haakaa-pump": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Becker 2016, Cochrane Database Syst Rev",
    "summary": "41 trials (2,293 participants) of milk expression methods; low-cost pumps may work as well as expensive electric pumps and no method consistently gave more milk; small, heterogeneous studies; passive silicone collectors were not specifically studied."
   },
   {
    "url": "https://doi.org/10.18203/2349-3291.ijcp20262968",
    "label": "Vithalani 2026, Int J Contemp Pediatr",
    "summary": "prospective observational study, 100 mothers of preterm infants; manual and electric pump users both increased milk volume, with no significant difference, but manual users had more nipple injury (34% vs 12%); non-randomised, lever-style manual pump, not a silicone suction pump."
   }
  ],
  "ingredientScience": [
   {
    "name": "One-piece food-grade silicone suction pump (4 oz)",
    "text": "Collects let-down from one breast by squeeze-created suction. A Cochrane review found low-cost pumps may work as well as expensive electric ones; NHS warns that expressing more than needed makes you produce more milk, which matters if you are engorged.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-haakaa-silicone-nipple-shields-2-pk": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1186/s13006-026-00889-8",
    "label": "Li 2026, Int Breastfeed J",
    "summary": "scoping review of 23 studies on nipple shields for preterm infants; shields were linked to better latch and milk transfer but also lower exclusive breastfeeding and shorter duration; mostly observational, preterm only."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42278799/",
    "label": "Kirimlidou 2026, Healthcare",
    "summary": "systematic review of 22 studies on nipple trauma; topicals, nipple shields and latch education were reported to reduce pain, with education and professional support helping mothers continue; heterogeneous studies."
   }
  ],
  "ingredientScience": [
   {
    "name": "Ultra-thin food-grade silicone shield (18 or 24 mm)",
    "text": "Covers the nipple to help a baby latch or protect sore nipples. A 2026 scoping review linked shields to better latch but also shorter exclusive breastfeeding; NHS advises avoiding shields where possible because they can affect attachment.",
    "citations": [
     {
      "url": "https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/sore-nipples/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-keababies-revive-3-in-1-postpartum-recovery-support-belt": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33471362/",
    "label": "Abd-ElGawad 2021, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 6 RCTs after cesarean; abdominal binders lowered pain (VAS MD -1.76 at 24 h, -1.21 at 48 h) and distress scores; short-term, cesarean only."
   },
   {
    "url": "https://doi.org/10.21608/ejhc.2024.443801",
    "label": "Ahmed 2024, Egypt J Health Care",
    "summary": "quasi-experimental study, 90 postpartum women with diastasis recti; 6 weeks of crunch exercises narrowed the inter-rectus gap and improved quality of life more than wearing a Tubigrip compression garment; non-randomised, single site."
   }
  ],
  "ingredientScience": [
   {
    "name": "Elastic mesh stomach, waist and pelvis belts with hook-and-loop closures",
    "text": "External compression and support after birth. Binders eased pain 24-48 hours after cesarean in a 6-RCT meta-analysis, but exercise narrowed diastasis recti more than a compression garment in a 90-woman study; Cleveland Clinic says remove a wrap if it causes pain or cuts off circulation.",
    "citations": [
     {
      "url": "https://health.clevelandclinic.org/postpartum-belly-wrap/",
      "label": "health.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-lansinoh-contact-nipple-shields-with-case": {
  "ingredientScience": [
   {
    "name": "Ultra-thin silicone shield (16, 20 or 24 mm; BPA/BPS-free)",
    "text": "Short-term latch aid. A 2026 scoping review linked shields to better latch and milk transfer in preterm babies but also shorter exclusive breastfeeding; Lansinoh and NHS advise using them only with a breastfeeding professional's guidance.",
    "citations": [
     {
      "url": "https://doi.org/10.1186/s13006-026-00889-8",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-lansinoh-hot-and-cold-breast-therapy-packs": {
  "ingredientScience": [
   {
    "name": "Reusable gel-type packs with soft covers (filling not named; latex-free)",
    "text": "Cold for engorgement and plugged ducts; brief warmth before pumping. A Cochrane review found low-quality evidence that chilled gel packs ease engorgement (Mangesi 2016), and NHS advises warmth just before feeds and cold compresses between feeds. Lansinoh says no more than 20 minutes per session.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27351423/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-lansinoh-hot-and-cold-postpartum-therapy-packs": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/14651858.cd006304.pub4",
    "label": "Cochrane 2020 update (Local cooling for perineal pain)",
    "summary": "systematic review of 10 RCTs (1,233 women) on ice packs or cold gel pads for perineal pain after birth; cooling reduced pain at 4-6 hours (1 trial) and 24-48 hours, with no clear effect on wound healing; low to very low certainty evidence."
   }
  ],
  "ingredientScience": [
   {
    "name": "Cold therapy (frozen gel pack)",
    "text": "Cools and numbs the perineum to ease pain and swelling after birth. A Cochrane review of 10 trials found ice packs or cold gel pads lowered perineal pain in the first 1-2 days after birth, though the evidence is low certainty.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/14651858.cd006304.pub4",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-lansinoh-lanolin-nipple-cream": {
  "warnings": [
   "The brand page lists no warnings or contraindications; the box says to read the included instructions before use.",
   "Lanolin comes from sheep's wool. If you have a known lanolin or wool allergy, skip it: allergic reactions can cause rash, swelling and, rarely, trouble breathing, which is an emergency (MedlinePlus: https://medlineplus.gov/ency/article/002663.htm).",
   "Sore, cracked or bleeding nipples are usually a latch problem; NHS says to get help from a midwife or breastfeeding supporter, and to get help fast if nipples crack or bleed because of infection risk (https://nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/sore-nipples).",
   "Do not microwave or boil the tube to soften it; knead it in your hand instead (brand)."
  ]
 },
 "p-lansinoh-manual-breast-pump": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Cochrane 2016 (Methods of milk expression) Database Syst Rev",
    "summary": "systematic review of 41 trials (2,293 participants; 22 trials analysed) comparing milk expression methods; no clinically important differences in nipple pain, damage or milk contamination between methods; best method depends on the mother's purpose; small, heterogeneous trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/18843707/",
    "label": "Cochrane 2008 (Methods of milk expression) Database Syst Rev",
    "summary": "earlier version of the same review (12 trials, 397 mothers analysed); an electric pump yielded more milk than hand expression over 2 days, and simultaneous (double) pumping took less time than sequential; small trials, poorly reported outcomes."
   }
  ],
  "ingredientScience": [
   {
    "name": "Manual milk expression (hand pump)",
    "text": "Draws milk out with hand-powered suction for occasional pumping or to relieve fullness. FDA says breast pumps help maintain milk supply and relieve engorged breasts and plugged ducts; a Cochrane review found no meaningful differences in nipple pain or damage between expression methods.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/consumer-products/breast-pumps",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-lansinoh-pads": {
  "ingredientScience": [
   {
    "name": "Absorbent core with adhesive backing (materials not listed by the brand)",
    "text": "Absorbs leaking milk inside the bra. No studies were found on nursing-pad materials; NHS advises changing breast pads at every feed and choosing pads without plastic backing to help avoid sore nipples.",
    "citations": [
     {
      "url": "https://nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/sore-nipples",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-lansinoh-silicone-breast-pump": {
  "ingredientScience": [
   {
    "name": "Passive silicone suction",
    "text": "Gentle vacuum seal catches milk let down from one breast while the baby feeds on the other. No studies on passive silicone milk collectors were found; FDA classes breast pumps as medical devices used to express milk and relieve engorgement.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/consumer-products/breast-pumps",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-lansinoh-sitz-bath-salts": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39310654/",
    "label": "Cureus 2024",
    "summary": "randomized parallel-arm study, 208 first-time mothers after episiotomy, far-infrared therapy vs sitz bath; by week 6 about 89-90% in both groups had mild or no pain with no significant difference; no plain-water or no-treatment control, and salts or botanicals were not tested."
   }
  ],
  "ingredientScience": [
   {
    "name": "Warm sitz bath (Epsom salt soak)",
    "text": "Warm shallow soak for the perineum after tears or episiotomy. Small trials report less perineal pain after sitz baths, but none compared salts or botanicals with plain warm water.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39310654/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-mama-strut-postpartum-support-brace": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/14651858.cd006304.pub4",
    "label": "Cochrane 2020 update (Local cooling for perineal pain)",
    "summary": "systematic review of 10 RCTs (1,233 women) on ice packs or cold gel pads for perineal pain after birth; cooling reduced pain at 4-6 hours (1 trial) and 24-48 hours, with no clear effect on wound healing; low to very low certainty evidence. Evidence is for cold therapy in general, not this brace."
   }
  ],
  "ingredientScience": [
   {
    "name": "Cold therapy held in place by the brace",
    "text": "Keeps ice packs against the perineum and belly to ease pain and swelling. A Cochrane review found cold packs lowered perineal pain in the first 1-2 days after birth (low certainty); the brace itself has not been studied.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/14651858.cd006304.pub4",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-momcozy-ergowrap-postpartum-belly-wrap-postpartum-belly-band": {
  "ingredientScience": [
   {
    "name": "Abdominal compression (postpartum binder)",
    "text": "Gentle compression and lower-back support after birth, including after a C-section. A meta-analysis of 6 RCTs found abdominal binders lowered pain and distress 24-48 hours after cesarean; no evidence was found that they fix diastasis recti.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33471362/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-momcozy-m5-smart-wearable-breast-pump-upgraded-with-app-control": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Cochrane 2016 (Methods of milk expression) Database Syst Rev",
    "summary": "systematic review of 41 trials (2,293 participants; 22 trials analysed) comparing milk expression methods; no clinically important differences in nipple pain, damage or milk contamination between methods; best method depends on the mother's purpose; small, heterogeneous trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/18843707/",
    "label": "Cochrane 2008 (Methods of milk expression) Database Syst Rev",
    "summary": "earlier version of the same review (12 trials, 397 mothers analysed); an electric pump yielded more milk than hand expression over 2 days, and simultaneous (double) pumping took less time than sequential; small trials, poorly reported outcomes."
   }
  ],
  "ingredientScience": [
   {
    "name": "Electric milk expression (wearable pump)",
    "text": "Battery-powered suction with stimulation and expression modes to express milk hands-free. FDA says breast pumps help maintain milk supply and relieve engorgement; a Cochrane review found electric pumping yielded more milk than hand expression in small trials.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/consumer-products/breast-pumps",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-perelel-mom-multi-support-pack": {
  "whoItsFor": [
   "Women up to 5 years after birth, whether breastfeeding, formula feeding or both",
   "New moms who want one daily pack with a postnatal multi, omega-3 (250 mg DHA) and 16 mg iron",
   "Not the pick if you have a fish allergy (it contains anchovy and sardine oil) or take medicines without checking with your doctor first"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39670550/",
    "label": "Cochrane 2024 update (Treatment for women with postpartum iron deficiency anaemia)",
    "summary": "33 RCTs (4,558 women); oral iron vs placebo may slightly reduce fatigue but evidence is uncertain; IV iron probably reduces fatigue slightly more than oral iron; many trials at high risk of bias."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29958393/",
    "label": "Nutrients 2018",
    "summary": "observational study of 50 Chilean women followed from late pregnancy through lactation; low dietary DHA and low milk DHA, with red-cell DHA falling during lactation; observational, small, single country."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html",
    "label": "CDC: Maternal Diet and Breastfeeding",
    "summary": "Breastfeeding raises needs for iodine (290 mcg/day), choline (550 mg/day), B12, folate, A and D; CDC says a multivitamin 'maybe' needed and advises low-mercury, DHA-rich seafood."
   }
  ],
  "ingredientScience": [
   {
    "name": "Iron (ferrous bisglycinate, 16 mg)",
    "text": "Replaces iron lost in pregnancy and birth. A 2024 Cochrane review found oral iron may slightly reduce postpartum fatigue in women with iron-deficiency anaemia, though the evidence is uncertain.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39670550/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Iodine (150 mcg) and choline (120 mg)",
    "text": "Nutrients with higher needs during breastfeeding. CDC lists iodine 290 mcg and choline 550 mg daily during lactation and says diet alone may not meet them; this pack supplies part of each.",
    "citations": [
     {
      "url": "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html",
      "label": "cdc.gov"
     }
    ]
   },
   {
    "name": "Omega-3 DHA (250 mg) and EPA (100 mg)",
    "text": "Adds DHA, which passes into breast milk. CDC advises DHA-rich low-mercury seafood while breastfeeding; observational data show milk DHA is low when maternal intake is low.",
    "citations": [
     {
      "url": "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-silverette-cups": {
  "ingredientScience": [
   {
    "name": "925 sterling silver cup",
    "text": "Covers and protects sore or cracked nipples between feeds. One small randomised trial (40 women) found faster relief of nipple fissure pain at days 7 and 15 with a silver cap than standard care; NHS lists silver nipple cups as an option for cracked nipples between feeds.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25989381/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-spectra-baby-s1-plus-premier-rechargeable-double-electric-breast-pum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Cochrane 2016 (Methods of milk expression)",
    "summary": "systematic review of 41 trials (2,293 participants; 22 trials analysed); no clinically important differences in nipple pain, damage or milk contamination between expression methods; best method depends on the mother's purpose; small, heterogeneous trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/18843707/",
    "label": "Cochrane 2008 (Methods of milk expression)",
    "summary": "12 trials, 397 mothers analysed; an electric pump yielded more milk than hand expression over 2 days, and simultaneous (double) pumping took less time than sequential; small trials, poorly reported outcomes."
   }
  ],
  "ingredientScience": [
   {
    "name": "Electric double pumping (closed system)",
    "text": "Motorised suction with let-down and expression modes, pumping both breasts at once. FDA says breast pumps help maintain milk supply and relieve engorgement; in a Cochrane review, electric pumping yielded more milk than hand expression and double pumping took less time.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/18843707/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-willow-go-wearable-breast-pump": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27684560/",
    "label": "Cochrane 2016 (Methods of milk expression)",
    "summary": "systematic review of 41 trials (2,293 participants; 22 trials analysed); no clinically important differences in nipple pain, damage or milk contamination between expression methods; best method depends on the mother's purpose; small, heterogeneous trials."
   }
  ],
  "ingredientScience": [
   {
    "name": "Electric wearable pumping",
    "text": "In-bra motorised suction to express milk hands-free. FDA says breast pumps help maintain milk supply and relieve engorgement; no independent studies of Willow Go were found, and the brand's 'clinically proven' claims cite company data.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/consumer-products/breast-pumps",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-belly-bandit": {
  "warnings": [
   "Not for postpartum use; the brand recommends a postpartum wrap instead.",
   "The band is not meant to compress your belly; the brand says never to wear anything that compresses your belly while pregnant.",
   "Pelvic or back pain that makes it hard to move, turn in bed or climb stairs needs your midwife or GP, who may refer you to a physiotherapist (NHS: https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/pelvic-pain/)."
  ],
  "ingredientScience": [
   {
    "name": "Light maternity support band",
    "text": "Lifts and supports the bump to ease back and pelvic strain. Small trials found pelvic belts reduced pregnancy pelvic girdle pain with regular short use; NHS says a physiotherapist may recommend a pelvic support belt.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/28544276/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-belly-bandit-2-in-1-hip-bandit-maternity-belly-band-and-postpartum-h": {
  "ingredientScience": [
   {
    "name": "Elastic belly and hip support bands",
    "text": "Supports the bump in pregnancy and wraps the hips after birth. Small trials found pelvic belts reduced pregnancy pelvic girdle pain with regular short use; NHS says a physiotherapist may recommend a pelvic support belt.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/28544276/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-blisslets-cecilia-duo-acupressure-bracelets": {
  "ingredientScience": [
   {
    "name": "P6 (Neiguan) wrist acupressure bead",
    "text": "Presses the inner-wrist P6 point to ease nausea. A Cochrane review found limited evidence for P6 acupressure in pregnancy nausea, and NHS says there is some evidence wrist pressure may help.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/26348534/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bombas-women-s-everyday-compression-knee-high-socks-15-20mmhg": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26477632/",
    "label": "Cochrane 2015 (Interventions for varicose veins and leg oedema in pregnancy)",
    "summary": "7 trials, 326 women; one trial of 35 women found no significant difference in lower-leg volume with compression stockings vs rest; very small trials, so evidence for stockings is weak."
   }
  ],
  "ingredientScience": [
   {
    "name": "Graduated compression (15-20 mmHg)",
    "text": "Squeezes most at the ankle to help blood return up the leg and limit swelling. Yale Medicine calls compression stockings a standard treatment for venous disease, which is more common in pregnancy, but a Cochrane review found only one tiny trial on stockings for pregnancy leg swelling, with no clear benefit.",
    "citations": [
     {
      "url": "https://www.yalemedicine.org/news/blood-clots-varicose-veins-sore-legs-can-compression-socks-help",
      "label": "yalemedicine.org"
     }
    ]
   }
  ]
 },
 "p-cean-lymphatic-maternity-compression-romper": {
  "whoItsFor": [
   "Pregnant women who want a one-piece garment with leg compression and a non-compressive, expanding belly panel",
   "People on their feet a lot who like the feel of firm activewear",
   "Not the pick if you have a medical condition or concerns without talking to your doctor first (brand); sudden swelling in pregnancy needs a call to your midwife"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26477632/",
    "label": "Cochrane 2015 (Interventions for varicose veins and leg oedema in pregnancy)",
    "summary": "7 trials, 326 women; one trial of 35 women found no significant difference in lower-leg volume with compression stockings vs rest; very small trials, so evidence for stockings is weak."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/swollen-ankles-feet-and-fingers/",
    "label": "NHS: Swollen ankles, feet and fingers in pregnancy",
    "summary": "Rest with feet raised, avoid tight footwear, walk and do foot exercises; sudden swelling of face, hands or feet can signal pre-eclampsia and needs urgent contact with your midwife."
   },
   {
    "url": "https://www.yalemedicine.org/news/blood-clots-varicose-veins-sore-legs-can-compression-socks-help",
    "label": "Yale Medicine: Can compression socks help?",
    "summary": "Compression stockings are a standard treatment for venous disease, which is more common in pregnancy; avoid them with peripheral arterial disease and see a provider if they cause pain or bruising."
   }
  ],
  "ingredientScience": [
   {
    "name": "Graduated leg compression (brand: about 24 mmHg ankle to 16 mmHg hip on its leggings; romper level not stated)",
    "text": "Mild compression through the legs to limit swelling. A Cochrane review found only one tiny trial of compression stockings for pregnancy leg swelling, with no clear benefit; the brand's 'lymphatic' claims are not backed by studies on the page.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/26477632/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-comrad-knee-high-compression-socks-solid-nylon-15-20-mmhg": {
  "warnings": [
   "The brand page lists no warnings or contraindications.",
   "Avoid compression socks if you have peripheral arterial disease; check with a doctor if you have numb legs, are mostly bedbound, or the socks pinch, hurt or bruise (Yale Medicine: https://www.yalemedicine.org/news/blood-clots-varicose-veins-sore-legs-can-compression-socks-help).",
   "Sudden swelling of the face, hands or feet in pregnancy can be a sign of pre-eclampsia: call your midwife, GP or labour ward right away (NHS: https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/swollen-ankles-feet-and-fingers/)."
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26477632/",
    "label": "Cochrane 2015 (Interventions for varicose veins and leg oedema in pregnancy)",
    "summary": "7 trials, 326 women; one trial of 35 women found no significant difference in lower-leg volume with compression stockings vs rest; very small trials, so evidence for stockings is weak."
   }
  ],
  "ingredientScience": [
   {
    "name": "Graduated compression (15-20 mmHg)",
    "text": "Squeezes most at the ankle to help blood return up the leg and limit swelling. Yale Medicine calls compression stockings a standard treatment for venous disease, which is more common in pregnancy; a Cochrane review found only one tiny pregnancy trial, with no clear benefit for swelling.",
    "citations": [
     {
      "url": "https://www.yalemedicine.org/news/blood-clots-varicose-veins-sore-legs-can-compression-socks-help",
      "label": "yalemedicine.org"
     }
    ]
   }
  ]
 },
 "p-earth-mama-belly-butter": {
  "ingredientScience": [
   {
    "name": "Shea butter, olive oil and plant oils",
    "text": "Moisturise and soften dry, tight, itchy stretching skin. A review found cocoa butter and olive oil were not effective for preventing stretch marks, and a Cochrane review found no high-quality evidence for any cream; the benefit is moisturising only.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25255817/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-hatch-oil": {
  "warnings": [
   "The brand page lists no warnings.",
   "Contains sweet almond oil (from tree nuts) and grapefruit oil; if you have a nut allergy or sensitive skin, check with your clinician first.",
   "Severe itching in pregnancy, itching on the palms or soles, or itching that is worse at night can signal intrahepatic cholestasis of pregnancy: call your maternity unit (NHS: https://www.nhs.uk/pregnancy/related-conditions/complications/itching-and-intrahepatic-cholestasis/). NHS also suggests unperfumed moisturisers for itchy pregnancy skin.",
   "NHS says there is very little evidence that creams or oils prevent stretch marks (https://www.nhs.uk/conditions/stretch-marks/)."
  ],
  "ingredientScience": [
   {
    "name": "Plant oils (jojoba, argan, olive, sweet almond, rosehip) with calendula",
    "text": "Moisturise and soften dry, stretching skin. A Cochrane review found no high-quality evidence that any topical product prevents stretch marks, and a review found olive oil ineffective for prevention; the benefit is moisturising.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23152199/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-lansinoh-calming-bedtime-butter": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28788060/",
    "label": "Nutrients 2017",
    "summary": "narrative review of transdermal magnesium; concludes promotion of magnesium applied to the skin is scientifically unsupported, as studies showing meaningful absorption through skin are lacking; review, not a trial."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33655928/",
    "label": "Medicine (Baltimore) 2021",
    "summary": "systematic review and meta-analysis of 34 studies on aroma inhalation for sleep problems; overall moderate effect on sleep, largest for lavender; mixed study quality and inhaled aromatherapy, not scented creams."
   }
  ]
 },
 "p-medcline-therapeutic-body-pillow": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31193832/",
    "label": "EClinicalMedicine 2019",
    "summary": "individual participant data meta-analysis (851 late stillbirths, 2,257 controls); going to sleep on the back in late pregnancy was linked to higher odds of late stillbirth (aOR 2.63) vs left side; observational, about sleep position, not pillows."
   }
  ],
  "ingredientScience": [
   {
    "name": "Full-length body pillow for side sleeping",
    "text": "Supports hips, knees and upper body so side sleeping is comfortable. NHS advises sleeping on your side in late pregnancy with a pillow under the bump and between the legs; an IPD meta-analysis linked going to sleep on the back to higher late-stillbirth risk.",
    "citations": [
     {
      "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-29/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-momcozy-bumpease-ergonest-maternity-belly-band": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28544276/",
    "label": "J Clin Nurs 2017",
    "summary": "randomised trial of 46 pregnant women with pelvic girdle pain comparing two belt types; belt use reduced pain intensity and eased daily activities, with benefit only from regular short-period use; small, no no-belt control."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25885585/",
    "label": "BMC Pregnancy Childbirth 2015",
    "summary": "unblinded pilot RCT, 20 pregnant women with symphyseal pain, flexible vs rigid pelvic belt for 3 weeks; no difference in function, pain lower with the flexible belt (p=0.049), no adverse events; very small."
   }
  ],
  "ingredientScience": [
   {
    "name": "Maternity support belt with molded panel",
    "text": "Lifts the bump to take pressure off the lower back and pelvis. Small trials found pelvic belts reduced pregnancy pelvic girdle pain with regular short use; NHS says a physiotherapist may recommend a pelvic support belt.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/28544276/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-mosie-baby-kit-for-at-home-insemination": {
  "ingredientScience": [
   {
    "name": "Intravaginal insemination syringe and collection cup",
    "text": "Places semen in the vagina near the cervix without intercourse. openFDA lists the Mosie Baby Kit as 510(k) K231203, cleared 2023-11-29; observational studies in couples unable to have intercourse report many conceptions with home intravaginal insemination, but there are no randomised trials.",
    "citations": [
     {
      "url": "https://api.fda.gov/device/510k.json?search=applicant:mosie",
      "label": "api.fda.gov"
     }
    ]
   }
  ]
 },
 "p-perelel-prenatal-pack-1st-2nd-3rd-trimester": {
  "whoItsFor": [
   "Pregnant women from 0 to 40+ weeks who want a prenatal pack that changes by trimester",
   "First-trimester users with morning sickness (that pack adds ginger 300 mg and vitamin B6 25 mg)",
   "Not the pick if you have a fish allergy (the omega softgel contains anchovy and sardine), or if you take medicines or have a medical condition without checking with your doctor first"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
    "label": "Cochrane 2015 (Periconceptional oral folate for preventing birth defects)",
    "summary": "5 trials, 7,391 women; folic acid (alone or with other micronutrients) cut neural tube defects (RR 0.31, high certainty), with no clear effect on other birth defects; trials used folic acid, not methylfolate."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26348534/",
    "label": "Cochrane 2015 (Interventions for nausea and vomiting in early pregnancy)",
    "summary": "41 RCTs, 5,449 women; ginger may help but evidence was limited and inconsistent; trials of mixed quality."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/folic-acid/about/index.html",
    "label": "CDC: About Folic Acid",
    "summary": "Anyone who could become pregnant should get 400 mcg folic acid daily before and during early pregnancy; folic acid is the only folate form shown to prevent neural tube defects."
   },
   {
    "url": "https://www.nhs.uk/pregnancy/keeping-well/vitamins-supplements-and-nutrition/",
    "label": "NHS: Vitamins, supplements and nutrition in pregnancy",
    "summary": "Take folic acid 400 mcg until 12 weeks and vitamin D 10 mcg daily; avoid supplements with retinol vitamin A; iron is advised if blood iron is low."
   }
  ],
  "ingredientScience": [
   {
    "name": "Folate (methylfolate, 700-1,525 mcg DFE)",
    "text": "Supports early fetal neural tube development. Cochrane found folic acid cuts neural tube defects (RR 0.31, high certainty); CDC says folic acid is the only form shown to prevent them, so methylfolate lacks this direct evidence.",
    "citations": [
     {
      "url": "https://www.cdc.gov/folic-acid/about/index.html",
      "label": "cdc.gov"
     }
    ]
   },
   {
    "name": "Ginger 300 mg + vitamin B6 (1st trimester pack)",
    "text": "Eases morning sickness. A Cochrane review found ginger may help pregnancy nausea but evidence is limited and inconsistent; NHS says ginger may help.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/26348534/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Vitamin D 2,000 IU",
    "text": "Supports bone health. NHS recommends 10 mcg (400 IU) daily in pregnancy and not to exceed 100 mcg (4,000 IU); 2,000 IU is within that limit.",
    "citations": [
     {
      "url": "https://www.nhs.uk/pregnancy/keeping-well/vitamins-supplements-and-nutrition/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-serola-sacroiliac-belt": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28544276/",
    "label": "J Clin Nurs 2017",
    "summary": "randomised trial of 46 pregnant women with pelvic girdle pain comparing two belt types; belt use reduced pain intensity and eased daily activities, with benefit only from regular short-period use; small, no no-belt control."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25885585/",
    "label": "BMC Pregnancy Childbirth 2015",
    "summary": "unblinded pilot RCT, 20 pregnant women with symphyseal pain, flexible vs rigid pelvic belt for 3 weeks; no difference in function, pain lower with the flexible belt (p=0.049), no adverse events; very small."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sacroiliac (pelvic) compression belt",
    "text": "Light compression around the hips to stabilise the sacroiliac and pubic joints. Small trials found pelvic belts reduced pregnancy pelvic girdle pain; NHS says a physiotherapist may recommend a pelvic support belt.",
    "citations": [
     {
      "url": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/pelvic-pain/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-snoogle-pillow": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31193832/",
    "label": "EClinicalMedicine 2019",
    "summary": "individual participant data meta-analysis (851 late stillbirths, 2,257 controls); going to sleep on the back in late pregnancy was linked to higher odds of late stillbirth (aOR 2.63) vs left side; observational, about sleep position, not pillows."
   }
  ],
  "ingredientScience": [
   {
    "name": "C-shaped total body pillow (polyester fiber fill)",
    "text": "Supports back, hips, belly and knees for side sleeping. NHS advises sleeping on your side in late pregnancy with a pillow under the bump and between the legs; going to sleep on the back was linked to higher late-stillbirth risk in an IPD meta-analysis.",
    "citations": [
     {
      "url": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-29/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-dame-aer-suction-vibrator-controlled-air-pulse-clitoral-vibrator": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19453881/",
    "label": "J Sex Med 2009",
    "summary": "nationally representative US cross-sectional survey of 2,056 women aged 18-60; 52.5% had used a vibrator, users scored higher on most sexual function domains, and 71.5% never had side effects; observational, cannot show cause and effect."
   }
  ],
  "ingredientScience": [
   {
    "name": "Air-pulse clitoral stimulation (medical-grade silicone)",
    "text": "Seals around the clitoris and delivers rhythmic air pulses for arousal and orgasm. Mayo Clinic lists vibrators and air-pulsating clitoral devices as aids for people who have trouble reaching orgasm; survey data link vibrator use to better sexual function, without proving cause.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-dame-aloe-lube": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21143591/",
    "label": "J Sex Med 2011",
    "summary": "5-week double-blind daily diary study of 2,453 women assigned one of six water- or silicone-based lubricants; lubricant use was linked to higher sexual pleasure and satisfaction and rarely to genital symptoms, with fewer symptoms for water-based; not this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23574713/",
    "label": "J Sex Med 2013",
    "summary": "multicentre open-label RCT, 144 women with vaginal dryness; hyaluronic acid vaginal gel improved symptoms about as much as estriol cream (84% vs 89%, no significant difference); HA used as a dedicated gel, not as a lube additive."
   }
  ],
  "ingredientScience": [
   {
    "name": "Aloe-based water gel (aloe, hydroxyethylcellulose, xanthan)",
    "text": "Water-based lubricant that reduces friction during sex. Mayo Clinic names water- or silicone-based lubricants, used just before sex, as first-line non-hormonal options for painful, dry sex and advises avoiding glycerin; this formula has no glycerin.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   },
   {
    "name": "Sodium hyaluronate",
    "text": "Humectant that holds moisture. Dedicated hyaluronic acid vaginal gels eased dryness about as well as estriol cream in a 144-woman RCT; the amount in this lube is not stated.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23574713/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-dame-arc": {
  "ingredientScience": [
   {
    "name": "Medical-grade silicone vibrator",
    "text": "Curved, body-safe vibrator for internal (G-spot) and external stimulation. Mayo Clinic lists vibrators as devices that may help people reach orgasm; a national survey linked vibrator use to higher sexual function scores with few side effects, without proving cause.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-dame-eva-wearable-vibrator": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19453881/",
    "label": "Herbenick 2009, J Sex Med",
    "summary": "nationally representative US internet survey of 2,056 women aged 18-60; 52.5% had used a vibrator, and users scored higher on most sexual function domains with few side effects; cross-sectional, so it cannot show the vibrator caused the difference."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38668760/",
    "label": "2024, Int Urogynecol J",
    "summary": "prospective pilot of vibrator use in urogynecology patients, 79 enrolled and 53 followed to 3 months; sexual function improved and pain and depression scores fell; small, no control group, preliminary."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hands-free clitoral vibration (medical-grade silicone)",
    "text": "Wearable vibrator that stays on the clitoris during partnered sex. Mayo Clinic says devices such as vibrators help with orgasm by increasing blood flow to the clitoris; a national survey linked vibrator use to higher sexual function scores with few side effects, without proving cause.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-good-clean-love-almost-naked-organic-personal-lubricant": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21143591/",
    "label": "Herbenick 2010, J Sex Med",
    "summary": "5-week double-blind daily diary study, 2,453 women randomly assigned one of six water- or silicone-based lubricants; lubricant use was linked to higher sexual pleasure and satisfaction and rarely to genital symptoms, with fewer symptoms for water-based; not this product."
   },
   {
    "url": "https://doi.org/10.1080/26410397.2022.2044198",
    "label": "2022, Sexual and Reproductive Health Matters",
    "summary": "systematic review (7 effectiveness studies, 21 preference studies); two RCTs linked lubricant use to better female sexual well-being (moderate certainty), while evidence for dryness and painful sex was low to very low certainty."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29854584/",
    "label": "2017, Toxicology Reports",
    "summary": "in vitro 3D vaginal tissue model; strongly hyperosmolal lubricants (over 1,500 mOsm/kg) damaged the epithelial barrier while iso- or hypo-osmolal products (under 400) did not; lab study only."
   }
  ],
  "ingredientScience": [
   {
    "name": "Organic aloe leaf juice gel (with xanthan gum and agar)",
    "text": "Water-based lubricant that reduces friction during sex. Mayo Clinic says water- or silicone-based lubricants used right before sex reduce discomfort and friction from dryness, and advises choosing ones without glycerin; this formula is glycerin-free.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   },
   {
    "name": "Lactic acid blend (pH 4.0-4.4, osmolality 250-400 mOsm/kg)",
    "text": "Keeps the gel near vaginal pH and iso-osmolar. In a lab vaginal-tissue model, iso- or hypo-osmolal lubricants (under 400 mOsm/kg) did not damage the epithelial barrier, unlike strongly hyperosmolal ones; lab data only.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29854584/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-joylux-lets-spin": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
    "label": "Mayo Clinic: Vaginal atrophy, diagnosis and treatment",
    "summary": "Water- or silicone-based lubricants used before sex reduce friction and discomfort; moisturizers last longer; avoid glycerin or warming ingredients if sensitive."
   },
   {
    "url": "https://www.nhs.uk/symptoms/vaginal-dryness/",
    "label": "NHS: Vaginal dryness",
    "summary": "Use water-based lubricants before sex and vaginal moisturizers for dryness; see a GP if self-care has not helped after a few weeks or there is bleeding."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15500-vaginal-atrophy",
    "label": "Cleveland Clinic: Vaginal atrophy",
    "summary": "Lubricants during sex reduce friction and pain; regular sexual activity increases blood flow to vaginal tissue; moisturizers are used every 1-3 days."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant that holds water on tissue. In a 144-woman open-label RCT, a dedicated hyaluronic acid vaginal gel eased dryness about as well as estriol cream; the amount in this lubricant is not stated.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/23574713/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Water-based gel (hydroxyethylcellulose, xanthan gum, aloe)",
    "text": "Lubricant base that reduces friction during sex. Mayo Clinic says water-based lubricants used right before sex reduce discomfort and friction from vaginal dryness.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-kindra-v-arousal-gel": {
  "ingredientScience": [
   {
    "name": "Zanthoxylum bungeanum (Sichuan pepper) extract and peppermint oil",
    "text": "Create the warming, tingling sensation. No study on these ingredients for arousal was found; Mayo Clinic advises people with sensitive or dry vaginal tissue to avoid lubricants with warming ingredients, which can irritate.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   },
   {
    "name": "Dimethicone and dimethiconol",
    "text": "Silicone slip agents in the gel base. Mayo Clinic lists silicone-based lubricants as a way to reduce friction during sex; Kindra says this gel is not a replacement for lubricant.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-lelo-sona": {
  "ingredientScience": [
   {
    "name": "Sonic clitoral stimulation (body-safe silicone)",
    "text": "Sonic pulses around the clitoris for arousal and orgasm. Mayo Clinic names vibrators and air-pulse or suction clitoral devices as aids that may help with orgasm; survey data link vibrator use to better sexual function without proving cause.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-maude-vibe": {
  "warnings": [
   "Use water-based lubricant only: maude says silicone or oil-based lubricants will degrade the silicone.",
   "Do not charge for longer than 3 hours; water-resistant, so do not fully submerge.",
   "Sold as an adult novelty, not for medical use; keep out of reach of children.",
   "If sex is often painful, see a clinician, since pain usually has a treatable cause (Mayo Clinic: https://www.mayoclinic.org/diseases-conditions/painful-intercourse/symptoms-causes/syc-20375967)."
  ],
  "ingredientScience": [
   {
    "name": "External vibration (platinum-grade silicone)",
    "text": "Three-speed external vibrator for arousal and orgasm. Mayo Clinic says devices such as vibrators help with orgasm by increasing blood flow to the clitoris; a national survey linked vibrator use to higher sexual function scores with few side effects, without proving cause.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-milli-vaginal-dilator": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.sxmr.2019.11.005",
    "label": "2020, Sexual Medicine Reviews",
    "summary": "narrative review of 29 dilator papers plus survey data from over 1,000 Milli users (335 followed 3 months); found no standardized, proven dilation protocol and most users bought dilators without clinician guidance; calls for larger studies."
   },
   {
    "url": "https://doi.org/10.1093/jsxmed/qdag063.157",
    "label": "2026, J Sex Med (conference abstract)",
    "summary": "industry-sponsored web-based observational study of the Milli dilator, 74 enrolled and 63 completed 6 months; more use correlated with better pain, anxiety and sexual function scores; no control group."
   }
  ],
  "ingredientScience": [
   {
    "name": "Patient-controlled expanding dilator",
    "text": "Gradually stretches vaginal tissue and helps the body get used to penetration. Cleveland Clinic describes dilator therapy as a home treatment for vaginismus, and Mayo Clinic says dilators stretch vaginal tissues and muscles and can be taught by a pelvic floor physical therapist.",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/diseases/15723-vaginismus",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-mystery-vibe": {
  "ingredientScience": [
   {
    "name": "Six-motor bendable vibrator (body-safe silicone)",
    "text": "Flexible vibrator for internal or external stimulation. Mayo Clinic says devices such as vibrators help with orgasm by increasing blood flow to the clitoris; a national survey linked vibrator use to higher sexual function scores with few side effects, without proving cause.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-oboo-boom": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15500-vaginal-atrophy",
    "label": "Cleveland Clinic: Vaginal atrophy",
    "summary": "Lubricants during sex reduce friction and pain; regular sexual activity increases blood flow to vaginal tissue; moisturizers are used every 1-3 days."
   }
  ]
 },
 "p-oboo-groove": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15500-vaginal-atrophy",
    "label": "Cleveland Clinic: Vaginal atrophy",
    "summary": "Lubricants during sex reduce friction and pain; regular sexual activity increases blood flow to vaginal tissue; moisturizers are used every 1-3 days."
   }
  ]
 },
 "p-oboo-moon": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   }
  ]
 },
 "p-oboo-nook": {
  "warnings": [
   "The brand lists no safety warnings; it says Nook is for external use and not a fit for deep internal stimulation.",
   "Pair with a water-based lubricant; clean with warm water and mild soap; start on the lowest mode.",
   "If sex is often painful or you have bleeding, see a clinician (Mayo Clinic: https://www.mayoclinic.org/diseases-conditions/painful-intercourse/symptoms-causes/syc-20375967)."
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428",
    "label": "Mayo Clinic: Anorgasmia, diagnosis and treatment",
    "summary": "Names vibrators and air-pulse or suction clitoral devices as sexual enhancement devices that may help with orgasm, suggesting trying them alone first."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   }
  ]
 },
 "p-oboo-oooh": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428",
    "label": "Mayo Clinic: Anorgasmia, diagnosis and treatment",
    "summary": "Names vibrators and air-pulse or suction clitoral devices as sexual enhancement devices that may help with orgasm, suggesting trying them alone first."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   }
  ]
 },
 "p-oboo-shoop": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15500-vaginal-atrophy",
    "label": "Cleveland Clinic: Vaginal atrophy",
    "summary": "Lubricants during sex reduce friction and pain; regular sexual activity increases blood flow to vaginal tissue; moisturizers are used every 1-3 days."
   }
  ]
 },
 "p-oboo-smooch": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428",
    "label": "Mayo Clinic: Anorgasmia, diagnosis and treatment",
    "summary": "Names vibrators and air-pulse or suction clitoral devices as sexual enhancement devices that may help with orgasm, suggesting trying them alone first."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   }
  ]
 },
 "p-oboo-woo": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428",
    "label": "Mayo Clinic: Anorgasmia, diagnosis and treatment",
    "summary": "Names vibrators and air-pulse or suction clitoral devices as sexual enhancement devices that may help with orgasm, suggesting trying them alone first."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   }
  ]
 },
 "p-oboo-woosh-warming-wand": {
  "warnings": [
   "The brand page lists no warnings, materials or warming temperature; check the packaging instructions.",
   "Use with a water-based lubricant; wash with warm soapy water before and after use.",
   "Warmth and arousal do not treat vaginal dryness; if dryness or pain lasts a few weeks or there is bleeding after sex, see a clinician (NHS: https://www.nhs.uk/symptoms/vaginal-dryness/)."
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
    "label": "Mayo Clinic: Female sexual dysfunction, diagnosis and treatment",
    "summary": "Lists nonmedical options; says vibrators help with orgasm by increasing blood flow to the clitoris and a lubricant may help if dryness or pain is a problem."
   },
   {
    "url": "https://menopause.org/patient-education/menopause-topics/sexual-health",
    "label": "The Menopause Society: Sexual health",
    "summary": "Says regular sexual activity after menopause supports vaginal health by stimulating blood flow, and lubricants and moisturizers help dryness."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15500-vaginal-atrophy",
    "label": "Cleveland Clinic: Vaginal atrophy",
    "summary": "Lubricants during sex reduce friction and pain; regular sexual activity increases blood flow to vaginal tissue; moisturizers are used every 1-3 days."
   }
  ]
 },
 "p-ohnut-depth-limiting-rings": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39220343/",
    "label": "2024, Sexual Medicine",
    "summary": "pilot open-label RCT, 31 couples with endometriosis-associated deep dyspareunia, Ohnut vs waitlist; the device was acceptable (mean index 0.83) and deep pain scores were lower with it (P=.012); small, unblinded, authors call for larger trials."
   }
  ],
  "ingredientScience": [
   {
    "name": "Stackable depth-limiting rings (body-safe polymer)",
    "text": "Worn at the base of a penis or toy to limit how deep penetration goes. In a 31-couple pilot RCT in endometriosis-related deep dyspareunia, using Ohnut lowered deep pain scores versus waitlist; Mayo Clinic notes deep pain during sex is often linked to conditions such as endometriosis that need their own care.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39220343/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-slippery-stuff-paraben-free-gel-personal-lubricant-water-soluble": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21143591/",
    "label": "Herbenick 2010, J Sex Med",
    "summary": "5-week double-blind daily diary study, 2,453 women randomly assigned one of six water- or silicone-based lubricants; lubricant use was linked to higher sexual pleasure and satisfaction and rarely to genital symptoms, with fewer symptoms for water-based; not this product."
   },
   {
    "url": "https://doi.org/10.1080/26410397.2022.2044198",
    "label": "2022, Sexual and Reproductive Health Matters",
    "summary": "systematic review (7 effectiveness studies, 21 preference studies); two RCTs linked lubricant use to better female sexual well-being (moderate certainty), while evidence for dryness and painful sex was low to very low certainty."
   }
  ],
  "ingredientScience": [
   {
    "name": "Water gel (sodium carbomer, polyoxyethylene)",
    "text": "Water-based lubricant that reduces friction during sex. Mayo Clinic says water- or silicone-based lubricants used right before sex reduce discomfort and friction from dryness, and suggests avoiding glycerin if sensitive; this formula is glycerin-free.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-sliquid-naturals-h2o": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21143591/",
    "label": "Herbenick 2010, J Sex Med",
    "summary": "5-week double-blind daily diary study, 2,453 women randomly assigned one of six water- or silicone-based lubricants; lubricant use was linked to higher sexual pleasure and satisfaction and rarely to genital symptoms, with fewer symptoms for water-based; not this product."
   },
   {
    "url": "https://doi.org/10.1080/26410397.2022.2044198",
    "label": "2022, Sexual and Reproductive Health Matters",
    "summary": "systematic review (7 effectiveness studies, 21 preference studies); two RCTs linked lubricant use to better female sexual well-being (moderate certainty), while evidence for dryness and painful sex was low to very low certainty."
   }
  ],
  "ingredientScience": [
   {
    "name": "Plant cellulose and guar water gel (pH 4.0-4.4)",
    "text": "Water-based lubricant that reduces friction during sex. Mayo Clinic says water- or silicone-based lubricants used right before sex reduce discomfort and friction from dryness, and suggests avoiding glycerin if sensitive; this formula is glycerin-free.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-sliquid-silk-hybrid-lubricant": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21143591/",
    "label": "Herbenick 2010, J Sex Med",
    "summary": "5-week double-blind daily diary study, 2,453 women randomly assigned one of six water- or silicone-based lubricants; lubricant use was linked to higher sexual pleasure and satisfaction and rarely to genital symptoms, with fewer symptoms for water-based; not this product."
   },
   {
    "url": "https://doi.org/10.1080/26410397.2022.2044198",
    "label": "2022, Sexual and Reproductive Health Matters",
    "summary": "systematic review (7 effectiveness studies, 21 preference studies); two RCTs linked lubricant use to better female sexual well-being (moderate certainty), while evidence for dryness and painful sex was low to very low certainty."
   }
  ],
  "ingredientScience": [
   {
    "name": "Water base with dimethicone (hybrid)",
    "text": "Lubricant that reduces friction and lasts longer than plain water-based gel. Mayo Clinic says water- or silicone-based lubricants used right before sex reduce discomfort and friction from dryness; in a 2,453-woman diary study, water-based lubes were linked to fewer genital symptoms than silicone-based.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-tabu-golden-hour-kit-probable-match-brand-faq-also-calls-it-tabu-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21143591/",
    "label": "Herbenick 2010, J Sex Med",
    "summary": "5-week double-blind daily diary study, 2,453 women randomly assigned one of six water- or silicone-based lubricants; lubricant use was linked to higher sexual pleasure and satisfaction and rarely to genital symptoms, with fewer symptoms for water-based; not this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23574713/",
    "label": "2013, J Sex Med",
    "summary": "multicentre open-label RCT, 144 women with vaginal dryness; a hyaluronic acid vaginal gel improved dryness about as much as estriol cream (84% vs 89%, no significant difference); a dedicated HA gel, not a lubricant."
   },
   {
    "url": "https://doi.org/10.1016/j.sxmr.2019.11.005",
    "label": "2020, Sexual Medicine Reviews",
    "summary": "narrative review of 29 dilator papers plus survey data from over 1,000 Milli users (335 followed 3 months); found no standardized, proven dilation protocol and most users bought dilators without clinician guidance; calls for larger studies."
   }
  ],
  "ingredientScience": [
   {
    "name": "Nuri heated silicone wand (dilator-style)",
    "text": "Gentle insertion and stretching to get used to penetration. Mayo Clinic says dilators stretch vaginal tissue and muscles and can be bought without a prescription, ideally with a pelvic floor therapist's guidance; Nuri itself is not FDA-cleared as a dilator.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   },
   {
    "name": "Aureum water-based lubricant with hyaluronic acid and aloe",
    "text": "Reduces friction during sex and insertion. Water-based lubricants reduce friction and discomfort from dryness (Mayo Clinic); dedicated HA vaginal gels eased dryness in an RCT, but the amount here is not stated.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-uberlube": {
  "ingredientScience": [
   {
    "name": "Dimethicone, dimethiconol, cyclomethicone (silicone)",
    "text": "Long-lasting silicone lubricant that reduces friction. Mayo Clinic lists silicone-based lubricants, used before sex, for discomfort and friction from vaginal dryness; a large diary study linked lubricant use to more pleasure, though silicone lubes had slightly more genital symptoms than water-based.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-womaness-gold-vibes-silicone-bullet-vibrator": {
  "howToUse": {
   "intro": "Womaness gives these steps on its product page.",
   "steps": [
    "Charge with the USB cable and magnetic connector (about 60 minutes for up to 60 minutes of use).",
    "Optionally apply a dab of water-based lubricant or a vaginal moisturizer.",
    "Press and hold the base button for 3 seconds to turn it on or off, and press again to cycle settings.",
    "Use with or without the removable silicone sleeve.",
    "Clean the sleeve with toy-safe soap and warm water and the vibrator with a toy cleaner or wipe, then air dry; it is splashproof, not waterproof."
   ],
   "sourceUrl": "https://womaness.com/products/gold-vibes",
   "sourceLabel": "womaness.com"
  },
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19453881/",
    "label": "Herbenick 2009, J Sex Med",
    "summary": "nationally representative US internet survey of 2,056 women aged 18-60; 52.5% had used a vibrator, and users scored higher on most sexual function domains with few side effects; cross-sectional, so it cannot show the vibrator caused the difference."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38668760/",
    "label": "2024, Int Urogynecol J",
    "summary": "prospective pilot of vibrator use in urogynecology patients, 79 enrolled and 53 followed to 3 months; sexual function improved and pain and depression scores fell; small, no control group, preliminary."
   }
  ],
  "ingredientScience": [
   {
    "name": "External vibration (silicone bullet)",
    "text": "Small bullet vibrator for arousal and orgasm. Mayo Clinic says devices such as vibrators help with orgasm by increasing blood flow to the clitoris; a national survey linked vibrator use to higher sexual function scores with few side effects, without proving cause.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-bonafide-silvessa-skin-serum-hydrating-daily-face-serum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16029679/",
    "label": "Bissett 2005, Dermatol Surg",
    "summary": "double-blind split-face RCT, 50 women with photoaging, 5% niacinamide vs vehicle for 12 weeks; niacinamide reduced fine lines, spots and blotchiness and improved elasticity; a different product at a known 5% dose."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/18492135/",
    "label": "Bissett 2004, Int J Cosmet Sci",
    "summary": "12-week double-blind split-face RCT, 50 women aged 40-60, 5% niacinamide moisturizer vs control; improved fine lines, spots, texture, redness and yellowing; different product."
   }
  ]
 },
 "p-bushbalm-ingrown-hair-oil-nude": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31354326/",
    "label": "2019, Clin Cosmet Investig Dermatol",
    "summary": "review of pseudofolliculitis (razor bumps and ingrown hairs from shaving); stopping shaving and releasing involved hairs usually resolves it; no trials of oils are described."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/17314442/",
    "label": "2007, Indian J Dermatol Venereol Leprol",
    "summary": "double-blind RCT, 60 people with mild to moderate acne, 5% tea tree oil gel vs placebo for 45 days; tea tree gel improved lesion counts and severity more than placebo; acne, not ingrown hairs, and a higher tea tree dose than an oil blend may contain."
   }
  ]
 },
 "p-caudalie-vinopure-acne-serum-to-treat-and-prevent-blemishes": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33034949/",
    "label": "2020, J Evid Based Med (abridged Cochrane review)",
    "summary": "49 RCTs, 3,880 people, topical azelaic acid, salicylic acid, nicotinamide and others for acne; salicylic acid showed little or no difference in global improvement versus the comparators studied; evidence moderate to very low quality, side effects mild."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19439881/",
    "label": "2009, Indian J Dermatol Venereol Leprol",
    "summary": "single-blind RCT, 42 women aged 15-25, 12 weeks; clindamycin plus 2% salicylic acid cut acne severity about 82% vs about 38% for clindamycin alone; small, combination with an antibiotic."
   }
  ]
 },
 "p-cerave-acne-control-gel-with-aha-and-bha": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33034949/",
    "label": "2020, J Evid Based Med (abridged Cochrane review)",
    "summary": "49 RCTs, 3,880 people, topical azelaic acid, salicylic acid, nicotinamide and others for acne; salicylic acid showed little or no difference in global improvement versus the comparators studied; evidence moderate to very low quality, side effects mild."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19439881/",
    "label": "2009, Indian J Dermatol Venereol Leprol",
    "summary": "single-blind RCT, 42 women aged 15-25, 12 weeks; clindamycin plus 2% salicylic acid cut acne severity about 82% vs about 38% for clindamycin alone; small, combination with an antibiotic."
   }
  ]
 },
 "p-clinique-acne-solutionstm-clinical-clearing-gel-page-title-acne-solu": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33034949/",
    "label": "2020, J Evid Based Med (abridged Cochrane review)",
    "summary": "49 RCTs, 3,880 people, topical azelaic acid, salicylic acid, nicotinamide and others for acne; salicylic acid showed little or no difference in global improvement versus the comparators studied; evidence moderate to very low quality, side effects mild."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19439881/",
    "label": "2009, Indian J Dermatol Venereol Leprol",
    "summary": "single-blind RCT, 42 women aged 15-25, 12 weeks; clindamycin plus 2% salicylic acid cut acne severity about 82% vs about 38% for clindamycin alone; small, combination with an antibiotic."
   }
  ],
  "ingredientScience": [
   {
    "name": "Salicylic acid (strength not shown on brand page)",
    "text": "Unclogs pores and exfoliates. AAD says salicylic acid opens clogged pores and is effective for whiteheads and pimples; a Cochrane review found little or no difference versus other topical comparators, on low-quality evidence.",
    "citations": [
     {
      "url": "https://www.aad.org/public/diseases/acne/derm-treat/treat",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-dermala-oat-so-sweet-daily-moisturizer-probiotic-acne-facial-moistur": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/7657446/",
    "label": "Shalita 1995, Int J Dermatol",
    "summary": "double-blind RCT, 76 people with inflammatory acne, 4% nicotinamide gel vs 1% clindamycin gel for 8 weeks; results were comparable (82% vs 68% improved); dedicated 4% gel, not a moisturizer."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23786503/",
    "label": "2013, Int J Dermatol",
    "summary": "double-blind RCT, 80 people with moderate inflammatory acne, 4% nicotinamide vs 1% clindamycin gel for 8 weeks; both reduced acne grade with no significant difference; dedicated gel."
   }
  ],
  "ingredientScience": [
   {
    "name": "Niacinamide (concentration not stated)",
    "text": "Calms inflammation and supports the skin barrier. Dedicated 4% nicotinamide gels matched 1% clindamycin gel for inflammatory acne in two double-blind RCTs (76 and 80 people); the amount in this moisturizer is unknown.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/7657446/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-dermalogica-sound-sleep-cocoon-night-gel-cream": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.aimed.2026.100716",
    "label": "2026, Adv Integr Med",
    "summary": "systematic review and meta-analysis of 35 RCTs; lavender aromatherapy by inhalation or massage improved sleep quality scores vs placebo or usual care, but certainty was low and trials varied widely; not a face cream."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39654196/",
    "label": "2024, Medicine",
    "summary": "meta-analysis of RCTs in older adults; aromatherapy improved sleep quality (SMD -1.02), with larger effects for lavender alone; trial count and bias details not given in the abstract."
   }
  ]
 },
 "p-differin-10-benzoyl-peroxide-spot-treatment": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33825196/",
    "label": "2021, Br J Dermatol",
    "summary": "systematic review and network meta-analysis of 40 RCTs (18,089 people) of topical treatments for mild to moderate acne; benzoyl peroxide combined with adapalene or clindamycin ranked more effective than single agents; low confidence in the evidence."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35789996/",
    "label": "2022, Br J Dermatol",
    "summary": "network meta-analysis of about 179 RCTs (about 35,000 people); for mild to moderate acne, a topical retinoid plus benzoyl peroxide ranked among the most effective options; evidence moderate to very low certainty."
   }
  ]
 },
 "p-differin-adapalene-gel": {
  "whoItsFor": [
   "Adults and teens 12 and older with acne (Drug Facts: for the treatment of acne)",
   "People who want a retinoid without a prescription to clear clogged pores",
   "Not the pick if your child is under 12 (ask a doctor) or your skin is already very irritated: the label says using more than directed only worsens irritation"
  ],
  "howToUse": {
   "intro": "From the Drug Facts label (adults and children 12 and older).",
   "steps": [
    "Use once daily.",
    "Clean the skin gently and pat dry before applying.",
    "Cover the entire affected area with a thin layer.",
    "Do not apply more than directed: it will not work faster and may worsen irritation."
   ],
   "sourceUrl": "https://www.target.com/p/differin-adapalene-gel-with-pump-1-6oz/-/A-76545052",
   "sourceLabel": "target.com"
  },
  "ingredientScience": [
   {
    "name": "Adapalene 0.1%",
    "text": "Non-prescription topical retinoid that clears clogged pores. AAD says retinoids work to clear pores and adapalene is sold without a prescription; a network meta-analysis of 40 RCTs ranked adapalene combined with benzoyl peroxide among the more effective topical options.",
    "citations": [
     {
      "url": "https://www.aad.org/public/diseases/acne/derm-treat/treat",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-dr-dennis-gross-drx-spectralite-faceware-pro-3-minute-led-device": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27670126/",
    "label": "2016, Cochrane Database Syst Rev",
    "summary": "71 RCTs, 4,211 people, light therapies for acne; most comparisons showed no clinically significant effect and evidence was mostly low or very low certainty; mostly clinic light or photodynamic therapy, not this home mask."
   }
  ],
  "ingredientScience": [
   {
    "name": "Blue light (415 nm) with red (630 nm), amber and near-infrared LEDs",
    "text": "Blue light targets acne bacteria; red light is marketed for lines and tone. A Cochrane review of 71 trials found light therapies mostly had no clinically significant effect on acne, with low or very low certainty; AAD says light therapy may be part of a plan for mild to moderate acne.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/27670126/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-fur-ingrown-concentrate": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31354326/",
    "label": "2019, Clin Cosmet Investig Dermatol",
    "summary": "review of pseudofolliculitis (razor bumps and ingrown hairs from shaving); stopping shaving and releasing involved hairs usually resolves it; no trials of oils are described."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/17314442/",
    "label": "2007, Indian J Dermatol Venereol Leprol",
    "summary": "double-blind RCT, 60 people with mild to moderate acne, 5% tea tree oil gel vs placebo for 45 days; tea tree gel improved lesion counts and severity more than placebo; acne, not ingrown hairs, and a higher tea tree dose than an oil blend may contain."
   }
  ]
 },
 "p-fur-oil": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31354326/",
    "label": "2019, Clin Cosmet Investig Dermatol",
    "summary": "review of pseudofolliculitis (razor bumps and ingrown hairs from shaving); stopping shaving and releasing involved hairs usually resolves it; no trials of oils are described."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/17314442/",
    "label": "2007, Indian J Dermatol Venereol Leprol",
    "summary": "double-blind RCT, 60 people with mild to moderate acne, 5% tea tree oil gel vs placebo for 45 days; tea tree gel improved lesion counts and severity more than placebo; acne, not ingrown hairs, and a higher tea tree dose than an oil blend may contain."
   }
  ]
 },
 "p-hero-mighty-cleanser": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; azelaic acid was probably less effective than benzoyl peroxide (RR 0.82) and similar to tretinoin, while salicylic acid comparisons were low or very low quality; side effects mostly mild."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
    "label": "AAD: Adult acne treatment dermatologists recommend",
    "summary": "For mild to moderate adult acne, AAD names OTC adapalene, azelaic acid, benzoyl peroxide (start at 2.5%) and salicylic acid, applied thinly to all acne-prone skin; give one product 6 to 8 weeks and see a dermatologist if not clear in a few months."
   },
   {
    "url": "https://www.aad.org/public/skin-hair-nails/skin-care/face-washing-101",
    "label": "AAD: Face washing 101",
    "summary": "Use a mild, non-abrasive, alcohol-free cleanser with fingertips and lukewarm water, wash no more than twice a day and after sweating, and moisturize if skin is dry."
   },
   {
    "url": "https://medlineplus.gov/ency/patientinstructions/000750.htm",
    "label": "MedlinePlus: Acne self-care",
    "summary": "Cleanse gently once or twice a day, remove makeup before bed, do not squeeze or pick pimples (risk of infection and scarring), use noncomedogenic products, and look for OTC benzoyl peroxide, adapalene or salicylic acid."
   }
  ]
 },
 "p-hero-mighty-patch-original": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16688374/",
    "label": "Chao 2006, J Cosmet Sci",
    "summary": "pilot double-blind RCT, 20 people with mild to moderate acne, hydrocolloid acne dressing vs skin tape for up to a week; the dressing reduced inflammation and redness more; tiny, short pilot with a different (3M) dressing."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40004874/",
    "label": "Nguyen 2025, J Clin Med",
    "summary": "narrative review of hydrocolloids in dermatology; they keep wounds moist and absorb fluid, early reports suggest a role in acne, but acne studies are few and more trials are needed."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://medlineplus.gov/ency/patientinstructions/000750.htm",
    "label": "MedlinePlus: Acne self-care",
    "summary": "Cleanse gently once or twice a day, remove makeup before bed, do not squeeze or pick pimples (risk of infection and scarring), use noncomedogenic products, and look for OTC benzoyl peroxide, adapalene or salicylic acid."
   },
   {
    "url": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
    "label": "AAD: Adult acne treatment dermatologists recommend",
    "summary": "For mild to moderate adult acne, AAD names OTC adapalene, azelaic acid, benzoyl peroxide (start at 2.5%) and salicylic acid, applied thinly to all acne-prone skin; give one product 6 to 8 weeks and see a dermatologist if not clear in a few months."
   }
  ]
 },
 "p-hero-pimple-correct": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
    "label": "AAD: Adult acne treatment dermatologists recommend",
    "summary": "For mild to moderate adult acne, AAD names OTC adapalene, azelaic acid, benzoyl peroxide (start at 2.5%) and salicylic acid, applied thinly to all acne-prone skin; give one product 6 to 8 weeks and see a dermatologist if not clear in a few months."
   },
   {
    "url": "https://medlineplus.gov/ency/patientinstructions/000750.htm",
    "label": "MedlinePlus: Acne self-care",
    "summary": "Cleanse gently once or twice a day, remove makeup before bed, do not squeeze or pick pimples (risk of infection and scarring), use noncomedogenic products, and look for OTC benzoyl peroxide, adapalene or salicylic acid."
   }
  ]
 },
 "p-kiero-airy-sun-stick-spf50": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/skin-hair-nails/skin-care/sunscreen/choosing-the-right-sunscreen",
    "label": "AAD: How to select a sunscreen",
    "summary": "AAD recommends a broad-spectrum sunscreen with SPF 30 or higher, and water resistance for wet or sweaty skin."
   },
   {
    "url": "https://www.aad.org/public/diseases/skin-cancer/prevent/sunscreen-apply",
    "label": "AAD: How to apply sunscreen",
    "summary": "Use at least a teaspoon for the face, apply about 15 minutes before going out, and reapply every two hours and after swimming or sweating."
   }
  ]
 },
 "p-kiero-balance-toner-pads": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/skin-hair-nails/skin-care/exfoliation",
    "label": "AAD: How to safely exfoliate at home",
    "summary": "Dry, sensitive or acne-prone skin may do better with a mild chemical exfoliant than scrubbing; over-exfoliating or combining with retinoids or benzoyl peroxide can cause redness, dryness, breakouts or dark spots."
   },
   {
    "url": "https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids",
    "label": "FDA: Alpha hydroxy acids",
    "summary": "AHAs such as glycolic acid raised sensitivity to UV reddening by about 18% in FDA studies; use sunscreen and limit sun during use and for a week after."
   }
  ]
 },
 "p-kiero-comfort-cleansing-balm": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/14728695/",
    "label": "2004, Dermatol Ther",
    "summary": "review of how cleansers affect the skin barrier; harsh surfactants and high pH strip proteins and lipids and cause dryness and irritation, while mild or lipid-replenishing cleansers do less harm; no product trial or numbers."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/skin-hair-nails/skin-care/face-washing-101",
    "label": "AAD: Face washing 101",
    "summary": "Use a mild, non-abrasive, alcohol-free cleanser with fingertips and lukewarm water, wash no more than twice a day and after sweating, and moisturize if skin is dry."
   },
   {
    "url": "https://medlineplus.gov/ency/patientinstructions/000750.htm",
    "label": "MedlinePlus: Acne self-care",
    "summary": "Cleanse gently once or twice a day, remove makeup before bed, do not squeeze or pick pimples (risk of infection and scarring), use noncomedogenic products, and look for OTC benzoyl peroxide, adapalene or salicylic acid."
   }
  ]
 },
 "p-kiero-essential-boost-serum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16029679/",
    "label": "Bissett 2005, Dermatol Surg",
    "summary": "double-blind split-face RCT, 50 women with photoaging, 5% niacinamide vs vehicle twice daily for 12 weeks; improved fine lines, spots, blotchiness, yellowing and elasticity; different product at a known 5% dose."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/18492135/",
    "label": "Bissett 2004, Int J Cosmet Sci",
    "summary": "double-blind split-face RCT, 50 women aged 40-60, 5% niacinamide moisturizer vs same moisturizer without it for 12 weeks; improved fine lines, spots, texture, red blotchiness and sallowness; different product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35833366/",
    "label": "Robinson 2022, J Cosmet Dermatol",
    "summary": "open-label multicenter study of one hyaluronic acid serum over 8 weeks; skin hydration and investigator grades for fine lines, texture and dryness improved; no control group, maker-affiliated authors, different product."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
    "label": "AAD: Dermatologists' tips to relieve dry skin",
    "summary": "Use a gentle, fragrance-free cleanser, moisturize while skin is damp, and choose creams with ingredients such as glycerin, hyaluronic acid, dimethicone or shea butter; see a dermatologist if dryness persists."
   }
  ]
 },
 "p-kiero-moisturizing-barrier-cream": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
    "label": "AAD: Dermatologists' tips to relieve dry skin",
    "summary": "Use a gentle, fragrance-free cleanser, moisturize while skin is damp, and choose creams with ingredients such as glycerin, hyaluronic acid, dimethicone or shea butter; see a dermatologist if dryness persists."
   }
  ]
 },
 "p-kiero-prime-sun-gel-spf40": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/skin-hair-nails/skin-care/sunscreen/choosing-the-right-sunscreen",
    "label": "AAD: How to select a sunscreen",
    "summary": "AAD recommends a broad-spectrum sunscreen with SPF 30 or higher, and water resistance for wet or sweaty skin."
   },
   {
    "url": "https://www.aad.org/public/diseases/skin-cancer/prevent/sunscreen-apply",
    "label": "AAD: How to apply sunscreen",
    "summary": "Use at least a teaspoon for the face, apply about 15 minutes before going out, and reapply every two hours and after swimming or sweating."
   }
  ]
 },
 "p-kiero-pure-radiant-eye-cream": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29663701/",
    "label": "Kwon 2018, J Cosmet Dermatol",
    "summary": "randomized double-blind trial of retinaldehyde 0.1% vs 0.05% cream for photoaged facial skin over 3 months; both improved texture and hydration and were well tolerated, only 0.1% lowered pigment; no vehicle control, sample size not given in the abstract, not eye-area specific."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16029679/",
    "label": "Bissett 2005, Dermatol Surg",
    "summary": "double-blind split-face RCT, 50 women with photoaging, 5% niacinamide vs vehicle twice daily for 12 weeks; improved fine lines, spots, blotchiness, yellowing and elasticity; different product at a known 5% dose."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/bags-under-eyes/diagnosis-treatment/drc-20369925",
    "label": "Mayo Clinic: Bags under eyes, diagnosis and treatment",
    "summary": "Under-eye bags are usually harmless and cosmetic; cool compresses, enough sleep, and less salt, allergy triggers and smoking help, and a clinician should check bags with vision problems, irritation or rash."
   }
  ]
 },
 "p-kiero-refining-enzyme-cleanser": {
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/skin-hair-nails/skin-care/face-washing-101",
    "label": "AAD: Face washing 101",
    "summary": "Use a mild, non-abrasive, alcohol-free cleanser with fingertips and lukewarm water, wash no more than twice a day and after sweating, and moisturize if skin is dry."
   },
   {
    "url": "https://www.aad.org/public/skin-hair-nails/skin-care/exfoliation",
    "label": "AAD: How to safely exfoliate at home",
    "summary": "Dry, sensitive or acne-prone skin may do better with a mild chemical exfoliant than scrubbing; over-exfoliating or combining with retinoids or benzoyl peroxide can cause redness, dryness, breakouts or dark spots."
   }
  ]
 },
 "p-la-roche-posay-effaclar-a-z-gel-azelaic-acid-acne-treatment": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; azelaic acid was probably less effective than benzoyl peroxide (RR 0.82) and similar to tretinoin, while salicylic acid comparisons were low or very low quality; side effects mostly mild."
   }
  ]
 },
 "p-la-roche-posay-effaclar-adapalene-gel-0-1-topical-retinoid-for-acne": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16209161/",
    "label": "2005, Cutis",
    "summary": "randomized investigator-blinded trial, 214 people with moderate to moderately severe acne, once-daily adapalene 0.3%, 0.1% or vehicle gel for 12 weeks; both strengths beat vehicle (P<.001) and side effects were mostly mild to moderate; prescription-era study of the same 0.1% strength."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19746769/",
    "label": "2009, Cutis",
    "summary": "double-blind RCT at 60 North American centers, 1,668 people with moderate acne, 12 weeks of adapalene-benzoyl peroxide gel vs either alone vs vehicle; the combination had the highest clear or almost clear rate, and each single agent is the comparator; industry-run."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35789996/",
    "label": "Mavranezouli 2022, Br J Dermatol",
    "summary": "network meta-analysis of 179 RCTs (about 35,000 people); a topical retinoid plus benzoyl peroxide cut lesion counts about 26 percentage points more than placebo, while benzoyl peroxide and retinoids were less well tolerated than placebo; evidence moderate to very low quality."
   }
  ]
 },
 "p-la-roche-posay-effaclar-bpo-multi-target-acne-treatment-with-5-5-ben": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33825196/",
    "label": "Stuart 2021, Br J Dermatol",
    "summary": "systematic review and network meta-analysis of 40 RCTs (18,089 people) with mild to moderate acne; benzoyl peroxide beat vehicle for self-reported improvement (35% vs 26%), and benzoyl peroxide plus adapalene ranked higher (54%); withdrawals for side effects about 1-3%; overall confidence low."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/2948929/",
    "label": "1986, Int J Dermatol",
    "summary": "three double-blind studies, 153 people with mild to moderately severe acne; 2.5% benzoyl peroxide beat its vehicle and matched 5% and 10% for inflamed pimples, with less peeling, redness and burning than 10%; old, small studies."
   }
  ]
 },
 "p-la-roche-posay-effaclar-clarifying-solution-acne-toner": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; salicylic acid comparisons were low or very low quality with imprecise results, azelaic acid was probably less effective than benzoyl peroxide (RR 0.82); side effects mostly mild."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36583924/",
    "label": "2022, Chin Med J",
    "summary": "single-center RCT, 80 people with mild to moderate acne, a daily 5% glycolic acid complex vs four 20% glycolic acid peels; both improved acne severity, the 20% peels more for inflamed lesions; no placebo group and higher strengths than a toner."
   }
  ],
  "ingredientScience": [
   {
    "name": "Salicylic acid 0.5%",
    "text": "OTC acne active (beta hydroxy acid) that unclogs pores and exfoliates. AAD says salicylic acid unclogs pores and works best on whiteheads and blackheads. A Cochrane review found trials of it were low or very low quality, so its effect size is uncertain.",
    "citations": [
     {
      "url": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
      "label": "aad.org"
     }
    ]
   },
   {
    "name": "Glycolic acid",
    "text": "Alpha hydroxy acid exfoliant (not the labeled drug active). A small RCT found daily 5% glycolic acid improved mild to moderate acne, though less than stronger peels. FDA found AHAs raise sun sensitivity, so daily sunscreen is needed.",
    "citations": [
     {
      "url": "https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-la-roche-posay-effaclar-daily-acne-essentials-kit": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; salicylic acid comparisons were low or very low quality with imprecise results, azelaic acid was probably less effective than benzoyl peroxide (RR 0.82); side effects mostly mild."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36583924/",
    "label": "2022, Chin Med J",
    "summary": "single-center RCT, 80 people with mild to moderate acne, a daily 5% glycolic acid complex vs four 20% glycolic acid peels; both improved acne severity, the 20% peels more for inflamed lesions; no placebo group and higher strengths than a toner."
   }
  ],
  "ingredientScience": [
   {
    "name": "Salicylic acid 2% (cleanser)",
    "text": "OTC acne active (beta hydroxy acid) that unclogs pores and exfoliates. AAD says salicylic acid unclogs pores and works best on whiteheads and blackheads. A Cochrane review found trials of it were low or very low quality, so its effect size is uncertain.",
    "citations": [
     {
      "url": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
      "label": "aad.org"
     }
    ]
   },
   {
    "name": "Glycolic acid",
    "text": "Alpha hydroxy acid exfoliant (not the labeled drug active). A small RCT found daily 5% glycolic acid improved mild to moderate acne, though less than stronger peels. FDA found AHAs raise sun sensitivity, so daily sunscreen is needed.",
    "citations": [
     {
      "url": "https://www.fda.gov/cosmetics/cosmetic-ingredients/alpha-hydroxy-acids",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-murad-biome-balancing-clear-and-prevent-acne-treatment-serum": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; salicylic acid comparisons were low or very low quality with imprecise results, azelaic acid was probably less effective than benzoyl peroxide (RR 0.82); side effects mostly mild."
   }
  ]
 },
 "p-neutrogena-evenly-clear-acne-cleanser-9-1-oz": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; salicylic acid comparisons were low or very low quality with imprecise results, azelaic acid was probably less effective than benzoyl peroxide (RR 0.82); side effects mostly mild."
   }
  ]
 },
 "p-neutrogena-evenly-clear-retinoid-adapalene-gel-0-1-acne-treatment-0": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16209161/",
    "label": "2005, Cutis",
    "summary": "randomized investigator-blinded trial, 214 people with moderate to moderately severe acne, once-daily adapalene 0.3%, 0.1% or vehicle gel for 12 weeks; both strengths beat vehicle (P<.001) and side effects were mostly mild to moderate; prescription-era study of the same 0.1% strength."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19746769/",
    "label": "2009, Cutis",
    "summary": "double-blind RCT at 60 North American centers, 1,668 people with moderate acne, 12 weeks of adapalene-benzoyl peroxide gel vs either alone vs vehicle; the combination had the highest clear or almost clear rate, and each single agent is the comparator; industry-run."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35789996/",
    "label": "Mavranezouli 2022, Br J Dermatol",
    "summary": "network meta-analysis of 179 RCTs (about 35,000 people); a topical retinoid plus benzoyl peroxide cut lesion counts about 26 percentage points more than placebo, while benzoyl peroxide and retinoids were less well tolerated than placebo; evidence moderate to very low quality."
   }
  ]
 },
 "p-neutrogena-oil-free-acne-wash-with-salicylic-acid-2": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; salicylic acid comparisons were low or very low quality with imprecise results, azelaic acid was probably less effective than benzoyl peroxide (RR 0.82); side effects mostly mild."
   }
  ]
 },
 "p-neutrogena-on-the-spot-acne-treatment-0-75-oz-2-5-benzoyl-peroxide": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/2948929/",
    "label": "1986, Int J Dermatol",
    "summary": "three double-blind studies, 153 people with mild to moderately severe acne; 2.5% benzoyl peroxide beat its vehicle and matched 5% and 10% for inflamed pimples, with less peeling, redness and burning than 10%; old, small studies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33825196/",
    "label": "Stuart 2021, Br J Dermatol",
    "summary": "systematic review and network meta-analysis of 40 RCTs (18,089 people) with mild to moderate acne; benzoyl peroxide beat vehicle for self-reported improvement (35% vs 26%), and benzoyl peroxide plus adapalene ranked higher (54%); withdrawals for side effects about 1-3%; overall confidence low."
   }
  ]
 },
 "p-neutrogena-rapid-clear-stubborn-acne-spot-gel-1-oz-10-benzoyl-peroxi": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/2948929/",
    "label": "1986, Int J Dermatol",
    "summary": "three double-blind studies, 153 people with mild to moderately severe acne; 2.5% benzoyl peroxide beat its vehicle and matched 5% and 10% for inflamed pimples, with less peeling, redness and burning than 10%; old, small studies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33825196/",
    "label": "Stuart 2021, Br J Dermatol",
    "summary": "systematic review and network meta-analysis of 40 RCTs (18,089 people) with mild to moderate acne; benzoyl peroxide beat vehicle for self-reported improvement (35% vs 26%), and benzoyl peroxide plus adapalene ranked higher (54%); withdrawals for side effects about 1-3%; overall confidence low."
   }
  ]
 },
 "p-panoxyl-bpo-10-wash": {
  "whoItsFor": [
   "People with acne on the face, chest or back who want a daily medicated wash",
   "Oily, acne-prone skin that tolerates a strong benzoyl peroxide wash",
   "Not the pick if you have very sensitive or easily irritated skin or a benzoyl peroxide sensitivity; AAD suggests starting at 2.5% to limit dryness and burning"
  ],
  "howToUse": {
   "intro": "PanOxyl's directions for the 10% Acne Foaming Wash:",
   "steps": [
    "Wet the area to be cleansed.",
    "Apply and massage into skin for 1 to 2 minutes.",
    "Rinse thoroughly and pat dry.",
    "Use once daily, gradually increasing to twice a day if needed or as your dermatologist directs."
   ],
   "sourceUrl": "https://panoxyl.com/acne-products/acne-foaming-wash-benzoyl-peroxide/",
   "sourceLabel": "panoxyl.com"
  },
  "ingredientScience": [
   {
    "name": "Benzoyl peroxide 10%",
    "text": "OTC acne active that kills acne bacteria and helps keep pores from clogging. In a network meta-analysis of 40 RCTs, benzoyl peroxide beat vehicle for self-reported improvement (35% vs 26%). Older double-blind studies found 2.5% worked as well as 10% on inflamed acne with less irritation.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33825196/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-paula-s-choice-clear-acne-body-spray-2-bha": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; salicylic acid comparisons were low or very low quality with imprecise results, azelaic acid was probably less effective than benzoyl peroxide (RR 0.82); side effects mostly mild."
   }
  ]
 },
 "p-popmask-bright-eyed-under-eye-patches": {
  "ingredientScience": [
   {
    "name": "Glycerin",
    "text": "Humectant that draws water into the skin. AAD lists glycerin among moisturizing ingredients for dry skin. No study of this patch or of hydrogel eye patches for puffiness was found.",
    "citations": [
     {
      "url": "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-popmask-bye-bye-ingrown-hairs-microdart-patches": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31354326/",
    "label": "Ogunbiyi 2019, Clin Cosmet Investig Dermatol",
    "summary": "narrative review of pseudofolliculitis (razor bumps from hairs growing back into the skin after shaving or plucking); stopping shaving and freeing the trapped hairs usually resolves it; no trials of topical products are reported."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36059276/",
    "label": "2022, J Cosmet Dermatol",
    "summary": "uncontrolled 28-day study, 30 people with facial acne, daily anti-acne dissolving microneedle patches; pimple volume fell about 12% by day 3 with no adverse reactions; acne not ingrown hairs, no control group, different patch."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/17314442/",
    "label": "Jooya 2007, Indian J Dermatol Venereol Leprol",
    "summary": "double-blind RCT, 60 people with mild to moderate acne, 5% tea tree oil gel vs placebo for 45 days; tea tree gel improved lesion counts and severity more than placebo; acne, not ingrown hairs."
   }
  ]
 },
 "p-popmask-smooth-operator-razor-bump-roll-on": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31354326/",
    "label": "Ogunbiyi 2019, Clin Cosmet Investig Dermatol",
    "summary": "narrative review of pseudofolliculitis (razor bumps from hairs growing back into the skin after shaving or plucking); stopping shaving and freeing the trapped hairs usually resolves it; no trials of topical products are reported."
   }
  ]
 },
 "p-pore-favor-pimple-patches": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16688374/",
    "label": "Chao 2006, J Cosmet Sci",
    "summary": "pilot double-blind RCT, 20 people with mild to moderate acne, hydrocolloid acne dressing vs skin tape for up to a week; the dressing reduced inflammation and redness more; tiny, short pilot with a different (3M) dressing."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40004874/",
    "label": "Nguyen 2025, J Clin Med",
    "summary": "narrative review of hydrocolloids in dermatology; early reports suggest a role in acne, but acne studies are few and more trials are needed."
   }
  ]
 },
 "p-pore-favor-probiotic-face-wash": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (3,880 people) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; salicylic acid comparisons were low or very low quality with imprecise results, azelaic acid was probably less effective than benzoyl peroxide (RR 0.82); side effects mostly mild."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36583924/",
    "label": "2022, Chin Med J",
    "summary": "single-center RCT, 80 people with mild to moderate acne, a daily 5% glycolic acid complex vs four 20% glycolic acid peels; both improved acne severity, the 20% peels more for inflamed lesions; no placebo group and higher strengths than a toner."
   }
  ]
 },
 "p-pore-favor-probiotic-moisturiser": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35889022/",
    "label": "2022, Microorganisms",
    "summary": "narrative review of the microbiome and probiotics in acne; proposed anti-inflammatory mechanisms are described, but clinical trials of topical and oral probiotics are scarce, though the few available were positive."
   }
  ],
  "ingredientScience": [
   {
    "name": "Lactococcus ferment lysate (probiotic ingredient)",
    "text": "Marketed to support the skin microbiome. A 2022 review says topical probiotics may calm inflammation in acne, but clinical trials are scarce, so the benefit of this ingredient is unproven.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/35889022/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-proactiv-solution-3-step-routine-cleanser-toner-repairing-treatment": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/2948929/",
    "label": "1986, Int J Dermatol",
    "summary": "three double-blind studies, 153 people with mild to moderately severe acne; 2.5% benzoyl peroxide beat its vehicle and matched 5% and 10% for inflamed pimples, with less peeling, redness and burning than 10%; old, small studies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33825196/",
    "label": "Stuart 2021, Br J Dermatol",
    "summary": "systematic review and network meta-analysis of 40 RCTs (18,089 people) with mild to moderate acne; benzoyl peroxide beat vehicle for self-reported improvement (35% vs 26%), and benzoyl peroxide plus adapalene ranked higher (54%); withdrawals for side effects about 1-3%; overall confidence low."
   }
  ]
 },
 "p-rael-miracle-clear-and-miracle-patch-retinol-duo-bundle": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16688374/",
    "label": "Chao 2006, J Cosmet Sci",
    "summary": "pilot double-blind RCT, 20 people with mild to moderate acne, hydrocolloid acne dressing vs skin tape for up to a week; the dressing reduced inflammation and redness more; tiny, short pilot with a different (3M) dressing."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/7657446/",
    "label": "Shalita 1995, Int J Dermatol",
    "summary": "double-blind RCT, 76 people with inflammatory acne, 4% nicotinamide (niacinamide) gel vs 1% clindamycin gel for 8 weeks; results were comparable (82% vs 68% improved); dedicated 4% gel, not a patch or mask."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39128883/",
    "label": "Mambwe 2024, Int J Cosmet Sci",
    "summary": "review of cosmetic retinoids; retinol, retinaldehyde and retinyl esters are weaker than prescription retinoic acid but reported as effective and well tolerated for photoaging; review, not about acne patches."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hydrocolloid (spot cover)",
    "text": "Absorbent patch that covers a pimple and stops picking. A 20-person pilot RCT found a hydrocolloid acne dressing reduced inflammation and redness more than plain tape over a week.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/16688374/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Niacinamide",
    "text": "Anti-inflammatory vitamin B3. A 76-person double-blind RCT found 4% niacinamide gel about as effective as 1% clindamycin for inflamed acne over 8 weeks; the amount in this bundle is not stated.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/7657446/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Retinol / retinyl palmitate",
    "text": "Cosmetic retinoid to refine texture. A 2024 review says cosmetic retinoids such as retinol and retinyl esters are weaker than prescription retinoids but well tolerated; it does not show they clear acne.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39128883/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-stripes-rich-and-tight-ultra-hydrating-and-firming-peptide-body-butt": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1159/000445955",
    "label": "Danby 2016, Skin Pharmacol Physiol",
    "summary": "within-person comparisons in 21 adults over 60 with dry skin (plus 6 young adults for tape-stripping); an emollient with urea, ceramide NP and lactate hydrated skin more and for longer than no treatment or a plain emollient over 28 days and improved barrier markers. Small, forearm-only, different product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35038127/",
    "label": "Kauth 2022, Dermatol Ther",
    "summary": "systematic review of 6 clinical studies (5 atopic dermatitis, 1 retinoid dermatitis); 5.5-7% ectoine creams improved dryness and itch and were well tolerated. Few small studies, no sample sizes or quality grading in the abstract; first author works for an ectoine maker; not menopausal body skin."
   }
  ]
 },
 "p-stripes-the-full-monty-squalane-hydrating-vitamin-c-body-oil": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29104718/",
    "label": "Al-Niaimi 2017, J Clin Aesthet Dermatol",
    "summary": "narrative review of topical vitamin C for anti-aging, brightening and photoprotection; notes that efficacy studies of topical formulas remain limited and that stability and skin penetration are the main hurdles. Review, not a trial."
   },
   {
    "url": "https://doi.org/10.3390/nu9080866",
    "label": "Pullar 2017, Nutrients",
    "summary": "narrative review of lab and human research; vitamin C supports collagen production and antioxidant protection in skin, but how well topical vitamin C works compared with dietary intake is poorly understood. Review, not a trial."
   }
  ],
  "ingredientScience": [
   {
    "name": "Tetrahexyldecyl ascorbate (vitamin C)",
    "text": "Oil-soluble vitamin C form for brightening and antioxidant support. Reviews describe topical vitamin C for brightening and photoprotection but say efficacy studies of topical formulas are limited and stability and penetration are the main hurdles (Al-Niaimi 2017).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29104718/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Squalane and plant oils",
    "text": "Emollients that soften skin and help reduce water loss. AAD advises applying moisturizer after bathing for drier menopausal skin; no study of this oil blend was found.",
    "citations": [
     {
      "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-the-ordinary-the-acne-set": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (about 3,880 people, mostly teens and young adults) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; azelaic acid was probably less effective than benzoyl peroxide (RR 0.82) and similar to tretinoin, while evidence for salicylic acid was low or very low quality, so no firm conclusion."
   }
  ],
  "ingredientScience": [
   {
    "name": "Salicylic acid 2%",
    "text": "Exfoliates and unclogs pores. AAD lists salicylic acid as an OTC acne ingredient that unclogs pores and works best on blackheads and whiteheads; a Cochrane review rated its trial evidence low or very low quality (Liu 2020).",
    "citations": [
     {
      "url": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
      "label": "aad.org"
     }
    ]
   },
   {
    "name": "Glucoside (mild surfactant) cleanser",
    "text": "Gentle cleansing before treatment. AAD advises a mild cleanser for skin, and a salicylic acid cleanser or treatment for acne-prone skin in adulthood.",
    "citations": [
     {
      "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-topicals-faded-brightening-clearing-serum-unscen": {
  "whoItsFor": [
   "People with dark spots, post-breakout marks or uneven tone",
   "Those who want an unscented daily serum for all skin types and shades",
   "Not the pick if you plan to layer it right on top of AHAs, BHAs or retinoids, which the brand says to avoid"
  ],
  "scienceSources": [
   {
    "url": "https://doi.org/10.2340/00015555-2668",
    "label": "Kim 2017, Acta Derm Venereol",
    "summary": "meta-analysis of 11 studies (667 people) of tranexamic acid for melasma, oral and topical; TXA alone lowered melasma scores (MASI -1.60) and adding it to usual care lowered them a further 0.94, with minor side effects. Mostly uncontrolled before-after data; not split by topical vs oral; not this serum."
   },
   {
    "url": "https://doi.org/10.3390/antiox10081315",
    "label": "Boo 2021, Antioxidants",
    "summary": "narrative review of niacinamide; topical use, alone or with other actives, is reported in clinical trials to reduce hyperpigmentation and signs of skin aging and is well tolerated, but its exact pigment mechanism is unproven. Review, no pooled numbers."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (about 3,880 people, mostly teens and young adults) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; azelaic acid was probably less effective than benzoyl peroxide (RR 0.82) and similar to tretinoin, while evidence for salicylic acid was low or very low quality, so no firm conclusion."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots",
    "label": "AAD: How to fade dark spots",
    "summary": "Daily broad-spectrum SPF 30+ (tinted with iron oxide helps) is key; OTC azelaic acid, kojic acid, glycolic acid, retinoids and vitamin C can help fade spots, which often take 6 to 12 months; stop products that burn or sting."
   },
   {
    "url": "https://www.aad.org/public/diseases/a-z/melasma-self-care",
    "label": "AAD: Melasma self-care",
    "summary": "Melasma can be triggered by pregnancy or birth control pills; daily sun protection and gentle, fragrance-free skin care are the base, and a dermatologist can offer prescription options if it persists."
   }
  ],
  "ingredientScience": [
   {
    "name": "Tranexamic acid",
    "text": "Helps fade hyperpigmentation such as melasma. A meta-analysis of 11 mostly uncontrolled studies found TXA (oral or topical) lowered melasma scores with minor side effects (Kim 2017).",
    "citations": [
     {
      "url": "https://doi.org/10.2340/00015555-2668",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Niacinamide",
    "text": "Reduces visible pigmentation and redness. A review reports clinical trials in which topical niacinamide reduced hyperpigmentation and was well tolerated, though its mechanism is unproven (Boo 2021).",
    "citations": [
     {
      "url": "https://doi.org/10.3390/antiox10081315",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Azelaic acid",
    "text": "Fades dark marks and treats acne. AAD says azelaic acid treats acne and can lighten dark marks left after spots heal; a Cochrane review found it similar to tretinoin for acne (Liu 2020).",
    "citations": [
     {
      "url": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
      "label": "aad.org"
     }
    ]
   },
   {
    "name": "Kojic acid",
    "text": "Brightening agent for dark spots. AAD lists kojic acid among OTC ingredients that can help fade dark spots.",
    "citations": [
     {
      "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots",
      "label": "aad.org"
     }
    ]
   }
  ]
 },
 "p-trinny-london-naked-ambition-azelaic-acid-exosomes-vitamin-c-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1001/archderm.142.8.1047",
    "label": "Liu 2006, Arch Dermatol",
    "summary": "systematic review of 5 RCTs (873 people) of 15-20% azelaic acid for papulopustular rosacea; 4 of 5 showed fewer bumps and less redness than vehicle, no effect on visible vessels; meta-analysis not possible. Prescription-strength azelaic acid; this serum does not state its strength."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32356369/",
    "label": "Liu 2020, Cochrane Database Syst Rev",
    "summary": "systematic review of 49 RCTs (about 3,880 people, mostly teens and young adults) of topical azelaic acid, salicylic acid, nicotinamide, sulfur, zinc and AHAs for acne; azelaic acid was probably less effective than benzoyl peroxide (RR 0.82) and similar to tretinoin, while evidence for salicylic acid was low or very low quality, so no firm conclusion."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29104718/",
    "label": "Al-Niaimi 2017, J Clin Aesthet Dermatol",
    "summary": "narrative review of topical vitamin C for anti-aging, brightening and photoprotection; notes that efficacy studies of topical formulas remain limited and that stability and skin penetration are the main hurdles. Review, not a trial."
   }
  ]
 },
 "p-womaness-clean-slate-creamy-gentle-facial-cleanser": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.3390/molecules27062010",
    "label": "Mijaljica 2022, Molecules",
    "summary": "narrative review of cleansers; mild synthetic-detergent (syndet) cleansers help preserve the skin barrier, while soaps can strip lipids and raise skin pH. Review with no trial data; not about this cleanser."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium hyaluronate (hyaluronic acid)",
    "text": "Humectant that holds water in the skin. AAD suggests products with hyaluronic acid or glycerin for drier menopausal skin; in a rinse-off cleanser contact time is short.",
    "citations": [
     {
      "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
      "label": "aad.org"
     }
    ]
   },
   {
    "name": "Mild, low-foam cleansing base",
    "text": "Cleans without stripping. AAD advises a mild cleanser instead of soap for menopausal skin, and a review notes mild synthetic cleansers preserve the skin barrier better than soap (Mijaljica 2022).",
    "citations": [
     {
      "url": "https://doi.org/10.3390/molecules27062010",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-womaness-eye-opener-smoothing-brightening-cream": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1111/bjd.16918",
    "label": "Dhaliwal 2018, Br J Dermatol",
    "summary": "randomized double-blind 12-week trial, 44 adults; 0.5% bakuchiol cream twice daily and 0.5% retinol cream daily both reduced wrinkle area and hyperpigmentation with no significant difference, and retinol caused more scaling and stinging. Small, face not eye area, no placebo, known 0.5% dose (this eye cream gives none)."
   }
  ]
 },
 "p-womaness-fountain-glow": {
  "whoItsFor": [
   "Women in perimenopause or menopause with dull or uneven-looking skin tone",
   "People who want an oil-based vitamin C serum (8% tetrahexyldecyl ascorbate) they can use morning and night",
   "Not the pick if your skin reacts to fragrance or essential oils: it contains bergamot and palmarosa oils"
  ],
  "howToUse": {
   "intro": "Womaness directions for the face serum.",
   "steps": [
    "Cleanse, then use an exfoliating toner if you use one.",
    "Fill the dropper and apply 3 to 5 drops to clean skin with your fingertips, morning and night.",
    "Let it dry completely before the next step.",
    "Follow with moisturizer or SPF; for extra boost you can mix a few drops into your moisturizer."
   ],
   "sourceUrl": "https://womaness.com/products/fountain-of-glow",
   "sourceLabel": "womaness.com"
  },
  "warnings": [
   "The brand page lists no specific warnings; it says the product is not intended to diagnose, treat, cure or prevent any disease.",
   "Contains scent oils (bergamot, palmarosa). AAD advises fragrance-free products for menopausal skin that is prone to irritation, rashes or rosacea, and to stop any product that burns or stings (https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause).",
   "Wear broad-spectrum SPF 30+ daily, which AAD calls key to preventing and fading dark spots (https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots)."
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29104718/",
    "label": "Al-Niaimi 2017, J Clin Aesthet Dermatol",
    "summary": "narrative review of topical vitamin C for anti-aging, brightening and photoprotection; notes that efficacy studies of topical formulas remain limited and that stability and skin penetration are the main hurdles. Review, not a trial."
   },
   {
    "url": "https://doi.org/10.3390/nu9080866",
    "label": "Pullar 2017, Nutrients",
    "summary": "narrative review of lab and human research; vitamin C supports collagen production and antioxidant protection in skin, but how well topical vitamin C works compared with dietary intake is poorly understood. Review, not a trial."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
    "label": "AAD: Skin care during menopause",
    "summary": "Skin gets drier and thinner and age spots can appear in menopause; AAD advises a mild cleanser, regular fragrance-free moisturizer, daily broad-spectrum SPF 30+, and retinol or peptides for sagging and wrinkles."
   },
   {
    "url": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots",
    "label": "AAD: How to fade dark spots",
    "summary": "Daily SPF 30+ is the base; OTC vitamin C, azelaic acid, kojic acid, glycolic acid and retinoids can help fade spots, which often take 6 to 12 months to fade."
   }
  ]
 },
 "p-womaness-let-s-neck-neck-decollete-serum": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.3390/molecules26154429",
    "label": "Juncan 2021, Molecules",
    "summary": "narrative review of hyaluronic acid in cosmetics; molecular weight affects how HA penetrates and acts on skin, and HA is often combined with plant extracts, vitamins and peptides. Review with no pooled clinical data; not this product."
   }
  ]
 },
 "p-womaness-the-works-all-over-toning-body-cream": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1159/000445955",
    "label": "Danby 2016, Skin Pharmacol Physiol",
    "summary": "within-person comparisons in 21 adults over 60 with dry skin (plus 6 young adults for tape-stripping); an emollient with urea, ceramide NP and lactate hydrated skin more and for longer than no treatment or a plain emollient over 28 days and improved barrier markers. Small, forearm-only, different product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16029679/",
    "label": "Bissett 2005, Dermatol Surg",
    "summary": "double-blind split-face randomized study, 50 white women with photoaging; 5% niacinamide twice daily for 12 weeks reduced fine lines, spots, red blotchiness and sallowness and improved elasticity versus vehicle. Small, face only, industry-authored, known 5% dose (The Works does not state its dose)."
   }
  ]
 },
 "p-acousticsheep-sleepphones-wireless-bluetooth-sleep-headphones": {
  "warnings": [
   "The brand page gives no volume, hearing or battery warnings; it lists FCC, CE and RoHS compliance only.",
   "Keep the volume low: NIDCD says long or repeated exposure at or above 85 dBA can damage hearing, and headphones at maximum volume reach 94-110 dBA (https://www.nidcd.nih.gov/health/noise-induced-hearing-loss).",
   "If poor sleep lasts for months or makes daily life hard, see a doctor; NHS says CBT is the main treatment (https://www.nhs.uk/conditions/insomnia/)."
  ],
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/14651858.cd010459.pub3",
    "label": "Jespersen 2022, Cochrane Database Syst Rev",
    "summary": "13 RCTs (1,007 adults with sleep difficulties); listening to music improved self-rated sleep quality (PSQI -2.79 points, moderate certainty) versus no treatment or usual care, but objective sleep measures did not improve and participants could not be blinded. Music listening in general, not sleep headphones."
   }
  ],
  "ingredientScience": [
   {
    "name": "Flat Bluetooth speakers in a soft headband",
    "text": "Lets you play music or sounds in bed, even lying on your side. A Cochrane review of 13 RCTs found listening to music improved self-rated sleep quality in adults with sleep difficulties, with moderate certainty, though objective sleep did not change.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/14651858.cd010459.pub3",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-adaptive-sound-technologies-sound-sleep": {
  "ingredientScience": [
   {
    "name": "Recorded nature and white-noise sounds with Adaptive Sound volume adjustment",
    "text": "Masks changing background noise at night. A 2025 systematic review of sound machines in hospitalized adults (496 people) reported better sleep efficiency with white noise but called the evidence limited.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.sleepx.2025.100154",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-apollo-neuro-apollo-wearable": {
  "ingredientScience": [
   {
    "name": "Low-frequency vibration patterns from a wrist or ankle wearable",
    "text": "Gentle touch-like vibration meant to help you relax. No peer-reviewed study of the Apollo device was found in OpenAlex searches; the brand cites 17 studies and a JMIR article but gives no designs or sample sizes on the page.",
    "citations": [
     {
      "url": "https://apolloneuro.com/products/apollo-wearable-smartvibes-ai-membership-sleep-band",
      "label": "apolloneuro.com"
     }
    ]
   }
  ]
 },
 "p-baloo-living-weighted-blanket": {
  "ingredientScience": [
   {
    "name": "Glass bead fill (12-25 lb) in a cotton shell",
    "text": "Spreads weight across the body for deep pressure. An RCT in 120 adults with psychiatric conditions found a weighted chain blanket cut insomnia severity versus a light blanket over 4 weeks (Ekholm 2020); no study of this bead blanket was found.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/32536366/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bearaby-cotton-weighted-blanket-cotton-napper": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32536366/",
    "label": "Ekholm 2020, J Clin Sleep Med",
    "summary": "RCT, 120 adults with depression, bipolar disorder, generalized anxiety disorder or ADHD; 4 weeks with a weighted chain blanket cut insomnia severity much more than a light plastic chain blanket and reduced fatigue, depression and anxiety, with no serious adverse events, and gains held at 12-month open follow-up. Psychiatric patients only; chain blanket, not a knit or bead blanket."
   }
  ],
  "ingredientScience": [
   {
    "name": "Hand-knit organic cotton (10-25 lb), no bead fill",
    "text": "Adds even weight for deep pressure. An RCT in 120 adults with psychiatric conditions found a weighted chain blanket reduced insomnia severity versus a light blanket (Ekholm 2020); knit blankets like this one have not been studied.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/32536366/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-brooklinen-mulberry-silk-eyemask": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
    "label": "Fang 2021, J Adv Nurs",
    "summary": "meta-analysis of 13 RCTs (797 adult ICU patients); eye masks alone improved self-rated sleep quality (SMD 1.56), while earplugs alone showed no significant effect (SMD 0.07). Hospital ICU setting, self-reported outcomes."
   }
  ],
  "ingredientScience": [
   {
    "name": "100% mulberry silk mask",
    "text": "Blocks light over the eyes while you sleep. NHS suggests an eye mask to keep the bedroom dark, and a meta-analysis of ICU trials found eye masks improved self-rated sleep quality (Fang 2021).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-drowsy-sleep-co-silk-sleep-eye-mask": {
  "ingredientScience": [
   {
    "name": "Padded 22 momme mulberry silk with double lining",
    "text": "Blocks light over the eyes during sleep. NHS suggests an eye mask to keep the bedroom dark, and a meta-analysis of ICU trials found eye masks improved self-rated sleep quality (Fang 2021); the brand's skin claims rest on its own unpublished 30-woman study.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-hatch-restore-3": {
  "ingredientScience": [
   {
    "name": "Sunrise light, dimmable reading light and sleep sounds with set routines",
    "text": "Supports a phone-free wind-down and gentle wake-up. NHS advises relaxing for an hour before bed, keeping the room dark and quiet, and avoiding phones right before bed; no study of this device was found.",
    "citations": [
     {
      "url": "https://www.nhs.uk/conditions/insomnia/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-hatch-sleep-clock": {
  "ingredientScience": [
   {
    "name": "Built-in contactless sleep sensor",
    "text": "Estimates sleep and wake from the bedside without a wearable. A lab study of consumer trackers found bedside contactless devices detected sleep well but often missed wake time and staging was mixed (Chinoy 2020); this clock was not tested.",
    "citations": [
     {
      "url": "https://doi.org/10.1093/sleep/zsaa291",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Sunrise alarm and sleep sounds",
    "text": "Gentle wake-up and noise masking. NHS advises a regular wake time and a dark, quiet bedroom; no study of this clock was found.",
    "citations": [
     {
      "url": "https://www.nhs.uk/conditions/insomnia/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-helight-helight-sleep": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.4085/1062-6050-47.6.08",
    "label": "Zhao 2012, J Athl Train",
    "summary": "study of 20 elite female basketball players; 30 minutes of whole-body red light nightly for 14 days improved sleep quality scores, blood melatonin and endurance versus no light. Very small, young athletes, no sham device, whole-body red light rather than a bedside lamp."
   }
  ],
  "ingredientScience": [
   {
    "name": "630 nm red LED with 28-minute fade-out",
    "text": "Dim red light at bedtime in place of white light. One small study of 20 athletes found nightly whole-body red light improved sleep scores and melatonin versus no light (Zhao 2012); no study of this lamp was found.",
    "citations": [
     {
      "url": "https://doi.org/10.4085/1062-6050-47.6.08",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-homedics-soundspa-sound-machine": {
  "ingredientScience": [
   {
    "name": "Six recorded sounds (white noise, ocean, rain, brook, thunder, summer night) with timer",
    "text": "Masks background noise at bedtime. A 2025 systematic review of sound machines in hospitalized adults reported better sleep efficiency with white noise but called the evidence limited.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.sleepx.2025.100154",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-hume-health-hume-band-2-0": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1093/sleepadvances/zpaf021",
    "label": "Schyvens 2025, Sleep Advances",
    "summary": "one-night lab validation of 6 wrist wearables (Fitbit, Garmin, Withings, WHOOP, Apple Watch) against polysomnography; all caught over 90% of sleep but only 29-52% of wake, and sleep-stage agreement was fair to moderate (kappa 0.21-0.53). Single night; Hume not tested."
   },
   {
    "url": "https://doi.org/10.1093/sleep/zsaa291",
    "label": "Chinoy 2020, Sleep",
    "summary": "lab comparison of 7 consumer sleep trackers (4 wearable, 3 bedside/contactless) against polysomnography in 34 healthy young adults over 3 nights; devices detected sleep well (sensitivity 0.93+) but were poor at detecting wake (specificity 0.18-0.54), stage accuracy was mixed, and they did worse on disrupted sleep. Small, young healthy sample; did not test Hume or Hatch."
   }
  ],
  "ingredientScience": [
   {
    "name": "Optical heart sensor (5 LEDs, 4 photodiodes) with motion and skin temperature",
    "text": "Estimates sleep stages, heart rate, HRV and blood oxygen. Lab validations of consumer wrist wearables found they detect sleep well but miss much of wake time, with only fair to moderate sleep-stage agreement (Schyvens 2025); Hume was not tested.",
    "citations": [
     {
      "url": "https://doi.org/10.1093/sleepadvances/zpaf021",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-intake-breathing-intake-starter-kit-page-title-intake-premier-nasal": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1155/2016/4841310",
    "label": "Camacho 2016, Pulm Med",
    "summary": "systematic review and meta-analysis of 14 studies (147 people with sleep apnea); nasal dilators did not significantly change apnea severity, oxygen levels or snoring overall, and external strips changed apnea index minimally; authors say dilators ease breathing but are not shown to improve sleep. Small studies; strips, not magnetic dilators."
   },
   {
    "url": "https://doi.org/10.1183/09031936.00032007",
    "label": "Kohler 2007, Eur Respir J",
    "summary": "review including 9 RCTs of nasal treatments for snoring and sleep apnea (5 on external dilators); dilators seemed to reduce snoring, while nasal treatments had only minor effects on apnea. No pooled numbers; older strip devices."
   }
  ],
  "ingredientScience": [
   {
    "name": "Magnetic external nasal dilator band on adhesive tabs",
    "text": "Pulls the nostrils open to ease nasal airflow. Reviews found external nasal dilators seem to reduce snoring but do not improve sleep apnea (Kohler 2007; Camacho 2016); openFDA lists Intake Breathing Technology as a class I nasal dilator (product code LWF).",
    "citations": [
     {
      "url": "https://doi.org/10.1155/2016/4841310",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-kind-patches-dream-patches-magnesium": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28788060/",
    "label": "Grober 2017, Nutrients",
    "summary": "literature review 'Myth or Reality: Transdermal Magnesium?'; concludes that claims for magnesium absorbed through the skin are not scientifically supported, while oral magnesium for deficiency is well established. Review, not a trial; not about this patch."
   }
  ]
 },
 "p-loftie-clock-two-phase-alarm-clock": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.sleep.2024.06.029",
    "label": "Schrempft 2024, Sleep Med",
    "summary": "population cohort of 4,188 adults (59% women); frequent screen use in the 30 minutes before bed was linked to late bedtime (OR 1.90), short sleep (OR 1.21) and daytime sleepiness (OR 1.47). Observational, so it cannot prove that removing phones improves sleep; not about this clock."
   }
  ],
  "ingredientScience": [
   {
    "name": "Phone-replacement alarm clock with two-phase alarm, sleep sounds and app blocking",
    "text": "Helps keep phone use out of bed and wakes you gently. Adults who often used screens in the 30 minutes before bed had later bedtimes and shorter sleep in a 4,188-person cohort (Schrempft 2024), and NHS advises against using phones right before bed; no study of this clock was found.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.sleep.2024.06.029",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-loop-earplugs-loop-quiet-2": {
  "ingredientScience": [
   {
    "name": "Soft silicone earplugs with 4 tip sizes",
    "text": "Turn down background noise when fitted with a good seal. NHS lists earplugs to keep the bedroom quiet; a meta-analysis in ICU patients found earplugs alone had no significant effect on self-rated sleep, while eye masks did (Fang 2021).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-lumie-bodyclock-shine-300-wake-up-light-radio-alarm-clock": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/20408928/",
    "label": "van de Werken 2010, J Sleep Res",
    "summary": "randomized crossover lab study, 16 healthy adults who had trouble waking; 30 minutes of artificial dawn reduced self-rated sleep inertia and raised feelings of activation, with no effect on performance, core temperature or cortisol; small and short."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/20653451/",
    "label": "Gimenez 2010, Chronobiol Int",
    "summary": "two field studies of 2-week dawn light conditions (0, 50, 250 lux and self-selected); dawn light reduced complaints about grogginess on waking without shifting melatonin timing; sample size not given in the abstract."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sunrise simulation (warm white/orange/red LED, 15-90 min)",
    "text": "Gradually brightens the room before the alarm to ease waking. In a randomized crossover lab study of 16 adults, 30 minutes of artificial dawn reduced self-rated grogginess on waking but did not change performance or cortisol (van de Werken 2010).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/20408928/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Sunset fade and dimmable bedside light",
    "text": "Dims light during wind-down. NHS advises relaxing for an hour before bed and keeping the bedroom dark; no study of this device's sunset feature was found.",
    "citations": [
     {
      "url": "https://www.nhs.uk/conditions/insomnia/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-magic-hour-venus-tea-for-beauty-sleep-loose-leaf-herbal-tea": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31006899/",
    "label": "Hieu 2019, Phytother Res",
    "summary": "systematic review and meta-analysis of 12 randomized or quasi-randomized trials of chamomile; improved sleep quality and generalized anxiety scores at 2 and 4 weeks, but no effect on insomnia severity in the one insomnia trial; small trials, mostly capsule extracts rather than tea."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39106912/",
    "label": "Kazemi 2024, Complement Ther Med",
    "summary": "meta-analysis of 10 clinical trials (772 people) of chamomile; PSQI sleep-quality score improved (WMD -1.88) and some trials found easier sleep onset, but daytime function effects were inconsistent and evidence is limited."
   }
  ]
 },
 "p-magnumsolace-nighttime-magnesium-cream": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28788060/",
    "label": "Grober 2017, Nutrients",
    "summary": "narrative review of transdermal magnesium; concludes that claims of skin absorption and benefit from magnesium creams, oils and sprays are scientifically unsupported, in contrast to well-documented oral use."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "systematic review and meta-analysis of 3 RCTs (151 older adults) of ORAL magnesium; sleep onset about 17 minutes faster, total sleep time change not significant; low to very low quality evidence. Not a study of skin creams."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nhs.uk/conditions/insomnia/",
    "label": "NHS: Insomnia",
    "summary": "Self-help (regular sleep times, a relaxing hour before bed, dark quiet room) and CBT come first; pharmacy sleep aids may help only 1-2 weeks."
   },
   {
    "url": "https://medlineplus.gov/restlesslegs.html",
    "label": "MedlinePlus: Restless Legs",
    "summary": "RLS causes an urge to move the legs at rest and disrupts sleep; lifestyle changes (sleep habits, relaxation, exercise, less caffeine/alcohol/tobacco) come first, then medicines; anemia and pregnancy can cause it."
   },
   {
    "url": "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
    "label": "NIH ODS: Magnesium fact sheet",
    "summary": "Covers oral magnesium only (upper limit 350 mg/day from supplements) and warns toxicity risk rises with kidney impairment; it does not address skin absorption."
   }
  ]
 },
 "p-manta-sleep-cool-sleep-mask": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
    "label": "Fang 2021, J Adv Nurs",
    "summary": "systematic review and meta-analysis of 13 RCTs (797 ICU patients); eye masks alone improved self-rated sleep quality (SMD 1.56) and earplugs alone did not; ICU setting, not home sleepers, so applicability is limited."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23901394/",
    "label": "Sprouse-Blum 2013",
    "summary": "randomized crossover trial, 55 people with migraine; a frozen neck wrap applied at migraine onset cut pain about 32% at 30 minutes versus a rise with a room-temperature wrap; neck cooling, not an eye mask, and not blinded."
   }
  ],
  "ingredientScience": [
   {
    "name": "Freezable ceramic-bead eye cups",
    "text": "Cold compress over the eyes and forehead (about 10 minutes). Mayo Clinic says ice or heat on sore muscles may ease tension-type headache, and a 55-person crossover trial found a frozen neck wrap cut migraine pain at 30 minutes (Sprouse-Blum 2013); no study of this mask.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/tension-headache/diagnosis-treatment/drc-20353982",
      "label": "mayoclinic.org"
     }
    ]
   },
   {
    "name": "Light-blocking eye cups",
    "text": "Darkens the eyes for sleep. NHS suggests an eye mask for a dark bedroom; ICU trials show eye masks improve self-rated sleep (Fang 2021).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-manta-sleep-manta-pro-sleep-mask": {
  "ingredientScience": [
   {
    "name": "Contoured C-shaped foam eye cups with Tactel lining",
    "text": "Blocks light over the eyes during sleep. NHS suggests an eye mask to keep the bedroom dark if you struggle to sleep, and a meta-analysis of ICU trials found eye masks improved self-rated sleep quality (Fang 2021); no study of this mask was found.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-manta-sleep-manta-sound-sleep-mask": {
  "ingredientScience": [
   {
    "name": "Contoured Tactel eye cups",
    "text": "Blocks light over the eyes during sleep. NHS suggests an eye mask to keep the bedroom dark if you struggle to sleep, and a meta-analysis of ICU trials found eye masks improved self-rated sleep quality (Fang 2021); no study of this mask was found.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Thin Bluetooth speakers",
    "text": "Play sleep sounds or audio that can mask noise. A systematic review of 38 studies rated evidence that continuous noise improves sleep as very low quality and flagged possible harm to sleep and hearing (Riedy 2020).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33007706/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-manta-sleep-original-sleep-mask": {
  "ingredientScience": [
   {
    "name": "Modal eye cups on an adjustable strap",
    "text": "Blocks light over the eyes during sleep. NHS suggests an eye mask to keep the bedroom dark if you struggle to sleep, and a meta-analysis of ICU trials found eye masks improved self-rated sleep quality (Fang 2021); no study of this mask was found.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34096647/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-manta-sleep-steam-sleep-mask": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34789807/",
    "label": "Olafsson 2021, Sci Rep",
    "summary": "open-label randomized trial, 70 people with meibomian gland dysfunction; a microwavable bead eye mask (TheraPearl) and a steam goggle (Blephasteam) both improved tear breakup time and symptom scores over 6 months, with neither superior; no sham group."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38990464/",
    "label": "Lee 2024, Ophthalmol Ther",
    "summary": "literature review (2004-2023) of warm compress methods for meibomian gland dysfunction; microwavable masks hold about 40C for roughly 10 minutes and improved tear film measures in reviewed studies; suggests at least 10 minutes of moist heat."
   }
  ],
  "ingredientScience": [
   {
    "name": "Microwavable self-hydrating warming beads",
    "text": "Moist warm compress over the eyelids. MedlinePlus advises warm compresses for 5 minutes at least twice a day for blepharitis, and a 70-person randomized trial found a microwavable bead mask improved tear breakup time and symptoms (Olafsson 2021).",
    "citations": [
     {
      "url": "https://medlineplus.gov/ency/article/001619.htm",
      "label": "medlineplus.gov"
     }
    ]
   }
  ]
 },
 "p-nodpod-weighted-sleep-mask": {
  "ingredientScience": [
   {
    "name": "Weighted polyethylene-bead pods",
    "text": "Block light and add light pressure over the eyes. Eye masks improve self-rated sleep in ICU trials (Fang 2021); weighted-blanket trials suggest pressure may aid sleep quality (Yu 2024), but no weighted eye mask has been studied, and the brand says it knows of no studies in people with glaucoma or other eye conditions.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39501163/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-ozlo-sleepbuds-2": {
  "ingredientScience": [
   {
    "name": "Soft silicone tips (passive isolation)",
    "text": "Physically reduce outside noise. NHS lists earplugs among self-help steps for a quiet bedroom; in ICU trials earplugs alone did not clearly improve sleep, while masks did (Fang 2021).",
    "citations": [
     {
      "url": "https://www.nhs.uk/conditions/insomnia/",
      "label": "nhs.uk"
     }
    ]
   },
   {
    "name": "Adaptive noise masking audio",
    "text": "Covers disruptive sounds such as snoring or traffic. A systematic review of 38 studies rated evidence that continuous noise improves sleep as very low quality, with possible harm to sleep and hearing (Riedy 2020).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33007706/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-philips-smartsleep-sleep-and-wake-up-light-hf3650-60-formerly-somneo": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/20408928/",
    "label": "van de Werken 2010, J Sleep Res",
    "summary": "randomized crossover lab study, 16 healthy adults who had trouble waking; 30 minutes of artificial dawn reduced self-rated sleep inertia and raised feelings of activation, with no effect on performance, core temperature or cortisol; small and short."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/20653451/",
    "label": "Gimenez 2010, Chronobiol Int",
    "summary": "two field studies of 2-week dawn light conditions (0, 50, 250 lux and self-selected); dawn light reduced complaints about grogginess on waking without shifting melatonin timing; sample size not given in the abstract."
   }
  ],
  "ingredientScience": [
   {
    "name": "30-minute sunrise simulation",
    "text": "Gradually brightens light before the alarm. In a 16-person randomized crossover study, artificial dawn reduced self-rated grogginess on waking but not performance or cortisol (van de Werken 2010).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/20408928/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Sunset fade and light-guided breathing",
    "text": "Supports a wind-down before sleep. NHS advises relaxing for at least an hour before bed in a dark room; no study of these features was found.",
    "citations": [
     {
      "url": "https://www.nhs.uk/conditions/insomnia/",
      "label": "nhs.uk"
     }
    ]
   }
  ]
 },
 "p-popmask-starry-eyes-self-warming-eye-masks": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39187788/",
    "label": "Wang 2024, BMC Ophthalmol",
    "summary": "randomized, non-masked two-center trial, 144 people with dry eye from meibomian gland dysfunction; disposable self-warming eyelid masks twice daily for 12 weeks improved symptoms more than hot towels; mild adverse events in 37.5% vs 29.2%."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38990464/",
    "label": "Lee 2024, Ophthalmol Ther",
    "summary": "literature review (2004-2023) of warm compress methods for meibomian gland dysfunction; self-heating masks, microwavable masks and hot towels can all reach about 40C; suggests at least 10 minutes of moist heat."
   }
  ]
 },
 "p-remplenish-remplenish-myo-nozzle-and-straw-level-2": {
  "ingredientScience": [
   {
    "name": "Resistance nozzle and straw (oral myofunctional exercise while drinking)",
    "text": "Works tongue, lip and throat muscles. A meta-analysis of 9 adult studies (120 people) found myofunctional exercises lowered apnea-hypopnea index by about 14 events/hour and reduced snoring (Camacho 2015); those used therapist-taught exercise programs, not this device, and the brand's figures come from unnamed surveys.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25348130/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-sleep-number-climate360-smart-bed": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41425186/",
    "label": "Weaver 2025, Front Sleep",
    "summary": "non-randomized pre-post pilot, 64 hot sleepers (89% women, mean age 48) using cooling bed sheets for 6 weeks; PSQI improved 1.9 points, reported night sweating fell; no control group and tests sheets, not this bed."
   }
  ],
  "ingredientScience": [
   {
    "name": "Active cooling and warming (each side adjustable)",
    "text": "Lets each sleeper keep the bed cooler or warmer. NIA advises a cooler bedroom, a fan and adjustable bedding for night sweats; a 64-person uncontrolled pilot of cooling sheets reported less night sweating and better sleep quality (Weaver 2025). No study of this bed was found.",
    "citations": [
     {
      "url": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
      "label": "nia.nih.gov"
     }
    ]
   },
   {
    "name": "Adjustable-firmness air mattress with adjustable base",
    "text": "Comfort and positioning. Mayo Clinic says raising the head of the bed about 4 inches may help snoring; no study of this mattress's firmness feature was found.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/snoring/diagnosis-treatment/drc-20377701",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-snooz-original-white-noise-machine": {
  "ingredientScience": [
   {
    "name": "Real-fan white noise",
    "text": "Masks sudden outside sounds with steady sound. NHS advises a quiet bedroom for better sleep, but a systematic review of 38 studies rated evidence that continuous noise improves sleep as very low quality (Riedy 2020).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33007706/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-soundhealth-spatial-sleep-headband": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.13078/jsm.250006",
    "label": "Lin 2025, J Sleep Med",
    "summary": "single-group pre-post study, 20 adults with moderate-to-severe insomnia using customized binaural beats for 4 weeks; Insomnia Severity Index fell from 19.8 to 8.5 with no adverse events; no control group, and authors include the brand's team (cited on the brand page)."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33007706/",
    "label": "Riedy 2020, Sleep Med Rev",
    "summary": "systematic review of 38 studies of continuous white or broadband noise and sleep; results ranged from better to worse sleep and the evidence that noise improves sleep was rated very low quality (GRADE), with possible harm to sleep and hearing."
   }
  ],
  "ingredientScience": [
   {
    "name": "Bone-conduction low-frequency sound tuned by face scan",
    "text": "Plays personalized sound through the forehead to promote relaxation. The only study is a brand-linked, uncontrolled 20-person pilot (Lin 2025); broader research on sound as a sleep aid is very low quality (Riedy 2020).",
    "citations": [
     {
      "url": "https://doi.org/10.13078/jsm.250006",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-swanwick-sleep-swannies-classic-black-formerly-night-swannies-image": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37192881/",
    "label": "Shechter 2020, SLEEP Advances",
    "summary": "systematic review and meta-analysis of 12 studies of evening blue-light reduction; amber or blue-blocking lenses gave small-to-medium gains in sleep efficiency (g 0.31, CI crossing zero) and total sleep time (g 0.32), larger on self-report; mixed evidence."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37593770/",
    "label": "Singh 2023, Cochrane",
    "summary": "17 RCTs of blue-light filtering spectacle lenses (5-156 people each); mostly low-certainty evidence, and effects on sleep quality could not be determined."
   }
  ],
  "ingredientScience": [
   {
    "name": "Amber-tinted CR-39 lenses",
    "text": "Filter blue light in the evening. A meta-analysis found small, mixed sleep benefits from amber or blue-blocking lenses (Shechter 2020), while a Cochrane review could not determine any effect on sleep (Singh 2023).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37593770/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-tempur-pedic-tempur-ergo-prosmart-base": {
  "howToUse": {
   "intro": "Tempur-Pedic's page gives these setup steps for the smart features; delivery includes in-home setup.",
   "steps": [
    "Have the base set up by the delivery team, which also removes packaging.",
    "Connect the base to 2.4 GHz or 5 GHz Wi-Fi and install the Sleeptracker-AI app (iOS 15+ or Android 9+).",
    "During app setup, choose which side of the bed you sleep on.",
    "Turn on Snore Response in the app; when snoring is detected the head raises about 12 degrees.",
    "Spread weight evenly over head and foot sections (up to 650 lb per base)."
   ],
   "sourceUrl": "https://www.tempurpedic.com/bases-and-foundations/power-bases/v/3976/",
   "sourceLabel": "tempurpedic.com"
  },
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28647854/",
    "label": "Souza 2017, Sleep Breath",
    "summary": "within-subject polysomnography study, 25 people with obstructive sleep apnea; a 7.5 degree head-of-bed elevation lowered the apnea-hypopnea index from 15.7 to 10.7 events/hour; small and uncontrolled, and not this base."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26657174/",
    "label": "Chen 2015, Sci Rep",
    "summary": "prospective 3-night study, 25 adults with position-dependent sleep apnea; a head-positioning pillow cut the snoring index from 218 to 115 events/hour; small and short."
   }
  ],
  "ingredientScience": [
   {
    "name": "Head lift with Snore Response (about 12 degrees)",
    "text": "Raises the head when snoring is detected. Mayo Clinic says raising the head of the bed about 4 inches may help snoring, and a 25-person study found head-of-bed elevation lowered sleep apnea events (Souza 2017); the Snore Response feature itself has not been studied.",
    "citations": [
     {
      "url": "https://www.mayoclinic.org/diseases-conditions/snoring/diagnosis-treatment/drc-20377701",
      "label": "mayoclinic.org"
     }
    ]
   }
  ]
 },
 "p-truvaga-plus": {
  "ingredientScience": [
   {
    "name": "Handheld neck (cervical) vagus nerve stimulation, 2-minute sessions",
    "text": "Electrical stimulation of the vagus nerve aimed at calming stress. A meta-analysis of 6 studies (336 people) found ear-based vagus stimulation improved insomnia scores with low to very low certainty (de Oliveira 2025); that tested ear devices, not neck devices, and Truvaga's own data is a 34-person brand survey.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.neurom.2025.04.001",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-venture-pal-topical-magnesium-cream-4-fl-oz": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28788060/",
    "label": "Grober 2017, Nutrients",
    "summary": "narrative review of transdermal magnesium; concludes claims that magnesium creams, oils and sprays absorb through skin and work as well as or better than oral magnesium are scientifically unsupported."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "systematic review and meta-analysis of 3 RCTs (151 older adults) of ORAL magnesium; sleep onset about 17 minutes faster, total sleep time change not significant; low to very low quality evidence. Not a study of skin creams."
   }
  ]
 },
 "p-vio2-mouth-tape": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/snoring/diagnosis-treatment/drc-20377701",
    "label": "Mayo Clinic: Snoring, diagnosis and treatment",
    "summary": "Home steps include side sleeping, raising the head of the bed, weight loss, avoiding alcohol before bed and treating nasal congestion; see a doctor for breathing pauses, gasping or daytime sleepiness."
   },
   {
    "url": "https://www.nhlbi.nih.gov/health/sleep-apnea",
    "label": "NHLBI: Sleep apnea",
    "summary": "Snoring and gasping can signal sleep apnea, which is treated with breathing devices such as CPAP, lifestyle changes or surgery; mouth taping is not listed as a treatment."
   }
  ]
 },
 "p-wevana-tabs-wireless-emdr-tappers-for-calm-focus-and-sleep": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/41229305/",
    "label": "Stingl 2025, BJPsych Open",
    "summary": "within-subject lab study, 40 women (20 with PTSD, 20 controls) recalling stressful events; visual and tactile bilateral stimulation changed frontal EEG and lowered physiological arousal; short lab sessions, not this device, and no sleep outcomes."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27732592/",
    "label": "Amano 2016, PLoS ONE",
    "summary": "within-subject brain-imaging study, 15 healthy volunteers; tactile bilateral stimulation during pleasant-memory recall induced relaxed feelings and changed prefrontal activity; tiny sample, not this device."
   }
  ],
  "ingredientScience": [
   {
    "name": "Alternating left-right vibration (bilateral tactile stimulation)",
    "text": "EMDR-inspired rhythmic buzzing intended to lower stress. Small lab studies show tactile bilateral stimulation can lower physiological arousal for a short time (Stingl 2025, n=40), but no study of this device or of bilateral stimulation for sleep or focus was found.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/41229305/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-yogasleep-dohm-classic": {
  "ingredientScience": [
   {
    "name": "Real-fan white noise",
    "text": "Masks sudden outside sounds with steady sound. NHS advises a quiet bedroom for better sleep, but a systematic review of 38 studies rated evidence that continuous noise improves sleep as very low quality (Riedy 2020).",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33007706/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-1up-nutrition-hormone-support-plus": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28544572/",
    "label": "Pundir 2017, BJOG",
    "summary": "meta-analysis of 10 RCTs in women with PCOS (362 on inositol); inositol improved ovulation (RR 2.3) and cycle frequency versus placebo, but evidence on pregnancy and live birth was lacking; PCOS only, not this combination product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29042448/",
    "label": "Unfer 2017, Endocr Connect",
    "summary": "meta-analysis of 9 RCTs (496 women with PCOS); myo-inositol lowered fasting insulin and HOMA insulin resistance, with only a non-significant trend for testosterone."
   },
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, Eur Psychiatry (conference abstract)",
    "summary": "meta-analysis of 14 RCTs of Vitex agnus-castus for PMS; large pooled effect versus placebo but extreme heterogeneity (I2 91%) and likely publication bias, so authors call the effect exploratory and probably overestimated."
   }
  ]
 },
 "p-ag1-agz-nightly-sleep-support-30ct": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
    "label": "Cheah 2021, PLoS ONE",
    "summary": "meta-analysis of 5 placebo-controlled RCTs (400 adults); ashwagandha extract gave a small improvement in sleep quality (SMD -0.59), larger in people with insomnia, at 600 mg/day or more and over 8+ weeks; limited safety data."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults) of oral magnesium; sleep onset about 17 minutes faster, total sleep time change not significant; low to very low quality evidence."
   }
  ]
 },
 "p-ag1-next-gen-pouch": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38248338/",
    "label": "Kirby 2024, Curr Issues Mol Biol",
    "summary": "in vitro gut model (SHIME) using donor stool, 48 hours; AG1 shifted some bacterial taxa and pathways but not diversity; lab model only, by authors affiliated with the maker."
   },
   {
    "url": "https://doi.org/10.3390/nutraceuticals3040035",
    "label": "Kirby 2023, Nutraceuticals",
    "summary": "in vitro gut model; AG1 raised short-chain fatty acid production about 42% versus blank control; lab model only, maker-affiliated authors, no human outcomes."
   }
  ]
 },
 "p-arrae-arrae-hair-protein": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28879195/",
    "label": "Patel 2017, Skin Appendage Disord",
    "summary": "review of biotin for hair loss; only 18 case reports, mostly in people with deficiency or an underlying condition; evidence limited."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39148962/",
    "label": "Yelich 2024, J Clin Aesthet Dermatol",
    "summary": "literature review of 3 studies; the best one, a double-blind placebo-controlled trial, found no difference between biotin and placebo for hair growth."
   }
  ]
 },
 "p-arrae-bloat-fast-acting-digestive-support-capsules": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37323050/",
    "label": "Baez 2023, Cochrane",
    "summary": "systematic review of RCTs of non-Chinese herbal medicines for functional dyspepsia; ginger and some other herbs improved symptoms versus placebo, mostly low or very low certainty; not this blend."
   }
  ]
 },
 "p-arrae-mb-1": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.6000/1929-5634.2013.02.01.7",
    "label": "McLendon 2013, J Nutr Ther",
    "summary": "systematic review of 3 RCTs (214 overweight adults) of African mango extract; 4-12 kg more loss than placebo over 4-10 weeks, but trials were small, short and from few sites."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://ods.od.nih.gov/factsheets/WeightLoss-Consumer/",
    "label": "NIH ODS: Dietary Supplements for Weight Loss",
    "summary": "Little evidence that weight-loss supplements work; African mango and chromium give at most very small losses, green tea extract has been linked to liver damage, and diet plus activity remain the proven approach."
   }
  ]
 },
 "p-azo-daily-pre-menopause-support-capsules-sold-under-the-azo-menopaus": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane",
    "summary": "16 RCTs (2,027 women) of black cohosh; no significant difference from placebo in hot flush frequency (3 trials, 393 women) or vasomotor scores; evidence inconclusive."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/15243277/",
    "label": "Crisafulli 2004, Menopause",
    "summary": "1-year double-blind RCT, 90 early postmenopausal women; genistein 54 mg/day cut hot flush frequency about 22-29% versus placebo, less than hormone therapy; higher dose than AZO's 30 mg."
   }
  ]
 },
 "p-azo-menopause-relief-daytime-gummies": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/15243277/",
    "label": "Crisafulli 2004, Menopause",
    "summary": "1-year double-blind RCT, 90 early postmenopausal women; genistein 54 mg/day cut hot flush frequency about 22-29% versus placebo, less than hormone therapy; higher dose than AZO's 30 mg."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/16390772/",
    "label": "Albertazzi 2005, Climacteric",
    "summary": "randomized placebo-controlled crossover, 100 postmenopausal women; genistein 90 mg/day lowered hot flush scores about 30% from baseline but not significantly more than placebo."
   }
  ]
 },
 "p-beam-dream-sleep-powder-bedtime-hot-cocoa-for-sleep": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23691095/",
    "label": "Ferracioli-Oda 2013, PLoS ONE",
    "summary": "meta-analysis of 19 placebo-controlled RCTs (1,683 people) with primary sleep disorders; melatonin shortened time to fall asleep by about 7 minutes and added about 8 minutes of sleep; modest effects."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults) of oral magnesium; sleep onset about 17 minutes faster, total sleep time change not significant; low to very low quality evidence."
   }
  ]
 },
 "p-beam-glow-by-jenn-todryk-women-s-hormone-balancing-superblend": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, Eur Psychiatry (conference abstract)",
    "summary": "meta-analysis of 14 RCTs of Vitex agnus-castus (chasteberry) for PMS; large pooled benefit over placebo but extreme heterogeneity (I2 91%) and likely publication bias, so the effect is called exploratory and probably overestimated."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/10334745/",
    "label": "Wyatt 1999, BMJ",
    "summary": "systematic review of 9 placebo-controlled trials (940 women); vitamin B6 improved overall PMS symptoms (OR 2.32) and premenstrual depression, but trial quality was low; doses up to 100 mg/day."
   }
  ]
 },
 "p-beautyfit-beautybalance-hormonal-balance": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/10334745/",
    "label": "Wyatt 1999, BMJ",
    "summary": "systematic review of 9 placebo-controlled trials (940 women); vitamin B6 improved overall PMS symptoms (OR 2.32) and premenstrual depression, but trial quality was low; doses up to 100 mg/day."
   },
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, Eur Psychiatry (conference abstract)",
    "summary": "meta-analysis of 14 RCTs of Vitex agnus-castus (chasteberry) for PMS; large pooled benefit over placebo but extreme heterogeneity (I2 91%) and likely publication bias, so the effect is called exploratory and probably overestimated."
   }
  ]
 },
 "p-biocol-labs-something-for-dreaming": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23691095/",
    "label": "Ferracioli-Oda 2013, PLoS ONE",
    "summary": "meta-analysis of 19 placebo-controlled RCTs (1,683 people) with primary sleep disorders; melatonin shortened time to fall asleep by about 7 minutes and added about 8 minutes of sleep; modest effects."
   },
   {
    "url": "https://doi.org/10.31989/ffhd.v9i5.593",
    "label": "Takara 2019, Funct Foods Health Dis",
    "summary": "double-blind RCT, 44 Japanese adults with anxiety; passionflower extract 200 mg/day for 12 weeks improved some quality-of-life scores but not sleep scores."
   }
  ]
 },
 "p-biologica-midlife-essentials-daily-effervescent-multivitamin-drink-f": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34463070/",
    "label": "Lopresti 2021, J Menopausal Med",
    "summary": "12-week double-blind placebo-controlled RCT, 86 perimenopausal women; affron saffron 14 mg twice daily improved some psychological symptom scores but not vasomotor, somatic or other quality-of-life measures; well tolerated."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42389708/",
    "label": "Lopresti 2026, Front Nutr",
    "summary": "12-week double-blind placebo-controlled RCT, 86 women aged 50-70 with low mood and poor sleep; affron 28 mg/day cut depression scores more than placebo (d=0.48) and eased sleep-related impairment, but not sleep disturbance; secondary outcomes exploratory."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31434935/",
    "label": "Madempudi 2019, Sci Rep",
    "summary": "8-week double-blind placebo-controlled RCT, 136 adults with IBS; Bacillus coagulans Unique IS2 2 billion CFU/day reduced abdominal pain and increased complete bowel movements. Manufacturer-affiliated authors; IBS patients, not the finished drink."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review/meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; a sleep outcome was pooled but its direction is unclear and many intervals were wide."
   }
  ]
 },
 "p-biologica-postmenopause-essentials-daily-effervescent-multivitamin-f": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31434935/",
    "label": "Madempudi 2019, Sci Rep",
    "summary": "8-week double-blind placebo-controlled RCT, 136 adults with IBS; Bacillus coagulans Unique IS2 2 billion CFU/day reduced abdominal pain and increased complete bowel movements. Manufacturer-affiliated authors; IBS patients, not the finished drink."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31860103/",
    "label": "Yao 2019, JAMA Netw Open",
    "summary": "meta-analysis; vitamin D alone did not reduce fractures, while calcium plus vitamin D lowered any fracture about 6% and hip fracture about 16%; trial doses were generally higher than a multivitamin's calcium."
   }
  ]
 },
 "p-biologica-primary-essentials-daily-drinkable-multivitamin-for-women": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, Eur Psychiatry (conference abstract)",
    "summary": "meta-analysis of 14 RCTs of Vitex agnus-castus (chasteberry) for PMS/PMDD; large pooled benefit over placebo, but extreme heterogeneity (I2 91%), high risk of bias and likely publication bias, so effects are probably overestimated."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33598475/",
    "label": "Jackson 2021, Front Nutr",
    "summary": "8-week double-blind RCT, 56 healthy adults; saffron extract 30 mg/day lowered depression scores versus placebo. Small, mixed-sex sample, not a menstrual or menopause population."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31434935/",
    "label": "Madempudi 2019, Sci Rep",
    "summary": "8-week double-blind placebo-controlled RCT, 136 adults with IBS; Bacillus coagulans Unique IS2 2 billion CFU/day reduced abdominal pain and increased complete bowel movements. Manufacturer-affiliated authors; IBS patients, not the finished drink."
   }
  ]
 },
 "p-blume-superbelly-acai-pomegranate": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19922649/",
    "label": "Kalman 2009, BMC Gastroenterol",
    "summary": "4-week double-blind placebo-controlled RCT, 61 adults with after-meal gas; B. coagulans GBI-30 6086 improved abdominal pain and total GI symptom scores, with only a trend for bloating/distension (p=0.061). Small, short; the probiotic alone, not this drink."
   }
  ]
 },
 "p-blume-superbelly-acai-pomegranate-superbelly-gut-building-hydration": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19922649/",
    "label": "Kalman 2009, BMC Gastroenterol",
    "summary": "4-week double-blind placebo-controlled RCT, 61 adults with after-meal gas; B. coagulans GBI-30 6086 improved abdominal pain and total GI symptom scores, with only a trend for bloating/distension (p=0.061). Small, short; the probiotic alone, not this drink."
   }
  ]
 },
 "p-bonafide-clairvee-vaginal-pre-probiotic": {
  "whoItsFor": [
   "Women who get repeat vaginal odor, itching or discharge and want a non-prescription add-on to support the vaginal microbiome",
   "Women whose yeast infections keep coming back after treatment, alongside clinician care",
   "Not the pick if you have a milk allergy or concerns about dairy: lactoferrin is milk-derived (brand warning)",
   "Not the pick in place of testing and treatment for a new infection; BV needs prescription antibiotics (CDC)"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30565745/",
    "label": "Russo 2018, Mycoses",
    "summary": "RCT, 48 women with recurrent vaginal yeast infection, all treated with clotrimazole first; an oral capsule of L. acidophilus GLA-14, L. rhamnosus HN001 and lactoferrin cut recurrences at 6 months (29% vs 100% on placebo) and eased itching and discharge. Small; first author works for the ingredient maker; label strain IDs not confirmed as identical."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35005777/",
    "label": "Cooke 2022, Cochrane",
    "summary": "23 RCTs (2,212 women) of treatments for recurrent vaginal yeast infection; antifungals may reduce recurrence (low certainty); probiotic and other complementary options rest on few small, high-risk-of-bias trials."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/bacterial-vaginosis/about/index.html",
    "label": "CDC: About Bacterial Vaginosis",
    "summary": "BV can cause thin gray discharge, fishy odor and itching; it is treated with prescription antibiotics and can come back. The page does not recommend probiotics."
   },
   {
    "url": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety",
    "label": "NCCIH: Probiotics, usefulness and safety",
    "summary": "Probiotic effects are strain-specific; supplements are not FDA-approved; ask a clinician first and don't use them to delay care."
   }
  ],
  "ingredientScience": [
   {
    "name": "Lactobacillus acidophilus + Lactobacillus rhamnosus (5 billion CFU)",
    "text": "Oral probiotics meant to support a Lactobacillus-dominant vaginal microbiome. In one 48-woman RCT, an oral capsule of L. acidophilus GLA-14, L. rhamnosus HN001 and lactoferrin taken after clotrimazole cut yeast recurrences at 6 months versus placebo; Clairvee's label does not name strain IDs.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/30565745/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Lactoferrin (50 mg)",
    "text": "Milk protein that binds iron and is used to make it harder for pathogens to grow. Tested only as part of the probiotic combination in small trials; a Cochrane review rates complementary options for recurrent yeast infection as low-certainty.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/35005777/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-bonafide-gut-probiotic": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21436726/",
    "label": "Ringel-Kulka 2011, J Clin Gastroenterol",
    "summary": "8-week double-blind placebo-controlled RCT, 60 adults with non-constipation functional bowel disorders; L. acidophilus NCFM plus B. lactis Bi-07 eased bloating at 4 weeks (borderline at 8). Specific strains; this label does not name its strains."
   }
  ]
 },
 "p-bonafide-multi-vitamin": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31860103/",
    "label": "Yao 2019, JAMA Netw Open",
    "summary": "meta-analysis; vitamin D alone did not reduce fractures, while calcium plus vitamin D lowered any fracture about 6% and hip fracture about 16%; trial doses were generally higher than a multivitamin's calcium."
   }
  ]
 },
 "p-bonafide-ristela": {
  "whoItsFor": [
   "Sexually active women who want hormone-free support for arousal and orgasm",
   "Women around menopause noticing slower arousal who are willing to take it daily for about two months",
   "Not the pick if you want something on-demand: the brand says it is taken daily for 2 months, not before sex",
   "Not the pick if you take medicines or have health conditions and haven't checked with a clinician; Mayo notes supplements for sex drive are poorly studied and can interact"
  ],
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.jsxm.2019.03.525",
    "label": "Parish 2019, J Sex Med (conference abstract)",
    "summary": "summary of 3 RCTs (263 women, 60 days) of the Ristela formula; reported improvements in overall FSFI sexual function and vaginal dryness. Abstract only, no effect sizes, likely sponsor-linked."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33801678/",
    "label": "Cieri-Hutcherson 2021, Pharmacy",
    "summary": "systematic review of 5 RCTs and 2 non-randomized studies of L-arginine (alone or combined) for women's sexual desire/arousal problems; 6 of 7 reported better FSFI scores, but 4 had risk-of-bias concerns and designs varied."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/low-sex-drive-in-women/diagnosis-treatment/drc-20374561",
    "label": "Mayo Clinic: Low sex drive in women, treatment",
    "summary": "Counseling, medication review and prescription options come first; Mayo says herbal and supplement products are unregulated, often poorly studied and should be discussed with a clinician."
   }
  ],
  "ingredientScience": [
   {
    "name": "L-arginine (800 mg) + L-citrulline (800 mg)",
    "text": "Amino acids that feed nitric oxide production, meant to improve blood flow. A systematic review found most small L-arginine combination studies in women reported better sexual function scores, but several had risk-of-bias concerns.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33801678/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Pycnogenol pine bark extract (80 mg)",
    "text": "Antioxidant extract intended to support blood-vessel function. Studied mostly alongside L-arginine; a meta-analysis in men with erectile dysfunction found most sexual-function outcomes no different from control.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37908749/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Full Ristela formula (with Rosvita rose hips)",
    "text": "Combination product. A conference summary of 3 RCTs (263 women, 60 days) reported better FSFI scores and less vaginal dryness; no full papers or effect sizes were found.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.jsxm.2019.03.525",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-bonafide-silvessa-oral-capsule": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39148962/",
    "label": "Yelich 2024, J Clin Aesthet Dermatol",
    "summary": "review of oral biotin for hair; only 3 studies qualified and the best (double-blind, placebo-controlled) found no difference from placebo."
   },
   {
    "url": "https://doi.org/10.1093/cdn/nzab037_084",
    "label": "Sylla 2021, Curr Dev Nutr (conference abstract)",
    "summary": "open-label, no control, 12 healthy women used a magnesium biotinate and arginine silicate capsule plus hair serum for 3 months; most self-reported better hair volume and nails. Funded by Bonafide's parent-linked JDS Therapeutics."
   }
  ]
 },
 "p-bonafide-women-s-daily-creatine-and-collagen-vanilla-powder": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29138605/",
    "label": "Chilibeck 2017, Open Access J Sports Med",
    "summary": "meta-analysis of 22 RCTs (721 adults aged ~57-70); creatine plus resistance training added about 1.4 kg more lean mass and more chest and leg press strength than training with placebo."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37717022/",
    "label": "Lin 2023, J Orthop Surg Res",
    "summary": "meta-analysis of 4 RCTs (507 people with knee osteoarthritis); collagen peptides reduced pain more than placebo (SMD -0.58, moderate certainty), but all trials had high risk of bias."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39070254/",
    "label": "Xu 2024, Front Nutr",
    "summary": "meta-analysis of 16 RCTs (492 adults); creatine monohydrate improved memory, attention and processing speed but not overall or executive function; low-to-moderate certainty."
   }
  ]
 },
 "p-cadence-sleep-hydration-sticks-cherry-sleep-hydration-sachets": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
    "label": "Cheah 2021, PLoS ONE",
    "summary": "meta-analysis of 5 placebo-controlled RCTs (400 adults); ashwagandha gave a small improvement in sleep quality (SMD -0.59), larger in insomnia and at 600 mg/day or more for 8+ weeks; limited safety data."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults) of oral magnesium for insomnia; fell asleep about 17 minutes faster, total sleep time not significantly changed; low to very low certainty."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review/meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; a sleep outcome was pooled but its direction is unclear and many intervals were wide."
   }
  ]
 },
 "p-cbb-13-in-1-womens-gummies": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane",
    "summary": "16 RCTs (2,027 women) of black cohosh; no significant difference from placebo in hot flush frequency (3 trials, 393 women); evidence inconclusive and heterogeneous."
   },
   {
    "url": "https://doi.org/10.1016/j.phyplu.2022.100326",
    "label": "Bower-Cargill 2022, Phytomedicine Plus",
    "summary": "systematic review of 57 studies (14 clinical trials) of maca root; some placebo-controlled dose-dependent effects on menopausal and sexual symptoms, but risk of bias was often unclear and doses too varied for meta-analysis."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nccih.nih.gov/health/black-cohosh",
    "label": "NCCIH: Black cohosh",
    "summary": "Reviews suggest possible benefit for hot flashes and overall menopause symptoms; rare liver injury cases reported; may not be safe in pregnancy, breastfeeding or hormone-sensitive conditions."
   }
  ]
 },
 "p-cranberry-supplement": {
  "ingredientScience": [
   {
    "name": "Pacran whole-fruit cranberry powder (500 mg per 2 softgels)",
    "text": "Cranberry with proanthocyanidins (PACs) that may stop E. coli sticking to the bladder wall. A Cochrane review found cranberry products probably reduce symptomatic UTIs in women with recurrent UTIs (RR 0.74). AZO's page notes FDA considers the evidence for its recurrent-UTI claim limited, and it gives no PAC amount.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37947276/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Vitamin C (120 mg)",
    "text": "Added for immune support per the brand; not the urinary active. AZO lists it for immune function only; it is not the reason the product is used for UTI prevention.",
    "citations": [
     {
      "url": "https://azoproducts.com/products/azo-cranberry-softgels-120ct",
      "label": "azoproducts.com"
     }
    ]
   }
  ]
 },
 "p-creatine-womens": {
  "ingredientScience": [
   {
    "name": "Creatine monohydrate (5 g per scoop)",
    "text": "Raises muscle creatine stores to support short, intense effort and strength gains with training. A meta-analysis of 22 RCTs in adults about 57-70 found creatine plus resistance training added about 1.4 kg more lean mass and more strength than training alone.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29138605/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Creatine monohydrate (brain effects)",
    "text": "Supports energy supply in brain cells. A meta-analysis of 16 small RCTs found modest gains in memory, attention and processing speed, with low-to-moderate certainty.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39070254/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-cymbiotika-liposomal-magnesium-complex": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults) of oral magnesium for insomnia; fell asleep about 17 minutes faster, total sleep time not significantly changed; low to very low certainty."
   }
  ]
 },
 "p-cymbiotika-liposomal-sleep": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35691474/",
    "label": "Salanitro 2022, Neurosci Biobehav Rev",
    "summary": "meta-analysis of 34 RCTs (1,014 adults, 984 children) with sleep or mental disorders; melatonin shortened time to fall asleep but did not reduce night awakenings; tolerability similar to placebo."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review/meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; a sleep outcome was pooled but its direction is unclear and many intervals were wide."
   }
  ]
 },
 "p-dr-anna-cabeca-mighty-maca-plus-superfood-drink-mix-for-hot-flashes": {
  "ingredientScience": [
   {
    "name": "Organic maca root (604 mg per scoop)",
    "text": "Andean root marketed for menopause symptoms, energy and mood. A systematic review of 14 trials found some placebo-controlled benefits for menopausal and sexual symptoms, but risk of bias was often unclear and doses varied widely.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.phyplu.2022.100326",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Green tea extract (~25 mg)",
    "text": "Small source of caffeine and antioxidants. The brand lists about 25 mg extract with a few mg of caffeine; no studies of this dose for symptoms were cited.",
    "citations": [
     {
      "url": "https://drannacabeca.com/products/mighty-maca-plus-16-servings",
      "label": "drannacabeca.com"
     }
    ]
   },
   {
    "name": "Iodine (~75 mcg per scoop)",
    "text": "Mineral for thyroid hormone. The brand advises people with Hashimoto's or thyroid conditions to start with half a scoop and consult their clinician because of the iodine.",
    "citations": [
     {
      "url": "https://drannacabeca.com/products/mighty-maca-plus-16-servings",
      "label": "drannacabeca.com"
     }
    ]
   }
  ]
 },
 "p-earthly-remedies-by-erin-hormone-balancer-2oz": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, Eur Psychiatry (conference abstract)",
    "summary": "meta-analysis of 14 RCTs of Vitex agnus-castus (chasteberry) for PMS/PMDD; large pooled benefit over placebo, but extreme heterogeneity (I2 91%), high risk of bias and likely publication bias, so effects are probably overestimated."
   }
  ]
 },
 "p-estroven-complete-menopause-relief-gummies": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
    "label": "Dubey 2024, J Biomed Res",
    "summary": "meta-analysis of 4 RCTs (390 women); rhapontic rhubarb extract ERr 731 lowered Menopause Rating Scale scores versus control (mean difference -15.1), with high heterogeneity; authors linked to a supplement company."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42416823/",
    "label": "Heger 2026, Front Pharmacol",
    "summary": "12-week placebo-controlled RCT (112 perimenopausal women, ERr 731 4 mg/day) then a 52-week open-label extension (89 women); menopause symptom scores fell versus placebo. The extension had no control group."
   }
  ],
  "ingredientScience": [
   {
    "name": "Rhapontic rhubarb root extract (ERr 731, 4 mg)",
    "text": "Plant extract that acts on estrogen receptor beta; hormone-free. A meta-analysis of 4 RCTs (390 women) found lower menopause symptom scores than control, and a 112-woman RCT agreed; trials are small and partly industry-linked.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-estroven-complete-multi-symptom-menopause-relief": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
    "label": "Dubey 2024, J Biomed Res",
    "summary": "meta-analysis of 4 RCTs (390 women); rhapontic rhubarb extract ERr 731 lowered Menopause Rating Scale scores versus control (mean difference -15.1), with high heterogeneity; authors linked to a supplement company."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42416823/",
    "label": "Heger 2026, Front Pharmacol",
    "summary": "12-week placebo-controlled RCT (112 perimenopausal women, ERr 731 4 mg/day) then a 52-week open-label extension (89 women); menopause symptom scores fell versus placebo. The extension had no control group."
   }
  ],
  "ingredientScience": [
   {
    "name": "Rhapontic rhubarb root extract (ERr 731, 4 mg)",
    "text": "Plant extract that acts on estrogen receptor beta; hormone-free. A meta-analysis of 4 RCTs (390 women) found lower menopause symptom scores than control, and a 112-woman RCT agreed; trials are small and partly industry-linked.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-estroven-maximum-strength-menopause-relief": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22433977/",
    "label": "Taku 2012, Menopause",
    "summary": "meta-analysis of double-blind RCTs of extracted soy isoflavones (median 54 mg, 6 weeks to 12 months); hot flash frequency fell about 21% and severity about 26% more than placebo, with high heterogeneity."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane",
    "summary": "16 RCTs (2,027 women) of black cohosh; no significant difference from placebo in hot flush frequency (3 trials, 393 women); evidence inconclusive and heterogeneous."
   }
  ],
  "ingredientScience": [
   {
    "name": "Black cohosh root extract",
    "text": "Herb used for hot flashes. A Cochrane review found no significant hot flush reduction versus placebo; NCCIH notes possible benefit in newer reviews and rare liver-injury reports.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Soy isoflavones",
    "text": "Plant estrogens (genistein, daidzein). A meta-analysis of double-blind RCTs found isoflavones cut hot flash frequency about 21% and severity about 26% versus placebo, with high heterogeneity.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/22433977/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Green tea + yerba mate extracts",
    "text": "Natural caffeine sources (52 mg per caplet) for energy. The brand states 52 mg caffeine per caplet, about an 8 oz cup of black tea, and suggests taking it earlier in the day.",
    "citations": [
     {
      "url": "https://estroven.com/products/menopause-stress-relief-energy-boost",
      "label": "estroven.com"
     }
    ]
   }
  ]
 },
 "p-estroven-menopause-relief-pre-menopause": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/17274828/",
    "label": "Oben 2007, Lipids Health Dis",
    "summary": "double-blind placebo-controlled trial, 153 completers aged 19-54 (39% men); Cissus quadrangularis CQR-300 300 mg/day reduced body fat, cholesterol and fasting glucose versus placebo. Small single-group research team in Cameroon; not a menopause population."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22433977/",
    "label": "Taku 2012, Menopause",
    "summary": "meta-analysis of double-blind RCTs of extracted soy isoflavones (median 54 mg, 6 weeks to 12 months); hot flash frequency fell about 21% and severity about 26% more than placebo, with high heterogeneity."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane",
    "summary": "16 RCTs (2,027 women) of black cohosh; no significant difference from placebo in hot flush frequency (3 trials, 393 women); evidence inconclusive and heterogeneous."
   }
  ]
 },
 "p-estroven-menopause-relief-sleep-cool": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35691474/",
    "label": "Salanitro 2022, Neurosci Biobehav Rev",
    "summary": "meta-analysis of 34 RCTs (1,014 adults, 984 children) with sleep or mental disorders; melatonin shortened time to fall asleep but did not reduce night awakenings; tolerability similar to placebo."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22433977/",
    "label": "Taku 2012, Menopause",
    "summary": "meta-analysis of double-blind RCTs of extracted soy isoflavones (median 54 mg, 6 weeks to 12 months); hot flash frequency fell about 21% and severity about 26% more than placebo, with high heterogeneity."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane",
    "summary": "16 RCTs (2,027 women) of black cohosh; no significant difference from placebo in hot flush frequency (3 trials, 393 women); evidence inconclusive and heterogeneous."
   }
  ]
 },
 "p-eu-natural-conception-for-her-fertility-aid-and-multi-w-coq10": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
    "label": "Greff 2023, Reprod Biol Endocrinol",
    "summary": "meta-analysis of 26 RCTs (1,691 women with PCOS); inositol made regular cycles more likely (RR 1.79) and lowered testosterone and insulin measures versus placebo. PCOS only."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30570133/",
    "label": "Showell 2018, Cochrane",
    "summary": "13 RCTs (1,472 subfertile women with PCOS); evidence that inositol improves live birth or pregnancy was very low quality and uncertain; not enough to support routine use."
   }
  ]
 },
 "p-foria-mello-magnesium-superblend-mello-magnesium-pouch": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults) of oral magnesium for insomnia; fell asleep about 17 minutes faster, total sleep time not significantly changed; low to very low certainty."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review/meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; a sleep outcome was pooled but its direction is unclear and many intervals were wide."
   }
  ]
 },
 "p-garden-of-life-organics-sleep-well-30-tablets-formerly-mykind-organi": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33086877/",
    "label": "Shinjyo 2020, J Evid Based Integr Med",
    "summary": "systematic review/meta-analysis (60 studies; sleep-quality analysis 10 studies, 1,065 people); valerian may improve subjective sleep quality, but earlier results were inconsistent and extract quality varies."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review/meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; a sleep outcome was pooled but its direction is unclear and many intervals were wide."
   }
  ]
 },
 "p-gina-mineralize": {
  "whoItsFor": [
   "Active adults who want a mineral and shilajit drink around workouts, per the brand",
   "People exploring mineral support for low energy after common causes like poor sleep or anemia are ruled out",
   "Not the pick if you want to know exact doses: the brand page lists no ingredients, amounts, directions or warnings"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30728074/",
    "label": "Keller 2019, J Int Soc Sports Nutr",
    "summary": "8-week RCT, 63 recreationally active men; shilajit 500 mg/day (not 250 mg) reduced the drop in muscle strength during a fatigue test versus placebo. Men only, muscle fatigue rather than tiredness."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://medlineplus.gov/ency/article/003088.htm",
    "label": "MedlinePlus: Fatigue",
    "summary": "Fatigue often comes from anemia, poor sleep, depression, thyroid problems or medicines; sleep, diet, exercise and stress care help, and unexplained or lasting fatigue needs a clinician."
   }
  ]
 },
 "p-good-kitty-uti-biome-shield": {
  "clinicalSources": [
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults",
    "label": "NIDDK: Bladder infection (UTI) in adults",
    "summary": "Burning, frequent urges and lower belly pain are typical; diagnosis needs lab tests and antibiotics are the main treatment, so a supplement should not replace care for an active infection."
   },
   {
    "url": "https://www.nccih.nih.gov/health/cranberry",
    "label": "NCCIH: Cranberry",
    "summary": "Cranberry may lower the risk of recurrent UTIs in women by about 25%, but evidence is inconsistent; it is not a treatment for an existing UTI, and people on warfarin should ask a provider first."
   }
  ]
 },
 "p-goodcycle-dailybasis": {
  "clinicalSources": [
   {
    "url": "https://ods.od.nih.gov/factsheets/MVMS-Consumer/",
    "label": "NIH ODS: Multivitamin/mineral supplements",
    "summary": "Multivitamins show little or no benefit for most diseases but can fill nutrient gaps; stacking products can push iron, vitamin A, zinc, niacin and folic acid past upper limits, so check with a provider."
   }
  ]
 },
 "p-hairlove-hairlove-growth-complex": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39148962/",
    "label": "Yelich 2024, J Clin Aesthet Dermatol",
    "summary": "systematic review of 3 studies; the best one, a double-blind placebo-controlled trial, found no difference between biotin and placebo for hair growth."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28879195/",
    "label": "Patel 2017, Skin Appendage Disord",
    "summary": "review of biotin for hair loss; only 18 case reports, mostly in people with deficiency or an underlying condition; no evidence it helps healthy people."
   }
  ]
 },
 "p-happy-v-the-menopause-complete-kit-menopause-relief-am-pm-d-mannose": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37068952/",
    "label": "Williams 2023, Cochrane",
    "summary": "50 RCTs (8,857 people); cranberry products cut symptomatic, culture-verified UTIs (RR 0.70, moderate certainty) and probably in women with recurrent UTIs (RR 0.74, 8 trials, 1,555 women); little benefit in pregnancy or older institutionalised men; products and doses varied."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36041061/",
    "label": "Cooper 2022, Cochrane",
    "summary": "7 RCTs (719 people) of D-mannose to prevent or treat UTI; too few and too varied to pool, very low to low certainty, so there is little evidence either way."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/24323914/",
    "label": "Lethaby 2013, Cochrane",
    "summary": "43 RCTs (4,364 women) of phytoestrogens; red clover extract (Promensil) did not significantly cut daily hot flushes vs placebo, while genistein trials above 30 mg/day consistently reduced them; small trials with risk of bias."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34553463/",
    "label": "Gopal 2021, J Obstet Gynaecol Res",
    "summary": "8-week double-blind placebo-controlled RCT, 100 perimenopausal women (91 completed); ashwagandha root extract 300 mg twice daily lowered Menopause Rating Scale scores. Small, short, higher dose than 75 mg here."
   }
  ],
  "ingredientScience": [
   {
    "name": "Cranberry (PACran whole fruit powder, 500 mg)",
    "text": "Proanthocyanidins thought to stop E. coli sticking to the bladder wall. A 2023 Cochrane review of 50 trials found cranberry products cut culture-verified UTIs (RR 0.70) and probably helps women with recurrent UTIs; NCCIH calls the evidence inconsistent.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37068952/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "D-mannose (500 mg)",
    "text": "Sugar proposed to bind E. coli in urine so it is flushed out. A 2022 Cochrane review (7 RCTs, 719 people) found too little, low-certainty evidence to say whether D-mannose prevents or treats UTIs.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36041061/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Genistein (40 mg, AM)",
    "text": "Soy isoflavone (plant estrogen) for hot flashes. Cochrane 2013 found trials of genistein above 30 mg/day consistently reduced hot flushes, though trials were small and at risk of bias.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/24323914/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Red clover extract (75 mg, PM)",
    "text": "Isoflavone source marketed for menopause symptoms. Cochrane 2013 found red clover extract did not significantly reduce daily hot flushes vs placebo.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/24323914/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Sensoril ashwagandha (75 mg AM + 75 mg PM)",
    "text": "Adaptogen herb for stress and sleep. A meta-analysis of 5 RCTs found a small sleep-quality benefit mainly at 600 mg/day or more; one RCT in perimenopausal women used 600 mg/day, far above 150 mg here.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-heraure-hermag-magnesium": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults) of oral magnesium for insomnia; fell asleep about 17 minutes faster, total sleep time not significantly changed; low to very low certainty."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review and meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; the direction of sleep effects was unclear."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/",
    "label": "NIH ODS: Magnesium fact sheet",
    "summary": "Covers oral magnesium; the upper limit from supplements is 350 mg a day for adults, and kidney problems raise the risk of too much magnesium."
   },
   {
    "url": "https://www.nhs.uk/conditions/insomnia/",
    "label": "NHS: Insomnia",
    "summary": "Self-help (regular sleep times, a wind-down hour, dark quiet room) and CBT come first; pharmacy sleep aids may help only 1 to 2 weeks."
   }
  ]
 },
 "p-hum-nutrition-hormone-balance-pms-hormone-support-formerly-moody-bir": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, Eur Psychiatry (conference abstract)",
    "summary": "meta-analysis of 14 RCTs of chasteberry for PMS/PMDD; large pooled benefit over placebo, but extreme heterogeneity (I2 91%), high risk of bias and likely publication bias."
   }
  ]
 },
 "p-inositol-wholesome": {
  "ingredientScience": [
   {
    "name": "Myo-inositol (2,000 mg)",
    "text": "Insulin-signalling molecule used to support ovulation and metabolic health in PCOS. A meta-analysis of 9 RCTs in PCOS found myo-inositol lowered fasting insulin and insulin resistance; a larger 2023 meta-analysis (26 RCTs) found inositol made regular cycles more likely.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29042448/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "D-chiro-inositol (50 mg)",
    "text": "Second inositol form, given here in a 40:1 ratio. Greff 2023 pooled myo- and D-chiro-inositol trials in PCOS and found more regular cycles and lower testosterone vs placebo; evidence on pregnancy and live birth remains very low quality.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-juna-nightcap-sleep-gummies": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23691095/",
    "label": "Ferracioli-Oda 2013, PLoS ONE",
    "summary": "meta-analysis of 19 placebo-controlled RCTs (1,683 people) with primary sleep disorders; melatonin shortened time to fall asleep by about 7 minutes and added about 8 minutes of sleep; modest effects."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31006899/",
    "label": "Hieu 2019, Phytother Res",
    "summary": "meta-analysis of 12 randomized or quasi-randomized trials of chamomile; improved sleep quality and generalized anxiety scores, but no effect on insomnia severity; small trials."
   }
  ]
 },
 "p-ka-chava-chocolate-ka-chava-all-in-one-nutrition-shake": {
  "howToUse": {
   "intro": "Ka'Chava's own directions for one shake.",
   "steps": [
    "Add 2 packed scoops (one 62 g serving) to a blender or shaker.",
    "Add 12 to 14 oz of ice-cold water, counting the ice.",
    "Blend or shake until smooth; add more ice for a thicker shake.",
    "Have it as a breakfast, lunch or dinner."
   ],
   "sourceUrl": "https://www.kachava.com/how-to-make-kachava",
   "sourceLabel": "kachava.com"
  },
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30675990/",
    "label": "Astbury 2019, Obes Rev",
    "summary": "meta-analysis of 23 RCTs (7,884 adults with overweight or obesity); meal-replacement programmes gave about 1.4 kg more weight loss than comparison diets. Structured programmes, not this shake."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35816465/",
    "label": "van der Schoot 2022, Am J Clin Nutr",
    "summary": "meta-analysis of 16 RCTs (1,251 adults with chronic constipation); fiber supplements improved response (RR 1.48), stool frequency and consistency but caused more gas; psyllium above 10 g/day for 4+ weeks looked best; high heterogeneity."
   }
  ],
  "ingredientScience": [
   {
    "name": "Plant protein (25 g per serving)",
    "text": "Makes the shake a meal replacement with 240 calories. A meta-analysis of 23 RCTs found structured meal-replacement programmes gave about 1.4 kg more weight loss than comparison diets.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/30675990/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Dietary fiber (6 g per serving)",
    "text": "Adds to daily fiber intake. Fiber supplements improved stool frequency and consistency in chronic constipation (16 RCTs), mostly at higher doses than one shake provides.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/35816465/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-karma-water-karma-energy-stick-packs": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27612937/",
    "label": "McLellan 2016, Neurosci Biobehav Rev",
    "summary": "narrative review; low to moderate caffeine doses improve alertness, vigilance, attention and reaction time, especially when sleep is short; effects on memory and decision-making are less consistent. Not a systematic review."
   }
  ]
 },
 "p-kindra-desire-moisture-supplement": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.phyplu.2022.100326",
    "label": "Bower-Cargill 2022, Phytomedicine Plus",
    "summary": "systematic review of 57 studies (14 clinical trials) of maca root; some placebo-controlled effects on menopausal and sexual symptoms, but risk of bias was often unclear and doses too varied to pool."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42075853/",
    "label": "2026, Pharmaceuticals",
    "summary": "in vitro study of the Liboost damiana extract; it lowered PDE5 expression, inhibited aromatase and modestly raised nitric oxide in human cell models. Lab study only, no human outcomes."
   }
  ]
 },
 "p-ladywell-daily-hormone-balance-capsules": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, Eur Psychiatry (conference abstract)",
    "summary": "meta-analysis of 14 RCTs of chasteberry for PMS/PMDD; large pooled benefit over placebo, but extreme heterogeneity (I2 91%), high risk of bias and likely publication bias."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34463070/",
    "label": "Lopresti 2021, J Menopausal Med",
    "summary": "12-week double-blind placebo-controlled RCT, 86 perimenopausal women; affron saffron 14 mg twice daily improved some psychological symptom scores but not vasomotor or other symptoms. Not a PMS study."
   }
  ]
 },
 "p-lemme-purr-gummies-vaginal-health-and-wellness": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36204368/",
    "label": "Chen 2022, Front Nutr",
    "summary": "meta-analysis of 10 RCTs (1,234 women); probiotics, mostly Lactobacillus strains given with or after antibiotics, cut BV recurrence vs placebo or antibiotics alone (RR 0.55); strains, routes and doses varied, none were this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35005777/",
    "label": "Cooke 2022, Cochrane",
    "summary": "23 RCTs (2,212 women) on recurrent vaginal yeast infection; antifungals may reduce recurrence (low certainty); probiotic and other complementary options rest on few small, high-risk-of-bias trials."
   }
  ]
 },
 "p-life-extension-menopause-relief-formerly-menopause-731-30-enteric-co": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
    "label": "Dubey 2024, J Biomed Res",
    "summary": "meta-analysis of 4 RCTs (390 women); rhapontic rhubarb extract ERr 731 lowered Menopause Rating Scale scores vs control, with high heterogeneity; authors linked to a supplement maker."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42416823/",
    "label": "Heger 2026, Front Pharmacol",
    "summary": "12-week placebo-controlled RCT (112 perimenopausal women, ERr 731 4 mg/day) then a 52-week open-label extension (89 women); menopause symptom scores fell vs placebo; the extension had no control group."
   }
  ]
 },
 "p-liquid-health-sleep-well-melatonin-l-theanine-gaba": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23691095/",
    "label": "Ferracioli-Oda 2013, PLoS ONE",
    "summary": "meta-analysis of 19 placebo-controlled RCTs (1,683 people) with primary sleep disorders; melatonin shortened time to fall asleep by about 7 minutes and added about 8 minutes of sleep; modest effects."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33086877/",
    "label": "Shinjyo 2020, J Evid Based Integr Med",
    "summary": "systematic review and meta-analysis (sleep-quality analysis 10 studies, 1,065 people); valerian may improve subjective sleep quality, but results were inconsistent and extracts varied."
   }
  ]
 },
 "p-love-wellness-good-girl-probiotics": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36204368/",
    "label": "Chen 2022, Front Nutr",
    "summary": "meta-analysis of 10 RCTs (1,234 women); probiotics, mostly Lactobacillus strains given with or after antibiotics, cut BV recurrence vs placebo or antibiotics alone (RR 0.55); strains, routes and doses varied, none were this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35005777/",
    "label": "Cooke 2022, Cochrane",
    "summary": "23 RCTs (2,212 women) on recurrent vaginal yeast infection; antifungals may reduce recurrence (low certainty); probiotic and other complementary options rest on few small, high-risk-of-bias trials."
   }
  ],
  "ingredientScience": [
   {
    "name": "Lactobacillus blend (L. acidophilus, L. gasseri, L. plantarum and others)",
    "text": "Lactobacilli dominate a healthy vaginal microbiome. A meta-analysis of 10 RCTs found Lactobacillus probiotics, mostly given with antibiotics, cut BV recurrence (RR 0.55); these strains and this 1 billion CFU dose were not tested.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36204368/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Bacillus subtilis DE111",
    "text": "Spore-forming probiotic mainly studied for gut health. NCCIH notes probiotic effects are strain-specific; no vaginal-health study of this strain was found.",
    "citations": [
     {
      "url": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety",
      "label": "nccih.nih.gov"
     }
    ]
   }
  ]
 },
 "p-magic-mind-sleep-sleep-performance-shot": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
    "label": "Cheah 2021, PLoS ONE",
    "summary": "meta-analysis of 5 placebo-controlled RCTs (400 adults); ashwagandha extract gave a small improvement in sleep quality, larger in people with insomnia, at 600 mg/day or more over 8+ weeks."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23691095/",
    "label": "Ferracioli-Oda 2013, PLoS ONE",
    "summary": "meta-analysis of 19 placebo-controlled RCTs (1,683 people) with primary sleep disorders; melatonin shortened time to fall asleep by about 7 minutes and added about 8 minutes of sleep; modest effects."
   }
  ]
 },
 "p-maryruth-s-hair-growth-max-liposomal-almond-cookie-15-oz": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1093/cdn/nzab037_084",
    "label": "Sylla 2021, Curr Dev Nutr (conference abstract)",
    "summary": "open-label, uncontrolled, 12 healthy women used a capsule plus serum with magnesium biotinate and inositol-stabilized arginine silicate for 3 months; most self-reported better hair. Tiny, no control, different format."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39148962/",
    "label": "Yelich 2024, J Clin Aesthet Dermatol",
    "summary": "systematic review of 3 studies; the best one, a double-blind placebo-controlled trial, found no difference between biotin and placebo for hair growth."
   },
   {
    "url": "https://doi.org/10.1159/000509905",
    "label": "Evron 2020, Skin Appendage Disord",
    "summary": "systematic review of 5 RCTs and 2 cohort studies of oral and topical saw palmetto; reported gains in hair quality and count, but the authors say robust high-quality data are lacking."
   }
  ]
 },
 "p-maryruth-s-liquid-ultra-sleep-support-cherry-berry-15-oz": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1111/j.1479-8425.2007.00262.x",
    "label": "Yamadera 2007, Sleep Biol Rhythms",
    "summary": "small polysomnography study in volunteers with unsatisfactory sleep; 3 g glycine before bed improved subjective sleep quality and shortened time to fall asleep. Sample size not stated in the abstract; dose is 3 times this product's 1 g."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review and meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; the direction of sleep effects was unclear."
   }
  ],
  "ingredientScience": [
   {
    "name": "Glycine (1,000 mg)",
    "text": "Amino acid taken before bed to help sleep onset. A small study found 3 g glycine before bed improved subjective sleep quality and shortened time to fall asleep; this product gives 1 g.",
    "citations": [
     {
      "url": "https://doi.org/10.1111/j.1479-8425.2007.00262.x",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "L-theanine (200 mg)",
    "text": "Tea amino acid used for relaxation. A meta-analysis of 50 RCTs found small short-term effects on attention and mood, with unclear sleep effects.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "EverZen corn leaf extract (500 mg, 0.2% 6-MBOA)",
    "text": "Branded plant extract marketed for longer sleep. MaryRuth's says it may increase total sleep time over 28 days but cites no published study; none was found or opened.",
    "citations": [
     {
      "url": "https://www.maryruthorganics.com/products/liquid-ultra-sleep-support",
      "label": "maryruthorganics.com"
     }
    ]
   }
  ]
 },
 "p-maryruth-s-melatonin-free-sleep-gummies-strawberry-60-count": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31006899/",
    "label": "Hieu 2019, Phytother Res",
    "summary": "meta-analysis of 12 randomized or quasi-randomized trials of chamomile; improved sleep quality and generalized anxiety scores, but no effect on insomnia severity; small trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review and meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; the direction of sleep effects was unclear."
   }
  ]
 },
 "p-maryruth-s-organic-menopause-gummies-strawberry-60-count": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane",
    "summary": "16 RCTs (2,027 women) of black cohosh; no significant difference from placebo in hot flush frequency (3 trials, 393 women); evidence inconclusive and heterogeneous."
   },
   {
    "url": "https://doi.org/10.1016/j.phyplu.2022.100326",
    "label": "Bower-Cargill 2022, Phytomedicine Plus",
    "summary": "systematic review of 57 studies (14 clinical trials) of maca root; some placebo-controlled effects on menopausal and sexual symptoms, but risk of bias was often unclear and doses too varied to pool."
   }
  ]
 },
 "p-menolabs-menofit-probiotic-menopause-relief-metabolism-support": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/24323914/",
    "label": "Lethaby 2013, Cochrane",
    "summary": "43 RCTs (4,364 women) of phytoestrogens; red clover extract (Promensil) did not significantly cut daily hot flushes vs placebo, while genistein trials above 30 mg/day consistently reduced them; small trials with risk of bias."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37252752/",
    "label": "Shufelt 2023, Menopause",
    "summary": "Menopause Society nonhormone therapy position statement (expert panel grading evidence); does not recommend supplements or herbal remedies for hot flashes; recommends CBT, hypnosis and some prescription options."
   }
  ]
 },
 "p-metamucil-psyllium-orange": {
  "whoItsFor": [
   "Adults with occasional constipation who want a daily psyllium fiber supplement",
   "People who fall short on fiber from food and want an easy add-in",
   "Not the pick if constipation has lasted more than 7 days or you have rectal bleeding: the label says to stop and ask a doctor",
   "Not the pick if you recently had belly pain, nausea, vomiting or a sudden lasting change in bowel habits without checking with a doctor first"
  ],
  "howToUse": {
   "intro": "Directions from the label as shown on the Target listing (adults 18 and up).",
   "steps": [
    "Start with one serving a day.",
    "Gradually work up to your desired daily intake.",
    "Stop and ask a doctor if constipation lasts more than 7 days or rectal bleeding occurs."
   ],
   "sourceUrl": "https://www.target.com/p/metamucil-psyllium-fiber-supplement-with-sugar-powder-orange-48-2oz/-/A-10988571",
   "sourceLabel": "target.com"
  },
  "ingredientScience": [
   {
    "name": "Psyllium husk (about 3.4 g per serving, 2.4 g soluble fiber)",
    "text": "Bulk-forming soluble fiber that holds water and softens stool. A meta-analysis of 16 RCTs found fiber supplements improved constipation response, stool frequency and consistency, with psyllium above 10 g/day for 4+ weeks working best; NIDDK lists Metamucil as an OTC fiber supplement to take with plenty of fluids.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/35816465/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-micro-ingredients-myo-d-chiro-inositol-powder": {
  "whoItsFor": [
   "Women with PCOS who want an unflavored inositol powder to discuss with their clinician",
   "People who would rather mix one scoop into a drink than swallow 4 capsules",
   "Not the pick if you're pregnant, trying to conceive, or on diabetes medicines and want clear safety directions: the brand page lists no warnings, so ask a clinician first"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
    "label": "Greff 2023, Reprod Biol Endocrinol",
    "summary": "meta-analysis of 26 RCTs (1,691 women with PCOS); inositol made regular cycles more likely (RR 1.79) and lowered testosterone and insulin measures vs placebo. PCOS only."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29042448/",
    "label": "Unfer 2017, Endocr Connect",
    "summary": "meta-analysis of 9 RCTs (496 women with PCOS); myo-inositol lowered fasting insulin and insulin resistance, with only a non-significant trend for testosterone."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30570133/",
    "label": "Showell 2018, Cochrane",
    "summary": "13 RCTs (1,472 subfertile women with PCOS); evidence that inositol improves live birth or pregnancy was very low quality and uncertain."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://medlineplus.gov/polycysticovarysyndrome.html",
    "label": "MedlinePlus: Polycystic ovary syndrome",
    "summary": "PCOS can cause irregular periods, excess hair, acne and weight gain; care manages symptoms with lifestyle change, hormonal birth control, anti-androgens, insulin-sensitizing drugs and fertility treatment."
   }
  ],
  "ingredientScience": [
   {
    "name": "Myo-inositol (2,000 mg)",
    "text": "Insulin-signalling molecule used to support ovulation and metabolic health in PCOS. A meta-analysis of 9 RCTs in PCOS found myo-inositol lowered fasting insulin and insulin resistance; a 2023 meta-analysis of 26 RCTs found more regular cycles.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29042448/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "D-chiro-inositol (50 mg)",
    "text": "Second inositol form, here in a 40:1 ratio. Greff 2023 pooled inositol trials in PCOS and found more regular cycles and lower testosterone vs placebo.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-momentous-nightly-sleep-30-pack": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults) of oral magnesium for insomnia; fell asleep about 17 minutes faster, total sleep time not significantly changed; low to very low certainty."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review and meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; the direction of sleep effects was unclear."
   }
  ]
 },
 "p-momotaro-daily-probiotic": {
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/bacterial-vaginosis/about/index.html",
    "label": "CDC: About bacterial vaginosis",
    "summary": "BV can cause thin gray discharge, fishy odor and itching; it is treated with prescription antibiotics and can come back. The page does not recommend probiotics."
   },
   {
    "url": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety",
    "label": "NCCIH: Probiotics, usefulness and safety",
    "summary": "Probiotic effects are strain-specific; supplements are not FDA-approved to treat disease, so ask a clinician and don't use them to delay care."
   },
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
    "label": "CDC STI Treatment Guidelines: Vulvovaginal candidiasis",
    "summary": "Uncomplicated yeast infections are treated with OTC vaginal azoles or oral fluconazole; recurrent infections need clinician care."
   }
  ]
 },
 "p-momotaro-urinary-tract-supplement": {
  "clinicalSources": [
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults",
    "label": "NIDDK: Bladder infection (UTI) in adults",
    "summary": "Burning, frequent urges and lower belly pain are typical; diagnosis needs lab tests and antibiotics are the main treatment, so a supplement should not replace care for an active infection."
   },
   {
    "url": "https://www.nccih.nih.gov/health/cranberry",
    "label": "NCCIH: Cranberry",
    "summary": "Cranberry may lower the risk of recurrent UTIs in women by about 25%, but evidence is inconsistent; it is not a treatment for an existing UTI, and people on warfarin should ask a provider first."
   }
  ]
 },
 "p-moon-juice-magnesi-om": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults) of oral magnesium for insomnia; fell asleep about 17 minutes faster, total sleep time not significantly changed; low to very low certainty."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutr Rev",
    "summary": "systematic review and meta-analysis of 50 RCTs of tea and L-theanine in healthy adults; small-to-moderate short-term effects on attention and mood; the direction of sleep effects was unclear."
   }
  ]
 },
 "p-nature-made-folic-acid-400": {
  "whoItsFor": [
   "Anyone who could become pregnant: CDC and NIH advise 400 mcg folic acid daily, and this is one 400 mcg tablet",
   "People planning a pregnancy who want folic acid alone rather than a full prenatal",
   "Not the pick if you take an anticonvulsant or methotrexate without checking with your doctor first (label caution; NIH notes folate interactions)",
   "Not the pick if you already take a prenatal with folic acid, since stacking can push you past the 1,000 mcg daily upper limit"
  ],
  "howToUse": {
   "intro": "Nature Made directions as listed by Target.",
   "steps": [
    "Adults take 1 tablet daily with water and a meal.",
    "Do not use if the seal under the cap is broken or missing."
   ],
   "sourceUrl": "https://target.com/p/nature-made-folic-acid-400-mcg-665-mcg-dfe-tablets-250ct/-/A-11010058",
   "sourceLabel": "target.com"
  },
  "ingredientScience": [
   {
    "name": "Folic acid (400 mcg, 665 mcg DFE)",
    "text": "B vitamin that lowers the risk of neural tube birth defects when taken before and in early pregnancy. A Cochrane review of 5 trials (7,391 women) found periconceptional folic acid cut neural tube defects by about 69% (RR 0.31, high-quality evidence). NIH advises 400 mcg daily for anyone who could become pregnant and no more than 1,000 mcg a day from supplements and fortified foods unless advised.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-natures-bounty-d3-125mcg": {
  "warnings": [
   "Label: if you are pregnant, nursing, taking any medications or have any medical condition, consult your doctor before use. Stop and see your doctor if any adverse reactions occur. Keep out of reach of children.",
   "Each softgel is 5,000 IU (125 mcg). NIH's upper limit for adults is 4,000 IU (100 mcg) a day from all sources, so daily use goes above it unless a clinician has prescribed a higher dose for a deficiency (NIH ODS: https://ods.od.nih.gov/factsheets/VitaminD-Consumer/).",
   "Too much vitamin D can cause nausea, vomiting, muscle weakness, confusion, dehydration and kidney stones, and very high levels can be dangerous. It can interact with orlistat, statins, steroids and thiazide diuretics (NIH ODS).",
   "The Endocrine Society (2024) advises against vitamin D above the recommended daily intake for healthy adults under 75 and against routine vitamin D blood testing (https://doi.org/10.1210/clinem/dgae290)."
  ]
 },
 "p-needed-perimenopause-multivitamin": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/alz.075873",
    "label": "Vyas 2023, Alzheimer's & Dementia (conference abstract)",
    "summary": "COSMOS-Clinic RCT subcohort (573 older adults) plus meta-analysis of 3 COSMOS studies; a daily multivitamin-mineral gave a small gain in episodic memory over 2 years but no significant change in global cognition in the clinic cohort. Older adults, different multivitamin."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31860103/",
    "label": "Yao 2019, JAMA Netw Open",
    "summary": "meta-analysis; vitamin D alone (11 RCTs, 34,243 people) did not reduce fractures, while vitamin D plus calcium (6 RCTs, 49,282 people) cut any fracture 6% and hip fracture 16%."
   }
  ]
 },
 "p-needed-women-s-collagen-protein": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33742704/",
    "label": "de Miranda 2021, Int J Dermatol",
    "summary": "meta-analysis of 19 double-blind RCTs (1,125 people aged 20-70, ~95% women); hydrolyzed collagen improved wrinkles, skin hydration and elasticity vs placebo over about 90 days. No pooled effect sizes in the abstract; many trials industry funded."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37717022/",
    "label": "Lin 2023, J Orthop Surg Res",
    "summary": "meta-analysis of 4 RCTs (507 people with knee osteoarthritis); collagen peptides eased pain more than placebo (SMD -0.58, moderate evidence), but all trials had high risk of bias."
   }
  ]
 },
 "p-nello-superbalance-hormone-balance-drink-mix": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
    "label": "Greff 2023, Reprod Biol Endocrinol",
    "summary": "meta-analysis of 26 RCTs (1,691 women with PCOS); inositol made regular cycles more likely (RR 1.79) and lowered testosterone and insulin measures vs placebo. PCOS only; not this blend."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22643043/",
    "label": "Ishaque 2012, BMC Complement Altern Med",
    "summary": "systematic review of 11 trials of Rhodiola rosea for physical and mental fatigue; some benefit reported, but evidence was contradictory and every study had high risk of bias or reporting flaws."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/10334745/",
    "label": "Wyatt 1999, BMJ",
    "summary": "systematic review of 9 placebo-controlled trials (940 women); vitamin B6 up to 100 mg/day improved overall PMS symptoms (OR 2.32) and premenstrual depression, but most trials were low quality. This drink has 10 mg."
   }
  ],
  "ingredientScience": [
   {
    "name": "Myo-inositol (2,000 mg)",
    "text": "Insulin-signalling compound studied for PCOS and cycle regularity. In women with PCOS, inositol made regular cycles more likely (RR 1.79) and lowered testosterone and insulin vs placebo across 26 RCTs. Evidence is limited to PCOS.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Rhodiola rosea (200 mg)",
    "text": "Adaptogen herb marketed for stress and energy. A systematic review of 11 trials found some benefit for physical and mental fatigue, but results were contradictory and all studies had high risk of bias.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/22643043/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Shatavari (SRI-81, 300 mg)",
    "text": "Ayurvedic herb traditionally used for female reproductive health. A pharmacology review notes traditional uses as a tonic and galactagogue but says these uses lack scientific proof, citing no human trials.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/s2222-1808(13)60049-3",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Vitamin B6 (10 mg, as P5P)",
    "text": "B vitamin studied for premenstrual symptoms. A review of 9 low-quality trials found B6 up to 100 mg/day helped overall PMS symptoms and premenstrual depression; this serving is 10 mg.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/10334745/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-nutrithority-equilibrium-stress-and-hormone-support": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36017529/",
    "label": "Akhgarjand 2022, Phytotherapy Research",
    "summary": "meta-analysis of 12 RCTs (1,002 adults); ashwagandha lowered anxiety (SMD -1.55) and stress (SMD -1.75) vs placebo, with benefit at 300-600 mg/day. Very high heterogeneity and low certainty of evidence."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
    "label": "Cheah 2021, PLoS ONE",
    "summary": "meta-analysis of 5 placebo-controlled RCTs (400 adults); ashwagandha extract gave a small improvement in overall sleep (SMD -0.59), larger in people with insomnia, at 600 mg/day or more and over 8+ weeks. Few trials, limited safety data."
   }
  ]
 },
 "p-o-positiv-flo-breakout-vitamin-capsule-product-page-hormonal-acne-vi": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28369875/",
    "label": "Chan 2017, Int J Dermatol",
    "summary": "double-blind placebo-controlled RCT, 168 people aged 13-40 with mild to moderate acne; lactoferrin with vitamin E and zinc twice daily for 3 months cut total lesions up to 28.5%, comedones 32.5% and inflammatory lesions 44% vs placebo, no adverse events. Different dosing (twice daily) and formula than this capsule."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32860489/",
    "label": "Yee 2020, Dermatologic Therapy",
    "summary": "systematic review and meta-analysis; people with acne had lower serum zinc, and zinc treatment improved inflammatory papule counts vs no zinc, with similar side effects. Abstract gives no pooled size or participant count."
   }
  ]
 },
 "p-o-positiv-flo-daily-calm-and-relaxation-capsule": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40314930/",
    "label": "Payne 2025, Nutrition Reviews",
    "summary": "systematic review of 50 RCTs (15 meta-analysed) of tea or L-theanine in healthy people; small-to-moderate short-term effects on attention, mostly within 2 hours; the overall mood effect was uncertain (CI crossed zero)."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36017529/",
    "label": "Akhgarjand 2022, Phytotherapy Research",
    "summary": "meta-analysis of 12 RCTs (1,002 adults); ashwagandha lowered anxiety (SMD -1.55) and stress (SMD -1.75) vs placebo, with benefit at 300-600 mg/day. Very high heterogeneity and low certainty of evidence."
   },
   {
    "url": "https://doi.org/10.31989/ffhd.v9i5.593",
    "label": "Takara 2019, Functional Foods in Health and Disease",
    "summary": "double-blind RCT, 44 Japanese adults (38 analysed); passionflower extract 200 mg/day for 12 weeks improved some emotional and social quality-of-life scores but not sleep scores. Small, industry-affiliated authors."
   }
  ]
 },
 "p-o-positiv-flo-pms-gummy-vitamins-listed-as-flo-period-relief-gummy-v": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/10334745/",
    "label": "Wyatt 1999, BMJ",
    "summary": "systematic review of 9 placebo-controlled trials (about 940 women); vitamin B6 up to 100 mg/day improved overall PMS symptoms (OR 2.32) and premenstrual depression (OR 1.69), but most trials were low quality."
   },
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, European Psychiatry (abstract of a systematic review and meta-analysis)",
    "summary": "14 RCTs; Vitex agnus-castus (chasteberry) beat placebo for PMS symptoms (Hedges' g -1.21), but heterogeneity was very high (I2 91%), most trials had high risk of bias and publication bias was likely, so the authors call the effect exploratory."
   }
  ]
 },
 "p-o-positiv-flo-women-s-daily-creatine-electrolytes-powder": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29138605/",
    "label": "Chilibeck 2017, Open Access J Sports Med",
    "summary": "meta-analysis of 22 RCTs (721 adults aged about 57-70); creatine with resistance training added about 1.4 kg more lean mass and more chest and leg press strength than training with placebo. Older adults, not women only."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39070254/",
    "label": "Xu 2024, Front Nutr",
    "summary": "meta-analysis of 16 RCTs (492 adults) of creatine monohydrate; improved memory (SMD 0.31, moderate certainty) and processing speed, with no significant change in overall cognition; other domains low certainty."
   }
  ]
 },
 "p-o-positiv-flo-women-s-endocrine-superfood-powder-mango-strawberry-le": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22643043/",
    "label": "Ishaque 2012, BMC Complement Altern Med",
    "summary": "systematic review of 11 trials of Rhodiola rosea for physical and mental fatigue; some benefit reported, but evidence was contradictory and every study had high risk of bias or reporting flaws."
   },
   {
    "url": "https://doi.org/10.1016/j.phyplu.2022.100326",
    "label": "Bower-Cargill 2022, Phytomedicine Plus",
    "summary": "systematic review of 57 studies (14 clinical trials) of maca root; some placebo-controlled, dose-dependent effects on menopausal and sexual symptoms were reported, but risk of bias was unclear, publication bias likely and no meta-analysis was possible."
   }
  ]
 },
 "p-o-positiv-meno-brain-health-and-memory-support-capsules": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39070254/",
    "label": "Xu 2024, Front Nutr",
    "summary": "meta-analysis of 16 RCTs (492 adults) of creatine monohydrate; improved memory (SMD 0.31, moderate certainty) and processing speed, with no significant change in overall cognition; other domains low certainty."
   },
   {
    "url": "https://doi.org/10.3164/jcbn.10-62",
    "label": "Kato-Kataoka 2010, J Clin Biochem Nutr",
    "summary": "double-blind RCT, 78 Japanese adults aged 50-69 with memory complaints; soy phosphatidylserine 100 or 300 mg/day for 6 months improved delayed verbal recall in those with lower baseline scores, while overall scores rose in all groups including placebo. Small trial."
   },
   {
    "url": "https://doi.org/10.1002/14651858.cd005592.pub2",
    "label": "Li 2008, Cochrane Database Syst Rev",
    "summary": "6 RCTs (454 people with Alzheimer's disease); huperzine A improved some cognitive scales vs placebo, but trials were mostly poor quality and the authors found the evidence inadequate to recommend it. Dementia patients, not healthy midlife women."
   }
  ],
  "ingredientScience": [
   {
    "name": "Phosphatidylserine (about 300 mg per FAQ)",
    "text": "Cell-membrane phospholipid marketed for memory. In a 6-month RCT of 78 adults aged 50-69 with memory complaints, 300 mg/day soy phosphatidylserine improved delayed recall only in those with lower starting scores. Evidence is small.",
    "citations": [
     {
      "url": "https://doi.org/10.3164/jcbn.10-62",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Creatine monohydrate (amount not disclosed)",
    "text": "Energy-buffering compound studied for memory. A meta-analysis of 16 RCTs found creatine improved memory (moderate certainty) but not overall cognition; trials used grams per day, far more than could fit in this 783 mg blend.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39070254/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Huperzine A (amount not disclosed)",
    "text": "Plant compound that blocks acetylcholinesterase, like some dementia drugs. A Cochrane review found some cognitive benefit in Alzheimer's disease but judged the evidence inadequate to recommend it; it has not been shown to help healthy women.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/14651858.cd005592.pub2",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Sage leaf extract (amount not disclosed)",
    "text": "Herb traditionally used for memory. A pharmacology review lists anti-dementia and antioxidant activity, mostly from lab and small clinical studies, without firm evidence in healthy adults.",
    "citations": [
     {
      "url": "https://doi.org/10.1016/j.jtcme.2016.12.014",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-o-positiv-meno-healthy-aging-daily-powder": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33742704/",
    "label": "de Miranda 2021, Int J Dermatol",
    "summary": "meta-analysis of 19 double-blind RCTs (1,125 people aged 20-70, ~95% women); hydrolyzed collagen improved wrinkles, skin hydration and elasticity vs placebo over about 90 days. No pooled effect sizes in the abstract."
   },
   {
    "url": "https://doi.org/10.1136/bmj.h4183",
    "label": "Tai 2015, BMJ",
    "summary": "meta-analysis of 59 RCTs (about 12,000 people on supplements); calcium from food or supplements raised bone density by about 0.7-1.8% over 1-2 years, gains the authors judged small, non-progressive and unlikely to meaningfully cut fracture risk."
   }
  ]
 },
 "p-o-positiv-meno-heart-health-and-blood-pressure-support-capsule": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1186/s12906-025-04819-9",
    "label": "Mohammadi 2025, BMC Complement Med Ther",
    "summary": "meta-analysis of 27 RCTs (1,685 people); pine bark extract lowered systolic (-2.3 mmHg) and diastolic (-2.6 mmHg) blood pressure and fasting glucose slightly; authors call for larger, longer, high-quality trials. Not specific to this blend."
   },
   {
    "url": "https://doi.org/10.1016/j.ijcrp.2025.200424",
    "label": "Karimi 2025, Int J Cardiol Cardiovasc Risk Prev",
    "summary": "systematic review and meta-analysis of RCTs of CoQ10 for blood pressure in adults; the authors describe CoQ10 as a possible add-on with minimal effect on diastolic pressure and greater systolic reductions at under 200 mg/day for more than 8 weeks. The abstract's pooled numbers were not clearly readable."
   }
  ]
 },
 "p-o-positiv-meno-vaginal-moisture-capsules-page-heading-vaginal-moistu": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1097/gme.0b013e3180399486",
    "label": "Manonai 2007, Menopause",
    "summary": "double-blind placebo-controlled RCT, 71 postmenopausal women; Pueraria mirifica 20-50 mg/day for 24 weeks lowered vaginal dryness scores and improved vaginal cell maturation. Small; this capsule does not disclose its Pueraria dose."
   },
   {
    "url": "https://doi.org/10.1186/s40816-021-00296-y",
    "label": "Khanna 2021, Clinical Phytoscience",
    "summary": "double-blind RCT, 48 healthy menstruating women; a fenugreek extract 250 mg twice daily for 42 days improved sexual-problem and irritability scores in women with higher symptom scores and raised estradiol and testosterone vs placebo. Small, short, specific extract."
   },
   {
    "url": "https://doi.org/10.1016/j.phyplu.2022.100326",
    "label": "Bower-Cargill 2022, Phytomedicine Plus",
    "summary": "systematic review of 57 studies (14 clinical trials) of maca root; some placebo-controlled, dose-dependent effects on menopausal and sexual symptoms were reported, but risk of bias was unclear, publication bias likely and no meta-analysis was possible."
   }
  ]
 },
 "p-o-positiv-preggo-prenatal-probiotic-multivitamin-capsules-collection": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
    "label": "De-Regil 2015, Cochrane Database Syst Rev",
    "summary": "5 trials (7,391 women); periconceptional folic acid cut neural tube defects (RR 0.31, high-quality evidence), with no clear effect on other birth defects. Studied folic acid, not methylfolate."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26348534/",
    "label": "Matthews 2015, Cochrane Database Syst Rev",
    "summary": "41 trials (5,449 women) of treatments for nausea and vomiting in early pregnancy; ginger may help but evidence was limited and inconsistent, and trials were of mixed quality."
   },
   {
    "url": "https://doi.org/10.1002/14651858.cd003402.pub3",
    "label": "Middleton 2018, Cochrane Database Syst Rev",
    "summary": "70 RCTs (19,927 women); omega-3 in pregnancy lowered preterm birth before 37 weeks (RR 0.89, high-quality evidence) and early preterm birth (RR 0.58), with more post-term pregnancies. Trials mostly used DHA/EPA doses well above trace amounts."
   }
  ]
 },
 "p-o-positiv-ttc-coq10-support-capsules": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1080/07853890.2024.2389469",
    "label": "Lin 2024, Annals of Medicine",
    "summary": "meta-analysis of RCTs (1,529 women with diminished ovarian reserve having IVF/ICSI); CoQ10 pretreatment was linked to higher clinical pregnancy rates (OR 1.84) and more eggs retrieved. IVF population only, small trials with poorly described methods."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
    "label": "De-Regil 2015, Cochrane Database Syst Rev",
    "summary": "5 trials (7,391 women); periconceptional folic acid cut neural tube defects (RR 0.31, high-quality evidence), with no clear effect on other birth defects. Studied folic acid, not methylfolate."
   }
  ]
 },
 "p-o-positiv-uro-bladder-control-capsules": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.4103/2225-4110.124355",
    "label": "Nishimura 2014, J Tradit Complement Med",
    "summary": "45 adults with overactive bladder took 10 g/day pumpkin seed oil (Cucurbita maxima) for 12 weeks and their overactive bladder symptom scores fell. No placebo group described; different species and form from this 584 mg extract."
   },
   {
    "url": "https://doi.org/10.1186/s13020-024-00884-3",
    "label": "Chen 2024, Chinese Medicine",
    "summary": "review of plants and natural products for overactive bladder; many showed promise in early studies, but none has been developed into a clinical therapy and rigorous controlled trials are needed."
   }
  ]
 },
 "p-o-positiv-uro-daily-women-s-probiotic-collagen": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36204368/",
    "label": "Chieng 2022, Front Nutr",
    "summary": "meta-analysis of 10 RCTs (1,234 women); probiotics, mostly Lactobacillus given with or after antibiotics, cut bacterial vaginosis recurrence vs placebo or antibiotics alone (14.8% vs 25.5%, RR 0.55). Strains, routes and doses varied."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33742704/",
    "label": "de Miranda 2021, Int J Dermatol",
    "summary": "meta-analysis of 19 double-blind RCTs (1,125 people aged 20-70, ~95% women); hydrolyzed collagen improved wrinkles, skin hydration and elasticity vs placebo over about 90 days. No pooled effect sizes in the abstract."
   }
  ]
 },
 "p-o-positiv-uro-hair-growth-volume-capsules-collection-uro-hair-growth": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1111/jocd.70717",
    "label": "Ablon 2026, J Cosmet Dermatol",
    "summary": "6-month double-blind placebo-controlled RCT, 60 adults (about half women) with self-perceived thinning; the Serevelle saw palmetto extract raised terminal hair count (+18.6 vs -10.1 on placebo) and density, with weaker results in the small menopausal subgroup. Small trial; the extract supplier is named in the study."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39148962/",
    "label": "Yelich 2024, J Clin Aesthet Dermatol",
    "summary": "review of 3 studies of oral biotin for hair; the best one, a double-blind placebo-controlled trial, found no difference between biotin and placebo for hair growth."
   }
  ]
 },
 "p-o-positiv-uro-myo-and-d-chiro-inositol-gummy-chews": {
  "ingredientScience": [
   {
    "name": "Myo-inositol (2,000 mg)",
    "text": "Insulin-signalling compound studied for PCOS. Across 26 RCTs in women with PCOS, inositol made regular cycles more likely (RR 1.79) and lowered testosterone and insulin vs placebo. Evidence is in PCOS only.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "D-chiro-inositol (50 mg)",
    "text": "Second inositol form, here in a 40:1 ratio with myo-inositol. A meta-analysis of 10 RCTs (362 women with PCOS, 105 on D-chiro-inositol) found inositol improved ovulation (RR 2.3) and cycle frequency, but evidence on pregnancy and live birth was lacking.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/28544572/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Folic acid (400 mcg)",
    "text": "B vitamin recommended for anyone who could become pregnant. CDC recommends 400 mcg folic acid daily for women who could become pregnant to help prevent neural tube defects.",
    "citations": [
     {
      "url": "https://www.cdc.gov/folic-acid/about/index.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-o-positiv-uro-urinary-tract-health-capsules": {
  "whoItsFor": [
   "Women who get repeat UTIs and want a daily, non-antibiotic way to lower the odds",
   "Women prone to urinary tract irritation or who are sexually active, as the brand describes",
   "Not the pick for burning or urgency happening now: cranberry does not treat an active UTI, so see a clinician",
   "Not the pick if you are under 18, or pregnant, nursing or on warfarin or other medicines without asking your doctor first"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37068952/",
    "label": "Williams 2023, Cochrane Database Syst Rev",
    "summary": "50 trials (8,857 people); cranberry products cut symptomatic, culture-verified UTIs vs placebo or no treatment (RR 0.70, 26 trials, moderate certainty); risk of bias often high or unclear and heterogeneity substantial. Does not show cranberry treats an active UTI."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36041061/",
    "label": "Cooper 2022, Cochrane Database Syst Rev",
    "summary": "7 RCTs (719 adults) of D-mannose to prevent or treat UTI; too varied to pool, low to very low certainty, so there is little evidence for or against it."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.nccih.nih.gov/health/cranberry",
    "label": "NCCIH: Cranberry",
    "summary": "Cranberry products may lower the risk of repeat UTIs in women by about 25%, but results are inconsistent, and cranberry is not recommended to treat an existing UTI. Talk with a provider if you take warfarin or are pregnant."
   },
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults",
    "label": "NIDDK: Bladder infection (UTI) in adults",
    "summary": "Symptoms include burning, frequent urges and lower belly pain; antibiotics are the main treatment, and drinking plenty of fluids and wearing loose clothing help keep the urinary tract healthy."
   }
  ],
  "ingredientScience": [
   {
    "name": "Pacran cranberry (500 mg whole fruit)",
    "text": "Cranberry compounds that may stop some bacteria sticking to the urinary tract. A Cochrane review of 50 trials found cranberry products cut symptomatic UTIs by about 30% (moderate certainty), including in women with recurrent UTIs.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/37068952/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "D-mannose (500 mg)",
    "text": "Sugar thought to bind bacteria so they are flushed out. A Cochrane review of 7 small, varied trials found low to very low certainty evidence, so it is unclear whether D-mannose prevents UTIs.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36041061/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-o-positiv-uro-urinary-tract-health-gummies": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37068952/",
    "label": "Williams 2023, Cochrane Database Syst Rev",
    "summary": "50 trials (8,857 people); cranberry products cut symptomatic, culture-verified UTIs vs placebo or no treatment (RR 0.70, 26 trials, moderate certainty); risk of bias often high or unclear and heterogeneity substantial. Does not show cranberry treats an active UTI."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36041061/",
    "label": "Cooper 2022, Cochrane Database Syst Rev",
    "summary": "7 RCTs (719 adults) of D-mannose to prevent or treat UTI; too varied to pool, low to very low certainty, so there is little evidence for or against it."
   }
  ]
 },
 "p-o-positiv-uro-vaginal-moisture-and-mood-capsules": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1155/2015/284154",
    "label": "Dongre 2015, BioMed Res Int",
    "summary": "randomized placebo-controlled pilot, 50 women; ashwagandha root extract 300 mg twice daily for 8 weeks improved Female Sexual Function Index scores and sexual distress vs placebo. Small pilot."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36017529/",
    "label": "Akhgarjand 2022, Phytotherapy Research",
    "summary": "meta-analysis of 12 RCTs (1,002 adults); ashwagandha lowered anxiety (SMD -1.55) and stress (SMD -1.75) vs placebo at 300-600 mg/day. Very high heterogeneity, low certainty."
   }
  ]
 },
 "p-o-positiv-uro-vaginal-moisture-suppository": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/ijgo.70887",
    "label": "Dahab 2026, Int J Gynaecol Obstet",
    "summary": "meta-analysis of 11 RCTs in postmenopausal women; in 3 placebo-controlled trials hyaluronic acid improved vaginal health, quality of life and sexual function scores, but it did less than active comparators (such as estrogen) in some studies. Moderate to low certainty, possible publication bias."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33293236/",
    "label": "dos Santos 2021, J Sex Med",
    "summary": "systematic review of 5 studies (335 postmenopausal women); vaginal hyaluronic acid performed similarly to vaginal estrogen on atrophy, pH and cell maturation. Few, varied studies; no meta-analysis."
   }
  ],
  "ingredientScience": [
   {
    "name": "Sodium hyaluronate (hyaluronic acid, 5 mg)",
    "text": "Moisture-binding molecule that hydrates the vaginal lining without hormones. In placebo-controlled trials of postmenopausal women, vaginal hyaluronic acid improved vaginal health, comfort and sexual function scores, though it did less than estrogen in some comparisons.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/ijgo.70887",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-o-positiv-uro-vaginal-probiotic-multivitamin-capsules-vaginal-probio": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/j.ijgo.2010.07.008",
    "label": "Hummelen 2010, Int J Gynaecol Obstet",
    "summary": "double-blind RCT, 65 women with HIV and abnormal vaginal flora; oral L. rhamnosus GR-1 and L. reuteri RC-14 for 6 months did not improve metronidazole cure of BV but made a healthy vaginal pH more likely (OR 3.8). Specific population."
   },
   {
    "url": "https://doi.org/10.3390/nu12020368",
    "label": "Yang 2020, Nutrients",
    "summary": "double-blind RCT, 86 pregnant women with intermediate or BV-range flora (66 completed); oral GR-1 and RC-14 for 12 weeks gave no difference vs placebo, as about 30% of both groups returned to normal flora."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36204368/",
    "label": "Chieng 2022, Front Nutr",
    "summary": "meta-analysis of 10 RCTs (1,234 women); probiotics, mostly Lactobacillus given with or after antibiotics, cut bacterial vaginosis recurrence vs placebo or antibiotics alone (RR 0.55). Strains, routes and doses varied."
   }
  ]
 },
 "p-o-positiv-uro-women-s-probiotic-capsule": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36204368/",
    "label": "Chieng 2022, Front Nutr",
    "summary": "meta-analysis of 10 RCTs (1,234 women); probiotics, mostly Lactobacillus given with or after antibiotics, cut bacterial vaginosis recurrence vs placebo or antibiotics alone (RR 0.55). Strains, routes and doses varied."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/19922649/",
    "label": "Kalman 2009, BMC Gastroenterol",
    "summary": "double-blind placebo-controlled RCT, 61 adults with after-meal gas; Bacillus coagulans GBI-30 improved abdominal pain and total GI symptom scores, with only a trend for distension (p=0.061). Single strain, small, short."
   }
  ]
 },
 "p-olly-balanced-perimeno-hormone-and-mood-support": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/ptr.5680",
    "label": "Begum 2016, Phytotherapy Research",
    "summary": "90-day double-blind RCT, 88 postmenopausal women; FenuSMART fenugreek extract 1,000 mg/day improved menopause symptom scores vs placebo, and 32% reported no hot flashes afterwards. Twice this capsule's 500 mg; single trial."
   },
   {
    "url": "https://doi.org/10.1111/cob.12313",
    "label": "Tsang 2019, Clinical Obesity",
    "summary": "meta-analysis of 21 RCTs (1,316 people with overweight or obesity); chromium lowered body weight by about 0.75 kg vs placebo, an effect the authors say is of uncertain clinical relevance."
   }
  ]
 },
 "p-omi-wellbeauty-hair-growth-peptides-gummies-hair-growth-gummies-with": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39148962/",
    "label": "Yelich 2024, J Clin Aesthet Dermatol",
    "summary": "review of 3 studies of oral biotin for hair; the best one, a double-blind placebo-controlled trial, found no difference between biotin and placebo for hair growth."
   },
   {
    "url": "https://doi.org/10.1159/000462981",
    "label": "Patel 2017, Skin Appendage Disorders",
    "summary": "review found biotin helped hair only in 18 case reports of people with an underlying deficiency or disorder; no evidence it helps hair loss in healthy people."
   }
  ]
 },
 "p-ora-organic-hormonal-balance-and-support-capsules-sold-at-retailers": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34553463/",
    "label": "Gopal 2021, J Obstet Gynaecol Res",
    "summary": "8-week double-blind placebo-controlled RCT, 100 perimenopausal women (91 completed); ashwagandha root extract 300 mg twice daily lowered Menopause Rating Scale and quality-of-life symptom scores vs placebo. Single small trial at twice this product's stated ashwagandha dose."
   },
   {
    "url": "https://doi.org/10.1016/j.phyplu.2022.100326",
    "label": "Bower-Cargill 2022, Phytomedicine Plus",
    "summary": "systematic review of 57 studies (14 clinical trials) of maca root; some placebo-controlled effects on menopausal and sexual symptoms, but risk of bias was unclear, publication bias likely and no meta-analysis was possible."
   }
  ]
 },
 "p-organic-olivia-ovarian-guard-page-title-a-professional-strength-blen": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1111/jog.13462",
    "label": "Tang 2017, J Obstet Gynaecol Res",
    "summary": "meta-analysis of 6 RCTs (351 women with PCOS); chromium lowered insulin resistance and testosterone but did not change other hormone, metabolic or lipid measures, and the authors conclude it did not clearly benefit PCOS."
   }
  ]
 },
 "p-perelel-conception-support-pack": {
  "whoItsFor": [
   "Women planning a pregnancy or actively trying, ideally starting 6 to 12 months before (brand)",
   "Women waiting for embryo transfer after IVF egg retrieval (brand)",
   "Not the pick once you are pregnant: Perelel says to switch to its 1st Trimester pack",
   "Not the pick if you have a fish allergy (fish-oil softgel), or are on medication or have a medical condition without asking your doctor first"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
    "label": "De-Regil 2015, Cochrane Database Syst Rev",
    "summary": "5 trials (7,391 women); periconceptional folic acid cut neural tube defects (RR 0.31, high-quality evidence). Studied folic acid, not the methylfolate used here."
   },
   {
    "url": "https://doi.org/10.1002/14651858.cd003402.pub3",
    "label": "Middleton 2018, Cochrane Database Syst Rev",
    "summary": "70 RCTs (19,927 women); omega-3 in pregnancy lowered preterm birth before 37 weeks (RR 0.89, high-quality evidence) and early preterm birth (RR 0.58), but increased post-term pregnancies. Studied during pregnancy, not preconception."
   },
   {
    "url": "https://doi.org/10.1080/07853890.2024.2389469",
    "label": "Lin 2024, Annals of Medicine",
    "summary": "meta-analysis of RCTs (1,529 women with diminished ovarian reserve having IVF/ICSI); CoQ10 pretreatment was linked to higher clinical pregnancy rates (OR 1.84) and more eggs retrieved. IVF population only; small trials with poorly described methods."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/folic-acid/about/index.html",
    "label": "CDC: About folic acid",
    "summary": "Women who could become pregnant should get 400 mcg folic acid daily, starting at least 1 month before conception; CDC notes folic acid is the only form of folate shown in studies to prevent neural tube defects."
   },
   {
    "url": "https://ods.od.nih.gov/factsheets/Folate-Consumer/",
    "label": "NIH ODS: Folate fact sheet",
    "summary": "Advises 400 mcg folic acid daily for anyone who could become pregnant, an adult upper limit of 1,000 mcg from supplements and fortified foods, and warns large doses can hide B12 deficiency."
   }
  ],
  "ingredientScience": [
   {
    "name": "Folate as L-5-methyltetrahydrofolate (about 1,525 mcg DFE across two pills)",
    "text": "Active form of folate for preconception. Folic acid before conception cut neural tube defects by about 69% in a Cochrane review, but CDC says folic acid is the only form proven to prevent them; methylfolate was not tested in those trials.",
    "citations": [
     {
      "url": "https://www.cdc.gov/folic-acid/about/index.html",
      "label": "cdc.gov"
     }
    ]
   },
   {
    "name": "CoQ10 (50 mg ubiquinone)",
    "text": "Antioxidant involved in egg-cell energy. In women with low ovarian reserve having IVF, CoQ10 pretreatment was linked to higher pregnancy rates in a meta-analysis of small trials; no evidence covers natural conception at this dose.",
    "citations": [
     {
      "url": "https://doi.org/10.1080/07853890.2024.2389469",
      "label": "doi.org"
     }
    ]
   },
   {
    "name": "Omega-3 (DHA 250 mg, EPA 100 mg)",
    "text": "Fats for the baby's brain and eyes. Omega-3 taken during pregnancy lowered preterm birth (RR 0.89) in a Cochrane review of 70 trials; benefit before pregnancy is not shown.",
    "citations": [
     {
      "url": "https://doi.org/10.1002/14651858.cd003402.pub3",
      "label": "doi.org"
     }
    ]
   }
  ]
 },
 "p-perelel-core-prenatal-powder": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
    "label": "De-Regil 2015, Cochrane Database Syst Rev",
    "summary": "5 trials, 7,391 women; periconceptional folic acid cut neural tube defects (RR 0.31); effect on other birth defects unclear. Trials used folic acid, not methylfolate."
   },
   {
    "url": "https://doi.org/10.1016/0020-7292(92)90077-v",
    "label": "Sahakian 1992, Int J Gynaecol Obstet",
    "summary": "double-blind placebo-controlled RCT: 59 pregnant women completed; pyridoxine reduced nausea more than placebo (mean score drop 4.3 vs 1.8). Small single trial of plain B6 tablets, not this powder."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26348534/",
    "label": "Matthews 2015, Cochrane Database Syst Rev",
    "summary": "41 trials, 5,449 women with early-pregnancy nausea; evidence for most interventions, including B6, was limited and of mixed quality."
   }
  ]
 },
 "p-perelel-daily-iron-ease": {
  "whoItsFor": [
   "Women with heavier periods who want to keep iron stores up",
   "People with low iron or iron deficiency anemia confirmed by a blood test, including in pregnancy",
   "People who get stomach upset from standard iron pills",
   "Not the pick if you have hemochromatosis or have not checked your iron levels, since extra iron is not helpful when stores are normal and adults should stay under 45 mg a day from all sources"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/12763985/",
    "label": "Verdon 2003, BMJ",
    "summary": "double-blind placebo-controlled RCT, 144 non-anaemic women with unexplained fatigue; 4 weeks of oral iron cut fatigue more than placebo, with the benefit concentrated in women with ferritin at or below 50 ug/L. Ferrous sulphate, not bisglycinate."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36728680/",
    "label": "Fischer 2022, Nutr Rev",
    "summary": "systematic review and meta-analysis of 17 RCTs; 4-20 weeks of ferrous bisglycinate raised hemoglobin more and caused fewer GI side effects than other iron salts in adults; no difference in children."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39670550/",
    "label": "Jensen 2024, Cochrane Database Syst Rev (postpartum iron deficiency anaemia)",
    "summary": "33 RCTs, 4,558 women; IV iron probably reduces fatigue slightly more than oral iron; oral iron causes more constipation; low-to-moderate certainty."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://ods.od.nih.gov/factsheets/Iron-Consumer/",
    "label": "NIH ODS: Iron fact sheet",
    "summary": "Women with heavy periods and pregnant women are at higher risk of iron deficiency, which can cause tiredness and trouble concentrating. Women 19-50 need 18 mg a day (27 mg in pregnancy); the upper limit from all sources is 45 mg, and iron can upset the stomach and interact with levothyroxine."
   },
   {
    "url": "https://medlineplus.gov/ency/article/000584.htm",
    "label": "MedlinePlus: Iron deficiency anemia",
    "summary": "Heavy or long periods and pregnancy are common causes. Early signs include fatigue, headaches and trouble concentrating; iron supplements are usually taken for months to rebuild stores and can cause nausea or constipation."
   }
  ],
  "ingredientScience": [
   {
    "name": "Iron as ferrous bisglycinate chelate (15 mg)",
    "text": "Replaces iron to support red blood cells and energy. A meta-analysis of 17 RCTs found ferrous bisglycinate raised hemoglobin more with fewer GI side effects than other iron salts in adults; in a trial of non-anaemic fatigued women, iron helped mainly those with ferritin at or below 50.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36728680/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Vitamin C (30 mg)",
    "text": "Helps absorb iron. The brand says vitamin C supports absorption of iron from plant foods; no trial of this added dose was opened.",
    "citations": [
     {
      "url": "https://perelelhealth.com/products/daily-iron-ease",
      "label": "perelelhealth.com"
     }
    ]
   },
   {
    "name": "Vitamin B12 (5 mcg)",
    "text": "Needed to make red blood cells. The brand cites B12 for red blood cell formation; no study of this small added dose for fatigue was opened.",
    "citations": [
     {
      "url": "https://perelelhealth.com/products/daily-iron-ease",
      "label": "perelelhealth.com"
     }
    ]
   }
  ]
 },
 "p-perelel-fertility-support": {
  "whoItsFor": [
   "Couples trying to conceive who want an antioxidant add-on (the brand says it is for women and men)",
   "People over 35 or who have been trying for 6+ months, alongside a fertility evaluation",
   "Not the pick as a replacement for a prenatal with folic acid, which is the one supplement ASRM recommends",
   "Not the pick if you are pregnant, nursing, have a medical condition or take medicines without asking your doctor first"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39129455/",
    "label": "Lin 2024, Ann Med",
    "summary": "meta-analysis of 6 RCTs (1,529 women with diminished ovarian reserve doing IVF/ICSI); CoQ10 pretreatment was linked to higher clinical pregnancy (OR 1.84) and more eggs retrieved. IVF population only; small trials with poorly described methods."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/25653680/",
    "label": "Thakker 2015, Obstet Gynecol Int",
    "summary": "meta-analysis of 8 RCTs (910 women with PCOS); NAC was linked to higher ovulation, pregnancy and live birth odds vs placebo, but lower pregnancy odds than metformin. PCOS only, not this combination."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021",
    "label": "ASRM: Optimizing natural fertility (2021)",
    "summary": "Little evidence that antioxidants, vitamin-enriched diets or herbal remedies improve fertility in women without ovulation problems; folic acid 400 mcg daily is recommended, and women 35+ should seek evaluation after 6 months of trying."
   }
  ],
  "ingredientScience": [
   {
    "name": "CoQ10 (100 mg)",
    "text": "Antioxidant involved in cell energy, studied for egg quality. A meta-analysis of 6 RCTs in women with low ovarian reserve doing IVF linked CoQ10 pretreatment to higher pregnancy rates (OR 1.84), but trials were small and not in natural conception.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39129455/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "N-acetylcysteine (600 mg)",
    "text": "Antioxidant precursor studied in PCOS. A meta-analysis of 8 RCTs in women with PCOS linked NAC to better ovulation and pregnancy odds vs placebo, though less than metformin for pregnancy.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/25653680/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Acai berry powder (300 mg)",
    "text": "Antioxidant fruit powder. No human fertility study of acai was found or opened; ASRM says antioxidants have little evidence for improving fertility.",
    "citations": [
     {
      "url": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021",
      "label": "asrm.org"
     }
    ]
   }
  ]
 },
 "p-perelel-hormonal-balance-support": {
  "whoItsFor": [
   "Women with PCOS or irregular cycles who want a non-prescription add-on (the brand calls it nutritional support for PCOS)",
   "Women with insulin resistance concerns working on diet and exercise",
   "Not the pick if you are pregnant (stop after a positive test) or breastfeeding, as the brand advises avoiding berberine while nursing",
   "Not the pick as a substitute for a PCOS workup or prescribed treatment; ask your doctor if you take diabetes or other medicines"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
    "label": "Greff 2023, Reprod Biol Endocrinol",
    "summary": "meta-analysis of 26 RCTs (1,691 women with PCOS); inositol made regular cycles more likely (RR 1.79) and improved several hormonal and metabolic measures vs placebo. PCOS only."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28544572/",
    "label": "Pundir 2017, BJOG",
    "summary": "meta-analysis of 10 RCTs (601 women with PCOS); inositol improved ovulation (RR 2.3) and cycle frequency vs placebo; evidence on pregnancy and live birth was lacking."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31915452/",
    "label": "Xie 2019 (systematic review and meta-analysis)",
    "summary": "12 RCTs in women with PCOS; berberine lowered LH/FSH ratio, testosterone and waist measures; live birth similar to placebo or metformin but lower than letrozole. Doses higher than this blend's 200 mg mix."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/pcos/diagnosis-treatment/drc-20353443",
    "label": "Mayo Clinic: PCOS (PMOS) diagnosis and treatment",
    "summary": "No cure; treatment manages symptoms with weight loss of about 5% if needed, exercise, birth control pills or progestin for cycles, metformin or letrozole for ovulation, and spironolactone or eflornithine for hair and acne. The page does not list inositol or other supplements."
   }
  ],
  "ingredientScience": [
   {
    "name": "Myo-inositol + D-chiro-inositol (1,000 mg + 25 mg, 40:1)",
    "text": "Insulin-signalling compounds studied for PCOS. Across 26 RCTs in women with PCOS, inositol made regular cycles more likely (RR 1.79) and improved hormone and metabolic measures; a 10-RCT meta-analysis found better ovulation (RR 2.3). Many trials used 2-4 g/day.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Berberine HCl (part of 200 mg blend)",
    "text": "Plant compound that affects blood sugar and androgens. A meta-analysis of 12 RCTs in PCOS found berberine lowered testosterone, LH/FSH ratio and waist size; the exact amount in this blend is not disclosed.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31915452/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   },
   {
    "name": "Alpha lipoic acid and DIM (part of 200 mg blend)",
    "text": "Antioxidant and a broccoli-derived compound marketed for hormone and acne support. No study of ALA or DIM for PCOS or acne was opened; the brand's own data are a 30-woman single-arm survey.",
    "citations": [
     {
      "url": "https://perelelhealth.com/products/hormonal-balance-support",
      "label": "perelelhealth.com"
     }
    ]
   }
  ]
 },
 "p-perelel-synbiotic-greens-powder": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33671071/",
    "label": "Freedman 2021, Int J Mol Sci",
    "summary": "4-week randomized double-blind placebo-controlled pilot of Bacillus subtilis DE111; perceived GI health, inflammatory markers and zonulin were largely unchanged (authors say possibly underpowered). Single strain, not the full greens powder."
   }
  ]
 },
 "p-perelel-women-s-daily-vitamin-trio": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26537796/",
    "label": "Appleton 2015, Cochrane Database Syst Rev",
    "summary": "26 RCTs (1,438 adults with depression); omega-3 gave a small-to-modest benefit over placebo that is unlikely to be clinically meaningful; very low quality evidence."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33742704/",
    "label": "de Miranda 2021, Int J Dermatol",
    "summary": "meta-analysis of 19 placebo-controlled RCTs (1,125 people, about 95% women); hydrolyzed collagen improved skin hydration, elasticity and wrinkles over about 90 days. Doses and products varied."
   }
  ]
 },
 "p-ph-d-feminine-health-boric-acid-suppositories": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21774671/",
    "label": "Iavazzo 2011, J Womens Health",
    "summary": "review of RCTs, case series and reports; vaginal boric acid gave mycological cure rates of 40-100% for recurrent yeast infection, with limited evidence quality. Yeast, not odor, was the outcome."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/7328233/",
    "label": "Van Slyke 1981, J Am Coll Health",
    "summary": "double-blind trial of 600 mg boric acid vaginal capsules vs nystatin for yeast infection; cure 92% vs 64% at 7-10 days and 72% vs 53% at 30 days. Old study, size not stated in abstract."
   }
  ]
 },
 "p-ph-d-feminine-health-creatine-menopause-relief": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29138605/",
    "label": "Chilibeck 2017, Open Access J Sports Med",
    "summary": "meta-analysis of 22 RCTs (721 older adults); creatine plus resistance training gave more lean mass and upper and lower body strength than training with placebo. Creatine monohydrate with training, not this blend."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/39070254/",
    "label": "Chen 2024, Front Nutr",
    "summary": "meta-analysis of 16 RCTs (492 adults); creatine improved memory and processing speed but not overall cognitive or executive function; low certainty for some outcomes."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
    "label": "Dubey 2024, J Biomed Res",
    "summary": "meta-analysis of 4 RCTs (390 women); the specific rhapontic rhubarb extract ERr 731 lowered Menopause Rating Scale scores vs control, with high heterogeneity. Not shown for other rhubarb extracts."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane Database Syst Rev",
    "summary": "16 RCTs (2,027 women); black cohosh did not differ significantly from placebo for hot flushes; evidence judged inconclusive."
   }
  ]
 },
 "p-ph-d-feminine-health-menopause-sleep-relief": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
    "label": "Cheah 2021, PLoS ONE",
    "summary": "meta-analysis of 5 RCTs (400 adults); ashwagandha extract gave a small improvement in sleep quality vs placebo, larger at 600 mg/day or more over 8+ weeks; limited long-term safety data."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31006899/",
    "label": "Hieu 2019, Phytother Res",
    "summary": "meta-analysis of 12 RCTs of chamomile; improved sleep quality and generalized anxiety scores but showed little for insomnia itself; small trials."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults); oral magnesium shortened time to fall asleep by about 17 minutes; low to very low quality evidence."
   }
  ]
 },
 "p-pink-stork-menopause-support-60-capsules": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane Database Syst Rev",
    "summary": "16 RCTs (2,027 women); black cohosh did not differ significantly from placebo for hot flushes; evidence judged inconclusive."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34553463/",
    "label": "Gopal 2021, J Obstet Gynaecol Res",
    "summary": "8-week double-blind placebo-controlled RCT, 100 perimenopausal women (91 completed); ashwagandha root extract 300 mg twice daily lowered menopause symptom scores. Single small trial at a higher dose."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
    "label": "Cheah 2021, PLoS ONE",
    "summary": "meta-analysis of 5 RCTs (400 adults); ashwagandha extract gave a small improvement in sleep quality vs placebo, larger at 600 mg/day or more over 8+ weeks; limited long-term safety data."
   }
  ]
 },
 "p-plant-people-wonder-sleep-sleep-and-recovery-gummies-wondersleep-mus": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33925432/",
    "label": "Pachikian 2021, Nutrients",
    "summary": "6-week double-blind placebo-controlled RCT, 66 adults with mild-to-moderate sleep problems and anxiety; saffron extract 15.5 mg/day improved sleep quality scores and actigraphy time in bed. Single small trial of one extract."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31006899/",
    "label": "Hieu 2019, Phytother Res",
    "summary": "meta-analysis of 12 RCTs of chamomile; improved sleep quality and generalized anxiety scores but showed little for insomnia itself; small trials."
   }
  ]
 },
 "p-poof-poofcorp-com-founder-named-only-as-annie-no-legal-entity-or-loc": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1002/alz.075873",
    "label": "Vyas 2023, Alzheimer's & Dementia (conference abstract)",
    "summary": "COSMOS RCT subcohort (573 older adults) plus meta-analysis of 3 COSMOS studies; a daily multivitamin gave small benefits for global cognition and memory across studies. Older adults, not women 18-25."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26537796/",
    "label": "Appleton 2015, Cochrane Database Syst Rev",
    "summary": "26 RCTs (1,438 adults with depression); omega-3 gave a small-to-modest benefit over placebo that is unlikely to be clinically meaningful; very low quality evidence."
   }
  ]
 },
 "p-proov-balance-bundle": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33827766/",
    "label": "ASRM Practice Committee 2021, Fertil Steril (committee opinion)",
    "summary": "luteal phase deficiency is not proven to cause infertility on its own, diagnostic methods are controversial, and it is unclear whether treatment improves outcomes."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21486536/",
    "label": "2011 pilot RCT (J Pharm Pharm Sci)",
    "summary": "20 postmenopausal women applied progesterone cream for 2 weeks; serum progesterone rose only about 1.2-1.4 ng/ml while saliva levels rose much more. Tiny study, different cream, not in women trying to conceive."
   },
   {
    "url": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
    "label": "Schulte 2017, European Psychiatry (conference abstract of a systematic review and meta-analysis)",
    "summary": "14 RCTs; Vitex extracts beat placebo for PMS (Hedges' g -1.21), but heterogeneity was very high (I2 91%) and publication bias likely, so effects may be overestimated."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33827766/",
    "label": "ASRM: Diagnosis and treatment of luteal phase deficiency (2021)",
    "summary": "A luteal phase of 10 days or less occurs in fertile women too, is not proven to cause infertility on its own, and it is unclear whether treating it improves pregnancy outcomes."
   },
   {
    "url": "https://www.nccih.nih.gov/health/chasteberry",
    "label": "NCCIH: Chasteberry",
    "summary": "Low-to-moderate quality studies suggest chasteberry may ease some PMS symptoms such as breast tenderness; evidence for infertility is insufficient, and it may be unsafe in pregnancy, breastfeeding or hormone-sensitive cancers."
   },
   {
    "url": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021",
    "label": "ASRM: Optimizing natural fertility (2021)",
    "summary": "Little evidence that antioxidants, vitamin-enriched diets or herbal remedies improve fertility in women without ovulation problems; folic acid 400 mcg daily is recommended, and women 35+ should be evaluated after 6 months of trying."
   }
  ]
 },
 "p-rejuvia-sleep-spray": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23691095/",
    "label": "Ferracioli-Oda 2013, PLoS ONE",
    "summary": "meta-analysis of 19 placebo-controlled RCTs (1,683 people) with primary sleep disorders; melatonin shortened time to fall asleep by about 7 minutes and added about 8 minutes of sleep; modest effects."
   }
  ]
 },
 "p-remade-remade-nightly-restorative-sleep-blend": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1111/j.1479-8425.2007.00262.x",
    "label": "Yamadera 2007, Sleep Biol Rhythms",
    "summary": "polysomnography study in volunteers with unsatisfactory sleep; 3 g glycine before bed improved subjective sleep quality, sleep onset and sleep efficiency. Sample size not stated in the abstract."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults); oral magnesium shortened time to fall asleep by about 17 minutes; low to very low quality evidence."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
    "label": "Cheah 2021, PLoS ONE",
    "summary": "meta-analysis of 5 RCTs (400 adults); ashwagandha extract gave a small improvement in sleep quality, larger at 600 mg/day or more over 8+ weeks; limited long-term safety data."
   }
  ]
 },
 "p-remade-restorative-sleep-aid-marketed-as-remade-nightly-restorative": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1111/j.1479-8425.2007.00262.x",
    "label": "Yamadera 2007, Sleep Biol Rhythms",
    "summary": "polysomnography study in volunteers with unsatisfactory sleep; 3 g glycine before bed improved subjective sleep quality, sleep onset and sleep efficiency. Sample size not stated in the abstract."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults); oral magnesium shortened time to fall asleep by about 17 minutes; low to very low quality evidence."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
    "label": "Cheah 2021, PLoS ONE",
    "summary": "meta-analysis of 5 RCTs (400 adults); ashwagandha extract gave a small improvement in sleep quality, larger at 600 mg/day or more over 8+ weeks; limited long-term safety data."
   }
  ]
 },
 "p-ritual-perimenopause-health": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29619387/",
    "label": "Taravati Javad 2018, J Educ Health Promot",
    "summary": "8-week randomized comparative trial, 80 women with hot flashes; both black cohosh and evening primrose oil reduced hot flash severity and frequency. No placebo group, so the effect cannot be separated from placebo."
   }
  ]
 },
 "p-rugby-vitamin-b6-25": {
  "whoItsFor": [
   "Pregnant people with mild nausea whose prenatal clinician has suggested vitamin B6",
   "Women looking for a low-cost, single-ingredient B6 to try for PMS symptoms",
   "Not the pick if you already get a lot of B6 from other supplements: adults should stay under 100 mg a day from all sources, and long-term high doses can cause nerve damage"
  ],
  "scienceSources": [
   {
    "url": "https://doi.org/10.1016/0020-7292(92)90077-v",
    "label": "Sahakian 1992, Int J Gynaecol Obstet",
    "summary": "double-blind placebo-controlled RCT; 59 pregnant women completed; pyridoxine reduced nausea more than placebo (mean score drop 4.3 vs 1.8). Small single trial using 25 mg tablets."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/27701665/",
    "label": "McParlin 2016, JAMA",
    "summary": "systematic review of 67 RCTs and 11 other studies (8,930 people) on nausea and vomiting of pregnancy; vitamin B6 was associated with symptom improvement vs placebo, but overall evidence quality was low."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/10334745/",
    "label": "Wyatt 1999, BMJ",
    "summary": "systematic review of 9 placebo-controlled trials (940 women); vitamin B6 beat placebo for overall PMS symptoms (OR 2.32), but trial quality was low; doses up to 100 mg/day."
   }
  ],
  "ingredientScience": [
   {
    "name": "Vitamin B6 as pyridoxine HCl (25 mg)",
    "text": "B vitamin used for pregnancy nausea and studied for PMS. ODS says ACOG recommends B6 for pregnancy nausea under a doctor's care, and some studies suggest it may ease PMS moodiness, irritability and bloating; a review of 9 trials found benefit for PMS but low trial quality.",
    "citations": [
     {
      "url": "https://ods.od.nih.gov/factsheets/VitaminB6-Consumer/",
      "label": "ods.od.nih.gov"
     }
    ]
   }
  ]
 },
 "p-semaine-health-semaine-health-hormone-balance-formerly-the-daily": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/10334745/",
    "label": "Wyatt 1999, BMJ",
    "summary": "systematic review of 9 placebo-controlled trials (940 women); vitamin B6 beat placebo for overall PMS symptoms (OR 2.32), but trial quality was low; doses up to 100 mg/day."
   }
  ]
 },
 "p-spearmint-pcos": {
  "warnings": [
   "The brand page lists no specific warnings; its FAQ says to check with your healthcare practitioner about how much to drink based on your health history.",
   "Spearmint tea is not a PCOS treatment. Mayo Clinic says PCOS (now called PMOS) care uses lifestyle change and medicines such as birth control pills, spironolactone or metformin, so see a clinician for diagnosis and treatment (https://www.mayoclinic.org/diseases-conditions/pcos/diagnosis-treatment/drc-20353443)."
  ],
  "ingredientScience": [
   {
    "name": "Organic spearmint leaf",
    "text": "Herbal tea studied for anti-androgen effects in PCOS. In a 30-day randomized trial in women with PCOS and hirsutism, spearmint tea twice daily lowered free testosterone and improved self-rated hair growth, but objective hair scores did not change.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/19585478/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-stonehenge-health-for-women-menopause-support": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/21887807/",
    "label": "Chang 2011, Phytother Res",
    "summary": "12-week double-blind placebo-controlled RCT, 64 women; EstroG-100 lowered Kupperman Menopause Index scores (29.5 to 11.3 vs 29.2 to 23.7 on placebo) and eased vaginal dryness. Small, single study of the extract alone."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/40663563/",
    "label": "Snigdha 2025, Menopause",
    "summary": "5-week double-blind placebo-controlled RCT, 80 women; EstroG-100 plus GABA reduced hot flash intensity and number and improved mood swings and sleep. Combination with GABA, not this formula."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane Database Syst Rev",
    "summary": "16 RCTs (2,027 women); black cohosh did not differ significantly from placebo for hot flushes; evidence judged inconclusive."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34553463/",
    "label": "Gopal 2021, J Obstet Gynaecol Res",
    "summary": "8-week double-blind placebo-controlled RCT, 100 perimenopausal women (91 completed); ashwagandha root extract 300 mg twice daily lowered menopause symptom scores."
   }
  ]
 },
 "p-stripes-the-dream-date-good-night-sleep-support-supplement": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/23691095/",
    "label": "Ferracioli-Oda 2013, PLoS ONE",
    "summary": "meta-analysis of 19 placebo-controlled RCTs (1,683 people) with primary sleep disorders; melatonin shortened time to fall asleep by about 7 minutes and added about 8 minutes of sleep; modest effects."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/24323914/",
    "label": "Lethaby 2013, Cochrane Database Syst Rev",
    "summary": "43 RCTs (4,364 women) of phytoestrogens; in 5 trials, red clover extract did not significantly reduce hot flush frequency vs placebo."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults); oral magnesium shortened time to fall asleep by about 17 minutes; low to very low quality evidence."
   }
  ]
 },
 "p-stripes-the-support-system-vaginal-ph-balancing-probiotic-supplement": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32383767/",
    "label": "Koirala 2020, FEMS Microbiol Ecol",
    "summary": "randomized placebo-controlled double-blind crossover trial, 40 healthy women enrolled (23 completed); oral LPC-S01 capsules (24 billion CFU) for 4 weeks lowered the share of Gardnerella in vaginal samples. Microbiome outcome only, not symptoms or BV cure; not menopausal women."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36204368/",
    "label": "Chieng 2022, Front Nutr",
    "summary": "meta-analysis of 10 RCTs (1,234 women); probiotics, mostly given with or after antibiotics, cut BV recurrence (RR 0.55). Strains and routes varied; none was this product."
   }
  ]
 },
 "p-the-absorption-company-hair-growth-support-shedding-defense": {
  "scienceSources": [
   {
    "url": "https://doi.org/10.1111/jocd.70717",
    "label": "Ablon 2026, J Cosmet Dermatol",
    "summary": "6-month double-blind placebo-controlled RCT, 60 adults with self-perceived thinning; Serevelle saw palmetto extract raised terminal hair count (+18.6 vs -10.1) and density. Small, manufacturer-supplied product; one ingredient of this formula."
   },
   {
    "url": "https://doi.org/10.1159/000509905",
    "label": "Evron 2020, Skin Appendage Disorders",
    "summary": "systematic review of 5 RCTs and 2 cohort studies of saw palmetto (100-320 mg) for hair loss; reported gains in hair quality and count, but robust high-quality data are lacking."
   }
  ]
 },
 "p-the-absorption-company-magnesium-glycinate": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
    "label": "Mah 2021, BMC Complement Med Ther",
    "summary": "meta-analysis of 3 RCTs (151 older adults); oral magnesium shortened time to fall asleep by about 17 minutes; low to very low quality evidence."
   }
  ]
 },
 "p-thorne-5-mthf-1-mg": {
  "whoItsFor": [
   "People who want folate in the active methylfolate form, including those told they carry an MTHFR variant",
   "People planning pregnancy who are adding folate on a clinician's advice",
   "Not the pick as your only folate for pregnancy: CDC says folic acid, not methylfolate, is the form shown to prevent neural tube defects",
   "Not the pick if you take methotrexate for cancer, per Thorne's label, or are pregnant without checking with your clinician"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
    "label": "De-Regil 2015, Cochrane Database Syst Rev",
    "summary": "5 trials, 7,391 women; periconceptional folic acid cut neural tube defects (RR 0.31). Trials used folic acid, not methylfolate."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/folic-acid/about/index.html",
    "label": "CDC: About folic acid",
    "summary": "Anyone who could become pregnant should get 400 mcg folic acid daily, starting at least a month before conception; folic acid is the only form of folate shown in studies to help prevent neural tube defects."
   },
   {
    "url": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021",
    "label": "ASRM: Optimizing natural fertility (2021)",
    "summary": "Women trying to conceive should take at least 400 mcg folic acid daily; other supplements have little evidence for improving fertility."
   }
  ],
  "ingredientScience": [
   {
    "name": "L-5-methyltetrahydrofolate (1.7 mg DFE)",
    "text": "Active form of folate the body uses directly. Folic acid cut neural tube defects by about 70% in a Cochrane review, but CDC says folic acid is the only form shown in studies to prevent them; no equivalent trials of methylfolate were found.",
    "citations": [
     {
      "url": "https://www.cdc.gov/folic-acid/about/index.html",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-thorne-basic-prenatal": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
    "label": "De-Regil 2015, Cochrane Database Syst Rev",
    "summary": "5 trials, 7,391 women; periconceptional folic acid cut neural tube defects (RR 0.31). Trials used folic acid, not methylfolate."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35276810/",
    "label": "Bumrungpert 2022, Nutrients",
    "summary": "RCT in 120 pregnant women; a multivitamin with ferrous bisglycinate matched standard ferrous fumarate for iron status at a lower iron dose, with fewer side effects."
   }
  ]
 },
 "p-thorne-berberine": {
  "whoItsFor": [
   "Adults who want a botanical to support blood sugar and cholesterol alongside diet and exercise, as Thorne markets it",
   "Women with PCOS who have asked their clinician about adding berberine to their plan",
   "Not the pick if you are pregnant, nursing or trying to conceive: Thorne's label says do not use",
   "Not the pick if you take medicines processed by CYP2D6, CYP2C9 or CYP3A4 without checking with a pharmacist, since berberine slows these enzymes"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31915452/",
    "label": "Xie 2019 (systematic review and meta-analysis)",
    "summary": "12 RCTs in women with PCOS; berberine lowered LH/FSH ratio, testosterone and waist size; live birth similar to placebo or metformin but lower than letrozole."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30538756/",
    "label": "Li 2018, Evid Based Complement Alternat Med",
    "summary": "meta-analysis of 9 RCTs in PCOS with insulin resistance; berberine was not clearly better than metformin for insulin resistance or hormones; the authors judged the evidence insufficient."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/pcos/diagnosis-treatment/drc-20353443",
    "label": "Mayo Clinic: PCOS (PMOS) diagnosis and treatment",
    "summary": "Treatment manages symptoms with weight loss of about 5% if needed, exercise, birth control pills or progestin for cycles, metformin or letrozole for ovulation, and spironolactone for hair and acne. Supplements such as berberine are not listed."
   }
  ],
  "ingredientScience": [
   {
    "name": "Berberine HCl (450 mg) plus berberine phytosome (550 mg)",
    "text": "Plant alkaloid that affects blood sugar, lipids and androgens. A meta-analysis of 12 RCTs in PCOS found berberine lowered testosterone, LH/FSH ratio and waist size, but it was not clearly better than metformin for insulin resistance in another review.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/31915452/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-thorne-hormone-advantage-formerly-dim-advantage-sku-sp684": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36111381/",
    "label": "Godinez-Martinez 2022, Nutr Cancer",
    "summary": "double-blind placebo-controlled RCT, 60 premenopausal women; DIM 75 mg/day for 30 days did not significantly change urinary estrogen metabolite ratio; body fat fell slightly more than placebo. No PMS outcomes."
   },
   {
    "url": "https://doi.org/10.1158/1055-9965.epi-17-0027",
    "label": "Thomson 2017, Cancer Epidemiol Biomarkers Prev (abstract)",
    "summary": "placebo-controlled RCT of DIM 150 mg twice daily in women on tamoxifen; DIM shifted estrogen metabolism and raised SHBG but lowered active tamoxifen metabolites, a possible interaction."
   }
  ]
 },
 "p-traditional-medicinals-healthy-cycle-raspberry-leaf-menstrual-cycle": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33842121/",
    "label": "Negi 2021, Cureus",
    "summary": "systematic review and meta-analysis of 8 studies; ginger relieved menstrual pain better than placebo and similarly to NSAIDs; trial quality limited. Ginger capsules, not a mixed tea with unstated amounts."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38649906/",
    "label": "Bowman 2024, BMC Complement Med Ther",
    "summary": "prospective observational study of 91 pregnant women; raspberry leaf users had fewer interventions in labour, but the authors say results cannot be generalized. No menstrual-cycle outcomes."
   }
  ]
 },
 "p-ubiquinol-thorne": {
  "ingredientScience": [
   {
    "name": "Ubiquinol (Kaneka, 100 mg)",
    "text": "Reduced form of CoQ10, an antioxidant used in cell energy. A meta-analysis of 6 RCTs in women with low ovarian reserve doing IVF linked CoQ10 pretreatment to higher pregnancy rates (OR 1.84), but trials were small and not in natural conception; ASRM says antioxidants have little evidence for natural fertility.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/39129455/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-urban-moonshine-original-digestive-bitters-original-bitters": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26074998/",
    "label": "McMullen 2015, Evidence-Based Complementary and Alternative Medicine",
    "summary": "review of small healthy-volunteer studies; tasted gentian and wormwood bitters triggered a reflex that changes blood flow around meals, while encapsulated (untasted) bitters did not. Mechanism only, no symptom outcomes."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37323050/",
    "label": "Baez 2023, Cochrane Database Syst Rev",
    "summary": "review of RCTs of non-Chinese herbal medicines for functional dyspepsia; some single herbs (ginger among them) may improve symptoms but certainty is low to very low, and gentian-type bitter blends were not specifically assessed."
   }
  ]
 },
 "p-vitanica-femecology-30-capsules": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35698149/",
    "label": "Chen 2022, Reproductive Health",
    "summary": "meta-analysis of 14 RCTs; adding probiotics to antibiotics modestly raised BV cure rates (RR 1.23), with mixed results across regimens. Strains and routes varied; not this product."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34649216/",
    "label": "Han 2021, Current Opinion in Pharmacology",
    "summary": "review; Lactobacillus probiotics have mechanistic support and some clinical data for BV, but clinical evidence is insufficient to support them for yeast infections."
   }
  ],
  "ingredientScience": [
   {
    "name": "Lactobacillus blend (L. acidophilus, L. rhamnosus, L. plantarum, L. salivarius, L. reuteri), 10 billion per capsule",
    "text": "Oral probiotic meant to support a lactobacillus-dominant vaginal flora. A meta-analysis found probiotics added to antibiotics modestly improved BV cure rates, but CDC says no studies support probiotics as add-on or replacement BV treatment and there is no substantial evidence for yeast infections.",
    "citations": [
     {
      "url": "https://www.cdc.gov/std/treatment-guidelines/bv.htm",
      "label": "cdc.gov"
     }
    ]
   }
  ]
 },
 "p-wellbel-wellbel-women-physician-formulated-vegan-hair-growth-supplem": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33313047/",
    "label": "Evron 2020, Skin Appendage Disorders",
    "summary": "systematic review of 5 RCTs and 2 cohort studies; oral or topical saw palmetto (100-320 mg) was linked to better hair quality, count and density in androgenetic alopecia and telogen effluvium and was well tolerated, but the authors say robust high-quality data are lacking and products varied."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28879195/",
    "label": "Patel 2017, Skin Appendage Disorders",
    "summary": "systematic literature review found only 18 reported cases of biotin for hair or nail changes, mostly people with an underlying deficiency or condition; no evidence supports biotin for hair loss in healthy people."
   }
  ]
 },
 "p-wellbel-women-hair-skin-and-nails-supplement-bundle-listed-as-wellbe": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33313047/",
    "label": "Evron 2020, Skin Appendage Disorders",
    "summary": "systematic review of 5 RCTs and 2 cohort studies; oral or topical saw palmetto (100-320 mg) was linked to better hair quality, count and density in androgenetic alopecia and telogen effluvium and was well tolerated, but the authors say robust high-quality data are lacking and products varied."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28879195/",
    "label": "Patel 2017, Skin Appendage Disorders",
    "summary": "systematic literature review found only 18 reported cases of biotin for hair or nail changes, mostly people with an underlying deficiency or condition; no evidence supports biotin for hair loss in healthy people."
   }
  ]
 },
 "p-winx-uti-daily-defense": {
  "whoItsFor": [
   "Women with repeat UTIs who want a daily non-antibiotic supplement (brand: d-mannose, cranberry and vitamin C)",
   "People who want a 60-capsule monthly supply to take ongoing, between infections",
   "Not the pick if you have UTI symptoms right now: it is made to help prevent UTIs, and NCCIH says cranberry should not replace treatment for a suspected UTI"
  ],
  "warnings": [
   "The brand page text lists no warnings; check the Supplement Facts label.",
   "Cranberry is not a treatment for an active UTI; see a provider for burning, urgency or fever (NCCIH).",
   "If you take warfarin or other blood thinners, ask a provider before using cranberry (NCCIH).",
   "Safety source: https://www.nccih.nih.gov/health/cranberry"
  ],
  "clinicalSources": [
   {
    "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults/treatment",
    "label": "NIDDK: Treatment of bladder infection (UTI) in adults",
    "summary": "UTIs are treated with clinician-prescribed antibiotics; drinking fluids, wiping front to back and fully emptying the bladder help prevention, and recurrent infections may call for changing birth control or vaginal estrogen after menopause."
   },
   {
    "url": "https://www.nccih.nih.gov/health/cranberry",
    "label": "NCCIH: Cranberry",
    "summary": "Cranberry may lower symptomatic recurrent UTIs in women by about 25%, but results are inconsistent; it is not a treatment for an active UTI, and people on warfarin should check with a provider."
   }
  ]
 },
 "p-winx-vaginal-probiotic": {
  "whoItsFor": [
   "Women who want a daily probiotic for vaginal and digestive microbiome support (brand: 15 billion CFU, 60-day supply)",
   "People prone to odor or discharge changes who want an add-on to routine care",
   "Not the pick if you have symptoms of BV or a yeast infection now: CDC says probiotics are not proven treatment, so get tested and treated"
  ],
  "clinicalSources": [
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/bv.htm",
    "label": "CDC STI Guidelines: Bacterial vaginosis",
    "summary": "BV is treated with prescription metronidazole or clindamycin; CDC says no studies support probiotics as add-on or replacement BV treatment, though a vaginal L. crispatus product lowered recurrence in one trial."
   },
   {
    "url": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm",
    "label": "CDC STI Guidelines: Vulvovaginal candidiasis",
    "summary": "No substantial evidence supports probiotics for treating yeast infections; OTC or prescription azoles are standard treatment."
   }
  ]
 },
 "p-wise-woman-herbals-sweet-dreams-tincture": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31714321/",
    "label": "Lee 2019, International Clinical Psychopharmacology",
    "summary": "double-blind RCT in 110 adults with insomnia; 2 weeks of passionflower extract modestly increased total sleep time on polysomnography vs placebo (p=0.049), with no between-group difference in other sleep measures. Single-herb extract, not this tincture."
   }
  ]
 },
 "p-womaness-active-glow-hair-skin-joint-dietary-supplement": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34203487/",
    "label": "Hsu 2021, Nutrients",
    "summary": "double-blind RCT in 40 adults aged 35-64; 120 mg oral hyaluronic acid daily for 12 weeks improved wrinkles, hydration and elasticity vs placebo. Small, industry-affiliated authors (Kewpie)."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29018060/",
    "label": "Liu 2017, British Journal of Sports Medicine",
    "summary": "systematic review and meta-analysis of placebo-controlled RCTs of supplements for osteoarthritis; curcumin gave large, clinically important short-term pain relief, but evidence quality was very low and long-term data were lacking."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28879195/",
    "label": "Patel 2017, Skin Appendage Disorders",
    "summary": "systematic literature review found only 18 reported cases of biotin for hair or nail changes, mostly people with an underlying deficiency or condition; no evidence supports biotin for hair loss in healthy people."
   }
  ]
 },
 "p-your-signature-supplements-hormone-balancer-100-capsules": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/22972105/",
    "label": "Leach 2012, Cochrane Database Syst Rev",
    "summary": "16 RCTs, 2,027 women; black cohosh did not reduce hot flush frequency vs placebo (3 trials) and was less effective than hormone therapy; evidence insufficient to support use."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28237870/",
    "label": "Verkaik 2017, American Journal of Obstetrics and Gynecology",
    "summary": "systematic review and meta-analysis of 17 vitex RCTs (14 pooled); large pooled benefit for PMS symptoms, but most trials were high risk of bias, heterogeneity was very high and publication bias likely, so the effect is probably overestimated."
   }
  ]
 },
 "p-cora-organic-tampons": {
  "ingredientScience": [
   {
    "name": "100% organic cotton absorbent core (string has paraffin wax)",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are made of cotton, rayon or a blend and that FDA testing found trace metals released in amounts too small to cause harm. An independent lab study found organic tampons were not consistently lower in metals, so 'organic' is a sourcing choice rather than a proven safety advantage; absorbency and wear time matter most for TSS risk.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-kotex-tampon": {
  "ingredientScience": [
   {
    "name": "Absorbent core (card lists cotton; materials not shown on the brand page)",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are typically cotton, rayon or a blend, and its 2026 testing found trace metals released in amounts too small to cause harm. TSS risk rises with higher absorbency regardless of brand or fiber (Berkley 1987), so use the lowest absorbency you need.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-lola-tampon": {
  "whoItsFor": [
   "People who want 100% organic cotton tampons with a compact BPA-free plastic applicator",
   "Anyone whose flow varies: Light, Regular, Super and Super+ (brand suggests Light for start or end, Super+ for heavy days)",
   "People who like a monthly subscription ($10 for 16) or a one-time box ($11)",
   "Not the pick for spotting or non-period bleeding: FDA says don't use tampons for bleeding that isn't your period"
  ],
  "warnings": [
   "The brand product page lists no TSS warning; read the box insert.",
   "Use the lowest absorbency you need and change every 4 to 8 hours; never leave one in more than 8 hours (FDA).",
   "Remove the tampon and seek care for sudden high fever, rash, vomiting, diarrhea or dizziness, which can signal toxic shock syndrome (FDA).",
   "Avoid tampons if you've had TSS before (Cleveland Clinic).",
   "Safety source: https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
    "label": "FDA: Tampons",
    "summary": "FDA regulates tampons (cotton, rayon or a blend); use the lowest absorbency you need, change every 4 to 8 hours and never wear one more than 8 hours, don't use them for non-period bleeding or discharge, and remove it and get care for TSS signs like sudden high fever, rash, vomiting or dizziness."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15437-toxic-shock-syndrome",
    "label": "Cleveland Clinic: Toxic shock syndrome",
    "summary": "Tampons are the most common link to TSS, especially high-absorbency ones left in too long; change every 4 to 8 hours, use the lowest absorbency, consider pads overnight, and avoid tampons if you've had TSS before."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829",
    "label": "Mayo Clinic: Heavy menstrual bleeding",
    "summary": "Soaking a pad or tampon every hour for more than two hours, needing two products at once, clots the size of a coin or periods over a week are signs to see a doctor."
   }
  ],
  "ingredientScience": [
   {
    "name": "100% organic cotton absorbent core (string has refined paraffin wax)",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are made of cotton, rayon or a blend and that FDA testing found trace metals released in amounts too small to cause harm. An independent lab study found organic tampons were not consistently lower in metals, so 'organic' is a sourcing choice rather than a proven safety advantage; absorbency and wear time matter most for TSS risk.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-natracare-tampon": {
  "ingredientScience": [
   {
    "name": "Certified organic cotton (GOTS), no rayon",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are made of cotton, rayon or a blend and that FDA testing found trace metals released in amounts too small to cause harm. An independent lab study found organic tampons were not consistently lower in metals, so 'organic' is a sourcing choice rather than a proven safety advantage; absorbency and wear time matter most for TSS risk.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-ob-original-multipack-40": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ]
 },
 "p-ob-original-multipack-80": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ]
 },
 "p-ob-original-regular-40": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ]
 },
 "p-ob-original-super-40": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ]
 },
 "p-ob-original-super-plus-40": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ]
 },
 "p-ob-original-ultra-40": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ]
 },
 "p-ob-tampon": {
  "ingredientScience": [
   {
    "name": "Rayon and/or cotton absorbent core with polyester/polyethylene cover",
    "text": "Absorbs menstrual flow; no applicator. FDA says tampons are typically cotton, rayon or a blend, and its 2026 testing found trace metals released in amounts too small to cause harm. TSS risk rises with absorbency regardless of fiber (Berkley 1987).",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-rael-regular-super-slim-applicator-tampons-made-with-organic-cotton": {
  "howToUse": {
   "intro": "Rael directions for slim applicator tampons:",
   "steps": [
    "Extend the plunger.",
    "Insert the tip into the body.",
    "Gently push the plunger until the tampon is comfortably in place.",
    "Change the tampon every 4 to 8 hours, and always remove the previous tampon before inserting a new one."
   ],
   "sourceUrl": "https://www.getrael.com/products/regular-slim-applicator-tampons-made-with-organic-cotton",
   "sourceLabel": "getrael.com"
  },
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ],
  "ingredientScience": [
   {
    "name": "Certified organic cotton core and cover (waxed string)",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are made of cotton, rayon or a blend and that FDA testing found trace metals released in amounts too small to cause harm. An independent lab study found organic tampons were not consistently lower in metals, so 'organic' is a sourcing choice rather than a proven safety advantage; absorbency and wear time matter most for TSS risk.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-rif-care-organic-cotton-biodegradable-smooth-applicator-tampons-regu": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ],
  "ingredientScience": [
   {
    "name": "100% certified organic cotton (no bleach or pesticides per brand)",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are made of cotton, rayon or a blend and that FDA testing found trace metals released in amounts too small to cause harm. An independent lab study found organic tampons were not consistently lower in metals, so 'organic' is a sourcing choice rather than a proven safety advantage; absorbency and wear time matter most for TSS risk.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-rif-care-organic-cotton-non-applicator-tampons": {
  "whoItsFor": [
   "People who want plastic-free, non-applicator tampons in GOTS-certified organic cotton",
   "Moderate flow days: only Regular absorbency is offered",
   "People who use a reusable applicator or are comfortable inserting with clean fingers",
   "Not the pick for spotting or non-period bleeding: FDA says don't use tampons for bleeding that isn't your period"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
    "label": "FDA: Tampons",
    "summary": "FDA regulates tampons (cotton, rayon or a blend); use the lowest absorbency you need, change every 4 to 8 hours and never wear one more than 8 hours, don't use them for non-period bleeding or discharge, and remove it and get care for TSS signs like sudden high fever, rash, vomiting or dizziness."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15437-toxic-shock-syndrome",
    "label": "Cleveland Clinic: Toxic shock syndrome",
    "summary": "Tampons are the most common link to TSS, especially high-absorbency ones left in too long; change every 4 to 8 hours, use the lowest absorbency, consider pads overnight, and avoid tampons if you've had TSS before."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829",
    "label": "Mayo Clinic: Heavy menstrual bleeding",
    "summary": "Soaking a pad or tampon every hour for more than two hours, needing two products at once, clots the size of a coin or periods over a week are signs to see a doctor."
   }
  ],
  "ingredientScience": [
   {
    "name": "GOTS-certified organic cotton core, security veil and string",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are made of cotton, rayon or a blend and that FDA testing found trace metals released in amounts too small to cause harm. An independent lab study found organic tampons were not consistently lower in metals, so 'organic' is a sourcing choice rather than a proven safety advantage; absorbency and wear time matter most for TSS risk.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-tampax-radiant": {
  "ingredientScience": [
   {
    "name": "Absorbent core (card lists cotton; Tampax page does not name the fiber)",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are typically cotton, rayon or a blend, and its 2026 testing found trace metals released in amounts too small to cause harm. TSS risk rises with higher absorbency regardless of brand or fiber (Berkley 1987), so use the lowest absorbency you need.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-tampontribe-tampons-bulk-buy": {
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
    "label": "FDA: Tampons",
    "summary": "FDA regulates tampons (cotton, rayon or a blend); use the lowest absorbency you need, change every 4 to 8 hours and never wear one more than 8 hours, don't use them for non-period bleeding or discharge, and remove it and get care for TSS signs like sudden high fever, rash, vomiting or dizziness."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15437-toxic-shock-syndrome",
    "label": "Cleveland Clinic: Toxic shock syndrome",
    "summary": "Tampons are the most common link to TSS, especially high-absorbency ones left in too long; change every 4 to 8 hours, use the lowest absorbency, consider pads overnight, and avoid tampons if you've had TSS before."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829",
    "label": "Mayo Clinic: Heavy menstrual bleeding",
    "summary": "Soaking a pad or tampon every hour for more than two hours, needing two products at once, clots the size of a coin or periods over a week are signs to see a doctor."
   }
  ]
 },
 "p-viv-for-your-v-viv-organic-cotton-tampons": {
  "whoItsFor": [
   "People who want organic cotton applicator tampons that are unscented, undyed and not chlorine-bleached",
   "Those with sensitive skin (brand describes them as non-irritating)",
   "Light to moderately heavy flow: Regular, Super or a Combo box ($9 per box)",
   "Not the pick for very heavy flow: no Super Plus, and FDA says don't use tampons for non-period bleeding"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/3613021/",
    "label": "Berkley 1987, JAMA",
    "summary": "case-control analysis of 285 menstrual toxic shock syndrome cases from US surveillance vs matched controls; tampon users of every brand had far higher TSS odds than non-users (OR 32.8), and risk rose with absorbency regardless of brand. Older data, observational."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42218823/",
    "label": "Jin 2026, Toxicological Sciences (FDA)",
    "summary": "lab testing of 11 US-marketed tampons under exaggerated extraction plus a toxicological risk assessment; trace arsenic, cadmium and lead were found, but margins of safety showed negligible toxicological risk. Small product sample."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38963987/",
    "label": "Shearston 2024, Environment International",
    "summary": "lab study of 30 tampons from 14 brands; all 16 metals tested were measurable (including lead, cadmium, arsenic), and organic tampons were not consistently lower (arsenic was higher in organic, lead higher in non-organic). Measured content only, not how much is absorbed."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
    "label": "FDA: Tampons",
    "summary": "FDA regulates tampons (cotton, rayon or a blend); use the lowest absorbency you need, change every 4 to 8 hours and never wear one more than 8 hours, don't use them for non-period bleeding or discharge, and remove it and get care for TSS signs like sudden high fever, rash, vomiting or dizziness."
   },
   {
    "url": "https://my.clevelandclinic.org/health/diseases/15437-toxic-shock-syndrome",
    "label": "Cleveland Clinic: Toxic shock syndrome",
    "summary": "Tampons are the most common link to TSS, especially high-absorbency ones left in too long; change every 4 to 8 hours, use the lowest absorbency, consider pads overnight, and avoid tampons if you've had TSS before."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/menorrhagia/symptoms-causes/syc-20352829",
    "label": "Mayo Clinic: Heavy menstrual bleeding",
    "summary": "Soaking a pad or tampon every hour for more than two hours, needing two products at once, clots the size of a coin or periods over a week are signs to see a doctor."
   }
  ],
  "ingredientScience": [
   {
    "name": "Organic cotton core, security veil and cord (BPA- and phthalate-free plastic applicator)",
    "text": "Absorbs menstrual flow inside the vagina. FDA says tampons are made of cotton, rayon or a blend and that FDA testing found trace metals released in amounts too small to cause harm. An independent lab study found organic tampons were not consistently lower in metals, so 'organic' is a sourcing choice rather than a proven safety advantage; absorbency and wear time matter most for TSS risk.",
    "citations": [
     {
      "url": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-alloy-hair-lash-and-brow-care-low-dose-oral-minoxidil-oral-spironola": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/32516434/",
    "label": "Sharma 2020, International Journal of Dermatology",
    "summary": "systematic review of 10 studies (19,218 patients, only 215 women); low-dose oral minoxidil (0.25-5 mg) improved androgenetic alopecia in 61-100% of patients; common side effects were extra body hair and dizziness on standing. Mostly observational, off-label."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26203317/",
    "label": "Wirta 2015",
    "summary": "pooled safety analysis of 6 double-masked RCTs (680 on bimatoprost 0.03%) for eyelash hypotrichosis; side effects (eye redness, itchy lids, lid darkening) were mostly mild and reversible, with 3.2% vs 2.4% stopping for side effects. Safety only, no efficacy data."
   }
  ]
 },
 "p-alloy-prescription-skincare-m4-rx-line": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/30997378/",
    "label": "Rzepecki 2019, International Journal of Women's Dermatology",
    "summary": "narrative review; estrogen loss after menopause drives skin dryness, thinning and fine wrinkles, and topical estrogens are a possible option, but topical treatment evidence is limited. Not a trial, no estriol-specific data."
   }
  ]
 },
 "p-elektra-health-my-elektra-inc-elektra-health-menopause-clinical-care": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/15495039/",
    "label": "Cochrane 2004 (MacLennan et al.), Cochrane Database Syst Rev",
    "summary": "systematic review of 24 double-blind RCTs (3,329 women); oral estrogen with or without progestogen cut weekly hot flush frequency by about 75% vs placebo. Supports the hormone therapy that menopause clinicians can prescribe; not a study of Elektra."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36696638/",
    "label": "2022, Menopause",
    "summary": "prospective observational survey of a statewide video telehealth menopause service after cancer (109 clinicians, 35 patients); 93% of patients were highly satisfied and 94% of clinicians judged visits equivalent to in-person care. Satisfaction only, no symptom outcomes, different service."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36279887/",
    "label": "2022, Climacteric",
    "summary": "qualitative interview study (18 women, 6 clinicians); most found telehealth an acceptable way to deliver menopause care, with a hybrid telehealth/in-person model recommended. Small, qualitative, not Elektra."
   }
  ]
 },
 "p-gennev-registered-dietitian-nutritionist-rdn-visits": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36253903/",
    "label": "2022, Menopause (WAVS trial)",
    "summary": "RCT, 84 postmenopausal women with frequent hot flashes; a low-fat vegan diet with daily soybeans cut hot flash frequency about 88% vs 34% in controls over 12 weeks. Single trial of one diet, not dietitian visits as such."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42790873/",
    "label": "2026, Am J Clin Nutr",
    "summary": "systematic review and meta-analysis of 15 RCTs (1,952 women aged 40-65) of whole-food diets; soy-based diets may modestly ease vasomotor and mood symptoms, but certainty of evidence was very low."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/36696638/",
    "label": "2022, Menopause",
    "summary": "prospective survey of a video telehealth menopause service (35 patients, 109 clinicians); 93% of patients highly satisfied and most clinicians rated it equivalent to in-person care. Satisfaction only, not Gennev."
   }
  ]
 },
 "p-gennev-weight-management": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/33567185/",
    "label": "STEP 1 trial 2021, N Engl J Med",
    "summary": "double-blind RCT, 1,961 adults with overweight or obesity without diabetes; semaglutide 2.4 mg weekly (Wegovy) plus lifestyle gave 14.9% mean weight loss vs 2.4% on placebo at 68 weeks. Nausea and diarrhea were common; drug-maker funded."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35658024/",
    "label": "SURMOUNT-1 trial 2022, N Engl J Med",
    "summary": "double-blind RCT, 2,539 adults with obesity without diabetes; tirzepatide (Zepbound) 5/10/15 mg weekly gave 15-21% weight loss vs 3.1% on placebo at 72 weeks. Mostly mild-moderate GI side effects; drug-maker funded."
   }
  ]
 },
 "p-proov-path-to-pregnancy": {
  "clinicalSources": [
   {
    "url": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021",
    "label": "ASRM: Optimizing natural fertility (2021)",
    "summary": "The fertile window is the 6 days ending on ovulation day; sex every 1-2 days in that window is advised. Urine LH kits, cervical mucus and BBT can help time sex, calendar apps are often inaccurate, folic acid 400 mcg daily is advised, and evaluation is advised after 12 months of trying (6 months if 35 or older)."
   },
   {
    "url": "https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/",
    "label": "MedlinePlus (NIH): FSH levels test",
    "summary": "FSH testing can help look into fertility problems and irregular periods, but home urine FSH kits only detect high levels and should not be used to check whether you can become pregnant."
   },
   {
    "url": "https://medlineplus.gov/ency/article/007062.htm",
    "label": "MedlinePlus (NIH): Ovulation home test",
    "summary": "Urine LH tests detect the hormone surge that comes before ovulation; a positive suggests ovulation in about 24-36 hours. Start testing 3-5 days before expected ovulation; irregular cycles make the surge harder to catch."
   }
  ]
 },
 "p-twentyeight-health-online-prenatal-care-visit-plus-prenatal-vitamins": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/26662928/",
    "label": "Cochrane 2015 (De-Regil et al.), Cochrane Database Syst Rev",
    "summary": "5 trials (7,391 women); daily periconceptional folic acid cut neural tube defects (RR 0.31, high-quality evidence) with no clear effect on other birth defects. Backs the prenatal-vitamin advice, not the visit itself."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35878405/",
    "label": "2022, Ann Intern Med",
    "summary": "rapid review of 44 studies of telehealth in maternal care; telehealth added to in-person care gave similar or sometimes better outcomes, and reduced-visit prenatal schedules worked similarly for low-risk pregnancies. Evidence was mixed and harms rarely studied."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/31977782/",
    "label": "2020, Obstet Gynecol",
    "summary": "systematic review of 47 studies (31,967 people); telehealth improved some OB/GYN outcomes (smoking cessation, breastfeeding) and cut in-office monitoring in high-risk pregnancy without worse outcomes; evidence for other uses was limited."
   }
  ]
 },
 "d-balance-menopause": {
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671",
    "label": "Mayo Clinic: Perimenopause diagnosis and treatment",
    "summary": "No single test confirms perimenopause; Mayo suggests keeping a journal of periods and symptoms before your visit. Systemic estrogen is the best treatment for hot flashes and night sweats, with vaginal estrogen, some antidepressants and other non-hormonal options."
   },
   {
    "url": "https://medlineplus.gov/menopause.html",
    "label": "MedlinePlus (NIH): Menopause",
    "summary": "Symptoms can include irregular periods, hot flashes, night sweats, trouble sleeping, vaginal dryness, mood changes and bladder problems. Options include lifestyle changes, non-hormone medicines and hormone therapy at the lowest effective dose; supplements have mixed evidence."
   },
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/premenstrual-syndrome/diagnosis-treatment/drc-20376787",
    "label": "Mayo Clinic: PMS diagnosis and treatment",
    "summary": "Mayo suggests recording symptoms in a diary for at least two cycles to see a pattern, plus smaller meals, less salt, caffeine and alcohol, regular aerobic exercise and stress reduction."
   }
  ]
 },
 "d-health-her-health-her-app": {
  "whoItsFor": [
   "Women in perimenopause or menopause who want to log symptoms and spot patterns",
   "People using HT or hormonal contraception who want reminders and a report to share with a clinician",
   "Anyone wanting free CBT, breathing, pelvic floor and sleep audio exercises in one app",
   "Not the pick if you want a medical diagnosis or treatment; the app is a self-help tracker, rated 16+"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38159963/",
    "label": "Andrews 2023, BMJ Open",
    "summary": "pre-post cohort of 1,900 Health & Her app users over 2 months; more engagement and daily use of in-app activities were linked to bigger drops in logged menopause symptoms. No control group; one author works for Health & Her."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37773133/",
    "label": "Paripoorani 2023, BMC Women's Health",
    "summary": "systematic review of 28 menopause apps (236 screened); average functionality 4.57/11 and reading level suited to university graduates. Rates app quality, not health outcomes."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671",
    "label": "Mayo Clinic: Perimenopause diagnosis and treatment",
    "summary": "No single test confirms perimenopause; Mayo suggests keeping a journal of periods and symptoms before your visit. Systemic estrogen is the best treatment for hot flashes and night sweats, with vaginal estrogen, some antidepressants and other non-hormonal options."
   },
   {
    "url": "https://medlineplus.gov/menopause.html",
    "label": "MedlinePlus (NIH): Menopause",
    "summary": "Symptoms can include irregular periods, hot flashes, night sweats, trouble sleeping, vaginal dryness, mood changes and bladder problems. Options include lifestyle changes, non-hormone medicines and hormone therapy at the lowest effective dose; supplements have mixed evidence."
   }
  ]
 },
 "d-menolog-listed-as-menelle-perimenopause-tracker": {
  "whoItsFor": [
   "People in perimenopause or menopause who want to log symptoms, medicines, supplements and periods",
   "Anyone preparing for a doctor visit (Pro adds doctor-ready PDF reports)",
   "Not the pick if you want medical advice; the developer says it is not a medical device"
  ],
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/37773133/",
    "label": "Paripoorani 2023, BMC Women's Health",
    "summary": "systematic review of 28 menopause apps; average functionality 4.57/11 and complex readability. Rates app quality, not outcomes; Menelle was not assessed."
   },
   {
    "url": "https://doi.org/10.21203/rs.3.rs-10448173/v1",
    "label": "2026, Research Square (preprint, not peer reviewed)",
    "summary": "systematic review of 80 peri/menopause apps and wearables; most offer symptom tracking, but only 5% had any reported evaluation, so evidence of benefit is limited."
   }
  ],
  "clinicalSources": [
   {
    "url": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671",
    "label": "Mayo Clinic: Perimenopause diagnosis and treatment",
    "summary": "No single test confirms perimenopause; Mayo suggests keeping a journal of periods and symptoms before your visit. Systemic estrogen is the best treatment for hot flashes and night sweats, with vaginal estrogen, some antidepressants and other non-hormonal options."
   },
   {
    "url": "https://medlineplus.gov/menopause.html",
    "label": "MedlinePlus (NIH): Menopause",
    "summary": "Symptoms can include irregular periods, hot flashes, night sweats, trouble sleeping, vaginal dryness, mood changes and bladder problems. Options include lifestyle changes, non-hormone medicines and hormone therapy at the lowest effective dose; supplements have mixed evidence."
   }
  ]
 },
 "d-soonr": {
  "clinicalSources": [
   {
    "url": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021",
    "label": "ASRM: Optimizing natural fertility (2021)",
    "summary": "The fertile window is the 6 days ending on ovulation day; sex every 1-2 days in that window is advised. Urine LH kits, cervical mucus and BBT can help time sex, calendar apps are often inaccurate, folic acid 400 mcg daily is advised, and evaluation is advised after 12 months of trying (6 months if 35 or older)."
   },
   {
    "url": "https://medlineplus.gov/ency/article/007062.htm",
    "label": "MedlinePlus (NIH): Ovulation home test",
    "summary": "Urine LH tests detect the hormone surge that comes before ovulation; a positive suggests ovulation in about 24-36 hours. Start testing 3-5 days before expected ovulation; irregular cycles make the surge harder to catch."
   },
   {
    "url": "https://my.clevelandclinic.org/health/articles/21065-basal-body-temperature",
    "label": "Cleveland Clinic: Basal body temperature",
    "summary": "Progesterone raises resting temperature slightly after ovulation, so BBT confirms ovulation only after it happens. Illness, alcohol, poor sleep, stress, breastfeeding and travel can skew readings, and BBT alone is not very effective for avoiding pregnancy."
   }
  ]
 },
 "p-dexcom-stelo-glucose-biosensor": {
  "ingredientScience": [
   {
    "name": "Continuous glucose biosensor (small flexible wire under the skin of the upper arm)",
    "text": "Measures glucose continuously and sends readings and trends to the Stelo app. FDA cleared Stelo in 2024 as the first over-the-counter CGM for adults not using insulin; in its clinical study it performed similarly to other integrated CGMs, but it does not alert for low blood sugar.",
    "citations": [
     {
      "url": "https://www.fda.gov/news-events/press-announcements/fda-clears-first-over-counter-continuous-glucose-monitor",
      "label": "fda.gov"
     }
    ]
   }
  ]
 },
 "p-easy-home-digital-basal-thermometer-with-backlight-ebt-100b-blue": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/11152915/",
    "label": "Guermandi 2001, Obstet Gynecol",
    "summary": "about 101 infertile women monitored with ultrasound; urine LH surges matched ovulation in most cycles, while BBT timing varied widely and predicted ovulation poorly. Older study, not this thermometer."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34100763/",
    "label": "Zhu 2021, J Med Internet Res",
    "summary": "diagnostic study, 193 cycles in 57 women vs home LH tests; oral BBT had low sensitivity (0.23) and moderate specificity (0.70) for detecting ovulation, so it works best as confirmation alongside LH tests."
   }
  ],
  "ingredientScience": [
   {
    "name": "Digital oral basal thermometer (0.01 degree readings)",
    "text": "Measures morning oral temperature to spot the small rise after ovulation. Progesterone raises resting temperature after ovulation, so BBT confirms ovulation only after it happens and is skewed by illness, alcohol, poor sleep and travel (Cleveland Clinic); in studies oral BBT pinpointed ovulation poorly vs ultrasound or LH tests (Guermandi 2001, Zhu 2021).",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/articles/21065-basal-body-temperature",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-femometer-vinca-1-0-basal-thermometer": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/11152915/",
    "label": "Guermandi 2001, Obstet Gynecol",
    "summary": "about 101 infertile women monitored with ultrasound; urine LH surges matched ovulation in most cycles, while BBT timing varied widely and predicted ovulation poorly. Older study, not this thermometer."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34100763/",
    "label": "Zhu 2021, J Med Internet Res",
    "summary": "diagnostic study, 193 cycles in 57 women vs home LH tests; oral BBT had low sensitivity (0.23) and moderate specificity (0.70) for detecting ovulation, so it works best as confirmation alongside LH tests."
   }
  ],
  "ingredientScience": [
   {
    "name": "Bluetooth oral basal thermometer (0.01 F resolution, +/-0.09 F accuracy)",
    "text": "Measures morning oral temperature to spot the small rise after ovulation. Progesterone raises resting temperature after ovulation, so BBT confirms ovulation only after it happens and is skewed by illness, alcohol, poor sleep and travel (Cleveland Clinic); in studies oral BBT pinpointed ovulation poorly vs ultrasound or LH tests (Guermandi 2001, Zhu 2021).",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/articles/21065-basal-body-temperature",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-femometer-vinca-2-0-basal-thermometer": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/11152915/",
    "label": "Guermandi 2001, Obstet Gynecol",
    "summary": "about 101 infertile women monitored with ultrasound; urine LH surges matched ovulation in most cycles, while BBT timing varied widely and predicted ovulation poorly. Older study, not this thermometer."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34100763/",
    "label": "Zhu 2021, J Med Internet Res",
    "summary": "diagnostic study, 193 cycles in 57 women vs home LH tests; oral BBT had low sensitivity (0.23) and moderate specificity (0.70) for detecting ovulation, so it works best as confirmation alongside LH tests."
   }
  ],
  "ingredientScience": [
   {
    "name": "Bluetooth oral basal thermometer (0.01 F resolution, +/-0.09 F accuracy at 95.0-100.4 F)",
    "text": "Measures morning oral temperature to spot the small rise after ovulation. Progesterone raises resting temperature after ovulation, so BBT confirms ovulation only after it happens and is skewed by illness, alcohol, poor sleep and travel (Cleveland Clinic); in studies oral BBT pinpointed ovulation poorly vs ultrasound or LH tests (Guermandi 2001, Zhu 2021).",
    "citations": [
     {
      "url": "https://my.clevelandclinic.org/health/articles/21065-basal-body-temperature",
      "label": "my.clevelandclinic.org"
     }
    ]
   }
  ]
 },
 "p-kegg-fertility-tracker": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/38705979/",
    "label": "2024, Contraception and Reproductive Medicine",
    "summary": "observational study, 14 healthy women with regular cycles using kegg for 3 cycles, ovulation confirmed by blood hormones and ultrasound; cervical-fluid impedance differed by cycle phase and beat BBT for spotting the fertile window. Tiny, no PCOS or irregular cycles, two authors from the maker (Lady Technologies)."
   },
   {
    "url": "https://doi.org/10.17488/rmib.43.3.1",
    "label": "2022, Rev Mex Ing Biomed",
    "summary": "pilot study, 14 women over 3 cycles; vaginal impedance separated ovulatory from anovulatory readings only moderately (AUC 0.71, sensitivity 64%, specificity 82%). Device not named in the abstract; same-size cohort, likely overlapping."
   }
  ],
  "ingredientScience": [
   {
    "name": "Cervical-fluid electrical impedance sensing (medical-grade silicone probe)",
    "text": "Reads electrolyte changes in cervical fluid that shift around ovulation. A 14-woman study using kegg found impedance changed across the cycle and identified the fertile window better than BBT; ASRM notes cervical mucus changes themselves predict fertile days about as well as or better than BBT or LH.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/38705979/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-lumen-metabolism-tracking-device": {
  "ingredientScience": [
   {
    "name": "Breath CO2 sensor",
    "text": "Estimates whether the body is burning mostly carbs or fat from exhaled CO2. In a 2021 validation study of 33 healthy young adults, Lumen's CO2 readings rose after a glucose drink in step with a lab metabolic cart; that validation did not include midlife or menopausal women, and the device does not measure hormones.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/33870899/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 },
 "p-mavie-mavie-co-llc-per-terms-mavie-inc-548-market-st-pmb-15058-san-f": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/28486363/",
    "label": "2017, Obstet Gynecol",
    "summary": "meta-analysis of 16 RCTs (1,327 women); exercise in the postpartum period gave a small reduction in depressive symptoms (SMD -0.34), larger in women who already had symptoms. Exercise in general, not Mavie."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/42609368/",
    "label": "2026, Front Psychiatry",
    "summary": "network meta-analysis of 23 RCTs (2,752 women); structured aerobic exercise reduced postpartum depressive symptoms, mind-body exercise looked favorable but was not significant; certainty low to very low."
   }
  ]
 },
 "p-ovusense-advanced-fertility-monitor-with-ovucore-vaginal-sensor": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/24127960/",
    "label": "Papaioannou 2013, J Obstet Gynaecol",
    "summary": "small prospective study, 13 women using OvuSense for 3+ cycles; 77% found it extremely comfortable and 69% were extremely satisfied. Acceptability only; ovulation accuracy not reported in the abstract."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35309997/",
    "label": "Hurst 2022, Front Bioeng Biotechnol",
    "summary": "80 people with ovulatory dysfunction (205 cycles) wore a skin sensor alongside a commercial vaginal sensor; the skin sensor matched ovulation day within 1 day 66% of the time vs the vaginal algorithm. Company-affiliated authors (Fertility Focus, maker of OvuSense); vaginal sensor accuracy itself not reported."
   }
  ],
  "ingredientScience": [
   {
    "name": "Overnight vaginal core body temperature sensor (OvuCore)",
    "text": "Records core temperature through the night to predict and confirm ovulation. FDA cleared OvuSense through 510(k) K122337 (2013) as a fertility device; published product data are small (13-woman acceptability study), and BBT-style temperature shifts confirm ovulation after it happens.",
    "citations": [
     {
      "url": "https://api.fda.gov/device/510k.json?search=device_name:\"ovusense\"+OR+applicant:\"fertility+focus\"&limit=5",
      "label": "api.fda.gov"
     }
    ]
   }
  ]
 },
 "p-tempdrop-2-0-advanced-fertility-monitor": {
  "scienceSources": [
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/29175999/",
    "label": "Shilaih 2017, Biosci Rep",
    "summary": "observational study, 136 women (437 cycles) with LH-confirmed ovulation; wrist skin temperature during sleep showed a sustained post-ovulation rise in 82% of cycles. Wrist sensor, not Tempdrop."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/34100763/",
    "label": "Zhu 2021, J Med Internet Res",
    "summary": "diagnostic study, 193 cycles in 57 women vs home LH tests; oral BBT had low sensitivity (0.23) and moderate specificity (0.70) for detecting ovulation, so it works best as confirmation alongside LH tests."
   },
   {
    "url": "https://pubmed.ncbi.nlm.nih.gov/35309997/",
    "label": "Hurst 2022, Front Bioeng Biotechnol",
    "summary": "80 people with ovulatory dysfunction; an unnamed skin-worn sensor (arm or wrist) placed ovulation within 1 day 66% of the time and the fertile window within 3 days 90% of the time. Not Tempdrop; company-affiliated authors."
   }
  ],
  "ingredientScience": [
   {
    "name": "Overnight upper-arm skin temperature sensor",
    "text": "Records temperature through sleep and filters it into a daily BBT for the app. Wearable skin temperature during sleep shows the post-ovulation rise in most cycles (82% in Shilaih 2017) and is more sensitive but less specific than oral BBT (Zhu 2021); Tempdrop's own accuracy claims are not backed by a cited study.",
    "citations": [
     {
      "url": "https://pubmed.ncbi.nlm.nih.gov/29175999/",
      "label": "pubmed.ncbi.nlm.nih.gov"
     }
    ]
   }
  ]
 }
};
