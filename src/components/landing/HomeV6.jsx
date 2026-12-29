import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Rain } from './kit.jsx';
import { wideRainCols, seededRandom, rainSeed } from './rainData.js';
import { ALL_PRODUCTS, useCatalogReady } from '../../data/catalog.js';
import { countJourneyStep } from '../../utils/journeyStep.js';
import { trackLandingCta } from '../../utils/funnelEvents.js';
import { membersLine, proShown, useCommunityCounts } from './memberCount.js';
import { BETA_QUOTES, LANDING_FAQ } from './landingData.js';
import MedicalNote from '../MedicalNote.jsx';
import AppStoreBadge, { APP_STORE_URL, ANDROID_URL } from './AppStoreBadge.jsx';
import './home-v6.css';

/* Website home, Dec 14 (founder approved mockup v6, Figma node 107-75).
   App first, web second (Spotify / Alinea pattern): the App Store badge is the main action,
   "Or use ayna on the web" opens the quiz. Short on words (founder: "not too word heavy").
   Everything on it comes from the Website Update #1 doc: member count, As featured in,
   testimonials, founders, FAQ, how ayna makes money, For brands. */

const img = (id) => `/landing/v6/${id}.webp`;
/* Dec 14 (founder: "some colors are off"): only products whose packs sit in the brand palette
   (pinks, creams, warm browns, lilac). Teal, mint, grey and black packs are left out. */
const TRIO = [
  { id: 'p-sootheher-elaris-pod', k: 'For cramps', n: 'SootheHer Elaris Pod' },
  { id: 'p-modibodi', k: 'For periods', n: 'Modibodi Period Underwear' },
  { id: 'p-magnesium-glycinate', k: 'For sleep', n: 'Nature Made Magnesium' },
];
const WHY = [
  { id: 'p-uqora-control', t: 'Matched to your body' },
  { id: 'p-evening-primrose', t: 'Research in plain English' },
  { id: 'p-oboo-cool-spray', t: 'Checked with your meds' },
  { id: 'p-love-wellness-bloat', t: 'No paid rankings' },
];
const TICKER = ['New on the App Store', 'Free 1-minute quiz', 'Brands can’t pay for a better match'];

/* Soft wave between two sections (founder: "better transitions in between each section"). */
function Wave({ from, to, flip = false }) {
  return (
    <div className={`h6-wave${flip ? ' is-flip' : ''}`} style={{ background: to }} aria-hidden="true">
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none"><path d="M0 0h1440v18c-60 0-90 22-180 22S1140 18 1080 18s-90 22-180 22S780 18 720 18s-90 22-180 22S420 18 360 18s-90 22-180 22S60 18 0 18Z" fill={from} /></svg>
    </div>
  );
}

/* Sections fade up once as they scroll in (off with reduced motion). */
function useRise(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = [...root.querySelectorAll('[data-rise]')];
    els.forEach((el) => el.classList.add('h6-rise'));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}

const step = (name, fn) => (...a) => { countJourneyStep(name); return fn?.(...a); };

function Ticker() {
  const items = [...TICKER, ...TICKER, ...TICKER, ...TICKER];
  return (
    <div className="h6-ticker" aria-label={TICKER.join('. ')}>
      <div className="h6-ticker__track" aria-hidden="true">
        {items.map((t, i) => <span key={i}>{t}<i>✳</i></span>)}
      </div>
    </div>
  );
}

/* Dec 18 (founder: "very specific so we can keep track"): one step per question, counted when it opens.
   Keyed by the question text, so a reworded question stops counting instead of counting as the wrong one. */
const FAQ_STEPS = {
  'Is ayna free?': 'cta_faq_free',
  'Can brands pay for a better match?': 'cta_faq_brands_pay',
  'What happens to my health info?': 'cta_faq_health_info',
  'How does the match work?': 'cta_faq_match',
  'How does ayna make money?': 'cta_faq_money',
};

