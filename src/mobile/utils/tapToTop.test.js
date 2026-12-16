// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { shouldScrollToTop } from './tapToTop.js';

const el = (html, sel) => { document.body.innerHTML = html; return document.querySelector(sel); };
describe('tap to top', () => {
  it('scrolls for a tap in the status bar strip', () => { expect(shouldScrollToTop(el('<div><p id="x">a</p></div>', '#x'), 10, 47)).toBe(true); });
  it('never steals a tap on a button', () => { expect(shouldScrollToTop(el('<header><button id="x">Post</button></header>', '#x'), 10, 47)).toBe(false); });
  it('ignores taps lower on the page', () => { expect(shouldScrollToTop(el('<div><p id="x">a</p></div>', '#x'), 400, 47)).toBe(false); });
});
