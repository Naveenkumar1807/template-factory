# Vastu & Form Realty — Dark Architectural Real Estate Template (`real-estate-agent-dark`)

A production-ready Next.js (App Router), TypeScript, and Tailwind CSS template designed for Indian real estate brokerages, boutique luxury property advisors, and RERA-registered mandates.

## Quick Start (Fresh Install)

1. Navigate to `source-code/`:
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

## Customising Everything in One File

All brand details, dark/light colour tokens, MahaRERA IDs, property mandates, micro-market carpet rates, EMI calculator defaults, WhatsApp number/message, and Google Maps embed URL live in:

- `source-code/site.config.ts`

Replace sample images inside `source-code/public/images/` and update their filenames in `site.config.ts`.

## Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Further Documentation

- [documentation/SETUP.md](documentation/SETUP.md) — Detailed customisation & deployment guide (Vercel / Netlify)
- [documentation/gumroad-description.md](documentation/gumroad-description.md) — Product listing copy
- [ASSETS.md](ASSETS.md) — Fonts, packages, and bundled image licensing
- [LICENSE](LICENSE) — Buyer licence terms
