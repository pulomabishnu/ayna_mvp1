import { describe, expect, it, vi, beforeEach } from 'vitest';

vi.mock('posthog-js', () => ({ default: { capture: vi.fn() } }));
import posthog from 'posthog-js';
import { FEATURES, featureUsageProps, trackFeature, trackLogPatch } from './featureUsage.js';

describe('featureUsage', () => {
  beforeEach(() => posthog.capture.mockClear());

  it('sends only known features and actions', () => {
    expect(featureUsageProps('goals', 'added', { surface: 'app' })).toEqual({ feature: 'goals', action: 'added', surface: 'app' });
    expect(featureUsageProps('made_up', 'added')).toBeNull();
    expect(featureUsageProps('goals', 'typed something')).toBeNull();
  });

  it('never passes values through, only a bounded count', () => {
    const p = featureUsageProps('medications', 'added', { surface: 'web', name: 'Sertraline', dose: '50mg', count: 3.4 });
    expect(p).toEqual({ feature: 'medications', action: 'added', surface: 'web', count: 3 });
  });

  it('captures feature_used', () => {
    trackFeature('wishlist', 'saved', { surface: 'app' });
    expect(posthog.capture).toHaveBeenCalledWith('feature_used', { feature: 'wishlist', action: 'saved', surface: 'app' });
  });

  it('maps daily log saves to period vs symptom log without values', () => {
    trackLogPatch({ flow: 'heavy' });
    trackLogPatch({ pain: 2, sleep: 1 });
    trackLogPatch({ mood: null });
    const calls = posthog.capture.mock.calls.map(([, p]) => [p.feature, p.action]);
    expect(calls).toEqual([['period', 'logged'], ['symptom_log', 'logged'], ['symptom_log', 'undone']]);
    for (const [, p] of posthog.capture.mock.calls) expect(Object.keys(p).sort()).toEqual(['action', 'feature', 'surface']);
  });
});

describe('home elements', () => {
  it('keeps only known Home elements', async () => {
    const { featureUsageProps: f } = await import('./featureUsage.js');
    expect(f('home', 'clicked', { surface: 'app', element: 'connect_health' })).toEqual({ feature: 'home', action: 'clicked', surface: 'app', element: 'connect_health' });
    expect(f('home', 'clicked', { surface: 'app', element: 'my secret text' })).toEqual({ feature: 'home', action: 'clicked', surface: 'app' });
    expect(f('goals', 'added', { surface: 'app', element: 'dial' })).toEqual({ feature: 'goals', action: 'added', surface: 'app' });
  });
  it('never names features that reveal something sensitive about her (Dec 25 review)', () => {
    for (const f of ['campus_resources', 'care_near_you', 'screenings', 'doctor_prep']) {
      expect(FEATURES.includes(f), f).toBe(false);
      expect(featureUsageProps(f, 'opened'), f).toBeNull();
    }
  });
});
