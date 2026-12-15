// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { savePendingReferralCode, codeFromInviteLink, attachPendingReferral } from './badges.js';

describe('invite code typed in the app (Dec 15)', () => {
  beforeEach(() => localStorage.clear());
  it('reads the code from a link or a bare code', () => {
    expect(codeFromInviteLink('https://www.aynahealth.co/?ref=3f9a1c07b2')).toBe('3f9a1c07b2');
    expect(savePendingReferralCode('https://www.aynahealth.co/?ref=3F9A1C07B2').code).toBe('3f9a1c07b2');
    expect(savePendingReferralCode(' 3f9a1c07b2 ').code).toBe('3f9a1c07b2');
    expect(savePendingReferralCode('nope')).toBeNull();
  });
  it('credits a friend on an account made a few days ago, not on her own code', async () => {
    const inserts = [];
    const sb = (id, daysOld) => ({
      auth: { getUser: async () => ({ data: { user: { id, created_at: new Date(Date.now() - daysOld * 864e5).toISOString(), user_metadata: {} } } }), updateUser: async () => ({}) },
      from: () => ({ insert: async (row) => { inserts.push(row); return { error: null }; } }),
    });
    savePendingReferralCode('3f9a1c07b2');
    expect(await attachPendingReferral(sb('aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee', 3))).toBe(true);
    expect(inserts[0].referrer_code).toBe('3f9a1c07b2');
    savePendingReferralCode('aaaaaaaabb');
    expect(await attachPendingReferral(sb('aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee', 1))).toBe(false);
    savePendingReferralCode('3f9a1c07b2');
    expect(await attachPendingReferral(sb('ffffffff-bbbb-cccc-dddd-eeeeeeeeeeee', 9))).toBe(false);
  });
});
