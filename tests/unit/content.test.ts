import { existsSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import en from '~~/i18n/locales/en.json'
import fr from '~~/i18n/locales/fr.json'
import { story } from '~~/content/about'
import manifest from '~~/content/generated/image-manifest.json'
import { legal } from '~~/content/legal'
import { allPhotos, featuredPhotoIds, photoSeries, portrait } from '~~/content/photography'
import { certifications, education, experience, expertise, profile, skills } from '~~/content/profile'
import { projects } from '~~/content/projects'

/*
 * Content integrity. These tests are the safety net for editing content by
 * hand: a missing translation, a typo in an image id or a duplicated slug
 * fails the build instead of shipping a broken page.
 */

const root = fileURLToPath(new URL('../../', import.meta.url))
const allContent = {
  story,
  legal,
  photoSeries,
  portrait,
  profile,
  experience,
  education,
  certifications,
  expertise,
  skills,
  projects,
}

/** Walks any value and calls `visit` on every plain object, with its path. */
function walk(value: unknown, visit: (node: Record<string, unknown>, path: string) => void, path = '$'): void {
  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, visit, `${path}[${i}]`))
  } else if (value && typeof value === 'object') {
    visit(value as Record<string, unknown>, path)
    for (const [key, child] of Object.entries(value)) walk(child, visit, `${path}.${key}`)
  }
}

function isLocalized(node: Record<string, unknown>): boolean {
  const keys = Object.keys(node).sort()
  return keys.length === 2 && keys[0] === 'en' && keys[1] === 'fr'
}

function flattenKeys(value: unknown, prefix = ''): string[] {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return Object.entries(value).flatMap(([key, child]) => flattenKeys(child, prefix ? `${prefix}.${key}` : key))
  }
  return [prefix]
}

describe('translations', () => {
  it('every localized value has a non-empty English and French version of the same shape', () => {
    const problems: string[] = []
    walk(allContent, (node, path) => {
      if (!isLocalized(node)) return
      const { en: a, fr: b } = node
      if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) problems.push(`${path}: en and fr differ in type`)
      if (typeof a === 'string' && (!a.trim() || !(b as string).trim())) problems.push(`${path}: empty string`)
      if (Array.isArray(a) && a.length !== (b as unknown[]).length) problems.push(`${path}: lists differ in length`)
    })
    expect(problems).toEqual([])
  })

  it('the interface strings have the same keys in English and French', () => {
    expect(flattenKeys(fr).sort()).toEqual(flattenKeys(en).sort())
  })

  it('no interface string is empty', () => {
    const empty = [...flattenKeys(en), ...flattenKeys(fr).map((k) => `fr:${k}`)].filter((key) => {
      const [source, path] = key.startsWith('fr:') ? [fr, key.slice(3)] : [en, key]
      const value = path.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], source)
      return typeof value === 'string' && value.trim() === ''
    })
    expect(empty).toEqual([])
  })
})

describe('projects', () => {
  it('have unique, URL-safe slugs', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('tell the same story in both languages: same sections, in the same order, with the same blocks', () => {
    for (const project of projects) {
      const shape = (locale: 'en' | 'fr') =>
        project.copy[locale].sections.map((section) => `${section.id}:${section.blocks.map((block) => block.type).join(',')}`)
      expect(shape('fr'), project.slug).toEqual(shape('en'))
    }
  })

  it('have unique section anchors within a page', () => {
    for (const project of projects) {
      const ids = project.copy.en.sections.map((section) => section.id)
      expect(new Set(ids).size, project.slug).toBe(ids.length)
    }
  })

  it('show a cover image or a drawn plate', () => {
    for (const project of projects) expect(project.cover ?? project.plate, project.slug).toBeTruthy()
  })

  it('have a share card for each language', () => {
    for (const project of projects) {
      for (const locale of ['en', 'fr']) {
        expect(existsSync(`${root}public/og/${project.slug}-${locale}.png`), `${project.slug}-${locale}`).toBe(true)
      }
    }
  })
})

describe('images', () => {
  const referenced = new Set<string>()
  walk(allContent, (node) => {
    // An image reference is an object with an `id` and a localized `alt`.
    if (typeof node.id === 'string' && node.alt && typeof node.alt === 'object') referenced.add(node.id)
  })

  it('every referenced image exists in the manifest', () => {
    // Guard against the walker silently matching nothing.
    expect(referenced.size).toBeGreaterThan(allPhotos.length)
    const missing = [...referenced].filter((id) => !(id in manifest))
    expect(missing).toEqual([])
  })

  it('every image in the manifest has its optimised files on disk', () => {
    const missing: string[] = []
    for (const [id, entry] of Object.entries(manifest)) {
      for (const width of entry.widths) {
        const file = `${root}public/images/${id}-${width}.webp`
        if (!existsSync(file)) missing.push(`${id}-${width}.webp`)
      }
    }
    expect(missing).toEqual([])
  })

  it('keeps every published image light', () => {
    // Budget per file: the largest variant (1600 px) of a detailed photograph.
    const heavy: string[] = []
    for (const [id, entry] of Object.entries(manifest)) {
      for (const width of entry.widths) {
        const file = `${root}public/images/${id}-${width}.webp`
        if (existsSync(file) && statSync(file).size > 500_000) heavy.push(`${id}-${width}.webp`)
      }
    }
    expect(heavy).toEqual([])
  })

  it('every referenced image has alternative text in both languages', () => {
    const problems: string[] = []
    walk(allContent, (node, path) => {
      if (typeof node.id !== 'string' || !node.alt || typeof node.alt !== 'object') return
      const alt = node.alt as { en?: string; fr?: string }
      if (!alt.en?.trim() || !alt.fr?.trim()) problems.push(path)
    })
    expect(problems).toEqual([])
  })
})

describe('photography', () => {
  it('has a place for every series and photograph in both languages', () => {
    for (const series of photoSeries) {
      expect(series.place.en.trim(), `${series.id} English`).not.toBe('')
      expect(series.place.fr.trim(), `${series.id} French`).not.toBe('')
      for (const photo of series.photos) {
        expect(photo.place.en.trim(), `${photo.id} English`).not.toBe('')
        expect(photo.place.fr.trim(), `${photo.id} French`).not.toBe('')
      }
    }
  })

  it('has unique photo ids', () => {
    const ids = allPhotos.map((photo) => photo.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('features photographs that exist', () => {
    const ids = new Set(allPhotos.map((photo) => photo.id))
    for (const id of featuredPhotoIds) expect(ids.has(id), id).toBe(true)
  })

  it('uses ISO dates', () => {
    for (const photo of allPhotos) if (photo.date) expect(photo.date, photo.id).toMatch(/^\d{4}(-\d{2})?$/)
  })
})

describe('profile', () => {
  it('lists experience from the most recent, with ISO months', () => {
    const starts = experience.map((item) => item.start)
    expect([...starts].sort().reverse()).toEqual(starts)
    for (const item of experience) {
      expect(item.start).toMatch(/^\d{4}-\d{2}$/)
      if (item.end) expect(item.end).toMatch(/^\d{4}-\d{2}$/)
    }
  })

  it('links to the public profiles over HTTPS', () => {
    for (const url of Object.values(profile.social)) if (url) expect(url).toMatch(/^https:\/\//)
  })
})
