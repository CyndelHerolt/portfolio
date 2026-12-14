# Test report

> **14 December 2026: the site was redesigned** (printed-matter direction, photography page removed). The checks and Lighthouse figures of the redesign are in the section below. The figures and manual checks further down were measured on the previous design (13 December) and are kept for history only.

## Redesign, 14 December 2026

Run in Ubuntu (WSL), Node 24, Playwright's Chromium headless shell.

| Check                                                       | Result                          |
| ----------------------------------------------------------- | ------------------------------- |
| Formatting, lint, types                                     | 0 errors                        |
| Unit tests (Vitest)                                         | 25 / 25 passed                  |
| Static generation                                           | 46 routes prerendered, no error |
| End-to-end (Playwright, incl. axe in light and dark themes) | 90 passed, 1 skipped, 0 failed  |

Lighthouse 13 (Microsoft Edge headless, Windows 11, static build served locally with gzip; not the production host):

| Mode    | Page              | Perf | A11y | Best pr. | SEO | LCP   | CLS   | TBT   |
| ------- | ----------------- | ---- | ---- | -------- | --- | ----- | ----- | ----- |
| mobile  | /                 | 83   | 100  | 100      | 100 | 3.9 s | 0.002 | 10 ms |
| mobile  | /work/uniservices | 82   | 100  | 100      | 100 | 4.1 s | 0.001 | 0 ms  |
| mobile  | /contact          | 89   | 100  | 100      | 100 | 3.2 s | 0.004 | 0 ms  |
| mobile  | /fr/about         | 81   | 100  | 100      | 100 | 4.1 s | 0.037 | 0 ms  |
| mobile  | /resume           | 92   | 100  | 100      | 100 | 2.9 s | 0.002 | 0 ms  |
| desktop | /                 | 98   | 100  | 100      | 100 | 0.8 s | 0.077 | 0 ms  |
| desktop | /work/uniservices | 99   | 100  | 100      | 100 | 0.9 s | 0.002 | 0 ms  |
| desktop | /contact          | 98   | 100  | 100      | 100 | 0.6 s | 0.093 | 0 ms  |
| desktop | /fr/about         | 99   | 100  | 100      | 100 | 0.8 s | 0.002 | 0 ms  |
| desktop | /resume           | 100  | 100  | 100      | 100 | 0.6 s | 0.006 | 0 ms  |

Mobile performance is below 90 on four pages: the largest paint is a photograph (simulated slow 4G). One run per page; scores vary between runs.

Date: 13 December 2026. Everything below was run on the static build (`npm run generate`), served locally by `scripts/serve-static.mjs` with gzip, on Windows 11 with Microsoft Edge (Chromium). Nothing here has been measured on the production host yet: numbers there will depend on its compression, caching and latency.

## Automated checks

| Check                         | Command                | Result                          |
| ----------------------------- | ---------------------- | ------------------------------- |
| Lint                          | `npm run lint`         | 0 errors                        |
| Formatting                    | `npm run format:check` | all files formatted             |
| Types (strict)                | `npm run typecheck`    | 0 errors                        |
| Unit tests (Vitest)           | `npm test`             | 26 / 26 passed                  |
| End-to-end (Playwright, Edge) | `npm run test:e2e`     | 98 passed, 1 skipped, 0 failed  |
| Static generation             | `npm run generate`     | 50 routes prerendered, no error |

The skipped end-to-end test is the mobile menu test on the desktop project (it only applies to the mobile project, where it passes).

### What the unit tests cover

- English and French translations have the same keys, no empty strings; content objects have the same shape in both languages.
- Project slugs are unique and URL-safe; case-study sections match between languages; every project has a cover or a drawn plate, and a share card per language.
- Every referenced image exists in the manifest and on disk, has alternative text in both languages, and **every published image file is under 500 kB**.
- Photo ids are unique, featured photos exist, dates are ISO; experience is sorted; social links use HTTPS.
- Image URL, `srcset` and width helpers; date formatting.

### What the end-to-end tests cover

