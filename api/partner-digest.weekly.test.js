import { describe, it, expect, vi } from 'vitest';

vi.mock('./partner-studio.js', () => ({ brandViewData: async () => ({ history: [], catalog: [] }) }));
vi.mock('../src/partnerStudio/engine/intel.js', () => ({ brandIntel: (_d, brand) => ({ brand, own: brand === 'Empty' ? [] : [{ id: 'p1', category: 'c' }], opportunities: [{ severity: 'fix', title: 'Fix the label', todo: 'Send it.' }] }), SEVERITY_LABEL: { fix: 'Fix first' }, shortName: (n) => n }));

function fakeAdmin({ members, notices = [] }) {
  const saved = [];
  return {
    saved,
    from(table) {
      const q = { _f: {}, select() { return q; }, eq(k, v) { q._f[k] = v; return q; }, is() { return q; }, gte() { return q; },
        limit: async () => (table === 'brand_studio_notices' ? { data: notices.filter((n) => n.brand === q._f.brand && n.key === q._f.key) } : { data: [] }),
        in: async () => ({ data: [], error: null }),
        upsert: async (rows) => { saved.push(...rows); return { error: null }; },
        then: (r) => r(table === 'partner_brand_members' ? { data: members, error: null } : { data: [], error: null }) };
      return q;
    },
  };
}

describe('weekly email on a schedule', () => {
  it('sends once per brand per week, only to brands someone joined', async () => {
    const { runWeekly, weekKey } = await import('./partner-digest.js');
    expect(weekKey(new Date('2026-12-09T15:00:00Z'))).toBe('2026-12-07');
    const admin = fakeAdmin({ members: [
      { brand: 'Moon', email: 'a@moon.co', joined_at: '2026-12-01' }, { brand: 'Moon', email: 'b@moon.co', joined_at: null },
      { brand: 'Quiet', email: 'q@quiet.co', joined_at: null },
    ], notices: [] });
    const send = vi.fn(async () => true);
    const r = await runWeekly({ admin, now: new Date('2026-12-07T14:07:00Z'), send });
    expect(r.brands.find((b) => b.brand === 'Moon').sent).toBe(2);
    expect(r.brands.find((b) => b.brand === 'Quiet').skipped).toBe('nobody_joined');
    expect(send.mock.calls[0][0].email.subject).toMatch(/fix the label/i);
    expect(admin.saved).toEqual([{ brand: 'Moon', key: 'weekly:2026-12-07' }]);
    const again = await runWeekly({ admin: fakeAdmin({ members: [{ brand: 'Moon', email: 'a@moon.co', joined_at: 'x' }], notices: [{ brand: 'Moon', key: 'weekly:2026-12-07' }] }), now: new Date('2026-12-07T15:00:00Z'), send });
    expect(again.brands[0].skipped).toBe('already_sent');
  });
});
