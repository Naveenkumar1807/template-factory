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

All editable content lives in `source-code/site.config.ts`:

- **Brand & Location (`brand`)**: Update `name`, `shortName`, `established`, `locationLabel`, and `tagline`.
- **Palette & Dark/Light Mode (`theme`)**: Adjust hex tokens under `theme.light` (Mewar Lime Plaster default) and `theme.dark` (Lantern Night dark mode), or set `defaultMode` to `"dark"`.
- **SEO & Open Graph (`seo`)**: Set your production `siteUrl`, `title`, `description`, `keywords`, `priceRange`, and `ogImage`.
- **Navigation & Hero (`navigation`, `hero`, `trust`)**: Configure the 5 header links, primary CTA label, hero headline, lead sub-line, courtyard photograph, and 4 trust-strip credentials.
- **Suites & Dossier Modal (`rooms`)**: Add, edit, or reorder rooms/suites with `ratePerNightInr`, `weekendRateInr`, `areaSqFt`, `occupancy`, `bedType`, `dossierNote`, highlights, amenities, and wing categories.
- **Heritage Story (`story`)**: Edit the 4 numbered chapters (`01`–`04`) paired with the sticky editorial image and resident host quote.
- **Gallery (`gallery`)**: Manage archive photos and filter categories (`Courtyard`, `Suites`, `Dining`, `Architecture`).
- **Guest Reviews (`testimonials`)**: Add or edit guest quotes, suite names, stay seasons, and ratings for the interactive slider.
- **Tariffs & Packages (`pricing`)**: Customize the 3 packages (`Courtyard Chamber`, `Jharokha Suite`, `Family Haveli Wing`) with both weekday and weekend-retreat INR rates.
- **FAQs (`faqs`)**: Add or update questions and answers in the accessible accordion.
- **Availability Enquiry, WhatsApp & Google Maps (`enquiry`, `contact`, `footer`)**:
  - `whatsappNumber`: Country code + digits only (e.g. `919829011442` for India).
  - `googleMapsEmbedUrl`: Paste your Google Maps Share -> Embed a map `src` URL.

## 3. Replacing Images

The template includes six photorealistic `.jpg` property photographs inside `source-code/public/images/`:
- `hero-homestay.jpg`
- `courtyard-dining.jpg`
- `morning-lounge.jpg`
- `alibaug-villa.jpg`
- `bandra-duplex.jpg`
- `malabar-residence.jpg`

To replace them with your own photographs:
1. Place high-resolution `.jpg`, `.webp`, or `.png` files inside `source-code/public/images/`.
2. Update the `image` and `ogImage` paths in `source-code/site.config.ts`.
3. No external image domain configuration is required because all images load locally from `public/`.

## 4. Customising Fonts

Typography uses **Newsreader** (display) and **Manrope** (body & tabular UI) imported in `source-code/app/globals.css` and mapped to `--font-display` and `--font-sans` in `source-code/app/layout.tsx` and `source-code/tailwind.config.ts`. To swap fonts, update the Google Fonts `@import` in `globals.css` and the font-family strings in `layout.tsx`.

## 5. Deploying to Vercel

1. Push `source-code/` (or select `source-code` as the **Root Directory**) in a Git repository.
2. Import the project in [Vercel](https://vercel.com) — framework preset **Next.js** is detected automatically.
3. No environment variables or API keys are required.
4. Click **Deploy**.

## 6. Deploying to Netlify

1. Connect your repository in [Netlify](https://www.netlify.com).
2. Set **Base directory** to `source-code`, **Build command** to `npm run build`, and **Publish directory** to `.next`.
3. Click **Deploy site**.
