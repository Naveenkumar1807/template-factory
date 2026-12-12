# Setup & Customisation Guide — Kora Bakehouse Template

Follow these steps to install, customise, and deploy the **Cafe & Bakery (Modern Gradient)** Next.js template.

## 1. Fresh Install

1. Open the `source-code/` directory in your terminal:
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

## 2. Customise Everything in `site.config.ts`

All copy, prices (INR), WhatsApp settings, Google Maps embed, colour palettes, oven schedules, menu items, and Instagram entries live in a single file:

- **`source-code/site.config.ts`**

### What you can edit without touching components:
- `brand` — bakery name, two-letter monogram (`shortMark`), neighbourhood, tagline, and description.
- `seo` — page `<title>`, meta description, canonical URL, Open Graph image, and keywords.
- `theme` — `defaultMode` (`"light"` or `"dark"`), mode button labels, and hex colour tokens for both Morning Oven (light) and Roastery Night (dark) modes.
- `contact` — `whatsappNumber` (with country code, no `+` or spaces, e.g. `"919820411890"`), default WhatsApp greeting, address, opening hours, `googleMapsEmbedUrl`, and `googleMapsDirectionsUrl`.
- `hero` & `marqueeBakes` — hero headline, gradient highlight phrase, hero photography, and scrolling oven-drop marquee items.
- `trustStrip` — single-row roastery badges and guest rating highlights.
- `freshBakesSection` — today's oven pulls with batch status (`"Warm Out of Oven"`, `"Cooling on Rack"`, `"Next Oven Pull"`), tray availability, weight, eggless flags, and prices.
- `menuSection` — categories, INR pricing, photos, dietary tags (`eggless`, `vegan`), and `bestseller` badges.
- `processSection` — four numbered craft steps from fermentation to counter pickup.
- `whatsappOrder` — pickup windows, local delivery fee note, and GST note.
- `gallerySection` — bakehouse photography mosaic with accessible keyboard lightbox and `@handle` link.
- `testimonialsSection` — guest review slider quotes and neighbourhood regulars.
- `pricingSection` — curated pastry boxes and coffee subscriptions with Single Order / Monthly Club INR pricing.
- `faqSection` — expandable FAQ items covering allergens, eggless trays, catering lead times, and delivery.
- `visitAndEnquiry` — final CTA band and catering / custom cake enquiry options.

## 3. Replace Images in `public/images/`

Place your own photographs inside `source-code/public/images/` and update their paths in `site.config.ts`:
- `hero-bakery.jpg`
- `bake-sourdough.jpg`
- `bake-pastry.jpg`
- `menu-tartine.jpg`
- `cafe-interior.jpg`

Recommended dimensions: `1200x900` or `1600x1066` optimised JPEG/WebP under 350 KB for fast mobile loading.

## 4. Production Verification

Before deploying, verify lint, TypeScript types, and production build:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 5. Deploy to Vercel or Netlify

### Deploy on Vercel
1. Push your customised `source-code/` folder to a Git repository (GitHub, GitLab, or Bitbucket), or run `npx vercel` inside `source-code/`.
2. Framework preset: **Next.js**. Root directory: `source-code` (if uploading the full package) or `.` (if uploading `source-code/` directly).
3. No environment variables or `.env` files are required.

### Deploy on Netlify
1. Connect your repository in Netlify or run `npx netlify-cli deploy --prod`.
2. Build command: `npm run build`.
3. Publish directory: `.next` (with Netlify's Next.js runtime enabled automatically).
