# Adding a project

A project is one TypeScript file in `content/projects/`. The page `/work/<slug>` and its French version `/fr/work/<slug>`, the entry on the Work page, the sitemap and the structured data are all generated from it. No component needs to change.

## 1. Create the file

Copy `content/projects/portfolio.ts` (the shortest example) to `content/projects/<your-project>.ts` and rename the export.

```ts
import type { Project } from '../types'

export const myProject: Project = {
  slug: 'my-project', // lowercase, hyphens: becomes the URL
  period: { en: '2025 — present', fr: '2025 — aujourd’hui' },
  kind: 'professional', // 'professional' | 'personal' | 'academic'
  featured: true, // shown in "Selected work" on the home page
  stack: ['Symfony', 'Vue.js'], // only technologies actually used
  cover: { id: 'my-project-home', alt: { en: '…', fr: '…' } }, // or null with a plate
  links: { repository: 'https://github.com/…', live: 'https://…' }, // both optional
  copy: {
    en: { title: '…', category: '…', summary: '…', role: '…', seoDescription: '…', sections: [/* … */] },
    fr: { title: '…', category: '…', summary: '…', role: '…', seoDescription: '…', sections: [/* … */] },
  },
}
```

## 2. Register it

Add it to the list in `content/projects/index.ts`. The order of that list is the order on the site and in "next project" links.

## 3. Write the case study

`sections` is a list of `{ id, title, blocks }`. The `id` becomes the anchor in the table of contents (`#context`, `#decisions`…). The English and French versions **must have the same sections with the same block types in the same order**: a unit test checks it.

The usual sequence is: overview, context, problem, role, team, architecture, challenges, decisions, results, lessons. Leave out sections you cannot document honestly.

Available blocks (see `content/types.ts` for every field):

| Block           | Use it for                                                                                                       |
| --------------- | ---------------------------------------------------------------------------------------------------------------- |
| `text`          | Paragraphs                                                                                                       |
| `list`          | Bullet or numbered lists                                                                                         |
| `facts`         | A row of label / value pairs (period, team, role…)                                                               |
| `contributions` | Three columns: what the project does, what the team did, what you did. Add a `source` saying how it was verified |
| `architecture`  | Layers of a system; mark yours with `mine: true`                                                                 |
| `decisions`     | Decision records: context, choice, trade-off                                                                     |
| `code`          | A short excerpt. Only code you have the right to publish; label illustrative code as such                        |
| `figure`        | One image with a caption and optional numbered annotations                                                       |
| `gallery`       | Several images                                                                                                   |
| `beforeAfter`   | Two images compared                                                                                              |
| `devices`       | Desktop and mobile screenshots side by side                                                                      |
| `quote`         | A short pull quote                                                                                               |

## 4. Images

Add screenshots as described in [ADDING_PHOTOS.md](ADDING_PHOTOS.md) (the pipeline is the same), then reference them by id.

For an internal tool that cannot be shown, set `cover: null` and add a `plate` (a drawn diagram, see `app/components/work/Plate.vue`). Never publish screenshots containing real personal data, internal URLs or credentials: use fictional data and say so in the caption.

## 5. Share cards and checks

```bash
npm test                 # translations, images and structure
npm run dev              # check the page in both languages
npm run assets:render    # (with the dev server running) renders og/<slug>-{en,fr}.png
```

The unit tests fail until the share cards exist, so that no page ships without one.

## Writing guidelines

- Separate what the project does, what the team did, and what you did. Credit others.
- No invented numbers. If a figure comes from the repository or a tool, say where in the `source` field.
- Plain, specific language. No marketing adjectives.
