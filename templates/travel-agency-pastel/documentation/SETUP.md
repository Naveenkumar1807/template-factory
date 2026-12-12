# Setup, Customisation & Deployment Guide

## 1. Local Installation

Requirements: **Node.js 18+** and **npm**.

```bash
cd source-code
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

To run verification commands before deploying:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## 2. Customising Text, Itineraries, WhatsApp & Maps

All editable copy lives inside `source-code/site.config.ts`:
- `brand` & `seo` — Agency name, tagline, contact email, phone, Open Graph title/description, and JSON-LD location data.
- `hero` & `trustStrip` — Headline, sub-line, CTA buttons, partner names, and verified metrics.
- `circuitsSection` — Region filters and each circuit's location, duration, season, per-person INR tariff, highlights, inclusions, and day-by-day `itinerary` array.
- `processSection`, `gallerySection`, `testimonialsSection`, `pricingSection`, `faqSection` — All section copy, pricing tiers (`couplePriceInr` and `groupPriceInr`), and accordion items.
- `whatsapp` — Set `number` (country code + digits without `+`, e.g. `919847000142`) and `defaultMessage`.
- `enquirySection.studioLocation` — Update `address`, `hours`, and `mapsEmbedUrl` with your own Google Maps embed link.

---

## 3. Changing Colours & Fonts

### Colours
Edit the CSS custom properties in `source-code/app/globals.css` (`:root` for light mode and `.dark` for dark mode), and mirror those hex values in `site.config.ts` (`colors.light` / `colors.dark`):
- `--color-bg`, `--color-surface`, `--color-card` — Neutral backgrounds
- `--color-ink`, `--color-muted`, `--color-border` — Text & hairline dividers
- `--color-accent`, `--color-accent-ink`, `--color-accent-soft`, `--color-accent-pastel` — Single main pastel accent tokens

### Fonts
Open `source-code/app/layout.tsx` to swap the two `next/font/google` imports (`Bricolage_Grotesque` for display headings and `DM_Sans` for body copy).

---

## 4. Replacing Images

Replace the SVG artworks inside `source-code/public/images/` (`hero-horizon.svg`, `spiti-valley.svg`, `kerala-backwaters.svg`, `hampi-boulders.svg`, `meghalaya-mist.svg`, `ladakh-passes.svg`, `udaipur-courtyard.svg`) with your own JPG/WebP/SVG files and update the corresponding paths in `site.config.ts`.

---

## 5. Deploying to Vercel or Netlify

### Vercel
1. Push `source-code/` to a private Git repository (or import via Vercel CLI).
2. Set the **Root Directory** to `source-code` (if deploying from the template root).
3. Build command: `npm run build` · Output directory: `.next`.

### Netlify
1. Connect your repository in Netlify and set **Base directory** to `source-code`.
2. Build command: `npm run build` · Publish directory: `.next` (with `@netlify/plugin-nextjs`).
