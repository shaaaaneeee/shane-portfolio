# Shane Lee — portfolio drafts

A small React (Vite) single-page app that shows every portfolio design direction and lets you switch between them. Each draft is a self-contained static page served from `public/drafts/<id>/` and displayed full screen in an iframe.

## Layout
- `index.html`, `src/` — the React shell.
  - `src/drafts.js` — the list of drafts (id, name, tag, blurb, fonts, accent colour). Add a draft here plus a folder in `public/drafts/` and a poster in `public/posters/`.
  - `src/Gallery.jsx` — `/` landing page. Poster images; on mouse hover a live, scaled-down iframe of the draft fades in.
  - `src/Viewer.jsx` — `/:id` full-screen viewer with a floating dock: tabs with sliding highlight, prev/next, open-in-new-tab, hide. Keys: `[` / `]` switch drafts, `Esc` back to gallery (ignored while a draft's case-study sheet is open). Key listeners are also attached inside the same-origin iframe.
  - `src/styles.css` — all shell styles.
- `public/drafts/{final,glass,grid,studio,mosaic}/` — the drafts, each `index.html` + `img/`. Served as-is (Vite copies `public/` to `dist/`).
- `public/posters/*.jpg` — 1200×750 homepage screenshots for the gallery cards.
- `sites/final/` — editable sources for the Final draft. Run `python3 sites/final/build.py` to regenerate `public/drafts/final/index.html`.
  - `src.html` markup + CSS, `config.js` page motion, `motion.js` shared engine (Lenis, reveals, anchor jumps), `casestudy.js` case-study sheets (`#cs-<key>`), `cs_themes.py`, `portrait.json`, `img/`.
- The other four drafts have no separate sources; edit their `index.html` directly.

## Commands
- `npm install`, `npm run dev`, `npm run build` (outputs `dist/`), `npm run preview`.
- Vercel: `vercel.json` sets framework vite, output `dist`, and an SPA rewrite to `/index.html` for everything except `/drafts/`, `/posters/` and `/assets/`.

## Draft runtime dependencies (CDN, pinned)
GSAP 3.12.5 + ScrollTrigger (cdnjs), Lenis 1.1.13 (unpkg), Google Fonts per draft.

## Gotchas (Final draft)
- Must render in standards mode (`<!doctype html>` is prepended by build.py). Without it Lenis breaks.
- Work section pins only for `(min-width:900px), (hover:hover) and (pointer:fine)`; touch phones get a native swipe rail. CSS media queries in `src.html` and `gsap.matchMedia` in `config.js` must stay in sync.
- Email links use copy-to-clipboard + toast. The viewer iframe allows `clipboard-write`.
- Desk wallpaper `img/hill.jpg` is "house on hill" by Chris Barbalis, Unsplash licence (https://unsplash.com/photos/05902e-ZscE).
- `#desk` windows are draggable (inline script in `src.html`), clamped above the taskbar.
