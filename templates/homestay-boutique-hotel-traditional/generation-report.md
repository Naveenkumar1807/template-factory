# Generation Report — Aangan Haveli (Homestay / Boutique Hotel — Traditional)

- **Product ID:** `P014`
- **Template Name:** Aangan Haveli — Heritage Homestay & Boutique Hotel
- **Slug:** `homestay-boutique-hotel-traditional`
- **Category:** Travel & Stay
- **Design Style:** Traditional (`Mewar Lime Plaster, Jodhpur Indigo & Aged Burma Teak` + `split-screen storytelling` layout, `Newsreader` / `Manrope` / `IBM Plex Mono`, `sticky storytelling` signature interaction)
- **Target Market:** India (INR pricing, Udaipur / Rajasthan heritage context)

## 1. Implementation Plan & Built Files

### Architecture & File Structure
- `source-code/site.config.ts` — Single source of truth for all brand details, colour tokens (`theme.light` & `theme.dark`), typography variables, navigation, hero copy, sticky heritage story chapters, room/suite catalogue with INR tariffs, grouped amenities ledger, curated gallery plates, meal plans, seasonal policies, Google Maps embed, WhatsApp concierge settings, and SEO metadata.
- `source-code/app/layout.tsx` — Root layout configuring SEO & Open Graph tags, Schema.org `LodgingBusiness` JSON-LD, FOUC-free Light/Dark mode script (`aangan-theme`), and CSS variable injection from `site.config.ts`.
- `source-code/app/globals.css` — Google Fonts stylesheet import (`Newsreader`, `Manrope`, `IBM Plex Mono`), Tailwind CSS layers, chuna-plaster texture helper, and light/dark CSS variables.
- `source-code/app/page.tsx` & `source-code/components/HomestayExperience.tsx` — Main page coordinator linking selected suite state between `RoomsShowcase` and `AvailabilitySection`.
- `source-code/components/Header.tsx` — Sticky navigation bar with Devanagari monogram (`आ`), Light (`Sunlit Courtyard`) / Dark (`Lantern Jharokha`) mode toggle, primary CTA, and responsive mobile drawer.
- `source-code/components/HeroSplit.tsx` — Asymmetric 42% / 58% split-screen storytelling hero (no pill eyebrow badge, no stats row, no rounded hero card) with full-bleed courtyard plate and vertical architectural note.
- `source-code/components/StoryChapters.tsx` — Sticky left-rail narrative (`IntersectionObserver` chapter tracking + clickable chapter tabs) paired with scrolling right-column haveli vignettes.
- `source-code/components/RoomsShowcase.tsx` — Wing category filter tabs (`All`, `Courtyard Rooms`, `Jharokha Suites`, `Family Haveli`), wide asymmetric featured suite spread, secondary 2-column ledger, tabular INR/night tariffs, and direct `"Enquire This Room"` pre-selection.
- `source-code/components/AmenitiesLedger.tsx` — Ruled 3-column editorial ledger (`Hospitality & Kitchen`, `Courtyard & Wellness`, `Experiences & Transfers`).
- `source-code/components/GalleryMosaic.tsx` — Category-filtered asymmetric mosaic gallery with keyboard-accessible (`Escape`, `ArrowLeft`, `ArrowRight`) lightbox modal.
- `source-code/components/AvailabilitySection.tsx` — Split-screen booking & location ledger with live nights & INR total calculator (including 10% 4+ night direct stay discount), meal plan options (`Bed & Breakfast` / `Half-Board`), pre-filled `"Send Enquiry on WhatsApp"` dispatch, house policies, and Google Maps `<iframe>` embed.
- `source-code/components/WhatsAppFab.tsx`, `source-code/components/Footer.tsx`, `source-code/components/whatsapp.ts` — Floating WhatsApp concierge button, footer, and shared formatting utilities.
- `source-code/public/images/` — 6 original architectural SVG plates (`courtyard-hero.svg`, `suite-jharokha.svg`, `suite-courtyard.svg`, `verandah-dining.svg`, `plunge-pavilion.svg`, `kitchen-chai.svg`).
- Documentation & metadata: `README.md`, `documentation/SETUP.md`, `documentation/gumroad-description.md`, `ASSETS.md`, `CHANGELOG.md`, `LICENSE`, `metadata.json`.

## 2. Verification & Build Results

Ran `bash scripts/check.sh homestay-boutique-hotel-traditional`:
- `npm ci`: **PASSED** (`360 packages` installed in 4s)
- `npm run lint`: **PASSED** (`No ESLint warnings or errors`)
- `npx tsc --noEmit`: **PASSED** (0 TypeScript errors)
- `npm run build`: **PASSED** (`/` static prerendered, `22.3 kB` route size, `125 kB` First Load JS)
- Secret scan: **PASSED** (no `.env*` files or credentials detected)

Packaged via `bash scripts/package.sh homestay-boutique-hotel-traditional 1.0.0`:
- Output ZIP: `dist/homestay-boutique-hotel-traditional-v1.0.0.zip`

## 3. Known Limitations & Honest Gaps

1. **Automated Visual Verification & Preview Screenshots Not Captured:** The Next.js production server was started on `http://localhost:3000`, and visual verification across `1280px`, `768px`, and `360px` was delegated to the browser subagent, but access to `localhost:3000` was declined in the browser access prompt (`user_declined_sites: localhost:3000`). Consequently, `preview/cover.png`, `preview/desktop.png`, `preview/tablet.png`, and `preview/mobile.png` were not generated automatically and live browser layout/interactions remain unverified visually.
2. **`21st` MCP Unavailable:** `21st/find` was denied by tool permissions, so all UI sections were custom-authored directly against the Design DNA.
3. **Original SVG Plates Instead of Raster AI Photos:** `image-generator` returned `RESOURCE_EXHAUSTED` (`HTTP 429`) across all 5 requests, so 6 original vector architectural plates were crafted in `public/images/`. Buyers can swap these with `.jpg`/`.webp` photographs in `public/images/` and `site.config.ts`.
4. **Offline Build Font Loading:** `app/globals.css` imports `Newsreader`, `Manrope`, and `IBM Plex Mono` from Google Fonts at runtime so offline sandbox builds succeed without `next/font/google` build-time network errors. Visitors' browsers require internet access for Google Fonts and the Google Maps `<iframe>`.
5. **Client-Side Enquiry Dispatch:** The Availability Enquiry form prepares an enquiry reference and pre-filled `https://wa.me/...` link client-side without backend database persistence or live PMS room inventory sync.
