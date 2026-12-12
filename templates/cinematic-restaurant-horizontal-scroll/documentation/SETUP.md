# Setup, Customisation & Deployment Guide

## 1. Prerequisites

- **Node.js** `20.x` or `22.x` (LTS recommended)
- **npm** `10.x` or newer

## 2. Fresh Installation

```bash
cd source-code
npm install
npm run dev
```

Visit `http://localhost:3000`. Use the theme toggle button in the top navigation bar to switch between **Charcoal Ember** (Dark default) and **Stone Hearth** (Light mode).

## 3. Customising Content (`source-code/site.config.ts`)

Every piece of brand copy, imagery, theme palette, and contact configuration lives inside `source-code/site.config.ts`:

- **Brand & Navigation (`brand`, `navigation`)**: Update restaurant name, city, subtitle, navbar links, and reservation button label.
- **Theme Palettes (`theme.defaultMode`, `theme.light`, `theme.dark`)**: Customize `bgCanvas`, `bgSurface`, `bgCard`, `textPrimary`, `textMuted`, `borderColor`, and the single `accent` color (`#D96B27` Saffron Ember by default).
- **Hero & Trust Strip (`hero`, `trustStrip`)**: Replace headline, subheadline, location hours, trust strip highlights, and the kinetic marquee phrase.
- **Horizontal Tasting Chapters (`horizontalStory`)**: Add, reorder, or edit chapters (`01`–`05`) with title, temperature badge, story lines, and image paths.
- **Seasonal Fire Menu (`signatureMenu`)**: Edit dishes, course tags, INR prices (`priceRs`), spice notes, and `dietary` (`"veg"`, `"non-veg"`, or `"tasting"`). The filter tabs and plate counts update automatically.
- **Process, Chef Story, Gallery, Testimonials, Packages & FAQ**: All arrays (`process.steps`, `chefStory`, `gallery.photos`, `testimonials.items`, `packages.items`, `faq.items`) live in `site.config.ts`.
- **Reservations, WhatsApp & Google Maps (`contact`)**:
  - Replace `contact.phoneDisplay`, `contact.phoneHref`, and `contact.whatsappNumber` (international format without `+`, e.g. `919840012345`).
  - Update `contact.googleMapsEmbedUrl` with your Google Maps *Share -> Embed a map* URL.
  - Customize `timeSlots`, `guestOptions`, and `dietaryOptions`.
- **SEO & Structured Data (`seo`)**: Set `NEXT_PUBLIC_SITE_URL` in your hosting provider (or update the default URL in `site.config.ts`), along with `title`, `description`, `keywords`, and `ogImage`.

## 4. Replacing Images

Replace the `.jpg` files in `source-code/public/images/` or add new ones and update the corresponding `/images/...` paths in `source-code/site.config.ts`. Keep widescreen hero/chapter images around `16:9` (`1344×756` or `1600×900`) and dish cards around `4:3` (`1152×864`).

## 5. Quality Verification

```bash
cd source-code
npm run lint
npx tsc --noEmit
npm run build
```

## 6. Deploying to Vercel

1. Push the repository to GitHub/GitLab or run `vercel` inside `source-code/`.
2. If importing the full template package, set **Root Directory** to `source-code`.
3. Framework preset: **Next.js** (`npm run build`).
4. Optionally add `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to match your custom domain.

## 7. Deploying to Netlify

1. Connect your repository in Netlify and set **Base directory** to `source-code`.
2. Build command: `npm run build`.
3. Publish directory: `.next` (with Netlify's Next.js runtime).
