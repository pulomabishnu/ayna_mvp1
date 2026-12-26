/**
 * Her own goals (focus group, Nov 11: Zoleka wanted to set goals herself, on Home, and get
 * products for them; Puloma asked whether goals should be more prominent; Ameera: "actual goals
 * you could input"). One place for goals: Home > For today.
 *
 * A goal is { id, topic, text, perWeek, done: [day], createdAt }:
 *   - topic: 'sleep' | 'pain' | 'energy' | 'mood' | 'pms' | null (her own words, no topic)
 *   - text: what she wants, in her words or the preset's ("Sleep better")
 *   - perWeek: how many days a week she is aiming for (3, 5 or 7)
 *   - done: days she ticked "Did it today" (any goal can be ticked; topic goals also count good
 *     days from her log, see goalProgress.js)
 *
 * Stored per signed-in owner on this device (ownedStore.js), like the daily log. Never sent to
 * analytics.
 */
import { bucketOf, loadState, putBucket, saveState, switchOwner } from './ownedStore.js';
import { goodDay } from './goalProgress.js';
import { addDays } from './dailyLog.js';
import { trackFeature } from '../utils/featureUsage.js';

export const GOALS_KEY = 'ayna_my_goals_v1';
export const GOALS_CHANGED_EVENT = 'ayna:goals-changed';
export const MAX_GOALS = 5;

// Run-through, Nov 12 (Puloma; Ameera decided): goals are small things to do, not outcomes on a
// number of days a week ("walk 30 minutes today" gets done; "more energy, 5 days" doesn't).
// Each keeps its topic, so good days in her log still count and the right products show.
// `tip`: which TODAY_HELP line (todayHelp.js, each from a .gov page) says why this exact goal helps.
// Null when no line there is about it (Nov 14 sweep: Walk 30 minutes showed the water-and-meals tip).
export const GOAL_PRESETS = [
  { topic: 'energy', text: 'Walk 30 minutes', needId: 'energy.fatigue', tip: 1 },
  { topic: 'sleep', text: 'Screens off 30 minutes before bed', needId: 'sleep.trouble', tip: 2 },
  { topic: 'mood', text: 'Call or text a friend', needId: 'mood.low', tip: 1 },
  // Nov 16 (founder): stretching is for anyone, so it never turns her picks into cramp relief. It is
  // still offered after she adds cramps (suggestFor), where the tip says why it may help.
  { topic: 'pain', text: 'Stretch for 10 minutes', needId: null, suggestFor: 'pain.menstrual_cramp', tip: 2 },
  { topic: 'pms', text: 'Log how I feel today', needId: 'cycle.pms', tip: null },
];

/**
 * Which need (if any) a goal tells the matcher about. A preset says it itself (stretching: none);
 * her own words only when they name it ("ease my cramps" -> cramps; "stretch more" -> none).
 */
const NEED_OF_TOPIC = { sleep: 'sleep.trouble', energy: 'energy.fatigue', mood: 'mood.low', pms: 'cycle.pms' };
export function goalNeedFor(goal) {
  if (!goal?.text) return null;
  const preset = GOAL_PRESETS.find((p) => p.text.toLowerCase() === String(goal.text).trim().toLowerCase());
  if (preset) return preset.needId || null;
  const topic = goal.topic === undefined ? topicFor(goal.text) : goal.topic;
  if (topic === 'pain') return /cramp|period pain|menstrual/i.test(goal.text) ? 'pain.menstrual_cramp' : null;
  return NEED_OF_TOPIC[topic] || null;
}

/** The one sourced line for a goal: its preset's own tip, or the topic's first tip for a goal in her words. */
export function goalTip(goal, help) {
  if (!goal || !help) return null;
  const preset = GOAL_PRESETS.find((p) => p.text === goal.text);
  if (preset) return preset.tip == null ? null : help.tips[preset.tip] || null;
  return help.tips[0] || null;
}

// Her own words still find a topic when they clearly name one ("sleep 7 hours" -> sleep).
const TOPIC_WORDS = [
  ['sleep', /\b(sleep|slept|bed|insomnia|rest|nap)/i],
  ['pain', /\b(cramp|pain|ache|period pain)/i],
  ['energy', /\b(energy|tired|fatigue|exhaust)/i],
  ['mood', /\b(mood|stress|anxi|calm|happ|sad|mental)/i],
  ['pms', /\bpms\b|premenstrual/i],
];
export function topicFor(text) {
  const hit = TOPIC_WORDS.find(([, re]) => re.test(String(text || '')));
  return hit ? hit[0] : null;
}

