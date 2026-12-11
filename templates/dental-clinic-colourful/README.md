# Kiran Smile Studio — Dental & Clinic Website Template

A bright, editorial-grade Next.js + TypeScript + Tailwind CSS template crafted for multi-specialty dental studios, orthodontists, paediatric dentists, and family clinics across India.

## Quick Start (Fresh Install)

1. Navigate into `source-code/`:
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

## Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Customising Everything in One File

Edit `source-code/site.config.ts` to update:
- Brand name, tagline, registration number, and SEO metadata
- Morning (Light) and Evening (Dark) clinic colour palettes
- Treatment categories, durations, and transparent INR fee ranges
- Doctor profiles (MDS qualifications, DCI numbers, languages, availability)
- Clinic timings, Koramangala/city address, parking notes, and Google Maps embed URL
- WhatsApp phone number and pre-filled booking message

Replace images in `source-code/public/images/` with your own clinic photography and update the corresponding paths in `site.config.ts`.

## Documentation

- [Setup & Deployment Guide](documentation/SETUP.md)
- [Assets & Licensing](ASSETS.md)
- [Buyer License](LICENSE)
- [Changelog](CHANGELOG.md)
