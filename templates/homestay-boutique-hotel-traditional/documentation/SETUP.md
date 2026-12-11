# Setup, Customisation & Deployment Guide

## 1. Local Installation

Requirements: **Node.js 20+** and **npm 10+**.

```bash
cd source-code
npm install
npm run dev
```

Visit `http://localhost:3000` to preview the site locally.

## 2. Editing `site.config.ts`

Every editable piece of content lives in `source-code/site.config.ts`:

- **Brand & Location (`brand`)**: Change `name`, `shortName`, `monogram`, `established`, `locationLabel`, and `tagline`.
- **Palette & Dark/Light Mode (`theme`)**: Adjust hex tokens under `theme.light` (default courtyard theme) and `theme.dark` (evening lantern theme), or set `defaultMode` to `"dark"`.
- **SEO & Open Graph (`seo`)**: Set your production `siteUrl`, `title`, `description`, `keywords`, `priceRange`, and `ogImage`.
- **Hero & Heritage Story (`hero`, `story`)**: Update the headline, lead paragraph, architectural caption, resident hosts quote, and the three sticky story chapters.
- **Rooms & Tariffs (`rooms`)**: Add, edit, or reorder rooms/suites with `ratePerNightInr`, square footage, bed type, highlights, and wing categories.
- **Amenities (`amenities`)**: Grouped into 3 columns (`Hospitality & Kitchen`, `Courtyard & Wellness`, `Experiences & Transfers`). Supported Lucide icon keys in `components/AmenitiesLedger.tsx`: `Utensils`, `Coffee`, `Flame`, `ShieldCheck`, `Waves`, `BookOpen`, `Wifi`, `Wind`, `Compass`, `Car`, `Sparkles`, `Clock`.
- **Gallery (`gallery`)**: Manage archive plates and categories (`Architecture`, `Suites`, `Courtyard`, `Dining`).
- **Availability Enquiry (`enquiry`)**: Configure meal plans (`Bed & Breakfast`, `Half-Board`) with nightly surcharges, seasonal policies, and house rules.
- **WhatsApp & Google Maps (`contact`)**:
  - `whatsappNumber`: Country code + digits only (e.g. `919829011442` for India).
  - `googleMapsEmbedUrl`: Paste your Google Maps Share -> Embed a map `src` URL.

## 3. Replacing Images

The template includes six original architectural SVG plates inside `source-code/public/images/`. To replace them with real property photographs:

1. Place high-resolution `.jpg`, `.webp`, or `.png` files inside `source-code/public/images/`.
2. Update the `image` and `ogImage` fields in `source-code/site.config.ts` to match your filenames.
3. No Next.js domain whitelist setup is needed because images are served locally from `public/`.

## 4. Deploying to Vercel

1. Push `source-code/` (or select `source-code` as the **Root Directory**) in a Git repository.
2. Import the project in [Vercel](https://vercel.com) — framework preset **Next.js** is detected automatically.
3. No environment variables or API keys are required.
4. Click **Deploy**.

## 5. Deploying to Netlify

1. Connect your repository in [Netlify](https://www.netlify.com).
2. Set **Base directory** to `source-code`, **Build command** to `npm run build`, and **Publish directory** to `.next` (with the official `@netlify/plugin-nextjs` runtime enabled automatically).
3. Click **Deploy site**.
