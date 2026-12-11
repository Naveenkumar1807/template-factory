# Tarasha Atelier — Dark Editorial Jewellery Store Template

A dark-first editorial Next.js 15 + TypeScript + Tailwind CSS template crafted for Indian fine jewellery houses, bridal polki studios, and bespoke gold & solitaire boutiques.

## Quick Start (Fresh Install)

1. Open the `source-code` directory:
   ```bash
   cd source-code
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality & Production Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Customising Your Store

All text, prices in INR, WhatsApp phone numbers, Google Maps embeds, theme colours, collection items, lookbook chapters, and festive offers are controlled from a single file:

- `source-code/site.config.ts`
- `source-code/public/images/` (replace the bundled `.jpg` photography with your own studio shots using the same filenames or update paths in `site.config.ts`)

See [documentation/SETUP.md](./documentation/SETUP.md) for full deployment instructions (Vercel & Netlify).
