import React, { useEffect, useRef, useState } from 'react';
import { countJourneyStep } from '../utils/journeyStep.js';
import { useCommunityCounts } from '../components/landing/memberCount.js';

/* aynahealth.co/for-brands. v4 (Dec 23, Ameera: "it's not good, redo it").

   How the page is built to convert (research notes in the project doc for-brands-page):
   - Product-led hero: the real Brand Studio screen is the hero image, not a mock card
     (B2B buyers want to see the product before they talk to anyone).
   - One goal on the page, Book a free demo, repeated at each decision point; booking happens on the
     page (Chili Piper 2026: booking at the moment of interest roughly doubles conversion).
   - Concrete outcomes instead of features, a 3-step "what happens next", the price in plain sight
     (NN/g: hiding B2B prices costs trust), and the trust answers brands ask first (pay-to-play,
     shopper privacy, who checks products), as G2 and Trustpilot do.
   - Existing partners always have Sign in in the top bar and in the hero.
   Pricing (Ameera, Dec 23): a free 6-week pilot, then $39 a month. Yearly is set on the call.
   Every claim matches Brand Studio itself. Screens are a fully anonymised copy ("Luna Care" is made up)
   and say Example data. */

export const SIGN_IN_URL = '/brand-studio';
// Ameera's Google Calendar booking page "Free ayna Brand Studio demo": 15 minutes on Google Meet,
// weekdays 1 to 4 PM Eastern, Eliz and Puloma co-host every booking. Four required questions.
export const DEMO_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3kxTlpiPUdn9jDGwDWOuCwEzq7I_yjo8wkndXvWOKbEjBQ8JbCyh4S0j2PTISDCVl_dSdc1t37';
export const DEMO_EMBED_URL = `${DEMO_URL}?gv=true`;
export const CONTACT_URL = '/contact?reason=Partnerships';
export const PILOT_WEEKS = 6;
export const MONTHLY_PRICE = 39;

// Brands already on ayna (the public partner list, /partners). Type only, no logos (no logo permissions needed).
const ON_AYNA = ['Lava', 'Momotaro Apotheca', 'gina', 'LOLA', 'Joylux', 'Tampon Tribe', 'Neycher', 'GoodCycle', 'Proov', 'BUNI', 'Alubri', 'SootheHer', 'LiM Method', 'Livi', 'Elitone', 'Naya', 'My Pelvic Bra', 'Anteros Bio'];

const FAQ = [
  { q: 'What happens on the call?', a: 'We share our screen and open Brand Studio on your products, or on example data if you’re not on ayna yet. Then we answer your questions. No slides, no obligation.' },
  { q: 'What does it cost?', a: `The demo is free, and so is a ${PILOT_WEEKS}-week pilot. After that, Brand Studio is $${MONTHLY_PRICE} a month. Ask us about a yearly plan on the call.` },
  { q: 'Can brands pay for a better match?', a: 'No. Matches come from each shopper’s answers and the product’s facts. Partners may be featured higher in general browsing, but never in someone’s personal matches.' },
  { q: 'Will I see shoppers’ health information?', a: 'No. Brand Studio shows totals only. No individual shopper is ever shown.' },
  { q: 'My products aren’t on ayna yet. Can I still book?', a: 'Yes. The ayna team checks every product’s facts and research before it can be matched, and we’ll talk through that on the call.' },
  { q: 'Who will I meet?', a: 'Two of ayna’s co-founders, Eliz and Puloma. They built Brand Studio and can answer anything about matching and your data.' },
];

const scrollToId = (id) => (e) => {
  const el = typeof document !== 'undefined' ? document.getElementById(id) : null;
  if (!el) return;
  e.preventDefault();
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  try { window.history.replaceState(null, '', `#${id}`); } catch { /* fine */ }
};
const goBook = (e) => { countJourneyStep('cta_brands_demo'); scrollToId('book')(e); };
const goHow = scrollToId('how');
const goPrice = scrollToId('pricing');
const signIn = () => countJourneyStep('cta_brands_signin');
const email = () => countJourneyStep('cta_brands_email');

const Arrow = () => <svg className="fb-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Check = () => <svg className="fb-check" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10.5 3.2 3L15 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;

