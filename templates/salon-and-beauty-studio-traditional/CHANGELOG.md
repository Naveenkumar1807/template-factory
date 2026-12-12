# Changelog

## [1.1.0] — 2026-12-12
### Changed
- Upgraded to the complete 11-section commercial landing page blueprint (`Navbar`, `HeroSection`, `TrustStrip`, `ServiceMenu`, `ProcessSection`, `BeforeAfterAndGallery`, `StylistAtelier`, `TestimonialsSlider`, `BridalPackages`, `FaqAccordion`, `BookingConcierge`, `Footer`).
- Replaced all placeholder `.svg` illustrations with the 8 bundled photorealistic `.jpg` assets in `source-code/public/images/`.
- Refined Design DNA to a strict 2-font system (`Playfair Display` + `Plus Jakarta Sans`), removing `JetBrains Mono` / `font-mono` labels and boxed hairline grids in favour of generous spacing and large rounded imagery.
- Added Lenis smooth scrolling (`SmoothScroll.tsx`), mobile horizontal service slider, keyboard-accessible gallery lightbox, interactive testimonials slider, Studio/Destination bridal pricing toggle, accessible FAQ accordion, validated booking form with Toast feedback, and footer-aware `WhatsAppFloat`.

## [1.0.0] — 2026-12-12
### Added
- Initial release of **Kesar & Silk — Salon & Beauty Studio (Traditional Edition)** (`salon-and-beauty-studio-traditional`).
- Editorial magazine layout with scroll-linked reading progress hairline and intersection-observer section reveals.
- Single-source configuration in `source-code/site.config.ts` covering brand metadata, light/dark palettes, service menu (INR), before/after lookbook, stylist profiles, bridal editions, WhatsApp booking concierge, and Google Maps embed.
- Dual theme support: **Morning Silk** (light default) and **Evening Attar** (dark mode) with zero-flash persistence.
- Interactive Before & After slider with pointer drag and keyboard range support.
- Custom commercial-safe SVG editorial plates in `source-code/public/images/`.
- Full documentation (`README.md`, `documentation/SETUP.md`, `documentation/gumroad-description.md`, `ASSETS.md`, `LICENSE`).
