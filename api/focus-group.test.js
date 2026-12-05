import { describe, it, expect, vi } from 'vitest';
import handler, { pickNext, CALENDAR_URL } from './focus-group.js';
import { mockRes } from './_test-helpers.js';

// The shape Luma's calendar listing returned on Dec 4 (trimmed).
const ev = (api_id, url, name, start_at, end_at) => ({ event: { api_id, url, name, start_at, end_at } });
const REPLY = {
  entries: [
    ev('evt-ln047sOwGjVdzBi', 'wear1', 'ayna wearables focus group: oura ring + apple watch users', '2026-12-10T01:00:00.000Z', '2026-12-10T01:45:00.000Z'),
    ev('evt-i2Dfnz4H8ZAzTgc', 'next2', 'ayna weekly focus group', '2026-12-15T01:00:00.000Z', '2026-12-15T01:45:00.000Z'),
    ev('evt-F13689eXQUQywFj', 'o9irslim', 'ayna weekly focus group', '2026-12-08T01:00:00.000Z', '2026-12-08T01:45:00.000Z'),
  ],
  has_more: false,
};

describe('next weekly focus group', () => {
  it('picks the soonest weekly group, not the wearables one', () => {
    expect(pickNext(REPLY, Date.parse('2026-12-05T12:00:00Z'))).toEqual({
      url: 'https://luma.com/o9irslim', eventId: 'evt-F13689eXQUQywFj', name: 'ayna weekly focus group',
      startAt: '2026-12-08T01:00:00.000Z', endAt: '2026-12-08T01:45:00.000Z',
    });
  });
  it('stays on this week until the session ends, then moves to next week', () => {
    expect(pickNext(REPLY, Date.parse('2026-12-08T01:30:00Z')).eventId).toBe('evt-F13689eXQUQywFj');
    expect(pickNext(REPLY, Date.parse('2026-12-08T01:46:00Z')).eventId).toBe('evt-i2Dfnz4H8ZAzTgc');
  });
  it('nothing usable means null', () => {
    expect(pickNext({ entries: [] })).toBeNull();
    expect(pickNext(null)).toBeNull();
    expect(pickNext({ entries: [ev('e', 'bad/../url', 'ayna weekly focus group', '2099-01-01T00:00:00Z', '2099-01-01T01:00:00Z')] })).toBeNull();
  });
  it('answers with the event, cached at the edge', async () => {
    const fetchImpl = vi.fn(async () => ({ ok: true, json: async () => ({ entries: [ev('evt-x', 'abc123', 'ayna weekly focus group', '2099-01-01T01:00:00Z', '2099-01-01T01:45:00Z')] }) }));
    const res = mockRes();
    await handler({ method: 'GET' }, res, { fetchImpl });
    expect(fetchImpl.mock.calls[0][0]).toContain('calendar_api_id=cal-eRJkXgTF5a7LbsN');
    expect(res.statusCode).toBe(200);
    expect(res.body).toMatchObject({ url: 'https://luma.com/abc123', eventId: 'evt-x' });
    expect(res.headers['Cache-Control'] || res.headers['cache-control']).toContain('s-maxage=600');
  });
  it('falls back to the calendar when Luma fails', async () => {
    for (const fetchImpl of [async () => ({ ok: false, status: 500 }), async () => { throw new Error('down'); }]) {
      const res = mockRes();
      await handler({ method: 'GET' }, res, { fetchImpl });
      expect(res.statusCode).toBe(200);
      expect(res.body).toMatchObject({ url: CALENDAR_URL, fallback: true });
      expect(res.body.reason).toMatch(/^luma /);
    }
  });
});