function BookBtn({ children = 'Book a free demo', light = false, wide = false, tabIndex }) {
  return <a className={`fb-btn is-main${light ? ' is-light' : ''}${wide ? ' is-wide' : ''}`} href="#book" onClick={goBook} tabIndex={tabIndex}>{children}<Arrow /></a>;
}

/* Browser frame around a real (anonymised) Brand Studio page. */
function Shot({ src, w, h, alt, eager = false }) {
  return (
    <figure className="fb-shot">
      <div className="fb-shot__bar" aria-hidden="true"><i /><i /><i /><span>Brand Studio</span><em>Example data</em></div>
      <img src={src} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} />
    </figure>
  );
}

/* Three outcomes, each with a small illustration in Brand Studio's own style (made-up numbers). */
function Outcomes() {
  return (
    <section className="fb-sec" aria-labelledby="fb-out-h" data-rise>
      <p className="fb-eyebrow">What you’ll see</p>
      <h2 id="fb-out-h" className="fb-h2">What shoppers won’t tell you in a review.</h2>
      <p className="fb-sub">Women on ayna share their symptoms, goals, budget and medicines before they see a single product. Brand Studio turns that into answers you can act on.</p>
      <ul className="fb-cards">
        <li className="fb-card">
          <div className="fb-mini fb-mini--ring" aria-hidden="true">
            <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" /><circle cx="60" cy="60" r="48" className="is-on" style={{ strokeDasharray: '115 302' }} /></svg>
            <div><b>38%</b><small>make her top 3</small></div>
          </div>
          <h3>How often you make her top 3</h3>
          <p>For each product, how often it lands in a shopper’s personal matches, and for whom.</p>
        </li>
        <li className="fb-card">
          <div className="fb-mini fb-mini--bars" aria-hidden="true">
            {[['Over her budget', 82], ['Ingredient list missing', 54], ['Less research than similar', 36]].map(([t, v]) => (
              <p key={t}><span>{t}</span><i><s style={{ width: `${v}%` }} /></i></p>
            ))}
          </div>
          <h3>Why she passed</h3>
          <p>The exact reasons a product missed: price, missing facts, research, life stage or ingredients.</p>
        </li>
        <li className="fb-card">
          <div className="fb-mini fb-mini--fix" aria-hidden="true">
            <p><i>1</i>Add the full ingredient list</p>
            <p><i>2</i>Link the study behind your claim</p>
            <p className="is-done"><i><Check /></i>Price matches your store</p>
          </div>
          <h3>What to fix first</h3>
          <p>A short list each week, ranked by how many shoppers each fix would reach.</p>
        </li>
      </ul>
      <p className="fb-note">Illustrations use made-up numbers.</p>
    </section>
  );
}

const TOUR = [
  { id: 'overview', tab: 'Your weekly fixes', t: 'The few changes that reach the most shoppers', d: 'Your top fixes for the week, plus where your pages and ayna’s research disagree.', img: '/for-brands/overview.webp', w: 1600, h: 811 },
  { id: 'matching', tab: 'Matching', t: 'Who each product can be recommended to', d: 'See which shoppers each product fits, and the facts holding it back from the rest.', img: '/for-brands/matching.webp', w: 1600, h: 716 },
];

function Tour() {
  const [on, setOn] = useState(0);
  const cur = TOUR[on];
  return (
    <section id="tour" className="fb-sec fb-tour" aria-labelledby="fb-tour-h" data-rise>
      <p className="fb-eyebrow">Inside Brand Studio</p>
      <h2 id="fb-tour-h" className="fb-h2">See it on real pages.</h2>
      <div className="fb-tabs" role="tablist" aria-label="Brand Studio pages">
        {TOUR.map((x, i) => (
          <button key={x.id} type="button" role="tab" id={`fb-tab-${x.id}`} aria-selected={on === i} aria-controls="fb-tour-panel" className={on === i ? 'is-on' : ''} onClick={() => setOn(i)}>{x.tab}</button>
        ))}
      </div>
      <div id="fb-tour-panel" role="tabpanel" aria-labelledby={`fb-tab-${cur.id}`} className="fb-tour__panel">
        <div className="fb-tour__copy"><h3>{cur.t}</h3><p>{cur.d}</p></div>
        <Shot key={cur.id} src={cur.img} w={cur.w} h={cur.h} alt={`Brand Studio ${cur.tab} page with example data`} />
      </div>
    </section>
  );
}

