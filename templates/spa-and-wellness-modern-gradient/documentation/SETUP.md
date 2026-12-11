# Setup, Customisation & Deployment Guide

## 1. Prerequisites

- **Node.js 18.18+** (or Node.js 20+ / 22+ LTS)
- **npm** (comes bundled with Node.js)

## 2. Local Installation

```bash
cd source-code
npm install
npm run dev
```

Visit `http://localhost:3000` to view your site locally.

To verify production readiness before deploying:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 3. Customising Your Sanctuary (`site.config.ts`)

Every piece of editable content lives inside `source-code/site.config.ts`:

1. **Brand & SEO**: Update `brand.name`, `brand.shortName`, `brand.tagline`, and `seo` metadata (title, description, Open Graph image, `siteUrl`).
2. **Colours & Default Mode**: Update `theme.defaultMode` (`"light"` or `"dark"`) and edit hex codes in `theme.light` and `theme.dark`. These automatically populate CSS variables across the entire site.
3. **Treatments Slider**: Edit `treatments.categories` and `treatments.items` (title, category, duration, `priceInr`, benefits, and image path).
4. **Packages**: Edit `packages.items` to update durations, INR prices, original prices, and package inclusions.
5. **Gift Vouchers**: Update `giftVoucher.amountsInr` and `giftVoucher.occasions`.
6. **WhatsApp & Contact**:
   - Set `contact.whatsappNumber` in international format without `+` or spaces (for example, `910000000000` — replace the placeholder with your own business WhatsApp number).
   - Set `contact.whatsappDefaultMessage` for general enquiries.
   - Replace the placeholder `footer.socials` WhatsApp link (`https://wa.me/910000000000`) and `contact.phoneDisplay` / `contact.phoneHref` with your own details.
7. **Google Maps Embed**:
   - Open Google Maps, search for your spa address, click **Share → Embed a map**, copy the `src` URL from the `<iframe>`, and paste it into `contact.googleMapsEmbedUrl`.
8. **Images**:
   - Replace the photographs inside `source-code/public/images/` with your own photography or illustrations, and update the paths in `site.config.ts`.

## 4. Deploying to Vercel

1. Push the `source-code/` folder (or your repository with Root Directory set to `source-code`) to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Keep the default **Next.js** framework preset and click **Deploy**. No environment variables are required.

## 5. Deploying to Netlify

1. Connect your repository in [Netlify](https://netlify.com).
2. Set the **Base directory** to `source-code`.
3. Set the **Build command** to `npm run build`.
4. Netlify automatically detects Next.js App Router via its OpenNext / Next.js runtime plugin. Click **Deploy site**.
