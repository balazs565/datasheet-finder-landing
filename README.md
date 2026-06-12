# Datasheet Finder — Landing Page

Landing page for the [Datasheet Finder Chrome extension](https://chromewebstore.google.com/detail/njilepagmjldaijldafbelpbojjnhgna), shipped in two editions from one codebase:

- **`/` (main)** — the **"console"** redesign: left-anchored asymmetric layout, Space Grotesk + IBM Plex Mono, hairline rules, mixed corner language (sharp edges, single cut corners), and the 30-second promo film embedded as site furniture — a chrome-less "demo feed" with a synced, seekable chapter rail.
- **`/classic.html` (fallback)** — the original dark SaaS-style landing page, kept fully working and untouched.

## Stack

- **React 18 + TypeScript + Vite** (multi-page build: `index.html` + `classic.html`)
- **Tailwind CSS** — console + classic + paper tokens in `tailwind.config.js`
- **Framer Motion** — scroll reveals, search-demo choreography
- **React Three Fiber + Three.js** — knowledge-graph backdrop (shared by both editions)

## Commands

```sh
npm install
npm run dev       # dev server (serves both / and /classic.html)
npm run build     # type-check + production build → dist/
npm run preview   # serve the production build
```

> Note: after editing `tailwind.config.js`, restart the dev server — the config is not hot-reloaded.

## Architecture notes — console edition (`src/site/`)

- **Film integration** ([FilmReel.tsx](src/site/FilmReel.tsx)): `public/promo.mp4` (30 s, rendered from `datasheet-finder/promo-video/`) plays muted in a bracketed viewport with a mono timecode and hairline progress rule — no native controls. The chapter rail beside it is generated from `FILM_CHAPTERS` in [src/lib/data.ts](src/lib/data.ts), whose timestamps mirror the GSAP scene timeline in the video project; chapters highlight in sync with playback and seek on click. Playback follows an IntersectionObserver (plays in view, pauses off-screen) and resumes after tab-visibility changes; `prefers-reduced-motion` disables autoplay.
- **Search showcase** ([SearchPanel.tsx](src/site/SearchPanel.tsx)): the self-typing vendor-query demo. Vendor/brand names appear here only — the rest of the page copy is deliberately vendor-neutral.
- **Design system**: `con-*` component classes in [src/index.css](src/index.css) (mono section indices, cut-corner panels, sharp buttons). The `font-display` (Space Grotesk) family is applied on the console root only, so the classic edition keeps Inter.
- **SEO**: meta/OG/JSON-LD in `index.html`; `classic.html` is `noindex`. Update the canonical URL when the production domain is known (currently `datasheetfinder.app` placeholder).

> `src/doc/` contains an earlier, unreferenced "interactive datasheet" design experiment (paper-sheet page-flip). It is not wired to any entry point and can be deleted or revived freely.
