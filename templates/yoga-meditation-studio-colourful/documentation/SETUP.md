# Setup, Customisation & Deployment Guide

## 1. Prerequisites
- **Node.js** 18.18+ or 20+
- **npm** 9+

## 2. Local Installation
```bash
cd source-code
npm install
npm run dev
```
Visit `http://localhost:3000`.

## 3. Customising Content (`site.config.ts`)
You do **not** need to edit React components to launch your studio site. Open `source-code/site.config.ts`:
1. **Brand & SEO (`brand`, `seo`):** Set your shala name, city, tagline, OpenGraph image, and keywords.
2. **Colours (`theme.light`, `theme.dark`):** Adjust `canvas`, `surface`, `card`, `ink`, `muted`, `border`, and the 4 accent hues (`saffron`, `magenta`, `peacock`, `turmeric`) for both Morning Shala (light) and Sandhya Dhyana (dark) modes.
3. **WhatsApp & Location (`contact`):**
   - Set `whatsappNumber` in international digits without `+` (for India: `9198XXXXXXXX`).
   - Update `addressLines`, `timings`, and `googleMapsEmbedUrl` (from Google Maps -> Share -> Embed a map -> copy the `src` URL).
4. **Classes & Passes (`scheduleSection`):** Add or edit `sessions` (day tags, time, instructor, room, INR drop-in rate) and `passes`.
5. **Instructors (`instructorsSection`):** Update `instructors` bios, lineages, languages, and portrait paths.
6. **Retreats (`retreatsSection`):** Edit retreat dates, Twin-Share & Private Single INR pricing, daily flow, and inclusions.

## 4. Replacing Images (`public/images/`)
Drop your studio photos or SVG illustrations inside `source-code/public/images/` and update the matching paths in `site.config.ts`:
- `hero-shala.jpg` (recommended 16:9 landscape, e.g. `1600x900`)
- `pranayama-hall.jpg` (recommended 4:3)
- `sound-ritual.svg` (or `.jpg`)
- `coorg-retreat.svg`, `rishikesh-retreat.svg`, `gokarna-retreat.svg`
- `instructor-*.svg` (or `.jpg`)

## 5. Deploying to Vercel
1. Push `source-code/` to a GitHub, GitLab, or Bitbucket repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. If your repository contains the whole template folder, set **Root Directory** to `source-code`.
4. Leave Build Command as `npm run build` and Output Directory as `.next`.
5. Click **Deploy**. No environment variables are required.

## 6. Deploying to Netlify
1. Connect your repository in [Netlify](https://app.netlify.com/).
2. Set **Base directory** to `source-code` and **Build command** to `npm run build`.
3. Netlify's Next.js runtime automatically configures App Router routes.
