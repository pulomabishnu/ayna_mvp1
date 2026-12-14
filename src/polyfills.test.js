import { afterEach, describe, expect, it, vi } from 'vitest';

const original = AbortSignal.timeout;

describe('polyfills', () => {
  afterEach(() => {
    AbortSignal.timeout = original;
    vi.useRealTimers();
    vi.resetModules();
  });

  it('adds AbortSignal.timeout on browsers without it (Chrome before 103)', async () => {
    delete AbortSignal.timeout;
    expect(AbortSignal.timeout).toBeUndefined();
    vi.useFakeTimers();
    await import('./polyfills.js');
    const signal = AbortSignal.timeout(8000);
    expect(signal.aborted).toBe(false);
    vi.advanceTimersByTime(8000);
    expect(signal.aborted).toBe(true);
    expect(signal.reason.name).toBe('TimeoutError');
  });

  it('keeps the browser AbortSignal.timeout when it exists', async () => {
    await import('./polyfills.js');
    expect(AbortSignal.timeout).toBe(original);
  });
});
