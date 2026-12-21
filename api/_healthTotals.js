/* global process */
/**
 * Weekly quiz totals for PostHog: how many people picked each quiz option. Never one person's answers.
 *
 * Rules (each has a test):
 *  - A member counts only once she has opened the updated app or website signed in, so an earlier no saved on
 *    her device has reached the account. Members with nothing saved are left out. So is anyone who chose Keep analytics off or sends Global Privacy Control
 *    (saved on the account by src/utils/healthTotalsConsent.js), and the team.
 *  - Fixed quiz options only (the lists below). Typed text, medicines, allergies, ZIP codes and names are
 *    never read into a total, so an unexpected value can't slip through.
 *  - One question at a time. No combinations, which could single someone out.
 *  - Groups under MIN_GROUP are left out, and counts are rounded down to the nearest ROUND_TO, so one person
 *    joining or leaving usually doesn't show from week to week.
 *  - Nothing is sent about who: no account id, analytics id or email.
 *
 * Off until HEALTH_TOTALS_ENABLED=1 is set in Vercel. Sent on Mondays by the daily totals run.
 */
export const MIN_GROUP = 10;
export const ROUND_TO = 5;
const META_KEY = 'health_totals_choice'; // same key as src/utils/healthTotalsConsent.js

export const TOTAL_OPTIONS = {
  life_stage: {
    from: 'lifeStageSelections',
    options: [
      'I get periods regularly', 'My periods are irregular', 'I do not currently get periods',
      'I use hormonal birth control', 'I am trying to conceive', 'I am pregnant', 'I am postpartum',
      'I am in perimenopause', 'I am in menopause', 'I am post-menopause',
    ],
  },
  support_need: {
    from: 'supportSelections',
    options: [
      'Period product support', 'Cramps or period pain', 'Pelvic pain', 'Heavy periods', 'Light periods',
      'Irregular periods', 'Missed periods', 'Spotting between periods', 'PMS symptoms', 'PMDD symptoms',
      'Breast tenderness', 'Cycle-related headaches or migraines', 'PCOS support', 'Endometriosis support',
      'Fibroid-related concerns', 'Adenomyosis-related concerns', 'Hormone-related symptoms',
      'Cycle-related bloating', 'Nausea', 'Fertility support', 'Trying to conceive',
      'Ovulation tracking or support', 'Prenatal or pregnancy support', 'Pregnancy-related discomfort',
      'Pregnancy-safe product discovery', 'Postpartum recovery', 'Breastfeeding or lactation support',
      'Postpartum body or skin changes', 'Vaginal dryness', 'Vaginal itching or irritation',
      'Unusual vaginal discharge', 'Vaginal odor', 'BV concerns', 'Yeast infection concerns',
      'Burning with urination', 'Frequent urination', 'Urinary urgency', 'Recurrent UTI-like symptoms',
      'Bladder leakage or incontinence', 'Pain or discomfort during sex', 'Low libido or libido changes',
      'Sexual wellness or comfort', 'Contraception', 'STI-related concerns', 'Hot flashes', 'Night sweats',
      'Menopause-related body changes', 'Mood swings', 'Irritability', 'Anxiety', 'Low mood',
      'Cycle-related mood changes', 'Fatigue or low energy', 'Trouble sleeping', 'Brain fog',
      'Difficulty concentrating', 'Constipation', 'Diarrhea', 'Gas', 'Abdominal discomfort',
      'Digestive bloating', 'Hair thinning or hair loss', 'Excess facial or body hair',
      'Metabolism or weight support', 'Strength or fitness', 'Joint aches', 'Bone health',
      'Finding a doctor or specialist', 'Finding a telehealth provider',
    ],
  },
  condition: {
    from: 'diagnosisSelections',
    options: [
      'PCOS', 'Endometriosis', 'Fibroids', 'Adenomyosis', 'PMS', 'PMDD', 'Infertility', 'Thyroid condition',
      'Diabetes', 'Insulin resistance', 'High blood pressure', 'Migraine with aura', 'Anemia or iron deficiency',
      'IBS or another digestive condition', 'Autoimmune condition', 'Anxiety', 'Depression', 'Kidney disease',
      'Bleeding or clotting disorder', 'History of blood clots', 'Heart disease', 'Liver disease',
      'Stomach ulcer or stomach bleeding', 'Asthma', 'None that I know of',
    ],
  },
};

export function ageGroup(age) {
  const n = Number(age);
  if (age === '' || age == null || !Number.isFinite(n) || n < 18 || n > 120) return null;
  if (n < 25) return '18-24';
  if (n < 35) return '25-34';
  if (n < 45) return '35-44';
  if (n < 55) return '45-54';
  return '55+';
}

/** True only when the account's choice is known and isn't a no: a yes, or checked and undecided. */
export function countsInHealthTotals(user) {
  if (!user?.id || user.is_anonymous) return false;
  return ['granted', 'undecided'].includes(user.user_metadata?.[META_KEY]?.choice);
}

const safeCount = (n) => (n < MIN_GROUP ? 0 : Math.floor(n / ROUND_TO) * ROUND_TO);

/** profiles: quiz answers of the people who count, one per person. Returns [{ question, answer, count }]. */
export function healthTotals(profiles = []) {
  const counts = new Map();
  const add = (question, answer) => {
    const key = JSON.stringify([question, answer]);
    counts.set(key, (counts.get(key) || 0) + 1);
  };
  for (const p of profiles) {
    if (!p || typeof p !== 'object') continue;
    const age = ageGroup(p.age);
    if (age) add('age_group', age);
    for (const [question, { from, options }] of Object.entries(TOTAL_OPTIONS)) {
      const picked = new Set(Array.isArray(p[from]) ? p[from] : []);
      for (const option of options) if (picked.has(option)) add(question, option);
    }
  }
  return [...counts].map(([key, n]) => {
    const [question, answer] = JSON.parse(key);
    return { question, answer, count: safeCount(n) };
  }).filter((r) => r.count > 0);
}

/** Reads the answers of people who count and returns only the totals. isTeam(email) leaves out the team. */
export async function readHealthTotals(admin, isTeam = () => false) {
  const ids = [];
  for (let page = 1; page <= 50; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw new Error(`listUsers: ${error.message}`);
    const users = data?.users || [];
    for (const u of users) if (countsInHealthTotals(u) && !isTeam(u.email)) ids.push(u.id);
    if (users.length < 1000) break;
  }
  if (ids.length < MIN_GROUP) return [];
  const profiles = [];
  for (let i = 0; i < ids.length; i += 100) {
    const { data, error } = await admin.from('health_intakes').select('profile').in('user_id', ids.slice(i, i + 100));
    if (error) throw new Error(`health_intakes: ${error.message}`);
    for (const row of data || []) profiles.push(row.profile);
  }
  return healthTotals(profiles);
}

export const healthTotalsEnabled = (env = process.env) => env.HEALTH_TOTALS_ENABLED === '1';
export const isHealthTotalsDay = (now = new Date()) => now.getUTCDay() === 1;
