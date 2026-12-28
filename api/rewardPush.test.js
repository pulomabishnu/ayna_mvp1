import { describe, expect, it, vi } from 'vitest';
import { pushRewardReady, rewardReadyPush, REWARD_PUSH_KIND } from './_rewardPush.js';

const adminWith = (claimed = true) => {
  const upsert = vi.fn(() => ({ select: () => Promise.resolve({ data: claimed ? [{ user_id: 'u1' }] : [] }) }));
  return { admin: { from: (t) => { expect(t).toBe('email_sends'); return { upsert }; } }, upsert };
};
const prefs = (p) => async () => new Map([['u1', p]]);

describe('free product ready push (Update #2)', () => {
  it('says nothing about her health and opens the free product', () => {
    const m = rewardReadyPush();
    expect(m.body).toBe('You earned every badge. Your free product is ready to pick.');
    expect(m.data).toEqual({ route: 'free-product', stage: 'reward' });
  });
  it('only to people who turned on Offers & rewards', async () => {
    const { admin } = adminWith();
    const push = vi.fn();
    expect(await pushRewardReady(admin, { userId: 'u1', campaignId: 'c', prefsFor: prefs({ categories: {} }), push })).toBe('off');
    expect(await pushRewardReady(admin, { userId: 'u1', campaignId: 'c', prefsFor: prefs({ notificationsEnabled: false, categories: { offers: true } }), push })).toBe('off');
    expect(push).not.toHaveBeenCalled();
  });
  it('opted in: claimed once, then pushed as a quiet offer', async () => {
    const { admin, upsert } = adminWith();
    const push = vi.fn(async () => ({ sent: 1 }));
    expect(await pushRewardReady(admin, { userId: 'u1', campaignId: 'c', prefsFor: prefs({ categories: { offers: true } }), push })).toBe('sent');
    expect(upsert.mock.calls[0][0]).toEqual({ user_id: 'u1', kind: REWARD_PUSH_KIND, ref: 'c' });
    expect(push.mock.calls[0][2].aps['thread-id']).toBe('ayna-offers');
    expect(push.mock.calls[0][2].aps.sound).toBeUndefined();
  });
  it('never twice, and not in quiet hours', async () => {
    const push = vi.fn(async () => ({ sent: 1 }));
    expect(await pushRewardReady(adminWith(false).admin, { userId: 'u1', campaignId: 'c', prefsFor: prefs({ categories: { offers: true } }), push })).toBe('already');
    expect(await pushRewardReady(adminWith().admin, { userId: 'u1', campaignId: 'c', prefsFor: prefs({ categories: { offers: true } }), inQuiet: () => true, push })).toBe('quiet');
    expect(push).not.toHaveBeenCalled();
  });
});
