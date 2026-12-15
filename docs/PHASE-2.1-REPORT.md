# Phase 2.1 report — advanced hero motion & immersive 3D

## Hero text and choreography
CSS-only timeline (works before hydration, no JS needed). Desktop ≈ 2.0s, mobile ≈ 1.3s (`--intro-scale: .65`).

| t (ms) | Element | Effect |
| --- | --- | --- |
| 120 | Availability badge | fade + scale 0.94 → 1 |
| 240 | "HELLO, I'M" | left-to-right clip reveal |
| 340 / 540 | "Muhammad" / "Sohail." | progressive clip reveal (keeps typography and kerning) |
| 450 | 3D visual container | fade + scale in (3D canvas cross-fades once loaded; never blocks text) |
| 800 | Role line | rise |
| 950 + 22/word | Description | word-by-word rise |
| 1000 / 1150 | Floating chips | rise, then slow float loop |
| 1150 | Name underline | draws left to right |
| 1250 / 1340 | View Projects / Contact Me | rise |
| 1480 / 1560 | GitHub / LinkedIn | rise |

Name: slow blue gradient sheen (9s, alternating), soft glow, gradient underline. The dot keeps the accent color. Playing state is remembered at module level, so returning to the homepage by in-app navigation does not replay the intro (a full page reload does).

## 3D neural core upgrades
- **Depth & lighting:** soft light that follows the pointer shades points (lit/shadow side), far-side fade, silhouette rim and inner glow that breathe.
- **Particle layers (4):** inner shell seen through the body, surface nodes, near particles, far particles. Layers parallax at different rates.
- **Energy pulses:** comet-like pulses travel along random chains of neural links (shader, additive, no CPU per-frame work).
- **Node flashes:** about 1 in 5 surface points occasionally brightens and swells.
- **Rings:** three speeds (one counter-rotating), small precession wobble, nodes that pulse.
- **Hover energy:** brighter rim/links/pulses, faster pulses and rings, particles drawn slightly inward, small expansion, then smooth return.
- **Entrance:** scale/opacity ramp over 1.5s (instant when motion is reduced).
- Quality tiers now also scale inner points and pulse paths (`scene/types.ts`).

## Atmosphere and interaction
- Cursor spotlight (translate3d, lerped), glow/grid parallax, drifting grid (one tile every 60s), two dust layers, breathing glow. Mouse pointers only, `pointer-events: none`, loop sleeps when settled.
- Floating chips: float loop + hover (scale 1.045, accent border, glow). Hero CTAs: directional arrow motion, blue hover glow, pressed state, visible focus ring. Social links: underline sweep.

## Site-wide
Project-card tilt (mouse only, springs), preview sheen on hover, tag lift, staggered section headings and home about content, drifting CTA light, header transparent at the top / glass when scrolled (Stitch spec), nav underline and button glow.

## Files
**New:** `components/hero/{hero-shell.tsx, split-words.tsx, intro.ts}`, `components/hero-3d/scene/{dots.tsx, energy-pulses.tsx}`, `styles/pages/hero-intro.css`, `docs/PHASE-2.1-REPORT.md`.
**Modified:** `app/page.tsx`, `components/hero-3d/hero-visual.tsx`, `components/hero-3d/scene/{core-sphere, particle-field, orbit-rings, neural-core}.tsx`, `scene/{geometry, shaders, types}.ts`, `components/{header, project-card, section-heading}.tsx`, `styles/pages/home.css`, `styles/layout/page-enter.css`, `styles/components/{header, interactions, cta-band}.css`, `styles/responsive/mobile.css`, `app/globals.css`, `scripts/check-css.mjs`, `README.md`.
Phase 0, 1 and 2 behaviour is preserved.

## Dependencies
None added. Home first-load JS: 126 kB → 131 kB (motion hooks, hero shell, intro helpers). The 3D chunk stays lazy.

## Verification
- `npm run lint` 0 errors / 0 warnings; `lint:css`, `tsc --noEmit` pass; `npm run build` passes 10/10 (after clean `npm ci`).
- Real-browser (headless Chrome with mouse-like pointer emulation): intro timeline captured at 0–2400ms on desktop and mobile; spotlight and parallax move; 3D reacts to pointer position; chip, CTA, social, nav and tag hovers; keyboard focus ring on CTAs; card tilt and reset; header state flips on scroll; Contact Me and View Projects work; no intro replay on SPA return; reduced motion removes every animation and keeps text visible; touch emulation has no spotlight, no far dust, no overflow.
- No horizontal overflow at 13 widths × 7 routes; no application console errors; Phase 1 and Phase 2 regression suites re-run and pass (reveals, stagger, menu, WebGL loss, blocked chunk, no-WebGL, reduced motion, remount leaks).
- Correction to Phase 2: headless Chrome reports no mouse hover, so that earlier mouse-parallax check only exercised idle animation. Pointer parallax is now genuinely tested with emulated hover/fine-pointer, and works.

## Known limitations
- The sandbox renders with CPU only (a bare page reaches ~20 fps), so the recording is choppy and frame-blended; real GPUs are much smoother. Frame rate on real phones is untested.
- A full page reload replays the intro; only in-app returns skip it.
- The header is now transparent at the very top of every page (as in the Stitch spec); it was always glass before.
- Fonts could not load in the sandbox; screenshots use fallback fonts.
- Chip hover relies on `(hover: hover)`; touch devices show only the float motion.
