import React, { useEffect, useRef, useState } from 'react';
import { countJourneyStep } from '../utils/journeyStep.js';
import { useCommunityCounts } from '../components/landing/memberCount.js';

/* aynahealth.co/for-brands (Dec 16, Ameera: "when you click For brands it should have a brand page,
   with the Brand Studio stuff and the application, or book a demo, and if they already have an
   account an option to go"). Its own small page so it loads fast and Google can index it.

   Research behind the layout (claude/website-update2 notes):
   - Founder call (Dec 16): one action, Book your free demo, plus Email us (contact form, new tab).
     No early access or price on the page, so plans can be set per brand on the call.
   - Show the product, say what happens after you apply, answer "what if" questions without a
     login wall, and give more than one way to reach a person (NN/g).
   - Existing customers get Sign in in the top bar, always visible.
   Every claim here matches Brand Studio itself (apply.jsx, privacy view, nav). The dashboard below
   is an illustration with made-up numbers and is labelled as one. */

export const SIGN_IN_URL = '/brand-studio';
// Ameera's Google Calendar booking page "Free ayna Brand Studio demo" (Dec 16): 15 minutes on Google Meet,
// weekdays 1 to 4 PM Eastern only, Eliz and Puloma are co-hosts on every booking. Four required questions:
// brand name, website, role, what they make. Shown inline on the page (Google's own embed, ?gv=true).
export const DEMO_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3kxTlpiPUdn9jDGwDWOuCwEzq7I_yjo8wkndXvWOKbEjBQ8JbCyh4S0j2PTISDCVl_dSdc1t37';
export const DEMO_EMBED_URL = `${DEMO_URL}?gv=true`;
// Email us opens the site's contact form with Partnerships picked (Contact.jsx reads ?reason=).
export const CONTACT_URL = '/contact?reason=Partnerships';

// Brands already on ayna (the public partner list, /partners, BrandPartners.jsx), shown as type only:
// no logos, so no logo permissions are needed. Keep in sync when the partner list changes.
const ON_AYNA = ['Lava', 'Momotaro Apotheca', 'gina', 'LOLA', 'Joylux', 'Tampon Tribe', 'Neycher', 'GoodCycle', 'Proov', 'BUNI', 'Alubri', 'SootheHer', 'LiM Method', 'Livi', 'Elitone', 'Naya', 'My Pelvic Bra', 'Anteros Bio'];

const FAQ = [
  { q: 'What happens on the call?', a: 'We share our screen and open Brand Studio on your products, or on example data if you’re not on ayna yet. Then we answer your questions. No slides, no obligation.' },
  { q: 'Can brands pay for a better match?', a: 'No. Matches come from each shopper’s answers and the product’s facts. Partners may be featured higher in general browsing, but never in someone’s personal matches.' },
  { q: 'Will I see shoppers’ health information?', a: 'No. Brand Studio shows totals only. No individual shopper is ever shown.' },
  { q: 'What does it cost?', a: 'The demo is free. We’ll go over plans on the call, based on your brand and how many products you have.' },
  { q: 'My products aren’t on ayna yet. Can I still book?', a: 'Yes. The ayna team checks every product’s facts and research before it can be matched, and we’ll talk through that on the call.' },
];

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
          <div><small>Makes her top 3</small><b>38%</b><em>+6 pts this month</em></div>
          <div><small>Evidence</small><b>Fair</b><em>2 claims to fix</em></div>
          <div><small>Clicks to your store</small><b>214</b><em>+9%</em></div>
        </div>
        <div className="fb-why">
          <small>Why products missed her top 3</small>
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

const goTour = (e) => {
  const el = typeof document !== 'undefined' ? document.getElementById('tour') : null;
  if (!el) return;
  e.preventDefault();
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
};

