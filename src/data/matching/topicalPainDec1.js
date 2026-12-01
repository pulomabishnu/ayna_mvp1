// Dec 1 2026: symptom links and pregnancy/breastfeeding status for the topical pain relievers Puloma
// approved on Nov 12-13 (Ameera: "if puloma said to keep it keep it"). Same shape as needMap.nov16.js and
// safety.research.js; productProfile.js merges them in. Sources: FDA Drug Facts labels (DailyMed) or the
// brand's Drug Facts where openFDA has no label for that exact item.
export const NEED_MAP_DEC1 = {
 "p-tiger-balm-red-extra-strength-ointment": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "Its Drug Facts label lists temporary relief of minor muscle and joint aches from arthritis; evidence for herbal rubs is very low quality.",
   "source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ce703715-4c11-472c-9270-daac87b7be05"
  }
 },
 "p-biofreeze-pain-relief-roll-on": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "Its Drug Facts label lists temporary relief of minor muscle and joint aches from arthritis; evidence for menthol rubs is limited.",
   "source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=814b37ea-5441-4cec-8794-71ca01d849ae"
  }
 },
 "p-biofreeze-pain-relief-cream": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "The brand's Drug Facts list relief of sore joints and arthritis aches; evidence for menthol rubs is limited.",
   "source": "https://biofreeze.com/products/biofreeze-pain-relief-cream-jar/"
  }
 },
 "p-aspercreme-lidocaine-odor-free-roll-on": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "Its Drug Facts use is temporary relief of minor pain, including achy joints; evidence for OTC lidocaine rubs is very low quality.",
   "source": "https://www.aspercreme.com/en-us/products/roll-on/lidocaine-roll-on"
  }
 },
 "p-salonpas-lidocaine-4-pain-relieving-gel-patch": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "Its Drug Facts label lists temporary relief of pain, and the box names knees and elbows; evidence for OTC lidocaine is very low quality.",
   "source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4f3a438c-f378-4d2a-a95c-58e56cf1e797"
  }
 },
 "p-absorbine-jr-pro-lidocaine-phenol-roll-on": {
  "pain.joint": {
   "level": "SECONDARY",
   "why": "Its Drug Facts use is temporary relief of pain, including achy joints; evidence for OTC numbing rubs is very low quality.",
   "source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a7172f17-1525-4738-b72c-92479c730af2"
  }
 }
};

