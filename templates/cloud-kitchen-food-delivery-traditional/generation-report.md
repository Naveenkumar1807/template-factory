# Generation Report — Virasat Rasoi (Cloud Kitchen / Food Delivery)

- **Product ID:** P005
- **Slug:** `cloud-kitchen-food-delivery-traditional`
- **Category:** Food & Drink
- **Design Style:** Traditional (`editorial magazine` layout, `Playfair Display + DM Sans`, Kansa Brass & Kashmiri Kumkum Crimson `#B92B27` / `#E85D4A` primary accent with Sunlit Rasoi Light and Tandoor Ember Dark palettes, `marquee` signature interaction)
- **Target Market:** India (INR pricing, FSSAI-style Veg/Non-Veg marks, Swiggy & Zomato links, WhatsApp Cart Order Builder, Family Feast Boxes & Corporate Tiffins, Google Maps kitchen embed)

## 1. Architecture & 11-Section Blueprint

### Pages
- `/` (`app/page.tsx`): Single-page editorial magazine storefront with anchor navigation (`#specials`, `#menu`, `#process`, `#pricing`, `#enquiry`), OpenGraph/Twitter metadata, and JSON-LD `FoodEstablishment` schema.

### Components & Config
- `site.config.ts`: Single source of truth for brand details, Light ("Sunlit Rasoi") & Dark ("Tandoor Ember") CSS tokens, offers strip announcements, promo codes (`RASOI120`, `FIRST15`), atmospheric hero copy, trust strip & Swiggy/Zomato links, marquee highlights, chef specials, 13 Indian dishes in INR, cart delivery/packaging rules, 4-step kitchen process, 8-photo gallery items, 4 diner testimonials, 3 feast/tiffin pricing plans, 6 FAQs, South Delhi serviceable zones, Google Maps embed, catering/tiffin enquiry config, and WhatsApp contact details.
- `app/layout.tsx` & `app/globals.css`: Loads `Playfair Display` and `DM Sans` (2 fonts max, zero monospace labels), injects `:root` and `html.dark` CSS custom properties directly in `<style>` so `.dark` mode overrides cleanly, and wires `ThemeProvider`, `ToastProvider`, `EnquiryProvider`, `CartProvider`, and `SmoothScroll`.
- `components/OffersBanner.tsx`: Dismissible top promo strip with cycling kitchen offers and copy-to-clipboard code feedback via toast.
- `components/Navbar.tsx`: Sticky blurred header with monogram brand mark, 5 navigation links, live basket badge button, dark/light theme toggle, and 1 primary CTA button.
- `components/HeroSection.tsx`: Full-width atmospheric `hero-thali.jpg` stage with gradient scrim, one `Playfair Display` headline, one sub-line, and two CTAs (no stat cards or boxes inside hero).
- `components/TrustStrip.tsx`: Single-row FSSAI certification, dispatch speed, zero-markup perk, and direct Swiggy/Zomato rating links.
- `components/CulinaryMarquee.tsx`: Signature `marquee` interaction—continuous spice & kitchen promise ribbon with hover/focus pause and `prefers-reduced-motion` support.
- `components/ChefSpecials.tsx`: Signature chef specials with horizontal scroll-snap slider + prev/next controls on mobile, editorial spread on desktop, Add-to-Basket steppers, and Swiggy/Zomato links.
- `components/DishGrid.tsx`: Filterable dish grid with category tabs, Pure Veg Only toggle, Bestsellers toggle, search input, FSSAI Veg/Non-Veg indicators, spice-level flames, prep time, large rounded imagery, and Add-to-Cart controls.
- `components/ProcessSection.tsx`: 4 numbered kitchen craft steps (`01` Stone-Ground Spices, `02` Slow Copper Handi, `03` Tamper-Proof Eco Pack, `04` 35-Min Dispatch) paired with copper handi photography and chef pull-quote.
- `components/GalleryLightbox.tsx`: Large rounded culinary & kitchen photography showcase with keyboard-accessible modal lightbox (`Escape`, `ArrowLeft`, `ArrowRight`, close button, and dish quick-add).
- `components/TestimonialsSlider.tsx`: Interactive diner reviews slider with prev/next buttons and slide indicators.
- `components/PricingSection.tsx`: Family Feast Boxes & Corporate Tiffin Plans in INR with Single Meal / Weekly Tiffin toggle and one-click enquiry form prefill + smooth scroll to `#enquiry`.
- `components/FaqAccordion.tsx`: Accessible WAI-ARIA accordion covering ordering, Jain requests, spice levels, packaging, and bulk catering.
- `components/LocationAndEnquiry.tsx`: Validated bulk/party catering & tiffin enquiry form with prefill sync, toast notifications, WhatsApp send option, South Delhi serviceable zones, kitchen hours, and Google Maps embed.
- `components/Footer.tsx` (`#site-footer`) & `components/WhatsAppFloat.tsx`: Editorial footer with FSSAI registration and links; footer-aware floating WhatsApp & basket button that hides automatically when `#site-footer` enters the viewport.
- `components/CartDrawer.tsx`: Slide-over WhatsApp basket with quantity steppers, free-delivery meter (`₹599`), promo code engine, delivery slot selector, customer details form, formatted `wa.me` link, and copy-order-text helper.
- `components/SmoothScroll.tsx` & `components/Reveal.tsx`: Lenis smooth scroll (init once, destroy on unmount) and IntersectionObserver scroll reveals, both respecting `prefers-reduced-motion`.

## 2. Verification & Test Results
Ran inside `source-code/` after all edits:
- `npm run lint`: **PASSED** (0 ESLint errors; 1 `@next/next/no-page-custom-font` warning in `app/layout.tsx` line 117 due to loading Google Fonts via `<link>` so builds succeed cleanly offline without `next/font/google` network fetches)
- `npx tsc --noEmit`: **PASSED** (0 TypeScript errors)
- `npm run build`: **PASSED** (Next.js `15.5.29` static prerender of `/` at `21.4 kB`, `136 kB` First Load JS; `/_not-found` at `993 B`, `104 kB` First Load JS; `/icon.svg` at `0 B`)
- Zero `font-mono` check (`grep -rn "font-mono\|Space Mono\|space-mono"`): **PASSED** (`ZERO_MONO_FOUND`)

## 3. Known Limitations (Honest Assessment)
1. **Visual Screenshots & Lighthouse Not Run in This Pass:** Automated browser screenshots (`preview/*.png`) and Lighthouse audits were not executed in this verification run. Live responsive rendering at `1280px`, `768px`, and `360px` should be visually inspected in a browser before publishing.
2. **Runtime External Resources:** Google Fonts (`Playfair Display`, `DM Sans`) and the Google Maps `<iframe>` require internet connectivity in the visitor's browser.
3. **Client-Side Basket & Sample Links:** Cart state persists in `localStorage` and generates a formatted `wa.me` WhatsApp message without a backend database. The phone number, FSSAI number, and Swiggy/Zomato URLs in `site.config.ts` are realistic placeholders that the buyer should replace before going live.
