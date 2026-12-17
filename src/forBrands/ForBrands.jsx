import React, { useEffect, useRef, useState } from 'react';
import { countJourneyStep } from '../utils/journeyStep.js';

/* aynahealth.co/for-brands (Dec 16, Ameera: "when you click For brands it should have a brand page,
   with the Brand Studio stuff and the application, or book a demo, and if they already have an
   account an option to go"). Its own small page so it loads fast and Google can index it.

   Research behind the layout (claude/website-update2 notes):
   - Founder call (Dec 16, "a free demo"): Book a free demo is the main button, Apply sits next to it.
     Research suggests self-serve first for low prices (SaaSHero, Veza); Apply stays one tap away.
   - Show the price; hiding it reads as dubious (NN/g, "B2B trust from B2C", "Show price").
   - Show the product, say what happens after you apply, answer "what if" questions without a
     login wall, and give more than one way to reach a person (NN/g).
   - Existing customers get Sign in in the top bar, always visible.
   Every claim here matches Brand Studio itself (apply.jsx, privacy view, nav). The dashboard below
   is an illustration with made-up numbers and is labelled as one. */

export const APPLY_URL = '/brand-studio/apply';
export const SIGN_IN_URL = '/brand-studio';
// Ameera's Google Calendar booking page "Free ayna Brand Studio demo" (Dec 16): 15 minutes on Google Meet,
// weekdays 1 to 4 PM Eastern only, Eliz and Puloma are co-hosts on every booking. Four required questions:
// brand name, website, role, what they make. Shown inline on the page (Google's own embed, ?gv=true).
export const DEMO_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3kxTlpiPUdn9jDGwDWOuCwEzq7I_yjo8wkndXvWOKbEjBQ8JbCyh4S0j2PTISDCVl_dSdc1t37';
export const DEMO_EMBED_URL = `${DEMO_URL}?gv=true`;
export const CONTACT_EMAIL = 'ameera@aynahealth.co';

const FEATURES = [
  { t: 'Who you’re matched to', d: 'Which shoppers each product is recommended to, and why.', icon: 'target' },
  { t: 'Why a product misses', d: 'Over budget, missing ingredients, less research. In plain words.', icon: 'why' },
  { t: 'What to fix first', d: 'A short list that gets you matched to more shoppers.', icon: 'list' },
  { t: 'How you compare', d: 'Your products next to similar ones.', icon: 'compare' },
];

const STEPS = [
  { t: 'Book a free demo', d: '15 minutes on Google Meet, weekdays 1 to 4 PM ET.' },
  { t: 'Apply', d: 'Two minutes. We reply within a few business days.' },
  { t: 'Get your invite', d: 'Sign in with your work email.' },
];

const FAQ = [
  { q: 'Can brands pay for a better match?', a: 'No. Matches come from each shopper’s answers and the product’s facts. Partners may be featured higher in general browsing, but never in someone’s personal matches.' },
  { q: 'Will I see shoppers’ health information?', a: 'No. Brand Studio shows totals only. No individual shopper is ever shown.' },
  { q: 'What does it cost?', a: 'Free during early access. Later $39 a month, and we’ll tell you before anything changes. No card needed.' },
  { q: 'My products aren’t on ayna yet. Can I apply?', a: 'Yes. The ayna team checks every product’s facts and research before it can be matched.' },
];

function Icon({ name }) {
  const p = {
    target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>,
    why: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7" /><circle cx="12" cy="17" r=".6" fill="currentColor" /></>,
    list: <><path d="M9 7h11M9 12h11M9 17h11" /><path d="M4 7l1 1 2-2M4 12l1 1 2-2M4 17l1 1 2-2" /></>,
    compare: <><rect x="3" y="10" width="5" height="10" rx="1" /><rect x="10" y="5" width="5" height="15" rx="1" /><rect x="17" y="13" width="4" height="7" rx="1" /></>,
  }[name];
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>;
}

