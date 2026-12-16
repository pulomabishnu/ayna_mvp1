import React, { useEffect } from 'react';
import { EdPage } from './editorial/EdPage';
import './privacy-policy.css';

/*
 * Terms of use (rewritten Dec 13, 2026; founders asked for a general update
 * that covers the website, iPhone app and Android app, the same plain-English
 * layout as the privacy policy, and Puloma's Dec 10 clause against using ayna
 * for competitive research).
 *
 * Same building blocks as PrivacyPolicy.jsx (shared privacy-policy.css, scoped
 * to .ed.pp): the basics up top, a Most asked ribbon, one "In short" line per
 * section, the full terms inside each numbered row. The medical note stays
 * open (data-keep) because safety beats brevity.
 *
 * Legal text needs founder approval and counsel review before it changes.
 * src/utils/legalRegression.test.js pins some sentences here.
 */

const UPDATED = 'December 13, 2026';

const BASICS = [
  ['18 and older', 'ayna accounts are for adults. Do not create an account if you are under 18.'],
  ['Not medical care', 'ayna helps you learn and find products. It does not diagnose or treat anything.'],
  ['Matches are not for sale', 'Brands and affiliate links never change your personal matches or their order.'],
  ['Cancel anytime', 'ayna Pro renews until you cancel, and you can cancel before a free trial ends without paying.'],
  ['Be kind in Community', 'No harassment, hate, spam or other people\'s private details. We remove it.'],
  ['For you, not competitors', 'Use ayna for your own health and shopping, not to research or copy it for a competing business.'],
];

const QUICK = [
  ['tos-medical', 'Is this medical advice?'],
  ['tos-pro', 'ayna Pro and cancelling'],
  ['tos-community', 'Community rules'],
  ['tos-rules', 'What you can\'t do'],
  ['tos-contact', 'Contact us'],
];

function openSection(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  const btn = el.closest('section')?.querySelector('.ed-acc__btn');
  if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click();
  const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(() => el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }), 60);
}

const tag = <span className="pp-short__tag">In short</span>;