- All 22 pages (11 in English, 11 in French): status 200, one `h1`, correct `lang`, canonical and `x-default` links, **no console error after hydration** (catches server/client mismatches) and no unresolved translation placeholder.
- Custom 404 page with status 404; sitemap lists every page; résumé PDFs are served; content readable without JavaScript.
- Language switch keeps the current page; skip link; header navigation; mobile menu opens and closes with Escape.
- Photo viewer: keyboard navigation, Escape, focus returns to the last viewed thumbnail; theme toggle; copy e-mail; reduced motion.
- **Accessibility (axe-core, WCAG 2.2 A/AA rules)**: all 22 pages in light and dark themes, plus the open photo viewer: no violations.
- **No horizontal scrolling** on every page at 320, 375, 390, 768, 1024, 1440, 1920 and 2560 px.

## Lighthouse (measured)

Measured on the previous design: obsolete since the 14 December redesign.

Lighthouse 12, Edge headless, three runs per page and preset. The table shows the three runs; the mobile preset simulates a mid-range phone on a slow 4G connection.

| Page                | Preset  | Performance  | Accessibility | Best practices | SEO | LCP (s)   |
| ------------------- | ------- | ------------ | ------------- | -------------- | --- | --------- |
| `/`                 | mobile  | 87 / 88 / 87 | 100           | 100            | 100 | 3.2       |
| `/work/uniservices` | mobile  | 92 / 92 / 92 | 100           | 100            | 100 | 2.7       |
| `/photography`      | mobile  | 95 / 89 / 92 | 100           | 100            | 100 | 2.4 – 3.5 |
| `/fr/about`         | mobile  | 89 / 89 / 90 | 100           | 100            | 100 | 3.2       |
| `/resume`           | mobile  | 95 / 95 / 95 | 100           | 100            | 100 | 2.4       |
| `/`                 | desktop | 99 / 99 / 99 | 100           | 100            | 100 | 0.7 – 0.8 |
| `/work/uniservices` | desktop | 100          | 100           | 100            | 100 | 0.6 – 0.7 |
| `/photography`      | desktop | 99 / 99 / 99 | 100           | 100            | 100 | 0.7 – 0.9 |
| `/fr/about`         | desktop | 100          | 100           | 100            | 100 | 0.7       |
| `/resume`           | desktop | 100          | 100           | 100            | 100 | 0.6       |

**Against the 95 / 100 / 100 / 100 target:** accessibility, best practices and SEO are at 100 on every page and preset. Performance reaches the target on desktop for every page, and on mobile for `/resume` only. The home page (87–88), about (89–90), UniServices (92) and photography (89–95) are below 95 on mobile.

Cumulative layout shift is below 0.05 and total blocking time below 50 ms everywhere. On mobile, the score is held back by the simulated time to first paint and LCP (2.4–3.2 s): the main JavaScript chunk (Vue, Nuxt and vue-i18n, about 105 kB compressed) and four web fonts (about 115 kB) are downloaded on a simulated slow connection before the page settles.

Measures already taken: critical CSS inlined, gzip, the hero image painted immediately (its reveal animation no longer delays LCP), only below-the-fold elements start hidden, lighter vue-i18n build, responsive WebP with `fetchpriority="high"` on the hero image.

Leads for the remaining gap (see `docs/ROADMAP.md`): fewer font files or a subset, a lighter i18n setup, and measuring again on the production host (HTTP/2, Brotli, CDN), which usually scores higher than a local Node server.

## Manual checks

- Visual review of every page at desktop and 320 px; mobile menu; photo viewer with keyboard only.
- Photography gallery: 8 series, 203 photographs, all served as WebP (no JPEG in the build), no broken image, viewer loads the 1600 px variant.
- Privacy: no cookie, nothing in `localStorage` except the optional theme choice, no third-party request.
- Résumé PDFs: text extraction keeps word spaces; French typography (narrow no-break space before colons).
- Colour contrast ratios computed for every text/background pair (see `docs/DESIGN_SYSTEM.md`): all pass AA.

## Images

- 203 photographs read from the photo library folder (about 790 MB of JPEG originals) and published as 648 WebP files totalling 66.7 MB (−92 %). Average size: 28 kB for a 480 px thumbnail, about 210 kB for a 1600 px image; largest file 439 kB.
- Camera metadata (including GPS position) is not written to the published files.

## Not tested

- Screen readers (NVDA, VoiceOver): only automated accessibility checks and keyboard navigation were done.
- Firefox and Safari: tests ran in Chromium (Edge) only.
- Real devices and the production host.
