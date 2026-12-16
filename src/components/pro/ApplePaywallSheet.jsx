
// The iPhone Pro screen's three lines (founder pick, Nov 27). Only what Pro does today.
export const APP_PRO_LINES = [
  { id: 'dashboard', icon: 'dash', t: 'See how your cycle, sleep and steps connect' },
  { id: 'connect', icon: 'watch', t: 'Link your health apps for smarter matches' },
  { id: 'ask', icon: 'chat', t: '50 Ask ayna chats a month (10x free)' },
  { id: 'save', icon: 'tag', t: 'Discount codes from partner brands' },
];
import AppleProOffer from '../../pro/AppleProOffer.jsx';


/**
 * ayna Pro in the iPhone app, sold with Apple in-app purchase (App Review 3.1.1, Nov 25).
 * Everything Apple asks a subscription screen to show (3.1.2(c) and Schedule 2): the name, the
 * length, the price per period, that it renews automatically, how to cancel, Restore purchases,
 * and links to the Terms and the Privacy Policy. Prices come from Apple, in her currency.
 */
export default function ApplePaywallSheet({ titleId, unlocking, signedOut, onSignIn, onClose, feature, track }) {
  // Dec 15 (founder: "the ayna Pro popup when you're already on the app"): the same free-trial offer as sign-up page 4.
  return (
    <>
      <button type="button" className="pro-sheet__close" onClick={onClose} aria-label="Close">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      <AppleProOffer titleId={titleId} unlocking={unlocking} signedOut={signedOut} onSignIn={onSignIn} onDone={onClose} onSkip={onClose} source={feature || 'paywall'} track={track} />
    </>
  );
}
