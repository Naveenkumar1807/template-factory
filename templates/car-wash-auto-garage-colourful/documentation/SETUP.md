# Setup & Customisation Guide — Car Wash / Auto Garage (`car-wash-auto-garage-colourful`)

## 1. Prerequisites
- **Node.js** 18.18+ or 20+ (recommended)
- **npm** 9+ (bundled with Node.js)

## 2. Quick Local Install
```bash
cd source-code
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 3. Customising Your Business Details (`site.config.ts`)
You only need to edit **`source-code/site.config.ts`** and replace files in **`source-code/public/images/`**.

Inside `site.config.ts`, update:
- **`brand`** — Workshop name, short mark, city, area, and GST display note.
- **`theme`** — Light (`Studio Alabaster`) and Dark (`Deep Asphalt`) colour hex tokens (`canvas`, `surface`, `card`, `textPrimary`, `textMuted`, `border`, and `accentPrimary` Corsa Coral).
- **`contact`** — Phone number, WhatsApp number (international format without `+`, e.g. `919845074210`), email, address, hours, social handles, and Google Maps embed URL.
- **`hero` & `trustStrip` & `marquee`** — Headline, subheadline, CTAs, single-row studio trust credentials, and scrolling marquee items.
- **`packages` & `process`** — Your 4 detailing/mechanical packages (with per-vehicle-segment INR pricing and `.jpg` imagery) and 4 numbered bay process steps.
- **`beforeAfter`** — Interactive Before/After transformation cases and the 5-photo rounded studio gallery for the keyboard-accessible lightbox.
- **`reviews`** — Customer testimonials shown in the interactive testimonials slider.
- **`priceList`** — Vehicle segments (`Hatchback`, `Sedan`, `Compact SUV / MPV`, `Full SUV / Luxury`, `Two-Wheeler`) and exact INR pricing rows.
- **`faq` & `booking`** — Common workshop FAQs, available bay time windows, spots remaining, and pickup radius note.

## 4. Replacing Images
Drop your own `.jpg`, `.png`, or `.webp` photos into `source-code/public/images/`:
- `hero-foam-bay.jpg`
- `before-mud-suv.jpg`
- `after-ceramic-suv.jpg`
- `before-hatch-dusty.jpg`
- `garage-service-bay.jpg`

If you rename any file, update its path in `site.config.ts`.

## 5. Production Build & Verification
```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## 6. Deploying to Vercel or Netlify
- **Vercel:** Import the `source-code` folder as a Next.js project (`npm run build`, output `.next`). Zero environment variables are required.
- **Netlify:** Connect your repository, set Base directory to `source-code`, Build command to `npm run build`, and install the Essential Next.js plugin (auto-detected by Netlify).
