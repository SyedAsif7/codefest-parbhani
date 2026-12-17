# CODEFEST PARBHANI 2026: Walk with AI

Single-page website for **CODEFEST PARBHANI 2026: Walk with AI**, themed around **Parbhani Tech Junction (PBN JN)**.

## Tech Stack
- Vite + Tailwind CSS v4 (`@tailwindcss/vite`, compiled at build time)
- Vanilla JavaScript + Web Audio API + Canvas PNG Ticket & Attendee Card Generators
- Formspree (`https://formspree.io/f/xzeggwyd`) for newsletter alerts

## Project Structure
- `index.html` — Main single-page site, modals, interactive ticket/attendee card generators
- `src/index.css` — Compiled Tailwind CSS v4 theme tokens and custom railway animations
- `public/` — Brand logo (`codefest-logo.png`), OG share banner (`og-banner.png`), sponsor logo (`hp-world-parbhani.jpg`), and speaker/crew portraits (`public/team/`)

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Deployment
Deployed on Vercel (**https://codefest-parbhani.vercel.app/**) with build command `vite build` and output directory `dist`.
