/**
 * Content model.
 *
 * Everything a visitor reads lives in /content as typed data, separate from
 * the components that render it. Editing copy never requires touching a
 * component; adding a field requires updating these types first, which the
 * compiler and the content tests then enforce.
 */

export type Locale = 'en' | 'fr'

/** A value that exists in every supported language. */
export type Localized<T = string> = Record<Locale, T>

/** Reference to an image processed by scripts/optimize-images.mjs. */
export interface ImageRef {
  /** Key in assets-src/images.json and content/generated/image-manifest.json. */
  id: string
  alt: Localized
}

export interface Link {
  label: Localized
  href: string
}

/* ------------------------------------------------------------------ Profile */

export interface Profile {
  name: string
  role: Localized
  location: Localized
  availability: Localized
  email: string
  siteUrl: string
  social: { github: string; linkedin: string; instagram?: string }
  languages: Array<{ name: Localized; level: Localized }>
}

export interface Experience {
  organisation: string
  organisationDetail: Localized
  title: Localized
  /** Contract type, kept separate so apprenticeship and employment read clearly. */
  contract: Localized
  /** ISO year-month; `null` end means ongoing. */
  start: string
  end: string | null
  summary: Localized
  highlights: Localized<string[]>
  stack: string[]
}

export interface Education {
  title: Localized
  detail: Localized
  school: string
  start: string
  end: string
  note?: Localized
}

export interface ExpertiseArea {
  id: string
  title: Localized
  description: Localized
  /** What these skills are used to build, in concrete terms. */
  builds: Localized<string[]>
  tools: string[]
}

/** A term that is either universal (a product name) or needs translating. */
export type Term = string | Localized

export interface SkillGroup {
  title: Localized
  /** Used daily in professional work. */
  core: Term[]
  /** Used in projects or studies, not a daily professional tool. */
  familiar: Term[]
}

/* ----------------------------------------------------------------- Projects */

export type ProjectKind = 'professional' | 'design' | 'personal'

export interface ProjectLinks {
  repository?: string
  live?: string
}

export interface Fact {
  label: string
  value: string
}

/** One layer of an architecture diagram, drawn top to bottom. */
export interface ArchitectureLayer {
  label: string
  path?: string
  items: string[]
  note?: string
  /** Highlights the layer as personally authored. */
  mine?: boolean
}

export interface Decision {
  title: string
  context: string
  choice: string
  tradeoff: string
}

export interface Annotation {
  /** Position in percent of the figure's width and height. */
  x: number
  y: number
  label: string
}

/** The building blocks of a case study section. */
export type CaseBlock =
  | { type: 'text'; paragraphs: string[] }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'facts'; items: Fact[] }
  | {
      type: 'contributions'
      project: string[]
      team: string[]
      mine: string[]
      source?: string
    }
  | { type: 'architecture'; layers: ArchitectureLayer[]; caption: string }
  | { type: 'decisions'; items: Decision[] }
  | { type: 'code'; language: string; code: string; caption: string }
  | { type: 'figure'; image: ImageRef; caption: string; annotations?: Annotation[] }
  | { type: 'gallery'; images: ImageRef[]; caption?: string }
  | {
      type: 'beforeAfter'
      before: { image: ImageRef; label: string }
      after: { image: ImageRef; label: string }
      caption?: string
    }
  | { type: 'devices'; desktop: ImageRef; mobile: ImageRef; caption?: string }
  | { type: 'quote'; text: string }

export interface CaseSection {
  /** Stable anchor, e.g. "context" or "decisions". */
  id: string
  title: string
  blocks: CaseBlock[]
}

export interface ProjectCopy {
  title: string
  category: string
  summary: string
  role: string
  /** Short meta description for search engines and social previews. */
  seoDescription: string
  sections: CaseSection[]
}

export interface Project {
  slug: string
  /** Display period, e.g. "2024 — present". Localized because of "present". */
  period: Localized
  kind: ProjectKind
  featured: boolean
  stack: string[]
  cover: ImageRef | null
  /** Graphic plate used instead of a screenshot when the product is internal. */
  plate?: { motif: 'modules' | 'portfolio' | 'grid'; caption: Localized }
  links: ProjectLinks
  copy: Localized<ProjectCopy>
}

/* --------------------------------------------------------------- Photography */

export interface Photo {
  id: string
  alt: Localized
  place: Localized
  /** ISO year or year-month. */
  date?: string
  caption?: Localized
}

export interface PhotoSeries {
  id: string
  title: Localized
  period: Localized
  intro: Localized
  photos: Photo[]
}

/* ------------------------------------------------------------------- Images */

export interface ImageManifestEntry {
  width: number
  height: number
  color: string
  widths: number[]
  fingerprint: string
}

export type ImageManifest = Record<string, ImageManifestEntry>
