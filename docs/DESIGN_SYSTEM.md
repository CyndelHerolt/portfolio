# Design system

**Concept: printed matter.** The site is set like a run of posters and spec sheets: heavy condensed capitals, a strict grid, numbered sections, registration and crop marks, film grain, and Cyndel's own photographs printed as red halftone screens. Black stock and signal red in the dark theme; bone paper with black and red ink in the light theme.

All tokens are CSS custom properties in `app/assets/css/tokens.css`.

## Typography

| Role                   | Typeface                                           | Use                                                     |
| ---------------------- | -------------------------------------------------- | ------------------------------------------------------- |
| Sans (`--font-sans`)   | Archivo (variable: weight 100–900, width 62–125 %) | Poster titles (`.display`), interface, body text        |
| Serif (`--font-serif`) | Instrument Serif, regular and italic               | The name, statements: a hand-set voice over the posters |
| Mono (`--font-mono`)   | IBM Plex Mono 400/500                              | Labels, indexes, technical marks (`.hud`), buttons      |

All three are under the SIL Open Font License 1.1, self-hosted through Fontsource; no request leaves the domain.

`.display` sets poster type: Archivo at weight 820 and width 72 % (`--display-weight`, `--display-stretch`), uppercase, leading 0.86. The scale is fluid (`clamp()`), from `--step--2` (11–12 px, labels) to `--step-display` (56–240 px).

## Colour

| Token            | Light     | Dark      |
| ---------------- | --------- | --------- |
| `--paper`        | `#ebe5da` | `#0e0d0c` |
| `--paper-raised` | `#e0d9cc` | `#191715` |
| `--ink`          | `#111010` | `#efe9df` |
| `--ink-soft`     | `#34302b` | `#cfc8bc` |
| `--muted`        | `#625b52` | `#9a9389` |
| `--accent`       | `#b8260f` | `#ff4b2b` |
| `--accent-ink`   | `#ffffff` | `#0e0d0c` |
| `--screen`       | `#b8260f` | `#ff4b2b` |

Contrast ratios, computed with the WCAG 2.x relative-luminance formula:

| Pair                          | Ratio   | AA (4.5:1) |
| ----------------------------- | ------- | ---------- |
| ink on paper (light)          | 15.15:1 | pass       |
| ink-soft on paper (light)     | 10.45:1 | pass       |
| muted on paper (light)        | 5.34:1  | pass       |
| muted on paper-raised (light) | 4.77:1  | pass       |
| accent on paper (light)       | 5.04:1  | pass       |
| white on accent (light)       | 6.32:1  | pass       |
| ink on paper (dark)           | 16.08:1 | pass       |
| ink-soft on paper (dark)      | 11.69:1 | pass       |
| muted on paper (dark)         | 6.39:1  | pass       |
| muted on paper-raised (dark)  | 5.88:1  | pass       |
| accent on paper (dark)        | 5.82:1  | pass       |
| accent-ink on accent (dark)   | 5.82:1  | pass       |

Text never sits on a halftone screen.

The theme follows the system setting until the visitor picks one; the choice is stored in `localStorage` and applied before first paint by an inline script, so there is no flash.

## Grid and spacing

- 4 columns on mobile, 8 from 48 rem, 12 from 64 rem (`.grid` in `layout.css`).
- Fluid page margin (`--page-margin`, 20–88 px) and gutter (`--gutter`, 16–32 px); content width capped at `--max-width` (110 rem).
- Spacing scale `--space-1` (4 px) to `--space-9` (80–160 px). The three largest steps are fluid.
- Halftone screens may bleed past the page edge; `main` clips horizontally, so the page never scrolls sideways.

## Motifs

- **Halftone screens** (`UiHalftone`): photographs from the Paris palaeontology gallery (skulls, horns, ribcage) and from Kyoto and Malta, turned into dot screens by `scripts/halftones.mjs` and used as CSS masks over `--screen`. One file per photograph prints in the right colour in both themes.
- **Interludes** (home page): three printed devices between sections, each used once, all decorative and hidden from assistive technology: a contact sheet of halftone frames (`HomeInterludeSheet`), a wide letterboxed photograph printed in two colours (`HomeInterludeFigure`), and a printer's colour control bar with computed dot screens (`HomeInterludeBar`).
- **Grain**: generated SVG noise over the whole page (`body::after`), switched off with `prefers-contrast: more`.
- **Technical marks** (`.hud`): mono index, red dot and hairline (`01 ● ———`); registration mark beside framed figures.
- **Monogram** (`Monogram.vue`, `public/favicon.svg`): C drawn as a bracket, H with its crossbar on the lower third.
- **Figures**: images sit in `UiFrame` with red crop marks and a mono caption (`Fig. 01 — …`).
- **Plates**: internal tools are shown as drawn diagrams (`work/Plate.vue`) rather than screenshots.
- **Rules**: 2 px ink rules open sections and project entries; 1 px hairlines (`--line`) inside. No rounded corners or shadows.

## Motion

| Token             | Value  | Use                        |
| ----------------- | ------ | -------------------------- |
| `--duration-fast` | 160 ms | hover, focus               |
| `--duration`      | 420 ms | menus, theme               |
| reveal            | 700 ms | content entering on scroll |
| mask              | 900 ms | image veil withdrawing     |

- Content reveals once, on scroll, with a small stagger (60 ms per item).
- Images are uncovered by a paper-coloured veil, like a print being pulled.
- Page changes use a short cross-fade (View Transitions API); project visuals morph into the case-study header.
- With `prefers-reduced-motion: reduce`, every transform is removed and content is shown immediately. Without JavaScript nothing is hidden.

## Components

| Component                              | Purpose                                                             |
| -------------------------------------- | ------------------------------------------------------------------- |
| `UiSectionHead`                        | Index, title and optional introduction for a section                |
| `UiFrame`                              | Figure with crop marks and caption                                  |
| `UiResponsiveImage`                    | `<picture>` with a WebP `srcset`, dimensions and placeholder colour |
| `UiArrowLink`                          | Text, solid and outline link styles; external and download variants |
| `UiCopyEmail`                          | Copies the address, announces the result to screen readers          |
| `WorkEntry`, `WorkVisual`, `WorkPlate` | Project list                                                        |
| `Case*`                                | Case-study blocks (see ADDING_A_PROJECT.md)                         |
| `UiHalftone`                           | Halftone screen (decorative)                                        |

## Accessibility conventions

- Visible focus on every interactive element (2 px accent outline, offset).
- Interactive targets at least 24 × 24 px (WCAG 2.2 target size, checked by axe); buttons and menu items are larger.
- One `h1` per page; headings in order.
- Accessible names contain the visible label (WCAG 2.5.3), including the language switch ("FR, Lire cette page en français").
- Decorative SVG and indexes are `aria-hidden`.
