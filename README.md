# FinelyBD website

A responsive React/Vite website for FinelyBD, focused exclusively on four individual AI agents: Support, Sales, Accounting, and Supply Chain Management. The home, agent catalog, leadership, contact, portal, mobile and payment pages share one visual system.

## Current offer

The shared agent catalog is in `client/src/data/serviceCatalog.ts`; `client/src/data/pricing.ts` derives the public price list from it. All prices, bundles and features are explicitly proposed / early-access:

- Support Agent: $49/month.
- Sales Agent: $99/month.
- Accounting Agent: $79/month in the offer stack, not standalone in the US run.
- Supply Chain Management Agent: $500–$800/month, depending on volume.

The proposed Supply Chain Launch Promotion includes Sales Agent and Accounting Agent at no extra subscription fee. QuickBooks, Xero and Stripe are roadmap integrations and are not presented as live.

The leadership list in `client/src/data/brand.ts` contains only Jannatul Nawim (Chairman), S M Mohidul Islam (MD & CEO), Md Asaduzzaman Khan (Director and Company Secretary), Abdul Kader Khan (Director), and Umme Mazrin Nabiha (Director).

## Development

Use Node 22 and the pinned pnpm 10.18.0 package manager:

```sh
pnpm install --frozen-lockfile
pnpm dev:static
```

The demo listens on port 3000. `pnpm check` checks TypeScript; `pnpm test` runs Vitest; `pnpm build:static` creates static files in `dist/public`.

The frontend is in `client/src`. Shared assets and leadership information are in `client/src/data/brand.ts`, navigation/footer in `client/src/components/SiteLayout.tsx`, home in `client/src/pages/Home.tsx`, agent pages in `client/src/pages/ServicePages.tsx`, and supporting pages in `client/src/pages/SupportingPages.tsx`. The starter backend is unused; the public site requires no database.

## Forms and payments

The contact form prepares an unsent draft unless `VITE_NETLIFY_FORMS=true` enables Netlify form submission. It does not collect portal passwords or process payments. A successful Netlify response means submission acceptance, not verified email delivery.

Personal MFS, invoice-based cards and JPMorgan Chase are retained. Local banks and other methods are disabled. `VITE_PAYMENT_SECRETS` contains only PUBLIC recipient data after filtering through `build-support/paymentRecipients.ts`. Never put PINs, passwords, CVV, OTPs or API credentials in frontend configuration. QR payloads are readable recipient text, not verified payment-gateway QR codes. This site does not automatically verify payments.

## GitHub / Netlify

Repository: `SMMOHIDULISLAM/FINELY`. The Netlify project `finelybd` is connected to `main` with automatic publishing. `netlify.toml` builds to `dist/public` with the pinned package manager. `VITE_PORTABLE_ASSETS=true` selects committed `/assets/` copies rather than Manus storage.

Legacy routes `/index.html`, `/contact.html`, `/login.html`, `/mobile-app.html`, and `/payments.html` remain supported. The former Prompt House route and all unrelated service categories are no longer linked or routed by the public app.
