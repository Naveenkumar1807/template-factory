# Prana Vihara — Yoga & Meditation Studio Template

A vibrant, colourful Next.js (App Router) + TypeScript + Tailwind CSS website template built for Indian yoga shalas, pranayama studios, sound-bath sanctuaries, and retreat hosts.

## Features
- **Split-Screen Storytelling Design:** Sticky left narrative & chapter rail paired with scrolling practice pillars, timetable filters, and teacher dossiers.
- **Single-File Customisation:** Edit every brand string, schedule batch, instructor bio, retreat package, INR price, theme colour, WhatsApp number, and Google Maps embed inside `source-code/site.config.ts`.
- **Morning Shala (Light) & Sandhya Dhyana (Dark) Themes:** Instant switcher with `localStorage` persistence and pre-hydration flash prevention.
- **Interactive Class Timetable:** Filter weekly batches by discipline (`Ashtanga & Hatha`, `Pranayama & Breath`, `Dhyana & Nada`, `Restorative & Yin`) and day (`Mon–Sun`), with INR drop-in & pass pricing.
- **Interactive Pranayama Breath Pacer:** Built-in `Sama Vritti`, `Chandra Bhedana`, and `Prana Lift` timer right inside the Sangha section.
- **Indian Retreat Showcase:** Interactive retreat selector (`Coorg`, `Rishikesh`, `Gokarna`) with Twin-Share vs. Private Single INR pricing toggle and Daily Rhythm / Inclusions tabs.
- **Trial Mat Booking + WhatsApp Handoff:** Client-side form generates a `PV-XXXX` Sadhana Pass and opens a pre-filled WhatsApp message.

## Quick Start (Fresh Install)
1. Open `source-code/` in your terminal:
   ```bash
   cd source-code
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
3. Customise your studio in `source-code/site.config.ts` and swap images in `source-code/public/images/`.
4. Verify lint, types, and production build before deploying:
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

See [`documentation/SETUP.md`](documentation/SETUP.md) for deployment instructions to Vercel and Netlify.
