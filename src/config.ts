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
  /** Shown as "Hey {recipientName}! 🎅" and on the gift card. */
  recipientName: env.VITE_RECIPIENT_NAME || 'Ajay Chary',

  /** Where "Claim Your Gift 🎁" takes them. Opens in a new tab. */
  claimUrl: env.VITE_CLAIM_URL || 'https://www.amazon.in/g/SAL8TRU3HQ3F6KPC?ref=apv_typ',

  /** Sign-off at the bottom of the letter. */
  signature: 'Your Secret Santa 🎅🎁',

  /** Label printed on the gift card illustration. */
  giftCardBrand: 'Amazon Pay',
  giftCardLabel: 'Gift Card',

  /** Optional amount shown on the card, e.g. '₹1,000'. Leave empty to hide it. */
  giftAmount: '',

  /** The personal message, one string per paragraph. */
  message: [
    'Your Secret Santa has been keeping a little surprise for you!',
    "I had my eye on a pair of Royal Enfield mirrors for you, but that plan didn't quite make it to the finish line. 😅 So here's a little voucher instead. Go pick out the perfect pair for your ride!",
    'Wishing you a very Merry Christmas and a brilliant year ahead! 🎄',
  ],

  year: new Date().getFullYear(),
};

export type GiftConfig = typeof giftConfig;
