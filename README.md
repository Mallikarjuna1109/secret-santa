# 🎄 Secret Santa Gift Reveal

A small Christmas microsite that reveals a Secret Santa gift. It's built with React, TypeScript, Tailwind CSS v4, Vite and Lucide icons. It has no backend and no login.

**Flow:** the landing screen has falling snow and a gift box. The recipient taps **Ready to unwrap?**, the box shakes, the lid flies off and light bursts out. A personal letter appears with confetti. Then a gift-card illustration shows with a **Claim Your Gift 🎁** button. **Unwrap it again** (and the ↺ button in the top-right corner) replays the reveal.

## Configure

Edit **`src/config.ts`**. It is the only file you need to change:

| Field | What it does |
|---|---|
| `recipientName` | Used in "Hey {name}! 🎅" and on the gift card |
| `claimUrl` | Where **Claim Your Gift** goes (opens in a new tab) |
| `signature` | Sign-off at the bottom of the letter |
| `message` | The letter, one string per paragraph |
| `giftCardBrand` / `giftCardLabel` | Text printed on the card illustration |
| `giftAmount` | Optional, e.g. `'₹1,000'`. Leave empty to hide it |

You can also set `VITE_RECIPIENT_NAME` and `VITE_CLAIM_URL` as environment variables (see `.env.example`). If they are set, they override the defaults in `config.ts`.

## Run locally

Requires Node 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Deploy to Vercel

**Option A: CLI**
```bash
npm i -g vercel
vercel            # accept the defaults; Vercel detects Vite
vercel --prod
```

**Option B: Dashboard.** Push the folder to a **private** GitHub repo. On vercel.com choose **Add New → Project**, import the repo and click Deploy. Vercel detects the Vite settings: the build command is `npm run build` and the output folder is `dist`.

To keep the gift link out of git, clear `claimUrl` in `config.ts`. Then add `VITE_CLAIM_URL` and `VITE_RECIPIENT_NAME` under **Project → Settings → Environment Variables** and redeploy.

## Privacy note

The claim URL is included in the site's JavaScript, so **anyone with the site link can find it**. Share the site link only with the recipient. The page has a `noindex` tag so search engines don't list it.

## Accessibility & fallbacks

- When `prefers-reduced-motion` is on, the snow, confetti, sparkles and gift-opening effects are turned off. The reveal goes straight to the message.
- Everything works with the keyboard, focus rings are visible, and screen changes are announced.
- Fonts fall back to Georgia and system fonts if Google Fonts can't load.
