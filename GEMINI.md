# Portfolio — Project Guide

Single-page static developer portfolio for Jhon Lorrence Sangalang, centered on **Dahan** and deployed free on Cloudflare Pages (`https://jlsangalang.pages.dev`).

## Stack
- **Runtime:** React 19 + TypeScript + Vite 8 + plain CSS (zero UI/icon/CSS frameworks)
- **Hosting:** Static output (`dist/`) on Cloudflare Pages (₱0, no backend or database)

## Commands
- `npm run dev` — start local Vite dev server
- `npx tsc -b` — strict TypeScript check across app and Vite config
- `npm run build` — typecheck + production bundle to `dist/`
- `npm run preview` — preview built `dist/` locally

## Structure
- `index.html` — metadata, Open Graph tags, Google Fonts preconnect, pre-paint `<meta name="color-scheme">` FOUC guard
- `public/_headers` — Cloudflare Pages security and immutable asset caching headers
- `public/favicon.svg` — site icon
- `src/assets/screenshots/` — optimized WebP + PNG fallback mobile screenshots of Dahan
- `src/data/portfolio.ts` — single source of truth for personal links, Dahan case study, screenshots, and engineering principles
- `src/hooks/` — `useTheme` (system default + 2-state override) and `useManilaTime` (`Asia/Manila` live clock)
- `src/components/` — modular semantic sections + native `<dialog>` screenshot viewer + inline SVG icons
- `src/styles/` — design tokens (`tokens.css` with `light-dark()` + fallbacks) and layout styles (`main.css`)

## Boundaries
- Keep this a tight 4-section 1-page site (Hero, Dahan centerpiece, How I Build, Contact Footer).
- No skill percentage bars, placeholder "Coming Soon" cards, tool-logo grids, or backend contact forms.
- Before changing core logic or debugging issues, read `GOTCHAS.md`.
