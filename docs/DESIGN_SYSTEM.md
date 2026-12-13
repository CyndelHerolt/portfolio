# Design system

**Concept: engineering with a creative perspective.** The site is set like a printed technical publication: a strict grid, numbered sections, figure captions, crop marks around images. Structure carries the identity; decoration is kept to a single accent colour.

All tokens are CSS custom properties in `app/assets/css/tokens.css`.

## Typography

| Role                   | Typeface                               | Use                                           |
| ---------------------- | -------------------------------------- | --------------------------------------------- |
| Sans (`--font-sans`)   | Instrument Sans (variable, width axis) | Headings, interface, body text                |
| Serif (`--font-serif`) | Instrument Serif, regular and italic   | Name, statements, captions with a human voice |
| Mono (`--font-mono`)   | IBM Plex Mono 400/500                  | Labels, indexes, dates, code                  |

All three are under the SIL Open Font License 1.1, self-hosted through Fontsource; no request leaves the domain.

The scale is fluid (`clamp()`), from `--step--2` (11–12 px, labels) to `--step-display` (52–184 px, the hero). Display sizes use tight tracking (around −0.035em); mono labels are uppercase with open tracking.

## Colour

| Token            | Light     | Dark      |
| ---------------- | --------- | --------- |
| `--paper`        | `#f7f6f2` | `#121211` |
| `--paper-raised` | `#efede7` | `#1b1b19` |
| `--ink`          | `#151515` | `#ecebe6` |
| `--ink-soft`     | `#3a3a38` | `#c9c7c0` |
| `--muted`        | `#696965` | `#9c9a93` |
| `--accent`       | `#304ffe` | `#8295ff` |
| `--accent-ink`   | `#ffffff` | `#0b0b0b` |

The muted grey of the brief (`#737373`) was darkened to `#696965` so that small text reaches AA contrast on the warm paper. The accent is lightened in dark mode for the same reason.

Contrast ratios, computed with the WCAG 2.x relative-luminance formula:

| Pair                          | Ratio   | AA (4.5:1) |
| ----------------------------- | ------- | ---------- |
| ink on paper (light)          | 16.89:1 | pass       |
| ink-soft on paper (light)     | 10.54:1 | pass       |
| muted on paper (light)        | 5.10:1  | pass       |
| muted on paper-raised (light) | 4.71:1  | pass       |
| accent on paper (light)       | 5.28:1  | pass       |
| white on accent (light)       | 5.71:1  | pass       |
| ink on paper (dark)           | 15.70:1 | pass       |
| muted on paper (dark)         | 6.66:1  | pass       |
| accent on paper (dark)        | 6.87:1  | pass       |
| accent-ink on accent (dark)   | 7.21:1  | pass       |

The theme follows the system setting until the visitor picks one; the choice is stored in `localStorage` and applied before first paint by an inline script, so there is no flash.

## Grid and spacing

- 4 columns on mobile, 8 from 48 rem, 12 from 64 rem (`.grid` in `layout.css`).
- Fluid page margin (`--page-margin`, 20–88 px) and gutter (`--gutter`, 16–32 px); content width capped at `--max-width` (110 rem).
- Spacing scale `--space-1` (4 px) to `--space-9` (80–160 px). The three largest steps are fluid.

## Motifs

- **Monogram** (`Monogram.vue`, `public/favicon.svg`): C drawn as a bracket, H with its crossbar on the lower third, and a square accent "focus point".
- **Numbering**: sections, expertise areas and case-study chapters are indexed `01`, `02`… in mono.
- **Figures**: images sit in `UiFrame` with optional crop marks and a mono caption (`Fig. 01 — …`).
- **Plates**: internal tools are shown as drawn diagrams (`work/Plate.vue`) rather than screenshots.
- **Hairlines**: rules and borders are 1 px, using `--line` / `--line-strong`. No rounded corners, shadows or gradients.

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
| `PhotoGrid`, `PhotoLightbox`           | Justified grid and native `<dialog>` viewer                         |

## Accessibility conventions

- Visible focus on every interactive element (2 px accent outline, offset).
- Interactive targets at least 24 × 24 px (WCAG 2.2 target size, checked by axe); buttons and menu items are larger.
- One `h1` per page; headings in order.
- Accessible names contain the visible label (WCAG 2.5.3), including the language switch ("FR, Lire cette page en français").
- Decorative SVG and indexes are `aria-hidden`.
