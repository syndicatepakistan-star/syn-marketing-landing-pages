# Landing Pages of Marketing

Separate Vite + React + Tailwind project for Syndicate marketing landings.
Keeps funnels/domains independent from `Frontend-Dashboard`.

## Why separate?

- Ship each offer on its own domain/subdomain without touching production app code
- Faster pages (no dashboard auth/Stripe/cart weight)
- Same copy/pricing/module lists as the main vault catalogs, copied into `src/data/`

## First landing

- **AI Content Automation** → `/ai-content-automation`
- Checkout CTA → `https://the-syndicate.com/programs?slug=ai-content-automation#syndicate-elite-offers`

## Run

```bash
cd "Landing Pages of Marketing"
npm install
npm run dev
```

Open http://localhost:5174/ai-content-automation

## Add another landing later

1. Copy data from `Frontend-Dashboard` catalogs into `src/data/<pack>.ts`
2. Add `src/landings/<pack>/…`
3. Register the route in `src/App.tsx`

## Hologram business card

`public/card/` is a standalone page at https://thesyndicatecreators.org/card. It shares no code with the landings.
The printed NFC card and QR code point at this address, so it must never move.

- Name, links, phone and email: `public/card/card.js`, then `npm run card:contact` to rebuild the saved contact
- NFC writing helper: `/card/setup.html`
