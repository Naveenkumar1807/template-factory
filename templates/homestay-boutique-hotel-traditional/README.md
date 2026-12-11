# Aangan Haveli — Heritage Homestay & Boutique Hotel Template

A traditional, story-driven Next.js website template designed for Indian heritage homestays, boutique havelis, estate bungalows, and family-run retreats.

## Quick Start

1. Navigate to the source code folder:
   ```bash
   cd source-code
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customising Content

All copy, room tariffs in INR, palette colours (Light & Dark modes), WhatsApp concierge number, Google Maps embed URL, and SEO metadata live inside **`source-code/site.config.ts`**.

To use your own photography, drop `.jpg`, `.png`, or `.webp` files into `source-code/public/images/` and update the image paths in `site.config.ts`.

## Production Check & Build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

See [documentation/SETUP.md](documentation/SETUP.md) for full deployment instructions (Vercel & Netlify).
