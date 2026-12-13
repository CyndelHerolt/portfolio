# Audit and direction

Summary of what existed before this site, and the decisions it led to.

## Sources reviewed

- **Previous portfolio** (cyndelherolt.fr): a Vue single-page app with sections for development, design, photography and "about me". Source of dates, education, languages, the Opquast certification, design work and photo captions. It is left untouched.
- **GitHub profile** (CyndelHerolt): UniFolio (MPL-2.0), personal experiments (Lego3DCanvas, OpenSCAD, AutoDoc in Rust, Reenova in Nuxt and Strapi), learning material (Symfony and Docker GitBooks).
- **UniServices** (IUTTroyes/uniServices, public): read in full, including git history, to separate the contributions of each developer. The repository has no licence, so no code from it is reproduced; the case study uses an illustrative snippet written for the page.
- **Local photographs**: a selection from the Pictures folder, reviewed on contact sheets.

## Findings

- The previous site presented development, design and photography as three equal careers. Recruiters for development roles had to dig for the engineering evidence.
- UniServices is the strongest evidence and was barely visible: a modular Symfony 8 / API Platform 4 / Vue 3 suite, initiated and led by Cyndel, with most of the core written by her (verifiable in git history).
- The design and photography work is genuinely good and distinctive, and supports a "design engineer" profile, but needs to be framed as a perspective on engineering rather than a separate trade.
- Some content could not be reused: a health-related quote (private), photos with recognisable people, third-party intellectual property, stock imagery in posters, and a personal project whose demo is offline.

## Positioning

Full-stack web developer (Symfony, API Platform, Vue.js, Nuxt) who designs the products she builds. Development leads; design and photography appear as the way she sees, not as alternative careers. Neither "junior" nor "senior": the copy states what she did and lets the reader judge.

## Art direction

Swiss / International Typographic Style, read through print and photography:

- a strict 12-column grid, generous white space, hairline rules;
- a grotesque for structure, a serif italic for the human voice, a mono for technical annotation;
- numbered sections and figures, crop marks, drawn plates;
- one accent colour, used for focus and the monogram's "focus point";
- motion limited to reveals and page turns, removed entirely with reduced motion.

Explicitly avoided: gradients, glassmorphism, neon, particles, fake terminals, skill bars, badge walls, typewriter effects, 3D, rounded cards everywhere, bento grids.

## Architecture

See the README. In short: Nuxt 4 static generation, typed content modules, a build-time image pipeline, `@nuxtjs/i18n` with English at the root and French under `/fr`, no runtime dependencies beyond Vue and Nuxt.