function How() {
  const steps = [
    { t: 'Book 15 minutes', d: 'Pick a time below. You’ll meet two of ayna’s co-founders on Google Meet.' },
    { t: `Start a free ${PILOT_WEEKS}-week pilot`, d: 'We load your products into Brand Studio and walk you through your first fixes.' },
    { t: 'Get your weekly fixes', d: 'Each week, the few changes that win the most matches. Keep going only if it’s worth it.' },
  ];
  return (
    <section id="how" className="fb-sec fb-how" aria-labelledby="fb-how-h" data-rise>
      <p className="fb-eyebrow">How it works</p>
      <h2 id="fb-how-h" className="fb-h2">Three steps. No slides.</h2>
      <ol className="fb-steps">
        {steps.map((s, i) => <li key={s.t}><b className="fb-steps__n">{i + 1}</b><h3>{s.t}</h3><p>{s.d}</p></li>)}
      </ol>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="fb-sec fb-price" aria-labelledby="fb-price-h" data-rise>
      <p className="fb-eyebrow">Pricing</p>
      <h2 id="fb-price-h" className="fb-h2">Try it free for {PILOT_WEEKS} weeks.</h2>
      <div className="fb-plan">
        <div className="fb-plan__top">
          <div>
            <p className="fb-plan__name">Brand Studio</p>
            <p className="fb-plan__price"><b>Free</b> for {PILOT_WEEKS} weeks</p>
            <p className="fb-plan__then">then ${MONTHLY_PRICE}/month · yearly plan on request</p>
          </div>
          <BookBtn>Start with a free demo</BookBtn>
        </div>
        <ul className="fb-plan__list">
          <li><Check />Every product of yours, matched and explained</li>
          <li><Check />Weekly fixes, ranked by shoppers reached</li>
          <li><Check />Why products missed, and for whom</li>
          <li><Check />Claims and prices next to similar products</li>
          <li><Check />Ask ayna about your products</li>
          <li><Check />No obligation after the pilot</li>
        </ul>
      </div>
    </section>
  );
}

