# Setup & Customisation Guide — Kesar & Silk Salon Template

Thank you for choosing the **Salon & Beauty Studio (Traditional Edition)** Next.js template. Everything is designed so you can rebrand the entire site from a single file (`site.config.ts`) and deploy in minutes.

---

## 1. Local Installation

**Prerequisites:** Node.js `18.18+` (or `20+`) and `npm`.

```bash
cd source-code
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 2. Customising Your Salon (`site.config.ts`)

Open `source-code/site.config.ts`. Every piece of copy, colour, pricing, contact detail, and image path is stored there:

- **Brand & Edition Header:** Update `brand.name`, `brand.tagline`, `brand.editionLabel`, and `brand.city`.
- **Light & Dark Palettes:** Edit `theme.light` ("Morning Silk") and `theme.dark` ("Evening Attar") hex values. CSS custom properties update automatically across the whole site.
- **WhatsApp & Contact Details:**
  - Set `contact.whatsappNumber` in international format without `+` or spaces (for example, `"919829044112"`).
  - Set `contact.address`, `contact.landmark`, `contact.hours`, `contact.phoneDisplay`, and `contact.email`.
- **Google Maps Embed:**
  - Open Google Maps, search for your salon, click **Share → Embed a map**, copy the `src` URL inside the iframe snippet, and paste it into `contact.mapEmbedUrl`.
  - Paste the normal Google Maps share link into `contact.mapDirectionsUrl`.
- **Service Menu (INR Pricing):**
  - Edit `serviceMenu.categories` to add, remove, or update services, durations, tags, and `priceInr` numbers.
- **Before & After Lookbook:**
  - Update `beforeAfter.cases` with your own transformation photos (`beforeImage`, `afterImage`), titles, and ritual notes.
- **Stylist Profiles & Bridal Editions:**
  - Update `stylists.profiles` and `bridalEditions.packages` with your team bios and packages.

---

## 3. Replacing Sample Photography with Your Own Photos

1. Place your `.jpg`, `.webp`, or `.png` photography inside `source-code/public/images/`.
   - Recommended sizes:
     - Hero background: `1344 × 756` (landscape 16:9)
     - Service & gallery plates: `1152 × 864` (4:3) or `1024 × 1024` (1:1)
     - Before & After pairs: matching framing for both before and after photos
     - Stylist portraits: `896 × 1200` (portrait) or `1024 × 1024`
     - Open Graph social preview: `1280 × 720` or `1344 × 756`
2. Update the corresponding paths in `source-code/site.config.ts` (e.g. `"/images/my-hero.webp"`).

---

## 4. Verification Before Deploying

Run the built-in quality checks inside `source-code/`:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## 5. Deploying to Vercel or Netlify

### Vercel (Recommended)
1. Push `source-code/` to a private GitHub repository (or upload directly with `npx vercel`).
2. In Vercel, set the **Root Directory** to `source-code` if uploading the whole folder, or deploy the `source-code` directory directly.
3. Build command: `npm run build` · Output directory: `.next`. No environment variables are required.

### Netlify
1. Connect your repository in Netlify and set the **Base directory** to `source-code`.
2. Build command: `npm run build`.
3. Enable the Next.js runtime plugin (auto-detected by Netlify).
