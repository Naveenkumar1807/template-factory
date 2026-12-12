# Setup, Customisation & Deployment Guide

## 1. Prerequisites
- Node.js 20 LTS or newer
- npm 10+

## 2. Local Installation
```bash
cd source-code
npm install
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000).

To verify linting, TypeScript types, and a production build:
```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 3. Customising Content, Prices & Contact Details
Everything lives in **`source-code/site.config.ts`**:
- **Brand & Coordinates**: Update `siteConfig.brand` (`name`, `tagline`, `coordinatesLabel`, `established`).
- **Destinations**: Edit `siteConfig.destinations` to change regions, descriptions, best season, elevation/climate, starting INR prices (`startingPriceInr`), and highlights.
- **Tour Packages & Itineraries**: Edit `siteConfig.packages` to update durations, waypoints, `pricePerPersonInr`, `inclusions`, `exclusions`, `stayNote`, and the day-by-day `itinerary` array.
- **WhatsApp & Office Studio**: Edit `siteConfig.contact.whatsappNumber` (country code + digits without `+`, e.g. `919822014890`), `whatsappDefaultMessage`, address lines, and `mapEmbedUrl` (paste your Google Maps Share -> Embed HTML `src` URL).
- **SEO**: Edit `siteConfig.seo` (`title`, `description`, `keywords`, `siteUrl`).

## 4. Customising Colours & Fonts
- **Colours**: Update hex values inside `siteConfig.colors.light` and `siteConfig.colors.dark` in `source-code/site.config.ts`. `ThemeProvider.tsx` automatically maps them to CSS variables on load and toggle.
- **Fonts**: Update the Google Fonts `@import` URL and `--font-display` / `--font-sans` / `--font-mono` definitions in `source-code/app/globals.css`.

## 5. Replacing Postcard Artwork with Your Own Photos
1. Add your `.jpg`, `.webp`, or `.png` travel photographs into `source-code/public/images/`.
2. Update the `image` and `imageAlt` fields in `source-code/site.config.ts` (for example `image: "/images/spiti-photo.webp"`).

## 6. Deploying to Vercel or Netlify

### Vercel (Recommended)
1. Push the `source-code/` folder to a GitHub/GitLab/Bitbucket repository (or import with Vercel CLI `npx vercel`).
2. Set the **Root Directory** to `source-code` if deploying from the template root, or deploy directly from inside `source-code/`.
3. Framework preset: **Next.js** (no environment variables required).
4. Click **Deploy**.

### Netlify
1. Connect your repository in Netlify and set **Base directory** to `source-code`.
2. Build command: `npm run build`
3. Publish directory: `.next` (with Netlify's Next.js Runtime enabled automatically).
