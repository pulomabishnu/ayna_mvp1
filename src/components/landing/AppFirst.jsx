import { useEffect, useState, useSyncExternalStore } from 'react';
import { APP_LINK, deviceKind, membersLine } from './appFirstUtils.js';
import { countJourneyStep } from '../../utils/journeyStep.js';
import { trackLandingCta } from '../../utils/funnelEvents.js';
import { FOCUS_GROUP_URL, trackFocusGroupClick } from '../../utils/focusGroup.js';
import { Marquee } from '../ui/ay/index.js';
import { BETA_QUOTES } from './landingData.js';
import './app-first.css';

/*
 * Website Update #1 (Dec 10, founder): the home page leads with the app, like Alinea Invest
 * ("like alinea's website except it has a go to web option", "emphasize downloading the app
 * and using the website as a secondary kinda like spotify"). Her inspo: a centred hero with the
 * phone under it and small cards floating beside it, a members line, feature rows with a phone
 * each, a quotes grid, a place for brands, and the FAQ last.
 *
 * Which button leads depends on the device:
 *   iPhone / iPad: Get the free app (App Store), then Or use ayna on the web.
 *   Android: the web quiz (no Android app yet), with "Android app coming soon".
 *   Computer: Get the free iPhone app, then Or use ayna on the web.
 * Signed in with a profile, the web Home stays first (she already uses ayna here).
 * Research: Adjust (web-to-app best practices), Bitly (app install pages), Unicorn Platform
 * (section order), Apple (Smart App Banner, added in index.html).
 */

const noSub = () => () => {};
/** Which device, after hydration (the prerendered page is the computer version). */
function useDevice() {
  return useSyncExternalStore(noSub, () => deviceKind(), () => 'desktop');
}

function readCachedMembers() {
  try { const c = Number(sessionStorage.getItem('ayna_members')); return c > 0 ? c : null; } catch { return null; }
}
/** Live member count (api/member-count.js), cached for the visit. */
function useMembers() {
  const [n, setN] = useState(readCachedMembers);
  useEffect(() => {
    if (n != null) return undefined;
    let off = false;
    fetch('/api/member-count').then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (off || !j || !Number.isFinite(j.members)) return;
      setN(j.members);
      try { sessionStorage.setItem('ayna_members', String(j.members)); } catch { /* private window */ }
    }).catch(() => {});
    return () => { off = true; };
  }, [n]);
  return n;
}


const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>;

const APP_STEPS = { hero: 'cta_app_hero', hero_link: 'cta_app_hero_link', end: 'cta_app_end', end_link: 'cta_app_end_link' };
function appTap(place) {
  return () => { countJourneyStep(APP_STEPS[place]); trackLandingCta('get_app', 'web', `Get the app (${place})`); };
}

/** The members pill above the hero title (her inspo: FoodHue, "Loved by 2.4M users"). */
export function MembersPill() {
  const members = membersLine(useMembers());
  if (!members) return null;
  return <p className="af-members"><span className="af-faces" aria-hidden="true"><i>A</i><i>M</i><i>J</i></span>{members}</p>;
}

/** The hero's buttons. `webCta` is the page's web action ({ label, go }). */
export function HeroActions({ webCta, home = false, place = 'hero' }) {
  const device = useDevice();
  const appBtn = (label) => (
    <a className="af-btn af-btn--app" href={APP_LINK} target="_blank" rel="noopener noreferrer" data-tour={place === 'hero' ? 'landing-start' : undefined} onClick={appTap(place)}>
      {label}<Arrow />
    </a>
  );
  const webBtn = <button type="button" className="af-btn af-btn--web" data-tour={place === 'hero' ? 'landing-start' : undefined} onClick={webCta.go}>{webCta.label}<Arrow /></button>;
  const webLink = <button type="button" className="af-weblink" onClick={webCta.go}>Or use ayna on the web<Arrow /></button>;
  const appLink = <a className="af-weblink" href={APP_LINK} target="_blank" rel="noopener noreferrer" onClick={appTap(`${place}_link`)}>Get the iPhone app<Arrow /></a>;
  let main; let second; let note = null;
  if (home) { main = webBtn; second = appLink; }
  else if (device === 'android') { main = webBtn; note = 'Android app coming soon.'; }
  else { main = appBtn(device === 'ios' ? 'Get the free app' : 'Get the free iPhone app'); second = webLink; }
  return (
    <div className="af-actions">
      {main}
      {second}
      {note && <p className="af-note">{note}</p>}
    </div>
  );
}

/** The phone under the hero, with small cards floating beside it (her inspo: Chatassist, Mercurius). */
export function HeroPhone() {
  // Dec 11 (founder: "why is the phone so tiny"): her inspo shows big phones, often three fanned out
  // (inspo 1, 2, 5, 19, 37, 43): the home screen in front, the matches and why-it-fits behind it.
  return (
    <div className="af-stage" aria-hidden="true">
      <span className="af-phone is-back is-left"><img src="/landing/app/your-products.webp" alt="" width="512" height="1120" loading="eager" decoding="async" /></span>
      <span className="af-phone is-front"><img src="/landing/app/health-together.webp" alt="" width="512" height="1120" loading="eager" decoding="async" /></span>
      <span className="af-phone is-back is-right"><img src="/landing/app/why-it-fits.webp" alt="" width="512" height="1120" loading="eager" decoding="async" /></span>
    </div>
  );
}

