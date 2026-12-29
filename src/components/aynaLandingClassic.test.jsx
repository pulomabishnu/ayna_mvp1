// @vitest-environment jsdom
// Dec 27: "Use on web" on the website home opens the original web home at /?web=1; Back returns.
import { describe, it, expect, afterEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';

vi.mock('./landing/HomeV6.jsx', () => ({ default: ({ onUseWeb }) => <button type="button" onClick={onUseWeb}>Use on web</button> }));
vi.mock('./WebHomeClassic.jsx', () => ({ default: ({ onStartQuiz }) => <p onClick={onStartQuiz}>classic home</p> }));
const { default: AynaLanding } = await import('./AynaLanding.jsx');

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root; let host;
afterEach(() => { act(() => root?.unmount()); host?.remove(); window.history.replaceState(null, '', '/'); });
const mount = async (el) => { host = document.createElement('div'); document.body.append(host); root = createRoot(host); await act(async () => root.render(el)); };
const settle = () => act(async () => { await new Promise((r) => setTimeout(r, 20)); });

describe('Use on web opens the original web home', () => {
  it('switches to the classic home and puts /?web=1 in the address; Back returns', async () => {
    await mount(<AynaLanding onStartQuiz={() => {}} />);
    expect(host.textContent).toContain('Use on web');
    await act(async () => host.querySelector('button').click());
    await settle();
    expect(window.location.search).toBe('?web=1');
    expect(host.textContent).toContain('classic home');
    window.history.replaceState(null, '', '/');
    await act(async () => window.dispatchEvent(new PopStateEvent('popstate')));
    expect(host.textContent).toContain('Use on web');
  });
  it('opening /?web=1 directly shows the classic home, with the same handlers', async () => {
    window.history.replaceState(null, '', '/?web=1');
    const onStartQuiz = vi.fn();
    await mount(<AynaLanding onStartQuiz={onStartQuiz} />);
    await settle();
    await act(async () => host.querySelector('p').click());
    expect(onStartQuiz).toHaveBeenCalled();
  });
});
