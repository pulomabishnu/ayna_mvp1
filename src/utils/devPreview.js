// Dev preview gate for the sample fixtures (?fixture=today, ?healthdemo=1).
// True on `vite` dev, and on a local production build served over plain
// http://localhost:<port> (so design QA can grade the real build), and on Vercel branch previews. Never on a
// real host, and never inside the native app: Capacitor serves from
// capacitor://localhost (iOS) or https://localhost (Android) with no port.
export function devPreviewOn() {
  if (import.meta.env.DEV) return true;
  if (typeof window === 'undefined' || !window.location) return false;
  const { hostname, protocol, port } = window.location;
  if (window.Capacitor?.isNativePlatform?.()) return false;
  if (hostname === 'localhost' && protocol === 'http:' && Boolean(port)) return true;
  // Dec 28: a Vercel branch preview of this repo (aynamvp1-git-<branch>-...vercel.app), so the team can test a PR with
  // sample data. Never aynahealth.co or any other host.
  return protocol === 'https:' && /^aynamvp1-git-[a-z0-9-]+\.vercel\.app$/.test(hostname);
}
