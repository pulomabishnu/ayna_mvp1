import React, { useState } from 'react';
import { offerForProduct, offerLabel, proPriceFor } from './partnerOffers.js';
import { openProPaywall } from './paywall.js';
import './pro-partner-offer.css';

/**
 * The ayna Pro partner code chip, on the product page's price line (Dec 15, founder: "why are you taking a line
 * down there to say that, it should just say it on the original price, and if you're not Pro next to the price").
 * Member-price pattern (Amazon Prime, Target Circle, Ulta): PriceRow shows the member price with the regular price
 * crossed out (memberPriceFor); this chip sits beside it.
 * - Pro (paid or trial): "Code AYNA", tap to copy; the confirmation says where to use it.
 * - Not Pro: "$84.99 with ayna Pro (save 15%)" (Puloma, Dec 15 TestFlight) when the price is known, else
 *   "Unlock 15% off with ayna Pro". Opens the Pro screen.
 * Terms stay readable to screen readers and in the copied confirmation instead of an extra line.
 */
export default function ProPartnerOffer({ product, isPro = false, canSellPro = true, offers, price = null }) {
  const offer = offerForProduct(product, offers ? { offers } : undefined);
  const [copied, setCopied] = useState(false);
  if (!offer) return null;
  if (!isPro && !canSellPro) return null;
  const terms = `${offer.terms ? `${offer.terms}. ` : ''}Applied at ${offer.brand}'s checkout. Exclusions may apply.`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(offer.code); setCopied(true); setTimeout(() => setCopied(false), 2400); } catch { /* clipboard blocked: the code is on screen */ }
  };
  const pro = proPriceFor(Number(price), offer);
  const save = offer.percentOff > 0 ? `save ${offer.percentOff}%` : `save ${offerLabel(offer).replace(/ off$/, '')}`;
  const unlockText = pro != null ? `$${pro.toFixed(2)} with ayna Pro (${save})` : `Unlock ${offerLabel(offer)} with ayna Pro`;
  if (isPro) {
    return (
      <span className="ay-pro-chip is-member">
        {offer.code
          ? <button type="button" className="ay-pro-chip__btn" onClick={copy} aria-label={`Copy ayna Pro code ${offer.code}. ${terms}`}>
            {copied ? `Copied. Use it at ${offer.brand}'s checkout` : <>Pro code <span className="ay-pro-chip__code">{offer.code}</span></>}
          </button>
          : <a className="ay-pro-chip__btn" href={offer.link} target="_blank" rel="noopener noreferrer" aria-label={`ayna Pro member link. ${terms}`}>Pro member link</a>}
      </span>
    );
  }
  return (
    <span className="ay-pro-chip">
      <button type="button" className="ay-pro-chip__btn is-unlock" onClick={() => openProPaywall({ feature: 'partner_offers', featureName: 'Partner discounts' })} aria-label={`${unlockText}. ${terms}`}>
        {unlockText} <span aria-hidden="true">›</span>
      </button>
    </span>
  );
}