export const SAFETY_DEC1 = [
 {
  "product": "p-voltaren-arthritis-pain-gel",
  "pregnancy": "avoid",
  "breastfeeding": "ask_clinician",
  "pregnancy_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=30a94282-0892-442a-aa10-6525cbd4fe88",
  "breastfeeding_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=30a94282-0892-442a-aa10-6525cbd4fe88",
  "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=30a94282-0892-442a-aa10-6525cbd4fe88",
  "reviewed": "2026-12-01",
  "source_label": "FDA Drug Facts label (Dec 1 2026, Puloma-approved topicals)",
  "source_kind": "label",
  "pregnancy_basis": "Label: if pregnant or breast-feeding, ask a health professional; especially important not to use diclofenac at 20 weeks or later in pregnancy unless a doctor directs it. Stage-level 'avoid' is ayna policy because the engine can't tell weeks.",
  "breastfeeding_basis": "Label: if breast-feeding, ask a health professional before use."
 },
 {
  "product": "p-tiger-balm-red-extra-strength-ointment",
  "pregnancy": "ask_clinician",
  "breastfeeding": "ask_clinician",
  "pregnancy_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ce703715-4c11-472c-9270-daac87b7be05",
  "breastfeeding_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ce703715-4c11-472c-9270-daac87b7be05",
  "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ce703715-4c11-472c-9270-daac87b7be05",
  "reviewed": "2026-12-01",
  "source_label": "FDA Drug Facts label (Dec 1 2026, Puloma-approved topicals)",
  "source_kind": "label",
  "pregnancy_basis": "Drug Facts: if pregnant or breast-feeding, ask a health professional before use.",
  "breastfeeding_basis": "Drug Facts: if pregnant or breast-feeding, ask a health professional before use."
 },
 {
  "product": "p-biofreeze-pain-relief-roll-on",
  "pregnancy": "ask_clinician",
  "breastfeeding": "ask_clinician",
  "pregnancy_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=814b37ea-5441-4cec-8794-71ca01d849ae",
  "breastfeeding_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=814b37ea-5441-4cec-8794-71ca01d849ae",
  "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=814b37ea-5441-4cec-8794-71ca01d849ae",
  "reviewed": "2026-12-01",
  "source_label": "FDA Drug Facts label (Dec 1 2026, Puloma-approved topicals)",
  "source_kind": "label",
  "pregnancy_basis": "Drug Facts: if pregnant or breast-feeding, ask a health professional before use.",
  "breastfeeding_basis": "Drug Facts: if pregnant or breast-feeding, ask a health professional before use."
 },
 {
  "product": "p-salonpas-lidocaine-4-pain-relieving-gel-patch",
  "pregnancy": "ask_clinician",
  "breastfeeding": "ask_clinician",
  "pregnancy_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4f3a438c-f378-4d2a-a95c-58e56cf1e797",
  "breastfeeding_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4f3a438c-f378-4d2a-a95c-58e56cf1e797",
  "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4f3a438c-f378-4d2a-a95c-58e56cf1e797",
  "reviewed": "2026-12-01",
  "source_label": "FDA Drug Facts label (Dec 1 2026, Puloma-approved topicals)",
  "source_kind": "label",
  "pregnancy_basis": "Drug Facts: if pregnant or breast-feeding, ask a health professional before use.",
  "breastfeeding_basis": "Drug Facts: if pregnant or breast-feeding, ask a health professional before use."
 },
 {
  "product": "p-absorbine-jr-pro-lidocaine-phenol-roll-on",
  "pregnancy": "ask_clinician",
  "breastfeeding": "ask_clinician",
  "pregnancy_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a7172f17-1525-4738-b72c-92479c730af2",
  "breastfeeding_source": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a7172f17-1525-4738-b72c-92479c730af2",
  "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a7172f17-1525-4738-b72c-92479c730af2",
  "reviewed": "2026-12-01",
  "source_label": "FDA Drug Facts label (Dec 1 2026, Puloma-approved topicals)",
  "source_kind": "label",
  "pregnancy_basis": "Drug Facts: if pregnant or breast-feeding, ask a health professional before use.",
  "breastfeeding_basis": "Drug Facts: if pregnant or breast-feeding, ask a health professional before use."
 },
 {
  "product": "p-biofreeze-pain-relief-cream",
  "pregnancy": "ask_clinician",
  "breastfeeding": "ask_clinician",
  "pregnancy_source": "https://biofreeze.com/products/biofreeze-pain-relief-cream-jar/",
  "breastfeeding_source": "https://biofreeze.com/products/biofreeze-pain-relief-cream-jar/",
  "source_url": "https://biofreeze.com/products/biofreeze-pain-relief-cream-jar/",
  "reviewed": "2026-12-01",
  "source_label": "brand page Drug Facts (Dec 1 2026)",
  "source_kind": "brand_label",
  "pregnancy_basis": "Drug Facts on the brand page: if pregnant or breastfeeding, ask a health professional before use.",
  "breastfeeding_basis": "Drug Facts on the brand page: if pregnant or breastfeeding, ask a health professional before use."
 },
 {
  "product": "p-aspercreme-lidocaine-odor-free-roll-on",
  "pregnancy": "ask_clinician",
  "breastfeeding": "ask_clinician",
  "pregnancy_source": "https://www.aspercreme.com/en-us/products/roll-on/lidocaine-roll-on",
  "breastfeeding_source": "https://www.aspercreme.com/en-us/products/roll-on/lidocaine-roll-on",
  "source_url": "https://www.aspercreme.com/en-us/products/roll-on/lidocaine-roll-on",
  "reviewed": "2026-12-01",
  "source_label": "brand page Drug Facts (Dec 1 2026)",
  "source_kind": "brand_label",
  "pregnancy_basis": "Drug Facts on the brand page: if pregnant or breastfeeding, ask a health professional before use.",
  "breastfeeding_basis": "Drug Facts on the brand page: if pregnant or breastfeeding, ask a health professional before use."
 }
];
