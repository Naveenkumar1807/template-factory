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
Every visible string, INR price range, doctor bio, clinic session timing, Google Maps URL, WhatsApp number, and colour token lives inside `source-code/site.config.ts`:

1. **Brand & SEO:** Update `siteConfig.seo` (`title`, `description`, `siteUrl`, `ogImage`) and `siteConfig.brand`.
2. **Colours (Morning & Evening Themes):** Edit `siteConfig.theme.light` and `siteConfig.theme.dark` hex values (`canvas`, `surface`, `card`, `ink`, `muted`, `border`, `teal`, `coral`, `amber`, `cobalt`).
3. **Treatments & INR Pricing:** Update `siteConfig.treatments.items` to match your clinic procedures, durations, and `₹` fee ranges.
4. **Doctors:** Edit `siteConfig.doctors.list` with each specialist's name, MDS/BDS qualification, DCI/State Dental Council registration number, languages, and consultation hours.
5. **WhatsApp Integration:** Set `siteConfig.whatsapp.number` to your digits-only number including country code (e.g., `"919845041289"`).
6. **Google Maps Embed:** Replace `siteConfig.clinic.mapEmbedUrl` with your Google Maps embed URL (`https://www.google.com/maps?q=YOUR+CLINIC+ADDRESS&output=embed` or the `src` from Google Maps -> Share -> Embed a map).
7. **Clinic Images:** Drop `.jpg`, `.png`, `.webp`, or `.svg` files into `source-code/public/images/` and point `hero.image`, `standards.items[].image`, and `doctors.list[].avatar` to them.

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
