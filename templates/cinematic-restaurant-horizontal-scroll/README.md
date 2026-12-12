# EMBER — Cinematic Fire Kitchen (Horizontal Scroll Next.js Template)

A commercial-grade Next.js 15 (App Router) + TypeScript + Tailwind CSS restaurant template crafted for **EMBER — Cinematic Fire Kitchen** in Coimbatore. Built with a full-bleed horizontal tasting-chapter showcase, **Fraunces + Plus Jakarta Sans** editorial typography, **Charcoal & Saffron Ember** (`#D96B27`) dual light/dark themes, and single-file customization in `source-code/site.config.ts`.

## Key Features

- **11 Complete Sections**:
  1. Sticky blurred Navbar with bespoke hearth SVG mark, 5 anchor links, Dark/Light theme toggle, and reservation CTA
  2. Full-width Hero (`Fire. Smoke. Soul.`) over local open-hearth photography with subtle scroll parallax
  3. Trust Strip & Kinetic Marquee highlighting fire kitchen credentials
  4. Full-Bleed Horizontal Scroll Tasting Chapters (`01 Fire` through `05 Table`) with scroll-linked desktop track, chapter jump tabs, arrow controls, and native mobile touch swipe
  5. Interactive Seasonal Fire Menu with **All / Vegetarian / Non-Vegetarian / Tasting Flights** filter tabs, mobile horizontal slider, and INR (`Rs.`) pricing
  6. Four-Step Fire Kitchen Process + Editorial Chef Story
  7. Asymmetric Photo Gallery with keyboard-accessible full-screen Lightbox modal
  8. Accessible Testimonials Slider
  9. Private Dining & Tasting Packages comparison in INR (pre-selects into the booking form)
  10. FAQ Accordion
  11. Validated Table Reservation Form (Toast notifications, booking reference generator, one-click WhatsApp confirmation) + Coimbatore Google Maps embed + Footer + Footer-aware floating WhatsApp button
- **Dark & Light Mode**: Defaults to **Charcoal Ember** (dark) with instant flash-free switching to **Stone Hearth** (light).
- **100% Permissive Dependencies**: Uses only `next`, `react`, `react-dom`, `lenis` (MIT), and `lucide-react` (ISC)—zero GSAP or restricted plugins, zero external stock URLs.

## Quick Start

```bash
cd source-code
npm install
npm run dev
```

Open `http://localhost:3000`. Edit `source-code/site.config.ts` to customize every label, dish, price, theme color, Google Maps URL, and WhatsApp number. See [documentation/SETUP.md](documentation/SETUP.md) for full deployment instructions.
