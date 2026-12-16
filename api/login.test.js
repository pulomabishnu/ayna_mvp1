import { describe, it, expect } from 'vitest';
import { identifierKind, findUserId } from './login.js';
import { matchHashes, phoneHash } from './find-friends.js';

const db = (tables) => ({
  from: (t) => {
    const rows = tables[t] || [];
    let filtered = rows;
    const q = {
      select: () => q,
      eq: (k, v) => { filtered = filtered.filter((r) => r[k] === v); return q; },
      ilike: (k, v) => { const re = new RegExp(`^${String(v).replace(/\\([\\%_])/g, '$1').replace(/[.*+?^${}()|[\]]/g, '\\$&')}$`, 'i'); filtered = filtered.filter((r) => re.test(r[k])); return q; },
      limit: async () => ({ data: filtered }),
      maybeSingle: async () => ({ data: filtered[0] || null }),
    };
    return q;
  },
});

describe('/api/login', () => {
  it('tells usernames and phone numbers apart, and leaves emails alone', () => {
    expect(identifierKind('(347) 555-0199')).toBe('phone');
    expect(identifierKind('+13475550199')).toBe('phone');
    expect(identifierKind('@maya_k')).toBe('username');
    expect(identifierKind('maya.k')).toBe('username');
    expect(identifierKind('maya@aynahealth.co')).toBeNull();
    expect(identifierKind('a b c')).toBeNull();
  });
  it('finds the account by verified phone or username, case-insensitively', async () => {
    const d = db({
      phone_numbers: [{ user_id: 'u1', phone_number: '+13475550199', is_verified: true }, { user_id: 'u2', phone_number: '+12125550100', is_verified: false }],
      community_profiles: [{ user_id: 'u3', username: 'Maya_K' }, { user_id: 'u4', username: 'mayaxk' }],
    });
    expect(await findUserId(d, '347-555-0199')).toBe('u1');
    expect(await findUserId(d, '2125550100')).toBeNull(); // not verified
    expect(await findUserId(d, '@maya_k')).toBe('u3');
    expect(await findUserId(d, 'nobody')).toBeNull();
  });
});

describe('/api/find-friends', () => {
  it('matches only hashes it was sent, never yourself', () => {
    const rows = [{ user_id: 'me', phone_number: '+13475550199' }, { user_id: 'f1', phone_number: '+12125550100' }, { user_id: 'f2', phone_number: '+16465550111' }];
    const got = matchHashes(rows, [phoneHash('+13475550199'), phoneHash('+12125550100')], 'me');
    expect(got.map((g) => g.userId)).toEqual(['f1']);
  });
});
