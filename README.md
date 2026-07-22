# SponsorSlot MVP

Self-serve ad booking calendar for newsletter operators.

## Run locally

```bash
cd /Users/mollywang/product-ideas-builds/sponsorslot-mvp
npm install
npm run dev -- --port 5179
```

Open: http://127.0.0.1:5179/

## Build

```bash
npm run build
```

## MVP functionality

- Creator config page for newsletter name, audience profile, payment link placeholder, ad specs, sponsorship types, pricing, and sample available slots.
- Public sponsor booking page with slot/date selection, sponsor/contact fields, campaign URL, assets URL, notes, and payment instructions/CTA.
- Creator dashboard with booking list, pending asset status, booked revenue, open slots, submitted assets, and calendar-like inventory.
- Automated confirmation email copy generated from the latest booking and creator configuration.
- No external payment processing; Stripe/payment link is a configurable placeholder.

## Placeholder pricing

- Starter: $19/month
- Pro: $49/month
- Transaction fee: 3–5%
