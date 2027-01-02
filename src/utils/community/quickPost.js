// Posting straight from the Daily Rundown (Dec 27 ayna sync, Ameera: "we can literally have a prompt and have
// them type it ... and just post it"; iOS Update #2: "prompts and u can type and post directly").
// Same rules as the Community composer: the community-rules filter, a community profile first, hashtags become
// topics. Anything that can't post here (signed out, no profile yet) says so, and the caller falls back to the
// Community composer with her words already in it.
import * as community from './communityStore.js';
import { breaksCommunityRules } from '../communityRules.js';
import { extractHashtagTopics } from './topics.js';

export const QUICK_POST_MIN = 3;

export async function postFromRundown({ supabase, userId, text, anonymous = false, topics = [] } = {}) {
  const body = String(text || '').trim();
  if (body.length < QUICK_POST_MIN) return { ok: false, reason: 'empty' };
  if (breaksCommunityRules(body)) return { ok: false, reason: 'rules' };
  if (!supabase || !userId) return { ok: false, reason: 'signed_out' };
  let profile = null;
  try { profile = await community.getMyCommunityProfile(supabase, userId); } catch { profile = null; }
  if (!profile) return { ok: false, reason: 'no_profile' };
  try {
    const all = [...new Set([...extractHashtagTopics(body), ...topics.filter(Boolean)])].slice(0, 5);
    const row = await community.createPost(supabase, userId, { kind: 'post', body, topics: all, isAnonymous: Boolean(anonymous) });
    return { ok: true, id: row?.id || null };
  } catch (error) {
    return { ok: false, reason: 'failed', message: community.friendlyError(error) };
  }
}
