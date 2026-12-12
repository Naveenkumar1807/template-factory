# Master Prompt (used for generating one template)

You are building a premium, sellable website template. Read `templates/<slug>/brief.json` and `rules.md` first.

1. Write a short plan (pages, sections, components, file structure) into `templates/<slug>/generation-report.md`.
2. Create the Next.js + TypeScript + Tailwind project inside `templates/<slug>/source-code/`
   (use `npx create-next-app@latest` with TypeScript, Tailwind, ESLint, App Router, no src-dir surprises, then build on it).
3. Implement every feature in the brief, in the brief's `design_style`. The design must look professional and distinct,
   not like a generic starter: strong typography, consistent spacing, good colour palette, real-looking sample content
   suited to the business type (sample names, services, prices in INR, Indian context).
4. Put ALL editable content in `site.config.ts`.
5. Add the WhatsApp button, Google Maps embed, SEO tags and dark/light mode.
6. Create documentation, `ASSETS.md`, `LICENSE`, `CHANGELOG.md`, `README.md`, `metadata.json` as listed in `rules.md`.
7. Run the dev server, take screenshots (desktop 1280px, tablet 768px, mobile 360px) into `preview/`, and make `preview/cover.png`.
   If screenshots cannot be taken automatically, state this in `generation-report.md`.
8. Finish by listing known limitations honestly in `generation-report.md`.

Never invent licences. If unsure about an asset's licence, do not use it.

## UI ENHANCEMENT & LICENSING RULES (mandatory)

APPROVED LIBRARIES (permissive licences only: MIT, ISC, Apache-2.0, OFL):

- motion: scroll reveals, entrance animations, hover effects, page transitions
- lenis: smooth scrolling (init once in a client component, destroy on unmount)
- embla-carousel-react: sliders and carousels
- lucide-react: icons
- Radix UI / shadcn/ui: accessible components (dialog, tabs, accordion)
- sonner: toast notifications
- next/font with Google Fonts
- three + @react-three/fiber: MAX ONE hero effect per template (see 3D rules)
- 21st.dev components: ONLY components I have approved by name below
  Approved 21st.dev components: (none yet, I will list them here)

FORBIDDEN:

- GSAP or any library/plugin whose licence restricts reselling in templates
- Stock photos (Unsplash, Pexels, etc.) bundled in the ZIP: use CSS gradients,
  shapes or clearly marked placeholder images instead
- Large 3D models, textures or HDRIs unless generated in code or I supplied them
- Any asset whose licence you cannot verify: skip it and say so in generation-report.md

3D RULES:

- Load with next/dynamic and ssr:false
- Disable and show a static gradient fallback on screens < 768px and when
  prefers-reduced-motion is set
- Do not let it block the first paint

QUALITY BAR:

- Smooth scroll (Lenis), entrance animations (motion), hover and focus states
- Fully responsive, mobile first; keyboard accessible
- All colors, fonts and text live in ONE config file so buyers can customize easily
- Respect prefers-reduced-motion for every animation
- Run Lighthouse if available and report the real scores in generation-report.md.
  If it was not run, say "not tested". Never invent scores.

DOCUMENTATION:

- ASSETS.md must list every library, font and asset with: name, version, licence, URL
- documentation/ must explain how to change text, colors, images and fonts,
  and how to deploy to Vercel
