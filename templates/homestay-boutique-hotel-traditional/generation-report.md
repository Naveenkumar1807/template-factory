# Generation Report — Aangan Haveli (Homestay / Boutique Hotel — Traditional)

- **Product ID:** `P014`
- **Template Name:** Aangan Haveli — Heritage Homestay & Boutique Hotel
- **Slug:** `homestay-boutique-hotel-traditional`
- **Category:** Travel & Stay
- **Design DNA:** Split-Screen / Heritage Editorial (`Mewar Lime Plaster & Jodhpur Indigo` palette: `#FAF5EB` light / `#14100D` dark, `#1F4E79` / `#6899C8` indigo accent + warm stone neutrals; `Newsreader` + `Manrope` typography — zero `font-mono`; sticky storytelling interaction)
- **Target Market:** India (INR tariffs, Udaipur / Rajasthan heritage context)

## 1. Upgraded 11-Section Architecture & Files

### Single Configuration & Styling
- `source-code/site.config.ts` — Single source of truth for brand details, `theme.light` & `theme.dark` palette tokens, SEO & Open Graph metadata, navigation links, hero copy, trust strip metrics, 5 heritage suites with weekday/weekend INR tariffs and dossier details, 4 sticky story chapters, 6 gallery plates, guest testimonials, pricing packages, FAQs, availability meal plans & policies, WhatsApp concierge settings, Google Maps embed URL, and footer socials.
- `source-code/app/layout.tsx` & `source-code/app/globals.css` — Configures **Newsreader** (`--font-display`) and **Manrope** (`--font-sans`), FOUC-free light/dark mode toggle (`aangan-theme`), Schema.org `LodgingBusiness` JSON-LD, and `prefers-reduced-motion` safeguards.
- `source-code/tailwind.config.ts` & `source-code/next.config.ts` — 2-font Tailwind mapping (`display`, `sans`) and clean local image configuration (`unoptimized: true`).

### Components (`source-code/components/`)
1. `Navbar.tsx` — Sticky blurred header with custom SVG cusped-arch emblem, 5 navigation links, Light/Dark mode toggle, primary CTA button, and Escape-accessible mobile drawer.
2. `HeroSection.tsx` — Full-width Split-Screen / Heritage Editorial hero with `hero-homestay.jpg`, one Newsreader display headline, one crisp lead sub-line, and two rounded CTA buttons (zero stat cards, zero eyebrow pill badges, zero ledger boxes).
3. `TrustStrip.tsx` — Single-row guest ratings & heritage recognitions.
4. `RoomsSection.tsx` — Wing category filter tabs, mobile horizontal snap slider with arrow controls, large rounded `.jpg` suite cards, and an interactive **Suite Dossier Modal** (`Escape`/backdrop close, full highlights, amenities, and direct `"Reserve"` prefill).
5. `StorySection.tsx` — 4 numbered chapters (`01` Arrival & Welcome through `04` Lantern-Lit Thali) synced via `IntersectionObserver` to a sticky editorial visual & host quote on desktop.
6. `GalleryLightbox.tsx` — Category-filtered rounded photography mosaic across all 6 `.jpg` plates with a keyboard-accessible lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
7. `TestimonialsSlider.tsx` — Interactive guest review slider with Prev/Next controls and pagination dots.
8. `PricingSection.tsx` — Transparent INR nightly & retreat comparison with a **Weekday Calm / Weekend Retreat** toggle and one-click enquiry prefill.
9. `FaqAccordion.tsx` — Accessible `aria-expanded` / `aria-controls` FAQ accordion.
10. `AvailabilityAndMap.tsx` & `Toast.tsx` — Final enquiry band with validated dates/name/phone inputs, live INR tariff estimator (including 4+ night 10% family privilege), accessible Toast notification, pre-filled WhatsApp dispatch, and Google Maps `<iframe>` + directions link.
11. `Footer.tsx` (`#site-footer`), `WhatsAppFloat.tsx` (footer-aware `IntersectionObserver` hide), `SmoothScroll.tsx` (Lenis with `prefers-reduced-motion` guard & unmount cleanup), and `Reveal.tsx` (scroll reveal respecting `prefers-reduced-motion`).

### Photorealistic Visual Assets (`source-code/public/images/`)
Removed all 6 legacy `.svg` files and wired all sections strictly to the 6 bundled `.jpg` photographs:
- `/images/hero-homestay.jpg`
- `/images/courtyard-dining.jpg`
- `/images/morning-lounge.jpg`
- `/images/alibaug-villa.jpg`
- `/images/bandra-duplex.jpg`
- `/images/malabar-residence.jpg`

## 2. Verification & Build Results

Executed inside `templates/homestay-boutique-hotel-traditional/source-code` (using pre-seeded `node_modules` without `npm ci`):
- `npm run lint`: **PASSED** (`No ESLint warnings or errors`)
- `npx tsc --noEmit`: **PASSED** (`0` TypeScript errors)
- `npm run build`: **PASSED** (`/` statically prerendered, `32.1 kB` route size, `135 kB` First Load JS)

## 3. Known Limitations & Honest Gaps

1. **Visual Screenshots & Lighthouse Not Run in This Pass:** `preview/` screenshots (`cover.png`, `desktop.png`, `tablet.png`, `mobile.png`) and Lighthouse scores were not executed in this upgrade pass (`not tested`).
2. **Runtime External Network Resources:** `Newsreader` and `Manrope` load via Google Fonts CSS `@import` in `globals.css` (allowing offline builds while requiring internet in visitors' browsers), and the embedded Google Map `<iframe>` requires online browser access.
3. **Client-Side Enquiry Dispatch:** The validated availability form calculates INR estimates and generates a booking reference + pre-filled `https://wa.me/...` handoff client-side without backend database persistence.
