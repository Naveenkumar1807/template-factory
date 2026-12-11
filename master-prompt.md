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
