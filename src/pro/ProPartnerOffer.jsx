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
  return (
    <div className="ay-pro-offer-wrap">
    <div className={`ay-pro-offer${isPro ? ' is-member' : ''}`} role="group" aria-label="ayna Pro member price">
      <span className="ay-pro-offer__tag">ayna Pro price</span>
      <p className="ay-pro-offer__row">
        {proPrice != null
          ? <><b className="ay-pro-offer__now">{money(proPrice)}</b><s className="ay-pro-offer__was" aria-label={`Regular price ${money(amount)}`}>{money(amount)}</s></>
          : <b className="ay-pro-offer__now">{offerLabel(offer)}</b>}
        <span className="ay-pro-offer__save">{proPrice != null ? `Save ${offerLabel(offer).replace(' off', '')}` : 'with ayna Pro'}</span>
      </p>
      {isPro ? (
        offer.code
          ? <button type="button" className="ay-pro-offer__code" onClick={copy} aria-label={`Copy code ${offer.code}`}><span>{offer.code}</span><em>{copied ? 'Copied' : 'Copy code'}</em></button>
          : <a className="ay-pro-offer__code" href={offer.link} target="_blank" rel="noopener noreferrer"><span>Member link</span><em>Shop with it</em></a>
      ) : (
        <button type="button" className="ay-pro-offer__unlock" onClick={() => openProPaywall({ feature: 'partner_offers', featureName: 'Partner discounts' })}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
          Unlock the code with Pro
        </button>
      )}
      <p className="ay-pro-offer__terms">{offer.terms ? `${offer.terms}. ` : ''}Applied at {offer.brand}'s checkout. Exclusions may apply.</p>
    </div>
    </div>
  );
}