function announce() {
  try { globalThis.dispatchEvent?.(new CustomEvent(GOALS_CHANGED_EVENT)); } catch { /* old browser */ }
}

export function readGoals(storage = globalThis.localStorage) {
  const items = bucketOf(loadState(GOALS_KEY, storage)).items;
  // Her own order first (moveGoal), then oldest first.
  const ord = (g) => (Number.isFinite(g.order) ? g.order : Infinity);
  return Object.values(items).filter((g) => g && g.id && g.text).sort((a, b) => (ord(a) - ord(b)) || String(a.createdAt).localeCompare(String(b.createdAt)));
}

function write(mutate, storage) {
  const state = loadState(GOALS_KEY, storage);
  const b = bucketOf(state);
  const items = mutate({ ...b.items });
  saveState(GOALS_KEY, putBucket(state, { items, dirty: [] }), storage);
  announce();
  return readGoals(storage);
}

/** Adds a goal; returns the list. Ignores blanks, duplicates (same words) and a 6th goal. */
export function addGoal({ text, topic, perWeek = 7 } = {}, { storage = globalThis.localStorage, now = new Date() } = {}) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (!clean) return readGoals(storage);
  const goals = readGoals(storage);
  if (goals.length >= MAX_GOALS || goals.some((g) => g.text.toLowerCase() === clean.toLowerCase())) return goals;
  const id = `g${now.getTime().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`;
  const t = topic === undefined ? topicFor(clean) : topic;
  const week = [3, 5, 7].includes(Number(perWeek)) ? Number(perWeek) : 5;
  const added = write((items) => ({ ...items, [id]: { id, topic: t || null, text: clean, perWeek: week, done: [], createdAt: now.toISOString() } }), storage);
  trackFeature('goals', 'added');
  return added;
}

/** Moves a goal up (-1) or down (+1) in her list (Zoleka, focus group 11/11: "let people rearrange"). */
export function moveGoal(id, dir, storage = globalThis.localStorage) {
  const list = readGoals(storage);
  const at = list.findIndex((g) => g.id === id);
  const to = at + (dir < 0 ? -1 : 1);
  if (at < 0 || to < 0 || to >= list.length) return list;
  const next = [...list];
  [next[at], next[to]] = [next[to], next[at]];
  trackFeature('goals', 'updated');
  return write((items) => Object.fromEntries(Object.entries(items).map(([k, g]) => {
    const i = next.findIndex((x) => x.id === k);
    return [k, i >= 0 ? { ...g, order: i } : g];
  })), storage);
}

export function removeGoal(id, storage = globalThis.localStorage) {
  trackFeature('goals', 'removed');
  return write((items) => { const next = { ...items }; delete next[id]; return next; }, storage);
}

/** Tick or untick "Did it today". Keeps the last 60 days. */
export function toggleDone(id, day, storage = globalThis.localStorage) {
  return write((items) => {
    const g = items[id];
    if (!g) return items;
    const done = new Set(g.done || []);
    if (done.has(day)) { done.delete(day); trackFeature('goals', 'undone'); } else { done.add(day); trackFeature('goals', 'logged'); }
    return { ...items, [id]: { ...g, done: [...done].sort().slice(-60) } };
  }, storage);
}

/** Whoever is signed in (null = signed out). Her own goals win; signed-out goals fold in. */
export function setGoalsOwner(userId, storage = globalThis.localStorage) {
  const state = loadState(GOALS_KEY, storage);
  const next = switchOwner(state, userId, (mine, device) => ({ ...device, ...mine }));
  if (next !== state) saveState(GOALS_KEY, { ...next, buckets: Object.fromEntries(Object.entries(next.buckets).map(([k, v]) => [k, { ...v, dirty: [] }])) }, storage);
  return next.owner;
}

/**
 * This week for one goal: days that count (ticked "Did it today", or a good day in her log for
 * that topic), out of her own target. Last 7 days including today.
 */
export function weekFor(goal, log = {}, today) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, -i));
  const ticked = new Set((goal.done || []).filter((d) => days.includes(d)));
  // A day counts once: ticked "Did it today", or a good day in her log for the goal's topic.
  const goodLogDays = goal.topic ? days.filter((d) => !ticked.has(d) && goodDay(goal.topic, log?.[d]) === true).length : 0;
  const count = ticked.size + goodLogDays;
  const of = goal.perWeek || 5;
  return { count: Math.min(count, 7), of, doneToday: ticked.has(today), met: count >= of };
}
