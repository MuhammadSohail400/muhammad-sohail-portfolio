# Phase 2 report — interactive 3D hero

## What was built
A "neural core" rendered with Three.js through React Three Fiber, placed behind the existing hero visual (monogram, labels, chips stay as HTML).

- **Sphere:** Fibonacci-lattice points, nearest-neighbour links, dark translucent body, rim light, inner glow. Points and links fade on the far side (custom tiny shaders), which gives depth without extra geometry.
- **Rings:** 3 thin tilted orbital rings (2 on low), each rotating slowly; two carry a small node.
- **Particles:** ambient shell of floating points (one draw call), drifting against the core for parallax.
- **Colors:** read from the Phase 0 tokens (`--color-accent`, `--color-accent-hover`, `--color-primary`, `--color-bg-raised`).
- **Interaction:** slow idle spin and bob; damped mouse parallax (rotation + depth offsets); hover on the visual brightens links/rim and speeds motion slightly. Pointer state lives in a mutable ref, so React never re-renders per frame.

| Tier | When | Points | Links/pt | Ambient | Rings | Max DPR |
| --- | --- | --- | --- | --- | --- | --- |
| low | ≤700px, or ≤900px with ≤4 cores | 320 | 2 | 48 | 2 | 1.25 |
| medium | ≤900px, or ≤4 cores | 600 | 2 | 90 | 3 | 1.5 |
| high | desktop | 880 | 2 | 140 | 3 | 1.75 |

## Loading, fallback and failure handling
1. Server HTML contains the full CSS hero visual → no layout shift, text never waits for 3D.
2. After idle (≤2s) the client checks WebGL and data-saver, then dynamically imports the canvas.
3. When the first frames render, the canvas cross-fades in and the CSS circle/orbits fade out (`.is-3d`).
4. No WebGL / data-saver / chunk load failure / render error / context loss → the static visual stays (or returns).
5. Rendering pauses off-screen; reduced motion renders one static frame.

## Files
**New:** `components/hero-3d/` — `hero-visual.tsx`, `hero-3d-boundary.tsx`, `use-hero-3d.ts`, `neural-core-canvas.tsx`, `scene/{neural-core, core-sphere, orbit-rings, particle-field}.tsx`, `scene/{geometry, shaders, theme, types}.ts`; `styles/pages/hero-3d.css`; `docs/PHASE-2-REPORT.md`.
**Modified:** `app/page.tsx` (hero visual → `<HeroVisual />`, unused import), `app/globals.css` (one import), `styles/pages/home.css` (`.chip-code` moved up 36px so it no longer clips the "MS / 2026" label), `package.json`, `package-lock.json`, `README.md`.
Phase 0 and Phase 1 files are unchanged and fully included.

## Dependencies
Added: `three`, `@react-three/fiber` (runtime), `@types/three` (dev). `@react-three/drei` was not needed.
Weight: home first-load JS grows only 123 kB → 126 kB (loader, capability checks); the scene itself is a separate client-only chunk of roughly 190 kB gzipped, fetched after the page is idle.

## Verification
- `npm run lint` 0 errors / 0 warnings; `lint:css`, `tsc --noEmit` pass; `npm run build` passes (10/10 pages).
- Rendered in headless Chrome at 1440 / 768 / 390: scene ready, canvas sized to the visual, no console errors, no horizontal overflow (also 14 widths × 7 routes).
- Hero text/load event ~150–480ms; the 3D scripts are requested after the load event.
- Idle animation changes the frame; mouse position changes it further; CTA buttons remain hit-testable above the canvas.
- 5× navigation home ↔ about: one canvas, no warnings (no leaked contexts).
- WebGL context loss, blocked 3D chunk and disabled WebGL all leave a working static hero.
- Reduced motion: identical frames over 1.5s with mouse movement.
- Phase 1 re-tested: reveals, stagger, hover, mobile menu, form message, reduced motion.

## Known limitations
- Frame rate was not measurable: headless Chrome renders WebGL in software. Profiles were sized conservatively (≤ 880 points, single-digit draw calls); please check on a real phone.
- Fonts could not load in the sandbox; screenshots use fallback fonts.
- On tablets the canvas is wider than its column (so the rings fit) and is clipped by the hero; it sits behind the text and ignores pointer events.
- Touch devices get idle motion only (no gyroscope / drag).
- The CSS visual remains in the DOM under the canvas (hidden by opacity) so the fallback can return instantly.
