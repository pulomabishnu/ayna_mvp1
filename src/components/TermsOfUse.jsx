import React, { useEffect } from 'react';
import { EdPage } from './editorial/EdPage';

export default function TermsOfUse({ onBack, backLabel }) {
  // /terms-of-use#medical (the medical note on the opening pages) lands on section 2.
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash !== '#medical') return undefined;
    const t = setTimeout(() => document.getElementById('medical')?.scrollIntoView({ block: 'start' }), 350);
    return () => clearTimeout(t);
  }, []);
  return (
    <EdPage title="Terms of use" crumb="Terms" updated="Last updated December 23, 2026" onBack={onBack} backLabel={backLabel} toc glance bandLabel="In short" band={<div className="uq-legal-intro">
        <p>
          These Terms govern your use of www.aynahealth.co and related ayna services (the “Services”). The Services are currently operated by Ayna Health, Inc., doing business as ayna (“ayna,” “we,” “us,” or “our”). By using the Services, you agree to these Terms and our Privacy Policy.
        </p>
        </div>}>
        <section>
          <h2>1. Adults only</h2>
          <p>
            The Services are intended only for people who are at least 18 years old. By creating an account or using an account-only feature, you represent that you are 18 or older. If you are under 18, do not create an account or submit health information to ayna.
          </p>
        </section>

        {/* Safety beats brevity: this section stays fully open. */}
        <section data-keep="" id="medical">
          <h2>2. Wellness information, not medical care</h2>
          <p>
            ayna is a wellness, educational, and product-discovery service. ayna is not a licensed healthcare provider, pharmacy, emergency service, or substitute for professional care. ayna does not intend these consumer education and product-discovery features to diagnose, treat, cure, or prevent disease. The regulatory status of a software function depends on its actual design, claims, and intended use, not this disclaimer. Information, match scores, AI responses, summaries, product comparisons, safety notes, and recommendations may be incomplete or incorrect and should not be used as medical instructions.
          </p>
          <p>
            Always seek appropriate professional care for diagnosis, treatment, medication decisions, pregnancy concerns, severe or worsening symptoms, or emergencies. If you believe you may be experiencing a medical emergency, contact emergency services or an appropriate medical professional rather than relying on ayna.
          </p>
        </section>

        <section>
          <h2>3. Product information and evidence</h2>
          <p>
            ayna may summarize manufacturer information, public research, clinical guidance, community experiences, retailer information, and other sources. A source about an ingredient, product category, or clinical topic does not necessarily constitute product-specific clinical validation. Brand claims are not treated as independent medical facts merely because they appear on ayna.
          </p>
          <p>
            Product ingredients, prices, availability, recalls, regulatory status, and retailer listings can change. Check current product packaging, the manufacturer, the retailer, and appropriate professional guidance before making decisions that affect your health.
          </p>
        </section>

        <section>
          <h2>4. AI-powered features</h2>
          <p>
            Some features use artificial intelligence to synthesize information or respond to questions. AI-generated content can be inaccurate, outdated, or incomplete. It is provided for educational purposes and is not a diagnosis, prescription, or medical instruction. When you intentionally use an AI-powered feature, information needed for that request may be processed by a third-party AI provider as described in our Privacy Policy and Consumer Health Data Privacy Notice.
          </p>
        </section>

        <section>
          <h2>5. Accounts and security</h2>
          <p>
            You are responsible for providing accurate account information, keeping your login credentials confidential, and notifying us if you believe your account has been compromised. You may not impersonate another person, access another user’s account or data, probe or bypass security controls, interfere with the Services, or use the Services unlawfully.
          </p>
          <p>
            If we see activity on an account that looks unusual or unsafe, such as signs that it has been compromised, attempts to break into ayna or other accounts, behavior that puts other users at risk, or attempts to copy ayna’s code, design or content, we may suspend or deactivate that account promptly, including before we finish looking into it. We will email the address on the account when we do, and you can reply to that email if you think we got it wrong.
          </p>
          <p>
            Account emails, such as sign-in links, verification codes, password resets, security notices, data export and deletion confirmations, and Pro billing and trial notices, are part of having an account and always send. Other emails from ayna, such as community activity, reminders, partner news and ayna announcements, follow your Email settings, and each one has an unsubscribe link.
          </p>
        </section>

        <section>
          <h2>6. Privacy and consumer health data</h2>
          <p>
            Our <a href="/privacy-policy">Privacy Policy</a> explains how we handle personal information. Our <a href="/consumer-health-data">Consumer Health Data Privacy Notice</a> provides additional disclosures and rights relating to consumer health data. Those notices are incorporated into these Terms to the extent applicable.
          </p>
        </section>

        <section>
          <h2>7. Retailers, purchases, affiliate links, and partners</h2>
          <p>
            ayna does not currently sell physical products directly or process payment-card information on the website. Buy links generally take you to a third-party retailer or brand. Purchases, shipping, returns, refunds, warranties, and retailer customer service are governed by the third party’s terms and policies.
          </p>
          <p>
            Some links are affiliate links and ayna may earn a commission from qualifying purchases at no additional cost to you. As an Amazon Associate, ayna earns from qualifying purchases. Confirmed brand partnerships may affect visibility in general Browse when disclosed, but partnership or affiliate status does not determine personalized match scores or personalized recommendation order.
          </p>
        </section>

        <section>
          <h2>8. ayna Pro, free trial and automatic renewal</h2>
          <p>
            <strong>In the ayna iPhone app,</strong> ayna Pro is sold only through Apple in-app purchase. ayna Pro Monthly and ayna Pro Yearly are auto-renewable subscriptions at the price shown in the app before you confirm, in your App Store currency; new subscribers may be offered a free trial. Payment is charged to your Apple ID when you confirm. The subscription renews automatically at the regular price for the same period unless you turn off auto-renew at least 24 hours before the current period ends. You can manage or cancel it any time in your iPhone's Settings › your name › Subscriptions. Apple handles billing and refunds for purchases made in the app. Apple's Licensed Application End User License Agreement also applies to the iPhone app.
          </p>
          <p>
            In the iPhone app, new subscribers to ayna Pro Monthly or ayna Pro Yearly may get a free 14-day trial through Apple. When the trial ends, your Apple ID is charged the subscription price and the subscription renews automatically, unless you cancel at least 24 hours before the trial ends in Settings › your name › Subscriptions. If you cancel before then, you are not charged. Apple allows one free trial per Apple ID.
          </p>
          <p>
            <strong>On the website,</strong> ayna Pro is an optional auto-renewable subscription purchased through Stripe Checkout: ayna Pro Yearly at $89.99 per year or ayna Pro Monthly at $8.99 per month, plus any applicable taxes shown at checkout. New subscribers get a free 14-day trial. You add a payment card at checkout, but you are not charged during the trial. When the trial ends, your card is charged the subscription price and the subscription renews automatically for the same period at the same price until you cancel. If you cancel before the trial ends, you are not charged. One free trial per ayna account, including a trial used in the iPhone app.
          </p>
          <p>
            You can cancel any time at <a href="/pro">ayna Pro account and billing</a>. If you cancel after the trial, you keep Pro through the end of the period you already paid for, and you are not charged again. If you bought ayna Pro Early Access on the website before November 28, 2026, your purchase keeps the terms shown when you bought it: the monthly plan first renews March 1, 2027 at $8.99 per month, and the yearly plan first renews February 1, 2028 at $90 per year.
          </p>
          <p>
            Stripe processes payment-card details; ayna uses subscription and payment-status records to grant access. The current offer and cancellation instructions are available at <a href="/pro">/pro</a> before purchase and in your account after purchase.
          </p>
        </section>

        <section>
          <h2>9. User content and feedback</h2>
          <p>
            You retain ownership of information and content you submit. You give ayna a limited license to host, process, reproduce, and use that content only as reasonably necessary to provide, secure, support, and improve the Services, subject to our Privacy Policy and applicable law. If you voluntarily submit general product feedback or suggestions that do not contain personal health information, we may use those suggestions without an obligation to compensate you.
          </p>
        </section>

        <section>
          <h2>10. Intellectual property</h2>
          <p>
            The Services, including ayna’s software, design, branding, original text, graphics, and other proprietary content, are owned by or licensed to ayna and protected by applicable intellectual-property laws. Except as allowed by law, you may not copy, sell, reverse engineer, scrape at scale, redistribute, or create competing derivative products from protected portions of the Services without permission.
          </p>
        </section>

        <section>
          <h2>11. Acceptable use</h2>
          <ul>
            <li>Do not attempt to obtain another user’s health or account information.</li>
            <li>Do not upload malware, probe internal infrastructure, evade rate limits, or bypass authentication or access controls.</li>
            <li>Do not use ayna to provide unlawful medical, discriminatory, deceptive, or abusive services.</li>
            <li>Do not submit content that you do not have the right to provide.</li>
            <li>Use ayna for your own use of ayna’s services. Do not use the Services to research, benchmark or monitor ayna on behalf of a competing product or service, or to build, train or improve one.</li>
            <li>Do not copy, scrape, decompile or reverse engineer the Services, their code or their content, or use bots or other automated tools to access them, except as the law expressly allows.</li>
          </ul>
        </section>

        <section>
          <h2>12. Third-party services</h2>
          <p>
            The Services may link to or interoperate with third parties. We do not control those third parties and are not responsible for their independent products, content, availability, security, privacy practices, or transactions. Review their terms before using them.
          </p>
        </section>

        <section>
          <h2>13. Availability and changes</h2>
          <p>
            We may add, remove, suspend, or change features, product listings, integrations, or content. We do not guarantee uninterrupted or error-free operation. We may suspend or terminate access when reasonably necessary to protect users, comply with law, prevent abuse, or enforce these Terms.
          </p>
        </section>

        <section>
          <h2>14. Disclaimers</h2>
          <p>
            TO THE FULLEST EXTENT PERMITTED BY LAW, THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE.” AYNA DISCLAIMS WARRANTIES THAT ARE NOT EXPRESSLY REQUIRED BY LAW, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. NOTHING IN THESE TERMS EXCLUDES RIGHTS OR WARRANTIES THAT CANNOT LEGALLY BE WAIVED.
          </p>
        </section>

        <section>
          <h2>15. Limitation of liability</h2>
          <p>
            TO THE FULLEST EXTENT PERMITTED BY LAW, AYNA AND ITS DIRECTORS, OFFICERS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, PUNITIVE, OR CONSEQUENTIAL DAMAGES ARISING FROM THE SERVICES. ANY LIMITATION APPLIES ONLY TO THE EXTENT PERMITTED BY APPLICABLE LAW; SOME JURISDICTIONS DO NOT ALLOW CERTAIN LIMITATIONS.
          </p>
        </section>

        <section>
          <h2>16. Governing law and disputes</h2>
          <p>
            These Terms are governed by the laws of the Commonwealth of Massachusetts, without regard to conflict-of-law principles, except where mandatory consumer law requires otherwise. Before filing a formal claim, you and ayna agree to make a reasonable good-faith effort to resolve the dispute informally by written notice. If a dispute proceeds in court, the parties consent to an appropriate state or federal court in Massachusetts that has jurisdiction, subject to any nonwaivable consumer rights.
          </p>
        </section>

        <section>
          <h2>17. Changes to these Terms</h2>
          <p>
            We may update these Terms as the product or law changes. For minor changes, such as clearer wording, fixes or new details that do not reduce your rights, we update the date above. For material changes that affect your rights or obligations, we will tell you in advance by email or in the app, and the change takes effect no sooner than 14 days after that notice unless the law requires it sooner. Changes apply prospectively from their effective date.
          </p>
        </section>

        <section>
          <h2>18. SMS Terms</h2>
          <p>
            ayna offers optional text messages: one-time verification codes, reminders you set up, order updates, and replies when you text ayna a question (up to 5 replies a day). You opt in by adding and verifying your mobile number in the ayna app or website and turning on each type of text you want.
          </p>
          <p>
            Message frequency varies. Message and data rates may apply. Reply STOP to cancel at any time; you will get one confirmation text and no further messages. Reply START to resubscribe. Reply HELP for help, or email <a href="mailto:puloma@aynahealth.co">puloma@aynahealth.co</a>. Carriers are not liable for delayed or undelivered messages. Texts are general wellness information, not medical advice. See our <a href="/privacy-policy">Privacy Policy</a> for how we handle your number.
          </p>
        </section>

        <section>
          <h2>19. Contact</h2>
          <p>
            Questions about these Terms: <a href="mailto:puloma@aynahealth.co">puloma@aynahealth.co</a>.
          </p>
        </section>
    </EdPage>
  );
}
