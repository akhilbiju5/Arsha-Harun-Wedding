# Animated Wedding Invitation (React + Vite)

## Run it
```bash
npm install
npm run dev      # opens a local preview (usually http://localhost:5173)
npm run build    # production build in /dist
```
Open the folder in VS Code and run the commands in its terminal (Node.js 18+ required).

## What you need to fill in
1. **Names, year, times** → `src/config/weddingDetails.js` (the only config file).
   - The year **2026 is an assumption**. Change `year` there, then set `yearConfirmed = true`
     to remove the small "draft" note from the footer.
2. **Photos** → put `bride-photo.jpg` and `groom-photo.jpg` in `src/assets/` (any image extension).
3. **Venue QR** → put your original QR image as `venue-qr.png` in `src/assets/`. It is shown as-is (not redrawn or recoloured).

Missing files show a neat placeholder instead.

## Notes
- Countdown target: wedding day at the start of the muhurtham (11:15 AM IST), computed from the real timestamp.
- Respects `prefers-reduced-motion`. No backend, RSVP or music (not in the PRD).
- To publish, upload the `dist` folder to any static host (Netlify, Vercel, GitHub Pages…).
# Arsha-Harun-Wedding
