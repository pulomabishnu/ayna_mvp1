import { describe, it, expect } from 'vitest';
import { segmentCounts } from './email-segments.js';
describe('Dec 14 email segments (counts only)', () => {
  it('splits by verified x quiz, leaving out team, anonymous and unsubscribed accounts', () => {
    const users = [
      { id: '1', email: 'a@x.co', email_confirmed_at: 't' },
      { id: '2', email: 'b@x.co', email_confirmed_at: 't' },
      { id: '3', email: 'c@x.co' },
      { id: '4', email: 'd@x.co' },
      { id: '5', email: 'ameera@aynahealth.co', email_confirmed_at: 't' },
      { id: '6', email: 'e@x.co', is_anonymous: true },
      { id: '7', email: 'f@x.co', email_confirmed_at: 't' },
    ];
    const c = segmentCounts(users, { quizDone: new Set(['1', '3']), unsubscribed: new Set(['7']), env: {} });
    expect(c).toEqual({ verified_quiz_done: 1, verified_no_quiz: 1, unverified_quiz_done: 1, unverified_no_quiz: 1, left_out: 3 });
  });
});
