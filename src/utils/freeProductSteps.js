/**
 * "Earn a free product": the badges, how far she is, and what to do next, from /api/campaign's status.
 * One place for the Profile card (FreeProductProgress.jsx) and the Daily Rundown card (buildRundown.js),
 * so the two never disagree. Eligibility itself is decided server-side; this only reads it.
 */

/** { state, steps, done, total, pct, next, endsAt }. state: 'off' | 'progress' | 'ready' | 'claimed'. */
export function freeProductSteps(status, { signedIn = false, hasQuiz = false } = {}) {
  const c = status?.campaign;
  const claimed = Boolean(status?.claim);
  const needAnswers = c?.feedbackRequired ?? 3;
  const needFriends = c?.referralsRequired ?? 3;
  const answers = Math.min(status?.feedbackComplete || 0, needAnswers);
  const friends = Math.min(status?.referralsVerified || 0, needFriends);
  // The server says how many posts (0 = off); signed out we show the 1 it will ask for.
  const needPosts = c ? (c.postsRequired ?? 0) : 1;
  const posts = Math.min(status?.postsDone || 0, needPosts);
  const steps = [
    { key: 'quiz', label: 'Quiz', done: hasQuiz },
    { key: 'account', label: 'Join', sr: 'free account', done: signedIn },
    { key: 'answers', label: 'Answers', count: `${answers}/${needAnswers}`, sr: `${answers} of ${needAnswers} answers`, done: answers >= needAnswers, part: needAnswers ? answers / needAnswers : 1, have: answers, need: needAnswers },
    { key: 'friends', label: 'Friends', count: `${friends}/${needFriends}`, sr: `${friends} of ${needFriends} friends`, done: friends >= needFriends, part: needFriends ? friends / needFriends : 1, have: friends, need: needFriends },
    ...(needPosts > 0 ? [{ key: 'post', label: 'Post', count: needPosts > 1 ? `${posts}/${needPosts}` : null, sr: needPosts === 1 ? 'one Community post' : `${posts} of ${needPosts} posts`, done: posts >= needPosts, part: posts / needPosts, have: posts, need: needPosts }] : []),
  ];
  const done = steps.filter((s) => s.done).length;
  const pct = Math.round((steps.reduce((t, s) => t + (s.done ? 1 : (s.part || 0)), 0) / steps.length) * 100);
  const ready = claimed || Boolean(status?.eligible);
  let state = 'off';
  if (claimed) state = 'claimed';
  else if (signedIn && status && !status.error && (ready || c?.live)) state = ready ? 'ready' : 'progress';
  // The first step she hasn't done, in the order the Profile card suggests: quiz, account, answers, a post, friends.
  const order = ['quiz', 'account', 'answers', 'post', 'friends'];
  const next = ready ? null : order.map((k) => steps.find((s) => s.key === k)).find((s) => s && !s.done) || null;
  return { state, steps, done, total: steps.length, pct, next, endsAt: c?.endsAt || null };
}

/** What the next step is called on a card: "Answer 3 quick questions", "Invite 2 more friends". */
export function nextStepLine(next) {
  if (!next) return '';
  const left = Math.max(0, (next.need || 0) - (next.have || 0));
  switch (next.key) {
    case 'quiz': return 'Next: take the 1-minute quiz.';
    case 'account': return 'Next: make your free account.';
    case 'answers': return `Next: answer ${left} quick ${left === 1 ? 'question' : 'questions'}.`;
    case 'post': return 'Next: post once in the ayna Community.';
    case 'friends': return `Next: invite ${left} more ${left === 1 ? 'friend' : 'friends'}.`;
    default: return '';
  }
}
