# Generation Report — Coaching / Tuition Centre (Minimal)

**Product ID:** P012  
**Slug:** `coaching-tuition-centre-minimal`  
**Target Market:** India  
**Design Style:** Swiss Minimal / Architectural Bento (`Fraunces + DM Sans` · Chalkboard Slate & Shantiniketan Paper · Cobalt Ink `#1E40AF` / `#60A5FA` · `scroll-linked reveal`)

---

## 1. What Was Built

### Design DNA & Architecture
- **Typography:** Strictly 2 fonts (`Fraunces` optical serif for headlines/numerals + `DM Sans` with `tabular-nums` for body, timings, and INR pricing). All `Space Mono` / `font-mono` classes and tiny folio codes were removed.
- **Palette & Surfaces:** Shantiniketan Paper (`#FAF8F4` / `#F2EFE8` / `#16191D`) in light mode and Chalkboard Slate (`#101316` / `#171B20` / `#F1EFE9`) in dark mode, paired with a single Cobalt Ink accent (`#1E40AF` light / `#60A5FA` dark). Replaced heavy 1px grids with generous vertical whitespace (`py-24 lg:py-32`), tonal surface layering, and rounded surfaces (`rounded-2xl`, `rounded-3xl`, `rounded-full`).
- **Motion & Smooth Scroll:** `SmoothScroll.tsx` (Lenis `1.3.30` with `respectReducedMotion: true` and clean unmount disposal), `ScrollProgress.tsx` top indicator, and `Reveal.tsx` (`IntersectionObserver` respecting `prefers-reduced-motion`).

### 11-Section Landing Page Blueprint (`source-code/`)
1. **`Navbar.tsx`** — Sticky blurred navigation bar (`backdrop-blur-md`) with original SVG arch emblem, 5 anchor links, light/dark toggle, CTA button, and Escape-accessible mobile drawer.
2. **`HeroSection.tsx`** — Full-width atmospheric hero featuring `hero-study-desk.jpg` with directional scrims, 1 `Fraunces` display headline, 1 crisp sub-line, and 2 CTAs (no folio bars, badges, or stat boxes inside the hero).
3. **`TrustStrip.tsx`** — Single-row cohort outcomes & 24-seat batch cap strip.
4. **`CoursesSection.tsx`** — Track filter (`All Tracks`, `JEE`, `NEET`, `CBSE`, `Foundation`) with horizontal snap slider + prev/next controls on mobile and architectural bento grid on desktop.
5. **`BatchTimetable.tsx`** — Shift-filterable (`All Shifts`, `Morning`, `Afternoon`, `Weekend`) weekday/weekend batch schedule with remaining seats and one-click demo prefill.
6. **`ProcessSection.tsx`** — 4 numbered pedagogy steps (`01 Diagnostic Baseline`, `02 Concept Sprints`, `03 Weekly Mock Audits`, `04 1-on-1 Mentor Reviews`) plus full-time senior faculty roster.
7. **`ResultsAndGallery.tsx`** — Year-switched (`2026` / `2025`) verified cohort audit ledger, toppers honour roll, and Indiranagar classroom/reading-room gallery (`classroom-atelier.jpg` & `hero-study-desk.jpg`) with a keyboard-accessible lightbox modal (`Escape`, `ArrowLeft`, `ArrowRight`).
8. **`TestimonialsSlider.tsx`** — Interactive student & parent testimonials carousel with arrow controls, keyboard support, and tab indicators.
9. **`PricingSection.tsx`** — Transparent INR tuition tiers with interactive Term (2 Instalments) vs Full-Year toggle and one-click prefill into `#demo-booking`.
10. **`FaqAccordion.tsx`** — Accessible accordion covering batch caps, missed-class archives, fee instalments, and the Sunday Scholarship Assessment.
11. **`DemoBookingAndMap.tsx`** — Validated demo class booking form with instant `Toast` notifications (`Toast.tsx`), provisional booking reference slip, one-click WhatsApp dispatch, and embedded Google Maps campus card.
12. **`Footer.tsx` (`#site-footer`) + `WhatsAppFloat.tsx`** — Multi-column footer paired with a footer-aware floating WhatsApp CTA that hides smoothly when `#site-footer` enters the viewport.

### Single Source of Truth
- **`source-code/site.config.ts`** holds all editable brand metadata, light/dark colour tokens, navigation, hero copy, trust metrics, course tracks, batch timings, pedagogy steps, faculty bios, topper results, gallery plates, testimonials, INR pricing tiers, FAQs, WhatsApp settings, Google Maps URLs, and footer links.

---

## 2. Verification & Quality Check Results

Ran inside `/Users/greenworks/template-factory/templates/coaching-tuition-centre-minimal/source-code`:
- **`npm run lint`**: **PASSED** (`✔ No ESLint warnings or errors`)
- **`npx tsc --noEmit`**: **PASSED** (exit code 0, zero TypeScript errors)
- **`npm run build`**: **PASSED** (Next.js 15.5.29 production build compiled and generated static pages cleanly: `/` 17.8 kB, First Load JS 131 kB)
- **Lighthouse / Browser Screenshots**: Not run in this verification pass (no headless browser capture executed in this environment).

---

## 3. Known Limitations
1. **Screenshots & Lighthouse:** Visual screenshots (`preview/cover.png`, `desktop.png`, `tablet.png`, `mobile.png`) and Lighthouse scores were not captured in this pass.
2. **Sample Content:** Student topper records, faculty bios, phone number (`+91 98450 00112`), and email (`admissions@sankalpstudy.example`) are sample Indian academy data in `site.config.ts` and should be replaced before live production deployment.
3. **Client-Side Demo Form:** Form validation, reference code generation, and Toast feedback run client-side and hand off directly to WhatsApp (`wa.me`) without backend database persistence.
