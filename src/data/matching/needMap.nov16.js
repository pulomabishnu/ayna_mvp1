// Per-product symptom needs from the Nov 16 2026 catalog research pass (founder request:
// tag every product for every symptom it can credibly help manage, and say why).
// Each entry was checked against a page the researcher opened (`source`). Products whose own
// page could not be opened get no new links (only removals of wrong ones).
// Every STRONG and SECONDARY link was re-checked by a second reviewer (`second_check`).
// level: STRONG (designed for it, with support), SECONDARY (credibly helps), ADJACENT (modest
// comfort), REMOVE (an existing link that was wrong). `context` limits a link to users in that
// stage (e.g. B6 for nausea only in pregnancy, where the evidence is). Disease-level links (condition_support.*)
// are kept only at STRONG or SECONDARY: ayna manages symptoms, it does not treat conditions. Read by productProfile.js (rule nov16_research).
export const NEED_MAP_NOV16 = {
 "d-twentyeight-health-birth-control-emergency-contr": {
  "vaginal.bv": {
   "level": "SECONDARY",
   "why": "Its urgent care lets a provider prescribe BV treatment online, and prescription medicine is the standard fix for BV.",
   "source": "https://www.twentyeighthealth.com/birth-control",
   "second_check": "confirmed"
  },
  "urinary.burning": {
   "level": "SECONDARY",
   "why": "Burning when you pee is a classic UTI sign, and its urgent care can prescribe UTI treatment online.",
   "source": "https://www.twentyeighthealth.com/birth-control",
   "second_check": "confirmed"
  },
  "vaginal.yeast": {
   "level": "SECONDARY",
   "why": "Its urgent care offers online prescriptions for yeast infections.",
   "source": "https://www.twentyeighthealth.com/birth-control",
   "second_check": "confirmed"
  },
  "sexual.sti": {
   "level": "ADJACENT",
   "why": "It offers herpes urgent-care prescriptions and internal condoms (insurance only), but it is not an STI testing service.",
   "source": "https://www.twentyeighthealth.com/birth-control"
  },
  "cycle.missed": {
   "level": "ADJACENT",
   "why": "The service also lists pregnancy tests, the usual first step after a missed period.",
   "source": "https://www.twentyeighthealth.com/birth-control"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "The page is a contraception and urgent-care service and makes no claim about general hormone symptoms.",
   "source": "https://www.twentyeighthealth.com/birth-control"
  }
 },
 "p-kindra-condoms-dame-ultra-thin-condoms-sold-by-kindra": {
  "sexual.sti": {
   "level": "STRONG",
   "why": "Latex condoms are designed to lower the risk of STIs like HIV, gonorrhea and chlamydia as well as pregnancy, per CDC.",
   "source": "https://www.cdc.gov/condom-use/index.html",
   "second_check": "confirmed"
  }
 },
 "p-obws-woman-cycle-tea-hormonal-balance-herbal-blend": {
  "pain.menstrual_cramp": {
   "level": "ADJACENT",
   "why": "A warm drink can be a comforting part of cramp self-care, and it contains ginger and cinnamon, which helped period pain in supplement doses much higher than a cup of tea.",
   "source": "https://medlineplus.gov/ency/article/003150.htm"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "The brand's 'hormonal balance' claim cites no studies, and no credible source links these herbs to managing general hormone symptoms.",
   "source": "https://pournlife.com/products/woman-cycle-tea"
  }
 },
 "p-the-tea-spot-cramp-comfort-organic": {
  "pain.menstrual_cramp": {
   "level": "ADJACENT",
   "why": "Brand makes it to ease period cramps, and fennel in the blend has limited trial support for period pain.",
   "source": "https://www.theteaspot.com/products/cramp-comfort-organic-pms-tea",
   "second_check": "Brand says 'crafted to ease cramps' but cites no studies; fennel is 7th of 8 ingredients in a mixed tea (hibiscus, licorice, cramp bark etc.), so the fennel-trial link to this blend is weak."
  },
  "bloating.cycle_related": {
   "level": "ADJACENT",
   "why": "Brand says it supports PMS symptoms including bloating; a warm caffeine-free tea may offer modest comfort, with no direct evidence.",
   "source": "https://www.theteaspot.com/products/cramp-comfort-organic-pms-tea"
  }
 },
 "p-warmies-warmies-weighted-heatable-plush-product-line-hamster-warmies": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A warm, lightly lavender-scented plush may help some people relax at bedtime, but only lavender oil has (weak) sleep evidence.",
   "source": "https://doi.org/10.1016/j.aimed.2026.100716"
  }
 },
 "p-flex-reusable-disc": {
  "sexual.wellness": {
   "level": "ADJACENT",
   "why": "Flex says its disc, unlike a cup, can stay in during penetrative sex, which can make period sex less messy.",
   "source": "https://flexfits.com/products/flex-reusable-disc"
  }
 },
 "p-intimina-lily-cup-compact": {
  "period.heavy": {
   "level": "ADJACENT",
   "why": "Intimina says this compact cup covers light to medium flow, so it is not the pick for heavy periods.",
   "source": "https://www.intimina.com/lily-cup-compact"
  },
  "period.light": {
   "level": "STRONG",
   "why": "Intimina designs it for light to medium flow, worn up to 8 hours.",
   "source": "https://www.intimina.com/lily-cup-compact",
   "second_check": "confirmed"
  }
 },
 "d-function-health-function-health-membership": {
  "fertility.ovulation_tracking": {
   "level": "REMOVE",
   "why": "Blood draws twice a year can't pinpoint ovulation; tracking ovulation needs urine LH tests over several days each cycle.",
   "source": "https://medlineplus.gov/ency/article/007062.htm"
  },
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "It measures fertility-related hormones like AMH and FSH, but Function doesn't claim the tests diagnose or predict fertility.",
   "source": "https://www.functionhealth.com/campaign/womens-health"
  },
  "fertility.support": {
   "level": "ADJACENT",
   "why": "Hormone results can be a starting point to discuss with a clinician, but they don't directly improve fertility.",
   "source": "https://www.functionhealth.com/campaign/womens-health"
  },
  "hormonal.general": {
   "level": "SECONDARY",
   "why": "It includes a panel of female hormone tests (estradiol, FSH, LH, AMH, testosterone, SHBG, prolactin) reviewed by clinicians.",
   "source": "https://www.functionhealth.com/campaign/womens-health",
   "second_check": "confirmed"
  }
 },
 "p-azo-uti-and-vaginal-ph-test-kit": {
  "vaginal.bv": {
   "level": "ADJACENT",
   "why": "A high pH can flag possible BV worth a doctor visit, but pH alone misses many cases and can't confirm BV.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28293099/",
   "second_check": "Source (n=1,216) found pH>5 had only 21.9% sensitivity, PPV 33.7% for BV; authors say pH alone has 'poor sensitivity and specificity', so it is only a weak flag."
  },
  "urinary.burning": {
   "level": "SECONDARY",
   "why": "The kit includes a UTI strip that checks for nitrite and white blood cells, signs of a bladder infection behind burning.",
   "source": "https://azoproducts.com/products/uti-vaginal-ph-test-kit",
   "second_check": "confirmed"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "The UTI strip can hint whether frequent peeing might be from an infection to raise with a doctor.",
   "source": "https://azoproducts.com/products/uti-vaginal-ph-test-kit"
  },
  "urinary.urgency": {
   "level": "ADJACENT",
   "why": "The UTI strip can hint whether urgency might be from an infection to raise with a doctor.",
   "source": "https://azoproducts.com/products/uti-vaginal-ph-test-kit"
  },
  "sexual.sti": {
   "level": "REMOVE",
   "why": "Neither test detects STIs; AZO says its UTI strip does not detect STDs, and pH can't identify an STI.",
   "source": "https://azoproducts.com/products/azo-test-strips"
  }
 },
 "p-clinicalguard-ovulation-test-strips": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "These strips measure only LH to time ovulation and don't assess other hormones or explain general hormone symptoms.",
   "source": "https://medlineplus.gov/ency/article/007062.htm"
  }
 },
 "p-clinicalguard-pregnancy-test-strips": {
  "cycle.missed": {
   "level": "STRONG",
   "why": "A missed period is most often from pregnancy, and a home hCG test is the first step to check; FDA says test 1 to 2 weeks after the missed period for the most reliable result.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
   "second_check": "confirmed"
  }
 },
 "p-diagnox-health-uti-test-strips": {
  "urinary.burning": {
   "level": "SECONDARY",
   "why": "The strip checks for signs of a UTI when urination burns, helping you decide to call a provider, but it does not relieve the burning itself.",
   "source": "https://diagnoxhealth.com/products/uti-test",
   "second_check": "confirmed"
  }
 },
 "p-easy-home-50-ovulation-test-strips-and-20-pregnancy-test-strips-comb": {
  "fertility.ovulation_tracking": {
   "level": "STRONG",
   "why": "The 50 LH strips are made to find your LH surge so you know your most fertile days.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test",
   "second_check": "confirmed"
  },
  "cycle.missed": {
   "level": "STRONG",
   "why": "The 20 hCG strips let you check for pregnancy after a missed period, the most common cause.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
   "second_check": "confirmed"
  },
  "fertility.support": {
   "level": "SECONDARY",
   "why": "Finding the fertile window with LH tests is one of the evidence-backed basics when trying to conceive.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/25775926/",
   "second_check": "confirmed"
  }
 },
 "p-easyhome-lh-strips-50": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "LH strips only measure LH to time ovulation and do not check other hormones or explain general hormone symptoms.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test"
  }
 },
 "p-elladx-anemia-and-blood-panel": {
  "energy.fatigue": {
   "level": "SECONDARY",
   "why": "Fatigue is a classic sign of low iron, and this panel checks ferritin and blood counts that can show it; in a trial, iron helped tired women only when ferritin was low.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/12763985/",
   "second_check": "confirmed"
  },
  "period.heavy": {
   "level": "ADJACENT",
   "why": "The brand points this panel at heavy periods, which can drain iron; it checks for that but does not reduce bleeding.",
   "source": "https://elladx.com/panel/anemia"
  }
 },
 "p-elladx-cardiovascular-panel": {
  "metabolic.weight": {
   "level": "REMOVE",
   "why": "This is a cholesterol and heart-risk blood test; the brand aims it at palpitations, family history and long-term heart risk, not weight.",
   "source": "https://elladx.com/panel/cardio"
  }
 },
 "p-everlywell-perimenopause-check": {
  "cycle.irregular": {
   "level": "ADJACENT",
   "why": "Cycle changes are often the first sign of perimenopause, and the TSH in this panel can flag a thyroid cause of irregular periods, though hormone numbers alone cannot confirm perimenopause.",
   "source": "https://my.clevelandclinic.org/health/diseases/21608-perimenopause"
  }
 },
 "p-evvy-vaginal-microbiome-test": {
  "care.telehealth": {
   "level": "SECONDARY",
   "why": "Evvy offers clinician review and optional prescription care online after results, though not in every state.",
   "source": "https://www.evvy.com/products/evvy-vaginal-health-test",
   "second_check": "confirmed"
  }
 },
 "p-letsgetchecked-female-hormone-test": {
  "fertility.ovulation_tracking": {
   "level": "REMOVE",
   "why": "This is a one-time blood draw ideally on cycle days 3-7, so it cannot detect the LH surge or track ovulation.",
   "source": "https://www.letsgetchecked.com/home-female-hormone-test/"
  },
  "cycle.irregular": {
   "level": "SECONDARY",
   "why": "FSH, LH and prolactin are standard blood tests doctors use to look for causes of irregular or missed periods.",
   "source": "https://medlineplus.gov/lab-tests/prolactin-levels/",
   "second_check": "confirmed"
  },
  "cycle.missed": {
   "level": "ADJACENT",
   "why": "If pregnancy is ruled out, prolactin and FSH can help explain absent periods, but results need a clinician to interpret.",
   "source": "https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/"
  }
 },
 "p-mira-hormone-monitor-max-kit": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "Mira says it is for cycle tracking and does not diagnose or screen for hormone conditions, so it should not be matched to general hormone symptoms.",
   "source": "https://shop.miracare.com/products/fertility-max-starter-kit"
  }
 },
 "p-mira-hormone-monitor-ultra4-kit": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "Mira says it is for cycle tracking and does not diagnose or screen for hormone conditions, so it should not be matched to general hormone symptoms.",
   "source": "https://shop.miracare.com/products/mira-hormone-monitor-ultra4-kit"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Mira lists perimenopause tracking for Ultra4, and FSH plus cycle data can help you see changes over time, but it does not diagnose perimenopause.",
   "source": "https://shop.miracare.com/products/mira-hormone-monitor-ultra4-kit"
  }
 },
 "p-mylab-box-v-box-5-panel-vaginal-health-test-pack": {
  "sexual.sti": {
   "level": "STRONG",
   "why": "The kit tests for chlamydia, gonorrhea and trichomoniasis, which CDC says are often silent and should be screened for.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm",
   "second_check": "confirmed"
  },
  "care.telehealth": {
   "level": "SECONDARY",
   "why": "A positive result comes with a free phone consult with a doctor who can send treatment to your pharmacy.",
   "source": "https://www.mylabbox.com/product/v-box-5-panel-at-home-vaginal-health-test-pack/",
   "second_check": "confirmed"
  }
 },
 "p-pregmate-ovulation-test-strips": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "Urine LH strips only time ovulation; they do not explain or manage general hormone symptoms.",
   "source": "https://www.pregmate.com/products/pregmate-ovulation-test-strips"
  }
 },
 "p-pregmate-pregnancy-test-strips": {
  "cycle.missed": {
   "level": "STRONG",
   "why": "Pregnancy is the most common reason for a missed period, and a home hCG test is the first step; FDA says results are most reliable 1-2 weeks after the missed period.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
   "second_check": "confirmed"
  }
 },
 "p-premom-quantitative-lh-ovulation-test-strips": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "Urine LH strips only time ovulation; they do not explain or manage general hormone symptoms.",
   "source": "https://premom.com/products/premom-semi-quantitative-ovulation-test-strips-20-pack"
  }
 },
 "p-premom-quantitative-ovulation-test-strips-combo-kit": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "Urine LH strips only time ovulation; they do not explain or manage general hormone symptoms.",
   "source": "https://premom.com/product/premom-quantitative-ovulation-test-strips-combo-kit/"
  },
  "cycle.missed": {
   "level": "SECONDARY",
   "why": "The kit includes 10 hCG pregnancy strips, the first step when a period is late.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy",
   "second_check": "confirmed"
  }
 },
 "p-proov-complete": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "Proov says the kit does not diagnose any condition and is for cycle and fertility tracking, so it should not be matched to general hormone symptoms.",
   "source": "https://proovtest.com/products/complete-testing-system"
  }
 },
 "p-proov-confirm-ovulation-pdg-test-kit": {
  "fertility.ovulation_tracking": {
   "level": "STRONG",
   "why": "It confirms ovulation actually happened by checking for the progesterone marker PdG after ovulation.",
   "source": "https://proovtest.com/products/proov-test-strips",
   "second_check": "confirmed"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "It measures only PdG to confirm ovulation; it does not explain general hormone symptoms.",
   "source": "https://proovtest.com/products/proov-test-strips"
  },
  "cycle.irregular": {
   "level": "REMOVE",
   "why": "It confirms ovulation in a cycle but does not help manage irregular cycles; Proov points to its full kit for other hormones.",
   "source": "https://proovtest.com/products/proov-test-strips"
  }
 },
 "p-proov-empower": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "FDA and Cleveland Clinic say urine hormone tests cannot confirm perimenopause or explain symptoms on their own.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/menopause"
  }
 },
 "p-proov-his-hers": {
  "cognition.concentration": {
   "level": "REMOVE",
   "why": "'Concentration' here means motile sperm concentration in the partner's test, not focus or attention.",
   "source": "https://proovtest.com/products/his-and-hers-fertility-starter-kit"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "Proov says the kit reveals fertility patterns and does not diagnose; it is not for general hormone symptoms.",
   "source": "https://proovtest.com/products/his-and-hers-fertility-starter-kit"
  },
  "cycle.missed": {
   "level": "ADJACENT",
   "why": "It includes 10 early pregnancy tests, a first step if a period is late while trying.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/pregnancy"
  }
 },
 "p-proov-predict-lh-tests": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "LH strips only time ovulation; they do not explain general hormone symptoms.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test"
  }
 },
 "p-surearly-smart-ovulation-test": {
  "pregnancy.safe_discovery": {
   "level": "REMOVE",
   "why": "This need is about whether products are safe in pregnancy; an ovulation test is not a pregnancy-use product.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test"
  },
  "pregnancy.prenatal": {
   "level": "REMOVE",
   "why": "It tracks ovulation before conception and gives no prenatal care or support.",
   "source": "https://www.fda.gov/medical-devices/home-use-tests/ovulation-urine-test"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "It measures LH and a progesterone marker to time and confirm ovulation, not general hormone symptoms.",
   "source": "https://accessgudid.nlm.nih.gov/devices/08809408863482"
  }
 },
 "p-visby-womens-sti-test": {
  "care.telehealth": {
   "level": "SECONDARY",
   "why": "A positive result includes a same-day telehealth visit with a provider who can prescribe treatment.",
   "source": "https://visby.com/products/visby-womens-at-home-sti-test-kit",
   "second_check": "confirmed"
  }
 },
 "p-vivoo-vaginal-ph-test": {
  "sexual.sti": {
   "level": "REMOVE",
   "why": "A pH strip cannot detect STIs like chlamydia or gonorrhea, which need a lab or PCR test.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm"
  },
  "vaginal.bv": {
   "level": "ADJACENT",
   "why": "A raised pH can be a sign of BV and prompt a check, but it cannot confirm BV; a provider tests vaginal fluid to diagnose.",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html",
   "second_check": "Product page never mentions BV and says infection possible with normal pH; CDC says providers diagnose BV by exam/fluid test and does not mention pH, so link is weak."
  }
 },
 "p-winx-pregnancy-tests": {
  "cycle.missed": {
   "level": "STRONG",
   "why": "Pregnancy is the most common cause of a missed period, and a home hCG test is the first step.",
   "source": "https://medlineplus.gov/ency/article/001219.htm",
   "second_check": "confirmed"
  }
 },
 "p-winx-vaginal-health-test-treat": {
  "sexual.sti": {
   "level": "REMOVE",
   "why": "A vaginal pH test cannot detect STIs.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/chlamydia.htm"
  },
  "care.telehealth": {
   "level": "SECONDARY",
   "why": "Winx connects you with an online provider the same day for possible prescription treatment.",
   "source": "https://hellowinx.com/products/vaginal-ph-test-for-yeast-infections",
   "second_check": "confirmed"
  }
 },
 "p-aveda-invati-ultra-advanced-revitalizing-scalp-serum": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic serum that may make thinning hair look fuller and reduce breakage, but its only data are lab tests of the whole system, not regrowth.",
   "source": "https://www.aveda.com/product/19384/127156/hair-care/scalp-care/invati-ultra-advanced-revitalizing-scalp-serum"
  }
 },
 "p-caudalie-hair-density-serum": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic serum that may make hair look denser, backed only by the brand's own small test.",
   "source": "https://us.caudalie.com/p/581R2/581r2.html"
  }
 },
 "p-everist-everboost-multi-peptide-scalp-serum": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic serum users said made hair look fuller in a self-rated survey; no hair growth was measured.",
   "source": "https://helloeverist.com/products/everboost-multi-peptide-scalp-serum"
  }
 },
 "p-hairmax-laserband-82-comfortflex": {
  "hair.loss": {
   "level": "STRONG",
   "why": "An FDA-cleared type of home laser device for pattern hair loss, and a sham-controlled trial of HairMax lasers found more hair density than a fake device after 26 weeks.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/24474647/",
   "second_check": "confirmed"
  }
 },
 "p-infiniwell-ptd-dbm": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "Its key peptide has only been tested in cells and mice, so any help for thinning hair in people is unproven.",
   "source": "https://doi.org/10.3390/cells12040555"
  }
 },
 "p-irestore-professional-hair-growth-system": {
  "hair.loss": {
   "level": "STRONG",
   "why": "A home laser helmet made for early to moderate pattern hair thinning; sham-controlled trials of laser devices show modest gains in hair density over months.",
   "source": "https://doi.org/10.1007/s10103-018-02699-9",
   "second_check": "confirmed"
  }
 },
 "p-kerastase-chronologiste-longevity-potion-scalp-serum": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic serum for fuller-looking aging hair; its only support is the brand's own instrumental test, and its key ingredient has no published hair studies.",
   "source": "https://www.amaradayspa.com/products/kerastase-chronologiste-longevity-potion-scalp-serum"
  }
 },
 "p-kerastase-specifique-potentialiste-hair-and-scalp-serum": {
  "hair.loss": {
   "level": "REMOVE",
   "why": "Kerastase sells this for scalp comfort (dry, oily or sensitive scalps) and makes no hair loss or density claims.",
   "source": "https://www.kerastase-usa.com/collections/specifique/potentialiste-hair-and-scalp-serum.html"
  }
 },
 "p-nutrafol-balance": {
  "hair.loss": {
   "level": "STRONG",
   "why": "Made for menopause-related thinning, and a placebo-controlled trial of this exact formula in 70 menopausal women found more hair and less shedding at 6 months.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33400421/",
   "second_check": "confirmed"
  }
 },
 "p-nutrafol-postpartum": {
  "postpartum.lactation": {
   "level": "REMOVE",
   "why": "This is a hair supplement, not a milk supply or nursing aid, and the brand page says it is not intended for lactating women.",
   "source": "https://nutrafol.com/hair/women/product/core/postpartum/"
  }
 },
 "p-patricks-plus-set-anti-hair-loss-shampoo-and-conditioner": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic shampoo and conditioner that can make thinning hair look fuller; AAD says hair loss shampoos cannot regrow hair, and its actives only have small uncontrolled leave-on studies.",
   "source": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern"
  }
 },
 "p-popmask-popband-cherry-pie-no-dent-hair-ties": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "Soft ties worn loosely may put less tension on hair than tight elastics; AAD warns tight ponytails can cause traction hair loss, but no study tests these ties.",
   "source": "https://www.aad.org/public/diseases/hair-loss/causes/hairstyles"
  }
 },
 "p-prose-custom-scalp-serum": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A custom cosmetic scalp serum for fuller-looking hair; ingredients vary by quiz and it is not a hair loss drug like minoxidil.",
   "source": "https://prose.com/products/custom-scalp-serum"
  }
 },
 "p-refilled-cytokine-effector-plus": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic spot serum for thinning areas; its hair-fall numbers come from the seller and it is not a proven hair loss treatment.",
   "source": "https://www.ulta.com/p/hair-recovery-cytokine-effector-plus-pimprod2057765"
  }
 },
 "p-revian-red-hair-growth-system": {
  "hair.loss": {
   "level": "SECONDARY",
   "why": "A home light-therapy cap made for pattern hair loss in women and men; AAD says a few studies suggest home light devices can help female pattern hair loss with continued use.",
   "source": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
   "second_check": "Revian is an LED cap (not laser) with AGA indications for women; AAD's support is for at-home laser devices ('A few studies show...'), and page shows no FDA clearance, so evidence is indirect."
  }
 },
 "p-slip-slip-pure-silk-pillowcase-white-queen-zippered-shown": {
  "sleep.trouble": {
   "level": "REMOVE",
   "why": "A silk pillowcase is marketed for hair and skin friction, not for falling or staying asleep, and no study or brand claim links it to better sleep.",
   "source": "https://www.slip.com/products/pillowcase-white-queen-zippered"
  },
  "hair.loss": {
   "level": "ADJACENT",
   "why": "Smooth silk causes less friction on hair; AAD notes silk or satin is gentler on hair, but it does not treat hair loss.",
   "source": "https://www.aad.org/public/diseases/hair-loss/causes/hairstyles"
  }
 },
 "p-stripes-the-crown-pleaser-ectoine-densifying-and-hydrating-hair-mask": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A conditioning mask that can make thinning hair feel softer and look fuller; it does not regrow hair.",
   "source": "https://stripesbeauty.com/products/the-crown-pleaser"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Made for dry, thinning hair in menopause; it is a cosmetic conditioner for comfort and appearance only.",
   "source": "https://stripesbeauty.com/products/the-crown-pleaser"
  }
 },
 "p-stripes-the-root-of-it-ectoine-thickening-scalp-serum": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A hydrating scalp treatment for thicker-looking hair in menopause; its only evidence is the brand's 26-woman home-use survey.",
   "source": "https://stripesbeauty.com/products/the-root-of-it"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Made for scalp dryness and hair changes linked to menopause; cosmetic comfort only.",
   "source": "https://stripesbeauty.com/products/the-root-of-it"
  }
 },
 "p-the-ordinary-multi-peptide-serum-for-hair-density": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A low-cost cosmetic serum for denser-looking hair; its actives have only small, mostly uncontrolled studies, unlike minoxidil.",
   "source": "https://theordinary.com/en-us/multi-peptide-serum-for-hair-density-hair-scalp-treatment-100434.html"
  }
 },
 "p-vegamour-gro-advanced-gel-serum-pen": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic spot serum for thinning at the part and temples; the brand's results come from a different serum and it is not a hair loss drug.",
   "source": "https://vegamour.com/products/gro-advanced-gel-serum-pen"
  }
 },
 "p-vegamour-gro-advanced-hair-serum": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic scalp serum for shedding and thinning; results shown are self-reported from a 40-person manufacturer study, and it is not a hair loss drug.",
   "source": "https://vegamour.com/products/gro-advanced-hair-serum"
  }
 },
 "p-vegamour-gro-hair-serum": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A cosmetic daily scalp serum to reduce shedding; the brand's results are self-reported from 40 users and it has no minoxidil.",
   "source": "https://vegamour.com/products/gro-hair-serum"
  }
 },
 "p-depend-silhouette-underwear": {
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "Sold as incontinence and postpartum underwear, so it can manage bladder leaks after birth; it absorbs leaks but does not treat them.",
   "source": "https://target.com/p/depend-silhouette-incontinence-38-postpartum-underwear-for-women-maximum-absorbency-xl-pink-18ct/-/A-84743578",
   "second_check": "confirmed"
  }
 },
 "p-elitone": {
  "urinary.urgency": {
   "level": "ADJACENT",
   "why": "Elitone's original program targets stress and mixed leaks; the brand says it may not suit leaks that happen only with sudden urges (use Elitone URGE for that).",
   "source": "https://elitone.com/product/elitone/"
  },
  "urinary.frequency": {
   "level": "REMOVE",
   "why": "The original Elitone strengthens the pelvic floor for stress and mixed leaks; it is not designed to reduce how often you need to go.",
   "source": "https://elitone.com/product/elitone/"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Can help stress leaks that start after childbirth once healed; the brand says not to use it in pregnancy or within 6 weeks of pelvic floor surgery.",
   "source": "https://elitone.com/product/elitone/"
  }
 },
 "p-elitone-urge": {
  "urinary.urgency": {
   "level": "SECONDARY",
   "why": "An FDA-cleared at-home device made to calm sudden urges from overactive bladder, though evidence for external stimulation is still limited.",
   "source": "https://elitone.com/product/elitone-urge/",
   "second_check": "Page claims FDA clearance for urge incontinence/OAB and '70% reduction in leaks' but gives no study design, size or citation; only brand data, not real support for STRONG."
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "The brand aims it at frequent bathroom trips from overactive bladder as well as urges.",
   "source": "https://elitone.com/product/elitone-urge/",
   "second_check": "Page mentions 'frequent bathroom trips' but gives no frequency data; all evidence claims are about leaks."
  },
  "postpartum.recovery": {
   "level": "REMOVE",
   "why": "URGE is for overactive bladder, not postpartum pelvic floor recovery, and the brand says not to use it in pregnancy.",
   "source": "https://elitone.com/product/elitone-urge/"
  }
 },
 "p-k-fit-kegel-toner-for-women-model-km518": {
  "urinary.urgency": {
   "level": "SECONDARY",
   "why": "Its indications include urge and mixed incontinence, but the best evidence for this kind of stimulation is in stress leaks.",
   "source": "https://www.kfitkegeltoner.com/product-page/k-fit-kegel-toner-for-women",
   "second_check": "confirmed"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Not designed to cut bathroom trips; any benefit would come indirectly from better pelvic floor control.",
   "source": "https://www.kfitkegeltoner.com/product-page/k-fit-kegel-toner-for-women"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Can support pelvic floor strengthening after birth; the brand says to wait until after the 6-week postpartum checkup.",
   "source": "https://www.kfitkegeltoner.com/product-page/k-fit-kegel-toner-for-women"
  }
 },
 "p-poise-ultra-thin-moderate": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Pads can manage bladder leaks while healing after birth; NHS notes pads manage leaks but do not treat them.",
   "source": "https://www.nhs.uk/conditions/urinary-incontinence/treatment/"
  }
 },
 "p-alubri-calming-cream": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Alubri suggests it for external itch tied to menopause and hormonal changes; it soothes itch but does not treat dryness itself.",
   "source": "https://alubri.com/products/calming-cream"
  }
 },
 "p-alubri-intimate-serum": {
  "vaginal.dryness": {
   "level": "SECONDARY",
   "why": "A hormone-free external moisturizer for vulvar dryness; it does not reach inside the vagina, where an internal moisturizer is needed.",
   "source": "https://alubri.com/products/intimate-serum",
   "second_check": "confirmed"
  },
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "Can soothe dry, irritated outer skin, for example after shaving or waxing; it does not treat infections.",
   "source": "https://alubri.com/products/intimate-serum"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Made for vulvar dryness in perimenopause and menopause, including for women avoiding hormones.",
   "source": "https://alubri.com/products/intimate-serum"
  }
 },
 "p-alubri-moisture-renewal-kit": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause dryness, which a hormone-free moisturizer can ease.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-alubri-vaginal-moisturizing-gel": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause vaginal dryness, which a hormone-free internal moisturizer can ease.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-alubri-vaginal-wellness-kit": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause dryness, which a hormone-free moisturizer can ease.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-bonafide-revaree": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Bonafide notes dryness can come from breastfeeding; a hormone-free insert can ease it.",
   "source": "https://hellobonafide.com/products/revaree"
  }
 },
 "p-bonafide-revaree-plus": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause dryness, which a hormone-free insert can ease.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-buni-rejuvenate-vulva-balm": {
  "postpartum.body_skin": {
   "level": "REMOVE",
   "why": "This need covers body skin such as stretch marks; BUNI is an external vulva moisturizer, already covered under postpartum recovery.",
   "source": "https://www.bunibody.com/products/buni-vulva-balm"
  }
 },
 "p-conceive-plus-fertility-lubricant-2-5-fl-oz-tube": {
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "For couples trying to conceive who need lube; it is made to be sperm-friendly, but no study shows it raises pregnancy chances.",
   "source": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021"
  }
 },
 "p-conceive-plus-fertility-lubricant-pre-filled-applicators": {
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "For couples trying to conceive who need lube; it is made to be sperm-friendly, but no study shows it raises pregnancy chances.",
   "source": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021"
  }
 },
 "p-gina-starter-kit": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "gina markets it for postpartum dryness, which breastfeeding can cause; it moisturizes but does not treat the cause.",
   "source": "https://getgina.com/products/the-starter-kit"
  }
 },
 "p-gina-vaginal-moisturizing-glides": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "gina markets it for postpartum dryness, which breastfeeding can cause; it moisturizes but does not treat the cause.",
   "source": "https://getgina.com/products/vaginal-moisturizing-glides"
  }
 },
 "p-good-clean-love-rehydrate-vaginal-moisturizing-gel": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause dryness, which a hormone-free moisturizing gel can ease.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-honeypot-wash": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "A wash is not a fix for itching or irritation; scented and cleansing products are common vulvar irritants, so irritation needs its cause found.",
   "source": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis"
  }
 },
 "p-joylux-juicy-like-a-peach": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "It is made for menopausal vaginal dryness and its gel formula was tested in postmenopausal women.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33116956/",
   "second_check": "Product is marketed for menopausal dryness, but cited RCT (n=157) tested Vagivital hypromellose gel, and neither product page nor HPMC-5 page links Joylux's formula to that study."
  },
  "sexual.wellness": {
   "level": "SECONDARY",
   "why": "It is FDA-cleared as a personal lubricant, so it can also ease friction during sex.",
   "source": "https://joylux.com/products/juicy-like-a-peach",
   "second_check": "confirmed"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause dryness, which a hormone-free vaginal moisturizer can ease.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-joylux-reliefher": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "The brand says it is for perimenopausal and menopausal dryness, and hyaluronic acid has some evidence in postmenopausal women.",
   "source": "https://doi.org/10.1016/j.jsxm.2020.10.016",
   "second_check": "confirmed"
  }
 },
 "p-joylux-revitalizher": {
  "vaginal.dryness": {
   "level": "SECONDARY",
   "why": "It is an external vulvar serum ('do not use internally'), so it can soften dry outer skin but does not moisturize inside the vagina.",
   "source": "https://joylux.com/products/revitalizher",
   "second_check": "confirmed"
  },
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "Emollients can soothe dry, irritated vulval skin.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-joylux-vfit": {
  "sexual.wellness": {
   "level": "ADJACENT",
   "why": "It is marketed for sensation and natural lubrication, but the only support found is a review calling vaginal red-light evidence preliminary.",
   "source": "https://doi.org/10.1089/photob.2019.4618"
  }
 },
 "p-joylux-vfit-plus": {
  "sexual.wellness": {
   "level": "ADJACENT",
   "why": "It is marketed for sensation and natural lubrication, but the only support found is a review calling vaginal red-light evidence preliminary.",
   "source": "https://doi.org/10.1089/photob.2019.4618"
  }
 },
 "p-kindra-body-wipes-dame-products-aloe-infused-wipes-sold-by-kindra": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "NHS vulval care advice says wet wipes can be very irritating and should be avoided on sore skin.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-kindra-boric-acid-suppositories": {
  "vaginal.bv": {
   "level": "ADJACENT",
   "why": "CDC mentions boric acid only after antibiotic treatment for repeated BV, backed by limited data; it does not treat BV alone.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/bv.htm"
  },
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "Odor usually comes from BV, which needs antibiotics first; boric acid is only a limited-evidence add-on.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/bv.htm"
  },
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "It may ease itching and burning when a yeast infection is the cause.",
   "source": "https://my.clevelandclinic.org/health/drugs/19641-boric-acid-vaginal-suppository"
  }
 },
 "p-kindra-soothe-shower-gel-and-soak-page-title-soothe-vulva-friendly-b": {
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "A fragrance-free, soap-free wash is gentler on irritated vulval skin than soap.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-kindra-v-lube-silicone-lubricant": {
  "pain.sexual": {
   "level": "STRONG",
   "why": "Lubricant before sex is a first-line way to reduce pain from dryness.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  },
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Menopausal vaginal dryness makes sex uncomfortable, and a silicone lube is a first-line option.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can make sex dry; the brand lists postpartum dryness.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-kindra-v-lube-water-based-lubricant": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Menopausal vaginal dryness makes sex uncomfortable, and a water-based lube is a first-line option.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  }
 },
 "p-kindra-v-relief-serum": {
  "vaginal.dryness": {
   "level": "SECONDARY",
   "why": "It moisturizes dry vulvar skin and the vaginal opening, though it is not an internal vaginal moisturizer.",
   "source": "https://ourkindra.com/products/v-relief-serum",
   "second_check": "confirmed"
  },
  "vaginal.irritation": {
   "level": "SECONDARY",
   "why": "Emollients soothe dry, irritated vulval skin, which is what this serum is made for.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/",
   "second_check": "confirmed"
  },
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Menopause thins and dries vulvar tissue, and the brand lists menopause dryness as a main use.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
   "second_check": "confirmed"
  }
 },
 "p-love-wellness-intimate-skin-support": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "It cleans external skin buildup, but a new or strong odor usually comes from BV or another cause that needs a clinician.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  }
 },
 "p-luna-wash": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "Washes are a common cause of vulvar irritation, and Luna Daily says it has not tested its products on vulvar skin conditions.",
   "source": "https://us.luna-daily.com/pages/faqs"
  }
 },
 "p-luvena-vaginal-moisturizer-and-lubricant": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause dryness, which a hormone-free moisturizer can ease.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-medicine-mama-vmagic-lips-stick-0-65-oz": {
  "vaginal.dryness": {
   "level": "SECONDARY",
   "why": "It moisturizes the outer vulva only (not inside the vagina), so it eases external dryness and chafing.",
   "source": "https://medicinemama.com/products/vmagic-feminine-lips-stick",
   "second_check": "confirmed"
  },
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "Emollients can soothe dry, chafed vulval skin; the brand also lists shaving and chafing irritation.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-medicine-mama-vmagic-vulva-balm": {
  "vaginal.dryness": {
   "level": "SECONDARY",
   "why": "It moisturizes the outer vulva only (not inside the vagina), so it eases external dryness and chafing.",
   "source": "https://medicinemama.com/collections/all-products/products/vmagic-vulvar-balm-skincare-jar",
   "second_check": "confirmed"
  }
 },
 "p-megelin-megelin-red-light-therapy-for-intimate-area-wellness": {
  "sexual.wellness": {
   "level": "REMOVE",
   "why": "No study supports an external red-light pad for sexual wellness, and the brand only says it 'may help' circulation and relaxation.",
   "source": "https://megelin.com/products/megelin-red-light-therapy-for-intimate-area-wellness"
  }
 },
 "p-momotaro-body-oil": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A scented body oil does not treat hormonal acne, and the brand does not claim it does.",
   "source": "https://momotaroapotheca.com/products/body-oil"
  },
  "postpartum.body_skin": {
   "level": "ADJACENT",
   "why": "It can moisturize dry skin, but NHS says there is limited evidence oils prevent stretch marks.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/stretch-marks/"
  }
 },
 "p-momotaro-hydrosol-toner": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "A mist can freshen external skin, but a strong or new odor usually needs a clinician to check for BV or other causes.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  }
 },
 "p-momotaro-salve": {
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "Its oil and butter base can soothe dry vulvar skin, but it is not a yeast or BV treatment and contains tea tree, a known vulvar irritant.",
   "source": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis"
  }
 },
 "p-momotaro-vaginal-suppository": {
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "It is a homeopathic product with no evidence it treats yeast infections; CDC-recommended options are antifungal azoles.",
   "source": "https://www.nccih.nih.gov/health/homeopathy"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "There is no evidence it treats BV, and using it instead of antibiotics can delay effective care.",
   "source": "https://www.fda.gov/drugs/understanding-over-counter-medicines/homeopathic-products"
  }
 },
 "p-monistat-maintain-feminine-cleanser-with-boric-acid-fragrance-free": {
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "Monistat says this cleanser is not intended to treat a vaginal yeast infection.",
   "source": "https://www.monistat.com/maintain-boric-acid/feminine-cleanser"
  },
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "Washes and soaps are common causes of vulvar irritation, so a cleanser is not a fix for irritation.",
   "source": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis"
  }
 },
 "p-neycher-hydrobloom-gel": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause dryness, and the brand lists postpartum and breastfeeding use.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-neycher-odor-be-gone": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "Odor usually comes from BV, which needs antibiotics; boric acid is only a limited-evidence add-on.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/bv.htm"
  },
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "Abnormal discharge needs its cause treated; this product can only support balance afterward.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  }
 },
 "p-neycher-vaginal-moisturizer": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Breastfeeding lowers estrogen and can cause dryness; the brand lists postpartum and breastfeeding use.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness"
  }
 },
 "p-o-positiv-uro-intimate-deodorant-intimate-cream-deodorant-whole-body": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "It only masks odor on outer skin; a strong or fishy vaginal odor needs a clinician to check for BV or another cause.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "A skin deodorant does nothing for discharge, and the brand makes no discharge claim.",
   "source": "https://opositiv.com/products/uro-intimate-deodorant"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "A deodorant does not treat BV; CDC treatment is antibiotics.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/bv.htm"
  },
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "Deodorants and scented products are common vulvar irritants rather than a fix for irritation.",
   "source": "https://my.clevelandclinic.org/health/diseases/24336-vulvar-dermatitis"
  }
 },
 "p-oboo-loob-arousal": {
  "sexual.libido": {
   "level": "REMOVE",
   "why": "A topical tingling gel does not treat low desire; Mayo's first steps for low libido are counseling, exercise and stress reduction, and the brand makes no libido claim.",
   "source": "https://oboo.love/products/loob-arousal"
  }
 },
 "p-panic-panties-4-way-stretch-bikini-cut-essentials": {
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "It is ordinary spare underwear with no absorbent lining, and the brand makes no discharge or leak claim.",
   "source": "https://panicpanties.com/products/4-way-stretch-bikini-cut-essentials"
  }
 },
 "p-panic-panties-everyday-stretch-thong-essentials": {
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "It is ordinary spare underwear with no absorbent lining, and the brand makes no discharge or leak claim.",
   "source": "https://panicpanties.com/products/stretch-lace-thong"
  }
 },
 "p-panic-panties-flex-fit-thong-single-2-pack-flex-fit-thong": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "A clean, cotton-lined spare lets you change if discharge leaves you feeling damp, but it does not absorb or manage discharge.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  },
  "period.light": {
   "level": "REMOVE",
   "why": "It is ordinary underwear with no absorbency, so it does not manage light flow; liners or period underwear do that.",
   "source": "https://panicpanties.com/products/flex-fit-thong"
  },
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "A cotton-lined pair is less likely to irritate the vulva than synthetic underwear.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-panic-panties-mid-rise-lace-thong-single-2-pack-mid-rise-lace-thong": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "A clean, cotton-lined spare lets you change if discharge leaves you feeling damp, but it does not absorb or manage discharge.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  },
  "period.light": {
   "level": "REMOVE",
   "why": "It is ordinary underwear with no absorbency, so it does not manage light flow; liners or period underwear do that.",
   "source": "https://panicpanties.com/products/lace-thong"
  },
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "A cotton-lined pair is less likely to irritate the vulva than synthetic underwear.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-panic-panties-no-show-bikini-cut-single-2-pack-no-show-bikini-cut": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "A clean, cotton-lined spare lets you change if discharge leaves you feeling damp, but it does not absorb or manage discharge.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  },
  "period.light": {
   "level": "REMOVE",
   "why": "It is ordinary underwear with no absorbency, so it does not manage light flow; liners or period underwear do that.",
   "source": "https://panicpanties.com/products/no-show-bikini"
  },
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "A cotton-lined pair is less likely to irritate the vulva than synthetic underwear.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-pantibiotic-pantibiotic-wearable-intimate-hygiene-underwear-worn-wit": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "The brand says it helps keep a healthy odor, but its only support is unpublished pilot data, and the probiotic sits outside the body.",
   "source": "https://pantibiotic.com/products/pantibiotic-wearable-intimate-hygiene-probiotic-lactobacillus-underwear"
  }
 },
 "p-ph-d-feminine-health-vaginal-moisturizing-gel": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Vaginal dryness is common after menopause and the brand suggests using it at bedtime in (peri)menopause; moisturizers are a first-line option.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
   "second_check": "confirmed"
  },
  "pain.sexual": {
   "level": "ADJACENT",
   "why": "The brand says it can be applied before intimacy, but its FAQ says it was not designed as a sexual lubricant.",
   "source": "https://www.phdfemininehealth.com/products/vaginal-moisturizing-gel-with-hyaluronic-acid"
  }
 },
 "p-phd-wash": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "Washing the outside with a mild cleanser can freshen, but odor that persists or comes with discharge or itching needs a check, not a wash.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  },
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "It contains lavender oil, and NHS advice for an irritated vulva is to avoid perfumed and non-prescribed washes.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-queen-of-the-thrones-ritual-starter-liver-castor": {
  "bloating.digestive": {
   "level": "REMOVE",
   "why": "The brand makes no digestion or bloating claim, and no study shows castor oil packs ease bloating.",
   "source": "https://queenofthethrones.com/collections/castor-oil-kits-made-just-for-you/products/castor-oil-pack-and-500ml-oil-bundle"
  }
 },
 "p-stripes-vag-of-honor-vaginal-moisturizer": {
  "pain.sexual": {
   "level": "ADJACENT",
   "why": "Daily external moisture may ease comfort, but the brand says it is not a lubricant for sex.",
   "source": "https://stripesbeauty.com/products/vag-of-honor"
  }
 },
 "p-summer-s-eve-daily-refreshing-wash-delicate-blossom-daily-cleansing": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "It is a fragranced, sulfate-based wash, and NHS advice for irritated vulval skin is to avoid soaps and perfumes.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-sweet-spot-wipes": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "NHS vulval care advice says wipes of any sort can irritate, so they are not a fix for irritation.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "The seller suggests using a cool wipe during a hot flash, which gives brief comfort only.",
   "source": "https://www.ulta.com/p/unscented-gentle-soothing-wipes-pimprod2007177"
  }
 },
 "p-sweetspot-buff-brighten": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "These are acid exfoliating pads for ingrown hairs and razor bumps on body skin, not for vulvar irritation, and the label warns they can cause rash or sun sensitivity.",
   "source": "https://www.ulta.com/p/p-xlsImpprod18651011"
  }
 },
 "p-the-cycle-pre-period-comfort": {
  "cycle.pms": {
   "level": "ADJACENT",
   "why": "Chaste berry extracts have some (bias-prone) trial support for PMS, but this drink doesn't say how much it contains, so any effect is uncertain.",
   "source": "https://doi.org/10.1016/j.eurpsy.2017.01.1863"
  }
 },
 "p-vagisil-odor-block-daily-freshening-wipes": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "A wipe can freshen the outside for a while, but a new or strong odor can signal BV and needs a check, not masking.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "Wipes don't manage discharge, and changed discharge with odor should be checked by a clinician.",
   "source": "https://my.clevelandclinic.org/health/symptoms/17905-vaginal-odor"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "BV needs prescription treatment; scented wipes don't treat it and can delay care.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/bv.htm"
  },
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "They contain alcohol, fragrance and tea tree oil, and NHS advice says wipes can irritate vulval skin.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-vagisil-ph-balance-daily-intimate-wash-page-title-ph-balance-daily-f": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "It is a fragranced, sulfate-based wash, and NHS advice for irritated vulval skin is to avoid soaps and perfumes.",
   "source": "https://www.leedsth.nhs.uk/patients/resources/vulval-care-advice/"
  }
 },
 "p-vella-everslide-personal-lubricant": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Lubricants are a first-line way to ease dryness during sex, which is common after menopause.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
   "second_check": "confirmed"
  }
 },
 "p-vella-meltwater-vaginal-emollient": {
  "sexual.wellness": {
   "level": "SECONDARY",
   "why": "The brand says it gives instant lubrication and is safe with condoms and toys, and lubricants reduce friction during sex.",
   "source": "https://vellabio.com/products/water-based-lube",
   "second_check": "confirmed"
  },
  "pain.sexual": {
   "level": "SECONDARY",
   "why": "Water-based lubricants are a first-line step for painful sex caused by dryness.",
   "source": "https://my.clevelandclinic.org/health/diseases/21027-vaginal-dryness",
   "second_check": "confirmed"
  }
 },
 "d-caria-caria-menopause-midlife": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "It offers CBT-style lessons and audio exercises for hot flashes; CBT has trial support, but the app's own program hasn't been tested.",
   "source": "https://apps.apple.com/us/app/id1477621356"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It includes audio exercises for insomnia, but these aren't a tested insomnia program.",
   "source": "https://apps.apple.com/us/app/id1477621356"
  }
 },
 "d-stella-stella-menopause-relief": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Its plan targets symptoms with habits like stress management; CBT has trial support, but the app's own program has no published trial.",
   "source": "https://apps.apple.com/us/app/id1577904186"
  },
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "The plan includes pelvic floor exercises, which NIDDK says reduce leaks.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Sleep is one of the habit areas in its plan, alongside audio meditations.",
   "source": "https://apps.apple.com/us/app/id1577904186"
  }
 },
 "p-bedjet-3-climate-comfort-sleep-system": {
  "vasomotor.hot_flashes": {
   "level": "SECONDARY",
   "why": "Cooling the bed can ease discomfort from hot flashes at night, as NIA suggests, but it doesn't reduce how often they happen.",
   "source": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Cooler bedding helped hot sleepers with night sweats in a small pilot study.",
   "source": "https://doi.org/10.3389/frsle.2025.1587801",
   "second_check": "confirmed"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It may help if heat is what wakes you; it isn't a treatment for insomnia.",
   "source": "https://doi.org/10.3389/frsle.2025.1587801"
  }
 },
 "p-bonafide-thermella": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "The brand cites its own trials (data on file) and one key ingredient has a small trial, but the Menopause Society doesn't recommend supplements for hot flashes.",
   "source": "https://hellobonafide.com/products/thermella"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "Night sweats are the same symptom at night, so the same limited evidence applies.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/37252752/"
  }
 },
 "p-cool-jams-women-s-nightcool-v-neck-nightshirt": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Light, quick-drying sleepwear can make night-time hot flashes more comfortable, but it doesn't reduce them.",
   "source": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "It wicks sweat and dries fast, which can make night sweats less disruptive; fabric evidence is limited.",
   "source": "https://www.cool-jams.com/products/womens-cooling-moisture-wicking-v-neck-nightshirt",
   "second_check": "confirmed"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "May help if overheating wakes you; it isn't an insomnia treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38627879/"
  }
 },
 "p-embr-labs-embr-wave-2": {
  "vasomotor.hot_flashes": {
   "level": "SECONDARY",
   "why": "Wrist cooling can make a hot flash feel more bearable, but evidence is limited to small uncontrolled studies.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38086919/",
   "second_check": "confirmed"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "In an uncontrolled study, users reported less sleep disturbance; it isn't an insomnia treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38086919/"
  }
 },
 "p-joylux-coldher": {
  "cycle.breast_tenderness": {
   "level": "ADJACENT",
   "why": "The brand suggests the cool pads for breast discomfort; cold may soothe briefly but doesn't treat the cause.",
   "source": "https://joylux.com/products/coldher"
  }
 },
 "p-oboo-cool-spray": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "A cool mist gives brief comfort during a hot flash; cooling isn't a recommended treatment and the herbs aren't proven when sprayed on skin.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/37252752/"
  }
 },
 "p-oova-perimenopause-hormone-kit-perimenopause-hormone-tracking-kit": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "It logs hormones and symptoms to share with a clinician, but tracking doesn't relieve symptoms and hormone tests rarely confirm perimenopause.",
   "source": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671"
  }
 },
 "p-ovul-ai-ai-saliva-based-perimenopause-hormone-monitor-membership-sam": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "It may help you log patterns to discuss with a clinician, but Mayo Clinic says hormone tests generally can't confirm perimenopause, and it doesn't relieve symptoms.",
   "source": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671"
  }
 },
 "p-perelel-perimenopause-support-pack": {
  "bone.health": {
   "level": "ADJACENT",
   "why": "It supplies vitamin D, which helps you absorb calcium, but it has no calcium and is not a bone treatment.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminD-Consumer/",
   "second_check": "Pack gives 4,000 IU vitamin D and no calcium; ODS says D plus calcium only 'slightly increases bone strength', so bone help from this pack alone is marginal."
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Its ashwagandha has small, short studies for everyday stress, at a lower dose than most trials used.",
   "source": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/"
  },
  "mood.swings": {
   "level": "ADJACENT",
   "why": "The brand sells it for occasional irritability and mood changes, but evidence for this mix is limited.",
   "source": "https://perelelhealth.com/products/peri-support-pack"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "This need is about hormone testing; a vitamin pack does not assess or explain hormone levels.",
   "source": "https://perelelhealth.com/products/peri-support-pack"
  }
 },
 "p-sleepme-chilipad-2-0-water-cooled-mattress-topper-and-bed-cooling-sy": {
  "vasomotor.hot_flashes": {
   "level": "SECONDARY",
   "why": "A cooler bed can ease the discomfort of hot flashes at night, as NIA suggests, but it doesn't make them less frequent.",
   "source": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Cooler bedding reduced night sweats and heat-related waking in a small pilot study.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41425186/",
   "second_check": "confirmed"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It may help if overheating wakes you; it isn't an insomnia treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41425186/"
  }
 },
 "p-slumber-cloud-ultracool-pillow": {
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "A cooler-feeling pillow may make night sweats more comfortable, but it is untested for that.",
   "source": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do"
  }
 },
 "p-womaness-me": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Its pine bark extract cut menopause symptom scores in one trial at the same dose, but the Menopause Society does not recommend supplements for hot flashes.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/23447917/"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "The brand sells it for night sweats, but evidence is one trial of a single ingredient.",
   "source": "https://womaness.com/products/me-no-pause"
  }
 },
 "p-aura-cacia-aura-cacia-aromatherapy-room-diffuser": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A calming scent at bedtime may help some people relax, but NCCIH says the evidence for sleep is unclear.",
   "source": "https://www.nccih.nih.gov/health/lavender"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Some people find scent calming, but evidence that aromatherapy eases anxiety is unclear.",
   "source": "https://www.nccih.nih.gov/health/lavender"
  }
 },
 "p-finch-self-care-pet": {
  "cycle.pms": {
   "level": "REMOVE",
   "why": "Finch is a general self-care habit app; it isn't built around the menstrual cycle or PMS.",
   "source": "https://finchcare.com/"
  },
  "care.telehealth": {
   "level": "REMOVE",
   "why": "Finch has no clinicians; telehealth means care from a provider by video, phone or text.",
   "source": "https://www.nimh.nih.gov/health/publications/what-is-telemental-health"
  },
  "mood.irritability": {
   "level": "ADJACENT",
   "why": "Small daily habits and check-ins may help you feel steadier, but the app is not tested for irritability.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31496095/"
  }
 },
 "p-focuscalm-eeg-headband": {
  "cognition.concentration": {
   "level": "ADJACENT",
   "why": "It is sold for focus, but studies of consumer neurofeedback headbands found no clear gain in attention over controls.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/40246295/"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Its guided meditations may help you relax, but the headband feedback hasn't been shown to add benefit.",
   "source": "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Mindfulness may help sleep, but the brand doesn't sell it for sleep and the device is untested for it.",
   "source": "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety"
  }
 },
 "p-heartmath-inner-balance-coherence-plus-with-heartmath-app": {
  "mood.low": {
   "level": "ADJACENT",
   "why": "HRV biofeedback modestly eased depressive symptoms in pooled trials, but it isn't a depression treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33758260/"
  }
 },
 "p-hoolest-verelief-prime": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It pairs stimulation with slow breathing for stress, but evidence that vagus stimulation eases anxiety is uncertain.",
   "source": "https://doi.org/10.1016/j.jadr.2021.100233"
  },
  "cognition.concentration": {
   "level": "ADJACENT",
   "why": "One tiny sham-controlled study of neck stimulation saw better attention scores; this device is untested.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36438376/"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It has a sleep mode, but no study shows it improves sleep.",
   "source": "https://hoolest.com/products/verelief-prime-1"
  }
 },
 "p-komuso-classic-shift-anxiety-breathing-necklace": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "It prompts slow breathing, which has small, consistent benefits for stress and anxiety, but the necklace itself hasn't been tested.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36624160/",
   "second_check": "confirmed"
  }
 },
 "p-lief-smart-patch": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "HRV biofeedback has trial support for lowering stress and anxiety; this patch applies that approach but hasn't been tested itself.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28478782/",
   "second_check": "confirmed"
  }
 },
 "p-luminette-3-light-therapy-glasses": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "Morning bright light helps winter depression in trials, but this wearable is dimmer than the 10,000 lux boxes most studies used.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31574513/",
   "second_check": "confirmed"
  },
  "mood.general_anxiety": {
   "level": "REMOVE",
   "why": "Light therapy is used for seasonal depression and body-clock problems, not anxiety, and the brand doesn't sell it for anxiety.",
   "source": "https://www.mayoclinic.org/diseases-conditions/seasonal-affective-disorder/in-depth/seasonal-affective-disorder-treatment/art-20048298"
  },
  "care.telehealth": {
   "level": "REMOVE",
   "why": "It's a light device with no clinician access; telehealth means care from a provider remotely.",
   "source": "https://www.nimh.nih.gov/health/publications/what-is-telemental-health"
  }
 },
 "p-nuropod-nuropod": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It is marketed for stress, but whether ear vagus stimulation reduces anxiety remains uncertain.",
   "source": "https://doi.org/10.1016/j.jadr.2021.100233"
  }
 },
 "p-pulsetto-vagus-nerve-stimulation-device-pulsetto-lite": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It has a stress program, but evidence that vagus stimulation eases anxiety is uncertain.",
   "source": "https://doi.org/10.1016/j.jadr.2021.100233"
  }
 },
 "p-sensate-sensate-2": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It guides relaxation with sound and vibration, which may calm some people, but it is untested independently.",
   "source": "https://www.nccih.nih.gov/health/anxiety-and-complementary-health-approaches"
  }
 },
 "p-verve-culture-block-print-meditation-cushion-square": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It only makes a meditation practice more comfortable; the practice, not the cushion, is what may ease anxiety.",
   "source": "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety"
  },
  "mood.irritability": {
   "level": "ADJACENT",
   "why": "A cushion supports a calming practice but does nothing on its own.",
   "source": "https://verveculture.com/products/block-print-meditation-cushion-square"
  },
  "mood.swings": {
   "level": "ADJACENT",
   "why": "A cushion supports a calming practice but does nothing on its own.",
   "source": "https://verveculture.com/products/block-print-meditation-cushion-square"
  },
  "mood.cycle_related": {
   "level": "ADJACENT",
   "why": "A cushion supports a calming practice but is not linked to the cycle.",
   "source": "https://verveculture.com/products/block-print-meditation-cushion-square"
  }
 },
 "p-always-radiant-flexfoam-pads-with-wings-light-clean-scent": {
  "period.heavy": {
   "level": "STRONG",
   "why": "These are Size 3 extra heavy and Size 5 extra heavy overnight pads, built for heavy flow.",
   "source": "https://www.always.com/en-us/shop-products/menstrual-pads/radiant-pads/size-3-extra-heavy-flow-with-wings-scented",
   "second_check": "confirmed"
  },
  "period.light": {
   "level": "REMOVE",
   "why": "These are extra heavy pads; a liner or light pad fits light days better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners"
  },
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "A scented extra heavy pad is far more than spotting needs; FDA points to liners for light flow.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners"
  }
 },
 "p-rael-liners": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "A liner soaks up everyday discharge so you feel drier; it does not treat a change in discharge that may need a check.",
   "source": "https://my.clevelandclinic.org/health/symptoms/4719-vaginal-discharge"
  }
 },
 "p-rael-overnight": {
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "Rael says these overnight pads suit postpartum use, and pads (not tampons) are what clinicians advise for bleeding in the first 6 weeks after birth.",
   "source": "https://my.clevelandclinic.org/health/body/22485-lochia",
   "second_check": "confirmed"
  }
 },
 "p-rif-care-20-count-organic-hemp-fiber-organic-cotton-thong-panty-line": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "A liner can absorb everyday discharge for comfort, but it does not treat discharge that has changed color, smell or texture.",
   "source": "https://my.clevelandclinic.org/health/symptoms/4719-vaginal-discharge"
  }
 },
 "p-rif-care-organic-cotton-and-hemp-fiber-menstrual": {
  "period.heavy": {
   "level": "ADJACENT",
   "why": "This is a Regular pad the brand pitches for moderate flow, so it is not the best fit for heavy days.",
   "source": "https://rifcare.com/products/menstrual-pads-regular-absorbency-with-wings"
  }
 },
 "p-stayfree-ultra": {
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "Stayfree says this pad also absorbs light bladder leaks, which can help with comfort while you work on the cause.",
   "source": "https://stayfree.com/products/stayfree-ultra-thin-pads-regular-with-wings"
  }
 },
 "p-viv-for-your-v-bamboo-liners": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "A liner can absorb everyday discharge for comfort; it does not treat discharge that has changed.",
   "source": "https://my.clevelandclinic.org/health/symptoms/4719-vaginal-discharge"
  }
 },
 "p-bala-bala-balance-blocks": {
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "Bala designs these blocks for yoga, stretching and balance work, which supports flexibility more than building strength.",
   "source": "https://shopbala.com/products/bala-balance-blocks"
  }
 },
 "p-bala-bala-bangles": {
  "bone.health": {
   "level": "ADJACENT",
   "why": "NIH lists resistance and weight-bearing exercise as bone-strengthening, but light wrist or ankle weights add only a small load.",
   "source": "https://www.niams.nih.gov/health-topics/exercise-your-bone-health"
  }
 },
 "p-bala-the-power-ring": {
  "fitness.strength": {
   "level": "STRONG",
   "why": "It is a free weight built for strength moves, and resistance training builds strength in women as well as men.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32218059/",
   "second_check": "confirmed"
  },
  "bone.health": {
   "level": "SECONDARY",
   "why": "NIH lists free-weight resistance training as a way to stress and strengthen bones, alongside weight-bearing exercise.",
   "source": "https://www.niams.nih.gov/health-topics/exercise-your-bone-health",
   "second_check": "confirmed"
  }
 },
 "p-compex-edge-3-0-muscle-stimulator-with-tens-kit": {
  "pain.menstrual_cramp": {
   "level": "SECONDARY",
   "why": "Its TENS program uses the same approach NHS lists for severe period pain, and trials show TENS can lower cramp pain.",
   "source": "https://www.nhs.uk/conditions/period-pain/",
   "second_check": "confirmed"
  },
  "fitness.strength": {
   "level": "SECONDARY",
   "why": "Its muscle programs stimulate contractions, which can add strength, though less than regular strength training.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34106246/",
   "second_check": "confirmed"
  }
 },
 "p-concept2-concept2-rowerg-rowing-machine": {
  "metabolic.weight": {
   "level": "SECONDARY",
   "why": "Regular aerobic activity like rowing helps keep weight steady, and together with healthy eating helps with weight loss.",
   "source": "https://www.cdc.gov/physical-activity-basics/benefits/index.html",
   "second_check": "confirmed"
  },
  "pain.joint": {
   "level": "ADJACENT",
   "why": "CDC says regular activity can ease arthritis pain and improve function, and rowing is low impact.",
   "source": "https://www.cdc.gov/physical-activity-basics/benefits/index.html"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "CDC says activity can ease short-term anxiety and regular activity lowers the risk of anxiety and depression.",
   "source": "https://www.cdc.gov/physical-activity-basics/benefits/index.html"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "CDC says physical activity helps you sleep better.",
   "source": "https://www.cdc.gov/physical-activity-basics/benefits/index.html"
  }
 },
 "p-firefly-firefly-portable-recovery-devices-firefly-t-2": {
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "It is sold for recovery after workouts, not for building strength, and evidence for recovery benefit is modest.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/24552796/"
  }
 },
 "p-manduka-manduka-pro-yoga-mat-6mm": {
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "A mat supports yoga and floor workouts, but the strength comes from the exercise, not the mat.",
   "source": "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "NCCIH says yoga practice reduces stress and anxiety symptoms in studies, and a mat makes home practice easier.",
   "source": "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety"
  }
 },
 "p-omron-pocket-pain-pro-tens-unit": {
  "pain.menstrual_cramp": {
   "level": "ADJACENT",
   "why": "TENS is an option NHS lists for severe period pain, though Omron's programs target arms, lower back and legs rather than period cramps.",
   "source": "https://www.nhs.uk/conditions/period-pain/"
  }
 },
 "p-renpho-eyeris-1-eye-massager": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Blocking light with an eye mask improved sleep in hospital studies, but for ongoing insomnia CBT-I is the first-line care.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34096647/"
  },
  "pain.cycle_headache": {
   "level": "ADJACENT",
   "why": "Resting in a dark, quiet room is Mayo Clinic self-care for migraine, and a mask can make that easier; no study shows the mask itself relieves headaches.",
   "source": "https://www.mayoclinic.org/diseases-conditions/migraine-headache/diagnosis-treatment/drc-20360207"
  }
 },
 "p-roll-recovery-r8-plustm-deep-tissue-massage-tool": {
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "It is a recovery tool that may ease soreness around workouts; it does not build strength itself.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31024339/"
  }
 },
 "p-stakt-the-stakt-mat": {
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "A mat supports home workouts like Pilates and yoga, but strength comes from the exercise, not the mat.",
   "source": "https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety"
  }
 },
 "p-therabody-smartgoggles-2nd-gen": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Blocking light with an eye mask improved sleep in hospital studies, but for ongoing insomnia CBT-I is the first-line care.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34096647/"
  },
  "pain.cycle_headache": {
   "level": "ADJACENT",
   "why": "Resting in a dark, quiet room is Mayo Clinic self-care for migraine, and a mask can make that easier; no study shows the mask itself relieves headaches.",
   "source": "https://www.mayoclinic.org/diseases-conditions/migraine-headache/diagnosis-treatment/drc-20360207"
  }
 },
 "p-triggerpoint-triggerpoint-grid-1-0-foam-roller": {
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "Foam rolling can ease soreness and add a little flexibility, but it does not build strength.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31024339/"
  }
 },
 "p-trx-home2-system": {
  "fitness.strength": {
   "level": "STRONG",
   "why": "It is built for full-body strength workouts at home, and CDC says adults should do muscle-strengthening work at least 2 days a week.",
   "source": "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
   "second_check": "confirmed"
  },
  "bone.health": {
   "level": "ADJACENT",
   "why": "Regular strength work helps protect bones and muscles with age, but it does not replace calcium, vitamin D or medical care.",
   "source": "https://www.cdc.gov/physical-activity-basics/benefits/index.html"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "CDC says physical activity can ease short-term anxiety; the straps are just one way to get moving.",
   "source": "https://www.cdc.gov/physical-activity-basics/benefits/index.html"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Being active helps people sleep better, though it is not a treatment for insomnia.",
   "source": "https://www.cdc.gov/physical-activity-basics/benefits/index.html"
  }
 },
 "d-connect-pelvic-floor-fitness": {
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "The program was built by a pelvic floor PT for postpartum rebuilding, and pelvic floor training reduces leaks in the months after birth.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32378735/",
   "second_check": "Built by a pelvic floor DPT with postpartum focus, but Cochrane (46 trials) finds postnatal PFMT for existing leaks uncertain (RR 0.55, 0.29-1.07, low quality); benefit shown mainly for antenatal PFMT."
  },
  "fitness.strength": {
   "level": "STRONG",
   "why": "Beyond pelvic floor basics it is a full strength, HIIT and mobility program, which meets CDC's muscle-strengthening advice.",
   "source": "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html",
   "second_check": "confirmed"
  }
 },
 "p-elvie-trainer": {
  "urinary.urgency": {
   "level": "SECONDARY",
   "why": "Pelvic floor training can help urge leaks too, but the evidence is weaker and less consistent than for stress leaks.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
   "second_check": "confirmed"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Stronger pelvic floor muscles help with bladder control, but frequent peeing has many causes that need checking first.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Elvie suggests starting after birth once your clinician approves, and pelvic floor training reduces leaks 3-6 months postpartum.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32378735/",
   "second_check": "Cochrane 2020: mid-postnatal UI benefit (RR 0.71-0.73) is for PFMT started antenatally; PFMT started after delivery was uncertain (late postnatal RR 0.88, 0.71-1.09), so the 3-6 month claim does not apply to a postpartum trainer; product page not given."
  }
 },
 "p-intimate-rose": {
  "urinary.incontinence": {
   "level": "REMOVE",
   "why": "Dilators stretch and relax the vaginal muscles; they are not a bladder-leak treatment and the brand does not list that use.",
   "source": "https://intimaterose.com/products/silicone-vaginal-dilator-set-8-pack"
  },
  "fitness.strength": {
   "level": "REMOVE",
   "why": "Dilators are for relaxing and stretching, not strengthening muscles.",
   "source": "https://my.clevelandclinic.org/health/treatments/24971-vaginal-dilators"
  },
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Cleveland Clinic lists dilators for painful penetration from menopause changes and vaginal narrowing.",
   "source": "https://my.clevelandclinic.org/health/treatments/24971-vaginal-dilators",
   "second_check": "confirmed"
  }
 },
 "p-intimate-rose-pelvic-wand-with-vibration": {
  "pain.menstrual_cramp": {
   "level": "REMOVE",
   "why": "The wand targets tight pelvic floor muscles, not period cramps, and the brand does not claim cramp relief.",
   "source": "https://www.intimaterose.com/products/vibrating-pelvic-wand"
  }
 },
 "p-intimina-kegelsmart-2": {
  "urinary.urgency": {
   "level": "SECONDARY",
   "why": "Pelvic floor training can help urge leaks, but the evidence is weaker than for stress leaks.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
   "second_check": "confirmed"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Stronger pelvic floor muscles support bladder control, but frequency has many causes.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  },
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "Intimina says to start after your clinician's OK, usually at the 6-week check, and pelvic floor training reduces leaks 3-6 months after birth.",
   "source": "https://www.intimina.com/FAQ",
   "second_check": "confirmed"
  }
 },
 "p-kgoal-boost-sit-on-top-kegel-trainer-for-women": {
  "urinary.urgency": {
   "level": "SECONDARY",
   "why": "Pelvic floor training can help urge leaks, but the evidence is weaker than for stress leaks.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
   "second_check": "confirmed"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Stronger pelvic floor muscles support bladder control, but frequency has many causes.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  }
 },
 "p-lim-method-bundle": {
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "The brand designs it to help manage stress leaks, and pelvic floor training helps stress incontinence, though this method itself is untested.",
   "source": "https://www.limmethod.com/products/the-lim-bundle-2",
   "second_check": "Bundle is a slide board, mat, blocks and 7-day movement sessions for general 'pelvic floor wellness'; page never mentions stress leaks or cites studies, so the 'designed for stress leaks' premise is unsupported."
  },
  "pregnancy.safe_discovery": {
   "level": "ADJACENT",
   "why": "It is marketed for pregnancy but gives no pregnancy-specific safety guidance, so it should only be a modest match until a clinician clears you.",
   "source": "https://www.limmethod.com/products/the-lim-bundle-2"
  }
 },
 "p-mypelvicbra-classic": {
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "The brand says it may help leaks, but the only garment study found better perceived support without fewer symptoms; pelvic floor training is the proven step.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41586016/"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Postpartum runners felt more pelvic support in a compression garment, though symptoms did not change in that small study.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41586016/"
  }
 },
 "p-mypelvicbra-classic-plus": {
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "The brand says it may help leaks, but the only garment study found better perceived support without fewer symptoms; pelvic floor training is the proven step.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41586016/"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Postpartum runners felt more pelvic support in a compression garment, though symptoms did not change in that small study.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41586016/"
  }
 },
 "p-mypelvicbra-sports": {
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "The brand says it may help leaks, but the only garment study found better perceived support without fewer symptoms; pelvic floor training is the proven step.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41586016/"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Postpartum runners felt more pelvic support in a compression garment, though symptoms did not change in that small study.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41586016/"
  },
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "It is worn for support during workouts like running and lifting; it does not build strength itself.",
   "source": "https://www.mypelvicbra.shop/products/sports-pelvic-bra%C2%AE"
  }
 },
 "p-mypelvicbra-waistband-extenders": {
  "fitness.strength": {
   "level": "REMOVE",
   "why": "An extender only adds waistband room; it has no role in building strength.",
   "source": "https://www.mypelvicbra.shop/products/waistband-extenders"
  }
 },
 "p-pelvic-wand": {
  "pain.menstrual_cramp": {
   "level": "REMOVE",
   "why": "The wand is for tight pelvic floor muscles, not period cramps, and the brand does not claim cramp relief.",
   "source": "https://intimaterose.com/products/pelvic-wand"
  }
 },
 "p-perifit-care-smart-kegel-exerciser": {
  "urinary.urgency": {
   "level": "SECONDARY",
   "why": "Perifit lists mild-to-moderate urge leaks, but evidence for pelvic floor training is weaker for urge than stress leaks.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
   "second_check": "confirmed"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Stronger pelvic floor muscles support bladder control, but frequency has many causes.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Pelvic floor training reduces leaks 3-6 months after birth; start only once your clinician clears you.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32378735/",
   "second_check": "Cochrane: postnatal-started PFMT effect on UI uncertain (RR 0.88, 0.71-1.09); the 3-6 month benefit is for antenatal PFMT; Perifit page does not mention postpartum use."
  }
 },
 "p-uresta-bladder-support-starter-kit": {
  "fitness.strength": {
   "level": "REMOVE",
   "why": "Uresta is a support insert that blocks leaks; it does not strengthen muscles.",
   "source": "https://uresta.com/products/the-uresta-starter-kit"
  }
 },
 "p-yarlap-kegel-exercise-kit-and-system": {
  "urinary.urgency": {
   "level": "SECONDARY",
   "why": "Yarlap says it is cleared for urge and mixed incontinence, but most evidence for electrical stimulation is in stress leaks.",
   "source": "https://yarlap.com/products/the-yarlap-kegel-exercise-kit-system",
   "second_check": "confirmed"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Better pelvic floor control can help bladder control, but frequency has many causes.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  }
 },
 "p-intimina-kegel": {
  "urinary.urgency": {
   "level": "ADJACENT",
   "why": "Pelvic floor strengthening can help urge leaks, but the evidence is weaker than for stress leaks.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36053030/",
   "second_check": "Laselle are passive weighted Kegel balls with no biofeedback; Cochrane overview's urgency-UI benefit is for PFMT with biofeedback/e-stim or bladder training, and the page makes no bladder or urge claims."
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Stronger pelvic floor muscles support bladder control, but frequency has many causes.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  }
 },
 "p-always-zzz-disposable-overnight-period-underwear-for-women-s-m-l-xl": {
  "cycle.spotting": {
   "level": "ADJACENT",
   "why": "It works for spotting, but a full overnight disposable is more than light spotting usually needs; liners fit better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/menstrual-pads-and-liners"
  }
 },
 "p-hanes-period": {
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "The listing says it is made for periods, postpartum bleeding and unexpected leaks.",
   "source": "https://target.com/p/hanes-women-s-3pk-comfort-period-leakproof-moderate-briefs-black-gray/-/A-87541167",
   "second_check": "confirmed"
  }
 },
 "p-modibodi-period-sleep-short-super-black": {
  "cycle.spotting": {
   "level": "ADJACENT",
   "why": "A Super overnight short works for spotting but is far more than light spotting needs; a liner or light pair fits better.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-period-co-underwear": {
  "period.heavy": {
   "level": "STRONG",
   "why": "This style is the brand's heavy-flow bikini, rated at up to 9 tampons' worth for about 8 hours.",
   "source": "https://period.co/products/the-bikini",
   "second_check": "confirmed"
  }
 },
 "p-pixie-cup-bloatfit-period-underwear": {
  "bloating.cycle_related": {
   "level": "ADJACENT",
   "why": "Comfort only: the stretchy 'BloatFit' waistband is made for bloated days; it does not reduce bloating.",
   "source": "https://itspixie.com/products/bloatfit-period-underwear"
  }
 },
 "p-proof-period": {
  "period.heavy": {
   "level": "SECONDARY",
   "why": "Proof's Heavy and Super Heavy levels are sold as tampon or cup backup on heavy days.",
   "source": "https://shopproof.com/collections/washable-period-underwear",
   "second_check": "confirmed"
  }
 },
 "p-rif-care-leakproof-period-boxers-organic-cotton-and-hemp-fiber-pfa-f": {
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "Rif Care sells these for postpartum bleeding, and Cleveland Clinic says period underwear can be used after birth.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work",
   "second_check": "confirmed"
  },
  "period.heavy": {
   "level": "SECONDARY",
   "why": "The brand rates them for heavy period nights, at about three night pads' worth.",
   "source": "https://rifcare.com/products/new-venice-leakproof-period-postpartum-bottom-organic-cotton-hemp",
   "second_check": "confirmed"
  },
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "Rif Care lists light bladder leaks, and NIDDK says washable absorbent underwear helps manage leaks, but it is not a treatment.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  }
 },
 "p-saalt-leakproof-cotton-sleep-short-super-absorbency": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic says period underwear can be used for postpartum bleeding, and this is a super-absorbency overnight style.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-the-period-company-the-boyshort-period-in-microfiber-for-medium-flow": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic notes period underwear can also be worn for everyday discharge; it only absorbs, it does not treat a cause.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-thinx": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic says period underwear can be used for postpartum bleeding, and Thinx sells postpartum styles.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  },
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic notes period underwear can be worn for everyday discharge; it absorbs but does not treat a cause.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-thinx-active-mesh-bikini": {
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "Thinx says this style absorbs light bladder leaks, though Cleveland Clinic suggests a product made for urine leaks if that is the main need.",
   "source": "https://www.thinx.com/products/active-mesh-bikini"
  },
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic notes period underwear can be worn for everyday discharge; it absorbs but does not treat a cause.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-thinx-everyday-comfort-bikini": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic notes period underwear can be worn for everyday discharge; it absorbs but does not treat a cause.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-thinx-everyday-comfort-hi-waist": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic notes period underwear can be worn for everyday discharge; it absorbs but does not treat a cause.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-thinx-ultra-soft-sleep-shorts": {
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic says period underwear can be used for postpartum bleeding, and these overnight shorts give extra coverage.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-tomboyx-period": {
  "vaginal.discharge": {
   "level": "ADJACENT",
   "why": "Cleveland Clinic notes period underwear can be worn for everyday discharge; it absorbs but does not treat a cause.",
   "source": "https://health.clevelandclinic.org/does-period-underwear-work"
  }
 },
 "p-buni-bundle": {
  "pregnancy.safe_discovery": {
   "level": "REMOVE",
   "why": "The bundle's TRANSFORM oil contains retinyl palmitate (a retinoid), and AAD advises avoiding OTC retinoids in pregnancy and checking with a doctor before treating stretch marks.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care"
  },
  "pregnancy.prenatal": {
   "level": "REMOVE",
   "why": "Topical balms and oil are not prenatal care, which is about folic acid and prenatal vitamins.",
   "source": "https://www.bunibody.com/products/buni-bundle?ref=oxaevspm"
  },
  "pregnancy.discomfort": {
   "level": "REMOVE",
   "why": "None of the items is made or tested for common pregnancy discomforts such as back or pelvic pain.",
   "source": "https://www.bunibody.com/products/buni-bundle?ref=oxaevspm"
  },
  "postpartum.body_skin": {
   "level": "ADJACENT",
   "why": "The oil is marketed for scars and stretch marks, but Cochrane found no topical product reliably prevents stretch marks.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/23152199/"
  }
 },
 "p-buni-soothe-nipple-lip-balm": {
  "pregnancy.prenatal": {
   "level": "REMOVE",
   "why": "A nipple and lip balm is not prenatal care, which is about folic acid and prenatal vitamins.",
   "source": "https://www.bunibody.com/products/buni-nipple-balm?ref=oxaevspm"
  }
 },
 "p-buni-transform-scar-body-oil": {
  "postpartum.body_skin": {
   "level": "ADJACENT",
   "why": "It is marketed for scars and stretch marks, but Cochrane and AAD found oils and creams do little for established stretch marks; massage and moisture can help scars look better.",
   "source": "https://www.aad.org/public/cosmetic/scars-stretch-marks/stretch-marks-why-appear"
  }
 },
 "p-earth-mama-organic-perineal-balm": {
  "pain.postpartum": {
   "level": "ADJACENT",
   "why": "It may give some soothing comfort, but no study shows an herbal balm eases perineal pain; NHS points to ice and pain relief instead.",
   "source": "https://www.nhs.uk/pregnancy/labour-and-birth/episiotomy-and-perineal-tears/"
  }
 },
 "p-frida-mom-breast-care-hot-and-cold-packs": {
  "postpartum.lactation": {
   "level": "SECONDARY",
   "why": "Cold packs between feeds and brief warmth before feeds are standard self-care for engorgement and blocked ducts.",
   "source": "https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/breast-pain/",
   "second_check": "confirmed"
  }
 },
 "p-frida-mom-high-waist-disposable-postpartum-underwear": {
  "pain.postpartum": {
   "level": "ADJACENT",
   "why": "The underwear does not relieve pain itself; it only holds pads and cold packs that do.",
   "source": "https://frida.com/products/disposable-high-waist-brief-underwear"
  }
 },
 "p-frida-mom-instant-ice-maxi-pads": {
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "It is made for the first days after vaginal birth, and cold therapy is a standard, studied comfort measure for a sore perineum.",
   "source": "https://doi.org/10.1002/14651858.cd006304.pub4",
   "second_check": "Cochrane local cooling review (10 RCTs, 1,233 women): may reduce perineal pain at 4-6 h and 24-48 h (RR 0.73) but 'very low-certainty'; product is purpose-built, but evidence too weak for STRONG."
  },
  "pain.postpartum": {
   "level": "SECONDARY",
   "why": "Cold on the perineum may ease pain in the first 48 hours after birth, though the evidence is low certainty.",
   "source": "https://www.nhs.uk/pregnancy/labour-and-birth/episiotomy-and-perineal-tears/",
   "second_check": "confirmed"
  }
 },
 "p-frida-mom-postpartum-abdominal-support-binder": {
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "Binders give support and were shown to ease pain and help walking in the first days after a C-section.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33471362/",
   "second_check": "confirmed"
  },
  "pain.postpartum": {
   "level": "SECONDARY",
   "why": "Trials found lower pain scores 24-48 hours after cesarean with a binder.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33471362/",
   "second_check": "confirmed"
  }
 },
 "p-haakaa-pump": {
  "postpartum.recovery": {
   "level": "REMOVE",
   "why": "A manual milk collector supports feeding, not physical recovery from birth.",
   "source": "https://haakaausa.com/products/haakaa-generation-1-silicone-breast-pump-4-oz"
  }
 },
 "p-lansinoh-hot-and-cold-breast-therapy-packs": {
  "postpartum.lactation": {
   "level": "SECONDARY",
   "why": "Cold packs between feeds and brief warmth before feeds are standard self-care for engorgement and blocked ducts.",
   "source": "https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/breast-pain/",
   "second_check": "confirmed"
  }
 },
 "p-lansinoh-hot-and-cold-postpartum-therapy-packs": {
  "pain.menstrual_cramp": {
   "level": "ADJACENT",
   "why": "The heat side works like any heat pad, which NHS lists as self-care for period cramps, though the pack is made for postpartum use.",
   "source": "https://www.nhs.uk/conditions/period-pain/"
  }
 },
 "p-lansinoh-manual-breast-pump": {
  "postpartum.recovery": {
   "level": "REMOVE",
   "why": "A breast pump supports milk expression, which is covered by the lactation need, not recovery from birth.",
   "source": "https://www.fda.gov/medical-devices/consumer-products/breast-pumps"
  }
 },
 "p-lansinoh-pads": {
  "postpartum.recovery": {
   "level": "REMOVE",
   "why": "Nursing pads catch milk leaks; they do not help recovery from birth.",
   "source": "https://lansinoh.helpjuice.com/en_US/stay-dry-disposable-nursing-pads/instructions-for-use-stay-dry-disposable-nursing-pads"
  }
 },
 "p-lansinoh-washable-nursing-pads-10-count": {
  "postpartum.body_skin": {
   "level": "REMOVE",
   "why": "Nursing pads catch milk leaks; they do not affect postpartum skin changes like stretch marks.",
   "source": "https://lansinoh.com/products/washable-nursing-pads-10-count"
  }
 },
 "p-momcozy-ergowrap-postpartum-belly-wrap-postpartum-belly-band": {
  "pain.postpartum": {
   "level": "SECONDARY",
   "why": "Trials show abdominal binders ease pain in the first days after a C-section, though this wrap itself was not studied.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33471362/",
   "second_check": "confirmed"
  },
  "postpartum.recovery": {
   "level": "SECONDARY",
   "why": "The brand designs it for postpartum and post-C-section support, and binder trials show better early mobility and less pain.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33471362/",
   "second_check": "confirmed"
  }
 },
 "p-perelel-mom-multi-support-pack": {
  "pain.postpartum": {
   "level": "REMOVE",
   "why": "A vitamin pack does not relieve pain after birth.",
   "source": "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "It helps cover nutrient needs after birth, but it is nutritional support, not a recovery treatment.",
   "source": "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html",
   "second_check": "CDC: lactating women's needs rise and 'breastfeeding mothers may benefit from taking a multivitamin' (answer 'Maybe'); this is nutrient coverage for postpartum/breastfeeding, not symptom relief for recovery."
  },
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "It contains iron, and iron may slightly ease fatigue in new moms who are low in iron.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39670550/"
  }
 },
 "p-rif-care-organic-cotton-camisole-with-built-in-bra-period-sleep-set": {
  "postpartum.lactation": {
   "level": "ADJACENT",
   "why": "It is a soft nursing-friendly cami, but it does not catch milk unless you add your own nursing pads.",
   "source": "https://rifcare.com/products/new-venice-leakproof-period-postpartum-top-organic-cotton-hemp"
  },
  "postpartum.recovery": {
   "level": "REMOVE",
   "why": "Sleepwear adds comfort but does nothing for recovery from birth.",
   "source": "https://rifcare.com/products/new-venice-leakproof-period-postpartum-top-organic-cotton-hemp"
  }
 },
 "p-silverette-cups": {
  "postpartum.recovery": {
   "level": "REMOVE",
   "why": "The cups protect sore nipples, which belongs under breastfeeding support, not birth recovery.",
   "source": "https://nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/sore-nipples"
  }
 },
 "p-belly-bandit": {
  "pain.pelvic": {
   "level": "ADJACENT",
   "why": "Support belts may modestly ease pregnancy pelvic girdle pain, but this band is a light support, not a treatment.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/pelvic-pain/"
  }
 },
 "p-belly-bandit-2-in-1-hip-bandit-maternity-belly-band-and-postpartum-h": {
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "The brand designs it to lift the bump and ease back strain, and small trials show belts can reduce pregnancy pelvic pain.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28544276/",
   "second_check": "Cited RCT (46 women) tested pelvic girdle belts worn at the hips (pain down ~20 mm VAS); Belly Bandit is a belly-lift band with no pelvic-support claim and its own FAQ says it 'may' reduce back strain."
  },
  "pain.pelvic": {
   "level": "ADJACENT",
   "why": "A support belt may modestly ease pregnancy pelvic girdle pain; ongoing pain should be checked by a midwife or physio.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/pelvic-pain/"
  }
 },
 "p-blisslets-cecilia-duo-acupressure-bracelets": {
  "digestive.nausea": {
   "level": "SECONDARY",
   "why": "Wrist acupressure may ease morning sickness and motion sickness for some people, though evidence is limited.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/vomiting-and-morning-sickness/",
   "second_check": "confirmed"
  },
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "It is a drug-free option some pregnant women use for morning sickness, with limited evidence.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/vomiting-and-morning-sickness/"
  }
 },
 "p-bombas-women-s-everyday-compression-knee-high-socks-15-20mmhg": {
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "Compression socks may ease tired, achy or mildly swollen legs, but pregnancy-specific evidence is weak.",
   "source": "https://www.yalemedicine.org/news/blood-clots-varicose-veins-sore-legs-can-compression-socks-help"
  }
 },
 "p-cean-lymphatic-maternity-compression-romper": {
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "Leg compression may make tired or mildly swollen legs feel better, but evidence in pregnancy is weak.",
   "source": "https://www.yalemedicine.org/news/blood-clots-varicose-veins-sore-legs-can-compression-socks-help"
  },
  "postpartum.recovery": {
   "level": "REMOVE",
   "why": "The brand markets it for pregnancy (belly pouch for all three trimesters), not postpartum recovery.",
   "source": "https://cean.com/en-us/products/lymphatic-maternity-romper"
  }
 },
 "p-comrad-knee-high-compression-socks-solid-nylon-15-20-mmhg": {
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "The brand markets them for pregnancy leg swelling, and compression may ease achy legs, though pregnancy evidence is weak.",
   "source": "https://comradsocks.com/products/knee-high-compression-socks-solid"
  }
 },
 "p-earth-mama-belly-butter": {
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "Moisturising can ease dry, itchy skin on a growing belly, but it does not prevent stretch marks.",
   "source": "https://earthmamaorganics.com/products/belly-butter"
  }
 },
 "p-lansinoh-calming-bedtime-butter": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It can be part of a calming bedtime routine, but magnesium in a cream is not shown to absorb, and lavender scent evidence is weak.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28788060/"
  },
  "postpartum.recovery": {
   "level": "REMOVE",
   "why": "A body moisturiser does not help recovery from birth.",
   "source": "https://lansinoh.com/products/calming-bedtime-butter"
  },
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "It moisturises dry skin in pregnancy, which NHS suggests for mild itching (though NHS prefers unperfumed products and this one is scented).",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/complications/itching-and-intrahepatic-cholestasis/"
  }
 },
 "p-medcline-therapeutic-body-pillow": {
  "pain.pelvic": {
   "level": "ADJACENT",
   "why": "NHS suggests a pillow between your legs in bed for pregnancy pelvic girdle pain, which this pillow can provide.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/pelvic-pain/"
  }
 },
 "p-momcozy-bumpease-ergonest-maternity-belly-band": {
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "It is designed to ease pregnancy back and pelvic strain, and small trials support belts for pregnancy pelvic pain.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28544276/",
   "second_check": "Cited RCT tested pelvic girdle belts, not belly bands; BumpEase is a maternity belly band claiming pelvic relief by redistributing uterine weight, a different design without direct support."
  },
  "pain.pelvic": {
   "level": "ADJACENT",
   "why": "A belt may modestly ease pregnancy pelvic girdle pain; severe or ongoing pain needs a midwife or physio.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/pelvic-pain/"
  }
 },
 "p-mosie-baby-kit-for-at-home-insemination": {
  "fertility.ttc": {
   "level": "STRONG",
   "why": "It is an FDA-cleared kit made to help people conceive at home when intercourse is not possible or not chosen.",
   "source": "https://api.fda.gov/device/510k.json?search=applicant:mosie",
   "second_check": "confirmed"
  },
  "fertility.support": {
   "level": "SECONDARY",
   "why": "It is a practical tool for trying to conceive, best timed with ovulation tests; it does not treat infertility.",
   "source": "https://mosiebaby.com/products/the-mosie-baby-kit",
   "second_check": "confirmed"
  },
  "pregnancy.prenatal": {
   "level": "REMOVE",
   "why": "The kit is used before conception, not for prenatal care.",
   "source": "https://mosiebaby.com/products/the-mosie-baby-kit"
  },
  "pregnancy.safe_discovery": {
   "level": "REMOVE",
   "why": "It is a conception tool, not a product to use while pregnant.",
   "source": "https://mosiebaby.com/products/the-mosie-baby-kit"
  }
 },
 "p-perelel-prenatal-pack-1st-2nd-3rd-trimester": {
  "digestive.nausea": {
   "level": "SECONDARY",
   "why": "The first-trimester pack adds ginger and vitamin B6, which may ease morning sickness.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/vomiting-and-morning-sickness/",
   "second_check": "confirmed",
   "context": "pregnancy"
  },
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "Only the first-trimester pack targets morning sickness; the others are general nutrition.",
   "source": "https://perelelhealth.com/products/1st-trimester-prenatal-pack"
  },
  "postpartum.lactation": {
   "level": "REMOVE",
   "why": "This pack is sold for weeks 0-40 of pregnancy; Perelel sells a separate postnatal pack.",
   "source": "https://perelelhealth.com/products/1st-trimester-prenatal-pack"
  }
 },
 "p-serola-sacroiliac-belt": {
  "pain.pelvic": {
   "level": "SECONDARY",
   "why": "Pelvic belts like this one are suggested by physios for pregnancy pelvic girdle pain, with small trials showing less pain.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/pelvic-pain/",
   "second_check": "confirmed"
  },
  "pregnancy.discomfort": {
   "level": "SECONDARY",
   "why": "It is designed for pregnancy pelvic and low-back strain, which belts can modestly ease.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28544276/",
   "second_check": "confirmed"
  }
 },
 "p-snoogle-pillow": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It makes side sleeping more comfortable in pregnancy, which may help sleep, but it does not treat insomnia.",
   "source": "https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/3rd-trimester/week-29/"
  },
  "pain.pelvic": {
   "level": "ADJACENT",
   "why": "NHS suggests a pillow between your legs in bed for pregnancy pelvic girdle pain.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/pelvic-pain/"
  }
 },
 "p-tummy-drops-organic-ginger-tummydrops-33-ct": {
  "pregnancy.discomfort": {
   "level": "ADJACENT",
   "why": "Ginger may ease morning sickness a little, though evidence is limited and the ginger dose per drop is not stated.",
   "source": "https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/vomiting-and-morning-sickness/"
  }
 },
 "p-dame-aer-suction-vibrator-controlled-air-pulse-clitoral-vibrator": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "An external air-pulse toy does not address the causes of painful sex.",
   "source": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428"
  }
 },
 "p-dame-aloe-lube": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Water-based lubricants are a first-line option for dryness and painful sex after menopause.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  }
 },
 "p-dame-arc": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-dame-eva-wearable-vibrator": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-good-clean-love-almost-naked-organic-personal-lubricant": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Water-based lubricants are a first-line option for dryness and painful sex after menopause.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  },
  "vaginal.dryness": {
   "level": "SECONDARY",
   "why": "It eases dryness during sex; for everyday dryness a vaginal moisturizer used every few days is the better fit.",
   "source": "https://www.nhs.uk/symptoms/vaginal-dryness/",
   "second_check": "confirmed"
  }
 },
 "p-joylux-lets-spin": {
  "sexual.libido": {
   "level": "REMOVE",
   "why": "A lubricant makes sex more comfortable but does not raise desire.",
   "source": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556"
  }
 },
 "p-kindra-v-arousal-gel": {
  "vaginal.dryness": {
   "level": "REMOVE",
   "why": "Kindra says it is not a replacement for lubricant, and no evidence shows it treats dryness; warming ingredients can irritate dry tissue.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  },
  "pain.sexual": {
   "level": "REMOVE",
   "why": "Mayo Clinic advises avoiding warming ingredients if sex is painful or tissue is sensitive.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-lelo-sona": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "An external clitoral toy does not treat the causes of painful sex.",
   "source": "https://www.mayoclinic.org/diseases-conditions/painful-intercourse/symptoms-causes/syc-20375967"
  }
 },
 "p-maude-vibe": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-milli-vaginal-dilator": {
  "sexual.libido": {
   "level": "REMOVE",
   "why": "A dilator eases penetration pain but is not a tool for low desire.",
   "source": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556"
  },
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Mayo Clinic lists dilators, alone or with vaginal estrogen, for narrowing and discomfort from menopausal vaginal atrophy.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  }
 },
 "p-mystery-vibe": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; the brand's FDA listing covers erectile dysfunction only.",
   "source": "https://mysteryvibe.com/pages/crescendo2-health"
  }
 },
 "p-oboo-boom": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-oboo-groove": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-oboo-moon": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "An anal training kit does not address vaginal or pelvic causes of painful sex.",
   "source": "https://www.mayoclinic.org/diseases-conditions/painful-intercourse/symptoms-causes/syc-20375967"
  }
 },
 "p-oboo-nook": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-oboo-oooh": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-oboo-shoop": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-oboo-smooch": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-oboo-woo": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-oboo-woosh-warming-wand": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  }
 },
 "p-ohnut-depth-limiting-rings": {
  "pain.sexual": {
   "level": "STRONG",
   "why": "It limits penetration depth, and a small trial found it lowered deep pain during sex.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39220343/",
   "second_check": "confirmed"
  },
  "condition_support.endometriosis": {
   "level": "SECONDARY",
   "why": "A pilot trial in people with endometriosis found less deep pain during sex; it does not treat endometriosis itself.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39220343/",
   "second_check": "confirmed"
  },
  "sexual.libido": {
   "level": "REMOVE",
   "why": "It is a comfort aid for deep pain, not a tool for desire.",
   "source": "https://www.mayoclinic.org/diseases-conditions/female-sexual-dysfunction/diagnosis-treatment/drc-20372556"
  }
 },
 "p-slippery-stuff-paraben-free-gel-personal-lubricant-water-soluble": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "A lubricant does not treat itching or irritation, which usually needs its cause (often infection) treated.",
   "source": "https://www.nhs.uk/symptoms/vaginal-dryness/"
  }
 },
 "p-sliquid-naturals-h2o": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Water-based lubricants are a first-line option for dryness and painful sex after menopause.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  }
 },
 "p-sliquid-silk-hybrid-lubricant": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Water-based lubricants are a first-line option for dryness and painful sex after menopause.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  }
 },
 "p-tabu-golden-hour-kit-probable-match-brand-faq-also-calls-it-tabu-kit": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Mayo Clinic lists lubricants and dilators for dryness, narrowing and painful sex from menopausal vaginal atrophy.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  }
 },
 "p-uberlube": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Silicone lubricants are a first-line option for dryness and painful sex after menopause.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294",
   "second_check": "confirmed"
  }
 },
 "p-womaness-gold-vibes-silicone-bullet-vibrator": {
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A vibrator does not treat painful sex; dryness-related pain is better matched to lubricants.",
   "source": "https://www.mayoclinic.org/diseases-conditions/vaginal-atrophy/diagnosis-treatment/drc-20352294"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Regular sexual activity, including with a toy, supports blood flow to vaginal tissue after menopause, per The Menopause Society.",
   "source": "https://menopause.org/patient-education/menopause-topics/sexual-health"
  }
 },
 "p-bonafide-silvessa-skin-serum-hydrating-daily-face-serum": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A hydrating anti-aging serum does not treat hormonal acne, and Bonafide does not claim it does.",
   "source": "https://hellobonafide.com/products/silvessa-skin-serum"
  }
 },
 "p-dermalogica-sound-sleep-cocoon-night-gel-cream": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Its lavender scent may help some people relax at bedtime, but evidence is low certainty and comes from inhaled or massage use, not face creams.",
   "source": "https://doi.org/10.1016/j.aimed.2026.100716"
  }
 },
 "p-differin-adapalene-gel": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "An acne gel does not assess or explain general hormone symptoms.",
   "source": "https://www.aad.org/public/diseases/acne/derm-treat/treat"
  }
 },
 "p-hero-mighty-cleanser": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "An acne product treats pimples on the skin; it does not test or change hormones.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment"
  }
 },
 "p-hero-mighty-patch-original": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "An acne product treats pimples on the skin; it does not test or change hormones.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment"
  }
 },
 "p-hero-pimple-correct": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid and azelaic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "An acne product treats pimples on the skin; it does not test or change hormones.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment"
  }
 },
 "p-kiero-airy-sun-stick-spf50": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A daily sunscreen protects from UV; kieró makes no acne or hormonal-skin claim and does not label it non-comedogenic.",
   "source": "https://us.kieroskincare.com/products/sun-stick-spf-50"
  }
 },
 "p-kiero-balance-toner-pads": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "Exfoliating toner pads smooth texture and fade spots; kieró makes no acne or hormonal-acne claim, and AAD notes exfoliating can trigger breakouts.",
   "source": "https://www.aad.org/public/skin-hair-nails/skin-care/exfoliation"
  }
 },
 "p-kiero-comfort-cleansing-balm": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A makeup-removing cleansing balm does not treat hormonal acne, and kieró makes no acne claim.",
   "source": "https://us.kieroskincare.com/products/comfort-cleansing-balm"
  }
 },
 "p-kiero-essential-boost-serum": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A hydrating, tone-evening serum does not treat hormonal acne, and kieró makes no acne claim.",
   "source": "https://us.kieroskincare.com/products/essential-boost-serum"
  }
 },
 "p-kiero-moisturizing-barrier-cream": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A barrier moisturizer helps dryness; it does not treat hormonal acne, and kieró makes no acne claim.",
   "source": "https://us.kieroskincare.com/products/moisturizing-barrier-cream"
  }
 },
 "p-kiero-prime-sun-gel-spf40": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A daily sunscreen protects from UV; kieró makes no acne or hormonal-skin claim.",
   "source": "https://us.kieroskincare.com/products/sun-barrier"
  }
 },
 "p-kiero-pure-radiant-eye-cream": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "An eye cream for fine lines and dark circles does not treat hormonal acne.",
   "source": "https://us.kieroskincare.com/products/pure-radiant-eye-cream"
  }
 },
 "p-kiero-refining-enzyme-cleanser": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A gentle enzyme cleanser removes oil and buildup; kieró makes no acne or hormonal-acne claim.",
   "source": "https://us.kieroskincare.com/products/refining-enzyme-cleanser"
  }
 },
 "p-la-roche-posay-effaclar-a-z-gel-azelaic-acid-acne-treatment": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid and azelaic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-la-roche-posay-effaclar-adapalene-gel-0-1-topical-retinoid-for-acne": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists adapalene among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-la-roche-posay-effaclar-bpo-multi-target-acne-treatment-with-5-5-ben": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists benzoyl peroxide among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-la-roche-posay-effaclar-clarifying-solution-acne-toner": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-la-roche-posay-effaclar-daily-acne-essentials-kit": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-murad-biome-balancing-clear-and-prevent-acne-treatment-serum": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-neutrogena-evenly-clear-acne-cleanser-9-1-oz": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-neutrogena-evenly-clear-retinoid-adapalene-gel-0-1-acne-treatment-0": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists adapalene among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-neutrogena-oil-free-acne-wash-with-salicylic-acid-2": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-neutrogena-on-the-spot-acne-treatment-0-75-oz-2-5-benzoyl-peroxide": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists benzoyl peroxide (starting at 2.5%) among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-neutrogena-rapid-clear-stubborn-acne-spot-gel-1-oz-10-benzoyl-peroxi": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists benzoyl peroxide among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-panoxyl-bpo-10-wash": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists benzoyl peroxide among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "An acne product treats pimples on the skin; it does not test or change hormones.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment"
  }
 },
 "p-paula-s-choice-clear-acne-body-spray-2-bha": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "Salicylic acid is an AAD-listed OTC acne active, but this spray is for back/body breakouts, not the facial/jawline acne this need targets."
  }
 },
 "p-popmask-bright-eyed-under-eye-patches": {
  "sleep.trouble": {
   "level": "REMOVE",
   "why": "Cooling eye patches change how tired eyes look; they do not help you fall or stay asleep, which AASM treats with CBT-I.",
   "source": "https://www.mayoclinic.org/diseases-conditions/bags-under-eyes/diagnosis-treatment/drc-20369925"
  }
 },
 "p-popmask-bye-bye-ingrown-hairs-microdart-patches": {
  "skin.acne": {
   "level": "REMOVE",
   "why": "Popmask markets these for ingrown hairs on the underarms and bikini line, not acne, and the brand page does not mention acne.",
   "source": "https://us.popmasklondon.com/products/bye-bye-ingrown-hairs-microdart"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "An ingrown-hair patch is not a hormonal acne treatment.",
   "source": "https://us.popmasklondon.com/products/bye-bye-ingrown-hairs-microdart"
  },
  "hair.excess": {
   "level": "ADJACENT",
   "why": "It may calm ingrown-hair bumps that follow shaving or waxing unwanted hair; it does not reduce hair growth.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31354326/"
  }
 },
 "p-popmask-smooth-operator-razor-bump-roll-on": {
  "hair.excess": {
   "level": "ADJACENT",
   "why": "It is meant to calm razor bumps after shaving or waxing unwanted hair; it does not reduce hair growth.",
   "source": "https://us.popmasklondon.com/products/smooth-operator-razor-bump-roll-on"
  }
 },
 "p-pore-favor-probiotic-face-wash": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists salicylic acid among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-proactiv-solution-3-step-routine-cleanser-toner-repairing-treatment": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often driven by hormone shifts, and AAD lists benzoyl peroxide among the OTC options dermatologists recommend for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-stripes-dew-as-i-do-ectoine-vit-c-brightening-and-hydrating-cream": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD says skin gets drier and thinner in menopause and recommends regular moisturizer; this cream is made for menopausal dryness.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A hydrating day cream does not treat hormonal acne, and Stripes does not claim it does.",
   "source": "https://stripesbeauty.com/products/dew-as-i-do"
  }
 },
 "p-stripes-evening-wear-ectoine-retinoid-firming-night-cream": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD says menopausal skin gets drier and thinner and that moisturizer and, for some, a retinoid cream can help; this night cream has both.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A firming night cream is not marketed or tested for hormonal acne.",
   "source": "https://stripesbeauty.com/products/evening-wear"
  }
 },
 "p-stripes-resting-clean-face-creamy-facial-cleanser-with-ectoine": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD advises a mild cleanser instead of soap for drier menopausal skin, and this cleanser is made for that.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A gentle non-medicated cleanser does not treat hormonal acne.",
   "source": "https://stripesbeauty.com/products/resting-clean-face"
  }
 },
 "p-stripes-rich-and-tight-ultra-hydrating-and-firming-peptide-body-butt": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD says skin gets drier and thinner in menopause and advises moisturizing after bathing; this body butter is made for that dryness.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A body moisturizer does not treat hormonal acne, and Stripes does not claim it does.",
   "source": "https://stripesbeauty.com/products/rich-tight"
  }
 },
 "p-stripes-the-full-monty-squalane-hydrating-vitamin-c-body-oil": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD says skin gets drier in menopause and advises moisturizing after bathing; this body oil is made for that and is used on damp skin after showering.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A body oil does not treat hormonal acne, and Stripes does not claim it does.",
   "source": "https://stripesbeauty.com/products/the-full-monty"
  }
 },
 "p-stripes-the-power-move-ectoine-hydrating-and-plumping-facial-serum": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD says skin gets drier in menopause and suggests moisturizers with hyaluronic acid; this serum is a hyaluronic acid and ectoine hydrator for that.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A hydrating serum does not treat hormonal acne, and Stripes does not claim it does.",
   "source": "https://stripesbeauty.com/products/the-power-move"
  }
 },
 "p-the-ordinary-the-acne-set": {
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Adult acne in women is often linked to hormone shifts, and AAD lists salicylic acid among OTC options for adult acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD page supports acne care but does not tie it to hormones; lowered one level."
  }
 },
 "p-topicals-faded-brightening-clearing-serum-unscen": {
  "skin.acne": {
   "level": "ADJACENT",
   "why": "It fades the marks breakouts leave behind and contains azelaic acid, but it is sold for dark spots, not as an acne treatment.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment"
  },
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "It can fade marks left by hormonal breakouts and melasma linked to pregnancy or the pill, but it doesn't treat the acne itself.",
   "source": "https://www.aad.org/public/diseases/a-z/melasma-self-care"
  }
 },
 "p-topicals-faded-dark-spot-patches": {
  "skin.acne": {
   "level": "ADJACENT",
   "why": "Topicals sells it for post-breakout marks; it fades marks but does not treat active acne.",
   "source": "https://mytopicals.com/products/faded-dark-spot-patches"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "An overnight dark-spot patch does not treat hormonal acne or hormone-related skin changes.",
   "source": "https://mytopicals.com/products/faded-dark-spot-patches"
  }
 },
 "p-topicals-faded-dark-spot-peel-pads": {
  "skin.acne": {
   "level": "ADJACENT",
   "why": "Topicals sells it for post-breakout marks and uneven tone; it fades marks but is not an acne treatment.",
   "source": "https://mytopicals.com/products/faded-dark-spot-peel-pads"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "An exfoliating pad for dark spots does not treat hormonal acne.",
   "source": "https://mytopicals.com/products/faded-dark-spot-peel-pads"
  }
 },
 "p-topicals-slather-exfoliating-and-smoothing-bar": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "This is a retinol and acid body bar for rough, bumpy skin; it is not made for the vulva and the brand says to use a gentle touch on sensitive areas.",
   "source": "https://mytopicals.com/products/slather-exfoliating-smoothing-bar"
  }
 },
 "p-topicals-slather-exfoliating-body-serum": {
  "vaginal.irritation": {
   "level": "REMOVE",
   "why": "This is a leave-on retinol and acid body serum for bumpy skin like KP; the brand does not mention intimate areas, and acids and retinol can irritate.",
   "source": "https://mytopicals.com/products/slather"
  }
 },
 "p-trinny-london-naked-ambition-azelaic-acid-exosomes-vitamin-c-serum": {
  "skin.acne": {
   "level": "ADJACENT",
   "why": "AAD lists azelaic acid as an OTC acne ingredient that also lightens post-acne marks, but this serum is sold for tone and redness and does not state its strength.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment",
   "second_check": "AAD lists azelaic acid for acne, but the serum is marketed for 'Unevenness, dullness, redness', never acne, and gives no azelaic acid %."
  },
  "skin.hormonal": {
   "level": "ADJACENT",
   "why": "Azelaic acid can help adult breakouts and the dark marks they leave, though this serum isn't marketed for acne.",
   "source": "https://www.aad.org/public/diseases/acne/diy/adult-acne-treatment"
  }
 },
 "p-womaness-clean-slate-creamy-gentle-facial-cleanser": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD advises a mild cleanser instead of soap for drier menopausal skin, and this cleanser is made for that.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A gentle non-medicated cleanser does not treat hormonal acne; AAD suggests a salicylic acid cleanser for that.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause"
  }
 },
 "p-womaness-eye-opener-smoothing-brightening-cream": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "It moisturizes the thinner, drier skin of midlife around the eyes; the effect is cosmetic.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "An eye cream does not treat hormonal acne or other hormone-driven skin conditions.",
   "source": "https://womaness.com/products/eye-opener"
  }
 },
 "p-womaness-fountain-glow": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "AAD notes age spots and dull, drier skin in menopause and lists vitamin C among OTC ingredients that can help fade dark spots; this is cosmetic support.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots"
  }
 },
 "p-womaness-let-s-neck-neck-decollete-serum": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD says skin gets drier and thinner in menopause and advises regular moisturizer with ingredients like hyaluronic acid; this is a hyaluronic acid serum for the neck and chest.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A neck and chest serum does not treat hormonal acne.",
   "source": "https://womaness.com/products/lets-neck"
  }
 },
 "p-womaness-neck-s-best-thing-reusable-neck-chest-patches": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "They hold moisture against drier midlife skin on the neck and chest for a temporary smoothing look; this is cosmetic only.",
   "source": "https://womaness.com/products/necks-best-thing"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "Silicone patches do not treat hormonal acne.",
   "source": "https://womaness.com/products/necks-best-thing"
  }
 },
 "p-womaness-overnight-magic-moisturizing-repair-cream": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD says menopausal skin gets drier and advises regular moisturizer, and suggests retinol for wrinkles; this night cream has hyaluronic acid and bakuchiol, which matched retinol in one small trial.",
   "source": "https://doi.org/10.1111/bjd.16918",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A night moisturizer does not treat hormonal acne.",
   "source": "https://womaness.com/products/overnight-magic"
  }
 },
 "p-womaness-the-works-all-over-toning-body-cream": {
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "AAD says skin gets drier in menopause and advises moisturizing after bathing; this body cream is made for that dryness and crepiness.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/skin-care-during-menopause",
   "second_check": "confirmed"
  },
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "A body cream does not treat hormonal acne.",
   "source": "https://womaness.com/products/the-works"
  }
 },
 "d-eight-sleep": {
  "fitness.strength": {
   "level": "REMOVE",
   "why": "A temperature-controlled mattress cover does not build strength.",
   "source": "https://www.eightsleep.com/product/pod-cover/"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "It does not test or change hormones.",
   "source": "https://www.eightsleep.com/product/pod-cover/"
  },
  "energy.fatigue": {
   "level": "REMOVE",
   "why": "No source shows it treats fatigue; NHS points to sleep habits and CBT for poor sleep.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-acousticsheep-sleepphones-wireless-bluetooth-sleep-headphones": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Listening to music at bedtime improved self-rated sleep quality in a Cochrane review, and this headband makes that comfortable in bed; it is not an insomnia treatment.",
   "source": "https://doi.org/10.1002/14651858.cd010459.pub3",
   "second_check": "confirmed"
  }
 },
 "p-adaptive-sound-technologies-sound-sleep": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "NHS advises a quiet bedroom, and masking noise may help some sleepers, but studies are limited and it does not treat insomnia.",
   "source": "https://doi.org/10.1016/j.sleepx.2025.100154"
  }
 },
 "p-apollo-neuro-apollo-wearable": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Apollo markets it for relaxation and sleep, but no independent study of the device was found; NHS points to sleep habits and CBT for insomnia.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-baloo-living-weighted-blanket": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "A randomized trial found weighted blankets reduced insomnia in adults with depression, anxiety, bipolar disorder or ADHD.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32536366/",
   "second_check": "confirmed"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "The same trial saw lower anxiety scores with the weighted blanket, but it is a comfort aid, not an anxiety treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32536366/"
  }
 },
 "p-bearaby-cotton-weighted-blanket-cotton-napper": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "A randomized trial found weighted blankets reduced insomnia in adults with depression, anxiety, bipolar disorder or ADHD; knit versions are untested.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32536366/",
   "second_check": "confirmed"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "The same trial saw lower anxiety scores with the weighted blanket, but it is a comfort aid, not an anxiety treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32536366/"
  }
 },
 "p-brooklinen-mulberry-silk-eyemask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "NHS lists an eye mask to keep your room dark if you struggle to sleep; for ongoing insomnia CBT is the main treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-drowsy-sleep-co-silk-sleep-eye-mask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "NHS lists an eye mask to keep your room dark if you struggle to sleep; for ongoing insomnia CBT is the main treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-flewd-insomnia-ending-anti-stress-bath-treatment-insomnia-ending-mag": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A warm bath can be part of a relaxing hour before bed, which NHS suggests, but magnesium in bathwater is not shown to absorb through skin.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28788060/"
  }
 },
 "p-hatch-restore-3": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It helps you follow NHS sleep-habit advice (wind-down routine, no phone in bed, regular wake time), but it is not an insomnia treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-hatch-sleep-clock": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It can support regular sleep habits and show patterns, but consumer trackers misread wake time and the clock does not treat insomnia.",
   "source": "https://doi.org/10.1093/sleep/zsaa291"
  }
 },
 "p-helight-helight-sleep": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Dim red light may be a gentler bedtime light, but evidence is one tiny study of a different setup; NHS points to sleep habits and CBT.",
   "source": "https://doi.org/10.4085/1062-6050-47.6.08"
  }
 },
 "p-homedics-soundspa-sound-machine": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "NHS advises a quiet bedroom, and masking noise may help some sleepers, but studies are limited and it does not treat insomnia.",
   "source": "https://doi.org/10.1016/j.sleepx.2025.100154"
  }
 },
 "p-hume-health-hume-band-2-0": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It can show sleep patterns to discuss with a clinician, but tracking alone does not improve sleep and wrist trackers misread wake time.",
   "source": "https://doi.org/10.1093/sleepadvances/zpaf021"
  }
 },
 "p-intake-breathing-intake-starter-kit-page-title-intake-premier-nasal": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Opening the nose may reduce snoring that disturbs sleep, but dilators are not shown to improve sleep quality or sleep apnea.",
   "source": "https://doi.org/10.1155/2016/4841310"
  }
 },
 "p-kind-patches-dream-patches-magnesium": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It may fit a bedtime routine, but magnesium through skin is not shown to absorb and the herbal doses are tiny.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28788060/"
  }
 },
 "p-kitsch-lavender-scented-satin-weighted-eye-mask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "NHS lists an eye mask to keep your room dark if you struggle to sleep; evidence for the lavender scent is unclear, and CBT is the main insomnia treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-loftie-clock-two-phase-alarm-clock": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "It makes it easier to follow NHS advice to avoid phones at bedtime, but it is not an insomnia treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-loop-earplugs-loop-quiet-2": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "NHS lists earplugs for a quieter bedroom, but Loop sells Quiet 2 for light sleep and naps and points all-night sleepers to Loop Dream; evidence for earplugs alone is weak.",
   "source": "https://us.loopearplugs.com/products/quiet"
  },
  "cognition.concentration": {
   "level": "ADJACENT",
   "why": "Loop markets it for focus by turning down noise; no study shows earplugs improve concentration.",
   "source": "https://us.loopearplugs.com/products/quiet"
  }
 },
 "p-lumie-bodyclock-shine-300-wake-up-light-radio-alarm-clock": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A gradual sunrise may make waking feel easier and a dimming light supports a wind-down routine, but it does not treat insomnia.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-magic-hour-venus-tea-for-beauty-sleep-loose-leaf-herbal-tea": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A caffeine-free chamomile tea can be part of a bedtime routine; chamomile trials show small sleep-quality gains, mostly with extracts, not this blend.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39106912/"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Chamomile has small trials showing lower anxiety scores, but this tea's doses are not disclosed and it is not an anxiety treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31006899/"
  }
 },
 "p-magnumsolace-nighttime-magnesium-cream": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A bedtime massage with a lotion can be a relaxing wind-down, but there is no good evidence magnesium absorbs through skin to improve sleep.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28788060/"
  }
 },
 "p-manta-sleep-cool-sleep-mask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Blocks light like any eye mask, which NHS suggests for a dark bedroom; the cooling lasts only about 10 minutes.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  },
  "pain.cycle_headache": {
   "level": "ADJACENT",
   "why": "A cold compress may ease headache pain for some people, but it is comfort care, not a migraine treatment.",
   "source": "https://www.mayoclinic.org/diseases-conditions/tension-headache/diagnosis-treatment/drc-20353982"
  }
 },
 "p-manta-sleep-manta-pro-sleep-mask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "An eye mask keeps light out, which NHS suggests if you struggle to sleep; it is a comfort aid, not an insomnia treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-manta-sleep-manta-sound-sleep-mask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Blocks light and plays calming audio, both simple sleep-habit aids; evidence that sound improves sleep is very low quality.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-manta-sleep-original-sleep-mask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "An eye mask keeps light out, which NHS suggests if you struggle to sleep; it is a comfort aid, not an insomnia treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-manta-sleep-steam-sleep-mask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "The warm cups are a relaxing pre-sleep ritual and the mask blocks light, but the heat lasts only minutes and it is not an insomnia treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-nodpod-weighted-sleep-mask": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Blocks light like an eye mask, which NHS suggests for a dark bedroom; the weighted design itself has not been studied.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-philips-smartsleep-sleep-and-wake-up-light-hf3650-60-formerly-somneo": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A gradual sunrise may make waking feel easier and a sunset fade supports wind-down, but it does not treat insomnia.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-popmask-starry-eyes-self-warming-eye-masks": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A warm eye compress can be a relaxing pre-sleep step, but no study shows it treats trouble sleeping.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-remplenish-remplenish-myo-nozzle-and-straw-level-2": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "May reduce snoring that disturbs sleep, based on studies of tongue and throat exercises, not this device; snoring with gasping or daytime sleepiness needs a doctor.",
   "source": "https://www.mayoclinic.org/diseases-conditions/snoring/diagnosis-treatment/drc-20377701"
  }
 },
 "p-sleep-number-climate360-smart-bed": {
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Active cooling follows NIA's advice to keep the bed and bedroom cool for night sweats, though this bed itself has not been studied.",
   "source": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do",
   "second_check": "confirmed"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Adjustable temperature and firmness can make the bed more comfortable, but no study shows it treats trouble sleeping.",
   "source": "https://www.nia.nih.gov/health/menopause/hot-flashes-what-can-i-do"
  }
 },
 "p-snooz-original-white-noise-machine": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Covers outside noise, which NHS says helps a quiet bedroom, but research on noise as a sleep aid is very low quality.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33007706/"
  }
 },
 "p-soundhealth-spatial-sleep-headband": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "May help some people relax at bedtime, but its only evidence is a small brand-linked study without a control group.",
   "source": "https://doi.org/10.13078/jsm.250006"
  }
 },
 "p-swanwick-sleep-swannies-classic-black-formerly-night-swannies-image": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Cuts evening blue light, which NHS says makes you more awake, but trials of these glasses show only small, uncertain sleep benefits.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/37593770/"
  }
 },
 "p-tempur-pedic-tempur-ergo-prosmart-base": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Raising the head may ease position-related snoring that disrupts sleep, which Mayo Clinic suggests, but it does not treat insomnia or sleep apnea.",
   "source": "https://www.mayoclinic.org/diseases-conditions/snoring/diagnosis-treatment/drc-20377701"
  }
 },
 "p-truvaga-plus": {
  "cognition.concentration": {
   "level": "REMOVE",
   "why": "No published study shows this device improves concentration; the only data is a 34-person brand survey of stress and sleep.",
   "source": "https://www.truvaga.com/product/truvaga-plus/"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Related ear-based vagus stimulation has low-certainty evidence for insomnia; this neck device has only a small brand survey.",
   "source": "https://doi.org/10.1016/j.neurom.2025.04.001"
  }
 },
 "p-venture-pal-topical-magnesium-cream-4-fl-oz": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A bedtime massage with lotion can be a relaxing wind-down, but there is no good evidence magnesium absorbs through skin to improve sleep.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28788060/"
  }
 },
 "p-vio2-mouth-tape": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "May help some people keep lips closed and reduce snoring, but evidence is very limited and taping is unsafe with a blocked nose or possible sleep apnea.",
   "source": "https://doi.org/10.1371/journal.pone.0323643"
  }
 },
 "p-wevana-tabs-wireless-emdr-tappers-for-calm-focus-and-sleep": {
  "cognition.concentration": {
   "level": "REMOVE",
   "why": "No study shows this device or bilateral tapping improves concentration; the brand's cited research does not test the Tabs.",
   "source": "https://wevana.com/products/wireless-bilateral-stimulation-tabs-emdr-tappers"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Rhythmic tapping may help some people feel calmer before bed, but it has not been studied for sleep.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/41229305/"
  }
 },
 "p-1up-nutrition-hormone-support-plus": {
  "condition_support.pcos": {
   "level": "SECONDARY",
   "why": "Its 2 g of myo-inositol is in the range studied in PCOS, where inositol improved ovulation and insulin markers; it does not treat PCOS.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28544572/",
   "second_check": "confirmed"
  },
  "cycle.irregular": {
   "level": "ADJACENT",
   "why": "Inositol increased cycle frequency in women with PCOS, but there is no evidence for irregular cycles from other causes or for this blend.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28544572/"
  },
  "cycle.pms": {
   "level": "SECONDARY",
   "why": "Chasteberry may ease PMS symptoms like breast tenderness, though NIH calls the studies low-to-moderate quality.",
   "source": "https://www.nccih.nih.gov/health/chasteberry",
   "second_check": "confirmed"
  },
  "cycle.breast_tenderness": {
   "level": "ADJACENT",
   "why": "NIH says some research suggests chasteberry might reduce PMS breast pain, but higher-quality evidence is needed.",
   "source": "https://www.nccih.nih.gov/health/chasteberry"
  },
  "fertility.ttc": {
   "level": "REMOVE",
   "why": "NIH says there isn't enough evidence that chasteberry helps fertility and that it may be unsafe in pregnancy, so it is a poor pick while trying to conceive.",
   "source": "https://www.nccih.nih.gov/health/chasteberry"
  },
  "fertility.support": {
   "level": "REMOVE",
   "why": "Same concern: chasteberry lacks fertility evidence and may be unsafe in pregnancy, which makes this a risky choice when trying to conceive.",
   "source": "https://www.nccih.nih.gov/health/chasteberry"
  }
 },
 "p-ag1-agz-nightly-sleep-support-30ct": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Ashwagandha trials reported less anxiety alongside better sleep, but this blend is a sleep drink, not an anxiety treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34559859/"
  }
 },
 "p-ag1-next-gen-pouch": {
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "AG1 makes no vaginal-health claim and its probiotics are gut strains taken for general wellness; nothing links it to vaginal symptoms.",
   "source": "https://drinkag1.com/products/greens-powder-pouch"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "AG1 makes no vaginal-health claim and its probiotics are gut strains taken for general wellness; nothing links it to vaginal symptoms.",
   "source": "https://drinkag1.com/products/greens-powder-pouch"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "AG1 makes no vaginal-health claim and its probiotics are gut strains taken for general wellness; nothing links it to vaginal symptoms.",
   "source": "https://drinkag1.com/products/greens-powder-pouch"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "AG1 makes no vaginal-health claim and its probiotics are gut strains taken for general wellness; nothing links it to vaginal symptoms.",
   "source": "https://drinkag1.com/products/greens-powder-pouch"
  }
 },
 "p-arrae-bloat-fast-acting-digestive-support-capsules": {
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "Ginger and peppermint are traditional digestive herbs with low-certainty evidence; the 'under 1 hour' claim has not been tested on this product.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/37323050/"
  },
  "bloating.unspecified": {
   "level": "ADJACENT",
   "why": "May give mild after-meal comfort for some, but herbal blends have weak evidence for bloating.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/37323050/"
  }
 },
 "p-arrae-mb-1": {
  "metabolic.weight": {
   "level": "ADJACENT",
   "why": "NIH says African mango and chromium give at most very small weight loss; diet and activity matter far more.",
   "source": "https://ods.od.nih.gov/factsheets/WeightLoss-Consumer/"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "MB-1 is a metabolism product; its probiotic is not marketed for or linked to vaginal symptoms.",
   "source": "https://arrae.com/products/mb-1"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "MB-1 is a metabolism product; its probiotic is not marketed for or linked to vaginal symptoms.",
   "source": "https://arrae.com/products/mb-1"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "MB-1 is a metabolism product; its probiotic is not marketed for or linked to vaginal symptoms.",
   "source": "https://arrae.com/products/mb-1"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "MB-1 is a metabolism product; its probiotic is not marketed for or linked to vaginal symptoms.",
   "source": "https://arrae.com/products/mb-1"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "The brand markets it for metabolism and cravings, not hormone symptoms.",
   "source": "https://arrae.com/products/mb-1"
  }
 },
 "p-azo-daily-pre-menopause-support-capsules-sold-under-the-azo-menopaus": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Soy isoflavones may cut hot flashes a little, but a Cochrane review found black cohosh no better than placebo.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22972105/"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "Night sweats are vasomotor symptoms like hot flashes, where evidence for these herbs is weak and mixed.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22972105/"
  }
 },
 "p-azo-menopause-relief-daytime-gummies": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Genistein reduced hot flashes modestly in one trial at a higher dose (54 mg) and not clearly in another, so expect a small effect at best.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/15243277/"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "Night sweats are hot flashes at night; genistein's effect on them is small and uncertain.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/15243277/"
  }
 },
 "p-b-complex": {
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "B vitamins help tiredness only if you are low in them; NIH says B12 does not boost energy in people who already get enough.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/"
  }
 },
 "p-beam-glow-by-jenn-todryk-women-s-hormone-balancing-superblend": {
  "cycle.pms": {
   "level": "ADJACENT",
   "why": "It has chasteberry and B6, which have low-quality PMS evidence, but at smaller doses than studied (30 mg chasteberry extract, 8.5 mg B6).",
   "source": "https://www.nccih.nih.gov/health/chasteberry"
  }
 },
 "p-biologica-midlife-essentials-daily-effervescent-multivitamin-drink-f": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "The 28 mg saffron extract (affron) lowered low-mood scores in a trial of women 50-70, though this drink itself was not tested.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/42389708/",
   "second_check": "confirmed"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "L-theanine and saffron may ease feeling tense a little; the brand pitches calm, but evidence is small and ingredient-level.",
   "source": "https://www.biologica.com/products/midlife-essentials"
  },
  "digestive.constipation": {
   "level": "ADJACENT",
   "why": "Its probiotic, B. coagulans Unique IS2, increased complete bowel movements in an IBS trial.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31434935/"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Made for perimenopause mood and sleep support; it makes no hot flash claim.",
   "source": "https://www.biologica.com/products/midlife-essentials"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  }
 },
 "p-biologica-postmenopause-essentials-daily-effervescent-multivitamin-f": {
  "digestive.constipation": {
   "level": "ADJACENT",
   "why": "Its probiotic, B. coagulans Unique IS2, increased complete bowel movements in an IBS trial.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31434935/"
  },
  "bone.health": {
   "level": "ADJACENT",
   "why": "Adds vitamin D, a little calcium and vitamin K2; calcium plus vitamin D lowers fracture risk, but this calcium dose (120 mg) is small.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31860103/"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Sold as a daily multivitamin for women after menopause, aimed at muscle, bone and skin support.",
   "source": "https://biologica.com/products/postmenopause-essentials"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  }
 },
 "p-biologica-primary-essentials-daily-drinkable-multivitamin-for-women": {
  "cycle.pms": {
   "level": "SECONDARY",
   "why": "Contains 40 mg chasteberry, which has mixed but positive trial data for PMS symptoms; the drink itself is untested.",
   "source": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
   "second_check": "confirmed"
  },
  "cycle.breast_tenderness": {
   "level": "ADJACENT",
   "why": "The brand positions the chasteberry for premenstrual breast tenderness; evidence is at the ingredient level only.",
   "source": "https://biologica.com/products/primary-essentials"
  },
  "digestive.constipation": {
   "level": "ADJACENT",
   "why": "Its probiotic, B. coagulans Unique IS2, increased complete bowel movements in an IBS trial.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31434935/"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  }
 },
 "p-blume-superbelly-acai-pomegranate": {
  "digestive.gas": {
   "level": "ADJACENT",
   "why": "Its probiotic strain (GBI-30 6086) eased after-meal gas-related abdominal pain in a small trial.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/",
   "second_check": "RCT (n=61, gas-symptom adults): GBI-30 improved only GSRS abdominal pain (p=0.046) and total (p=0.048), and flatulence/gas subscores were not reported as improved; Blume has 1B CFU BC30 and makes no gas claim."
  },
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "The same strain showed only a trend for less bloating, and the inulin can cause bloating at first.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/"
  },
  "bloating.unspecified": {
   "level": "ADJACENT",
   "why": "Sold for gut support and digestion; bloating relief evidence for the strain is weak.",
   "source": "https://itsblume.com/en-us/products/superbelly-acai-pomegranate"
  },
  "pain.abdominal": {
   "level": "ADJACENT",
   "why": "GBI-30 improved abdominal pain scores in people with after-meal gas.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  }
 },
 "p-blume-superbelly-acai-pomegranate-superbelly-gut-building-hydration": {
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "The probiotic eased abdominal pain with only a borderline bloating benefit in one small trial, so this is support, not a main proven use.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/",
   "second_check": "Same trial: distension only trended (p=0.061, not significant) with a strong placebo effect; Blume's bloating claim rests on a 32-person perception survey."
  },
  "bloating.unspecified": {
   "level": "ADJACENT",
   "why": "Same strain-level evidence; the inulin may cause some bloating at first.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/",
   "second_check": "No significant bloating benefit in the only trial (distension p=0.061); the brand evidence is a 32-person self-report survey; inulin dose is undisclosed."
  },
  "digestive.gas": {
   "level": "ADJACENT",
   "why": "GBI-30 was tested in adults with after-meal gas and improved GI symptom scores.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/",
   "second_check": "GSRS total improved only marginally (p=0.048) in 61 adults, with no reported gas or flatus benefit; that is too thin for gas specifically."
  },
  "pain.abdominal": {
   "level": "SECONDARY",
   "why": "GBI-30 improved abdominal pain scores versus placebo in a small 4-week trial.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/",
   "second_check": "confirmed"
  },
  "bloating.cycle_related": {
   "level": "REMOVE",
   "why": "Nothing on the brand page or in the strain research targets period-related bloating.",
   "source": "https://itsblume.com/en-us/products/superbelly-acai-pomegranate"
  }
 },
 "p-bonafide-clairvee-vaginal-pre-probiotic": {
  "vaginal.yeast": {
   "level": "SECONDARY",
   "why": "A small trial of the same type of formula cut yeast-infection recurrences when taken after antifungal treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/30565745/",
   "second_check": "confirmed"
  },
  "vaginal.discharge": {
   "level": "SECONDARY",
   "why": "The brand says it is clinically tested to reduce discharge, and the trial saw less discharge at 3 months.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/30565745/",
   "second_check": "confirmed"
  },
  "vaginal.irritation": {
   "level": "SECONDARY",
   "why": "Less itching was reported in the yeast-recurrence trial and in the brand's data.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/30565745/",
   "second_check": "confirmed"
  },
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "The brand's open-label study reported less odor in women without an infection; independent data are lacking.",
   "source": "https://hellobonafide.com/products/clairvee",
   "second_check": "The only odor support is the brand's open-label study ('95% reduced odor', no n, 'data on file') in women without infection; there are no independent data."
  },
  "vaginal.bv": {
   "level": "ADJACENT",
   "why": "The brand cites a trial for BV recurrence, but BV itself needs prescription antibiotics (CDC); this is supportive only.",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html"
  }
 },
 "p-bonafide-gut-probiotic": {
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "A similar L. acidophilus and B. lactis pairing eased bloating in a small trial, but this label does not name its strains.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/21436726/"
  },
  "digestive.constipation": {
   "level": "ADJACENT",
   "why": "NCCIH notes some evidence that B. lactis helps constipation in adults; effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "bloating.unspecified": {
   "level": "ADJACENT",
   "why": "Sold to balance digestion; bloating evidence is strain-specific and limited.",
   "source": "https://hellobonafide.com/products/gut-probiotic"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "No vaginal-health evidence for this gut probiotic strain; NCCIH says probiotic effects are strain-specific.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  }
 },
 "p-bonafide-multi-vitamin": {
  "bone.health": {
   "level": "ADJACENT",
   "why": "Adds vitamin D3 25 mcg and 100 mg calcium; calcium plus vitamin D lowers fracture risk, but these doses are modest.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31860103/"
  }
 },
 "p-bonafide-ristela": {
  "sexual.wellness": {
   "level": "SECONDARY",
   "why": "Designed to support arousal and orgasm, with small sponsor-linked trials showing better sexual function scores.",
   "source": "https://doi.org/10.1016/j.jsxm.2019.03.525",
   "second_check": "The source is a 2019 conference abstract by Bonafide-linked authors reviewing 3 RCTs (n=263, FSFI), and it reports no effect sizes or p-values; that is too thin and too sponsor-tied for STRONG. Ingredients confirmed: arginine 800 mg, citrulline 800 mg, Pycnogenol 80 mg, rose hip 200 mg."
  },
  "sexual.libido": {
   "level": "ADJACENT",
   "why": "It targets arousal and blood flow rather than desire itself; trials measured overall sexual function.",
   "source": "https://hellobonafide.com/products/ristela",
   "second_check": "The brand page cites arousal/orgasm/satisfaction gains (Stanislavov 2014, Bottari 2012/2013) without desire-specific data; the mechanism is blood flow, not desire."
  },
  "vaginal.dryness": {
   "level": "ADJACENT",
   "why": "A trial summary reported less vaginal dryness, but this is not a moisturizer or lubricant.",
   "source": "https://doi.org/10.1016/j.jsxm.2019.03.525"
  }
 },
 "p-bonafide-silvessa-oral-capsule": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "Made for thinning hair around menopause, but biotin did not beat placebo for hair growth in the best trial; the product data are open-label.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39148962/"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Aimed at hair and skin changes after estrogen decline; evidence is small, uncontrolled and sponsor-funded.",
   "source": "https://doi.org/10.1093/cdn/nzab037_084"
  }
 },
 "p-bonafide-women-s-daily-creatine-and-collagen-vanilla-powder": {
  "cognition.concentration": {
   "level": "ADJACENT",
   "why": "Creatine improved attention and processing speed modestly in a meta-analysis of small trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39070254/"
  },
  "pain.joint": {
   "level": "ADJACENT",
   "why": "Collagen peptides reduced knee osteoarthritis pain in a few high-bias trials; it is not a pain treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/37717022/"
  }
 },
 "p-cadence-sleep-hydration-sticks-cherry-sleep-hydration-sachets": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Ashwagandha trials also reported less anxiety, but this is a bedtime drink with undisclosed herb amounts.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34559859/"
  }
 },
 "p-cbb-perfect-ph-probiotic-gummies": {
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "The only probiotic is Bacillus coagulans, a gut strain with no vaginal evidence found; BV needs prescription antibiotics (CDC).",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "No evidence that B. coagulans gummies prevent or treat yeast infections; probiotic effects are strain-specific (NCCIH).",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "No evidence this gut probiotic changes vaginal pH or odor; a new fishy odor suggests BV, which needs testing (CDC).",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html"
  },
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "No evidence this gut probiotic affects vaginal discharge; abnormal discharge needs evaluation (CDC).",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html"
  }
 },
 "p-cranberry-supplement": {
  "urinary.burning": {
   "level": "REMOVE",
   "why": "Cranberry is for lowering the chance of repeat UTIs, not for relieving symptoms of an active infection.",
   "source": "https://azoproducts.com/products/azo-cranberry-softgels-120ct"
  },
  "urinary.frequency": {
   "level": "REMOVE",
   "why": "Cranberry is for lowering the chance of repeat UTIs, not for relieving symptoms of an active infection.",
   "source": "https://azoproducts.com/products/azo-cranberry-softgels-120ct"
  },
  "urinary.urgency": {
   "level": "REMOVE",
   "why": "Cranberry is for lowering the chance of repeat UTIs, not for relieving symptoms of an active infection.",
   "source": "https://azoproducts.com/products/azo-cranberry-softgels-120ct"
  }
 },
 "p-creatine-womens": {
  "sleep.trouble": {
   "level": "REMOVE",
   "why": "Thorne makes no sleep claim and no source opened shows creatine improves sleep.",
   "source": "https://www.thorne.com/products/dp/creatine"
  },
  "cognition.brain_fog": {
   "level": "ADJACENT",
   "why": "Creatine modestly improved memory and attention in small trials; it is not a proven brain-fog fix.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39070254/"
  },
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "Supports muscle energy during exercise; no evidence it relieves everyday tiredness.",
   "source": "https://www.thorne.com/products/dp/creatine"
  }
 },
 "p-cymbiotika-topical-magnesium-oil-spray": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Sold for relaxation and sleep, but a review found little proof magnesium is absorbed through skin, so expect comfort from the routine rather than a magnesium effect.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28788060/"
  }
 },
 "p-d-mannose-now": {
  "urinary.burning": {
   "level": "REMOVE",
   "why": "D-mannose is used for prevention; it does not relieve symptoms of an active infection.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38587819/"
  },
  "urinary.frequency": {
   "level": "REMOVE",
   "why": "D-mannose is used for prevention; it does not relieve symptoms of an active infection.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38587819/"
  },
  "urinary.urgency": {
   "level": "REMOVE",
   "why": "D-mannose is used for prevention; it does not relieve symptoms of an active infection.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38587819/"
  }
 },
 "p-dr-anna-cabeca-mighty-maca-plus-superfood-drink-mix-for-hot-flashes": {
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "Maca and a little green tea may give modest support; no study of this product exists.",
   "source": "https://doi.org/10.1016/j.phyplu.2022.100326"
  }
 },
 "p-earthly-remedies-by-erin-hormone-balancer-2oz": {
  "mood.cycle_related": {
   "level": "ADJACENT",
   "why": "Vitex trials report PMS mood-cluster relief, but this tincture's vitex dose is not stated.",
   "source": "https://doi.org/10.1016/j.eurpsy.2017.01.1863"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "No credible evidence supports a 'hormone balancer' tincture; only the vitex part has PMS research.",
   "source": "https://doi.org/10.1016/j.eurpsy.2017.01.1863"
  }
 },
 "p-ellura-urinary-tract-supplement": {
  "urinary.burning": {
   "level": "REMOVE",
   "why": "The brand says ellura is for preventing UTIs and is not a treatment for an active infection or a substitute for antibiotics.",
   "source": "https://ellurautihealth.com/products/ellura-urinary-tract-supplement"
  },
  "urinary.frequency": {
   "level": "REMOVE",
   "why": "The brand says ellura is for preventing UTIs and is not a treatment for an active infection or a substitute for antibiotics.",
   "source": "https://ellurautihealth.com/products/ellura-urinary-tract-supplement"
  },
  "urinary.urgency": {
   "level": "REMOVE",
   "why": "The brand says ellura is for preventing UTIs and is not a treatment for an active infection or a substitute for antibiotics.",
   "source": "https://ellurautihealth.com/products/ellura-urinary-tract-supplement"
  }
 },
 "p-estherformula-ceramide-strips": {
  "skin.hormonal": {
   "level": "REMOVE",
   "why": "These are oral hydration strips; nothing on dry-skin guidance or the label targets hormonal acne.",
   "source": "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin"
  }
 },
 "p-estroven-complete-menopause-relief-gummies": {
  "vasomotor.hot_flashes": {
   "level": "STRONG",
   "why": "Made for hot flashes; its extract lowered menopause symptom scores versus placebo in small trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Night sweats are part of the menopause symptom scale the extract improved.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
   "second_check": "confirmed"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Sleep problems are part of the symptom scale it improved; it is not a sleep aid.",
   "source": "https://estroven.com/products/estroven-complete-menopause-relief-gummies"
  },
  "mood.swings": {
   "level": "ADJACENT",
   "why": "The brand lists mood swings among symptoms helped; evidence is from overall symptom scores.",
   "source": "https://estroven.com/products/estroven-complete-menopause-relief-gummies"
  }
 },
 "p-estroven-complete-multi-symptom-menopause-relief": {
  "vasomotor.hot_flashes": {
   "level": "STRONG",
   "why": "Made for hot flashes; its extract lowered menopause symptom scores versus placebo in small trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Night sweats are part of the menopause symptom scale the extract improved.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38646867/",
   "second_check": "confirmed"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Sleep problems are part of the symptom scale it improved; it is not a sleep aid.",
   "source": "https://estroven.com/products/multi-symptom-menopause-relief"
  },
  "mood.swings": {
   "level": "ADJACENT",
   "why": "The brand lists mood swings among symptoms helped; evidence is from overall symptom scores.",
   "source": "https://estroven.com/products/multi-symptom-menopause-relief"
  }
 },
 "p-estroven-maximum-strength-menopause-relief": {
  "vasomotor.hot_flashes": {
   "level": "SECONDARY",
   "why": "Soy isoflavones modestly reduce hot flashes in trials; black cohosh evidence is mixed.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22433977/",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Night sweats are vasomotor symptoms like hot flashes; same modest isoflavone evidence.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22433977/",
   "second_check": "confirmed"
  },
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "Its 52 mg of caffeine may give a short lift; it does not fix the cause of fatigue.",
   "source": "https://estroven.com/products/menopause-stress-relief-energy-boost"
  }
 },
 "p-estroven-menopause-relief-pre-menopause": {
  "metabolic.weight": {
   "level": "ADJACENT",
   "why": "Its CQR-300 extract reduced body fat in one small trial in younger adults; the brand itself says it is not a weight-loss product.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/17274828/"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Low-dose soy isoflavones and black cohosh have modest-to-mixed hot flash evidence.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22433977/"
  }
 },
 "p-estroven-menopause-relief-sleep-cool": {
  "vasomotor.hot_flashes": {
   "level": "SECONDARY",
   "why": "Soy isoflavones modestly reduce hot flashes; black cohosh evidence is mixed.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22433977/",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Same modest isoflavone evidence, taken at bedtime when night sweats hit.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22433977/",
   "second_check": "confirmed"
  }
 },
 "p-eu-natural-conception-for-her-fertility-aid-and-multi-w-coq10": {
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "Myo-inositol helps cycle regularity in PCOS, but evidence that it raises pregnancy or birth rates is very low quality.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/30570133/"
  },
  "cycle.irregular": {
   "level": "ADJACENT",
   "why": "Inositol made regular cycles more likely in women with PCOS.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "Its 'balance hormones' claim isn't supported by credible sources; evidence is PCOS-specific.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/"
  }
 },
 "p-fish-oil": {
  "pain.menstrual_cramp": {
   "level": "ADJACENT",
   "why": "Omega-3s modestly reduced inflammatory pain in a meta-analysis that included a few period-pain trials; the brand makes no cramp claim.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/17335973/"
  }
 },
 "p-foria-mello-magnesium-superblend-mello-magnesium-pouch": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Sold for relaxation and stress relief; L-theanine has small short-term mood effects in trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/40314930/"
  }
 },
 "p-gina-mineralize": {
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "Shilajit eased muscle fatigue in one small trial in men; it isn't shown to fix everyday tiredness, which often has a medical cause.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/30728074/"
  }
 },
 "p-gina-power-protein": {
  "hormonal.general": {
   "level": "REMOVE",
   "why": "No ingredient list is given and the 'clinically proven to regulate your hormones' claim cites no study.",
   "source": "https://www.gina.health/products/power-protein-builder-hormone-regulation"
  }
 },
 "p-goodcycle-dailybasis": {
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "The brand page makes no vaginal-health claim and lists no probiotics, so it shouldn't be matched to vaginal symptoms.",
   "source": "https://takegoodcycle.com/products/daily-basis"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "The brand page makes no vaginal-health claim and lists no probiotics.",
   "source": "https://takegoodcycle.com/products/daily-basis"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "Nothing on the brand page targets BV, which CDC says needs prescription antibiotics.",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "The brand page makes no yeast-infection claim and lists no antifungal or probiotic ingredient.",
   "source": "https://takegoodcycle.com/products/daily-basis"
  }
 },
 "p-happy-v-the-menopause-complete-kit-menopause-relief-am-pm-d-mannose": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "The night capsule has ashwagandha and 5-HTP for sleep, but the doses are low and the kit's main focus is menopause and urinary support.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
   "second_check": "Ashwagandha meta-analysis (5 RCTs, n=400, SMD -0.59) found the larger effect at >=600 mg/day for >=8 weeks; the kit gives only 150 mg/day ashwagandha (75 AM + 75 PM) + 75 mg 5-HTP, and the kit's main focus is menopause/urinary."
  },
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "The AM and PM capsules are sold for perimenopause and menopause symptoms, with genistein, ashwagandha and lignans.",
   "source": "https://happyv.com/collections/all/products/menopause-relief-d-mannose-cranberry-bundle",
   "second_check": "confirmed"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "It contains 40 mg genistein, a dose range that reduced hot flushes in small trials, but supplements are not recommended over proven treatments.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/24323914/"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "Night sweats respond to the same approaches as hot flashes, and the evidence for these plant ingredients is small.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/24323914/"
  }
 },
 "p-heraure-hermag-magnesium": {
  "cognition.concentration": {
   "level": "ADJACENT",
   "why": "The brand calls it 'calm focus', but there is no product study and L-theanine has only small short-term attention effects.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/40314930/"
  },
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Magnesium and L-theanine may help you relax at night, with small, low-certainty sleep benefits for magnesium.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33865376/",
   "second_check": "confirmed"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "The brand markets it for stress, and L-theanine has small short-term mood effects in studies.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/40314930/"
  }
 },
 "p-hum-nutrition-hormone-balance-pms-hormone-support-formerly-moody-bir": {
  "cycle.breast_tenderness": {
   "level": "SECONDARY",
   "why": "Chasteberry's best-studied PMS use is breast pain and tenderness, though higher-quality studies are needed.",
   "source": "https://www.nccih.nih.gov/health/chasteberry",
   "second_check": "confirmed"
  },
  "mood.irritability": {
   "level": "ADJACENT",
   "why": "The brand markets it for PMS mood swings and irritability, and chasteberry trials report PMS mood benefits with high risk of bias.",
   "source": "https://humnutrition.com/product/19/moody-bird"
  }
 },
 "p-inositol-wholesome": {
  "cycle.irregular": {
   "level": "SECONDARY",
   "why": "In women with PCOS, inositol made regular cycles more likely than placebo.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
   "second_check": "confirmed"
  },
  "hair.excess": {
   "level": "ADJACENT",
   "why": "Inositol modestly lowered testosterone in PCOS trials, but it is not a hair-growth treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/"
  },
  "bloating.cycle_related": {
   "level": "REMOVE",
   "why": "Nothing on the brand page or in the inositol evidence supports bloating relief.",
   "source": "https://wholesomestory.com/products/myo-d-chiro-inositol"
  },
  "bloating.unspecified": {
   "level": "REMOVE",
   "why": "Nothing on the brand page or in the inositol evidence supports bloating relief.",
   "source": "https://wholesomestory.com/products/myo-d-chiro-inositol"
  },
  "bloating.digestive": {
   "level": "REMOVE",
   "why": "Nothing on the brand page or in the inositol evidence supports bloating relief.",
   "source": "https://wholesomestory.com/products/myo-d-chiro-inositol"
  }
 },
 "p-ka-chava-chocolate-ka-chava-all-in-one-nutrition-shake": {
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "It is a meal shake; the brand makes no vaginal-health claim.",
   "source": "https://www.kachava.com/products/chocolate"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "It is a meal shake; the brand makes no vaginal-health claim.",
   "source": "https://www.kachava.com/products/chocolate"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "A meal shake does not treat BV, which needs prescription antibiotics.",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "It is a meal shake; the brand makes no vaginal-health or antifungal claim.",
   "source": "https://www.kachava.com/products/chocolate"
  },
  "metabolic.weight": {
   "level": "ADJACENT",
   "why": "Swapping a meal for a measured 240-calorie shake can support a weight plan, as meal-replacement programmes show modest extra loss.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/30675990/"
  },
  "digestive.constipation": {
   "level": "ADJACENT",
   "why": "Each serving adds 6 g of fiber, and more fiber with fluids is first-line care for constipation.",
   "source": "https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/treatment"
  }
 },
 "p-karma-water-karma-energy-stick-packs": {
  "cognition.concentration": {
   "level": "SECONDARY",
   "why": "150 mg of caffeine reliably boosts alertness and attention for a few hours.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/27612937/",
   "second_check": "confirmed"
  },
  "cognition.brain_fog": {
   "level": "ADJACENT",
   "why": "Caffeine can make you feel more alert, but it does not fix causes of brain fog like poor sleep or low iron.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/27612937/"
  }
 },
 "p-kindra-desire-moisture-supplement": {
  "sexual.libido": {
   "level": "ADJACENT",
   "why": "It is made for desire, but evidence is limited to mixed maca trials and lab work on the damiana extract.",
   "source": "https://doi.org/10.1016/j.phyplu.2022.100326",
   "second_check": "The cited review covers only maca (57 studies, heterogeneous, unclear bias, no meta-analysis possible) with no libido numbers and nothing on damiana; Kindra has 300 mg damiana + 300 mg maca + 100 mg pine bark, and its '92%' figure has no design given."
  }
 },
 "p-ladywell-daily-hormone-balance-capsules": {
  "cycle.breast_tenderness": {
   "level": "ADJACENT",
   "why": "It contains chasteberry, which has some low-to-moderate quality support for PMS breast pain; the dose isn't stated on the brand page.",
   "source": "https://www.nccih.nih.gov/health/chasteberry"
  },
  "mood.cycle_related": {
   "level": "ADJACENT",
   "why": "Chasteberry and saffron have small, biased trials suggesting mood benefits, and the brand sells it for PMS mood swings.",
   "source": "https://getladywell.com/products/daily-hormone-balance-capsules"
  }
 },
 "p-life-extension-menopause-relief-formerly-menopause-731-30-enteric-co": {
  "vasomotor.hot_flashes": {
   "level": "STRONG",
   "why": "ERr 731 at this 4 mg dose has its own placebo-controlled trials showing fewer menopause symptoms including hot flashes, though experts still favor proven treatments.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/42416823/",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "The brand sells it for night sweats, and the trials' symptom scores include sweating.",
   "source": "https://www.lifeextension.com/vitamins-supplements/item02204/menopause-731",
   "second_check": "confirmed"
  },
  "mood.irritability": {
   "level": "ADJACENT",
   "why": "The brand cites trial reductions in irritability and mood swings as part of overall menopause scores.",
   "source": "https://www.lifeextension.com/vitamins-supplements/item02204/menopause-731"
  }
 },
 "p-life-extension-serene-sleep-30-softgels": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It is sold to calm the mind before bed, and small trials suggest ashwagandha may lower stress.",
   "source": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/"
  }
 },
 "p-magna-magna-magnesium-powered-electrolytes": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Magnesium has only small, low-certainty sleep benefits, and the brand suggests drinking it in the morning or around workouts.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33865376/"
  }
 },
 "p-maryruth-s-melatonin-free-sleep-gummies-strawberry-60-count": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Chamomile improved generalized anxiety scores in small trials, and the brand sells it for a calm mood.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31006899/"
  }
 },
 "p-maryruth-s-organic-menopause-gummies-strawberry-60-count": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "It is sold for hot flashes and has black cohosh, but trials of black cohosh show no clear benefit over placebo and the dose isn't disclosed.",
   "source": "https://www.nccih.nih.gov/health/black-cohosh"
  }
 },
 "p-menolabs-menofit-probiotic-menopause-relief-metabolism-support": {
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "MenoLabs markets it for hot flashes, metabolism and gut health, not vaginal health, and names no vaginal strains.",
   "source": "https://menolabs.com/products/menofit-probiotic-menopause-relief-supplement-plus-metabolism-support"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "MenoLabs makes no vaginal odor claim for this product.",
   "source": "https://menolabs.com/products/menofit-probiotic-menopause-relief-supplement-plus-metabolism-support"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "No BV claim; BV needs prescription antibiotics per CDC.",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "MenoLabs makes no yeast-infection claim for this product.",
   "source": "https://menolabs.com/products/menofit-probiotic-menopause-relief-supplement-plus-metabolism-support"
  },
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "It contains probiotics and prebiotics for gut health, but effects are strain-specific and its strains aren't named on the page.",
   "source": "https://www.nccih.nih.gov/health/probiotics-usefulness-and-safety"
  }
 },
 "p-metamucil-psyllium-orange": {
  "bloating.cycle_related": {
   "level": "REMOVE",
   "why": "Fiber supplements tend to add gas and bloating at first rather than relieve period bloating.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/35816465/"
  },
  "bloating.unspecified": {
   "level": "REMOVE",
   "why": "Fiber supplements caused more flatulence than placebo in trials, and the label warns of minor bloating as you adjust.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/35816465/"
  }
 },
 "p-micro-ingredients-myo-d-chiro-inositol-powder": {
  "condition_support.pcos": {
   "level": "SECONDARY",
   "why": "This 40:1 inositol mix at 2 g a day matches doses that improved cycles and insulin measures in PCOS trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
   "second_check": "Inositol meta-analysis supports cycle regularity and insulin markers in PCOS (RR 1.79 regular cycles), and the powder is 2,000 mg myo + 50 mg DCI; but it is marketed for general 'women's health balance', not designed for PCOS, so STRONG is too high."
  },
  "cycle.irregular": {
   "level": "SECONDARY",
   "why": "In women with PCOS, inositol made regular cycles more likely than placebo.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
   "second_check": "confirmed"
  },
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "Inositol improved ovulation in PCOS, but evidence for pregnancy or live birth is very low quality.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/30570133/"
  }
 },
 "p-milamend-hormone-balance-myo-inositol-supplement-for-pcos-pmos": {
  "cycle.irregular": {
   "level": "SECONDARY",
   "why": "Its 2 g inositol blend is in the range that made cycles more regular in PCOS trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
   "second_check": "confirmed"
  }
 },
 "p-momotaro-urinary-tract-supplement": {
  "cognition.concentration": {
   "level": "REMOVE",
   "why": "The brand page makes no focus or concentration claim and nothing in the formula targets it.",
   "source": "https://momotaroapotheca.com/products/the-uti-supplement"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "Only a traditional-use claim for Oregon grape supports BV; CDC says BV needs prescription antibiotics.",
   "source": "https://www.cdc.gov/bacterial-vaginosis/about/index.html"
  }
 },
 "p-moon-juice-magnesi-om": {
  "digestive.constipation": {
   "level": "ADJACENT",
   "why": "Most of its magnesium is citrate, which draws water into the bowel; the brand pitches it for regularity.",
   "source": "https://moonjuice.com/products/magnesi-om-magnesium-supplement"
  }
 },
 "p-nature-made-folic-acid-400": {
  "pregnancy.prenatal": {
   "level": "STRONG",
   "why": "400 mcg of folic acid daily before and during early pregnancy is the dose NIH recommends to help prevent neural tube defects.",
   "source": "https://ods.od.nih.gov/factsheets/Folate-Consumer/",
   "second_check": "confirmed"
  }
 },
 "p-natures-bounty-d3-125mcg": {
  "condition_support.pcos": {
   "level": "REMOVE",
   "why": "Vitamin D is not an established way to manage PCOS symptoms; NIH's vitamin D page does not list PCOS, and the Endocrine Society advises against extra vitamin D for healthy adults under 75.",
   "source": "https://doi.org/10.1210/clinem/dgae290"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "No source we opened supports vitamin D for general hormone symptoms; the 'hormonal balance' claim is not on the brand page.",
   "source": "https://naturesbounty.com/products/vitamin-d3-5000-iu-150-rapid-release-softgels"
  }
 },
 "p-needed-women-s-collagen-protein": {
  "postpartum.body_skin": {
   "level": "ADJACENT",
   "why": "Oral collagen modestly improved skin hydration and elasticity in trials, and the brand markets it for after pregnancy, but it was not studied in postpartum women.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33742704/"
  }
 },
 "p-nello-superbalance-hormone-balance-drink-mix": {
  "condition_support.pcos": {
   "level": "SECONDARY",
   "why": "Its 2,000 mg myo-inositol is in the range studied in PCOS, where inositol helped cycle regularity and insulin, though the drink is not made for PCOS.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
   "second_check": "confirmed"
  },
  "cycle.irregular": {
   "level": "ADJACENT",
   "why": "Inositol made cycles more regular in women with PCOS; there is no evidence for irregular cycles from other causes.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/"
  },
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "Rhodiola has weak, mixed evidence for fatigue, and the brand markets the drink for steady energy.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22643043/"
  }
 },
 "p-nutrithority-equilibrium-stress-and-hormone-support": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "It has 600 mg ashwagandha, a dose that lowered stress and anxiety scores in trials, though the evidence is low certainty.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36017529/",
   "second_check": "confirmed"
  }
 },
 "p-o-positiv-flo-daily-calm-and-relaxation-capsule": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "The brand sells it for daytime stress and calls it non-drowsy; sleep is only a traditional-use mention, and a passionflower trial found no sleep benefit.",
   "source": "https://opositiv.com/products/flo-daily-calm-and-relaxation-capsules"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It is marketed for stress and relaxation, and ashwagandha has low-certainty trial support for lower stress and anxiety, though this capsule's 125 mg is below the studied 300-600 mg.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36017529/",
   "second_check": "The meta-analysis shows stress benefit at 300-600 mg/d (low certainty); the capsule has 125 mg Sensoril ashwagandha + 200 mg L-theanine + an undisclosed blend (St John's wort, which has drug interactions), so the core dose is below what was studied."
  }
 },
 "p-o-positiv-flo-pms-gummy-vitamins-listed-as-flo-period-relief-gummy-v": {
  "bloating.unspecified": {
   "level": "ADJACENT",
   "why": "It is a PMS gummy; any bloating help would be limited to premenstrual bloating, not bloating in general.",
   "source": "https://opositiv.com/products/flo-pms-gummy-vitamins"
  },
  "bloating.cycle_related": {
   "level": "ADJACENT",
   "why": "Chasteberry and B6 have low-quality evidence for overall PMS symptoms, which include premenstrual bloating, but the gummy is not proven for bloating itself.",
   "source": "https://doi.org/10.1016/j.eurpsy.2017.01.1863",
   "second_check": "The Vitex meta-analysis supports overall PMS symptoms only (g -1.21, high bias, likely overestimate) with no bloating-specific data; FLO hides the chasteberry dose in a 111 mg 3-herb blend (B6 20 mg)."
  },
  "bloating.digestive": {
   "level": "REMOVE",
   "why": "Nothing in it targets digestion; the brand markets it for PMS bloating only.",
   "source": "https://opositiv.com/products/flo-pms-gummy-vitamins"
  },
  "digestive.gas": {
   "level": "REMOVE",
   "why": "Neither B6 nor the herb blend is used for gas, and the brand does not claim it.",
   "source": "https://opositiv.com/products/flo-pms-gummy-vitamins"
  }
 },
 "p-o-positiv-meno-brain-health-and-memory-support-capsules": {
  "cognition.brain_fog": {
   "level": "ADJACENT",
   "why": "Its ingredients have small or indirect evidence, mostly in older adults or people with dementia, and the blend doses are hidden.",
   "source": "https://doi.org/10.1002/14651858.cd005592.pub2"
  }
 },
 "p-o-positiv-meno-healthy-aging-daily-powder": {
  "bone.health": {
   "level": "ADJACENT",
   "why": "Each scoop has 650 mg calcium, which adds to daily intake, but calcium alone gives only small bone-density gains.",
   "source": "https://doi.org/10.1136/bmj.h4183"
  }
 },
 "p-o-positiv-meno-heart-health-and-blood-pressure-support-capsule": {
  "menopause.body_changes": {
   "level": "REMOVE",
   "why": "It is sold for heart health and already-normal blood pressure, not for menopause symptoms, and none of its evidence covers hot flashes, dryness, bone or mood.",
   "source": "https://opositiv.com/products/meno-heart-health-blood-pressure-support-capsules"
  }
 },
 "p-o-positiv-meno-vaginal-moisture-capsules-page-heading-vaginal-moistu": {
  "sexual.libido": {
   "level": "ADJACENT",
   "why": "Fenugreek and maca have small trials suggesting some help with sexual function, but this blend hides its doses and has no study of its own.",
   "source": "https://doi.org/10.1186/s40816-021-00296-y",
   "second_check": "The fenugreek RCT (n=48, 500 mg/day) improved MRS 'sexual problems' only in a high-score subgroup, with no desire measure and no maca data; MENO packs 6 extracts (incl. pueraria mirifica) into an 875 mg blend with undisclosed doses."
  },
  "vaginal.dryness": {
   "level": "ADJACENT",
   "why": "Pueraria mirifica reduced dryness in one small trial at 20-50 mg, but this capsule doesn't say how much it contains; lubricants and moisturizers are the first-line options.",
   "source": "https://doi.org/10.1097/gme.0b013e3180399486"
  }
 },
 "p-o-positiv-preggo-prenatal-probiotic-multivitamin-capsules-collection": {
  "digestive.nausea": {
   "level": "ADJACENT",
   "why": "It has only 20 mg of ginger, a small fraction of what pregnancy nausea trials used, and ginger's evidence is limited.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/26348534/",
   "context": "pregnancy"
  }
 },
 "p-o-positiv-uro-bladder-control-capsules": {
  "urinary.urgency": {
   "level": "ADJACENT",
   "why": "Pumpkin seed has only small uncontrolled studies for overactive bladder, at different doses; bladder training and pelvic floor exercises are first-line.",
   "source": "https://doi.org/10.4103/2225-4110.124355"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "The brand markets it for normal urinary frequency, but the evidence is limited to small, uncontrolled pumpkin seed studies.",
   "source": "https://opositiv.com/products/uro-bladder-control-capsule"
  }
 },
 "p-o-positiv-uro-daily-women-s-probiotic-collagen": {
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "The brand markets it for bloating and it has a probiotic blend, but evidence for probiotics in bloating is low and strain-specific, and strains here are not named.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/"
  }
 },
 "p-o-positiv-uro-hair-growth-volume-capsules-collection-uro-hair-growth": {
  "hair.loss": {
   "level": "SECONDARY",
   "why": "Its Serevelle saw palmetto extract improved hair count vs placebo in one small 6-month trial; minoxidil remains the best-proven option for female pattern hair loss.",
   "source": "https://doi.org/10.1111/jocd.70717",
   "second_check": "confirmed"
  }
 },
 "p-o-positiv-uro-myo-and-d-chiro-inositol-gummy-chews": {
  "condition_support.pcos": {
   "level": "SECONDARY",
   "why": "Inositol at about this dose helped cycle regularity and insulin markers in women with PCOS, though the brand does not market it for PCOS.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
   "second_check": "confirmed"
  },
  "cycle.irregular": {
   "level": "ADJACENT",
   "why": "The brand markets it for regular periods; inositol's cycle evidence comes only from women with PCOS.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/"
  }
 },
 "p-o-positiv-uro-urinary-tract-health-capsules": {
  "urinary.burning": {
   "level": "REMOVE",
   "why": "Burning when you pee can mean an active infection that needs a clinician; cranberry is not a treatment for an existing UTI.",
   "source": "https://www.nccih.nih.gov/health/cranberry"
  },
  "urinary.frequency": {
   "level": "REMOVE",
   "why": "Frequency from a UTI needs diagnosis and usually antibiotics; cranberry only modestly lowers the chance of future UTIs.",
   "source": "https://www.nccih.nih.gov/health/cranberry"
  },
  "urinary.urgency": {
   "level": "REMOVE",
   "why": "Urgency from a UTI needs diagnosis and treatment; NCCIH says cranberry is not recommended to treat an existing UTI.",
   "source": "https://www.nccih.nih.gov/health/cranberry"
  }
 },
 "p-o-positiv-uro-urinary-tract-health-gummies": {
  "urinary.burning": {
   "level": "REMOVE",
   "why": "Burning when you pee can mean an active infection that needs a clinician; cranberry is not a treatment for an existing UTI.",
   "source": "https://www.nccih.nih.gov/health/cranberry"
  },
  "urinary.frequency": {
   "level": "REMOVE",
   "why": "Frequency from a UTI needs diagnosis and usually antibiotics; cranberry only modestly lowers the chance of future UTIs.",
   "source": "https://www.nccih.nih.gov/health/cranberry"
  },
  "urinary.urgency": {
   "level": "REMOVE",
   "why": "Urgency from a UTI needs diagnosis and treatment; NCCIH says cranberry is not recommended to treat an existing UTI.",
   "source": "https://www.nccih.nih.gov/health/cranberry"
  }
 },
 "p-o-positiv-uro-vaginal-moisture-and-mood-capsules": {
  "sexual.libido": {
   "level": "ADJACENT",
   "why": "Its 600 mg ashwagandha matches the dose that improved sexual function scores in a small trial in women, though this blend has no study of its own.",
   "source": "https://doi.org/10.1155/2015/284154",
   "second_check": "Pilot RCT (n=50): ashwagandha (KSM-66-type) 300 mg twice daily improved FSFI total, arousal, lubrication, orgasm and satisfaction, but desire was not among the significant domains; the capsule has 600 mg KSM-66."
  },
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "600 mg ashwagandha a day lowered stress and anxiety scores in trials, though the evidence is low certainty.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36017529/",
   "second_check": "confirmed"
  }
 },
 "p-o-positiv-uro-vaginal-moisture-suppository": {
  "vaginal.dryness": {
   "level": "STRONG",
   "why": "It is a hormone-free vaginal insert made for dryness, and vaginal hyaluronic acid improved dryness-related measures in trials.",
   "source": "https://doi.org/10.1002/ijgo.70887",
   "second_check": "confirmed"
  },
  "pain.sexual": {
   "level": "SECONDARY",
   "why": "The brand says to insert it before sex for comfort, and hyaluronic acid improved sexual function scores in postmenopausal women; note it can't be used with latex or polyisoprene condoms.",
   "source": "https://opositiv.com/products/uro-vaginal-moisture-suppository",
   "second_check": "confirmed"
  }
 },
 "p-o-positiv-uro-women-s-probiotic-capsule": {
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "The brand markets it for bloating and gas, but probiotic evidence for bloating is low and strain-specific, and per-strain amounts aren't listed.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/"
  },
  "digestive.gas": {
   "level": "ADJACENT",
   "why": "A Bacillus coagulans strain eased after-meal gas symptoms in one small trial; this capsule lists B. coagulans but not which strain.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19922649/"
  }
 },
 "p-olly-balanced-perimeno-hormone-and-mood-support": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "OLLY says the fenugreek helps hot flashes; one trial of the same FenuSMART extract at twice this dose eased menopause symptoms, but hormone therapy is far better proven.",
   "source": "https://doi.org/10.1002/ptr.5680"
  },
  "metabolic.weight": {
   "level": "ADJACENT",
   "why": "Chromium lowered weight by under 1 kg on average in trials, an effect of unclear real-world value.",
   "source": "https://doi.org/10.1111/cob.12313"
  }
 },
 "p-omi-wellbeauty-hair-growth-peptides-gummies-hair-growth-gummies-with": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "The brand's own 90-day study reports less shedding but gives no size or design and says results reflect less shedding, not regrowth; biotin hasn't beaten placebo for hair.",
   "source": "https://omiwellbeauty.com/products/hair-growth-peptides-gummies"
  }
 },
 "p-ora-organic-hormonal-balance-and-support-capsules-sold-at-retailers": {
  "cycle.pms": {
   "level": "ADJACENT",
   "why": "The brand markets it for PMS, but we found no trials of ashwagandha, maca or this blend for PMS.",
   "source": "https://ora.organic/products/hormonal-balance-support-capsules"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It has 300 mg ashwagandha per serving, at the low end of doses that eased stress and anxiety in trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36017529/"
  }
 },
 "p-perelel-conception-support-pack": {
  "pregnancy.prenatal": {
   "level": "SECONDARY",
   "why": "It is a preconception prenatal with folate, iron, iodine and DHA, but Perelel says to switch to a trimester pack once pregnant.",
   "source": "https://perelelhealth.com/products/conception-support-pack",
   "second_check": "confirmed"
  }
 },
 "p-perelel-daily-iron-ease": {
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "If tiredness comes from low iron, iron can help; in a placebo trial it eased fatigue mainly in women with low ferritin.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/12763985/",
   "second_check": "RCT (n=144 non-anaemic women): 80 mg/day iron cut fatigue 29% vs 13% (P=0.004), only in those with ferritin <=50; Iron Ease gives 15 mg iron, about a fifth of the trial dose."
  },
  "period.heavy": {
   "level": "ADJACENT",
   "why": "It helps replace iron lost to heavy periods, but it does not make bleeding lighter.",
   "source": "https://ods.od.nih.gov/factsheets/Iron-Consumer/"
  },
  "cognition.concentration": {
   "level": "ADJACENT",
   "why": "Trouble concentrating is a symptom of iron deficiency, so iron may help only if your iron is low.",
   "source": "https://medlineplus.gov/ency/article/000584.htm"
  },
  "cognition.brain_fog": {
   "level": "ADJACENT",
   "why": "Foggy thinking can come from low iron; this only helps when iron deficiency is the cause.",
   "source": "https://ods.od.nih.gov/factsheets/Iron-Consumer/"
  },
  "postpartum.recovery": {
   "level": "ADJACENT",
   "why": "Iron for postpartum iron deficiency may slightly ease fatigue, per a Cochrane review.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39670550/"
  }
 },
 "p-perelel-fertility-support": {
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "ASRM finds little evidence antioxidants raise natural conception odds; CoQ10 data come from IVF patients.",
   "source": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021"
  }
 },
 "p-perelel-hormonal-balance-support": {
  "cycle.irregular": {
   "level": "SECONDARY",
   "why": "Inositol helped cycles become more regular in women with PCOS, and the brand markets this for regular cycles.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
   "second_check": "confirmed"
  },
  "hair.excess": {
   "level": "ADJACENT",
   "why": "Inositol and berberine lowered testosterone in PCOS trials, but effects on unwanted hair were not shown.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31915452/"
  },
  "skin.acne": {
   "level": "REMOVE",
   "why": "No acne study of these ingredients was found; the brand's acne claim rests on DIM with no cited evidence, so skin.hormonal at a low level is enough.",
   "source": "https://perelelhealth.com/products/hormonal-balance-support"
  },
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "Inositol improved ovulation in PCOS, but evidence on pregnancy and live birth is lacking, and it is stopped once pregnant.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28544572/"
  }
 },
 "p-perelel-synbiotic-greens-powder": {
  "vaginal.discharge": {
   "level": "REMOVE",
   "why": "The brand page makes no vaginal health claim; it is a gut and digestion greens powder.",
   "source": "https://perelelhealth.com/products/synbiotic-greens-powder"
  },
  "vaginal.odor": {
   "level": "REMOVE",
   "why": "The brand page makes no vaginal health claim; its Bacillus probiotic is not a vaginal strain.",
   "source": "https://perelelhealth.com/products/synbiotic-greens-powder"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "No vaginal health claim or BV evidence; it is marketed for gut health.",
   "source": "https://perelelhealth.com/products/synbiotic-greens-powder"
  },
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "No vaginal health claim or yeast evidence; it is marketed for gut health.",
   "source": "https://perelelhealth.com/products/synbiotic-greens-powder"
  },
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "The brand cites a trial where women reported less gas and bloating, but a placebo-controlled pilot of its probiotic found little change in GI symptoms.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33671071/"
  },
  "digestive.constipation": {
   "level": "ADJACENT",
   "why": "It adds 2 g of inulin fiber per scoop, a small part of the fiber first-line constipation care relies on.",
   "source": "https://perelelhealth.com/products/synbiotic-greens-powder"
  }
 },
 "p-perelel-women-s-daily-vitamin-trio": {
  "energy.fatigue": {
   "level": "REMOVE",
   "why": "It has no iron and the brand makes no energy claim; it is a general multivitamin, omega-3 and collagen pack.",
   "source": "https://perelelhealth.com/products/womens-daily-vitamin-trio"
  }
 },
 "p-ph-d-feminine-health-boric-acid-suppositories": {
  "vaginal.odor": {
   "level": "SECONDARY",
   "why": "The brand sells it to control vaginal odor overnight, but a new fishy odor can be BV, so get checked if it keeps coming back.",
   "source": "https://www.phdfemininehealth.com/products/boric-acid-vaginal-suppositories",
   "second_check": "600 mg boric acid sold for odor control, but the page cites no studies (only 'clinically studied'); with no real support it falls short of STRONG, and recurrent odor may be BV, which needs evaluation."
  }
 },
 "p-ph-d-feminine-health-creatine-menopause-relief": {
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "Creatine builds strength when paired with resistance training, but this is a small dose in a menopause blend, not a training supplement.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/29138605/"
  },
  "cognition.concentration": {
   "level": "ADJACENT",
   "why": "Creatine studies show modest memory and processing-speed gains, not overall focus; evidence is low certainty.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/39070254/"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "One specific rhubarb extract eased menopause scores in trials, but black cohosh was no better than placebo for hot flashes, and this product's extract is not that one.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38646867/"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "The brand markets it for night sweats; herbal evidence is mixed and not for this exact formula.",
   "source": "https://www.phdfemininehealth.com/products/creatine-menopause-relief"
  }
 },
 "p-ph-d-feminine-health-menopause-sleep-relief": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Made for sleep, and its ingredients show small sleep benefits in trials, but at lower doses than studied and without a study of this blend.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34559859/",
   "second_check": "confirmed"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Chamomile improved generalized anxiety scores in small trials, and the brand says it calms the mind.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31006899/"
  }
 },
 "p-pink-stork-menopause-support-60-capsules": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Ashwagandha has small sleep benefits in trials, but sleep is not this blend's main claim and there is no study of the product.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34559859/"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "The brand markets it for hot flash comfort, but black cohosh was not better than placebo for hot flushes in a Cochrane review.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22972105/"
  },
  "mood.swings": {
   "level": "ADJACENT",
   "why": "Ashwagandha lowered menopause symptom scores including mood items in one perimenopause trial; the brand claims balanced mood.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/34553463/"
  }
 },
 "p-plant-people-wonder-sleep-sleep-and-recovery-gummies-wondersleep-mus": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "The brand claims less stress and anxiety, and saffron and chamomile showed small calming effects in trials, not for this gummy.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31006899/"
  }
 },
 "p-poof-poofcorp-com-founder-named-only-as-annie-no-legal-entity-or-loc": {
  "energy.fatigue": {
   "level": "REMOVE",
   "why": "The brand makes no energy claim and the multivitamin lists no iron; it is a general daily vitamin pack.",
   "source": "https://poofcorp.com/products/the-poof-pack"
  }
 },
 "p-proov-balance-bundle": {
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "It is sold for luteal and implantation support, but ASRM says it is unclear that treating a short luteal phase improves pregnancy odds.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33827766/"
  },
  "fertility.support": {
   "level": "ADJACENT",
   "why": "Chasteberry evidence for infertility is insufficient, and over-the-skin progesterone raised blood levels only slightly in a small study.",
   "source": "https://www.nccih.nih.gov/health/chasteberry"
  },
  "cycle.pms": {
   "level": "ADJACENT",
   "why": "The capsule's chasteberry may ease some PMS symptoms, though the studies are low to moderate quality.",
   "source": "https://www.nccih.nih.gov/health/chasteberry"
  }
 },
 "p-rael-hormone-balance-supplement": {
  "cycle.irregular": {
   "level": "SECONDARY",
   "why": "Rael markets it for regular cycles, and inositol at a 40:1 ratio made cycles more regular in women with PCOS.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36703143/",
   "second_check": "confirmed"
  },
  "fertility.support": {
   "level": "ADJACENT",
   "why": "It has 400 mcg folic acid, the one supplement ASRM recommends when trying to conceive.",
   "source": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021"
  }
 },
 "p-remifemin": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Remifemin is a standardized black cohosh made for hot flushes, but a Cochrane review found black cohosh no better than placebo for hot flushes.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22972105/"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "The brand lists sweating among the menopause complaints it targets; evidence for black cohosh is inconclusive.",
   "source": "https://www.remifemin.com/"
  }
 },
 "p-ritual-perimenopause-health": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Ritual claims shatavari may improve sleep, but the page cites no study and none was found.",
   "source": "https://ritual.com/products/perimenopause-health"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Ritual markets it for hot flashes; evening primrose oil reduced hot flashes in a small trial without a placebo group, at a higher dose than this.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/29619387/"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "The brand says it eases night sweats; evidence for its herbs is limited.",
   "source": "https://ritual.com/products/perimenopause-health"
  }
 },
 "p-rugby-vitamin-b6-25": {
  "digestive.nausea": {
   "level": "SECONDARY",
   "why": "B6 eased pregnancy nausea more than placebo in a trial of 25 mg tablets, and ACOG recommends it under a doctor's care.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminB6-Consumer/",
   "second_check": "confirmed",
   "context": "pregnancy"
  },
  "cycle.pms": {
   "level": "SECONDARY",
   "why": "A review of 9 trials found B6 helped overall PMS symptoms, though the trials were low quality.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/10334745/",
   "second_check": "confirmed"
  },
  "mood.cycle_related": {
   "level": "ADJACENT",
   "why": "Some studies suggest B6 may ease premenstrual moodiness, but evidence is uncertain.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminB6-Consumer/"
  },
  "mood.irritability": {
   "level": "ADJACENT",
   "why": "ODS says some studies suggest B6 may ease PMS irritability; scientists are not yet certain.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminB6-Consumer/"
  },
  "mood.swings": {
   "level": "ADJACENT",
   "why": "Any help is limited to cycle-linked mood changes, and the evidence is uncertain.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminB6-Consumer/"
  },
  "bloating.cycle_related": {
   "level": "ADJACENT",
   "why": "ODS lists bloating among PMS symptoms B6 may ease, but the benefit is not established.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminB6-Consumer/"
  }
 },
 "p-semaine-health-semaine-health-hormone-balance-formerly-the-daily": {
  "mood.irritability": {
   "level": "ADJACENT",
   "why": "Its 20 mg of B6 is in the range some studies suggest may ease PMS irritability; the brand's own study had no placebo.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminB6-Consumer/"
  }
 },
 "p-spearmint-pcos": {
  "hair.excess": {
   "level": "ADJACENT",
   "why": "Spearmint tea lowered free testosterone in a small PCOS trial, but measured hair growth did not change in 30 days.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/19585478/"
  }
 },
 "p-stonehenge-health-for-women-menopause-support": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "The brand markets it for sleep and its ashwagandha has small sleep benefits, but sleep is one of many claims and not its main evidence.",
   "source": "https://stonehengehealth.com/products/for-women-menopause-support"
  },
  "vasomotor.hot_flashes": {
   "level": "SECONDARY",
   "why": "Its main ingredient, EstroG-100, lowered menopause symptom scores in small placebo-controlled trials, though this exact formula is untested.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/21887807/",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "Night sweats are part of the menopause scores EstroG-100 improved in a small trial; the brand markets it for night sweats.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/21887807/"
  },
  "mood.swings": {
   "level": "ADJACENT",
   "why": "EstroG-100 with GABA improved mood swings in one trial, and ashwagandha lowered menopause symptom scores in another; neither tested this formula.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/40663563/"
  }
 },
 "p-stripes-the-dream-date-good-night-sleep-support-supplement": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Made for sleep with melatonin, which modestly shortens time to fall asleep; the full blend is untested.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/23691095/",
   "second_check": "confirmed"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Stripes says red clover helps nighttime hot flashes, but a Cochrane review found red clover no better than placebo.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/24323914/"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "why": "Marketed for night sweats; red clover evidence is weak, so any help is mostly through better sleep.",
   "source": "https://stripesbeauty.com/products/the-dream-date"
  }
 },
 "p-stripes-the-support-system-vaginal-ph-balancing-probiotic-supplement": {
  "vaginal.yeast": {
   "level": "REMOVE",
   "why": "Its single strain's study looked at Gardnerella (a BV bacterium), not yeast, and the brand makes no yeast claim.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32383767/"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Sold for vaginal pH in menopause, but its strain was studied in healthy younger women, not menopausal women.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32383767/"
  }
 },
 "p-thorne-5-mthf-1-mg": {
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "Folate is recommended before conception, but the proven form is folic acid; this does not raise the odds of getting pregnant.",
   "source": "https://www.cdc.gov/folic-acid/about/index.html"
  },
  "fertility.support": {
   "level": "ADJACENT",
   "why": "ASRM recommends folate (as folic acid) when trying to conceive; methylfolate lacks the same direct evidence.",
   "source": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021"
  }
 },
 "p-thorne-hormone-advantage-formerly-dim-advantage-sku-sp684": {
  "cycle.pms": {
   "level": "ADJACENT",
   "why": "Thorne markets it for premenstrual breast tenderness and mood, but no DIM study of PMS symptoms was found.",
   "source": "https://www.thorne.com/products/dp/hormone-advantage"
  },
  "cycle.breast_tenderness": {
   "level": "ADJACENT",
   "why": "Breast tenderness is the brand's named use, though human DIM studies looked at estrogen markers, not breast pain.",
   "source": "https://www.thorne.com/products/dp/hormone-advantage"
  }
 },
 "p-thorne-magnesium-citramate": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Thorne markets it for heart and muscles, not sleep; oral magnesium modestly shortened time to fall asleep in older adults with low-quality evidence.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33865376/"
  }
 },
 "p-traditional-medicinals-healthy-cycle-raspberry-leaf-menstrual-cycle": {
  "pain.menstrual_cramp": {
   "level": "ADJACENT",
   "why": "A warm caffeine-free tea with some ginger; ginger capsules eased period pain in trials, but this tea's amounts are not stated.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33842121/"
  }
 },
 "p-ubiquinol-thorne": {
  "fertility.ttc": {
   "level": "ADJACENT",
   "why": "CoQ10 evidence comes from IVF patients with low ovarian reserve; ASRM finds little evidence antioxidants help natural conception.",
   "source": "https://www.asrm.org/practice-guidance/practice-committee-documents/optimizing-natural-fertility-a-committee-opinion-2021"
  },
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "Thorne markets it for cell energy, but no study of CoQ10 for everyday fatigue in women was found.",
   "source": "https://www.thorne.com/products/dp/ubiquinol"
  }
 },
 "p-urban-moonshine-original-digestive-bitters-original-bitters": {
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "Made for occasional bloating and indigestion, but evidence for herbal bitters is weak and indirect.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/37323050/",
   "second_check": "The source is a Cochrane review of non-Chinese herbs for functional dyspepsia (very low certainty) that never covers bitters or bloating; only ginger (also in the blend) shows a low-certainty dyspepsia effect."
  },
  "bloating.unspecified": {
   "level": "ADJACENT",
   "why": "The brand sells it for occasional bloating, but no trial has tested bitters for bloating itself.",
   "source": "https://urbanmoonshine.com/products/original-bitters",
   "second_check": "The brand markets it for occasional gas/bloating but cites no studies, only traditional use; there is no trial support for bloating."
  }
 },
 "p-wellbel-women-hair-skin-and-nails-supplement-bundle-listed-as-wellbe": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "Made for thinning hair in women 45+; saw palmetto has limited supportive evidence, and the brand's results come from its own user survey.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33313047/",
   "second_check": "Saw palmetto review (5 RCTs + 2 cohorts, oral 100-320 mg) found limited, low-quality evidence with sex not specified; Wellbel hides saw palmetto in a proprietary blend, and its results are a 192-user internal survey."
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "It targets menopause-related hair thinning only, not the core menopause symptoms.",
   "source": "https://wellbel.com/products/menopause-hair-skin-nails-supplement"
  }
 },
 "p-winx-uti-daily-defense": {
  "urinary.recurrent_uti": {
   "level": "SECONDARY",
   "why": "Designed to help prevent repeat UTIs; cranberry has modest, inconsistent evidence, and a large trial found d-mannose alone did not cut recurrences.",
   "source": "https://www.nccih.nih.gov/health/cranberry",
   "second_check": "confirmed"
  }
 },
 "p-womaness-active-glow-hair-skin-joint-dietary-supplement": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "Marketed for thinning hair, but biotin only helps people who are deficient.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28879195/"
  }
 },
 "p-your-signature-supplements-hormone-balancer-100-capsules": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Sold for menopause support, but its main herb, black cohosh, did not beat placebo in a Cochrane review.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/22972105/"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Black cohosh is often used for hot flashes, but trials show little or no benefit over placebo.",
   "source": "https://ods.od.nih.gov/factsheets/BlackCohosh-HealthProfessional/"
  },
  "cycle.pms": {
   "level": "ADJACENT",
   "why": "Contains a small amount of vitex, which has low-quality evidence for easing PMS symptoms.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28237870/"
  }
 },
 "p-zinc": {
  "skin.acne": {
   "level": "SECONDARY",
   "why": "A meta-analysis found zinc supplements reduced inflamed acne bumps, though it is not a first-line acne treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/32860489/",
   "second_check": "confirmed"
  },
  "hormonal.general": {
   "level": "REMOVE",
   "why": "The brand markets it for immune, skin, eye and prostate health, not hormone balance.",
   "source": "https://www.gardenoflife.com/products/our-brands/vitamin-code/vitamin-code-raw-zinc-vegan-capsules"
  }
 },
 "p-cora-organic-tampons": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-kotex-tampon": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-lola-tampon": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-natracare-tampon": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-ob-original-multipack-40": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-ob-original-multipack-80": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-ob-original-regular-40": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-ob-original-super-40": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-ob-original-super-plus-40": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-ob-original-ultra-40": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-ob-tampon": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-organyc-tampon": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-playtex-sport": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-rael-regular-super-slim-applicator-tampons-made-with-organic-cotton": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-rif-care-organic-cotton-biodegradable-smooth-applicator-tampons-regu": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-rif-care-organic-cotton-non-applicator-tampons": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  },
  "period.heavy": {
   "level": "ADJACENT",
   "why": "Only Regular absorbency is sold, which the brand says suits moderate flow days, so it fits heavy days poorly.",
   "source": "https://rifcare.com/products/organic-cotton-tampons"
  }
 },
 "p-tampax-radiant": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-tampontribe-tampons-bulk-buy": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-viv-for-your-v-viv-organic-cotton-tampons": {
  "cycle.spotting": {
   "level": "REMOVE",
   "why": "FDA says not to use tampons for bleeding or discharge that isn't your period; liners suit spotting better.",
   "source": "https://www.fda.gov/medical-devices/menstrual-product-options-facts-and-safe-use/tampons"
  }
 },
 "p-alloy-prescription-skincare-m4-rx-line": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Prescription creams aimed at menopause-related skin dryness and thinning; estriol face-cream evidence is limited and the brand's studies are its own.",
   "source": "https://www.myalloy.com/skincare"
  }
 },
 "p-elektra-health-my-elektra-inc-elektra-health-menopause-clinical-care": {
  "vasomotor.hot_flashes": {
   "level": "SECONDARY",
   "why": "A menopause-trained clinician can prescribe hormone therapy, the most effective treatment for hot flashes.",
   "source": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671",
   "second_check": "confirmed"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Night sweats respond to the same hormone and non-hormone treatments a menopause clinician can prescribe.",
   "source": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671",
   "second_check": "confirmed"
  },
  "vaginal.dryness": {
   "level": "ADJACENT",
   "why": "Menopause clinicians can assess dryness and prescribe vaginal estrogen if needed.",
   "source": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671",
   "second_check": "Mayo supports vaginal estrogen for dryness, but Elektra's pages never mention vaginal dryness or vaginal estrogen (only general menopause care and 'sexual health' education)."
  }
 },
 "p-gennev-registered-dietitian-nutritionist-rdn-visits": {
  "metabolic.weight": {
   "level": "SECONDARY",
   "why": "Dietitians help with meal planning, activity and habits that support weight management in midlife.",
   "source": "https://www.gennev.com/about/registered-dietitian-nutritionists/",
   "second_check": "confirmed"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Some diet changes, such as a soy-rich plant-based diet, modestly reduced hot flashes in trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/36253903/"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Gennev dietitians review sleep routines and suggest improvements.",
   "source": "https://www.gennev.com/about/registered-dietitian-nutritionists/"
  },
  "fitness.strength": {
   "level": "ADJACENT",
   "why": "Dietitians give strength, cardio and balance activity guidance alongside nutrition.",
   "source": "https://www.gennev.com/about/registered-dietitian-nutritionists/"
  }
 },
 "p-gennev-weight-management": {
  "metabolic.weight": {
   "level": "STRONG",
   "why": "The program pairs a dietitian with an obesity-medicine doctor who can prescribe Wegovy or Zepbound, which caused 15-21% weight loss in large trials.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/35658024/",
   "second_check": "confirmed"
  }
 },
 "p-twentyeight-health-online-prenatal-care-visit-plus-prenatal-vitamins": {
  "postpartum.lactation": {
   "level": "REMOVE",
   "why": "This is an early-pregnancy visit covering due date, habits, vitamins and referrals; the page does not offer breastfeeding support.",
   "source": "https://www.twentyeighthealth.com/prenatal-care"
  }
 },
 "d-balance-menopause": {
  "cycle.pms": {
   "level": "ADJACENT",
   "why": "Balance covers PMS and PMDD as well as menopause, and tracking symptoms over 2+ cycles is how PMS is identified.",
   "source": "https://balance-app.com/"
  },
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Logging hot flashes helps you and your clinician spot patterns and prepare for a treatment conversation.",
   "source": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671"
  }
 },
 "d-health-her-health-her-app": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "In a study of app users, more regular use was linked to fewer logged menopause symptoms; tracking also helps a clinician choose treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/38159963/"
  },
  "urinary.incontinence": {
   "level": "ADJACENT",
   "why": "The app includes pelvic floor training exercises.",
   "source": "https://apps.apple.com/us/app/id1519199698"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "It offers interactive CBT exercises and deep breathing for stress and worry.",
   "source": "https://apps.apple.com/us/app/id1519199698"
  }
 },
 "d-menolog-listed-as-menelle-perimenopause-tracker": {
  "vasomotor.hot_flashes": {
   "level": "ADJACENT",
   "why": "Logging hot flashes and possible triggers helps you and a clinician see patterns.",
   "source": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671"
  },
  "cycle.irregular": {
   "level": "ADJACENT",
   "why": "Tracking periods shows how cycles change in perimenopause, which Mayo suggests bringing to appointments.",
   "source": "https://www.mayoclinic.org/diseases-conditions/perimenopause/diagnosis-treatment/drc-20354671"
  }
 },
 "d-soonr": {
  "pregnancy.safe_discovery": {
   "level": "REMOVE",
   "why": "Soonr is a preconception habit and cycle tracker; it does not tell you which products are safe in pregnancy.",
   "source": "https://apps.apple.com/us/app/soonr-fertility-for-couples/id6756647515"
  }
 },
 "p-daysy-fertility-tracker": {
  "sexual.contraception": {
   "level": "REMOVE",
   "why": "openFDA lists Daysy as a proceptive (conception-aid) fertility device, not one cleared for birth control, and BBT alone is not very effective at preventing pregnancy.",
   "source": "https://api.fda.gov/device/registrationlisting.json?search=products.openfda.device_name:\"daysy\"+OR+proprietary_name:\"daysy\"&limit=3"
  }
 },
 "p-lumen-metabolism-tracking-device": {
  "metabolic.weight": {
   "level": "ADJACENT",
   "why": "Lumen turns breath readings into food and workout tips; there is no trial showing it causes weight loss.",
   "source": "https://www.lumen.me/shop"
  }
 },
 "p-mavie-mavie-co-llc-per-terms-mavie-inc-548-market-st-pmb-15058-san-f": {
  "mood.low": {
   "level": "ADJACENT",
   "why": "Mavie offers short movement and mindfulness sessions, and exercise modestly eases low mood after birth; it is not mental-health treatment.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/28486363/"
  }
 },
 "p-ovusense-advanced-fertility-monitor-with-ovucore-vaginal-sensor": {
  "cycle.irregular": {
   "level": "SECONDARY",
   "why": "OvuSense is built to track ovulation in irregular cycles, including PCOS, by confirming whether and when ovulation happened.",
   "source": "https://www.ovusense.com/advanced-fertility-monitor/",
   "second_check": "confirmed"
  }
 },
 "p-life-flo-magnesium-lotion-vanilla-scent-8-oz": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Marketed as a bedtime unwind lotion; no evidence the magnesium itself helps sleep.",
   "source": "https://life-flo.com/products/magnesium-lotion"
  }
 },
 "p-mack-s-pillow-soft-silicone-putty-ear-plugs": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "The NHS names earplugs as a way to keep a quiet room when you struggle to sleep.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-mack-s-slim-fit-soft-foam-ear-plugs": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "The NHS names earplugs as a way to keep a quiet room when you struggle to sleep.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-mack-s-dreamgirl-soft-foam-ear-plugs": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "The NHS names earplugs as a way to keep a quiet room when you struggle to sleep.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-hooga-amber-clip-on-book-light": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Lets you read at night with very little blue light, which Harvard Health says suppresses melatonin most.",
   "source": "https://www.health.harvard.edu/staying-healthy/blue-light-has-a-dark-side"
  }
 },
 "p-mellow-sleep-mellow-adjustable-weighted-eye-mask": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "The NHS suggests an eye mask to keep your bedroom dark if you struggle to sleep.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-sleep-or-die-sleep-strips": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "Melatonin may help some people fall asleep sooner, though NCCIH calls the insomnia evidence weak.",
   "source": "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know"
  }
 },
 "p-sleep-or-die-saffron-strips": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Small RCTs found saffron extract improved self-rated sleep quality.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33925432/"
  }
 },
 "p-drowsy-sleep-co-eyelash-protecting-mask": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "The NHS suggests an eye mask to keep your bedroom dark if you struggle to sleep.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-drowsy-sleep-co-featherweight-silk-eye-mask": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "The NHS suggests an eye mask to keep your bedroom dark if you struggle to sleep.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-drowsy-sleep-co-sleep-s-o-s-pillow-spray": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Aromatherapy may modestly help sleep quality in small trials, though NCCIH calls it unproven.",
   "source": "https://www.nccih.nih.gov/health/aromatherapy"
  }
 },
 "p-yogi-bedtime-tea": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A caffeine-free bedtime tea; NCCIH calls valerian evidence inconsistent.",
   "source": "https://www.nccih.nih.gov/health/valerian"
  }
 },
 "p-traditional-medicinals-nighty-night-extra-tea": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Valerian tea for occasional sleeplessness; NCCIH calls the evidence inconsistent.",
   "source": "https://www.nccih.nih.gov/health/valerian"
  }
 },
 "p-olly-sleep-blackberry-zen-gummies": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "Melatonin may help some people fall asleep sooner, though NCCIH calls the insomnia evidence weak.",
   "source": "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know"
  }
 },
 "p-vitafusion-melatonin-3-mg-sugar-free-gummy-140-gummies": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "Melatonin can modestly shorten the time it takes to fall asleep.",
   "source": "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know"
  }
 },
 "p-natural-vitality-calm-powder-orange-16-oz": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A small, low-certainty meta-analysis found magnesium modestly shortened time to fall asleep.",
   "source": "https://api.openalex.org/works?search=oral%20magnesium%20supplementation%20insomnia%20older%20adults%20systematic%20review%20meta-analysis"
  },
  "pain.cycle_headache": {
   "level": "ADJACENT",
   "why": "NIH ODS says magnesium is probably effective for migraine prevention, though doses used often exceed the supplement limit.",
   "source": "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/"
  }
 },
 "p-the-cycle-meno-comfort": {
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "Marketed for menopause only; no evidence it eases symptoms and herbal remedies are not recommended for hot flashes.",
   "source": "https://menopause.org/wp-content/uploads/press-release/nonhormone-therapy-position-statement-release.pdf"
  }
 },
 "p-endosoothe-soothing-tea": {
  "pain.menstrual_cramp": {
   "level": "ADJACENT",
   "why": "Sold for period comfort, but no study shows this tea eases cramps.",
   "source": "https://endosoothe.co.nz/products/soothing-tea?currency=USD"
  }
 },
 "p-endosoothe-belly-tea": {
  "bloating.cycle_related": {
   "level": "ADJACENT",
   "why": "Marketed for bloating, but no study shows ginger tea eases it.",
   "source": "https://endosoothe.co.nz/products/belly-tea?currency=USD"
  },
  "digestive.nausea": {
   "level": "ADJACENT",
   "why": "Ginger may help pregnancy nausea per NCCIH, though at supplement doses, not this tea.",
   "source": "https://www.nccih.nih.gov/health/ginger",
   "context": "pregnancy"
  }
 },
 "p-inner-code-cycle-syncing-tea-ritual-kit": {
  "pain.menstrual_cramp": {
   "level": "SECONDARY",
   "why": "The period blend has ginger and fennel, which small trials link to milder cramps.",
   "source": "https://api.openalex.org/works?search=ginger%20primary%20dysmenorrhea%20meta-analysis%20randomized"
  },
  "bloating.cycle_related": {
   "level": "ADJACENT",
   "why": "Brand claims less pre-period bloating, without a study of the tea.",
   "source": "https://weareinnercode.com/products/cycle-synced-tea-ritual"
  }
 },
 "p-salt-xo-women-s-probiotics-50-billion-cfu-cranberry-vaginal-and-urin": {
  "urinary.recurrent_uti": {
   "level": "ADJACENT",
   "why": "Contains cranberry, which can lower repeat UTI risk, but the dose is not disclosed.",
   "source": "https://www.nccih.nih.gov/health/cranberry"
  },
  "vaginal.discharge": {
   "level": "ADJACENT",
   "capTo": "ADJACENT",
   "why": "Oral probiotic without strain-specific vaginal evidence.",
   "source": null
  },
  "vaginal.odor": {
   "level": "ADJACENT",
   "capTo": "ADJACENT",
   "why": "Oral probiotic without strain-specific vaginal evidence.",
   "source": null
  }
 },
 "p-salt-xo-heal-within-boric-acid-suppositories": {
  "vaginal.yeast": {
   "level": "SECONDARY",
   "why": "CDC uses 600 mg vaginal boric acid for recurrent non-albicans yeast infections.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm"
  },
  "vaginal.bv": {
   "level": "ADJACENT",
   "why": "CDC lists boric acid only within a combined regimen for repeated BV recurrences, based on limited data.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/bv.htm"
  },
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "Odor often comes from BV, so relief depends on the cause being treated.",
   "source": "https://www.cdc.gov/std/treatment-guidelines/bv.htm"
  }
 },
 "p-salt-xo-sweet-release-slippery-elm-vaginal-moisture-support-capsules": {
  "vaginal.dryness": {
   "level": "ADJACENT",
   "why": "Marketed for dryness, but no evidence shows oral slippery elm helps; moisturizers and lubricants are proven options.",
   "source": "https://medlineplus.gov/druginfo/natural/978.html"
  }
 },
 "p-salt-xo-og-yoni-gel": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "External washing can help freshness, but strong odor needs a medical check, not a wash.",
   "source": "https://www.womenshealth.gov/a-z-topics/douching"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "An external scented wash; its BV claim is not backed by studies, and health agencies advise against scented products.",
   "source": null
  },
  "urinary.recurrent_uti": {
   "level": "REMOVE",
   "why": "An external wash does not prevent UTIs; the claim is not backed by studies.",
   "source": null
  }
 },
 "p-salt-xo-seedless-yoni-gel": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "External washing can help freshness, but strong odor needs a medical check, not a wash.",
   "source": "https://www.womenshealth.gov/a-z-topics/douching"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "An external scented wash; its BV claim is not backed by studies, and health agencies advise against scented products.",
   "source": null
  },
  "urinary.recurrent_uti": {
   "level": "REMOVE",
   "why": "An external wash does not prevent UTIs; the claim is not backed by studies.",
   "source": null
  }
 },
 "p-salt-xo-sensitive-yoni-gel": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "External washing can help freshness, but strong odor needs a medical check, not a wash.",
   "source": "https://www.womenshealth.gov/a-z-topics/douching"
  },
  "vaginal.bv": {
   "level": "REMOVE",
   "why": "An external scented wash; its BV claim is not backed by studies, and health agencies advise against scented products.",
   "source": null
  },
  "urinary.recurrent_uti": {
   "level": "REMOVE",
   "why": "An external wash does not prevent UTIs; the claim is not backed by studies.",
   "source": null
  }
 },
 "p-salt-xo-plant-based-foaming-aloe-ph-balancing-wash": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "External washing can help freshness, but strong odor needs a medical check, not a wash.",
   "source": "https://www.womenshealth.gov/a-z-topics/douching"
  }
 },
 "p-salt-xo-ph-balancing-intimate-yoni-soap-bar": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "External washing can help freshness, but strong odor needs a medical check, not a wash.",
   "source": "https://www.womenshealth.gov/a-z-topics/douching"
  }
 },
 "p-salt-xo-all-over-wipes": {
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "External washing can help freshness, but strong odor needs a medical check, not a wash.",
   "source": "https://www.womenshealth.gov/a-z-topics/douching"
  }
 },
 "p-salt-xo-femme-rejuv-oil-for-bikini-line-and-vulva": {
  "vaginal.irritation": {
   "level": "ADJACENT",
   "why": "May ease dryness of outer bikini-line skin, but scented oils can themselves irritate the vulva.",
   "source": "https://www.health.harvard.edu/blog/vulvar-health-navigating-the-nether-regions-2019040116322"
  }
 },
 "p-salt-xo-citrus-detox-bar": {
  "skin.acne": {
   "level": "ADJACENT",
   "why": "A cleanser for breakout-prone skin, but it lacks the benzoyl peroxide AAD recommends.",
   "source": "https://www.aad.org/public/diseases/acne/diy/back-acne"
  }
 },
 "p-salt-xo-erotica-shower-gel": {
  "sexual.libido": {
   "level": "ADJACENT",
   "why": "A scented wash may help some relax, but there is no evidence it raises desire.",
   "source": "https://www.mayoclinic.org/diseases-conditions/low-sex-drive-in-women/diagnosis-treatment/drc-20374561"
  },
  "sexual.wellness": {
   "level": "REMOVE",
   "why": "A shower gel, not a sexual wellness product.",
   "source": null
  }
 },
 "p-salt-xo-sensual-desire-body-oil": {
  "sexual.wellness": {
   "level": "ADJACENT",
   "why": "A massage oil for intimacy; it is not a lubricant and is not latex-safe.",
   "source": "https://www.saltxo.com/products/salt-xo-sensual-desire"
  },
  "vaginal.dryness": {
   "level": "REMOVE",
   "why": "A scented body oil, not a lubricant; oils can weaken latex condoms.",
   "source": null
  },
  "pain.sexual": {
   "level": "REMOVE",
   "why": "A scented body oil, not a lubricant.",
   "source": null
  },
  "sexual.libido": {
   "level": "ADJACENT",
   "capTo": "ADJACENT",
   "why": "Marketed for desire; no evidence beyond mood and massage.",
   "source": null
  }
 },
 "p-lingo-by-abbott-lingo-2-week-plan": {
  "condition_support.pcos": {
   "level": "ADJACENT",
   "why": "Can show glucose responses for people managing insulin resistance, but no study shows it improves PCOS.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31127824/"
  },
  "metabolic.weight": {
   "level": "ADJACENT",
   "why": "Self-tracking aid for diet changes; no proven weight benefit.",
   "source": "https://www.hellolingo.com/products"
  }
 },
 "p-orgain-creatine-powder-fruit-punch": {
  "fitness.strength": {
   "level": "STRONG",
   "why": "Creatine monohydrate increases strength with resistance training in women and men.",
   "source": "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/"
  },
  "menopause.body_changes": {
   "level": "ADJACENT",
   "why": "With resistance training it may help muscle and bone after menopause (review evidence).",
   "source": "https://pubmed.ncbi.nlm.nih.gov/33800439/"
  }
 },
 "p-alice-mushrooms-zen-x-functional-mushroom-chocolates": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "Contains saffron, which has trial evidence for anxiety symptoms, but doses here are unknown.",
   "source": "https://doi.org/10.1093/nutrit/nuz023"
  },
  "mood.low": {
   "level": "ADJACENT",
   "why": "Marketed for a calm, boosted mood; saffron has trial support for depressive symptoms, dose unknown.",
   "source": "https://alicemushrooms.com/products/zen-x-functional-mushroom-chocolates"
  }
 },
 "p-alice-mushrooms-nightcap-nightcap-x-open-mushroom-chocolates": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "Made to help you fall asleep; L-theanine has modest trial support for sleep onset and quality.",
   "source": "https://doi.org/10.1016/j.smrv.2025.102076"
  }
 },
 "p-moon-juice-sleepy-magnesi-om": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "Bedtime powder with low-dose melatonin and L-theanine, which have some evidence for falling asleep faster.",
   "source": "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know"
  }
 },
 "p-moon-juice-neuro-magnesi-om": {
  "cognition.brain_fog": {
   "level": "SECONDARY",
   "why": "Marketed for brain fog; Magtein has small trials for memory, but no link to hormone-related fog is shown.",
   "source": "https://doi.org/10.3389/fnut.2025.1729164"
  },
  "cognition.concentration": {
   "level": "ADJACENT",
   "why": "Contains caffeine and Magtein for focus; evidence is limited.",
   "source": "https://moonjuice.com/products/neuro-magnesi-om"
  }
 },
 "p-moon-juice-superhair": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "A hair supplement, but AAD says most supplements don't change hair growth; minoxidil is first-line.",
   "source": "https://www.aad.org/public/diseases/hair-loss/types/female-pattern",
   "second_check": "lowered Nov 30: SECONDARY is stretched: the card itself cites AAD that supplements don't change hair growth without deficiency; HUM Hair"
  }
 },
 "p-arrae-tribiotic": {
  "bloating.digestive": {
   "level": "SECONDARY",
   "why": "Multi-strain probiotic; ODS says some probiotics may ease IBS bloating, but effects are strain-specific.",
   "source": "https://ods.od.nih.gov/factsheets/Probiotics-HealthProfessional/"
  },
  "digestive.gas": {
   "level": "ADJACENT",
   "why": "ODS notes flatulence declined with tested probiotics in IBS trials; not this product.",
   "source": "https://ods.od.nih.gov/factsheets/Probiotics-HealthProfessional/"
  }
 },
 "p-arrae-tone-creatine-gummies-variety-pack": {
  "fitness.strength": {
   "level": "SECONDARY",
   "why": "5 g creatine per serving; ODS says creatine increases strength in women and men with training.",
   "source": "https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/",
   "second_check": "lowered Nov 30: STRONG conflicts with the card's own first citation (Kazeminasab 2025): gains seen in men were not observed in women (sm"
  }
 },
 "p-hum-nutrition-private-party-vaginal-probiotic-uti-support": {
  "urinary.recurrent_uti": {
   "level": "SECONDARY",
   "why": "Contains cranberry, which may lower repeat UTI risk in women (NCCIH), though the dose here is not stated.",
   "source": "https://www.nccih.nih.gov/health/cranberry"
  },
  "vaginal.odor": {
   "level": "ADJACENT",
   "why": "Brand claims odor and pH support based on a small survey; see a doctor for a new fishy odor (possible BV).",
   "source": "https://www.humnutrition.com/product/54/private-party-vaginal-probiotic"
  }
 },
 "p-hum-nutrition-fan-club-menopause-perimenopause-relief": {
  "vasomotor.hot_flashes": {
   "level": "STRONG",
   "why": "Menopause-only: ERr 731 and a small product RCT showed fewer hot flashes and menopause complaints.",
   "source": "https://doi.org/10.3389/fphar.2026.1831343"
  },
  "vasomotor.night_sweats": {
   "level": "SECONDARY",
   "why": "Menopause-only: night sweats are vasomotor symptoms targeted by the same extract.",
   "source": "https://www.humnutrition.com/product/75/fan-club"
  },
  "menopause.body_changes": {
   "level": "SECONDARY",
   "why": "Menopause-only: marketed for 11 peri/menopause symptoms.",
   "source": "https://www.humnutrition.com/product/75/fan-club"
  }
 },
 "p-hum-nutrition-dream-team-magnesium-with-l-theanine": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "Melatonin-free bedtime powder; L-theanine has modest evidence for falling asleep faster.",
   "source": "https://doi.org/10.1016/j.smrv.2025.102076"
  }
 },
 "p-hum-nutrition-beauty-zzzz-melatonin-for-restful-sleep": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "3 mg melatonin can help you fall asleep when sleep timing is off (NCCIH); weak for chronic insomnia.",
   "source": "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know"
  }
 },
 "p-hum-nutrition-mighty-night-overnight-skin-renewal": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Contains valerian, passionflower and hops, but evidence is inconsistent and AASM advises against valerian for chronic insomnia.",
   "source": "https://www.nccih.nih.gov/health/valerian"
  }
 },
 "p-hum-nutrition-big-chill-stress-focus-supplement": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Marketed for stress symptoms; NCCIH says rhodiola evidence is not reliable enough to judge.",
   "source": "https://www.nccih.nih.gov/health/rhodiola"
  }
 },
 "p-hum-nutrition-ashwagandha-calm-gummies": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Marketed for stress; NCCIH says ashwagandha's effect on anxiety is unclear.",
   "source": "https://www.nccih.nih.gov/health/ashwagandha"
  }
 },
 "p-hum-nutrition-gut-instinct": {
  "bloating.digestive": {
   "level": "ADJACENT",
   "why": "General probiotic; ODS says some strains may ease IBS bloating, but this blend is untested.",
   "source": "https://ods.od.nih.gov/factsheets/Probiotics-HealthProfessional/"
  }
 },
 "p-hum-nutrition-skin-squad-pre-probiotic-for-clear-skin": {
  "skin.acne": {
   "level": "SECONDARY",
   "why": "Probiotics modestly reduced acne lesions in a systematic review; best as an add-on to standard care.",
   "source": "https://doi.org/10.1007/s13555-026-01659-4"
  }
 },
 "p-hum-nutrition-daily-cleanse": {
  "skin.acne": {
   "level": "ADJACENT",
   "why": "Marketed for breakouts, but evidence is a 29-person brand survey.",
   "source": "https://www.humnutrition.com/product/2/daily-cleanse"
  }
 },
 "p-hum-nutrition-hair-strong-gummies": {
  "hair.loss": {
   "level": "ADJACENT",
   "why": "Sold for thinning hair, but its only trial is brand-sponsored and unpublished, and ODS calls biotin evidence for hair weak.",
   "source": "https://ods.od.nih.gov/factsheets/Biotin-HealthProfessional/"
  }
 },
 "p-hum-nutrition-b12-turbo": {
  "energy.fatigue": {
   "level": "SECONDARY",
   "why": "Fatigue is a sign of B12 deficiency; ODS says B12 only helps energy when you are low in it.",
   "source": "https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/"
  }
 },
 "p-azo-bladder-control-with-go-less": {
  "urinary.urgency": {
   "level": "ADJACENT",
   "why": "Sold for occasional urgency; plant-extract evidence for overactive bladder is early, and NIDDK starts with bladder training and pelvic floor exercises.",
   "source": "https://doi.org/10.1186/s13020-024-00884-3"
  },
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Sold for occasional frequency; evidence for these plant extracts is limited.",
   "source": "https://doi.org/10.1186/s13020-024-00884-3"
  }
 },
 "p-intimate-rose-freeze-dried-aloe-vera-supplement-capsules-with-d-mann": {
  "pain.pelvic": {
   "level": "ADJACENT",
   "why": "Sold for IC bladder pain; aloe is widely used by IC patients but lacks strong trials.",
   "source": "https://doi.org/10.1097/ju.0000000000001965.08"
  },
  "cycle.pms": {
   "level": "REMOVE",
   "why": "No PMS evidence for aloe.",
   "source": null
  },
  "mood.cycle_related": {
   "level": "REMOVE",
   "why": "No PMS evidence for aloe.",
   "source": null
  }
 },
 "p-elix-daily-harmony": {
  "mood.low": {
   "level": "ADJACENT",
   "why": "The base formula Xiao Yao San helped depression only as an add-on to antidepressants in small, biased trials (MSKCC).",
   "source": "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/xiao-yao-san"
  }
 },
 "p-elix-yin-time": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Its key herb jujube seed is the base of a formula that improved insomnia in mixed-quality trials; this product isn't studied.",
   "source": "https://doi.org/10.26355/eurrev_202211_30388"
  }
 },
 "p-arrae-calm": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "L-theanine eased stress and anxiety scores in a small 4-week RCT; passionflower evidence is limited (NCCIH).",
   "source": "https://doi.org/10.3390/nu11102362"
  }
 },
 "p-arrae-sleep": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Herbal sleep blend; NCCIH notes the AASM recommends against valerian for chronic insomnia, so CBT-I comes first.",
   "source": "https://www.nccih.nih.gov/health/valerian"
  }
 },
 "p-casper-glow-light": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Supports a dim, dark wind-down routine that the NHS recommends; not a treatment.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-lumie-bodyclock-glow-150-wake-up-light-sad-alarm-clock": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Supports a regular wake time and gentler waking; it does not treat insomnia itself.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-lumie-bodyclock-rise-100-sad-wake-up-light-alarm-clock": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Supports a regular wake time and gentler waking; it does not treat insomnia itself.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-loftie-lamp": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Supports a regular wake time and dim evening light; not a treatment for insomnia.",
   "source": "https://www.nhs.uk/conditions/insomnia/"
  }
 },
 "p-loftie-pm": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "L-theanine modestly improved sleep onset and quality in a 2025 meta-analysis.",
   "source": "https://doi.org/10.1016/j.smrv.2025.102076"
  }
 },
 "p-loftie-sleep-mask": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "The NHS suggests an eye mask to keep your bedroom dark if you struggle to sleep.",
   "source": "https://www.nhs.uk/conditions/insomnia/",
   "second_check": "lowered Nov 30: STRONG is stretched: an eye mask is NHS sleep-hygiene advice, not a treatment. The Cochrane citation covers ICU inpatien"
  }
 },
 "p-modvel-compression-knee-sleeves-2-pack": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "NHS says leg supports can reduce joint pressure; small studies show short-term pain relief from knee sleeves.",
   "source": "https://www.nhs.uk/conditions/osteoarthritis/treatment/"
  }
 },
 "p-homedics-paraspa-plus-paraffin-bath": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "NHS says heat can ease osteoarthritis pain; a small RCT found paraffin plus exercise helped hand OA.",
   "source": "https://doi.org/10.5606/tftrd.2018.1535"
  }
 },
 "p-kineon-move-pro": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "Low-level laser therapy reduced knee osteoarthritis pain in a meta-analysis of placebo-controlled trials.",
   "source": "https://doi.org/10.1136/bmjopen-2019-031142"
  }
 },
 "p-brainmd-same-mood-and-movement-400": {
  "mood.low": {
   "level": "ADJACENT",
   "why": "SAMe is sold for mood, but Cochrane found low-certainty evidence and no clear benefit over placebo.",
   "source": "https://doi.org/10.1002/14651858.CD011286.pub2"
  },
  "pain.joint": {
   "level": "ADJACENT",
   "why": "NCCIH reports SAMe matched NSAIDs in some osteoarthritis studies but not consistently placebo.",
   "source": "https://www.nccih.nih.gov/health/sadenosyllmethionine-same-in-depth"
  }
 },
 "p-life-extension-water-soluble-pumpkin-seed-extract": {
  "urinary.frequency": {
   "level": "ADJACENT",
   "why": "Sold for frequent urination; pumpkin seed evidence is early and uncontrolled.",
   "source": "https://doi.org/10.1186/s13020-024-00884-3"
  },
  "urinary.urgency": {
   "level": "ADJACENT",
   "why": "Sold for bladder control; NIDDK starts with bladder training and pelvic floor exercises.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  },
  "postpartum.lactation": {
   "level": "REMOVE",
   "why": "A pumpkin seed bladder supplement, not a lactation product.",
   "source": null
  }
 },
 "p-reveri-reveri": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "Offers stress and anxiety sessions; its user data show short-term stress drops.",
   "source": "https://doi.org/10.1038/s41746-025-02182-0"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Has a sleep program; no sleep outcome data found.",
   "source": "https://www.reveri.com/"
  }
 },
 "p-rula-rula": {
  "mood.general_anxiety": {
   "level": "STRONG",
   "why": "Clinician-led therapy and psychiatry for anxiety; online CBT has review-level support.",
   "source": "https://doi.org/10.1002/14651858.CD011565.pub2"
  },
  "mood.low": {
   "level": "STRONG",
   "why": "Treats depression by video; telepsychiatry outcomes are comparable to in-person.",
   "source": "https://doi.org/10.5498/wjp.v6.i2.269"
  },
  "care.telehealth": {
   "level": "STRONG",
   "why": "Online therapy and psychiatry, mostly covered by insurance.",
   "source": "https://www.rula.com/"
  },
  "care.find_doctor": {
   "level": "SECONDARY",
   "why": "Matches you with a licensed therapist or prescriber.",
   "source": "https://www.rula.com/"
  }
 },
 "p-terry-naturally-anxiocalm": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "One RCT of this extract found less self-rated anxiety, with mixed overall results.",
   "source": "https://doi.org/10.3390/ph18020264"
  }
 },
 "p-gravity-original-weighted-blanket": {
  "sleep.trouble": {
   "level": "STRONG",
   "why": "An RCT found weighted blankets improved insomnia severity.",
   "source": "https://doi.org/10.5664/jcsm.8636"
  },
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "The same RCT found lower anxiety scores with the weighted blanket.",
   "source": "https://doi.org/10.5664/jcsm.8636"
  }
 },
 "p-thorne-emotion-balance-support": {
  "mood.low": {
   "level": "ADJACENT",
   "why": "Marketed for mood; 5-HTP evidence for depression is too weak to rely on.",
   "source": "https://doi.org/10.1002/14651858.CD003198"
  }
 },
 "p-brainmd-serotonin-mood-support": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "Saffron has moderate evidence for lowering self-rated depression scores.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Saffron lowered self-rated anxiety in pooled trials.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  }
 },
 "p-lumie-halo-sad-and-energy-light-therapy-lamp": {
  "mood.low": {
   "level": "STRONG",
   "why": "Bright 10,000-lux light is a mainstay treatment for winter-pattern seasonal depression (NIMH).",
   "source": "https://www.nimh.nih.gov/health/publications/seasonal-affective-disorder"
  },
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "Brand markets it for energy; SAD includes low energy, but fatigue from other causes needs a different workup.",
   "source": "https://www.lumie.com/en-us/products/halo-us"
  },
  "care.telehealth": {
   "level": "REMOVE",
   "why": "A light-therapy lamp for winter low mood (SAD); not a therapy service or an anxiety/PMDD treatment.",
   "source": null
  },
  "mood.general_anxiety": {
   "level": "REMOVE",
   "why": "A light-therapy lamp for winter low mood (SAD); not a therapy service or an anxiety/PMDD treatment.",
   "source": null
  },
  "mood.irritability": {
   "level": "REMOVE",
   "why": "A light-therapy lamp for winter low mood (SAD); not a therapy service or an anxiety/PMDD treatment.",
   "source": null
  },
  "mood.swings": {
   "level": "REMOVE",
   "why": "A light-therapy lamp for winter low mood (SAD); not a therapy service or an anxiety/PMDD treatment.",
   "source": null
  },
  "mood.pmdd": {
   "level": "REMOVE",
   "why": "A light-therapy lamp for winter low mood (SAD); not a therapy service or an anxiety/PMDD treatment.",
   "source": null
  },
  "mood.cycle_related": {
   "level": "REMOVE",
   "why": "A light-therapy lamp for winter low mood (SAD); not a therapy service or an anxiety/PMDD treatment.",
   "source": null
  }
 },
 "p-lifeseasons-anxie-t-gummies": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Contains ashwagandha, which had small positive stress/anxiety trials; dose here is unknown.",
   "source": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/"
  }
 },
 "p-new-harbinger-the-anxiety-and-worry-workbook-second-edition-the-cogn": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "A CBT self-help workbook; CBT is a main anxiety treatment and self-help books beat waitlist in trials.",
   "source": "https://doi.org/10.1192/bjp.bp.108.060996",
   "second_check": "lowered Nov 30: STRONG is stretched for an unstudied book. The cited RCT is a different social-anxiety self-help program against a waitl"
  },
  "care.telehealth": {
   "level": "REMOVE",
   "why": "An anxiety CBT workbook, not a therapy service or a PMS/PMDD treatment.",
   "source": null
  },
  "mood.irritability": {
   "level": "REMOVE",
   "why": "An anxiety CBT workbook, not a therapy service or a PMS/PMDD treatment.",
   "source": null
  },
  "mood.swings": {
   "level": "REMOVE",
   "why": "An anxiety CBT workbook, not a therapy service or a PMS/PMDD treatment.",
   "source": null
  },
  "mood.pmdd": {
   "level": "REMOVE",
   "why": "An anxiety CBT workbook, not a therapy service or a PMS/PMDD treatment.",
   "source": null
  },
  "mood.cycle_related": {
   "level": "REMOVE",
   "why": "An anxiety CBT workbook, not a therapy service or a PMS/PMDD treatment.",
   "source": null
  },
  "mood.low": {
   "level": "ADJACENT",
   "capTo": "ADJACENT",
   "why": "Written for anxiety and worry; low mood only indirectly.",
   "source": null
  }
 },
 "p-ono-roller-aluminum-fidget-roller": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "A fidget tool marketed for anxious energy; no evidence beyond brand claims.",
   "source": "https://getono.com/products/ono-roller-aluminum"
  },
  "cognition.concentration": {
   "level": "ADJACENT",
   "capTo": "ADJACENT",
   "why": "Fidget tool; focus claims are the brand's, with little evidence.",
   "source": null
  }
 },
 "p-bella-no-worries-a-guided-journal-to-help-you-calm-anxiety-relieve-s": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "A self-care journal with mindfulness prompts; no study of the journal.",
   "source": "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety"
  },
  "mood.irritability": {
   "level": "REMOVE",
   "why": "An anxiety journal; not for PMS mood symptoms.",
   "source": null
  },
  "mood.swings": {
   "level": "REMOVE",
   "why": "An anxiety journal; not for PMS mood symptoms.",
   "source": null
  },
  "mood.cycle_related": {
   "level": "REMOVE",
   "why": "An anxiety journal; not for PMS mood symptoms.",
   "source": null
  }
 },
 "p-silver-fern-stress-complex-sleep-worry-and-more": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "Saffron lowered self-rated anxiety scores in trial meta-analyses; dose here not shown in text.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  },
  "mood.low": {
   "level": "SECONDARY",
   "why": "Saffron lowered self-rated depression scores in trial meta-analyses.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  }
 },
 "p-nutririse-saffron-supplement-88-5mg": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "Saffron lowered self-rated depression scores in trial meta-analyses; dose here is higher than studied.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Saffron also lowered self-rated anxiety scores in trials.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  }
 },
 "p-dorado-nutrition-saffron-flower-extract-supplement": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "Saffron lowered self-rated depression scores in trial meta-analyses.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Saffron also lowered self-rated anxiety scores in trials.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  }
 },
 "p-swanson-full-spectrum-saffron-whole-ground-stigmas-15-mg": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "Saffron lowered self-rated depression scores in trial meta-analyses.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Saffron also lowered self-rated anxiety scores in trials.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  }
 },
 "p-integrative-therapeutics-cortisol-manager": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Contains ashwagandha, which eased stress in small trials; dose hidden in a blend.",
   "source": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Brand positions it for stress-related sleep; ashwagandha had a small sleep benefit in trials (NIH ODS).",
   "source": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/"
  }
 },
 "p-thorne-stress-balance-formerly-phytisone-60-capsules": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Ashwagandha eased stress in small trials; dose here is lower.",
   "source": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/"
  }
 },
 "p-life-extension-enhanced-stress-relief-30-vegetarian-capsules": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "Lemon balm lowered anxiety scores in a meta-analysis of trials.",
   "source": "https://doi.org/10.1002/ptr.7252"
  }
 },
 "p-ritual-stress-relief": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "Saffron at a similar dose lowered self-rated anxiety in trial meta-analyses.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  },
  "mood.low": {
   "level": "SECONDARY",
   "why": "Saffron lowered self-rated depression scores in trials.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  }
 },
 "p-new-chapter-holy-basil-force": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Holy basil showed favorable stress effects in small, varied studies.",
   "source": "https://doi.org/10.1155/2017/9217567"
  }
 },
 "p-omni-biotic-stress-release-probiotic": {
  "mood.low": {
   "level": "ADJACENT",
   "why": "A small trial of a related probiotic mix reduced negative thinking during sad mood.",
   "source": "https://doi.org/10.1016/j.bbi.2015.04.003"
  }
 },
 "p-quiet-mind-the-original-weighted-pillow": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Deep pressure from weighted blankets lowered anxiety in one trial; pillows themselves are unstudied.",
   "source": "https://doi.org/10.5664/jcsm.8636"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A weighted blanket trial improved insomnia; this pillow is a related but unstudied format.",
   "source": "https://doi.org/10.5664/jcsm.8636"
  }
 },
 "p-quiet-mind-weighted-body-pillow": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Weighted blankets improved insomnia in one trial; this body pillow is a related but unstudied format.",
   "source": "https://doi.org/10.5664/jcsm.8636"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Deep pressure from a weighted blanket lowered anxiety in one trial.",
   "source": "https://doi.org/10.5664/jcsm.8636"
  },
  "vasomotor.night_sweats": {
   "level": "ADJACENT",
   "capTo": "ADJACENT",
   "why": "Cool cover only; not a cooling device.",
   "source": null
  }
 },
 "p-double-wood-supplements-magnesium-glycinate": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Magnesium shortened time to fall asleep by about 17 minutes in a small meta-analysis (low certainty).",
   "source": "https://doi.org/10.1186/s12906-021-03297-z"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "A review found some studies suggesting less anxiety, but quality was poor.",
   "source": "https://doi.org/10.3390/nu9050429"
  }
 },
 "p-arrae-full-spectrum-mag": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Magnesium L-threonate improved wearable sleep scores in one small RCT.",
   "source": "https://doi.org/10.1016/j.sleepx.2024.100121"
  },
  "cognition.brain_fog": {
   "level": "ADJACENT",
   "why": "A Magtein RCT found small improvements in cognition scores.",
   "source": "https://doi.org/10.3389/fnut.2025.1729164"
  }
 },
 "p-ynm-cooling-pe-nylon-blend-weighted-blanket": {
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "A weighted blanket RCT found improved insomnia severity.",
   "source": "https://doi.org/10.5664/jcsm.8636",
   "second_check": "lowered Nov 30: STRONG is too much. The evidence is one RCT in psychiatric outpatients (Ekholm 2020), and the cited AJOT 2020 systematic"
  },
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "The same RCT found lower anxiety scores.",
   "source": "https://doi.org/10.5664/jcsm.8636"
  }
 },
 "p-life-extension-theanine-xr-stress-relief": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "A 4-week RCT of L-theanine lowered stress and anxiety scores.",
   "source": "https://doi.org/10.3390/nu11102362"
  }
 },
 "p-august-regular-pads": {
  "period.product_support": {
   "level": "STRONG",
   "why": "A regular-flow FDA-listed pad for managing period bleeding.",
   "source": "https://www.fda.gov/media/189362/download"
  }
 },
 "p-l-occitane-almond-supple-skin-oil": {
  "postpartum.body_skin": {
   "level": "ADJACENT",
   "why": "Brand markets it for the look of stretch marks, but Cochrane found no topical proven to prevent them.",
   "source": "https://doi.org/10.1002/14651858.cd000066.pub2"
  }
 },
 "p-dame-products-dame-fin-finger-vibrator": {
  "sexual.wellness": {
   "level": "STRONG",
   "why": "Mayo Clinic names clitoral vibrators as a way to help with difficulty reaching orgasm.",
   "source": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428"
  }
 },
 "p-unbound-puff-suction-vibrator": {
  "sexual.wellness": {
   "level": "STRONG",
   "why": "Mayo Clinic names clitoral vibrators as a way to help with difficulty reaching orgasm.",
   "source": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428"
  }
 },
 "p-mysteryvibe-poco": {
  "sexual.wellness": {
   "level": "STRONG",
   "why": "Mayo Clinic names clitoral vibrators as a way to help with difficulty reaching orgasm.",
   "source": "https://www.mayoclinic.org/diseases-conditions/anorgasmia/diagnosis-treatment/drc-20369428"
  },
  "pain.sexual": {
   "level": "ADJACENT",
   "why": "Brand markets it for pain with sex, but no study of Poco exists and guidance points to lubricants and pelvic floor care first.",
   "source": "https://my.clevelandclinic.org/health/diseases/12325-dyspareunia-painful-intercourse"
  }
 },
 "p-ovii-metabolic-sync-stick-packs-tropical": {
  "condition_support.pcos": {
   "level": "SECONDARY",
   "why": "Inositol improved cycles and hormone markers in PCOS trials; the brand itself does not say PCOS.",
   "source": "https://doi.org/10.1186/s12958-023-01055-z",
   "second_check": "lowered Nov 30: STRONG is stretched. The brand does not market it for PCOS, the 10-ingredient blend is unstudied, and the evidence is fo"
  },
  "cycle.irregular": {
   "level": "SECONDARY",
   "why": "Inositol raised cycle normalization vs placebo in a 26-trial meta-analysis of women with PCOS.",
   "source": "https://doi.org/10.1186/s12958-023-01055-z"
  }
 },
 "p-sleep-or-die-sleep-tape": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Sold for deeper sleep and less snoring; a 2026 meta-analysis found only 2 small mouth-taping studies, showing lower AHI in mild sleep apnea, with no validated sleep-quality benefit. Unsafe with a blocked nose.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/42662994/"
  }
 },
 "p-drowsy-sleep-co-sleep-ritual-candle-220g": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Marketed as a relaxing bedtime ritual; no study tests scented candles for sleep.",
   "source": "https://us.drowsysleepco.com/products/soy-wax-deep-sleep-candle-220"
  }
 },
 "p-celestial-seasonings-sleepytime-classic-herbal-tea": {
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "Caffeine-free bedtime tea; NCCIH says there is very little information on chamomile for insomnia and the one study found no benefit. Avoid with ragweed/daisy allergy.",
   "source": "https://www.nccih.nih.gov/health/chamomile"
  }
 },
 "p-hum-nutrition-best-of-berberine": {
  "condition_support.pcos": {
   "level": "ADJACENT",
   "why": "In PCOS trials (12 RCTs) berberine lowered androgens and waist size slightly but did not change BMI; small, mixed trials, not this product.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31915452/"
  },
  "metabolic.weight": {
   "level": "ADJACENT",
   "why": "Sold for weight support, but the PCOS meta-analysis found no BMI change (4 RCTs); ODS says no weight-loss supplement has strong evidence.",
   "source": "https://pubmed.ncbi.nlm.nih.gov/31915452/"
  }
 },
 "p-moon-juice-superyou": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Marketed for stress; NCCIH says ashwagandha evidence for anxiety is unclear.",
   "source": "https://www.nccih.nih.gov/health/ashwagandha"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "NCCIH says some ashwagandha preparations may help insomnia, but this is a morning stress formula.",
   "source": "https://www.nccih.nih.gov/health/ashwagandha"
  }
 },
 "p-vitanica-bladder-ease": {
  "pain.pelvic": {
   "level": "ADJACENT",
   "why": "Marketed for bladder tissue support often sought for bladder pain; evidence is a small open-label quercetin study only.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/interstitial-cystitis-painful-bladder-syndrome/treatment"
  }
 },
 "p-moonbird-moonbird": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "A slow-breathing aid; HRV biofeedback has modest evidence and the device studies are small.",
   "source": "https://doi.org/10.1038/s41598-021-86149-7"
  },
  "sleep.trouble": {
   "level": "ADJACENT",
   "why": "A small pilot found better self-rated sleep after a month of use.",
   "source": "https://doi.org/10.3389/fdgth.2022.908159"
  }
 },
 "p-northern-light-technologies-boxelite-desk-lamp": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "Bright 10,000-lux light is a mainstay treatment for winter-pattern seasonal depression (NIMH).",
   "source": "https://www.nimh.nih.gov/health/publications/seasonal-affective-disorder"
  },
  "energy.fatigue": {
   "level": "ADJACENT",
   "why": "Brand markets it for energy; SAD includes low energy, but fatigue from other causes needs a different workup.",
   "source": "https://northernlighttechnologies.com/shop/boxelite-desk-lamp/"
  }
 },
 "p-futurebiotics-ashwagandha-extra-strength": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Ashwagandha extract eased stress and anxiety in small trials; dose here unknown.",
   "source": "https://ods.od.nih.gov/factsheets/Ashwagandha-HealthProfessional/"
  }
 },
 "p-pulse-of-potential-remie-the-red-panda-weighted-hug-buddy": {
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Weighted deep pressure lowered anxiety in a blanket trial; plush toys are unstudied.",
   "source": "https://doi.org/10.5664/jcsm.8636"
  }
 },
 "p-seed-ds-01-daily-synbiotic": {
  "bloating.digestive": {
   "level": "STRONG",
   "why": "A 6-week RCT of this product in 350 adults found less bloating and abdominal discomfort.",
   "source": "https://doi.org/10.3390/nu18020255"
  },
  "digestive.gas": {
   "level": "SECONDARY",
   "why": "The same DS-01 trial reported improvements in gas and discomfort.",
   "source": "https://doi.org/10.3390/nu18020255"
  },
  "digestive.constipation": {
   "level": "ADJACENT",
   "why": "The DS-01 trial reported better bowel habits; not a constipation-specific study.",
   "source": "https://doi.org/10.3390/nu18020255"
  }
 },
 "p-origin-bladder-and-bowel-control": {
  "urinary.incontinence": {
   "level": "STRONG",
   "why": "Pelvic floor muscle training is first-line for leaks and cures or improves incontinence in trials.",
   "source": "https://doi.org/10.1002/nau.22700"
  },
  "urinary.urgency": {
   "level": "SECONDARY",
   "why": "NIDDK lists bladder training, pelvic floor exercises and urge suppression for urgency incontinence.",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  },
  "urinary.frequency": {
   "level": "SECONDARY",
   "why": "Bladder training to lengthen time between bathroom trips is a first step (NIDDK).",
   "source": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-control-problems/treatment"
  }
 },
 "p-rootd-panic-attacks-and-anxiety": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "Self-help app with CBT-style tools; app trials show small benefits for anxiety symptoms.",
   "source": "https://doi.org/10.1002/wps.20673"
  }
 },
 "p-now-foods-uc-ii-type-ii-collagen": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "Small trials suggest UC-II may ease knee osteoarthritis symptoms; evidence is limited.",
   "source": "https://doi.org/10.7150/ijms.6.312"
  }
 },
 "p-brightside-brightside": {
  "mood.low": {
   "level": "STRONG",
   "why": "Provides clinician-led treatment for depression by video, which reviews find comparable to in-person care.",
   "source": "https://doi.org/10.5498/wjp.v6.i2.269"
  },
  "mood.general_anxiety": {
   "level": "STRONG",
   "why": "Offers therapy and psychiatry for anxiety; therapist-supported online CBT works about as well as face-to-face CBT.",
   "source": "https://doi.org/10.1002/14651858.CD011565.pub2"
  },
  "care.telehealth": {
   "level": "STRONG",
   "why": "Online mental health care by video and messaging.",
   "source": "https://www.brightside.com/"
  }
 },
 "p-talkspace-talkspace": {
  "mood.general_anxiety": {
   "level": "STRONG",
   "why": "Therapist-led care; online CBT works about as well as face-to-face CBT for anxiety.",
   "source": "https://doi.org/10.1002/14651858.CD011565.pub2"
  },
  "mood.low": {
   "level": "STRONG",
   "why": "Therapy and psychiatry for depression by video, with outcomes comparable to in-person care in reviews.",
   "source": "https://doi.org/10.5498/wjp.v6.i2.269"
  },
  "care.telehealth": {
   "level": "STRONG",
   "why": "Online therapy and psychiatry by messaging and video.",
   "source": "https://www.talkspace.com/"
  }
 },
 "p-insight-timer-insight-timer": {
  "mood.general_anxiety": {
   "level": "SECONDARY",
   "why": "Guided meditations for anxiety; mindfulness has mixed but encouraging evidence.",
   "source": "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety"
  },
  "sleep.trouble": {
   "level": "SECONDARY",
   "why": "Sleep meditations; mindfulness improved sleep quality in an 18-study analysis.",
   "source": "https://www.nccih.nih.gov/health/meditation-and-mindfulness-effectiveness-and-safety"
  }
 },
 "p-now-foods-now-saffron-50-mg-veg-capsules": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "Saffron lowered self-rated depression scores in meta-analyses; dose here is above trial doses.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  },
  "mood.general_anxiety": {
   "level": "ADJACENT",
   "why": "Saffron also lowered self-rated anxiety in trials.",
   "source": "https://doi.org/10.1080/1028415x.2025.2602153"
  }
 },
 "p-nordic-naturals-mood-support-omega-blend": {
  "mood.low": {
   "level": "SECONDARY",
   "why": "EPA-rich omega-3s showed a small benefit for depressive symptoms in a meta-analysis.",
   "source": "https://doi.org/10.1038/s41398-019-0515-5"
  }
 }
};
export default NEED_MAP_NOV16;
