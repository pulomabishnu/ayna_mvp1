/* Per-brand, per-browser settings for Brand Studio (setup done, watched competitors). */
import { readLocal, writeLocal } from '../auth.js';

export const onboardKey = (brand) => `bs-onboard:${brand}`;
export const watchKey = (brand) => `bs-watch:${brand}`;
export const readWatch = (brand) => { const v = readLocal(watchKey(brand)); return Array.isArray(v) ? v : []; };
export const onboardDone = (brand) => Boolean(readLocal(onboardKey(brand))?.done);
export const saveOnboarding = (brand, watch) => { writeLocal(onboardKey(brand), { done: true, at: new Date().toISOString() }); writeLocal(watchKey(brand), watch); };
export const seenKey = (brand) => `bs-msg-seen:${brand}`;