export default function TermsOfUse({ onBack, backLabel }) {
  // /terms-of-use#medical (the medical note on the opening pages) lands on the medical note.
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash !== '#medical') return undefined;
    const t = setTimeout(() => document.getElementById('medical')?.scrollIntoView({ block: 'start' }), 350);
    return () => clearTimeout(t);
  }, []);
  return (
    <EdPage
      title="Terms of use"
      crumb="Terms"
      lede="The rules for using ayna, in plain English first, with the full terms underneath."
      updated={`Last updated ${UPDATED}`}
      onBack={onBack}
      backLabel={backLabel}
      toc
      glance
      className="pp"
      bandLabel="The basics"
      band={(
        <div className="pp-glance">
          <ul className="pp-promises">
            {BASICS.map(([t, d], i) => (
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
            These Terms govern your use of www.aynahealth.co, the ayna iPhone app, the ayna Android app and related ayna services (the “Services”), operated by Ayna Health, Inc., doing business as ayna (“ayna,” “we,” “us,” or “our”). By creating an account or using the Services, you agree to these Terms and our <a href="/privacy-policy">Privacy Policy</a>.
          </p>
        </div>
      )}
    >
      {/* Safety beats brevity: this note stays fully open, above the numbered sections. */}
      <section data-keep="" id="medical" className="pp-callout">
        <h2 id="tos-medical">Wellness information, not medical care</h2>
        <p>
          ayna is a wellness, educational, and product-discovery service. ayna is not a licensed healthcare provider, pharmacy, emergency service, or substitute for professional care. ayna does not intend these consumer education and product-discovery features to diagnose, treat, cure, or prevent disease. The regulatory status of a software function depends on its actual design, claims, and intended use, not this disclaimer. Information, match scores, AI responses, summaries, health-app trends, product comparisons, safety notes, and recommendations may be incomplete or incorrect and should not be used as medical instructions.
        </p>
        <p>
          Always seek appropriate professional care for diagnosis, treatment, medication decisions, pregnancy concerns, severe or worsening symptoms, or emergencies. If you believe you may be experiencing a medical emergency, contact emergency services or an appropriate medical professional rather than relying on ayna.
        </p>
      </section>

      <section>
        <h2>Who can use ayna</h2>
        <p className="pp-short">{tag} ayna is for adults 18 and older, on the website and in the iPhone and Android apps. Keep your login safe and your details accurate.</p>
        <h3 className="pp-sub">Adults only</h3>
        <p>The Services are intended only for people who are at least 18 years old. By creating an account or using an account-only feature, you represent that you are 18 or older. If you are under 18, do not create an account or submit health information to ayna.</p>
        <h3 className="pp-sub">Your account</h3>
        <p>You are responsible for providing accurate account information, keeping your login credentials confidential, and notifying us if you believe your account has been compromised. One person per account. You may not impersonate another person, access another user’s account or data, probe or bypass security controls, interfere with the Services, or use the Services unlawfully.</p>
        <h3 className="pp-sub">The apps</h3>
        <p>When you download the iPhone app, Apple's Licensed Application End User License Agreement also applies. When you download the Android app, Google Play's terms also apply. These Terms are between you and ayna, not Apple or Google, and ayna, not Apple or Google, is responsible for the apps and their support.</p>
        <h3 className="pp-sub">Brands</h3>
        <p>Brands that use ayna Brand Studio or apply to work with ayna are also covered by separate business terms, which control if they conflict with these Terms for that use.</p>
      </section>

      <section>
        <h2>Product information, AI and evidence</h2>
        <p className="pp-short">{tag} we summarize research, brand information and community experiences as carefully as we can, but it can be incomplete or out of date, and AI answers can be wrong. Always check the label and ask a professional for health decisions.</p>
        <h3 className="pp-sub">Product information and evidence</h3>
        <p>ayna may summarize manufacturer information, public research, clinical guidance, community experiences, retailer information, and other sources. A source about an ingredient, product category, or clinical topic does not necessarily constitute product-specific clinical validation. Brand claims are not treated as independent medical facts merely because they appear on ayna.</p>
        <p>Product ingredients, prices, availability, recalls, regulatory status, and retailer listings can change. Check current product packaging, the manufacturer, the retailer, and appropriate professional guidance before making decisions that affect your health.</p>
        <h3 className="pp-sub">AI-powered features</h3>
        <p>Some features use artificial intelligence to synthesize information or respond to questions. AI-generated content can be inaccurate, outdated, or incomplete. It is provided for educational purposes and is not a diagnosis, prescription, or medical instruction. When you intentionally use an AI-powered feature, information needed for that request may be processed by a third-party AI provider as described in our <a href="/privacy-policy">Privacy Policy</a> and <a href="/consumer-health-data">Consumer Health Data Privacy Notice</a>.</p>
      </section>

      <section>
        <h2>Buying products, affiliate links and partners</h2>
        <p className="pp-short">{tag} when you tap Buy, you buy from the retailer or brand, not from ayna, and their policies apply. Some links earn ayna a commission, which never changes your matches.</p>
        <p>ayna does not currently sell physical products directly. Buy links generally take you to a third-party retailer or brand. Purchases, shipping, returns, refunds, warranties, and retailer customer service are governed by the third party’s terms and policies.</p>
        <p>Some links are affiliate links and ayna may earn a commission from qualifying purchases at no additional cost to you. As an Amazon Associate, ayna earns from qualifying purchases. Confirmed brand partnerships may affect visibility in general Browse when disclosed, but partnership or affiliate status does not determine personalized match scores or personalized recommendation order.</p>
        <p>Partner discount codes and member offers are provided by the brand, can change or end, and are subject to the brand's own terms. Giveaways, free-product offers and other promotions have their own official rules, which apply in addition to these Terms.</p>
      </section>

      <section>
        <h2 id="tos-pro">ayna Pro, free trial and automatic renewal</h2>
        <p className="pp-short">{tag} ayna Pro is $89.99 a year or $8.99 a month after a free 14-day trial, and it renews automatically until you cancel. Cancel before the trial ends and you pay nothing. Where you bought it (Apple or the website) is where you manage it.</p>
        <h3 className="pp-sub">In the iPhone app</h3>
        <p>ayna Pro is sold only through Apple in-app purchase. ayna Pro Monthly and ayna Pro Yearly are auto-renewable subscriptions at the price shown in the app before you confirm, in your App Store currency; new subscribers may be offered a free trial. Payment is charged to your Apple ID when you confirm. The subscription renews automatically at the regular price for the same period unless you turn off auto-renew at least 24 hours before the current period ends. You can manage or cancel it any time in your iPhone's Settings › your name › Subscriptions. Apple handles billing and refunds for purchases made in the app.</p>
        <p>In the iPhone app, new subscribers to ayna Pro Monthly or ayna Pro Yearly may get a free 14-day trial through Apple. When the trial ends, your Apple ID is charged the subscription price and the subscription renews automatically, unless you cancel at least 24 hours before the trial ends in Settings › your name › Subscriptions. If you cancel before then, you are not charged. Apple allows one free trial per Apple ID.</p>
        <h3 className="pp-sub">On the website</h3>
        <p>ayna Pro is an optional auto-renewable subscription purchased through Stripe Checkout: ayna Pro Yearly at $89.99 per year or ayna Pro Monthly at $8.99 per month, plus any applicable taxes shown at checkout. New subscribers get a free 14-day trial. You add a payment card at checkout, but you are not charged during the trial. When the trial ends, your card is charged the subscription price and the subscription renews automatically for the same period at the same price until you cancel. If you cancel before the trial ends, you are not charged. One free trial per ayna account, including a trial used in the iPhone app.</p>
        <p>You can cancel any time at <a href="/pro">ayna Pro account and billing</a>. If you cancel after the trial, you keep Pro through the end of the period you already paid for, and you are not charged again. If you bought ayna Pro Early Access on the website before November 28, 2026, your purchase keeps the terms shown when you bought it: the monthly plan first renews March 1, 2027 at $8.99 per month, and the yearly plan first renews February 1, 2028 at $90 per year.</p>
        <p>Stripe processes payment-card details; ayna uses subscription and payment-status records to grant access. The current offer and cancellation instructions are available at <a href="/pro">/pro</a> before purchase and in your account after purchase.</p>
        <h3 className="pp-sub">In the Android app</h3>
        <p>If you already have ayna Pro, signing in to the Android app with the same account gives you Pro there too. If ayna Pro is offered for purchase in the Android app, the price, trial, renewal and cancellation terms and the company that processes the payment will be shown before you confirm, and those terms will apply to that purchase.</p>
        <h3 className="pp-sub">Cancellation feedback</h3>
        <p>We may ask why you cancelled. Answering is always optional and never affects your cancellation or refund rights.</p>
      </section>

      <section>
        <h2>Health apps and other services</h2>
        <p className="pp-short">{tag} connecting Apple Health, Health Connect, Oura or WHOOP is optional, and you can disconnect anytime. Other companies' services have their own terms.</p>
        <p>You can choose to connect Apple Health, Health Connect, Oura, WHOOP or other supported services. Their data is only as accurate as the device and app it comes from, and ayna does not control those services. You can disconnect them in ayna or in their own settings at any time; our <a href="/privacy-policy">Privacy Policy</a> explains how that data is used and deleted.</p>
        <p>The Services may link to or interoperate with third parties. We do not control those third parties and are not responsible for their independent products, content, availability, security, privacy practices, or transactions. Review their terms before using them.</p>
      </section>

      <section>
        <h2 id="tos-community">Community and your content</h2>
        <p className="pp-short">{tag} what you post stays yours. Be kind and honest, share only what you're comfortable with, and know that we remove content and accounts that break the rules.</p>
        <h3 className="pp-sub">Your content</h3>
        <p>You retain ownership of information and content you submit. You give ayna a limited license to host, process, reproduce, and use that content only as reasonably necessary to provide, secure, support, and improve the Services, subject to our <a href="/privacy-policy">Privacy Policy</a> and applicable law. Community posts, replies, playlists, photos, reviews and your display name can be seen by other ayna members. If you voluntarily submit general product feedback or suggestions that do not contain personal health information, we may use those suggestions without an obligation to compensate you.</p>
        <h3 className="pp-sub">Community rules</h3>
        <p>ayna has no tolerance for objectionable content or abusive users. In Community, do not post:</p>
        <ul>
          <li>harassment, bullying, threats, hate speech or content that demeans people for who they are;</li>
          <li>sexually explicit content, or content that sexualizes anyone under 18;</li>
          <li>anyone's private information, including another person's health details, without their permission;</li>
          <li>medical claims presented as fact, or advice to stop or change prescribed treatment;</li>
          <li>spam, undisclosed paid promotion, fake reviews, or posts written on behalf of a brand without saying so;</li>
          <li>content that is illegal, encourages self-harm, or infringes someone else's rights.</li>
        </ul>
        <p>You can report posts and block members. We review reports promptly and may remove content, limit features, or suspend or end accounts that break these rules. If something you read makes you worried about someone's safety, contact emergency services.</p>
      </section>

      <section>
        <h2 id="tos-rules">What you can't do with ayna</h2>
        <p className="pp-short">{tag} use ayna for yourself. Don't hack it, scrape it, copy it, or use it to research or build a competing business.</p>
        <ul>
          <li>Do not attempt to obtain another user’s health or account information.</li>
          <li>Do not upload malware, probe internal infrastructure, evade rate limits, or bypass authentication or access controls.</li>
          <li>Do not use bots, scrapers or other automated tools to access, copy or collect data from the Services, except standard search engine indexing of public pages.</li>
          <li>Do not use ayna to provide unlawful medical, discriminatory, deceptive, or abusive services.</li>
          <li>Do not submit content that you do not have the right to provide.</li>
        </ul>
        <h3 className="pp-sub">No competitive research</h3>
        <p>The Services are for your personal, non-commercial use. You may not access or use the Services, or create or use an account, for competitive research or analysis, or to build, benchmark, improve, train or market a competing product or service. This includes copying or analyzing ayna's product catalog, match results, evidence summaries, safety notes, scoring or ranking methods, features, design or content for a competitor, and using the Services on behalf of a competitor. This does not stop you from using ayna for your own health and shopping decisions, or from any use the law expressly allows.</p>
        <h3 className="pp-sub">ayna's content and brand</h3>
        <p>The Services, including ayna’s software, design, branding, original text, graphics, product research and other proprietary content, are owned by or licensed to ayna and protected by applicable intellectual-property laws. Except as allowed by law, you may not copy, sell, reverse engineer, scrape at scale, redistribute, use to train artificial intelligence models, or create competing derivative products from protected portions of the Services without permission.</p>
      </section>

      <section>
        <h2>Texts, emails and notifications</h2>
        <p className="pp-short">{tag} texts and notifications are optional. Reply STOP to texts, unsubscribe from marketing emails, and turn off notifications in your phone settings.</p>
        <h3 className="pp-sub">SMS Terms</h3>
        <p>ayna offers optional text messages: one-time verification codes, reminders you set up, order updates, and replies when you text ayna a question (up to 5 replies a day). You opt in by adding and verifying your mobile number in the ayna app or website and turning on each type of text you want.</p>
        <p>Message frequency varies. Message and data rates may apply. Reply STOP to cancel at any time; you will get one confirmation text and no further messages. Reply START to resubscribe. Reply HELP for help, or email <a href="mailto:puloma@aynahealth.co">puloma@aynahealth.co</a>. Carriers are not liable for delayed or undelivered messages. Texts are general wellness information, not medical advice. See our <a href="/privacy-policy">Privacy Policy</a> for how we handle your number.</p>
        <h3 className="pp-sub">Emails and push notifications</h3>
        <p>We send emails needed for your account, security, purchases and safety. Newsletters, announcements and Community updates include an unsubscribe link. Push notifications are sent only if you allow them, and you can turn them off in the app or your phone's settings.</p>
      </section>

      <section>
        <h2>Changes, suspension and ending your account</h2>
        <p className="pp-short">{tag} ayna will keep changing. You can delete your account anytime, and we can suspend accounts that break these Terms. We'll tell you before big changes to these Terms.</p>
        <h3 className="pp-sub">Availability and changes</h3>
        <p>We may add, remove, suspend, or change features, product listings, integrations, or content. We do not guarantee uninterrupted or error-free operation. We may suspend or terminate access when reasonably necessary to protect users, comply with law, prevent abuse, or enforce these Terms.</p>
        <h3 className="pp-sub">Deleting your account</h3>
        <p>You can delete your account at any time in the app (Profile, Settings and privacy), on the website, or at <a href="/delete-account">aynahealth.co/delete-account</a>. Deleting your account does not cancel a subscription bought through Apple; cancel that in your Apple ID settings. A website subscription is cancelled when your account is deleted.</p>
        <h3 className="pp-sub">Changes to these Terms</h3>
        <p>We may update these Terms as the product or law changes. We will update the date above and, for material changes, notify you by email or in the app before they take effect, and provide additional notice when required by law. Changes apply prospectively from their effective date. If you keep using the Services after a change takes effect, the updated Terms apply; if you don't agree, you can stop using ayna and delete your account.</p>
      </section>

      <section>
        <h2 id="tos-contact">Legal terms and contact</h2>
        <p className="pp-short">{tag} the standard legal parts: ayna is provided as is, our liability is limited where the law allows, Massachusetts law applies, and we'll try to sort out any problem with you directly first.</p>
        <h3 className="pp-sub">Disclaimers</h3>
        <p>TO THE FULLEST EXTENT PERMITTED BY LAW, THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE.” AYNA DISCLAIMS WARRANTIES THAT ARE NOT EXPRESSLY REQUIRED BY LAW, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. NOTHING IN THESE TERMS EXCLUDES RIGHTS OR WARRANTIES THAT CANNOT LEGALLY BE WAIVED.</p>
        <h3 className="pp-sub">Limitation of liability</h3>
        <p>TO THE FULLEST EXTENT PERMITTED BY LAW, AYNA AND ITS DIRECTORS, OFFICERS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, PUNITIVE, OR CONSEQUENTIAL DAMAGES ARISING FROM THE SERVICES, AND AYNA'S TOTAL LIABILITY FOR ANY CLAIM RELATING TO THE SERVICES WILL NOT EXCEED THE GREATER OF THE AMOUNT YOU PAID AYNA IN THE 12 MONTHS BEFORE THE CLAIM OR $100. ANY LIMITATION APPLIES ONLY TO THE EXTENT PERMITTED BY APPLICABLE LAW; SOME JURISDICTIONS DO NOT ALLOW CERTAIN LIMITATIONS.</p>
        <h3 className="pp-sub">If you misuse ayna</h3>
        <p>To the extent the law allows, you agree to cover reasonable losses and costs ayna incurs from a third-party claim caused by your breach of these Terms, your content, or your misuse of the Services.</p>
        <h3 className="pp-sub">Governing law and disputes</h3>
        <p>These Terms are governed by the laws of the Commonwealth of Massachusetts, without regard to conflict-of-law principles, except where mandatory consumer law requires otherwise. Before filing a formal claim, you and ayna agree to make a reasonable good-faith effort to resolve the dispute informally by written notice. If a dispute proceeds in court, the parties consent to an appropriate state or federal court in Massachusetts that has jurisdiction, subject to any nonwaivable consumer rights.</p>
        <h3 className="pp-sub">The rest</h3>
        <p>Our <a href="/privacy-policy">Privacy Policy</a> and <a href="/consumer-health-data">Consumer Health Data Privacy Notice</a> are incorporated into these Terms to the extent applicable. If part of these Terms can't be enforced, the rest still applies. Not enforcing a term right away doesn't waive it. You may not transfer your account or these Terms; ayna may transfer them as part of a merger, acquisition or sale of assets.</p>
        <h3 className="pp-sub">Contact</h3>
        <p>Questions about these Terms: <a href="mailto:puloma@aynahealth.co">puloma@aynahealth.co</a>. Ayna Health, Inc.</p>
      </section>
    </EdPage>
  );
}
