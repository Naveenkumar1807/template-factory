# Setup, Customisation & Deployment Guide

## 1. Prerequisites
- Node.js 18.18+ (Node 20+ or 22+ recommended)
- npm 9+

## 2. Local Installation
```bash
cd source-code
npm install
npm run dev
```
Visit `http://localhost:3000`.

## 3. Customising Your Studio (`site.config.ts`)
Open `source-code/site.config.ts`. You do not need to edit any React component files for normal branding updates:

1. **Brand & SEO (`brand`, `seo`)**: Set your studio name, city/neighbourhood, `siteUrl`, page title, meta description, and Open Graph image.
2. **Colours & Dark/Light Mode (`theme`)**: Adjust hex values inside `theme.light` and `theme.dark`. Set `defaultMode` to `"light"` or `"dark"`.
3. **Training Systems (`disciplines`)**: Edit your four training zones, durations, calorie ranges, and equipment tags.
4. **Weekly Timetable (`timetable`)**: Add or update class slots for `"MON"` through `"SUN"` with coach names, bay/zone labels, intensity (`1`–`5`), and open spot counts.
5. **Coaching Roster (`coaches`)**: Update `roster` entries, certifications, languages spoken, and mark one coach with `featured: true` for the wide spotlight card.
6. **Membership Tiers (`pricing`)**: Set Monthly, Quarterly, and Annual prices in INR (`₹`) plus Student/Duo discount messaging.
7. **BMI & Target Zone Calculator (`bmi`)**: Customise the coaching advice and recommended splits shown for each BMI bracket.
8. **WhatsApp & Google Maps (`contact`)**:
   - Set `whatsappNumber` in international format (e.g. `"+919845011234"`). Every trial CTA, timetable booking link, and floating WhatsApp button uses this number automatically.
   - Replace `googleMapsEmbedUrl` and `googleMapsDirectionsUrl` with your studio's Google Maps share/embed URL.

## 4. Replacing Images
Replace the 5 images in `source-code/public/images/` while keeping the same filenames—or update the `heroImage`, `zoneImage`, and `image` paths in `site.config.ts`:
- `hero-studio.jpg` (3:4 portrait recommended)
- `studio-zone.jpg` (16:9 landscape recommended)
- `trainer-aarav.jpg`, `trainer-meera.jpg`, `trainer-kabir.jpg` (3:4 portrait recommended)

## 5. Production Check
Run before deploying:
```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 6. Deploying to Vercel or Netlify
- **Vercel**: Import the `source-code` directory as a Next.js project (`npm run build` / default Next.js preset) and click Deploy. No `.env` variables are required.
- **Netlify**: Set Base directory to `source-code`, Build command to `npm run build`, and Publish directory to `.next` (using the Netlify Next.js runtime).
