# SUN68 — Premium Hologram Hero

A premium summer‑fashion landing hero for **SUN68**. The product appears to float
above a refined hologram pedestal — an **image‑based multi‑angle viewer** built from
four real product photos (front · side · back · top). No 3D, no WebGL, no GLB — just
React + plain CSS.

## Features
- Floating shoe above a travertine hologram pedestal (CSS beam, glow ring, scan lines)
- Auto angle cycling + manual **drag / swipe / arrows / angle pills / keyboard**
- Image preloading, pause‑on‑interaction with auto‑resume, and a clean missing‑image fallback
- Warm Mediterranean palette, responsive (text‑left / viewer‑right on desktop, stacked on mobile)

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
```

## Product images
Real cut‑out PNGs live in `public/shoe_views/`:
`viewFront.png`, `viewSide.png`, `viewBack.png`, `viewTop.png`.
Replace them with your own (same names) to swap the product.

## Structure
```
src/
  App.jsx                      page shell + atmosphere
  App.css                      all styling
  components/
    HeroSection.jsx            layout + text + CTAs
    ShoeAngleViewer.jsx        viewer logic (preload, cycle, drag, controls)
    HologramPedestal.jsx       presentational pedestal / beam / glow
  hooks/
    useDragAngle.js            pointer drag/swipe → angle changes
```

Built with React + Vite.
