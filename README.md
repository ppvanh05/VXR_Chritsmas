# A Little Christmas For Our Team 🎄

A cozy vintage Christmas postcard and interactive wish tree sent with warmth from the South to our team in the North.

## Features
- **Screen 1 — The Christmas Letter**: Vintage striped-border envelope with pine-tree wax seal, hover motion, wax-melt & flap-open animation.
- **Screen 2 — Christmas Loading**: Watercolor Christmas icons & candy-cane striped loading bar running smoothly from 0% to 100%.
- **Screen 3 — Our Christmas Tree**: Decorated vintage tree with twinkling lights, our team elves around the tree, an editable Main Christmas Letter, clickable hanging wish envelopes, and a `+ CREATE A WISH` stationery modal with optional photo upload.
- **Shared Database Persistence**: Uses a built-in Express + SQLite (`node:sqlite`) backend + local image upload storage out of the box so all visitors share the same wishes, plus optional Supabase support (`VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`).
- **Continuous Christmas Music & SFX**: Gentle instrumental music-box Christmas carols starting on the first click and continuing seamlessly across all screens, with corner Music & SFX toggle controls.

## Running Locally
```bash
npm install
npm run dev
```
- Frontend dev server: `http://localhost:5173`
- Backend API + SQLite DB: `http://localhost:3001`

## Production Build & Single-Server Start (for Sharing via Link)
```bash
npm run build
npm start
```
Serves both the compiled app and `/api/wishes` + `/uploads` on `http://localhost:3001` (or `process.env.PORT`).

## Customizing the Main Christmas Letter
Edit `src/config/mainLetter.js` to update the letter title, paragraphs, or signature.

## Optional: Deploying Static Frontend with Supabase
1. Run `supabase/schema.sql` in your Supabase SQL Editor.
2. Create a public storage bucket named `wish-images` with public read/insert policies.
3. Copy `.env.example` to `.env` and fill `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
