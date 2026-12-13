# Deployment

The site is a folder of static files. Any static host works; nothing runs on the server.

> **Nothing in this repository publishes automatically.** CI builds and tests the site and keeps the build as an artifact, but it does not deploy. Publishing to `cyndelherolt.fr` is a manual decision.

## Build

```bash
npm ci
NUXT_PUBLIC_SITE_URL=https://cyndelherolt.fr npm run generate
```

The output is in `.output/public/`:

- one `index.html` per page (`/work/uniservices/index.html`, `/fr/about/index.html`…),
- `404.html` for unknown addresses,
- `sitemap.xml` and `robots.txt`,
- hashed assets under `_nuxt/`, images, PDFs and icons.

`NUXT_PUBLIC_SITE_URL` sets canonical links, `hreflang` alternates, the sitemap and share-card URLs. Change it if the domain changes (see `.env.example`).

## Before the first publication

1. Fill in the hosting provider in `content/legal.ts` (required by French law for the legal notice).
2. Review [CONTENT_TODO.md](../CONTENT_TODO.md).
3. If content or styles changed since the last render, re-render the résumé PDFs and share cards: start `npm run dev`, then `npm run assets:render`.
4. Run `npm run check`, `npm run generate` and `npm run test:e2e`.
5. Keep the previous site: deploy the new one alongside it (another folder, branch or project) and switch only once it has been checked online.

## Options

### Current host (Apache, shared hosting)

Upload the contents of `.output/public/` (not the folder itself) to the web root. Add an `.htaccess`:

```apache
ErrorDocument 404 /404.html

# Long cache for fingerprinted assets, short for HTML.
<IfModule mod_headers.c>
  <FilesMatch "\.(avif|webp|woff2|js|css)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\.html$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

<IfModule mod_mime.c>
  AddType image/avif .avif
</IfModule>
```

Apache answers `/work` with a redirect to `/work/` (directory slash). Both work; the canonical links point to the form without a slash, which search engines resolve through the redirect.

### Cloudflare Pages, Netlify or GitHub Pages (free)

- Build command: `npm run generate`
- Output directory: `.output/public`
- Environment variable: `NUXT_PUBLIC_SITE_URL`
- Node version: 22

All three serve `404.html` for unknown paths and `index.html` for folders. A custom domain is configured in each provider's dashboard; DNS changes are the only step that affects the live site.

## Rollback

Static deploys are atomic on Cloudflare Pages, Netlify and GitHub Pages: re-deploy the previous build from the dashboard. On Apache, keep the previous upload in a dated folder and swap back.
