# Elementum — Landing Page

A responsive React implementation of the "Elementum" Figma design (assignment submission).

Built with **React + Vite**, plain CSS (component-scoped stylesheets), no UI framework.

## Structure

```
src/
  components/
    Navbar.jsx / .css          nav bar with mobile hamburger menu
    Hero.jsx / .css            headline + scattered team photo cluster
    AvatarCluster.jsx / .css   reusable scattered-photo layout (hero + testimonials)
    FeatureSplit.jsx / .css    reusable image/text row (used twice, normal + reversed)
    JourneySection.jsx / .css  wraps the two FeatureSplit blocks + connecting squiggle
    OfferSection.jsx / .css    "What we can offer you" list
    TestimonialSection.jsx     customer quote card
    SiteFooter.jsx / .css      newsletter signup + footer (shared mint background)
    Decorations.jsx            shared SVG pieces: squiggle, triangle, blob, arrow, quote
  data/avatars.js              placeholder photo data (positions/sizes)
  styles/global.css            design tokens (colors, type, spacing) + resets
```

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview   # serve the production build locally
```

## Deploy to Vercel

**Option A — CLI (fastest):**
```bash
npm i -g vercel
vercel        # first deploy, follow prompts
vercel --prod # promote to production URL
```

**Option B — Dashboard:**
1. Push this folder to a GitHub repo.
2. Go to vercel.com -> New Project -> import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist` (already set in `vercel.json`).
4. Deploy — you'll get a live `*.vercel.app` URL.

## Notes

- Avatar photos are placeholder images from `pravatar.cc` / Unsplash — swap the URLs in `src/data/avatars.js` and `src/components/JourneySection.jsx` for real photography before shipping.
- Fonts: **Kalam** (display/headings, matches the hand-drawn headline style) + **Poppins** (body/UI), loaded from Google Fonts.
- Fully responsive: tested breakpoints at ~860px (tablet) and ~520-720px (mobile), including nav collapse, stacked feature rows, and reflowed footer columns.
- Reduced-motion users get transitions/animations minimized automatically (`prefers-reduced-motion`).
