# Generation Report — Prana Vihara (`yoga-meditation-studio-colourful`)

## 1. Architecture & Plan
- **Product:** `P007` — Yoga / Meditation Studio (`Colourful`, Target Market: India)
- **Brand Concept:** **Prana Vihara** — Yoga, Pranayama & Dhyana Shala in Indiranagar, Bengaluru (with seasonal Indian retreats in Coorg, Rishikesh & Gokarna)
- **Design DNA:**
  - **Layout:** `split-screen storytelling`
  - **Typography:** `Fraunces` (display) + `Plus Jakarta Sans` (body, UI & tabular figures; 2 fonts max, zero monospace labels)
  - **Palette:** Single Marigold Saffron accent (`#D95B16` Light / `#FB923C` Dark) paired with Sunlit Chunam (`#FDF8F2`, `#F6ECE0`, `#FFFFFF`, `#1E1633`, `#5C516E`) in Morning Shala Light Mode and Sandhya Dhyana (`#120E1F`, `#1B152D`, `#241C3B`, `#FAF4EC`, `#B6ABC9`) in Dark Mode.
  - **Signature Interaction:** `sticky storytelling` (chapter-aware sticky left narrative rail synced with scrolling practice pillars, horizontal mobile slider, and Lenis smooth scroll).

### Implemented Pages & Components (`source-code/`)
- `site.config.ts` — Single centralised configuration for brand identity, Morning Shala & Sandhya Dhyana colour palettes, studio contact & timings, WhatsApp booking number/message, Google Maps embed URL, trust metrics, 4 practice pillars, 8 weekly class sessions, 4 acharya bios, 4 onboarding steps, 6 gallery photos, 3 INR studio passes, 3 Indian retreat packages, 3 pranayama breath presets, 4 sangha testimonials, and 5 FAQs.
- `app/layout.tsx` & `app/globals.css` — SEO & OpenGraph metadata, Google Fonts (`Fraunces` + `Plus Jakarta Sans`), SSR CSS custom property injection from `site.config.ts`, pre-hydration theme script, and `prefers-reduced-motion` safeguards.
- `components/SmoothScroll.tsx` & `components/Reveal.tsx` — Lenis smooth scrolling (destroyed on unmount) and IntersectionObserver scroll reveals, both respecting `prefers-reduced-motion`.
- `components/ThemeProvider.tsx` — Morning Shala (light) / Sandhya Dhyana (dark) theme context with `localStorage` persistence.
- `components/Navbar.tsx` — Sticky blurred header with unified Marigold Saffron `BrandMark`, scroll progress line, 5 navigation links, theme toggle, mobile drawer, and trial CTA.
- `components/HeroSection.tsx` — Full-width atmospheric shala panorama (`hero-shala.jpg`), single `Fraunces` display headline, crisp sub-line, and two CTAs (zero stat boxes or eyebrow pills).
- `components/TrustStrip.tsx` — Single-row Yoga Alliance RYS 500, KPJAYI/KYM lineage, and Bengaluru sangha metrics strip.
- `components/StickyPracticeStory.tsx` — Split-screen sticky storytelling chapter (`IntersectionObserver` chapter tracker + 75-minute session arc + 4 practice spreads using `.jpg` photography + mobile horizontal snap slider).
- `components/ClassScheduleSection.tsx` — Split-screen timetable with sticky discipline & day (`Mon–Sun`) filters, one-click `"Reserve Mat"` booking pre-fill, and direct WhatsApp links.
- `components/InstructorLineage.tsx` — Split-screen sticky Acharya spotlight dossier using clean editorial monogram badges (`AR`, `KM`, `MI`, `DK`) and `.jpg` sanctuary backdrops (zero cartoon SVG faces).
- `components/ProcessSection.tsx` — 4 numbered steps (`01 Breath Assessment`, `02 Lineage Matching`, `03 Guided Sadhana`, `04 Seasonal Retreats`).
- `components/GalleryLightbox.tsx` — 6-photo shala & retreat gallery (`hero-shala.jpg`, `pranayama-hall.jpg`, `sound-ritual.jpg`, `sanctuary-courtyard.jpg`, `botanical-ritual.jpg`, `abhyanga-restorative.jpg`) with keyboard-accessible lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
- `components/TestimonialsSlider.tsx` — Interactive Sangha practitioner testimonials slider alongside an interactive 60-second Pranayama Breath Pacer (`Sama Vritti`, `Chandra Bhedana`, `Prana Lift`).
- `components/PricingSection.tsx` — Transparent INR pricing with Studio Passes / Indian Retreats toggle, Twin-Share vs. Private Single INR pricing selector, Daily Rhythm / Inclusions tabs, and booking form pre-fill.
- `components/FaqAccordion.tsx` — Keyboard-accessible beginner, mat, Mysore Ashtanga, and retreat FAQ accordion.
- `components/VisitAndBookSection.tsx` — Validated trial mat & retreat booking form with accessible Toast notification (`PV-XXXX` Sadhana Pass), pre-filled WhatsApp confirmation link, studio timings, and Indiranagar Google Maps `<iframe>` embed.
- `components/Footer.tsx` (`#site-footer`) & `components/WhatsAppFloat.tsx` — Footer-aware floating WhatsApp CTA that hides cleanly when `#site-footer` enters the viewport.

---

## 2. What Was Tested
Executed inside `source-code/` after final edits:
- `npm run lint`: **PASSED** (`No ESLint warnings or errors`).
- `npx tsc --noEmit`: **PASSED** (0 TypeScript errors).
- `npm run build`: **PASSED** (`/` static prerendered, `25.8 kB` route size, `139 kB` First Load JS).
- Lighthouse: **Not tested** in this CLI verification pass.

---

## 3. Known Limitations & Honest Gaps
1. **Preview Screenshots & Live Browser Verification:** Live browser screenshots (`preview/cover.png`, `preview/desktop.png`, `preview/tablet.png`, `preview/mobile.png`) were not regenerated during this code upgrade pass and should be captured against the updated build before publishing.
2. **Runtime Network Dependencies:** Google Fonts (`Fraunces`, `Plus Jakarta Sans`) via CSS `@import` and the Google Maps `<iframe>` require internet connectivity in the visitor's browser.
3. **Client-Side Sadhana Pass:** The booking desk validates inputs client-side, generates a local `PV-XXXX` Sadhana Pass reference with a toast notification, and opens a pre-filled `https://wa.me/...` WhatsApp link; no backend database or payment gateway is attached by default.
4. **Illustrative Sample Data:** Studio address, acharya names, class schedules, and INR pricing are realistic Indian sample content intended to be replaced in `site.config.ts`.
