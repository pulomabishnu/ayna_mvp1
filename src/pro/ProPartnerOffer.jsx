import React, { useState } from 'react';
import { offerForProduct, proPriceFor, offerLabel } from './partnerOffers.js';
import { openProPaywall } from './paywall.js';

const money = (n) => `$${n.toFixed(n % 1 ? 2 : 0)}`;

/**
 * Pro partner code on a product page. Pro and trial members: crossed-out price, Pro price, the code.
 * Everyone else: one quiet line that Pro members save here. Renders nothing without an offer.
 */
export default function ProPartnerOffer({ product, amount = null, isPro = false, canSellPro = true, offers }) {
  const offer = offerForProduct(product, offers ? { offers } : undefined);
  const [copied, setCopied] = useState(false);
  if (!offer) return null;
  const proPrice = proPriceFor(amount, offer);
  if (!isPro) {
    if (!canSellPro) return null;
    return (
      <button type="button" className="ay-pro-offer is-teaser" onClick={() => openProPaywall({ feature: 'partner_offers', featureName: 'Partner discounts' })}>
        ayna Pro members get {offerLabel(offer)} here{proPrice != null ? ` (${money(proPrice)})` : ''}.
      </button>
    );
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(offer.code); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked: the code is on screen */ }
  };
  return (
    <div className="ay-pro-offer" role="group" aria-label="Your ayna Pro discount">
      <p className="ay-pro-offer__price">
        {amount != null && proPrice != null && <><s aria-label={`Was ${money(amount)}`}>{money(amount)}</s> <b>{money(proPrice)}</b> </>}
        <span>with your ayna Pro code ({offerLabel(offer)})</span>
      </p>
      <button type="button" className="ay-pro-offer__code" onClick={copy}>{copied ? 'Copied' : offer.code}</button>
      {offer.terms && <p className="ay-pro-offer__terms">{offer.terms}. Set by {offer.brand}.</p>}
    </div>
  );
}
