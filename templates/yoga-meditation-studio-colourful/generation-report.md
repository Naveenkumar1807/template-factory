# Generation Report — Prana Vihara (`yoga-meditation-studio-colourful`)

## 1. Architecture & Plan
- **Product:** `P007` — Yoga / Meditation Studio (`Colourful`, Target Market: India)
- **Brand Concept:** **Prana Vihara** — Yoga, Pranayama & Dhyana Shala in Indiranagar, Bengaluru (with seasonal Indian retreats in Coorg, Rishikesh & Gokarna)
- **Design DNA:**
  - **Layout:** `split-screen storytelling`
  - **Typography:** `Fraunces` (display) + `Plus Jakarta Sans` (body/UI) + `JetBrains Mono` (timings, breath cadence, INR tariffs)
  - **Palette:** Pondicherry Terracotta, Marigold Saffron, Bougainvillea Magenta & Nilgiri Indigo (Morning Shala Light default + Sandhya Dhyana Dark mode)
  - **Signature Interaction:** `sticky storytelling` (chapter-aware sticky left narrative rail synced with scrolling practice/schedule/retreat canvas + 4-colour Indian textile scroll progress ribbon)

### Implemented Pages & Components (`source-code/`)
- `site.config.ts` — Single centralised configuration for brand identity, Morning Shala & Sandhya Dhyana colour palettes, studio contact & timings, WhatsApp booking number/message, Google Maps embed URL, hero live sadhana slots, 4 practice pillars, 8 weekly class sessions, 3 INR studio passes, 4 acharya bios, 3 Indian retreat packages, 3 pranayama breath presets, 4 sangha testimonials, and 5 FAQs.
- `app/layout.tsx` & `app/globals.css` — SEO & OpenGraph metadata, Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`), SSR CSS custom property injection from `site.config.ts`, and pre-hydration theme script.
- `components/ThemeProvider.tsx` — Morning Shala (light) / Sandhya Dhyana (dark) theme context with `localStorage` persistence.
- `components/Navbar.tsx` — Sticky masthead with custom lotus-yantra SVG mark, 4-colour textile scroll progress ribbon, theme switch, mobile drawer, and trial CTA.
- `components/ShalaHero.tsx` — Full-bleed architectural shala panorama (`hero-shala.jpg`), bottom-anchored `Fraunces` H1 + CTAs, and interactive "Today at the Shala" live batch panel.
- `components/StickyPracticeStory.tsx` — Split-screen sticky storytelling chapter (`IntersectionObserver` chapter tracker + 75-minute session arc + 4 colourful practice spreads).
- `components/ClassScheduleSection.tsx` — Split-screen timetable with sticky discipline & day (`Mon–Sun`) filters, INR pass cards (`₹499`, `₹3,600`, `₹5,400`), one-click `"Reserve Mat"` booking pre-fill, and direct WhatsApp links.
- `components/InstructorLineage.tsx` — Split-screen sticky Acharya spotlight dossier + interactive 4-teacher lineage selector (`instructor-*.svg`).
- `components/RetreatPackages.tsx` — Interactive Indian retreat showcase (`Coorg`, `Rishikesh`, `Gokarna`) with Twin-Share vs. Private Single INR pricing toggle and Daily Rhythm / Inclusions tabs.
- `components/SanghaTestimonials.tsx` — Sticky interactive 60-second Pranayama Breath Pacer (`Sama Vritti`, `Chandra Bhedana`, `Prana Lift`), staggered sangha testimonials, and keyboard-accessible FAQ accordion.
- `components/VisitAndBookSection.tsx` — Trial mat & retreat booking desk generating a `PV-XXXX` Sadhana Pass + pre-filled WhatsApp confirmation link, studio timings, and Indiranagar Google Maps `<iframe>` embed.
- `components/Footer.tsx` & `components/WhatsAppFloat.tsx` — 4-colour handloom border footer and floating WhatsApp CTA.

---

## 2. What Was Tested
Executed `bash scripts/check.sh yoga-meditation-studio-colourful`:
- `npm ci`: **PASSED** (360 packages installed from local cache in 4s).
- `npm run lint`: **PASSED** (`No ESLint warnings or errors`).
- `npx tsc --noEmit`: **PASSED** (0 TypeScript errors).
- `npm run build`: **PASSED** (`/` static prerendered, `17.6 kB` route size, `130 kB` First Load JS).
- Secret scan: **PASSED** (no `.env*` files or secret tokens detected).

---

## 3. Known Limitations & Honest Gaps
1. **Preview Screenshots & Live Browser Verification Not Captured:** A local production preview server was started on `http://localhost:3012`, but browser access to `localhost:3012` was declined in the browser access prompt (`user_declined_sites: localhost:3012`). Consequently, live rendering at `1280px`, `768px`, and `360px` and interactive clicks were not verified in a live browser, and `preview/cover.png`, `preview/desktop.png`, `preview/tablet.png`, and `preview/mobile.png` still need to be captured manually.
2. **`21st` MCP Unavailable:** `21st/find` was denied by tool permissions, so all UI sections were custom-built directly to the Design DNA.
3. **Partial AI Image Quota + Original SVG Fallback:** `hero-shala.jpg` and `pranayama-hall.jpg` were AI-generated; two additional requests (`coorg-retreat`, `sound-ritual`) hit `RESOURCE_EXHAUSTED (HTTP 429)`, so `sound-ritual.svg`, `coorg-retreat.svg`, `rishikesh-retreat.svg`, `gokarna-retreat.svg`, and the 4 `instructor-*.svg` portraits were authored as original multi-layered vector illustrations.
4. **Runtime Network Dependencies:** Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`) and the Google Maps `<iframe>` require internet connectivity in the visitor's browser.
5. **Client-Side Sadhana Pass:** The booking desk validates inputs client-side, generates a local `PV-XXXX` Sadhana Pass reference, and opens a pre-filled `https://wa.me/...` WhatsApp link; no backend database or payment gateway is attached by default.
6. **Illustrative Sample Data:** Studio address, acharya names, class schedules, and INR pricing are realistic Indian sample content intended to be replaced in `site.config.ts`.