function Trust() {
  const { members } = useCommunityCounts();
  const showMembers = Number.isFinite(members) && members >= 100;
  return (
    <section className="fb-trust" aria-labelledby="fb-trust-h" data-rise>
      <div className="fb-trust__in">
        <p className="fb-eyebrow is-light">Built on trust</p>
        <h2 id="fb-trust-h" className="fb-h2">Shoppers trust ayna because rankings can’t be bought.</h2>
        <ul className="fb-trust__list">
          <li><b>0</b><h3>Paid rankings</h3><p>Matches come only from her answers and your product’s facts.</p></li>
          <li><b>0</b><h3>Shopper health details shared</h3><p>Brand Studio shows totals. No individual is ever shown.</p></li>
          <li><b>100%</b><h3>Products checked by a person</h3><p>The ayna team reviews facts and research before anything is matched.</p></li>
          {showMembers && <li><b>{members}+</b><h3>Women on ayna</h3><p>Each one told us what she needs before seeing a product.</p></li>}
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
        <p className="fb-eyebrow">Free · 15 minutes</p>
        <h2 id="fb-book-h" className="fb-h2">Book your free demo.</h2>
        <p className="fb-book__when">Google Meet · Weekdays, 1 to 4 PM ET</p>
        <ul className="fb-ticks">
          <li><Check />How often your products make a shopper’s top 3</li>
          <li><Check />The exact facts holding each one back</li>
          <li><Check />How your claims and prices compare with similar products</li>
        </ul>
        <div className="fb-host"><span aria-hidden="true">E</span><span aria-hidden="true">P</span><p>With <b>Eliz &amp; Puloma</b>, ayna co-founders</p></div>
        <p className="fb-book__note">Rather write? <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" onClick={email}>Email us</a></p>
      </div>
      <div className={`fb-cal${loaded ? ' is-loaded' : ''}`}>
        {!loaded && <p className="fb-cal__wait" aria-hidden="true">Loading times…</p>}
        <iframe src={DEMO_EMBED_URL} title="Book a free ayna Brand Studio demo" loading="lazy" onLoad={() => setLoaded(true)} />
        <a className="fb-cal__out" href={DEMO_URL} target="_blank" rel="noopener noreferrer" onClick={() => countJourneyStep('cta_brands_demo')}>Calendar not loading? Open it in a new tab</a>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="fb-sec fb-faqsec" aria-labelledby="fb-faq-h" data-rise>
      <div>
        <p className="fb-eyebrow">Questions</p>
        <h2 id="fb-faq-h" className="fb-h2">Good to know.</h2>
        <p className="fb-sub">Still wondering? <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" onClick={email}>Email us</a> and a founder will reply.</p>
      </div>
      <ul className="fb-faq">
        {FAQ.map((f, i) => {
          const on = open === i;
          return (
            <li key={f.q} className={on ? 'is-on' : ''}>
              <button type="button" aria-expanded={on} aria-controls={`fb-faq-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                <span>{f.q}</span><i aria-hidden="true" />
              </button>
              <div id={`fb-faq-${i}`} hidden={!on}><p>{f.a}</p></div>
            </li>
          );
        })}
      </ul>
    </section>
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

/* Phones: a "Book a free demo" bar once the hero has scrolled away, hidden over the calendar and end. */
function useStickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const els = [document.querySelector('.fb-hero'), document.getElementById('book'), document.querySelector('.fb-end')];
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => seen.set(en.target, en.isIntersecting));
      setShow(!els.some((el) => el && seen.get(el) !== false));
    });
    els.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return show;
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
          <a className="fb-top__link is-hide-sm" href="#how" onClick={goHow}>How it works</a>
          <a className="fb-top__link is-hide-sm" href="#pricing" onClick={goPrice}>Pricing</a>
          <a className="fb-top__link" href={SIGN_IN_URL} onClick={signIn}>Sign in</a>
          <a className="fb-pill" href="#book" onClick={goBook}>Book a demo</a>
        </nav>
      </header>

      <main id="main">
        <section className="fb-hero" aria-labelledby="fb-title">
          <p className="fb-chip"><span aria-hidden="true" />Brand Studio · for women’s health brands</p>
          <h1 id="fb-title">See why women choose your products, <em>or pass on them.</em></h1>
          <p className="fb-lede">Brand Studio turns what real shoppers tell ayna into the few fixes that win you more matches.</p>
          <div className="fb-ctas">
            <BookBtn />
            <a className="fb-btn is-alt" href="#how" onClick={goHow}>See how it works</a>
          </div>
          <p className="fb-meta"><span><Check />Free demo</span><span><Check />{PILOT_WEEKS}-week free pilot</span><span><Check />No obligation</span></p>
          <p className="fb-already">Already a partner? <a href={SIGN_IN_URL} onClick={signIn}>Sign in to Brand Studio</a></p>
          <div className="fb-hero__shot">
            <Shot src="/for-brands/overview.webp" w={1600} h={811} alt="Brand Studio overview with example data" eager />
          </div>
        </section>

        <section className="fb-on" aria-labelledby="fb-on-h">
          <h2 id="fb-on-h">Brands already on ayna</h2>
          <div className="fb-marquee"><ul>{[...ON_AYNA, ...ON_AYNA].map((b, i) => <li key={`${b}-${i}`} aria-hidden={i >= ON_AYNA.length ? 'true' : undefined}>{b}</li>)}</ul></div>
        </section>

        <Outcomes />
        <Tour />
        <How />
        <Trust />
        <Pricing />
        <Book />
        <Faq />

        <section className="fb-end" aria-labelledby="fb-end-h">
          <h2 id="fb-end-h">See your products the way ayna’s shoppers do.</h2>
          <p>Free demo · {PILOT_WEEKS}-week free pilot · Weekdays 1 to 4 PM ET</p>
          <div className="fb-ctas is-center">
            <BookBtn light />
            <a className="fb-btn is-alt is-light" href={CONTACT_URL} target="_blank" rel="noopener noreferrer" onClick={email}>Email us</a>
          </div>
        </section>
      </main>

      <footer className="fb-foot">
        <a href="/">ayna for shoppers</a>
        <a href="/partners">Partner brands</a>
        <a href={SIGN_IN_URL} onClick={signIn}>Brand Studio sign in</a>
        <a href="/privacy-policy">Privacy</a>
        <a href="/terms-of-use">Terms</a>
        <a href="/contact">Contact</a>
      </footer>

      <div className={`fb-bar${sticky ? ' is-on' : ''}`} aria-hidden={!sticky}>
        <BookBtn wide tabIndex={sticky ? 0 : -1} />
      </div>
    </div>
  );
}
