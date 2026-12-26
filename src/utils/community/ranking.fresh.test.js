import { describe, it, expect } from 'vitest';
import { rankForYou } from './ranking.js';
import { newestCreatedAt } from './useNewPostsCount.js';

const now = Date.parse('2026-12-18T12:00:00Z');
const ago = (h) => new Date(now - h * 36e5).toISOString();

describe('For you: fresh posts first (Dec 18)', () => {
  it('puts posts from the last 24h on top, newest first, then the ranked rest', () => {
    const posts = [
      { id: 'old-hot', created_at: ago(400), helpful_count: 50, comment_count: 20 },
      { id: 'new-2', created_at: ago(2) },
      { id: 'mid', created_at: ago(30), helpful_count: 1 },
      { id: 'new-1', created_at: ago(0.1) },
    ];
    const ids = rankForYou(posts, {}, now).map((p) => p.id);
    expect(ids.slice(0, 2)).toEqual(['new-1', 'new-2']);
    expect(ids).toHaveLength(4);
    expect(ids.slice(2).sort()).toEqual(['mid', 'old-hot']);
  });
  it('keeps every post and tolerates missing dates', () => {
    const ids = rankForYou([{ id: 'a' }, { id: 'b', created_at: ago(1) }], {}, now).map((p) => p.id);
    expect(ids).toEqual(['b', 'a']);
  });
  it('newestCreatedAt finds the newest post', () => {
    expect(newestCreatedAt([{ created_at: ago(5) }, { created_at: ago(1) }, {}])).toBe(ago(1));
    expect(newestCreatedAt([])).toBe(null);
  });
});

import { countNewerPosts } from './communityStoreCore.js';

describe('countNewerPosts', () => {
  it('counts posts newer than the newest shown, not her own, by tab kind', async () => {
    const log = [];
    const q = { select: (c, o) => { log.push(['select', c, o]); return q; }, gt: (c, v) => { log.push(['gt', c, v]); return q; }, neq: (c, v) => { log.push(['neq', c, v]); return q; }, eq: (c, v) => { log.push(['eq', c, v]); return q; }, then: (r) => Promise.resolve({ count: 3, error: null }).then(r) };
    const n = await countNewerPosts({ from: (t) => { log.push(['from', t]); return q; } }, { since: '2026-12-18T11:00:00Z', kind: 'question' });
    expect(n).toBe(3);
    expect(log).toContainEqual(['from', 'community_feed_posts']);
    expect(log).toContainEqual(['gt', 'created_at', '2026-12-18T11:00:00Z']);
    expect(log).toContainEqual(['neq', 'is_mine', true]);
    expect(log).toContainEqual(['eq', 'kind', 'question']);
    expect(await countNewerPosts({}, { since: null })).toBe(0);
  });
});
