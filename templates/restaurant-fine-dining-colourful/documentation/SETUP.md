# Setup, Customisation & Deployment Guide

## 1. Prerequisites

- **Node.js** `20.x` or `22.x` (LTS recommended)
- **npm** `10.x` or newer

## 2. Fresh Installation

```bash
cd source-code
npm install
npm run dev
```

Visit `http://localhost:3000`. Use the **Daylight / Candlelit** toggle in the top bar to preview both Light and Dark themes.

## 3. Customising Content (`site.config.ts`)

Open `source-code/site.config.ts`:

- **Brand & SEO (`brand`, `seo`)**: Update restaurant name, tagline, city, meta description, and Open Graph image path.
- **Colour Palette (`theme.light` & `theme.dark`)**: Adjust background surfaces, text ink, and the unified accent tokens (`accent`, `accentHover`, `accentSoft`, `dietaryVeg`).
- **Hero Video or Cinema Reel (`hero`)**:
  - **Self-hosted MP4/WebM Video**: Place your muted looping MP4 in `source-code/public/videos/hero.mp4` and set `hero.videoSrc: "/videos/hero.mp4"`.
  - **Built-in Culinary Cinema Reel**: Leave `hero.videoSrc: ""` to run the interactive 3-scene Ken Burns motion reel (`hero.scenes`) out of the box.
- **Awards & Ratings (`trustStrip`)**: Edit recognition metrics, publication names, and rating summaries.
- **Chef's Specials (`chefsSpecials`)**: Update dishes, region labels, spice levels (`1`–`3`), Veg/Non-Veg markers, pairing notes, INR prices, and image paths.
- **Veg, Non-Veg & Tasting Menu (`menuItems`, `menuSection.tastingMenu`)**: Add or edit dishes across `Small Plates`, `Wood-Fire & Tandoor`, `Regional Mains`, and `Desserts & Elixirs`, plus the 7-Course Tasting progression.
- **Craft Process, Gallery, Testimonials, Pricing & FAQ**: Edit `processSection`, `gallerySection`, `testimonialsSection`, `pricingSection`, and `faqSection`.
- **Table Reservations (`reservation`)**: Edit `timeSlots`, `partySizes`, `seatingZones`, and `dietaryOptions`. Submitted bookings validate inputs, show a toast confirmation, and generate a pre-filled WhatsApp message.
- **WhatsApp & Google Maps (`contact`)**:
  - Set `contact.whatsapp.number` (digits with country code, e.g. `919845012345`).
  - Set `contact.maps.embedUrl` to your Google Maps *Share -> Embed a map* URL.

## 4. Replacing Images

Place your own photographs inside `source-code/public/images/` and update the matching paths in `source-code/site.config.ts`. Keep hero photos around `1280×720` (`16:9`) and special dish cards around `1200×900` (`4:3`).

## 5. Deploying to Vercel

1. Push the `source-code/` folder (or upload it) to a Git repository, or install the Vercel CLI (`npm i -g vercel`).
2. Set the **Root Directory** to `source-code` if importing the full template package.
3. Framework preset: **Next.js** (Build command: `npm run build`, Output: `.next`).
4. No environment variables or `.env` files are required.

## 6. Deploying to Netlify

1. Connect your repository in Netlify and set **Base directory** to `source-code`.
2. Build command: `npm run build`.
3. Publish directory: `.next` (using Netlify's Next.js runtime).
