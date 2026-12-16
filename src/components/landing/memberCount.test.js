import { describe, it, expect } from 'vitest';
import { membersLine, proShown } from './memberCount.js';
import { countMembers, roundDown10, countPro, roundDownPro } from '../../../api/member-count.js';

describe('live member count (Website Update #1)', () => {
  it('shows the line only from 100 up', () => {
    expect(membersLine(140)).toBe('Join 140+ members on ayna');
    expect(membersLine(90)).toBeNull();
    expect(membersLine(null)).toBeNull();
  });
  it('counts confirmed accounts only, leaves out anonymous and team accounts, rounds down to 10', () => {
    const env = { ANALYTICS_TEAM_EMAILS: 'tester@example.com' };
    const users = [
      { email: 'a@example.com', email_confirmed_at: 'x' },
      { email: 'b@example.com' },
      { email: 'c@example.com', email_confirmed_at: 'x', is_anonymous: true },
      { email: 'ameera@aynahealth.co', email_confirmed_at: 'x' },
      { email: 'tester@example.com', email_confirmed_at: 'x' },
      { phone: '1', phone_confirmed_at: 'x' },
    ];
    expect(countMembers(users, env)).toBe(2);
    expect(roundDown10(147)).toBe(140);
    expect(roundDown10(9)).toBe(0);
  });
  it('counts Pro members (paid or trial, not gifted, not team), rounds down, shows from 10', () => {
    const m = new Map([['a', { status: 'paying' }], ['b', { status: 'free_trial' }], ['c', { status: 'free_pass' }], ['t', { status: 'paying' }], ['d', { status: 'canceling' }]]);
    expect(countPro(m, new Set(['t']))).toBe(3);
    expect(roundDownPro(23)).toBe(20);
    expect(roundDownPro(147)).toBe(140);
    expect(proShown(20)).toBe(20);
    expect(proShown(5)).toBeNull();
  });
});
