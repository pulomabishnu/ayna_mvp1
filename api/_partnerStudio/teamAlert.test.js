import { describe, it, expect, vi, afterEach } from 'vitest';
import { submissionKind, submissionAlert, sendTeamAlert } from './teamAlert.js';

afterEach(() => { vi.unstubAllEnvs(); });

describe('team alerts', () => {
  it('names the kind of submission', () => {
    expect(submissionKind('photos-12')).toBe('New photos');
    expect(submissionKind('edit-12')).toBe('Product update');
    expect(submissionKind('research-12')).toBe('Research request');
    expect(submissionKind('fix-1', [{ type: 'image/png' }])).toBe('New photos');
  });
  it('escapes what brands type', () => {
    const e = submissionAlert({ brand: 'Demo', actionId: 'edit-1', actionTitle: 'Edit', author: 'Dana', body: '<b>hi</b>' });
    expect(e.subject).toBe('Product update from Demo');
    expect(e.html).toContain('&lt;b&gt;hi');
    expect(e.text).toContain('<b>hi</b>');
  });
  it('sends to ADMIN_EMAILS only when Resend is set', async () => {
    const fetchImpl = vi.fn(async () => ({ ok: true }));
    expect(await sendTeamAlert({ subject: 's', html: 'h', text: 't' }, { fetchImpl })).toBe(false);
    vi.stubEnv('RESEND_API_KEY', 'k'); vi.stubEnv('ADMIN_EMAILS', 'a@x.co, b@x.co');
    expect(await sendTeamAlert({ subject: 's', html: 'h', text: 't' }, { fetchImpl })).toBe(true);
    expect(JSON.parse(fetchImpl.mock.calls[0][1].body).to).toEqual(['a@x.co', 'b@x.co']);
  });
});
