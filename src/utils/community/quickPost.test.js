import { describe, it, expect, vi } from 'vitest';

vi.mock('./communityStore.js', () => ({
  getMyCommunityProfile: vi.fn(async (_s, id) => (id === 'has-profile' ? { user_id: id } : null)),
  createPost: vi.fn(async () => ({ id: 'p1' })),
  friendlyError: () => 'Something went wrong.',
}));
import * as community from './communityStore.js';
import { postFromRundown } from './quickPost.js';

describe('posting from the Daily Rundown', () => {
  const supabase = {};
  it('posts as a normal post, with her name by default, hashtags as topics', async () => {
    const r = await postFromRundown({ supabase, userId: 'has-profile', text: 'Day 2 and heat helps #cramps' });
    expect(r).toEqual({ ok: true, id: 'p1' });
    expect(community.createPost).toHaveBeenCalledWith(supabase, 'has-profile', expect.objectContaining({ kind: 'post', isAnonymous: false, topics: ['cramps'] }));
  });
  it('posts without her name when she ticks the box', async () => {
    await postFromRundown({ supabase, userId: 'has-profile', text: 'Day 2 and heat helps', anonymous: true });
    expect(community.createPost).toHaveBeenCalledWith(supabase, 'has-profile', expect.objectContaining({ isAnonymous: true }));
  });
  it('says why it could not post, so the card can offer the composer', async () => {
    expect((await postFromRundown({ supabase, userId: 'no', text: 'hello there' })).reason).toBe('no_profile');
    expect((await postFromRundown({ supabase: null, userId: null, text: 'hello there' })).reason).toBe('signed_out');
    expect((await postFromRundown({ supabase, userId: 'has-profile', text: 'hi' })).reason).toBe('empty');
  });
});
