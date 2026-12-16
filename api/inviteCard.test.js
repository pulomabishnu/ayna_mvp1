import { describe, it, expect } from 'vitest';
import { codeFromQuery, uuidRangeFor, inviterName, avatarPublicUrl } from './_inviteProfile.js';
import { withInviteTags } from './join-page.js';

describe('invite link preview (Dec 15)', () => {
  it('accepts only 10-hex codes and maps them to a uuid range', () => {
    expect(codeFromQuery('0B1C2D3E4F')).toBe('0b1c2d3e4f');
    expect(codeFromQuery('../etc')).toBe('');
    expect(uuidRangeFor('0b1c2d3e4f')).toEqual({ lo: '0b1c2d3e-4f00-0000-0000-000000000000', hi: '0b1c2d3e-4fff-ffff-ffff-ffffffffffff' });
  });
  it('shows a first name or @username, nothing else', () => {
    expect(inviterName({ display_name: 'Maya Kapoor', username: 'maya' })).toBe('Maya');
    expect(inviterName({ display_name: '', username: 'puloma.b' })).toBe('@puloma.b');
    expect(inviterName({})).toBe('');
    expect(avatarPublicUrl('avatars/u1/a.jpg', 'https://x.supabase.co')).toBe('https://x.supabase.co/storage/v1/object/public/community-media/avatars/u1/a.jpg');
  });
  it('rewrites the page tags and escapes the name', () => {
    const html = '<title>ayna</title><meta property="og:title" content="old" /><meta property="og:image" content="old.png" /><meta name="twitter:image" content="old.png" /><meta property="og:description" content="d" />';
    const out = withInviteTags(html, { name: 'Ma<ya', code: '0b1c2d3e4f', origin: 'https://www.aynahealth.co' });
    expect(out).toContain('<title>Ma&lt;ya invited you to ayna</title>');
    expect(out).toContain('content="https://www.aynahealth.co/api/invite-card?ref=0b1c2d3e4f"');
    expect(out).not.toContain('old.png');
  });
});
