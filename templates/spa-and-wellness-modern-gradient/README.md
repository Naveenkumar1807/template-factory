# Spa & Wellness — Modern Gradient (Next.js Template)

A calm-luxury, mobile-first Next.js (App Router) + TypeScript + Tailwind CSS website template built for spas, Ayurvedic sanctuaries, and holistic wellness studios in India.

## Highlights

- **Single-file configuration (`site.config.ts`)**: Edit all brand details, treatments, INR pricing, packages, gift voucher options, colours, WhatsApp number, and Google Maps embed URL in one place.
- **Editorial Magazine + Modern Gradient Design**: Warm Deccan Travertine & Terracotta Clay palette, `Instrument Serif` + `Manrope` + `IBM Plex Mono` typography, luminous aurora washes, and smooth Dark & Light mode.
- **Interactive Treatment Slider**: Category filters (`All`, `Ayurvedic`, `Bodywork`, `Facial Rituals`, `Hydrotherapy`), keyboard arrow navigation, and per-ritual WhatsApp booking links.
- **Interactive Package Ledger & Spotlight**: Selectable multi-hour immersions with transparent INR savings badges and a sticky detail dossier.
- **Live Gift Voucher Configurator**: Interactive INR denomination & occasion selector with a real-time privilege card preview and WhatsApp order message generator.
- **Local & Indian Market Ready**: INR (`₹`) formatting, WhatsApp concierge integration, and responsive Google Maps embed.

## Quick Start

```bash
cd source-code
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables (`NEXT_PUBLIC_SITE_URL`)

Metadata (`metadataBase`, Open Graph URL, and absolute `og:image` / Twitter image URLs) reads the site domain from `NEXT_PUBLIC_SITE_URL`, falling back to `https://spa-demo-kappa.vercel.app` when unset.

When deploying to Vercel, Netlify, or your own domain, set:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

Before going live, also update the placeholder phone/WhatsApp numbers (`+91 00000 00000` / `910000000000`) in `source-code/site.config.ts` with your own business number.

For full customization and deployment instructions (Vercel & Netlify), read [documentation/SETUP.md](./documentation/SETUP.md).
