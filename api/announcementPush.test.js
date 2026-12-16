import { describe, expect, it } from 'vitest';
import { announcementPushFor, announcementSweep, ANNOUNCEMENT_PUSH_KIND } from './_announcementPush.js';

// Dec 8 (founder): a new ayna announcement also goes out as a phone notification.
const NOW = Date.parse('2026-12-08T20:00:00Z');
const ann = (id, minsAgo, title = 'ayna is live on the App Store!') => ({ id, title, created_at: new Date(NOW - minsAgo * 60000).toISOString() });

function fakeAdmin({ anns, users, claimed = [] }) {
  const sends = new Set(claimed.map((c) => `${c.user_id}|${c.kind}|${c.ref}`));
  const q = (table) => {
    const f = { filters: [], ins: null };
    const api = {
      select: () => api, order: () => api, limit: () => api,
      gte: (k, v) => { f.filters.push((r) => r[k] >= v); return api; },
      lte: (k, v) => { f.filters.push((r) => r[k] <= v); return api; },
      eq: (k, v) => { f.filters.push((r) => r[k] === v); return api; },
      in: (k, v) => { f.filters.push((r) => v.includes(r[k])); return api; },
      upsert: (row) => {
        const key = `${row.user_id}|${row.kind}|${row.ref}`;
        const fresh = !sends.has(key); sends.add(key);
        const res = { data: fresh ? [row] : [], error: null };
        return { select: async () => res, then: (ok) => ok(res) };
      },
      then: (ok) => {
        let rows = table === 'community_announcements' ? anns : table === 'device_tokens' ? users.map((u) => ({ user_id: u, platform: 'ios' }))
          : [...sends].map((k) => { const [user_id, kind, ref] = k.split('|'); return { user_id, kind, ref }; });
        rows = rows.filter((r) => f.filters.every((fn) => fn(r)));
        return ok({ data: rows, error: null });
      },
    };
    return api;
  };
  return { from: q, sends };
}

describe('announcement push', () => {
  it('lock screen: the announcement title, opening the Announcements tab', () => {
    expect(announcementPushFor({ title: '  New  feature ' })).toEqual({ title: 'ayna', body: 'New feature', data: { route: 'community', tab: 'announcements' } });
    expect(announcementPushFor({}).body).toBe('News from the ayna team');
  });

  it('waits 5 minutes (room to edit or delete), then pushes each phone owner once', async () => {
    const admin = fakeAdmin({ anns: [ann('new', 2), ann('a1', 8)], users: ['u1', 'u2'] });
    const pushed = [];
    const push = async (_a, userId, msg) => { pushed.push([userId, msg.body]); return { sent: 1 }; };
    const s = await announcementSweep(admin, { now: NOW, push, prefsFor: async () => new Map() });
    expect(pushed).toEqual([['u1', 'ayna is live on the App Store!'], ['u2', 'ayna is live on the App Store!']]);
    expect(s.sent).toBe(2);
    const again = await announcementSweep(admin, { now: NOW + 15 * 60000, push, prefsFor: async () => new Map() });
    expect(again.sent).toBe(2); // only 'new' (now old enough), to both; a1 is not sent again
    expect(pushed.filter(([, b]) => b).length).toBe(4);
    expect([...admin.sends].every((k) => k.includes(`|${ANNOUNCEMENT_PUSH_KIND}|`))).toBe(true);
  });

  it('notifications off: never; quiet hours: later, not dropped', async () => {
    const admin = fakeAdmin({ anns: [ann('a1', 30)], users: ['off', 'quiet', 'on'] });
    const pushed = [];
    const push = async (_a, userId) => { pushed.push(userId); return { sent: 1 }; };
    const prefsFor = async () => new Map([['off', { notificationsEnabled: false }], ['quiet', { quiet: true }]]);
    let quietNow = true;
    const inQuiet = (p) => Boolean(p.quiet) && quietNow;
    await announcementSweep(admin, { now: NOW, push, prefsFor, inQuiet });
    expect(pushed).toEqual(['on']);
    quietNow = false;
    await announcementSweep(admin, { now: NOW + 60 * 60000, push, prefsFor, inQuiet });
    expect(pushed).toEqual(['on', 'quiet']);
  });

  it('Dec 16: ayna news turned off means no announcement push', async () => {
    const admin = fakeAdmin({ anns: [ann('a1', 30)], users: ['newsoff', 'on'] });
    const pushed = [];
    const push = async (_a, userId) => { pushed.push(userId); return { sent: 1 }; };
    const prefsFor = async () => new Map([['newsoff', { categories: { news: false } }]]);
    await announcementSweep(admin, { now: NOW, push, prefsFor });
    expect(pushed).toEqual(['on']);
  });
  it('announcements older than 12 hours are not pushed late', async () => {
    const admin = fakeAdmin({ anns: [ann('old', 13 * 60)], users: ['u1'] });
    const s = await announcementSweep(admin, { now: NOW, push: async () => ({ sent: 1 }) });
    expect(s.sent).toBe(0);
  });
});
