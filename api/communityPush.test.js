import { describe, it, expect, vi } from 'vitest';
import { communityPushFor, communitySweep } from './_communityPush.js';

describe('community phone notifications (Nov 16)', () => {
  it('says who did what, never what a post says', () => {
    expect(communityPushFor({ type: 'follow' }, { display_name: 'Maya' }).body).toBe('Maya followed you.');
    expect(communityPushFor({ type: 'friend_request' }, { username: 'maya.k' }).body).toBe('@maya.k sent you a friend request.');
    expect(communityPushFor({ type: 'comment' }, null).body).toBe('Someone replied to your post.');
    expect(communityPushFor({ type: 'unknown_kind' })).toBeNull();
    expect(communityPushFor({ type: 'follow' }).data.route).toBe('community');
  });
  it('pushes each row once and marks it, skipping people who turned notifications off', async () => {
    const updates = [];
    const rows = [{ id: 'a', recipient_id: 'u1', actor_id: 'x', type: 'follow' }, { id: 'b', recipient_id: 'u2', actor_id: 'x', type: 'comment' }];
    const q = (data) => { const o = { select: () => o, is: () => o, gte: () => o, order: () => o, limit: async () => ({ data, error: null }), in: async () => ({ data: [{ user_id: 'x', display_name: 'Maya' }] }), update: (v) => ({ eq: async (_c, id) => { updates.push([id, v]); } }) }; return o; };
    const admin = { from: (t) => (t === 'community_notifications' ? q(rows) : q([])) };
    const push = vi.fn(async () => ({ sent: 1 }));
    const prefsFor = async () => new Map([['u2', { notificationsEnabled: false }]]);
    const stats = await communitySweep(admin, { push, prefsFor, inQuiet: () => false });
    expect(push).toHaveBeenCalledTimes(1);
    expect(push.mock.calls[0][2].body).toBe('Maya followed you.');
    expect(updates.map((u) => u[0]).sort()).toEqual(['a', 'b']);
    expect(stats).toMatchObject({ found: 2, sent: 1, dropped: 1 });
  });
});

describe('Nov 25: community pushes follow her categories and open the exact thing', async () => {
  const { communityPushFor: forRow } = await import('./_communityPush.js');
  const { allowedType, apsFor } = await import('../src/utils/notifyCategories.js');
  it('a reply opens that post, with the community sound', () => {
    expect(forRow({ type: 'reply', post_id: 'p1' }, { username: 'sam' }).data).toMatchObject({ route: 'community', postId: 'p1' });
    expect(apsFor('reply')).toMatchObject({ sound: 'ayna-community.caf', 'interruption-level': 'active' });
  });
  it('a recommended product opens that product', () => {
    expect(forRow({ type: 'recommendation', product_id: 'p-x' }).data.productId).toBe('p-x');
  });
  it('likes and follows arrive quietly', () => {
    expect(apsFor('helpful')).toEqual({ 'interruption-level': 'passive', 'thread-id': 'ayna-community' });
  });
  it('community off: nothing is sent; safety recalls still are', () => {
    const prefs = { categories: { community: false } };
    expect(allowedType('reply', prefs)).toBe(false);
    expect(allowedType('recall', prefs)).toBe(true);
    expect(allowedType('recall', { notificationsEnabled: false })).toBe(false);
  });
});
