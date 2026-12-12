# Assets & Licensing Inventory

Every font, icon set, library, and visual asset bundled in or loaded by `cafe-and-bakery-modern-gradient` permits commercial distribution and client deployment under its stated licence.

## Frameworks & Libraries
| Asset | Version / Source | Licence | URL |
|---|---|---|---|
| Next.js | `^15.3.3` (`npm`) | MIT License | https://nextjs.org |
| React & React DOM | `^19.0.0` (`npm`) | MIT License | https://react.dev |
| TypeScript | `^5.7.3` (`npm`) | Apache-2.0 License | https://www.typescriptlang.org |
| Tailwind CSS | `^3.4.17` (`npm`) | MIT License | https://tailwindcss.com |
| Lucide React (`lucide-react`) | `^0.475.0` (`npm`) | ISC License | https://lucide.dev |
| Lenis (`lenis`) | `^1.3.30` (`npm`) | MIT License | https://lenis.darkroom.engineering |

## Typography (Google Fonts via CSS `@import`)
| Font Family | Role | Licence | URL |
|---|---|---|---|
| Playfair Display | Display serif headlines | SIL Open Font License 1.1 (OFL) | https://fonts.google.com/specimen/Playfair+Display |
| Karla | Body & UI sans-serif | SIL Open Font License 1.1 (OFL) | https://fonts.google.com/specimen/Karla |

## Images & Original Vector Marks (`source-code/public/images/` & inline SVG)
| File | Origin | Commercial Resale Status |
|---|---|---|
| `hero-bakery.jpg` | Bespoke editorial bakery photograph (`image-generator`) | Original generated asset included with template |
| `bake-sourdough.jpg` | Bespoke sourdough boule photograph (`image-generator`) | Original generated asset included with template |
| `bake-pastry.jpg` | Bespoke cardamom viennoiserie & babka photograph (`image-generator`) | Original generated asset included with template |
| `menu-tartine.jpg` | Bespoke sourdough tartine photograph (`image-generator`) | Original generated asset included with template |
| `cafe-interior.jpg` | Bespoke sunlit cafe counter & pour-over bar photograph (`image-generator`) | Original generated asset included with template |
| Brand Loaf Emblem (`Navbar.tsx`) | Original inline SVG mark authored for this template | Original work included with template (MIT / Buyer Licence) |

## External Runtime Embeds
- **Google Maps Embed (`<iframe>`)**: Configured via `siteConfig.contact.googleMapsEmbedUrl` in `site.config.ts`; subject to Google Maps Platform Terms of Service in production.
- **WhatsApp Click-to-Chat (`https://wa.me/...`)**: Standard URL scheme redirecting users to WhatsApp without embedding proprietary brand SDKs.