const FEATURES = [
  { img: 'your-products', h: 'Products matched to you', p: 'Tell us about your body, goals and medicines. Get products ranked for you, with a match % for each.', card: 'p-thermacare', cap: 'Your top match' },
  { img: 'why-it-fits', h: 'See why it fits', p: 'The research and the safety notes for each product, in plain English.', card: 'p-saalt-cup', cap: 'Why it fits' },
  { img: 'health-together', h: 'Your cycle, sleep and steps, together', p: 'Log how you feel each day and see highlights from Apple Health, all in one place.', card: 'p-magnesium-glycinate', cap: 'Today', pro: true },
];

/** Three feature rows, each with a real app screen and one small tilted product card. */
export function AppFeatures() {
  return (
    <section className="af-sec af-cream af-feats" aria-labelledby="af-feats-h">
      <div className="af-wrap">
        <h2 id="af-feats-h" className="af-h2 af-center">Everything in one place</h2>
        {FEATURES.map((f, i) => (
          <div key={f.img} className={`af-feat af-rise${i % 2 ? ' is-flip' : ''}`}>
            <div className="af-feat__words">
              <h3 className="af-h3">{f.h}</h3>
              <p>{f.p}</p>
              {f.pro && <p className="af-tag">Health data with ayna Pro</p>}
            </div>
            <div className="af-feat__art" aria-hidden="true">
              <span className="af-phone is-sm"><img src={`/landing/app/${f.img}.webp`} alt="" width="512" height="1120" loading="lazy" decoding="async" /></span>
              <span className="af-polaroid"><img src={`/products/catalog/${f.card}.webp`} alt="" width="160" height="160" loading="lazy" decoding="async" /><b>{f.cap}</b></span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const MORE = ['Ask ayna', 'Symptom logging', 'Cycle trends', 'Routines', 'Community', 'Library reads', 'Saved products', 'Apple Health and Oura (Pro)'];
/** "And a lot more": one slow row of what else is in the app (pauses on hover; still under reduced motion). */
export function MoreInApp() {
  return (
    <section className="af-sec af-butter af-more" aria-labelledby="af-more-h">
      <div className="af-wrap"><h2 id="af-more-h" className="af-h2 af-center">And a lot more</h2></div>
      <Marquee items={MORE} tone="butter" className="af-marquee" />
    </section>
  );
}

/** Beta tester quotes as a grid of cards (her inspo: Chatassist), with the focus group link. */
export function QuoteGrid() {
  return (
    <section className="af-sec af-cream af-quotes" aria-labelledby="af-quotes-h">
      <div className="af-wrap">
        <h2 id="af-quotes-h" className="af-h2 af-center">What beta testers say</h2>
        <ul className="af-qgrid">
          {BETA_QUOTES.map((q) => (
            <li key={q.q} className={`af-card af-rise is-${q.tone}`}><blockquote><p>“{q.q}”</p></blockquote><small>Beta tester</small></li>
          ))}
        </ul>
        <p className="af-center af-small">
          <a href={FOCUS_GROUP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackFocusGroupClick('landing_testimonials')}>
            Join our weekly focus group, every Monday at 8 PM ET <span aria-hidden="true">↗</span><span className="sr-only"> (opens Luma in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}

/** One line on how ayna makes money, under the numbers (Seeto feedback, Dec; wording from /how-we-make-money). */
export function MoneyLine() {
  return (
    <section className="af-sec af-butter af-money-sec">
      <div className="af-wrap">
        <div className="af-card af-money af-rise">
          <b>Free to use. Brands can’t pay for a better match.</b>
          <p>We earn from some shop links and optional ayna Pro. <a href="/how-we-make-money" onClick={() => countJourneyStep('cta_money')}>How ayna makes money</a></p>
        </div>
      </div>
    </section>
  );
}

/** For brands (founder, Dec 10: "there should be somewhere that says for brands"). */
export function ForBrands() {
  return (
    <section className="af-sec af-cream af-brands" aria-labelledby="af-brands-h">
      <div className="af-wrap af-brands__in af-rise">
        <div>
          <h2 id="af-brands-h" className="af-h2">For brands</h2>
          <p className="af-lede">See how shoppers find your products on ayna, what holds them back, and what to fix first. Free during early access.</p>
        </div>
        <a className="af-btn af-btn--ink" href="/brand-studio/apply" onClick={() => countJourneyStep('cta_for_brands')}>Apply for Brand Studio<Arrow /></a>
      </div>
    </section>
  );
}

/** The pink close: the app once more, then the web. */
export function AppClose({ webCta, home = false }) {
  return (
    <section className="af-sec af-pink af-close" aria-labelledby="af-close-h">
      <div className="af-wrap af-close__in af-rise">
        <h2 id="af-close-h" className="af-h2 af-center af-big">ayna, in your pocket.</h2>
        <p className="af-lede af-center">Your matches, check-ins and the Community. Free on iPhone.</p>
        <HeroActions webCta={webCta} home={home} place="end" />
      </div>
    </section>
  );
}
