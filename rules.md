# Template Rules (the agent must follow these for every template)

## Tech
- Next.js (App Router), TypeScript, Tailwind CSS. Clean, reusable components.
- Mobile-first and fully responsive. Check 360px, 768px and 1280px widths.
- Dark and light mode.

## Editable content
- ALL text, images, colours, contact details, prices and links live in ONE file: `site.config.ts`.
- A buyer must be able to customise the site by editing only `site.config.ts` and replacing images in `public/`.

## Required features in every template
- WhatsApp button (number and message come from `site.config.ts`)
- Google Maps embed (address / embed URL from config)
- SEO tags (title, description, Open Graph), fast loading
- Accessible: alt text, readable contrast, keyboard navigation

## Assets and licensing
- Use only fonts, icons and images whose licence allows commercial resale (e.g. Google Fonts, Lucide icons, original SVG, images you generate or properly licensed placeholders).
- List every font, icon, image and library with its licence in `ASSETS.md`.
- No copyrighted logos, brand artwork, characters, or real people's photos.

## Security
- No API keys, tokens, tracking IDs or personal data in the code.
- No `.env` files in the project. Use `.env.example` only if needed.

## Quality gates (must pass before READY_FOR_REVIEW)
- `npm run lint` passes with zero errors
- `npx tsc --noEmit` passes
- `npm run build` passes
- Fresh install works by following `README.md` only

## Required files inside each template folder
- `source-code/` the Next.js project
- `preview/cover.png` (1280x720 hero screenshot) and `preview/desktop.png`, `preview/tablet.png`, `preview/mobile.png`
- `documentation/SETUP.md` (install, customise, deploy to Vercel/Netlify)
- `documentation/gumroad-description.md` (product description for the listing, with feature list)
- `README.md`, `CHANGELOG.md`, `ASSETS.md`, `LICENSE` (buyer licence: personal and client use, no resale of the template itself)
- `metadata.json` (name, slug, category, version 1.0.0, price suggestion, status)
- `generation-report.md` (what was built, what was tested, known limitations)

## Design Quality Rules (mandatory)
- Every template must pick a unique Design DNA and record it in `brief.json`:
  - **Layout**: `editorial magazine` | `bento grid` | `asymmetric Swiss grid` | `full-bleed horizontal scroll` | `split-screen storytelling` | `brutalist`
  - **Type**: a non-default Google Fonts pairing (not Cormorant + Inter)
  - **Palette**: inspired by a real material or place; never reuse the previous template's palette
  - **One signature interaction**: `scroll-linked reveal`, `sticky storytelling`, `marquee`, `cursor-follow`, or `parallax`
- **Banned clichés**: dark green + gold gradients, pill eyebrow badge above the H1, `"4.9/5 · 100% · 9 Suites"` stats row, checkmark feature grids in the hero, 50/50 hero with rounded image card, identical card grids for every section.
- Use the `21st` MCP to search for components before building any section from scratch, then adapt them to the Design DNA (when connected; otherwise note the gap honestly).
- Visual verification loop is required and cannot be skipped (see Step 5).
