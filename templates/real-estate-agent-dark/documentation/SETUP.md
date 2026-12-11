# Setup, Customisation & Deployment Guide

## 1. Prerequisites
- Node.js 18.18+ (recommended Node 20 LTS or Node 22)
- npm 9+

## 2. Local Installation
```bash
cd source-code
npm install
npm run dev
```
Visit `http://localhost:3000`.

## 3. Customising Your Brokerage (`site.config.ts`)
You do **not** need to edit React components to launch your agency website. Open `source-code/site.config.ts`:

1. **Brand & RERA Identity (`brand`)**:
   - Change `name`, `legalName`, `monogram`, `reraId`, `principalName`, `principalTitle`, and `principalBio`.
2. **Dark & Light Colour Palette (`theme`)**:
   - Default mode is `"dark"` (*Worli Sea-Face Basalt, Smoked Concrete & Anodized Copper*).
   - Change `defaultMode` to `"light"` if you prefer the light blueprint mode by default, or edit any hex token in `theme.dark` / `theme.light`.
3. **WhatsApp Concierge (`whatsapp`)**:
   - Set `phoneNumber` with country code and no `+` sign (e.g., `"919820411890"`).
   - Customise `defaultMessage` and `floatingLabel`.
4. **Property Listings (`properties`)**:
   - Add, edit, or reorder property objects. Set `priceLakhs` (e.g., `1125` renders as `₹11.25 Cr`, `85` renders as `₹85 L`), `carpetAreaSqFt`, `reraId`, `possession`, and `category`.
5. **EMI Calculator (`emiConfig`)**:
   - Adjust slider bounds (`minPropertyLakhs`, `maxPropertyLakhs`), `bankPresets`, and state stamp duty percentages (`stampDutyStandardPct`, `stampDutyWomenPct`, `registrationFeeInr`).
6. **Google Maps Embed (`contact.googleMapsEmbedUrl`)**:
   - Replace the query URL or paste your Google Maps `Share -> Embed a map` `src` URL.
7. **Images (`public/images/`)**:
   - Replace the `.jpg` files in `source-code/public/images/` and update paths in `site.config.ts`.

## 4. Production Build Check
```bash
cd source-code
npm run lint
npx tsc --noEmit
npm run build
```

## 5. Deploying to Vercel or Netlify
- **Vercel**: Import the `source-code` directory as a Next.js project. No environment variables are required.
- **Netlify**: Set the base directory to `source-code`, build command `npm run build`, and use Netlify's Next.js runtime.
