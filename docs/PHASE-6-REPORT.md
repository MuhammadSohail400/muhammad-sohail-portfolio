# Phase 6 — Production Optimization, SEO & Deployment Preparation

## Implemented

- Added a shared page-metadata helper with unique titles, descriptions, Open Graph metadata, and canonical paths when a real production URL is configured.
- Replaced the hard-coded `https://example.com` metadata base with the `NEXT_PUBLIC_SITE_URL` environment setting. No production domain was assumed.
- Added `robots.txt` and `sitemap.xml` route handlers. The sitemap intentionally returns no URLs until the canonical production origin is configured.
- Added a generated 1200 × 630 branded Open Graph image.
- Added Person and WebSite JSON-LD to the root layout and CreativeWork JSON-LD to project case studies.
- Added page metadata for About, Experience, Contact, Certifications, and all three project case studies.
- Corrected the terminal's contact command so it displays the configured portfolio email rather than stale “not configured” text.
- Clarified the contact form's real behavior: it prepares a message in the visitor's email application and does not send through a server-side email service.
- Added Vercel deployment and post-deployment verification instructions.
- Updated README status and ignored generated Vercel / TypeScript build artifacts.

## Configuration required before publishing

Set `NEXT_PUBLIC_SITE_URL` to the actual production origin in local `.env.local` and Vercel project environment settings. Example format:

```env
NEXT_PUBLIC_SITE_URL=https://your-real-domain.example
```

Replace the example with the domain actually used. Canonical URLs and sitemap entries are intentionally withheld until this is configured.

## Checks executed

- `npm run lint:css` — PASS (32 CSS files, 190 tokens, approved breakpoints).
- `npm run lint` — ATTEMPTED, BLOCKED: `eslint` executable was unavailable because dependency installation did not complete.
- `npm run typecheck` — ATTEMPTED, BLOCKED: TypeScript reported missing type-definition packages (`estree`, `json-schema`, `json5`, `node`, `react`, `react-dom`, `three`, and related types) from the incomplete `node_modules`.
- `npm run build` — ATTEMPTED, BLOCKED: `next` executable was unavailable because dependency installation did not complete.
- `npm ci` — ATTEMPTED, timed out before completing.
- Lighthouse, browser matrix, and live deployment — NOT RUN: no production domain or browser test environment was supplied.

The ZIP supplied for this phase included a pre-existing `.next` build/cache directory. It was excluded from the change package. No deployment was performed.
