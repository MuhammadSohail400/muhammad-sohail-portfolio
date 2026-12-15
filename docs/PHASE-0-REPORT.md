# Phase 0 report — design-system foundation

## Result
Layout, content, routes and behaviour are unchanged. Against the original build, all 22 screenshots (7 routes × desktop 1440 / tablet 768 / mobile 390, plus the open mobile menu) keep identical dimensions; the largest per-pixel color change is 28/255, on small text affected by the contrast fixes. Intended visible changes are listed below.

## Intentional visible changes
1. **Contrast fixes (WCAG AA 4.5:1).** Five text colors failed (3.0–4.4:1): `#667991`, `#63748b`, `#5f7189` (input placeholder), `#526782`, `#4e6380`. The first four now use `--color-text-dim` (#6a7e99); `#4e6380` stays as decorative `--color-text-faint` on numerals hidden from assistive tech. The small "Software & AI Engineer" label under the logo also uses `--color-text-dim`. Revert by editing one token.
2. **Near-duplicate colors merged** (≤ ~15/255 apart; about 60 one-off greys became ~10 text tiers; panel backgrounds `#0d1421/#0d1522` → `#0d1523`).
3. **Hero chips (≤ 900px only).** "Full-stack systems" and "Applied AI" covered text inside the hero core on tablet and mobile; they now sit on the orbit rim. Desktop is untouched.
4. **Easing** on hover transitions now uses the Stitch curve `cubic-bezier(.2,0,0,1)` instead of the browser default `ease`.
5. Hover lifts (`translateY`) are disabled under reduced motion (the Stitch spec requires `transform: none`).
6. Dark `color-scheme` and `theme-color` (native scrollbars and form controls follow the dark UI).

## Modified / added files
**Replaced:** `app/globals.css` (was one minified 19 KB line; now only ordered `@import`s), `eslint.config.mjs`, `package.json`, `README.md`.
**Edited (attributes/imports only):** `app/layout.tsx` (fonts via `<link>` with `display=swap`, skip link, `<main id>`, viewport export), `components/header.tsx` (`aria-current`, `aria-controls`, Escape closes menu), `components/project-card.tsx` (art `aria-hidden`, descriptive icon-link labels, tap area), `components/case-study.tsx` (art `aria-hidden`, unused imports removed), `components/contact-form.tsx` (`role="status"`), `components/footer.tsx` and `app/page.tsx` (unused imports; hero visual `aria-hidden`), `app/experience/page.tsx` (decorative numerals `aria-hidden`).
**Added:** `styles/**` (22 CSS files), `scripts/check-css.mjs`, `docs/PHASE-0-REPORT.md`, `public/.gitkeep`, `package-lock.json`.
**Untouched:** `lib/site.ts`, all other pages, `next.config.ts`, `tsconfig.json`.

## Dependencies
- **Added (dev):** `@eslint/eslintrc ^3.2.0` — needed to run `eslint-config-next@15` with ESLint 9 flat config.
- **Moved:** `@types/node`, `@types/react`, `@types/react-dom` from `dependencies` to `devDependencies`.
- **Removed:** none. No runtime dependencies added. Added `engines.node >= 18.18`.

## Pre-existing problem fixed
`npm run lint` crashed before (config imported `eslint-config-next/core-web-vitals`, which does not exist in v15), and `next build` printed the same ESLint error. Lint now runs and `next build` performs its lint step.

## Findings left for later phases (not changed)
- Stitch navbar: transparent at top, glass after scrolling; the site is always glass. (Needs a scroll listener.)
- Stitch project-card hover: image zoom 1.03 + accent border; the site lifts 4px. Token `--scale-image-hover` is reserved.
- Stitch scroll-reveal (450ms, 12px) and the form's loading/success states are not implemented; tokens exist.
- Stitch type scale and 8–24px radii differ from the implemented UI (82px hero, square cards); the implemented look was preserved and both are tokenised.
- Many mono labels are 7–10px. Legible-size decision deferred to avoid layout change.
- The home hero subtitle is an `<h2>`; consider a `<p>`.
- At ≥1440px the "Full-stack systems" chip clips ~3px of "MS / 2026" (pre-existing; hero is replaced in Phase 1).
- Irregular legacy spacings (9, 13, 15, 17, 22px…) remain raw rather than snapped to the scale, to keep layout identical.
- Fonts could move to `next/font` once builds have network access to Google Fonts.
