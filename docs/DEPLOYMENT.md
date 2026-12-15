# Production deployment

## 1. Requirements

- Node.js 20 or newer (the project declares Node.js 18.18+).
- npm.
- A Git repository containing this project.

## 2. Configure the canonical site URL

Before deploying, add this environment variable in your local `.env.local` and in the Vercel project settings:

```env
NEXT_PUBLIC_SITE_URL=https://your-real-domain.example
```

Replace the example with the exact production origin, including `https://` and without a trailing slash. Do not use a preview URL as the canonical production domain.

This value is used for canonical metadata, Open Graph URLs, the sitemap, and the robots sitemap reference. Until it is configured, the sitemap intentionally returns no URLs and canonical absolute URLs are omitted rather than publishing an invented domain.

## 3. Install and verify locally

```bash
npm ci
npm run check
npm run build
npm run start
```

Open the local site and check the homepage, About, Experience, Certifications, Contact, and all three project case-study routes.

## 4. Deploy to Vercel

1. Push the project to a Git provider repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Keep the detected Next.js framework preset.
5. Add `NEXT_PUBLIC_SITE_URL` under **Environment Variables** using the real production origin.
6. Deploy.
7. After deployment, open the production URL and verify all routes and downloadable assets.

No deployment has been performed by this project change.

## 5. Configure a custom domain

1. In the Vercel project, open **Settings → Domains**.
2. Add the domain you own.
3. Apply the DNS records Vercel displays at your domain registrar.
4. Wait for Vercel to confirm the domain.
5. Update `NEXT_PUBLIC_SITE_URL` to the final canonical domain and redeploy.

## 6. Post-deployment verification

- Check `/robots.txt` and `/sitemap.xml`.
- Inspect page titles, descriptions, canonical URLs, and social preview metadata.
- Test the generated Open Graph image at `/opengraph-image`.
- Test all internal navigation and external project links.
- Download `/resume.pdf` and verify each certificate asset.
- Test the contact form. It opens a visitor's configured email application; it does not send messages to a server.
- Test the site on mobile and desktop.
- Run Lighthouse against the live deployment and record the actual scores.

## 7. Environment and secrets

`NEXT_PUBLIC_SITE_URL` is a public URL, not a secret. Do not commit `.env.local` or any credentials. The repository `.gitignore` excludes `.env*` files.
