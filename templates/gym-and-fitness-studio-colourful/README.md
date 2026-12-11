# PaceLab Athletic — Gym & Fitness Studio Template (Next.js + Tailwind CSS)

A vibrant, asymmetric Swiss-grid website template crafted for boutique gyms, strength & conditioning studios, CrossFit boxes, and athletic clubs across India.

## Quick Start

1. Open the Next.js project folder:
   ```bash
   cd source-code
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customising Everything in One File

All text, brand colours (both Light and Dark modes), class schedules, coach profiles, INR membership pricing, BMI recommendations, WhatsApp numbers, and Google Maps embed URLs live in:

- `source-code/site.config.ts`

To swap studio photography or coach portraits, replace the files inside `source-code/public/images/` (or update their paths in `site.config.ts`).

## Quality Scripts

```bash
npm run lint          # ESLint check
npx tsc --noEmit      # TypeScript strict type check
npm run build         # Production static build
```

For full setup, customisation, and deployment steps, see [documentation/SETUP.md](documentation/SETUP.md).
