# A R Mahin — Portfolio 2026

Next.js (App Router) portfolio. No database: every section reads from one file.

## Run

```
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content

All text, links, education, experience, skills and products live in `src/data/data.ts`.
Pages read it through `getProfile()`, and `/api/profile` serves the same data as JSON.

- Portrait: `public/images/mahin.webp`
- Doddle3D logo: `public/images/doddle3d.webp`
- Certificates: add `school` and `year` to a PSC/JSC entry to show them.

## Structure

- `src/app/page.tsx` — assembles the sections
- `src/components/` — Intro, ProfileHero, Education, Divider, ProductSlide, Contact, Nav, Reveal
- `src/app/globals.css` — the whole design system
- `src/app/topo/[seed]` — generated contour-line backgrounds
- `reference/static-preview.html` — the earlier single-file design