/* Illustration of the Brand Studio overview with made-up numbers (labelled on screen). */
function StudioPreview() {
  const misses = [
    { t: 'Over her budget', v: 41 },
    { t: 'Ingredient list missing', v: 27 },
    { t: 'Less research than similar', v: 18 },
    { t: 'Not for her life stage', v: 14 },
  ];
  return (
    <figure className="fb-studio" aria-label="Example of the Brand Studio overview, with made-up numbers">
      <div className="fb-studio__bar" aria-hidden="true"><i /><i /><i /><span>Brand Studio</span></div>
      <div className="fb-studio__body">
        <div className="fb-studio__head">
          <b>Example brand</b>
          <span className="fb-tag">Example data</span>
        </div>
        <div className="fb-kpis">
          <div><small>Shown in matches</small><b>38%</b><em>+6 pts this month</em></div>
          <div><small>Product views</small><b>1,240</b><em>+18%</em></div>
          <div><small>Clicks to your site</small><b>214</b><em>+9%</em></div>
        </div>
        <div className="fb-why">
          <small>Why products missed a match</small>
          <ul>
            {misses.map((m) => (
              <li key={m.t}><span>{m.t}</span><i style={{ '--w': `${m.v}%` }} /><b>{m.v}%</b></li>
            ))}
          </ul>
        </div>
        <div className="fb-fix">
          <small>Fix first</small>
          <p><i aria-hidden="true">1</i>Add the full ingredient list to Calm Gel</p>
          <p><i aria-hidden="true">2</i>Link the study behind Daily Balance</p>
        </div>
      </div>
      <figcaption className="fb-sr">Illustration only. Numbers are made up.</figcaption>
    </figure>
  );
}

function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <ul className="fb-faq">
      {FAQ.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} className={on ? 'is-on' : ''}>
            <button type="button" aria-expanded={on} aria-controls={`fb-faq-${i}`} onClick={() => setOpen(on ? -1 : i)}>
              <span>{f.q}</span><i aria-hidden="true">{on ? '–' : '+'}</i>
            </button>
            <div id={`fb-faq-${i}`} hidden={!on}><p>{f.a}</p></div>
          </li>
        );
      })}
    </ul>
  );
}

const goBook = (e) => {
  countJourneyStep('cta_brands_demo');
  const el = typeof document !== 'undefined' ? document.getElementById('book') : null;
  if (!el) return;
  e.preventDefault();
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  try { window.history.replaceState(null, '', '#book'); } catch { /* fine */ }
};

function Ctas({ where = 'hero', tone = 'dark' }) {
  return (
    <div className={`fb-ctas is-${tone}`}>
      <a className="fb-btn is-main" href="#book" onClick={goBook} data-where={where}>Book a free demo<span aria-hidden="true">→</span></a>
      <a className="fb-btn is-alt" href={APPLY_URL} onClick={() => countJourneyStep('cta_brands_apply')} data-where={where}>Apply for early access</a>
    </div>
  );
}

/* Sections fade up once as they scroll in (none with reduced motion). */
function useRise(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = [...root.querySelectorAll('[data-rise]')];
    els.forEach((el) => el.classList.add('fb-rise'));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}

/* Phones: a "Book a free demo" bar once the hero has scrolled away, hidden again over the calendar. */
function useStickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const hero = document.querySelector('.fb-hero');
    const book = document.getElementById('book');
    const end = document.querySelector('.fb-end');
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => seen.set(en.target, en.isIntersecting));
      setShow(![hero, book, end].some((el) => el && seen.get(el) !== false));
    });
    [hero, book, end].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return show;
}

