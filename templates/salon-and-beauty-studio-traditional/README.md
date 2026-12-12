# Kesar & Silk — Salon & Beauty Studio (Traditional Edition)

A Next.js 15 (App Router), TypeScript, and Tailwind CSS website template tailored for Indian salons, Ayurvedic skin & hair studios, and bridal makeup ateliers.

## Quick Start (Fresh Install)

1. Open a terminal inside `source-code/`:
   ```bash
   cd source-code
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000).
4. Run production verification checks:
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

## Customisation

- Edit **all** text, INR prices, stylist bios, colours, WhatsApp number, and Google Maps embed URL in [`source-code/site.config.ts`](source-code/site.config.ts).
- Replace the included photorealistic `.jpg` images in `source-code/public/images/` with your own studio photographs and update the filenames in `site.config.ts`.
- Read [`documentation/SETUP.md`](documentation/SETUP.md) for deployment instructions (Vercel / Netlify).

## Requirements

- Node.js 18.18+ (or 20+)
- npm 9+

## License

Personal and unlimited client website use permitted; redistribution or resale of the template itself is prohibited. See [`LICENSE`](LICENSE).
