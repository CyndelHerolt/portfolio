# Cyndel Herolt — Portfolio

Personal portfolio of Cyndel Herolt, full-stack web developer (PHP, Symfony, API Platform, Vue.js, Nuxt), with a background in graphic design and photography.

The site is bilingual (English by default, French under `/fr`), statically generated, and has no cookies, analytics or third-party requests.

## Stack

| Concern              | Choice                                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------------------------- |
| Framework            | Nuxt 4, Vue 3 (Composition API, `<script setup>`), strict TypeScript                                       |
| Rendering            | Static generation (`nuxt generate`): every page is prerendered HTML                                        |
| Internationalisation | `@nuxtjs/i18n`, `prefix_except_default`, no language-detection cookie                                      |
| Content              | Typed TypeScript modules in `content/`, checked by unit tests                                              |
| Images               | Build-time pipeline with `sharp`: light WebP, three widths, dominant colour placeholder, metadata stripped |
| Styling              | Plain CSS with design tokens (custom properties); no CSS framework                                         |
| Motion               | CSS transitions, `IntersectionObserver`, View Transitions API; no animation library                        |
| Fonts                | Archivo, Instrument Serif, IBM Plex Mono (SIL OFL), self-hosted via Fontsource                             |
| Quality              | ESLint, Prettier, `vue-tsc`, Vitest, Playwright, axe-core, GitHub Actions                                  |

## Getting started

Requires Node.js 22.12 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script                  | What it does                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------- |
| `npm run dev`           | Development server with hot reload                                                 |
| `npm run generate`      | Static build into `.output/public`                                                 |
| `npm run preview`       | Serves the static build locally                                                    |
| `npm run lint`          | ESLint                                                                             |
| `npm run format`        | Prettier (write); `format:check` to verify only                                    |
| `npm run typecheck`     | `vue-tsc` through `nuxt typecheck`                                                 |
| `npm test`              | Unit tests (content integrity, utilities)                                          |
| `npm run test:e2e`      | End-to-end and accessibility tests against the static build                        |
| `npm run images`        | Optimises source images into `public/images` (see below)                           |
| `npm run assets:render` | Renders the résumé PDFs, share cards and PNG icons from a running copy of the site |

To run the end-to-end tests with a browser that is already installed instead of downloading Chromium:

```bash
PLAYWRIGHT_CHANNEL=msedge npm run test:e2e   # or chrome
```

## Project structure

```
app/
  assets/css/        tokens, base, layout and motion styles
  components/
    site/            header, footer, monogram, language and theme switches
    home/            sections of the home page
    work/            project list entries and drawn plates
    case/            building blocks of a case study (facts, decisions, code, figures…)
    photo/           justified photo grid and full-screen viewer
    ui/              small shared pieces (image, frame, section heading, links)
  composables/       localisation, SEO and theme helpers
  pages/             one file per route; work/[slug].vue renders every case study
  plugins/reveal.ts  scroll reveal directive (disabled with reduced motion)
  utils/             pure functions, unit tested
content/             all text and data, in English and French
  projects/          one file per case study
  generated/         image manifest written by the image pipeline
i18n/locales/        interface strings
server/routes/       sitemap.xml and robots.txt, prerendered
scripts/             image pipeline and asset rendering
tests/unit/          Vitest
tests/e2e/           Playwright and axe-core
docs/                design system, deployment and editing guides
```

## Content

All content lives in `content/` as typed TypeScript. Every user-facing value is a `{ en, fr }` pair, and the unit tests fail if a translation is missing, if the two languages of a case study do not have the same structure, or if an image id does not exist.

- Adding or editing a project: [docs/ADDING_A_PROJECT.md](docs/ADDING_A_PROJECT.md)
- Adding photographs: [docs/ADDING_PHOTOS.md](docs/ADDING_PHOTOS.md)
- Design system: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- Deployment: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- Open content questions: [CONTENT_TODO.md](CONTENT_TODO.md)

## Technical decisions

- **Static generation.** A portfolio has no per-request data. Prerendered HTML is fast, cheap to host anywhere, and works without JavaScript.
- **TypeScript content rather than Nuxt Content.** The content is small and highly structured (case-study blocks, localized pairs). Plain typed modules give compile-time checks and need no database at build time.
- **A custom image pipeline rather than `@nuxt/image`.** Images are optimised once, at build time, into fixed widths with a manifest that records dimensions and a placeholder colour. The static output then needs no image service, and every `<img>` gets correct `width`/`height`. The trade-off: adding an image requires running `npm run images`.
- **No animation library.** Reveals are CSS transitions triggered by an `IntersectionObserver`; page changes use the View Transitions API where supported. Everything is visible without JavaScript and with `prefers-reduced-motion`.
- **Drawn plates instead of screenshots for internal tools.** UniServices handles personal data and runs on a private network; its case study uses diagrams and illustrative code rather than real screens.

## Privacy

No cookies, no analytics, no third-party scripts, fonts or embeds. The only client-side storage is the colour theme choice, in `localStorage`. There is no contact form: contact is by e-mail.

## Licence

The code is shared for reading as part of a portfolio. Texts, photographs and graphic work are © Cyndel Herolt, all rights reserved. Fonts are under the SIL Open Font License 1.1.
