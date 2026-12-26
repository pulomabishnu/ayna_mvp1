import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { goLink, GO_TARGETS, GO_HOME } from './goLinks.js';
import { JOURNEY_STEPS } from './journeyStep.js';
import { JOURNEY_STEPS as API_STEPS } from '../../api/step.js';

describe('tracked email links (/go/<target>)', () => {
  it('forwards known targets and counts a step for each', () => {
    expect(goLink('/go/appstore')).toEqual({ key: 'appstore', step: 'go_appstore', dest: GO_TARGETS.appstore });
    expect(goLink('/go/focusgroup/')).toMatchObject({ step: 'go_focusgroup', dest: 'https://luma.com/aynafocusgroup' });
  });
  it('works as /?go=<target> on the home page, keeping the UTMs in the address', () => {
    expect(goLink('/', '?go=appstore&utm_source=email&utm_campaign=pro-gift')).toMatchObject({ step: 'go_appstore', dest: GO_TARGETS.appstore });
    expect(goLink('/', '?go=nope')).toEqual({ key: null, step: null, dest: GO_HOME });
    expect(goLink('/', '?utm_source=email')).toBeNull();
    expect(goLink('/quiz', '?go=appstore')).toBeNull();
  });
  it('never forwards anywhere else: unknown targets go home with no step', () => {
    expect(goLink('/go/evil')).toEqual({ key: null, step: null, dest: GO_HOME });
    expect(goLink('/go/https:%2F%2Fevil.com')).toBeNull();
    expect(goLink('/goal')).toBeNull();
    expect(goLink('/')).toBeNull();
  });
  it('every go_ step is allowed by the site, the API and the Supabase allowlist', () => {
    const sql = readFileSync(new URL('../../supabase/journey_step_daily_steps_2026-12-25.sql', import.meta.url), 'utf8');
    for (const key of Object.keys(GO_TARGETS)) {
      expect(JOURNEY_STEPS.has(`go_${key}`), key).toBe(true);
      expect(API_STEPS.includes(`go_${key}`), key).toBe(true);
      expect(sql.split(`'go_${key}'`).length - 1, key).toBe(2);
    }
  });
});
