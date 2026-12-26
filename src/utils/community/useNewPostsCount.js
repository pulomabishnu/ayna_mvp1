import { useEffect, useState } from 'react';
import { countNewerPosts } from './communityStoreCore.js';

/* Dec 18 (founder: community "not updating"): an open feed never picked up new
 * posts. Every minute, while the page is visible, count posts newer than the
 * newest one shown; the feed shows a "N new posts" bar that reloads it. */
export const NEW_POSTS_POLL_MS = 60000;

export function newestCreatedAt(posts) {
  let best = null;
  for (const p of posts || []) {
    if (p?.created_at && (!best || Date.parse(p.created_at) > Date.parse(best))) best = p.created_at;
  }
  return best;
}

export function useNewPostsCount(supabase, posts, { enabled = true, kind = null } = {}) {
  const since = newestCreatedAt(posts);
  // The count belongs to one "newest post"; once the feed reloads it no longer applies.
  const [state, setState] = useState({ key: '', count: 0 });
  const key = `${since}|${kind}`;
  useEffect(() => {
    if (!supabase || !enabled || !since) return undefined;
    let active = true;
    const tick = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      countNewerPosts(supabase, { since, kind }).then((n) => { if (active) setState({ key, count: n }); }).catch(() => {});
    };
    const id = window.setInterval(tick, NEW_POSTS_POLL_MS);
    const onVis = () => { if (document.visibilityState === 'visible') tick(); };
    document.addEventListener('visibilitychange', onVis);
    return () => { active = false; window.clearInterval(id); document.removeEventListener('visibilitychange', onVis); };
  }, [supabase, enabled, since, kind, key]);
  return enabled && state.key === key ? state.count : 0;
}
