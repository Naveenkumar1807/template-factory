# Setup, Customisation & Deployment Guide

## 1. Prerequisites
- Node.js 20+ (recommended Node 22 LTS)
- npm 10+

## 2. Fresh Install & Local Preview

```bash
cd source-code
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 3. Customising Your Coaching Centre (`site.config.ts`)
Every piece of editable content lives in `source-code/site.config.ts`:

1. **Brand & SEO (`brand`, `seo`):** Update your institute name, city, tagline, Open Graph title/description, and canonical `siteUrl`.
2. **Theme Palette (`theme.light`, `theme.dark`):** Adjust any hex value (`bg`, `surface`, `ink`, `accent`, `highlight`) — CSS variables update across the whole site automatically.
3. **Courses & INR Fees (`coursesSection.items`):** Add, edit, or reorder JEE, NEET, CBSE, or Foundation courses, batch size caps, syllabus highlights, and annual fees.
4. **Batch Timings (`timetableSection.batches`):** Set morning, afternoon, or weekend timings, classroom wing, faculty lead, and remaining seats.
5. **Results & Toppers (`resultsSection.years`):** Replace the sample showcase figures with your institute's audited student scores and testimonials.
6. **WhatsApp & Google Maps (`contact`):**
   - Set `contact.whatsapp.numberE164` (digits only with country code, e.g. `919845000112`) and `defaultMessage`.
   - Set `contact.googleMaps.embedUrl` and `directionsUrl` for your branch location.

## 4. Replacing Images
Replace the two sample photographs in `source-code/public/images/` while keeping the filenames (or update the paths in `site.config.ts`):
- `public/images/hero-study-desk.jpg` (16:9 landscape study room / desk)
- `public/images/classroom-atelier.jpg` (16:9 landscape classroom / seminar room)

## 5. Verification Before Deploy

```bash
cd source-code
npm run lint
npx tsc --noEmit
npm run build
```

## 6. Deploying to Vercel
1. Push `source-code/` to a GitHub/GitLab repository (or run `npx vercel` inside `source-code/`).
2. Set the project Root Directory to `source-code` if deploying from the outer package folder.
3. Framework Preset: **Next.js** (auto-detected). No environment variables are required.

## 7. Deploying to Netlify
1. Connect your repository in Netlify with **Base directory** set to `source-code`.
2. Build command: `npm run build`
3. Netlify's Next.js runtime automatically configures App Router routes and assets.
