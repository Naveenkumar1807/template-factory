# Setup & Customisation Guide

## 1. Prerequisites
- Node.js 20+ (LTS recommended)
- npm 10+

## 2. Fresh Installation & Local Development
```bash
cd source-code
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 3. Customising Your Portfolio (`site.config.ts`)
All editable content, colours, typography labels, gallery items, packages, and studio contact details live in **one file**: `source-code/site.config.ts`.

- **Brand & Coordinates:** Update `brand.name`, `brand.monogram`, `brand.founder`, and `brand.coordinateLabel`.
- **Theme Colours & Default Mode:** Edit `theme.defaultMode` (`"dark"` or `"light"`) and `theme.light` / `theme.dark` hex values (`bg`, `surface`, `elevated`, `text`, `muted`, `border`, `primary`, `secondary`, `accent`).
- **Masonry Gallery:** Add or edit objects inside `gallerySection.items`, specifying `category`, `aspect` (`"3/4" | "4/3" | "2/3" | "16/9" | "1/1"`), `image` path inside `public/images/`, and `exif` metadata.
- **Packages (INR):** Modify `packagesSection.tiers` and `packagesSection.addons` to set your own pricing, deliverables, and turnaround times.
- **WhatsApp & Google Maps:** Update `contact.whatsappNumber` (country code + digits without `+`, e.g. `919820411234`), `contact.whatsappDefaultMessage`, and `contact.mapEmbedUrl`.
- **SEO & Open Graph:** Update `seo.title`, `seo.description`, `seo.keywords`, and `seo.ogImage`.

### Replacing Images
Place your own photographs in `source-code/public/images/` and update the matching paths in `source-code/site.config.ts`.

## 4. Production Verification
```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## 5. Deploying to Vercel or Netlify
### Vercel
1. Push the `source-code` folder to a Git repository (or import with Vercel CLI `npx vercel`).
2. Framework preset: **Next.js**. Root directory: `source-code`.
3. Build command: `npm run build`. No environment variables are required.

### Netlify
1. Connect your repository to Netlify and set Base directory to `source-code`.
2. Build command: `npm run build` using the official Next.js Runtime.
3. Publish directory: `.next`.
