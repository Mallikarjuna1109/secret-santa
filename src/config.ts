/**
 * ─────────────────────────────────────────────────────────────
 *  🎁  GIFT CONFIGURATION — the only file you need to edit.
 * ─────────────────────────────────────────────────────────────
 *
 *  Values can also be supplied as environment variables
 *  (VITE_RECIPIENT_NAME, VITE_CLAIM_URL), e.g. in Vercel's
 *  project settings. Environment variables win over the
 *  defaults below.
 */

const env = import.meta.env;

export const giftConfig = {
  /** Shown as "Hey {recipientName}!" and on the gift card. */
  recipientName: env.VITE_RECIPIENT_NAME || 'Ajay Chary',

  /** Where "Claim Your Gift 🎁" takes them. Opens in a new tab. */
  claimUrl: env.VITE_CLAIM_URL || 'https://www.amazon.in/g/SAL8TRU3HQ3F6KPC?ref=apv_typ',

  /** Sign-off at the bottom of the letter. */
  signature: 'Your Secret Santa',

  /** Optional small line under the signature. Leave empty to hide it. */
  signatureNote: 'the one with the unfinished Royal Enfield mission',

  /** Label printed on the gift card illustration. */
  giftCardBrand: 'Amazon Pay',
  giftCardLabel: 'Gift Card',

  /** Optional amount shown on the card, e.g. '₹1,000'. Leave empty to hide it. */
  giftAmount: '',

  /** The personal message, one string per paragraph. */
  message: [
    'Ho Ho Ho! Your Secret Santa has arrived with a little surprise!',
    "I actually had something much cooler planned for you: a pair of Royal Enfield mirrors. I could already picture you cruising around with a fresh look, checking yourself out at every signal.",
    "Sadly, my master plan didn't work out. The mirrors got away, but your gift didn't! So here's an Amazon voucher instead.",
    "Now don't waste it on something boring. Go get yourself those mirrors (or something even better). Consider it my contribution to making your ride look a little more badass.",
    'Merry Christmas, Ajay! Keep riding, keep smiling and keep being awesome. Have an amazing year ahead!',
  ],

  year: new Date().getFullYear(),
};

export type GiftConfig = typeof giftConfig;