function Faq({ onMoney }) {
  const [open, setOpen] = useState(-1);
  const list = [...LANDING_FAQ.slice(0, 4), { q: 'How does ayna make money?', a: 'Some product links earn a small commission, and ayna Pro is a paid plan. Neither changes your match.', more: true }];
  const toggle = (i, q, on) => { if (!on && FAQ_STEPS[q]) countJourneyStep(FAQ_STEPS[q]); setOpen(on ? -1 : i); };
  return (
    <section data-rise className="h6-faq" aria-labelledby="h6-faq-h">
      <h2 id="h6-faq-h" className="h6-h2">Questions</h2>
      <ul>
        {list.map((f, i) => {
          const on = open === i;
          return (
            <li key={f.q} className={on ? 'is-on' : ''}>
              <button type="button" aria-expanded={on} aria-controls={`h6-faq-${i}`} onClick={() => toggle(i, f.q, on)}>
                <span>{f.q}</span><i aria-hidden="true">{on ? '–' : '+'}</i>
              </button>
              <div id={`h6-faq-${i}`} hidden={!on}>
                <p>{f.a}{f.more && <> <a href="/how-we-make-money" onClick={(e) => { if (onMoney) { e.preventDefault(); onMoney(); } else countJourneyStep('cta_how_we_make_money'); }}>How it works</a></>}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function HomeV6({ signedIn = false, hasProfile = false, onStartQuiz, onGoHome, onLogIn, onViewAbout, onOpenProduct, onViewHowWeMakeMoney }) {
  const ready = useCatalogReady();
  const [rain] = useState(() => wideRainCols(seededRandom(rainSeed())));
  const pageRef = useRef(null);
  useRise(pageRef);
  const counts = useCommunityCounts();
  const members = membersLine(counts.members);
  const memberNum = members ? `${counts.members}+` : null;
  const proNum = proShown(counts.pro);
  const productCount = useMemo(() => (ready ? ALL_PRODUCTS.length : null), [ready]);
  const byId = useMemo(() => new Map(ALL_PRODUCTS.map((p) => [String(p.id), p])), [ready]);
  const home = Boolean(signedIn && hasProfile && onGoHome);
  // Dec 18: "Use on web" / "Go to your Home" sit in three places (top bar, hero, bottom); each place has its own step.
  const WEB_STEPS = { nav: 'cta_web_nav', hero: 'cta_web_hero', end: 'cta_web_end' };
  const HOME_STEPS = { nav: 'cta_home_nav', hero: 'cta_home_hero', end: 'cta_home_end' };
  const webGo = (place) => (home
    ? step(HOME_STEPS[place], onGoHome)
    : () => { countJourneyStep(WEB_STEPS[place]); trackLandingCta('sign_up_free', 'web', 'Use ayna on the web'); onStartQuiz?.(); });
  const webLabel = home ? 'Go to your Home' : 'Or use ayna on the web';
  // Dec 16: spelled out so every step name is greppable and matches the /api/step + SQL allowlists.
  const APP_STEPS = { hero: 'cta_app_hero', nav: 'cta_app_nav', band: 'cta_app_band', end: 'cta_app_end', hero_android: 'cta_app_hero_android', band_android: 'cta_app_band_android', end_android: 'cta_app_end_android' };
  const appTap = (place) => () => { countJourneyStep(APP_STEPS[place]); trackLandingCta('get_app', 'web'); };
  // Product cards share one step on purpose: before analytics consent the Privacy Policy and Consumer Health
  // Data Notice promise we never record which product someone opened, and "For cramps" etc. hint at a health need.
  const open = (t) => {
    const p = byId.get(t.id);
    if (p && onOpenProduct) { countJourneyStep('cta_product_card'); onOpenProduct(p); }
  };

  return (
    <div id="ay-landing" className="h6" ref={pageRef}>
      <Ticker />
      <section className="h6-hero" aria-labelledby="h6-title">
        <nav className="h6-nav" aria-label="Main">
          <div className="h6-nav__l">
            <a href="/for-brands" onClick={() => countJourneyStep('cta_brands_nav')}>For brands</a>
            <button type="button" onClick={webGo('nav')}>{home ? 'Your Home' : 'Use on web'}</button>
          </div>
          <a className="h6-logo" href="/" aria-label="ayna home">ayna</a>
          <div className="h6-nav__r">
            {/* Dec 29 (founder): brands who already have an account need a way in from the top, phones too.
                A plain link (full page load) to Brand Studio's own sign-in, so the shopper sign-in is untouched. */}
            <a className="h6-nav__studio" href="/brand-studio" onClick={() => countJourneyStep('cta_brands_signin')}>Brand Studio</a>
            {!signedIn && onLogIn && <button type="button" onClick={step('cta_login_nav', onLogIn)}>Log in</button>}
            <a className="h6-pill" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" onClick={appTap('nav')}>Get the app</a>
          </div>
        </nav>
        {/* Dec 14 (founder: "I really like the falling down pictures"): the site's raining product tiles,
            two columns a side on desktop, a strip above the words on phones. */}
        <Rain cols={4} layout={rain} className="h6-rain" />
        <div className="h6-copy">
          <h1 id="h6-title">Women’s health,<br />matched to you.</h1>
          <p>A 1-minute quiz finds the products that fit your body, and shows you why.</p>
          <div className="h6-ctas">
            <AppStoreBadge onClick={appTap('hero')} />
            {ANDROID_URL && <AppStoreBadge store="google" onClick={appTap('hero_android')} />}
          </div>
          <button type="button" className="h6-web" onClick={webGo('hero')}>{webLabel}</button>
          {members && <p className="h6-members">{members}</p>}
        </div>
        <span className="h6-sticker" aria-hidden="true">free<br />1-min<br />quiz</span>
        <div className="h6-hphone" aria-hidden="true"><img src="/landing/app/health-together.webp" alt="" /></div>
      </section>

      <Wave from="var(--p)" to="var(--b)" />
      <section data-rise className="h6-state">
        <h2>ayna checks every product against your body, your goals and your medicines. Then it tells you what fits.</h2>
      </section>

      <section data-rise className="h6-trio" aria-label="Examples">
        {TRIO.map((t) => (
          <button key={t.id} type="button" className="h6-trio__c" onClick={() => open(t)} disabled={!byId.get(t.id)}>
            <span className="h6-trio__art"><img src={img(t.id)} alt="" loading="lazy" /></span>
            <b>{t.k}</b><small>{t.n}</small>
          </button>
        ))}
      </section>

      <Wave from="var(--b)" to="var(--e)" />
      <section className="h6-press" aria-label="ayna in numbers">
        <span className="h6-press__lbl">As featured in</span>
        <span className="h6-press__bi">Beauty Independent</span>
        {(memberNum || proNum) && (
          <span className="h6-live" aria-label="Live counts">
            <i className="h6-live__dot" aria-hidden="true" /><span className="h6-live__t">Live</span>
            {memberNum && <span className="h6-press__n"><b>{memberNum}</b> members</span>}
            {proNum && <span className="h6-press__n"><b>{proNum}+</b> on ayna Pro</span>}
          </span>
        )}
        {productCount != null && <span className="h6-press__n"><b>{productCount}</b> products checked</span>}
        <span className="h6-press__n"><b>0</b> paid rankings</span>
      </section>

      <Wave from="var(--e)" to="var(--b)" flip />
      <section data-rise className="h6-why" aria-labelledby="h6-why-h">
        <h2 id="h6-why-h" className="h6-h2">Why women use ayna</h2>
        <p className="h6-sub">No more 20 tabs open.</p>
        <div className="h6-why__row">
          {WHY.map((w, i) => (
            <figure key={w.id} style={{ '--r': `${[-8, 6, -5, 8][i]}deg` }}>
              <img src={img(w.id)} alt="" loading="lazy" />
              <figcaption><i aria-hidden="true">✓</i>{w.t}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section data-rise className="h6-quotes" aria-labelledby="h6-q-h">
        <h2 id="h6-q-h" className="h6-h2">From our beta testers</h2>
        <div className="h6-quotes__row">
          {BETA_QUOTES.slice(0, 3).map((q, i) => (
            <blockquote key={q.q} className={`is-${i}`}><p>“{q.q}”</p><cite>Beta tester</cite></blockquote>
          ))}
        </div>
      </section>

      <Wave from="var(--b)" to="var(--e)" />
      <section className="h6-app" aria-labelledby="h6-app-h">
        <div className="h6-app__copy">
          <h2 id="h6-app-h">ayna, in your pocket.</h2>
          <p>Your matches, daily check-ins and the Community.</p>
          <div className="h6-ctas is-left">
            <AppStoreBadge tone="white" onClick={appTap('band')} />
            {ANDROID_URL && <AppStoreBadge store="google" onClick={appTap('band_android')} />}
          </div>
        </div>
        <div className="h6-app__phones" aria-hidden="true">
          <div className="h6-ph is-a"><img src="/landing/app/matches.webp" alt="" loading="lazy" /></div>
          <div className="h6-ph is-b"><img src="/landing/app/why-it-fits.webp" alt="" loading="lazy" /></div>
        </div>
      </section>

      <Wave from="var(--e)" to="var(--b)" flip />
      <section data-rise className="h6-us" aria-labelledby="h6-us-h">
        <div className="h6-us__pol"><img src="/team/ayna-founders-960.webp" alt="ayna’s three founders, Puloma, Eliz and Ameera" loading="lazy" /></div>
        <div>
          <h2 id="h6-us-h">Built by three women who wanted better answers.</h2>
          <p>We met at Cornell, asking the same question: why does understanding our options take so much searching?</p>
          {onViewAbout && <button type="button" className="h6-b2" onClick={step('cta_meet_us', onViewAbout)}>Meet us</button>}
        </div>
      </section>

      <Faq onMoney={onViewHowWeMakeMoney ? step('cta_how_we_make_money', onViewHowWeMakeMoney) : null} />

      <Wave from="var(--b)" to="var(--p)" />
      <section className="h6-end">
        <h2>Find what fits you.</h2>
        <div className="h6-ctas">
          <AppStoreBadge onClick={appTap('end')} />
          {ANDROID_URL && <AppStoreBadge store="google" onClick={appTap('end_android')} />}
        </div>
        <button type="button" className="h6-web" onClick={webGo('end')}>{webLabel}</button>
      </section>
      <div className="h6-note"><MedicalNote /></div>
    </div>
  );
}
