import { describe, expect, it } from 'vitest';
import { swapTokenFromPath, tokenFromPath } from './giftBoxClient';

describe('gift box links', () => {
  it('tells a winner link from a "pick something else" link', () => {
    expect(tokenFromPath('/gift/AbCdEfGhIjKlMnOpQrStUvWx')).toBe('AbCdEfGhIjKlMnOpQrStUvWx');
    expect(tokenFromPath('/gift/swap/AbCdEfGhIjKlMnOpQrStUvWx')).toBe('');
    expect(swapTokenFromPath('/gift/swap/AbCdEfGhIjKlMnOpQrStUvWx/')).toBe('AbCdEfGhIjKlMnOpQrStUvWx');
    expect(swapTokenFromPath('/gift/AbCdEfGhIjKlMnOpQrStUvWx')).toBe('');
    expect(swapTokenFromPath('/gift/swap/short')).toBe('');
  });
});
