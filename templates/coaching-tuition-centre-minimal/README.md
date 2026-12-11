# Sankalp Study Circle — Coaching & Tuition Centre Website Template

A minimal, editorial Next.js + TypeScript + Tailwind CSS template designed specifically for Indian coaching institutes, JEE/NEET academies, CBSE tuition centres, and Olympiad study studios.

## Highlights
- **Single-file customisation:** All copy, INR course fees, batch timings, topper scores, faculty profiles, colours, Google Maps embed URL, and WhatsApp number live in `source-code/site.config.ts`.
- **Minimal Bento Architecture:** Asymmetric hairline-ruled bento hero & course cards paired with a filterable batch timetable ledger and split demo-class booking + campus map bench.
- **Light & Dark Study Modes:** Chalkboard Slate (dark) and Shantiniketan Paper (light) themes persisted in `localStorage` with zero flash on load.
- **Interactive Admissions Flow:** Course filter tabs, shift-filterable batch table, year-switched topper honour roll, and a demo-class sign-up form with one-click WhatsApp dispatch.

## Quick Start

```bash
cd source-code
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Commands

```bash
cd source-code
npm run lint
npx tsc --noEmit
npm run build
```

## Customisation & Deployment
See [documentation/SETUP.md](./documentation/SETUP.md) for step-by-step instructions on editing `site.config.ts`, replacing images in `public/images/`, and deploying to Vercel or Netlify.

## Licence
Licensed for unlimited personal and client end-product websites. See [LICENSE](./LICENSE) and [ASSETS.md](./ASSETS.md).
