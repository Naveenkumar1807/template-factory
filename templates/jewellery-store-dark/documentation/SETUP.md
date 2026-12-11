# Setup & Deployment Guide

## 1. Prerequisites

- **Node.js** 18.18+ or 20+
- **npm** 9+

## 2. Local Installation

```bash
cd source-code
npm install
npm run dev
```

Visit `http://localhost:3000` to preview the template.

## 3. Customising Content (`site.config.ts`)

You do not need to edit React components to launch your store. Open `source-code/site.config.ts` and update:

- **`brand`**: Store name, monogram letter, city, and editorial issue label.
- **`seo`**: Page title, meta description, keywords, canonical `siteUrl`, and `ogImage`.
- **`theme`**: `defaultMode` (`"dark"` or `"light"`), plus hex tokens for both `dark` (*Kala Ghoda Obsidian*) and `light` (*Makrana Marble*) palettes.
- **`contact`**: `whatsappNumber` (country code + digits without `+`, e.g. `919820011223`), display phone, email, and default enquiry message.
- **`showroom`**: Salon address, weekday/Sunday hours, Google Maps embed URL (`&output=embed`), and directions link.
- **`festiveOffers`**: Seasonal Akshaya Tritiya, Dhanteras, and Bridal Trousseau privileges with pre-filled WhatsApp claim messages.
- **`collections`**: Categories, SKUs, purity (`22K BIS 916 HUID`, `18K Rose Gold`), gram weights, INR prices, descriptions, and image paths.
- **`lookbook`**: Editorial magazine chapters and piece breakdowns.
- **`craft`**: Provenance & hallmark standards.

## 4. Replacing Images

Place your studio photographs inside `source-code/public/images/` and match the paths in `site.config.ts`:

- `hero-polki-editorial.jpg` (16:9 / 16:10 hero cover plate)
- `hero-inset-jhumka.jpg` (3:4 portrait inset)
- `collection-bridal-haar.jpg` (1:1 square)
- `collection-temple-bangles.jpg` (1:1 square)
- `collection-meenakari-choker.jpg` (1:1 square)
- `collection-solitaire-ring.jpg` (1:1 square)
- `lookbook-spread-1.jpg` (16:9 / 16:10 landscape)
- `lookbook-spread-2.jpg` (3:4 / 4:5 portrait)

## 5. Deploying to Vercel

1. Push your `source-code` folder to a private repository or import directly via Vercel CLI (`npx vercel`).
2. Set **Root Directory** to `source-code` if deploying the full package repository.
3. Framework Preset: **Next.js** (no environment variables required).
4. Click **Deploy**.

## 6. Deploying to Netlify

1. Connect your repository or run `netlify deploy` from `source-code`.
2. Build command: `npm run build`.
3. Install the official `@netlify/plugin-nextjs` (auto-detected by Netlify for Next.js App Router).