function Ctas({ where = 'hero', tone = 'dark' }) {
  if (where === 'hero') {
    return (
      <div className="fb-ctas is-dark">
        <a className="fb-btn is-main" href="#book" onClick={goBook} data-where={where}>Book your free demo<span aria-hidden="true">→</span></a>
        <a className="fb-btn is-alt" href="#tour" onClick={goTour} data-where={where}>See what it does</a>
      </div>
    );
  }
  return (
    <div className={`fb-ctas is-${tone}`}>
      <a className="fb-btn is-main" href="#book" onClick={goBook} data-where={where}>Book your free demo<span aria-hidden="true">→</span></a>
      <a className="fb-btn is-alt" href={CONTACT_URL} target="_blank" rel="noopener noreferrer" onClick={() => countJourneyStep('cta_brands_email')} data-where={where}>Email us</a>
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

/* "See what it does": real Brand Studio pages, captured from a fully anonymised copy (every brand and
   product name replaced, "Luna Care" is made up). Labelled as example data. */
const TOUR = [
  { id: 'overview', tab: 'Your fixes', t: 'The few fixes that reach the most shoppers', d: 'Every week, Brand Studio ranks what to change first, product by product.', img: '/for-brands/overview.webp', w: 1600, h: 811 },
  { id: 'matching', tab: 'Matching', t: 'Who each product can be recommended to', d: 'See exactly which facts hold a product back, and how to fix each one.', img: '/for-brands/matching.webp', w: 1600, h: 716 },
];

function Tour() {
  const [on, setOn] = useState(0);
  const cur = TOUR[on];
  return (
    <section id="tour" className="fb-sec fb-tour" aria-labelledby="fb-tour-h" data-rise>
      <h2 id="fb-tour-h">See what it does</h2>
      <div className="fb-tabs" role="tablist" aria-label="Brand Studio pages">
        {TOUR.map((x, i) => (
          <button key={x.id} type="button" role="tab" id={`fb-tab-${x.id}`} aria-selected={on === i} aria-controls="fb-tour-panel" className={on === i ? 'is-on' : ''} onClick={() => setOn(i)}>{x.tab}</button>
        ))}
      </div>
      <div id="fb-tour-panel" role="tabpanel" aria-labelledby={`fb-tab-${cur.id}`} className="fb-tour__panel">
        <div className="fb-tour__copy">
          <h3>{cur.t}</h3>
          <p>{cur.d}</p>
          <span className="fb-tag">Example data</span>
        </div>
        <figure className="fb-shot">
          <div className="fb-studio__bar" aria-hidden="true"><i /><i /><i /><span>Brand Studio</span></div>
          <img key={cur.id} src={cur.img} width={cur.w} height={cur.h} alt={`Brand Studio ${cur.tab} page with example data`} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}

/* Who the shoppers are: high-intent, and the counts are real (api/member-count, rounded down, shown from 100). */
function Shoppers() {
  const { members } = useCommunityCounts();
  const showMembers = Number.isFinite(members) && members >= 100;
  return (
    <section className="fb-shop" aria-labelledby="fb-shop-h" data-rise>
      <div className="fb-shop__in">
        <h2 id="fb-shop-h">Shoppers who already told us what they need.</h2>
        <p>Before seeing a single product, women on ayna share their symptoms, goals, budget and medicines. Brand Studio shows you how your products land with them.</p>
        <ul className="fb-stats">
          {showMembers && <li><b>{members}+</b><span>members</span></li>}
          <li><b>0</b><span>paid rankings</span></li>
          <li><b>Every</b><span>product checked by a person</span></li>
        </ul>
      </div>
    </section>
  );
}

function Book() {
  const [loaded, setLoaded] = useState(false);
  return (
    <section id="book" className="fb-book" aria-labelledby="fb-book-h" data-rise>
      <div className="fb-book__copy">
        <div className="fb-book__main">
        <span className="fb-sticker" aria-hidden="true">free<br />15 min</span>
        <h2 id="fb-book-h">Book your free demo.</h2>
        <p className="fb-book__when">15 minutes on Google Meet · Weekdays, 1 to 4 PM ET</p>
        </div>
        <div className="fb-book__more">
        <p className="fb-book__lead">On the call we’ll show you:</p>
        <ul className="fb-book__list">
          <li>How often your products make a shopper’s top 3</li>
          <li>The exact facts holding each one back</li>
          <li>How your claims and prices compare with similar products</li>
        </ul>
        <p className="fb-book__note">Rather write? <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer">Email us</a></p>
        </div>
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
        <a className="fb-logo" href="/" aria-label="ayna home">ayna <span>for brands</span><em className="fb-beta">beta</em></a>
        <nav className="fb-top__r" aria-label="Brand Studio">
          <a className="fb-top__link" href="/partners">Partner brands</a>
          <a className="fb-top__link is-strong" href={SIGN_IN_URL} onClick={() => countJourneyStep('cta_brands_signin')}>Sign in</a>
          <a className="fb-pill" href="#book" onClick={goBook}>Book a demo</a>
        </nav>
      </header>

      <main id="main">
        <section className="fb-hero" aria-labelledby="fb-title">
          <div className="fb-hero__copy">
                        <h1 id="fb-title">Find out why women pass on your products.</h1>
            <p className="fb-lede">Brand Studio shows what holds each product back, and what to fix.</p>
            <Ctas />
            <p className="fb-price">Free · 15 minutes · No obligation</p>
            <p className="fb-already">Already a partner? <a href={SIGN_IN_URL} onClick={() => countJourneyStep('cta_brands_signin')}>Sign in to Brand Studio</a></p>
          </div>
          <StudioPreview />
        </section>

        <section className="fb-on" aria-labelledby="fb-on-h">
          <h2 id="fb-on-h">Brands already on ayna</h2>
          <ul>{ON_AYNA.map((b) => <li key={b}>{b}</li>)}</ul>
        </section>

        <Tour />

        <Shoppers />

        <Book />

        <section className="fb-sec" aria-labelledby="fb-faq-h" data-rise>
          <h2 id="fb-faq-h">Questions</h2>
          <Faq />
        </section>

        <section className="fb-end" aria-labelledby="fb-end-h">
          <h2 id="fb-end-h">See your products the way ayna does.</h2>
          <p>15 minutes. Free. Weekdays 1 to 4 PM ET.</p>
          <Ctas where="end" tone="light" />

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
        <a className="fb-btn is-main is-wide" href="#book" onClick={goBook} tabIndex={sticky ? 0 : -1}>Book your free demo<span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}
