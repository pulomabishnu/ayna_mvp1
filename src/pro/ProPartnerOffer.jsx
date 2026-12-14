import React, { useState } from 'react';
import { offerForProduct, proPriceFor, offerLabel } from './partnerOffers.js';
import { openProPaywall } from './paywall.js';
import './pro-partner-offer.css';

const money = (n) => `$${n.toFixed(n % 1 ? 2 : 0)}`;

/**
 * ayna Pro member price on a product page (app and website), Dec 14.
 * Member-price pattern (Amazon Prime, Target Circle, Ulta): the member price is the big number,
 * the regular price is crossed out beside it, the saving is named. Everyone sees the price;
 * Pro and trial members get the code to copy (or the brand link), everyone else unlocks it with Pro.
 * Renders nothing without an active offer for this product.
 */
export default function ProPartnerOffer({ product, amount = null, isPro = false, canSellPro = true, offers }) {
  const offer = offerForProduct(product, offers ? { offers } : undefined);
  const [copied, setCopied] = useState(false);
  if (!offer) return null;
  if (!isPro && !canSellPro) return null;
  const proPrice = proPriceFor(amount, offer);
  const copy = async () => {
    try { await navigator.clipboard.writeText(offer.code); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked: the code is on screen */ }
  };
  const terms = `${offer.terms ? `${offer.terms}. ` : ''}Applied at ${offer.brand}'s checkout. Exclusions may apply.`;
  const unlock = () => openProPaywall({ feature: 'partner_offers', featureName: 'Partner discounts' });
  return (
    <div className="ay-pro-offer-wrap">
      <p className={`ay-pro-offer${isPro ? ' is-member' : ''}`} title={terms}>
        <span className="ay-pro-offer__tag">ayna Pro</span>
        {proPrice != null
          ? <><b className="ay-pro-offer__now">{money(proPrice)}</b>{isPro && <s className="ay-pro-offer__was" aria-label={`Regular price ${money(amount)}`}>{money(amount)}</s>}</>
          : <b className="ay-pro-offer__now">{offerLabel(offer)}</b>}
        {isPro ? (
          offer.code
            ? <button type="button" className="ay-pro-offer__act" onClick={copy} aria-label={`Copy code ${offer.code}`}>{copied ? 'Copied' : <>Code <span className="ay-pro-offer__code">{offer.code}</span></>}</button>
            : <a className="ay-pro-offer__act" href={offer.link} target="_blank" rel="noopener noreferrer">Member link</a>
        ) : (
          <button type="button" className="ay-pro-offer__act" onClick={unlock}>Get code <span aria-hidden="true">›</span></button>
        )}
      </p>
      {isPro ? <small className="ay-pro-offer__terms">{terms}</small> : <span className="sr-only">{terms}</span>}
    </div>
  );
}
