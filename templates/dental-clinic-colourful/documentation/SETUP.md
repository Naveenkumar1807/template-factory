# Setup, Customisation & Deployment Guide

## 1. Prerequisites
- **Node.js 18.18+** (or Node 20/22 LTS) and **npm 9+**

## 2. Local Installation
```bash
cd source-code
npm install
npm run dev
```
Visit `http://localhost:3000`.

## 3. Customising `site.config.ts`
Every visible string, INR fee, care plan, doctor bio, clinic session timing, Google Maps URL, WhatsApp number, and colour token lives inside `source-code/site.config.ts`:

1. **Brand & SEO:** Update `siteConfig.seo` (`title`, `description`, `siteUrl`, `ogImage`) and `siteConfig.brand`.
2. **Colours (Morning & Evening Themes):** Edit `siteConfig.theme.light` and `siteConfig.theme.dark` tokens (`canvas`, `surface`, `card`, `ink`, `muted`, `border`, `accent`, `accentHover`, `accentInk`, `accentSoft`).
3. **Treatments & INR Pricing:** Update `siteConfig.treatments.items` and `siteConfig.pricing.plans` (`individual` and `family` tiers) to match your clinic procedures and `₹` packages.
4. **Doctors:** Edit `siteConfig.doctors.list` with each specialist's initials, name, MDS/BDS qualification, DCI/State Dental Council registration number, languages, and consultation hours.
5. **Studio Gallery:** Replace `siteConfig.gallery.items` photos and captions to highlight your clinic suites and equipment.
6. **WhatsApp Integration:** Set `siteConfig.whatsapp.number` to your digits-only number including country code (e.g., `"919845041289"`).
7. **Google Maps Embed:** Replace `siteConfig.clinic.mapEmbedUrl` with your Google Maps embed URL (`https://www.google.com/maps?q=YOUR+CLINIC+ADDRESS&output=embed` or the `src` from Google Maps -> Share -> Embed a map).
8. **Clinic Images:** Drop `.jpg`, `.png`, or `.webp` files into `source-code/public/images/` and point `hero.image`, `treatments.items[].image`, and `gallery.items[].image` to them.

## 4. Production Verification
Before deploying, verify there are zero lint, TypeScript, or build errors:
```bash
cd source-code
npm run lint
npx tsc --noEmit
npm run build
```

## 5. Deploying to Vercel or Netlify
- **Vercel:** Connect your repository or run `npx vercel` inside `source-code/`. Framework preset: **Next.js**. Build command: `npm run build`. No environment variables are required.
- **Netlify:** Set base directory to `source-code`, build command to `npm run build`, and install the Netlify Next.js Runtime plugin (default on Netlify for Next.js App Router).
