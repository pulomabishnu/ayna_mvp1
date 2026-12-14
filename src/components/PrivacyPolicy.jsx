import React from 'react';
import { EdPage } from './editorial/EdPage';
import './privacy-policy.css';

/*
 * Privacy policy (rewritten Dec 13, 2026; founders asked for full coverage of the
 * website, iPhone app and Android app, plain English, and a layout like Verily's:
 * a few clear promise blocks first, then the full policy).
 *
 * Layout: the promise tiles sit in the pink band. Every section is one accordion
 * row (EdPage `glance`), and opens with an "In short" line so people can skim;
 * the full legal text follows inside the same row. Find-in-page still reaches
 * closed rows (hidden="until-found").
 *
 * Legal text needs founder approval before it changes, and counsel review is
 * recommended. src/utils/legalRegression.test.js and productEventProps.test.js
 * pin a few sentences that must stay identical here and in
 * public/consumer-health-data.html.
 */

const UPDATED = 'December 13, 2026';

const QUICK = [
  ['pp-sell', 'Do you sell my data?'],
  ['pp-health', 'Health apps'],
  ['pp-share', 'Who sees my data'],
  ['pp-rights', 'Delete or download'],
  ['pp-contact', 'Contact us'],
];

function openSection(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const btn = el.querySelector('.ed-acc__btn');
  if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click();
  el.scrollIntoView({ behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

const PROMISES = [
  ['Never sold', 'We do not sell your personal or health information, and we never share it for advertising.'],
  ['Encrypted', 'Your data is encrypted while it travels (HTTPS) and while it is stored on our servers.'],
  ['You choose', 'Health apps, analytics, texts and AI features are off until you turn them on.'],
  ['Read only', 'Apple Health, Health Connect, Oura and WHOOP data is only read, only after you tap Connect, and never used for ads.'],
  ['Brands see totals only', 'Brands never see who you are or your health details, only counts like how many people opened a product.'],
  ['Delete anytime', 'Download your data or delete your account yourself, in the app or on the website.'],
];

// Service providers that process data for ayna. Kept as [name, role] rows.
const PROCESSORS = [
  ['Supabase', 'Sign-in and secure storage of your account and the health profile you choose to save (encrypted at rest and in transit, with row-level security so each account can only reach its own records).'],
  ['Vercel', 'Hosts the website and the servers behind the apps.'],
  ['Apple', 'Sign in with Apple, push notifications on iPhone, Apple Health (only if you connect it), and ayna Pro purchases in the iPhone app. Apple processes your payment; ayna receives Apple\'s signed record of the purchase (product, dates, renewal status and transaction ID), not your payment details.'],
  ['Google', 'Sign in with Google, Health Connect on Android (only if you connect it), and Google Play app delivery. If ayna Pro is offered in the Android app, Google Play receives the purchase information Google requires to process its billing or reporting rules; no health information is sent.'],
  ['Stripe', 'Payment checkout, card processing and subscription billing when you choose ayna Pro on the website. ayna receives transaction status and a subscription reference, not your full card number.'],
  ['Oura and WHOOP', 'Only if you choose to connect them: Oura sends ayna the sleep, activity and readiness data you authorize, which ayna stores with your account. WHOOP data is read live when you open ayna and is not saved. The sign-in keys these services give ayna are stored encrypted. You can disconnect at any time.'],
  ['PostHog', 'Product analytics. Optional usage analytics are off until you explicitly opt in. Before you choose, ayna sends only anonymous counts, without cookies, browser storage or an identifier. If you turn analytics on, PostHog receives the pages you visit and the products you view and click (product name or ID), linked to a random analytics identifier rather than your name, email or account. Never your quiz answers, conditions, symptoms or search text. Never sold or used for advertising.'],
  ['Anthropic and OpenAI (and Google, if enabled)', 'When you choose to use an AI feature such as Ask ayna or product insights, ayna\'s server sends your question, the product information and a limited amount of relevant profile context to one of these providers to write the answer. Not every request goes to every provider. These are paid business (API) services whose terms say they do not use this data to train their models. A health screenshot you choose to read in Upload health data goes to Anthropic only after you tap "Read it", and ayna does not keep the image.'],
  ['PRISM (AI quality monitoring)', 'Records what an AI feature was asked and what it answered, so the ayna team can check answers are accurate and safe. Access is limited to the ayna team.'],
  ['Serper and research databases', 'Product and research search. For sensitive symptom or condition searches, ayna checks its own reviewed health knowledge first; any outside search query is minimized and never includes your saved health profile. Product research also uses public databases such as PubMed and the NIH supplement label database, without any user information.'],
  ['Twilio', 'Phone verification and the text messages you turn on.'],
  ['Resend', 'Account, safety and support emails, and ayna newsletters or Community updates you can unsubscribe from.'],
  ['Retailers and affiliate networks', 'When you tap a Buy link you leave ayna; the retailer receives normal web-request information and an affiliate code. ayna does not send your health profile to retailers.'],
];

// Categories table for California and other US state privacy laws.
const CATEGORIES = [
  ['Identifiers', 'Name, email, phone number, account ID, device or analytics ID', 'You; your sign-in provider; your device', 'Accounts, sign-in, support, security', 'Supabase, Vercel, Apple, Google, Twilio, Resend, PostHog (random ID only, if you opt in)'],
  ['Health information (sensitive)', 'Quiz answers, symptoms, conditions, medicines, allergies, cycle and pregnancy information, notes, data from Apple Health, Health Connect, Oura or WHOOP, health questions to AI features', 'You; health apps and wearables you connect', 'The features you ask for: matches, safety checks, your Daily Rundown, AI answers', 'Supabase, Vercel, AI providers (only when you use an AI feature), PRISM'],
  ['Account login (sensitive)', 'Email and password or sign-in token', 'You; Apple or Google sign-in', 'Signing you in securely', 'Supabase'],
  ['Commercial information', 'ayna Pro plan, trial and purchase records; products you save or track', 'You; Apple, Google Play or Stripe', 'Giving you Pro access, billing, your saved products', 'Apple, Google, Stripe, Supabase'],
  ['Internet or app activity', 'Pages and products viewed and clicked (only if you turn analytics on); app errors; anonymous counts', 'Your device', 'Fixing problems and improving ayna', 'PostHog, Vercel'],
  ['Approximate location', 'ZIP code you type in the quiz or to find care near you', 'You', 'Showing care options and products available near you', 'Supabase'],
  ['Content you post', 'Community posts, replies, reviews, playlists, photos, messages to the ayna team', 'You', 'Running Community, support, safety and moderation', 'Supabase, Resend'],
  ['Inferences', 'Match scores and which needs a product fits, based on your answers', 'Created by ayna from your answers', 'Personalizing your matches', 'Supabase'],
];

export default function PrivacyPolicy({ onBack, backLabel }) {
  return (
    <EdPage
      title="Privacy policy"
      crumb="Privacy"
      lede="How ayna protects your information, in plain English first, with the full details underneath."
      updated={`Last updated ${UPDATED}`}
      onBack={onBack}
      backLabel={backLabel}
      toc
      glance
      className="pp"
      bandLabel="Your privacy at a glance"
      band={(
        <div className="pp-glance">
          <ul className="pp-promises">
            {PROMISES.map(([t, d], i) => (
              <li key={t} className={`pp-promise pp-promise--${i % 3}`}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
          <nav className="pp-quick" aria-label="Most asked">
            <span className="pp-quick__label">Most asked:</span>
            {QUICK.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="pp-chip" onClick={(e) => openSection(e, id)}>{label}</a>
            ))}
          </nav>
          <p className="pp-glance__foot">
            This policy covers the ayna website (www.aynahealth.co), the ayna iPhone app and the ayna Android app, run by Ayna Health Inc. Health data also has its own <a href="/consumer-health-data">Consumer health data privacy notice</a>. Questions: <a href="mailto:puloma@aynahealth.co">puloma@aynahealth.co</a>.
          </p>
        </div>
      )}
    >
      <section>
        <h2>Who we are and what this covers</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> ayna is a women's health app and website for finding products that fit your body. This policy applies everywhere you use ayna. ayna is not a doctor, clinic or emergency service, and accounts are for adults 18 and older.</p>
        <p>This policy explains how Ayna Health Inc. ("ayna", "we", "us") collects, uses, shares and protects personal information when you use www.aynahealth.co, the ayna iPhone app, the ayna Android app, ayna emails and texts, and related services. ayna is a wellness, educational and product-discovery service. It is not a healthcare provider, and ayna is not a covered entity under HIPAA; laws that protect consumer health data still apply, and we treat your health information as sensitive.</p>
        <p>Consumer health data receives additional disclosures and rights in our <a href="/consumer-health-data">Consumer Health Data Privacy Notice</a>, which supplements this policy. Brands that use ayna Brand Studio are covered by separate business terms.</p>
      </section>

      <section>
        <h2>What we collect</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> what you tell us (your account and the health answers you choose to give), what you choose to connect (health apps and wearables), and limited technical information to keep ayna working. Health features are optional.</p>
        <h3>Information you give us</h3>
        <ul>
          <li><strong>Account:</strong> name, email address, password or sign-in token, phone number if you add one, and notification preferences.</li>
          <li><strong>Health profile:</strong> answers you choose to give, such as life stage, symptoms, concerns, conditions, medicines, allergies, cycle and pregnancy information, goals, budget and notes, and anything you log in the app.</li>
          <li><strong>Your products and activity:</strong> products you save, track, hide, review or add to your routine, and your goals and reminders.</li>
          <li><strong>Community and messages:</strong> posts, replies, playlists, photos you upload, reports, and messages or feedback you send us.</li>
          <li><strong>Location you type:</strong> a ZIP code, if you give one in the quiz or to find care near you. ayna does not collect your device's precise location.</li>
        </ul>
        <h3>Information from health apps and wearables you connect</h3>
        <p>Only if you choose to connect them: Apple Health (iPhone), Health Connect (Android), Oura and WHOOP. See "Health apps and wearables" below.</p>
        <h3>Purchases</h3>
        <p>In the iPhone app, ayna Pro and its free trial are bought through Apple; ayna stores the product, purchase and expiry dates, renewal status and Apple transaction ID, and never receives your payment details. On the website, ayna Pro is a paid subscription with a free trial and automatic renewal; Stripe Checkout processes your card, and ayna stores the subscription status, amount, plan, payment reference and access period. ayna does not store your full card number. See the current offer on /pro and the Terms of Use.</p>
        <h3>Technical information</h3>
        <p>Information needed to run and secure ayna: for example your device type, app version, time zone, error reports, push-notification token if you allow notifications, and anonymous usage counts described under "Analytics, cookies and your choices".</p>
        <h3>Sign in with Apple or Google</h3>
        <p>If you sign in with Apple or Google, ayna receives what that provider shares and you authorize, such as a user ID, email address and name. Apple's Hide My Email addresses work with ayna.</p>
      </section>

      <section>
        <h2 id="pp-health">Health apps and wearables</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> if you connect Apple Health, Health Connect, Oura or WHOOP, ayna only reads the data types you allow, only to show your own trends and improve your matches. It is never used for ads, never sold, and you can disconnect and delete it anytime.</p>
        <ul>
          <li><strong>What we read, only with your permission:</strong> sleep, steps, exercise, active calories, heart rate, resting heart rate, heart rate variability, basal body temperature, and cycle or period records, plus up to several weeks of history so ayna can learn your usual levels. Oura and WHOOP may also share readiness or recovery scores. ayna never writes data back to these apps.</li>
          <li><strong>How we use it:</strong> to show your Daily Rundown, weekly highlights and cycle view, to compare today with your own usual, and to adjust which products fit you. That is all.</li>
          <li><strong>What we never do with it:</strong> use it for advertising or marketing, sell it or transfer it to data brokers or advertisers, use it to decide credit, insurance, employment or lending, show it publicly, or store it in iCloud.</li>
          <li><strong>Where it goes:</strong> daily values from Apple Health, Health Connect and Oura are stored with your account in Supabase so your trends work across sessions (WHOOP data is not stored). Apple Health clinical records you choose to keep are saved only on your phone, not on ayna's servers. The sign-in keys for Oura and WHOOP are encrypted. Health values are never written to browser storage, logs or analytics, and a short summary may be included when you choose to ask an AI feature about your health.</li>
          <li><strong>Your control:</strong> you choose each data type when you connect, can turn access off in the Health app, Health Connect, Oura or WHOOP settings at any time, and can delete the stored data in ayna under Profile, Health data, or by deleting your account.</li>
        </ul>
        <p>ayna's use of information received from Health Connect follows Google Play's health permission requirements, and ayna's use of Apple HealthKit data follows Apple's App Store rules for health data.</p>
        <h3>Health files you import</h3>
        <p>When you import supported Apple Health or FHIR files on the website, the raw file is read in your browser and is not uploaded as a raw file to ayna. If you choose to save or use what was extracted, the selected or summarized information may be stored with your account or sent to an ayna server or provider when you request a personalized feature.</p>
      </section>

      <section>
        <h2>How we use your information</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> to run ayna for you: your account, your matches, your reminders, support and safety. Brand partnerships never change your matches.</p>
        <p>We use information to: create and run your account; personalize product matches and explain why a product fits; check for known safety conflicts with your medicines and allergies; show your Daily Rundown, routine and reminders; answer questions you ask AI features; run Community and keep it safe; process ayna Pro; send messages you asked for or that are needed for your account (for example security, receipts or safety recalls); provide support; prevent fraud and abuse; fix problems; comply with law; and improve ayna, using anonymous or aggregate information where we can.</p>
        <p>Partnership or affiliate status may affect visibility in general Browse, but it does not change personalized match scores or personalized recommendation order.</p>
        <p>We do not use your health information to train artificial intelligence models, and we do not make decisions about you that have legal or similarly significant effects based solely on automated processing.</p>
      </section>

      <section>
        <h2>AI features</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> AI is only used when you choose an AI feature. Only what is needed to answer goes to the AI provider, and the providers don't train on it. AI answers can be wrong and aren't medical advice.</p>
        <p>When you intentionally use an AI-powered feature, ayna may send the prompt, product information and a limited amount of relevant profile context through ayna's server to the AI provider selected for that request. ayna currently uses Anthropic and OpenAI, and may use Google Gemini if it is enabled. We use more than one provider for reliability; not every request is sent to every provider. You are asked for consent before your first AI use, and you can use ayna without AI features.</p>
        <p>We minimize the context sent to what is relevant for the requested feature. We do not describe health context sent to an AI provider as anonymous when it may still be linkable or sensitive. These providers process requests under business terms that prohibit using the data to train their models. ayna's AI quality monitoring (PRISM) keeps a record of AI questions and answers so the ayna team can review accuracy and safety.</p>
        <p>AI responses are educational and may be incorrect. They are not medical diagnoses, prescriptions or substitutes for professional care. Library articles written with AI are labeled and reviewed by people.</p>
      </section>

      <section>
        <h2 id="analytics">Analytics, cookies and your choices</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> detailed analytics are off until you say yes. Before that, ayna only counts things anonymously. Turning analytics on never includes your health answers, and it is never used for ads.</p>
        <p>Optional PostHog usage analytics are off until you explicitly opt in. Until you choose, ayna sends only an anonymous count of page visits, new accounts and app errors, with no cookies, browser storage or identifier, and page addresses cut to the section of the site (for example "a product page", never which product); Keep analytics off and Global Privacy Control stop this too.</p>
        <p>Unless you choose Keep off, we count Buy clicks per product per day, without any information about who clicked. Global Privacy Control stops this count too.</p>
        <p>Until you choose, we only count visits and which steps of the site are used, anonymously; Keep off stops that too. The step count is a daily total per step (opening the site or app, the Sign up free button, starting and finishing the quiz, connecting a health app, creating an account) and per platform (website, iPhone or Android app), without any information about who reached it. Global Privacy Control stops this count too.</p>
        <p>If you choose Turn on, analytics also record the pages you visit and the products you view and click (product name or ID) across your visits, linked to a random analytics identifier, not your name, email or account ID. Search text, quiz answers, conditions, symptoms, other health-profile details and page titles are never included, and analytics are never sold or used for advertising. Session recording, automatic click and text capture and automatic exception capture are turned off, and IP collection is disabled in ayna's PostHog configuration. Aggregated counts may be kept after you withdraw consent.</p>
        <p><strong>Your choices:</strong> change your choice anytime with Privacy choices in the website footer, or in the app under Profile, Settings and privacy. A choice to keep analytics off does not silently expire.</p>
        <p><strong>Global Privacy Control:</strong> ayna treats a Global Privacy Control signal from your browser as a request to opt out of analytics and of any sale or sharing, for that browser, without you needing to do anything else. Privacy choices shows when your browser's signal is being honored. ayna does not separately read the older Do Not Track setting, which has no agreed standard; ayna does not track you across other companies' websites either way.</p>
        <p><strong>Cookies and storage:</strong> ayna uses only the cookies and browser storage needed to keep you signed in, remember your settings and keep the site secure, plus PostHog analytics storage only if you turn analytics on. ayna does not use advertising cookies or third-party ad trackers. Sensitive answers kept in your browser before you sign up are kept only for the current session.</p>
      </section>

      <section>
        <h2 id="pp-share">Who we share information with</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> only with companies that help us run ayna, under contracts that limit what they can do, and when the law requires it. Never with advertisers or data brokers.</p>
        <p>We share personal information with service providers that process it on our behalf and under our instructions:</p>
        <dl className="ed-dl pp-dl">
          {PROCESSORS.map(([name, role]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{role}</dd>
            </div>
          ))}
        </dl>
        <p>We may also disclose information: when required by law or valid legal process; to protect the safety, rights or property of users, ayna or others, or to investigate fraud, abuse or security incidents; with your direction or consent; and as part of a merger, acquisition, financing or sale of assets, in which case the information stays subject to this policy and we will notify you before it becomes subject to a different policy.</p>
      </section>

      <section>
        <h2>Brands, affiliate links and Community</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> brands only ever see anonymous totals. Some Buy links earn ayna a commission. Community posts are visible to other members, so share only what you're comfortable with.</p>
        <h3>Brand Studio</h3>
        <p>Brands listed on ayna can subscribe to Brand Studio, which shows them how ayna's matching rules treat their own listings and aggregate counts of shopper activity on their products (for example, how many people opened a product) and how many people searched each product type, never what anyone typed. Brands never see who you are, your answers or your health information. If you type an allergy or medicine ayna does not recognize, ayna counts only that word, without linking it to you; brands may see a reviewed word and its count only once at least 10 people typed it. A brand's subscription never changes your matches or their order.</p>
        <h3>Affiliate links</h3>
        <p>Some Buy links are affiliate links. ayna may earn a commission when you make a qualifying purchase, at no additional cost to you. As an Amazon Associate, ayna earns from qualifying purchases. Clicking a retailer link takes you to that retailer, whose privacy practices and purchase terms then apply.</p>
        <h3>Community</h3>
        <p>Posts, replies, playlists, photos and your display name or avatar in Community can be seen by other ayna members. Please do not post information you want to keep private, such as your full name, contact details or health details you would not want others to read. You can delete your own posts, block members and report content; reported content is reviewed by the ayna team.</p>
      </section>

      <section>
        <h2 id="pp-sell">We don't sell your data</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> ayna does not sell your personal information or health data, and does not share it for targeted advertising.</p>
        <p>In the past 12 months, ayna has not sold personal information and has not shared personal information for cross-context behavioral advertising, as those terms are defined under California law and similar state laws, and does not do so now. ayna has no actual knowledge of selling or sharing the personal information of anyone under 16. ayna uses sensitive personal information, including health information and account login, only to provide the services you request and for other purposes permitted by law, so the right to limit its use does not need a separate request; you can still delete it at any time.</p>
      </section>

      <section>
        <h2>Security</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> encryption, strict access controls and regular checks. No system is perfect, and we'll tell you quickly if something goes wrong.</p>
        <p>ayna encrypts data in transit using HTTPS and stores account data with Supabase, which encrypts data at rest. Row-level security means each account can reach only its own records. ayna also uses server-side authentication and authorization checks, rate limiting, content-security controls, restricted image fetching, limited team access and other safeguards. Sensitive information kept in your browser before you sign up is limited to the current session.</p>
        <p>No system is perfectly secure. If a breach affects your personal or health information, we will notify you and the authorities as required by law, including the FTC Health Breach Notification Rule where it applies, without unreasonable delay.</p>
      </section>

      <section>
        <h2>How long we keep information</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> while you have an account. When you delete it, we remove your data, except a few records the law requires us to keep.</p>
        <ul>
          <li><strong>Account and health profile, connected health-app data, saved products and Community content:</strong> kept while your account is active, and deleted when you delete them or your account.</li>
          <li><strong>Purchase and tax records:</strong> kept as long as tax and accounting law requires.</li>
          <li><strong>Support messages and safety reports:</strong> kept as long as needed to resolve them and protect the community.</li>
          <li><strong>AI quality records and error logs:</strong> kept only as long as needed to review and fix problems.</li>
          <li><strong>Analytics:</strong> opted-in analytics are linked only to a random ID; anonymous and aggregate counts may be kept because they cannot identify you.</li>
        </ul>
        <p>Deleted data is removed from our active systems and then from backups as they are replaced. We may keep limited information if the law requires it, to resolve disputes, or to prevent fraud or abuse.</p>
      </section>

      <section>
        <h2 id="pp-rights">Your rights and how to use them</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> you can see, download, fix and delete your data yourself. Anything else, email us and we'll answer within 45 days.</p>
        <p><strong>Do it yourself:</strong> signed-in users can edit their health profile, change analytics and notification choices, download a copy of account-linked data and permanently delete their account in the app (Profile, Settings and privacy) or on the website. The download includes saved health-intake and imported health-profile records. Deletion removes active user-linked data handled by the self-service deletion flow, subject to limited information we may be legally required to retain. You can also ask us to delete your account without the app at <a href="/delete-account">aynahealth.co/delete-account</a>.</p>
        <p><strong>Your rights:</strong> depending on where you live (including California, Colorado, Connecticut, Delaware, Iowa, Montana, Nebraska, Nevada, New Hampshire, New Jersey, Oregon, Texas, Virginia, Washington and other states with privacy laws), you may have the right to know what personal information we collect, use and disclose, to access and get a copy of it, to correct it, to delete it, to opt out of sale, sharing or targeted advertising (ayna does none of these), to limit the use of sensitive information, to withdraw consent for consumer health data, to learn which categories of recipients received your consumer health data, and to appeal our decision. We will not discriminate against you for using these rights.</p>
        <p><strong>How to ask:</strong> email <a href="mailto:puloma@aynahealth.co">puloma@aynahealth.co</a>. To protect you, we verify requests by confirming control of the email address on your account, and may ask for more information if needed. You can use an authorized agent; we will ask for your signed permission and may confirm your identity directly. We respond within 45 days, and will tell you if we need more time as the law allows. If we decline a request, you can appeal by replying to our decision; if you are not satisfied with the appeal, you may contact your state attorney general.</p>
        <p>If we decline to correct health information you believe is wrong, you may send us a short written statement (up to 250 words) and we will keep it with that information and share it as the law requires.</p>
        <h3>California details</h3>
        <p>The table below lists the categories of personal information ayna has collected in the past 12 months, where it comes from, why we use it, and who receives it for business purposes. We have not sold or shared any category.</p>
        <div className="pp-table" role="region" aria-label="Categories of personal information" tabIndex={0}>
          <table>
            <thead>
              <tr><th scope="col">Category</th><th scope="col">Examples</th><th scope="col">Source</th><th scope="col">Why</th><th scope="col">Disclosed to</th></tr>
            </thead>
            <tbody>
              {CATEGORIES.map(([c, ex, src, why, to]) => (
                <tr key={c}><th scope="row">{c}</th><td>{ex}</td><td>{src}</td><td>{why}</td><td>{to}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>California residents may also request, once a year, information about disclosures for direct marketing under California Civil Code section 1798.83. ayna does not disclose personal information to third parties for their own direct marketing.</p>
        <h3>Washington, Nevada and Connecticut consumer health data</h3>
        <p>See our <a href="/consumer-health-data">Consumer Health Data Privacy Notice</a> for the health-data rights these laws provide and how to use them.</p>
      </section>

      <section>
        <h2>Emails, texts and notifications</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> you control these. Unsubscribe from emails with one tap, reply STOP to texts, and turn notifications off in your phone settings.</p>
        <p><strong>Email:</strong> we send account, security, purchase and safety emails you need. Newsletters, announcements and Community updates include an unsubscribe link, and you can change email choices in your account. Our email provider may tell us whether an email was delivered, opened or a link in it was clicked, which we use only to see if our emails are working.</p>
        <p><strong>Push notifications:</strong> only if you allow them on your phone. You can turn them off in the app or your phone's settings at any time.</p>
        <p><strong>Text messages (SMS):</strong> if you add and verify your mobile number in ayna and turn on text messages, ayna uses your number to send the texts you chose: one-time verification codes, reminders you set up, order updates, and replies when you text ayna. Each type is a separate opt-in that is off until you turn it on. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time and HELP for help.</p>
        <p>We do not sell or share your SMS opt-in data or personal information with third parties for marketing purposes. Mobile phone numbers and text messaging opt-in data and consent are not shared with any third parties or affiliates, except the service providers that deliver the messages for ayna (Twilio).</p>
      </section>

      <section>
        <h2>Adults only</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> ayna is for people 18 and older.</p>
        <p>ayna accounts and account-only health features are not intended for people under 18, and we do not knowingly collect personal information from children under 13. If we learn that an account was created by someone under 18, we will suspend it and delete the information as appropriate, subject to applicable law. If you believe a child has given us information, email <a href="mailto:puloma@aynahealth.co">puloma@aynahealth.co</a>.</p>
      </section>

      <section>
        <h2>Where your data is stored</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> in the United States.</p>
        <p>ayna is based in the United States and is offered to people in the United States. Information is processed and stored in the United States by ayna and its service providers. If you use ayna from outside the United States, your information will be transferred to and processed in the United States.</p>
      </section>

      <section>
        <h2 id="pp-contact">Changes and contact</h2>
        <p className="pp-short"><span className="pp-short__tag">In short</span> we'll tell you before big changes. Questions go to Puloma at puloma@aynahealth.co.</p>
        <p>We may update this policy as ayna or the law changes, and we review it at least once a year. We will change the date at the top and, for material changes, notify you by email or in the app before they take effect, and ask for your consent where required before using information already collected for a new purpose.</p>
        <p>Privacy questions, consumer health data requests, rights requests or appeals: <a href="mailto:puloma@aynahealth.co">puloma@aynahealth.co</a>. Ayna Health Inc.</p>
      </section>
    </EdPage>
  );
}