function Book() {
  const [loaded, setLoaded] = useState(false);
  return (
    <section id="book" className="fb-book" aria-labelledby="fb-book-h" data-rise>
      <div className="fb-book__copy">
        <span className="fb-sticker" aria-hidden="true">free<br />15 min</span>
        <h2 id="fb-book-h">Book a free demo.</h2>
        <p className="fb-book__when">15 minutes on Google Meet · Weekdays, 1 to 4 PM ET</p>
        <ul className="fb-book__list">
          <li>Who ayna matches your products to</li>
          <li>Why some miss, and what to fix first</li>
          <li>How you compare with similar products</li>
        </ul>
        <p className="fb-book__note">No card, no pressure. Brand Studio is free during early access.</p>
      </div>
      <div className={`fb-cal${loaded ? ' is-loaded' : ''}`}>
        {!loaded && <p className="fb-cal__wait" aria-hidden="true">Loading times…</p>}
        <iframe src={DEMO_EMBED_URL} title="Book a free ayna Brand Studio demo" loading="lazy" onLoad={() => setLoaded(true)} />
        <a className="fb-cal__out" href={DEMO_URL} target="_blank" rel="noopener noreferrer" onClick={() => countJourneyStep('cta_brands_demo')}>Calendar not loading? Open it in a new tab</a>
      </div>
    </section>
  );
}

export default function ForBrands() {
  const pageRef = useRef(null);
  useRise(pageRef);
  const sticky = useStickyBar();
  useEffect(() => { countJourneyStep('brands_page_viewed'); }, []);
  return (
    <div className="fb" ref={pageRef}>
      <a className="fb-skip" href="#main">Skip to content</a>
      <header className="fb-top">
        <a className="fb-logo" href="/" aria-label="ayna home">ayna <span>for brands</span></a>
        <nav className="fb-top__r" aria-label="Brand Studio">
          <a className="fb-top__link" href="/partners">Partner brands</a>
          <a className="fb-top__link is-strong" href={SIGN_IN_URL} onClick={() => countJourneyStep('cta_brands_signin')}>Sign in</a>
          <a className="fb-pill" href="#book" onClick={goBook}>Book a demo</a>
        </nav>
      </header>

      <main id="main">
        <section className="fb-hero" aria-labelledby="fb-title">
          <div className="fb-hero__copy">
            <p className="fb-kicker"><i aria-hidden="true">✳</i> Brand Studio</p>
            <h1 id="fb-title">See how women find your products.</h1>
            <p className="fb-lede">Who ayna matches your products to, why some miss, and what to fix first.</p>
            <Ctas />
            <p className="fb-price"><b>Free during early access.</b> Then $39 a month. No card needed.</p>
            <p className="fb-already">Already a partner? <a href={SIGN_IN_URL} onClick={() => countJourneyStep('cta_brands_signin')}>Sign in to Brand Studio</a></p>
          </div>
          <StudioPreview />
        </section>

        <Book />

        <section className="fb-sec" aria-labelledby="fb-feat-h" data-rise>
          <h2 id="fb-feat-h">What you get</h2>
          <ul className="fb-feats">
            {FEATURES.map((f) => (
              <li key={f.t}><span className="fb-ico"><Icon name={f.icon} /></span><h3>{f.t}</h3><p>{f.d}</p></li>
            ))}
          </ul>
        </section>

        <section className="fb-sec" aria-labelledby="fb-steps-h" data-rise>
          <h2 id="fb-steps-h">How it works</h2>
          <ol className="fb-steps">
            {STEPS.map((s, i) => (
              <li key={s.t}><i aria-hidden="true">{i + 1}</i><h3>{s.t}</h3><p>{s.d}</p></li>
            ))}
          </ol>
        </section>

        <section className="fb-sec" aria-labelledby="fb-faq-h" data-rise>
          <h2 id="fb-faq-h">Questions</h2>
          <Faq />
        </section>

        <section className="fb-end" aria-labelledby="fb-end-h">
          <h2 id="fb-end-h">See your products the way ayna does.</h2>
          <Ctas where="end" tone="light" />
          <p>Or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </section>
      </main>

      <footer className="fb-foot">
        <a href="/">ayna for shoppers</a>
        <a href="/partners">Partner brands</a>
        <a href="/privacy-policy">Privacy</a>
        <a href="/terms-of-use">Terms</a>
        <a href="/contact">Contact</a>
      </footer>

      <div className={`fb-bar${sticky ? ' is-on' : ''}`} aria-hidden={!sticky}>
        <a className="fb-btn is-main is-wide" href="#book" onClick={goBook} tabIndex={sticky ? 0 : -1}>Book a free demo<span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}
