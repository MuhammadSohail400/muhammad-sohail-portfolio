# Phase 1 report — motion & animation system

## Animations implemented
| Area | Behaviour | Where |
| --- | --- | --- |
| Page entrance | 12px rise + fade, 450ms, same on every route (CSS, replays on navigation) | `app/template.tsx`, `styles/layout/page-enter.css` |
| Scroll reveal | Section headings, home/about/contact/case-study blocks fade up once when entering the viewport | `<Reveal>` in `SectionHeading`, pages, `case-study.tsx` |
| Stagger (60ms step) | Project cards, skill panels, about domain cards, learning list, experience timeline, progress cards, career-direction cards, case-study overview, architecture nodes, feature grid, process steps | `<Stagger>` / `<StaggerItem>` |
| Project card | 4px lift via Motion `whileHover`; project art zooms 1.03 (Stitch spec); border turns accent | `project-card.tsx`, `interactions.css` |
| Buttons | Existing lift + new pressed state (scale .98) | `interactions.css` |
| Navigation | Underline grows from the left on hover and stays on the active link | `interactions.css` |
| Mobile menu | Fade + 8px drop in, quicker exit (`AnimatePresence`); Escape, links and route change still close it | `header.tsx` |
| Social / icon links, tags, case "next" links, contact icons | Subtle lift, color or border transitions; arrow nudges | `interactions.css` |
| Contact form | Error / success messages fade in and out | `contact-form.tsx` |

Not added on purpose: a loading screen or route-exit transitions (pages are static and instant, so they would only slow navigation), and certification cards (no such section exists in this project).

## Files
**New:** `components/motion/{variants.ts, motion-provider.tsx, reveal.tsx}`, `app/template.tsx`, `styles/layout/page-enter.css`, `styles/components/interactions.css`, `docs/PHASE-1-REPORT.md`.
**Modified:** `app/layout.tsx` (provider), `app/page.tsx`, `app/about/page.tsx`, `app/experience/page.tsx`, `app/contact/page.tsx`, `components/{section-heading, project-card, header, contact-form, case-study}.tsx`, `app/globals.css` (two imports), `styles/components/project-card.css` (card lift moved to Motion), `styles/tokens/motion.css` (`--scale-press`, comments), `scripts/check-css.mjs` (allows `(hover: hover)`), `README.md`, `package.json`, `package-lock.json`.

## Dependencies
Added: `motion` ^15 (runtime). Nothing removed. Home route First Load JS: 106 kB → 123 kB.

## Verification
- `npm run lint`: 0 errors, 0 warnings. `npm run lint:css`, `tsc --noEmit`: pass. `npm run build`: passes, 10/10 pages.
- Layout parity: every page screenshot at 1440 / 768 / 390 has exactly the Phase 0 dimensions; remaining pixel differences are the new active-nav underline and anti-aliasing on animated text.
- Browser tests: below-fold items start hidden and reveal after scroll; cards stagger (0.2 → 1.0 opacity across ~150ms steps); card, tag, link and nav hovers fire; mobile menu enters, exits and navigates; form errors animate; no horizontal overflow at 14 widths × 7 routes; no console errors from the app.
- Reduced motion: page entrance duration ≈ 0, no vertical offsets, card lift disabled.

## Known limitations
- Scroll-reveal content is hidden until JavaScript hydrates (below the fold only, but without JS it stays invisible).
- Hover effects were verified in headless Chrome by unwrapping the `(hover: hover)` block, because headless reports no hover; real touch devices were not available.
- Fonts could not load in the sandbox, so motion was checked with fallback fonts.
- The hero visual is untouched (Phase 2).
