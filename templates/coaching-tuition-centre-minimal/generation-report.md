# Generation Report — Coaching / Tuition Centre (Minimal)

**Product ID:** P012  
**Slug:** `coaching-tuition-centre-minimal`  
**Target Market:** India  
**Design Style:** Minimal (`bento grid` · `Fraunces + DM Sans + Space Mono` · Chalkboard Slate & Shantiniketan Paper · `scroll-linked reveal`)

---

## 1. What Was Built

### Design DNA (Recorded in `brief.json`)
- **Layout:** `bento grid` — 1px hairline architectural bento hero and course matrix alternating with a shift-filterable batch timetable ledger, an editorial results honour roll, a 3-step pedagogy + faculty directory, and a split demo-class booking & Google Maps bench.
- **Typography:** `Fraunces` (display & rank numerals), `DM Sans` (body & forms), `Space Mono` (batch codes, timings, INR fees, percentile tags).
- **Palette:** Chalkboard Slate & Shantiniketan Paper (`#FAF8F4` / `#F2EFE8` / `#16191D` / `#1E40AF` / `#B45309` in light mode; `#101316` / `#171B20` / `#F1EFE9` / `#60A5FA` / `#F59E0B` in dark mode).
- **Signature Interaction:** `scroll-linked reveal` (`ScrollProgress` top rail + `ScrollReveal` viewport observer respecting `prefers-reduced-motion`).

### Source Files (`source-code/`)
- `site.config.ts` — Single source of truth for all editable text, INR fees, course tracks, batch timings, topper honours, faculty bios, FAQs, light/dark hex palettes, WhatsApp settings, and Google Maps embed URL.
- `app/layout.tsx`, `app/globals.css`, `app/page.tsx` — SEO metadata, Open Graph tags, anti-FOUC theme script, dynamic CSS variable injection from `site.config.ts`, and interactive state syncing course/batch selection to the demo booking form.
- `components/` — `ThemeProvider.tsx`, `ScrollProgress.tsx`, `ScrollReveal.tsx`, `Navbar.tsx`, `HeroBento.tsx`, `CoursesBento.tsx`, `BatchTimetable.tsx`, `ResultsHonours.tsx`, `FacultyMethod.tsx`, `DemoBookingSection.tsx`, `FaqSection.tsx`, `Footer.tsx`, `WhatsAppFloat.tsx`.
- `public/images/` — `hero-study-desk.jpg` and `classroom-atelier.jpg` (bespoke AI-generated editorial images; no real people, logos, or watermarks).

### Documentation & Package Files
- `README.md`, `documentation/SETUP.md`, `documentation/gumroad-description.md`, `ASSETS.md`, `CHANGELOG.md`, `LICENSE`, `metadata.json`.

---

## 2. What Was Tested & Check Results

- **Secret & `.env*` Scan (sandboxed):** **PASSED** (`SECRET_SCAN_CLEAN`; zero `.env*` files and zero API keys/secrets found in `source-code/`).
- **`21st` MCP Component Search:** **NOT RUN / DENIED** (`user denied permission for mcp(21st/search)`). All components were custom-built from scratch adhering to the Design DNA.
- **`bash scripts/check.sh coaching-tuition-centre-minimal`:** **FAILED at `== install ==`**
  - Sandboxed run hung at `npm install` because outbound network access to `registry.npmjs.org` is blocked in the sandbox.
  - Offline fallback check (`npm install --offline --no-audit --no-fund`) failed with `npm error code ENOTCACHED` (`@eslint/eslintrc` not cached in `/Users/greenworks/.npm`).
  - Unsandboxed retry (`BypassSandbox: true`) was denied by automated runner permission policy.
- **`npm run lint`, `npx tsc --noEmit`, `npm run build`:** **NOT RUN** (blocked because `node_modules` could not be installed offline).
- **Visual Verification & Preview Screenshots (`preview/cover.png`, `desktop.png`, `tablet.png`, `mobile.png`):** **NOT CAPTURED** (blocked because Next.js dev/production server cannot run without `node_modules`).
- **Packaging (`scripts/package.sh`):** **NOT RUN** (stopped after Step 4 check failure; status set to `FAILED`).

---

## 3. Known Limitations & Handover Checklist
1. **Dependencies not installed / verified:** Run `bash scripts/check.sh coaching-tuition-centre-minimal` in an environment with npm registry access to verify `npm install`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
2. **Screenshots missing:** After starting `npm run dev` inside `source-code/`, capture `preview/cover.png` (1280×720), `preview/desktop.png` (1280px), `preview/tablet.png` (768px), and `preview/mobile.png` (360px) in both Light and Dark modes.
3. **Sample data:** Topper scores, faculty names, phone number (`+91 98450 00112`), and email (`admissions@sankalpstudy.example`) are realistic Indian placeholder records inside `site.config.ts` and must be replaced before live deployment.
4. **Demo booking form:** Client-side form generates a provisional reference slip and hands off to WhatsApp (`wa.me`); there is no backend database persistence.
