# Checkout on ayna (draft plan)

Goal: shoppers buy a partner brand's product without leaving ayna. The brand ships it (dropship).

Status: not started. Brand Studio already shows brands a "Coming soon: checkout on ayna" card; "I'm interested" posts a message to the ayna team in that brand's thread.

## How brands connect (no pasted keys)
- Shopify brands: "Connect your Shopify store" button. The brand approves ayna's app in Shopify (OAuth). ayna gets a scoped token to read products and create orders. No one copies an API key.
- Other stores (WooCommerce, BigCommerce, Amazon only): later, or a manual order email to start.
- Tokens stored server side only, encrypted, never shown again. Brands can disconnect anytime.

## Decisions needed from Ameera, Puloma and Eliz
1. Who is the seller of record: ayna (we charge the card, then pay the brand) or the brand (we pass the order to their checkout)?
2. Payments: Stripe Connect payouts to brands, or the brand's own checkout.
3. ayna's cut: commission per order, and who pays card fees.
4. Returns, refunds and customer support: who handles them.
5. Sales tax, shipping rates and order status emails.
6. Health products: which categories are allowed (supplements, devices), and any FDA or state rules to check with a lawyer.
7. Pilot brands (2 or 3) to start with.

## Build order (after decisions)
1. Brand Studio: Store connection page (connect, status, disconnect).
2. Product sync: price and stock from the brand's store.
3. ayna app and site: cart and checkout.
4. Order sent to the brand's store; tracking back to the shopper.
5. Brand Studio: Orders and payouts page; real sales on Performance.

Nothing here is built or switched on. Billing, live payments and production need separate approval.
