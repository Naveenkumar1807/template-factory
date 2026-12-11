# Zaffran & Clay — Restaurant & Fine Dining Template (`1.0.0`)

A colourful, high-craft Next.js (App Router), TypeScript, and Tailwind CSS website template built for modern Indian restaurants, coastal kitchens, chef's tasting rooms, and hospitality studios.

## Quick Start

1. Open the `source-code/` folder:
   ```bash
   cd source-code
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
   *(Or `npm ci` if using the included `package-lock.json`.)*
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Check & Build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Customising Your Restaurant

Every visible piece of content—brand name, hero video/cinema reel scenes, Chef's Specials, Veg / Non-Veg menu items, INR prices, theme colour tokens, WhatsApp number, reservation time slots, Google Maps embed URL, and SEO tags—lives in a single file:

- `source-code/site.config.ts`

Replace photographs in `source-code/public/images/` (and optionally drop your own `.mp4` hero reel into `source-code/public/videos/` and set `hero.videoSrc` in `site.config.ts`).

See [documentation/SETUP.md](documentation/SETUP.md) for full deployment instructions for Vercel and Netlify.
