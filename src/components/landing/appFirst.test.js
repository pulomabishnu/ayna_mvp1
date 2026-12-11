import { describe, it, expect } from 'vitest';
import { deviceKind, membersLine, APP_LINK } from './appFirstUtils.js';
import { countMembers, roundDown10 } from '../../../api/member-count.js';

describe('app-first home (Website Update #1)', () => {
  it('tells iPhone, iPad, Android and computers apart', () => {
    expect(deviceKind('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', 5)).toBe('ios');
    expect(deviceKind('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari', 5)).toBe('ios'); // iPad as Mac
    expect(deviceKind('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari', 0)).toBe('desktop');
    expect(deviceKind('Mozilla/5.0 (Linux; Android 15; Pixel 9)', 5)).toBe('android');
    expect(deviceKind('', 0)).toBe('desktop');
    expect(APP_LINK).toBe('https://apps.apple.com/us/app/ayna-health/id6811648781?ct=website');
  });

  it('shows the members line only from 100 up', () => {
    expect(membersLine(140)).toBe('Join 140+ members on ayna');
    expect(membersLine(90)).toBeNull();
    expect(membersLine(null)).toBeNull();
  });

  it('counts confirmed accounts only, leaves out anonymous and team accounts, rounds down to 10', () => {
    const env = { ANALYTICS_TEAM_EMAILS: 'tester@example.com' };
    const users = [
      { email: 'a@example.com', email_confirmed_at: 'x' },
      { email: 'b@example.com' }, // never confirmed
      { email: 'c@example.com', email_confirmed_at: 'x', is_anonymous: true },
      { email: 'ameera@aynahealth.co', email_confirmed_at: 'x' },
      { email: 'tester@example.com', email_confirmed_at: 'x' },
      { phone: '1', phone_confirmed_at: 'x' },
    ];
    expect(countMembers(users, env)).toBe(2);
    expect(roundDown10(147)).toBe(140);
    expect(roundDown10(9)).toBe(0);
  });
});
