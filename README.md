# Muhammad Sohail — Personal Portfolio

A responsive multi-page portfolio built with Next.js (App Router), React, TypeScript and plain CSS. The UI follows the supplied Stitch desktop/mobile references and interaction-state specification.

**Status: Phases 0–6 implemented — final production optimization and deployment preparation.** Set `NEXT_PUBLIC_SITE_URL` to the real production origin before publishing.

## Requirements

- Node.js 18.18 or newer (20 or 22 recommended)
- npm 9 or newer

## Installation

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (also lints and type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run lint:css` | Design-system guard: only approved breakpoints, no undefined tokens, no raw hex outside tokens/decorative art |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run check` | lint + lint:css + typecheck |

## Routes

- `/` — Home and selected work
- `/about` — Profile, story, technical focus, learning journey
- `/experience` — Internship, education, progression, career direction\n- `/certifications` — Verified credentials and professional milestones
- `/contact` — Contact channels and validated email handoff form
- `/projects/msn-academy-lms` — LMS case study
- `/projects/asora-ecommerce` — Ecommerce case study
- `/projects/university-job-board` — University project case study

## Project structure

```
app/                 routes, layout, globals.css (ordered @imports only)
components/          React components
  motion/            variants, provider, Reveal / Stagger / StaggerItem
  hero/              HeroShell (intro state, spotlight, parallax), SplitWords, intro timing helper
  hero-3d/           3D hero: HeroVisual (fallback + loader), canvas, scene/
lib/site.ts          site data (links, projects, skills)
scripts/check-css.mjs   dependency-free CSS guard
styles/
  tokens/            colors, typography, spacing/layout/radius, effects, motion, breakpoints
  base/              reset, accessibility (focus, skip link, reduced motion)
  layout/            container and section rhythm
  components/        header, button, section heading, tag, project card, CTA band, page hero, footer
  pages/             home, about, experience, contact, case-study
  responsive/        tablet.css (<=900px) and mobile.css (<=700px), loaded last
docs/PHASE-0-REPORT.md   design-system foundation report
docs/PHASE-1-REPORT.md   motion system report
docs/PHASE-2-REPORT.md   3D hero report
docs/PHASE-2.1-REPORT.md advanced hero motion report
```

## Design system in brief

- **Colors** — `--color-*` tokens from the Stitch palette (`--color-bg #080b12`, `--color-accent #3b82f6`, `--color-primary #93c5fd`, …). Components never hard-code hex values; only the decorative CSS-built project art keeps its own one-off colors.
- **Typography** — Red Hat Text (display), Instrument Sans (body), Source Code Pro (labels): `--font-*`, size ramp `--fs-*`, `--lh-*`, `--tracking-*`.
- **Spacing & layout** — 4px scale `--space-1…16`, Stitch gutter aliases, and responsive layout tokens (`--container-max`, `--container-inset`, `--header-height`, `--section-pad-y`) that the mobile breakpoint overrides at `:root`.
- **Shape & depth** — `--radius-*`, `--shadow-*`, `--glow-*`, `--glass-*`, `--z-*`. Glow and glass tokens are reserved for later phases.
- **Motion** — `--dur-*` (150 / 200 / 240 / 450 ms), `--ease-*`, `--lift-*`, `--reveal-distance`, `--stagger-step`, composite `--transition-*`. Under `prefers-reduced-motion` every duration and distance token collapses to zero, and `--motion-allowed` becomes `0` for JavaScript/canvas code.
- **Breakpoints** — mobile ≤ 700px, tablet 701–900px, desktop ≥ 901px. Values are fixed (CSS cannot read variables in `@media`); `npm run lint:css` rejects any other.

## Motion system

- **Library:** `motion` (`import … from 'motion/react'`), loaded through `LazyMotion` + `m` components (`domAnimation` only) in `components/motion/motion-provider.tsx`.
- **Reusable pieces** (`components/motion/`): `variants.ts` (timing constants mirroring the CSS motion tokens, `fadeUp`, stagger, menu and status variants), `<Reveal>` (scroll reveal, once), `<Stagger>` + `<StaggerItem>` (staggered groups). They render the element itself (`as="article"` etc.), so existing CSS classes and layouts are untouched.
- **Page entrance:** `app/template.tsx` + `styles/layout/page-enter.css` (CSS keyframes using motion tokens, so content never waits for hydration).
- **Hover / press:** `styles/components/interactions.css`; pointer-only effects sit in `@media (hover: hover)`.
- **Rules:** only `opacity` and `transform` are animated; durations 150–450 ms; 12px maximum travel.
- **Reduced motion:** CSS tokens collapse to zero, Motion's `reducedMotion="user"` removes transform animation, and the card lift is disabled explicitly.

## 3D hero

- **Stack:** `three` + `@react-three/fiber` (no drei). The scene (`components/hero-3d/scene/`) is a sphere of ~320–880 points joined by neighbour links, a rim light and inner glow, 2–3 thin orbital rings with small nodes, and 48–140 ambient particles. Colors are read from the CSS tokens.
- **Loading:** `HeroVisual` renders the original CSS visual immediately (it is also the fallback). After the page is idle it checks WebGL support, then `next/dynamic` loads the canvas (client-only) and cross-fades it in behind the monogram and chips.
- **Quality tiers:** low (≤700px or weak tablets), medium, high — fewer points, lower pixel ratio and fewer rings on small screens.
- **Interaction:** slow idle spin, damped mouse parallax, a subtle hover response. Touch devices keep the idle motion only. Rendering pauses when the hero is off-screen.
- **Failure handling:** no WebGL, data-saver mode, load failure, render error or context loss all leave the static visual in place.
- **Reduced motion:** one static frame, no spin, no parallax, instant fade.
- **Tuning:** profiles live in `scene/types.ts` (`QUALITY_PROFILES`); camera and fit in `neural-core-canvas.tsx` / `scene/neural-core.tsx`.

## Hero motion (Phase 2.1)

- **Intro:** one CSS timeline (`styles/pages/hero-intro.css`, ≈2s desktop / ≈1.3s mobile): badge → "HELLO, I'M" → name (progressive clip reveal) → role → description (word by word) → 3D visual → chips → buttons → social links. It is pure CSS, so the text never waits for JavaScript. Elements opt in with `data-intro` + `intro(delay, duration)` from `components/hero/intro.ts`. Returning to the homepage via client-side navigation does not replay it.
- **Atmosphere:** soft breathing glow, two slow dust layers, a drifting grid, and a cursor spotlight. Mouse only; the spotlight and parallax run in one `requestAnimationFrame` loop that sleeps when idle and writes transforms directly (no React state).
- **3D core:** layered particles (inner shell, surface nodes that occasionally flash, near and far particles), travelling energy pulses along neural links, a soft pointer-driven light, breathing, ring precession, depth parallax and a hover energy response. See `components/hero-3d/scene/`.
- **Site-wide:** project-card tilt (mouse only), preview sheen, staggered section headings and about content, drifting CTA light, header that is transparent at the top and glass once scrolled.
- **Reduced motion:** the intro, atmosphere, chips, tilt and spotlight are removed; the 3D scene renders one static frame.

## Accessibility

Skip link and focusable `<main>`, `aria-current` on active navigation, `aria-controls` plus Escape-to-close on the mobile menu, `role="status"` on form success, decorative art hidden from assistive tech, enlarged tap area on small icon links, 2px `:focus-visible` ring, forced-colors fallbacks, reduced-motion support, and five low-contrast text colors raised to WCAG AA.

## Before publishing

1. Replace `email` in `lib/site.ts` with your real professional email address.
2. Replace `https://example.com` in `app/layout.tsx` (`metadataBase`) with your deployed domain.
3. Add project screenshots or a portrait if you want them; the current project visuals are CSS-built placeholders, not product screenshots.
4. Connect a server-side form provider if you want messages submitted without opening the visitor's email app.

## Notes

Project dates remain omitted because exact dates were not supplied. The University Job Board description is limited to the confirmed Next.js Software Engineering coursework project. Fonts load from Google Fonts via `<link>` in `app/layout.tsx`.


## Production SEO and deployment

- Set `NEXT_PUBLIC_SITE_URL` to the real canonical production origin before deployment.
- Page-specific metadata is centralized through `lib/seo.ts`.
- `app/robots.ts` and `app/sitemap.ts` provide crawler directives and a sitemap. The sitemap stays empty until a real site URL is configured.
- `app/opengraph-image.tsx` generates a branded social-sharing image.
- Person, WebSite, and project CreativeWork JSON-LD are included where appropriate.
- See `docs/DEPLOYMENT.md` for Vercel setup and post-deployment checks.
