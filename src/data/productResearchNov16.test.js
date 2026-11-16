import { describe, it, expect } from 'vitest';
import { PRODUCT_RESEARCH_NOV16 } from './productResearchNov16.js';
import { PRODUCT_RESEARCH } from './productResearch.js';
import { mergeResearchLayers } from './researchLoader.js';
import NEED_MAP_NOV16 from './matching/needMap.nov16.js';
import { LEVEL } from '../matching/productProfile.js';

describe('Nov 16 research layer', () => {
  it('every source link is an absolute https/http URL', () => {
    for (const r of Object.values(PRODUCT_RESEARCH_NOV16)) {
      for (const s of [...(r.scienceSources || []), ...(r.clinicalSources || [])]) expect(s.url).toMatch(/^https?:\/\//);
      for (const i of r.ingredientScience || []) for (const c of i.citations) expect(c.url).toMatch(/^https?:\/\//);
      if (r.howToUse) expect(r.howToUse.steps.length).toBeGreaterThan(0);
    }
  });
  it('never overrides a field productResearch.js already has', () => {
    const merged = mergeResearchLayers(PRODUCT_RESEARCH, PRODUCT_RESEARCH_NOV16);
    for (const [id, r] of Object.entries(PRODUCT_RESEARCH)) for (const k of Object.keys(r)) expect(merged[id][k]).toBe(r[k]);
  });
  it('need map uses known levels and gives a reason for every need', () => {
    for (const needs of Object.values(NEED_MAP_NOV16)) for (const e of Object.values(needs)) {
      expect(e.level === 'REMOVE' || LEVEL[e.level] > 0).toBe(true);
      expect(e.why.length).toBeGreaterThan(10);
    }
  });
});
