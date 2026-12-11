# Setup & Customisation Guide

## 1. Prerequisites
- Node.js 18.18+ or 20+ (tested on Node 22)
- npm 9+

## 2. Local Installation
```bash
cd source-code
npm install
npm run dev
```
Visit `http://localhost:3000`.

To verify production readiness before deploying:
```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 3. Customising Your Cloud Kitchen (`site.config.ts`)
Open `source-code/site.config.ts`—every editable detail lives in this single file:

1. **Brand & FSSAI Details**: Edit `siteConfig.brand` (`name`, `monogram`, `subtitle`, `fssaiNumber`, `kitchenStatus`).
2. **Theme Colours (Light & Dark)**: Edit `siteConfig.theme.light` and `siteConfig.theme.dark`. Set `defaultMode` to `"light"` or `"dark"`.
3. **Offers Banner & Promo Codes**:
   - Update `siteConfig.offersBanner.items` for top-bar announcements.
   - Update `siteConfig.promoCodes` to define active coupon codes, minimum order thresholds in INR, and flat or percentage discounts.
4. **Menu Categories & Dishes**:
   - Add or edit items in `siteConfig.dishes`.
   - Set `isVeg: true` for vegetarian items or `isVeg: false` for non-vegetarian items (the FSSAI symbol updates automatically).
   - Place dish images inside `source-code/public/images/` and reference them as `/images/your-dish.jpg`.
5. **WhatsApp Order Number**:
   - Set `siteConfig.contact.whatsappNumber` in international digits-only format without `+` (e.g. `919811045678`).
6. **Swiggy & Zomato Links**:
   - Paste your live restaurant URLs into `siteConfig.partners.swiggy.url` and `siteConfig.partners.zomato.url`.
7. **Google Maps Embed**:
   - Replace `siteConfig.location.googleMapsEmbedUrl` with your Google Maps embed URL (`https://www.google.com/maps?q=YOUR+ADDRESS&output=embed`).
8. **SEO & Domain**:
   - Update `siteConfig.seo.siteUrl`, `title`, and `description` before deploying.

## 4. Deploying to Vercel
1. Push your `source-code/` directory (or repository root with Root Directory set to `source-code`) to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Framework Preset: **Next.js** (auto-detected).
4. Root Directory: `source-code`.
5. Click **Deploy**. No environment variables or database required.

## 5. Deploying to Netlify
1. Connect your repository in [Netlify](https://www.netlify.com/).
2. Set **Base directory** to `source-code`.
3. Build command: `npm run build`.
4. Netlify's Next.js Runtime handles App Router automatically.
