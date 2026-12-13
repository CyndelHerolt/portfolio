# Roadmap

Improvements identified while building the site, roughly in order of value.

## Content

- Real screenshots of UniServices with fictional data (a seeded demo instance), shown with the `devices` and `figure` blocks, to complement the drawn plates.
- A second in-depth case study on a personal project with a public demo (for example Reenova, once redeployed).
- Short write-ups ("notes") on technical topics from UniServices: the widget registry, JWT in HTTP-only cookies, the academic-year context. They would show reasoning without exposing internal code.
- Per-photo captions for the series that have only places today.

## Product

- Print styles for case studies, so a recruiter can save one as PDF.
- An RSS or JSON feed if notes are added.
- Optional: `prefers-contrast: more` variant of the palette.

## Performance

- Reach 95 on mobile Lighthouse for every page (today 87–95, see `docs/TEST_REPORT.md`): first measure on the production host (HTTP/2, Brotli, CDN), then reduce what loads before first paint.
- Subset the fonts to Latin and Latin-1 Supplement only, drop the faces that are rarely used, and preload the two faces used above the fold.
- A lighter i18n setup: the vue-i18n runtime and message compiler are the largest part of the main JavaScript chunk.
- Split the photography catalogue (203 photographs with alternative text in two languages) so the home page only loads its six featured photographs.
- Measure with Lighthouse CI in GitHub Actions on every pull request, with budgets.

## Engineering

- Component tests with `@nuxt/test-utils` for the case-study blocks.
- Visual regression screenshots (Playwright) for the home page and one case study, in both themes.
- Automate `npm run assets:render` in CI and fail when the committed PDFs or share cards are out of date.
- Dependabot or Renovate for dependency updates.
- Choose and add a licence for the code.

## Deployment

- Deploy previews for pull requests (Cloudflare Pages or Netlify), once a host is chosen.
- Security headers (CSP with hashes for the inline theme script, HSTS) at the host level.
