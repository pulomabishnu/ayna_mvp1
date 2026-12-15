import { describe, it, expect, vi } from 'vitest';
vi.mock('@capacitor/core', () => ({ Capacitor: { getPlatform: () => 'web', isNativePlatform: () => false } }));
import { bestPhone, smsHref, publicOrigin, canPickContact, shareInvite, PUBLIC_SITE } from './invite.js';
import { inviteLinkFor } from '../../utils/badges.js';

describe('invite friends', () => {
  it('texts the mobile number first, digits only', () => {
    expect(bestPhone({ phones: [{ type: 'home', number: '(212) 555-0100' }, { type: 'mobile', number: '+1 (347) 555-0199' }] })).toBe('+13475550199');
    expect(bestPhone({ phones: [{ number: '555-0100 x' }] })).toBe('5550100');
    expect(bestPhone({ phones: [] })).toBeNull();
    expect(bestPhone({ phones: [{ number: '12' }] })).toBeNull();
  });
  it('builds an iOS sms link with the invite typed in', () => {
    expect(smsHref('+13475550199', 'Join me: https://www.aynahealth.co/join?ref=abc')).toBe('sms:+13475550199&body=Join%20me%3A%20https%3A%2F%2Fwww.aynahealth.co%2Fjoin%3Fref%3Dabc');
  });
  it('links point at the public site, never localhost or the app', () => {
    expect(publicOrigin()).toBe(PUBLIC_SITE); // jsdom runs on localhost
    expect(inviteLinkFor('3f2a9c1e-1234-5678-9abc-def012345678', 'https://x.test')).toBe('https://x.test/join?ref=3f2a9c1e12');
  });
  it('contacts are offered only in the iPhone app', () => {
    expect(canPickContact()).toBe(false);
  });
  it('falls back to copying the link on the web', async () => {
    const writeText = vi.fn().mockResolvedValue();
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    expect(await shareInvite({ url: 'https://www.aynahealth.co/join?ref=a' })).toBe('copied');
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('https://www.aynahealth.co/join?ref=a'));
    expect(await shareInvite({})).toBe('failed');
  });
});

import { toE164, sha256Hex } from './invite.js';
import { phoneHash } from '../../../api/find-friends.js';
describe('find friends hashing', () => {
  it('normalizes US numbers the same way the server does', () => {
    expect(toE164('(347) 555-0199')).toBe('+13475550199');
    expect(toE164('1 347 555 0199')).toBe('+13475550199');
    expect(toE164('+1 347-555-0199')).toBe('+13475550199');
    expect(toE164('+44 20 7946 0958')).toBeNull();
    expect(toE164('555-0199')).toBeNull();
  });
  it('the phone and the server make the same hash', async () => {
    expect(await sha256Hex('+13475550199')).toBe(phoneHash('+13475550199'));
  });
});
