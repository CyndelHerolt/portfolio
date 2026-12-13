import { describe, expect, it } from 'vitest'
import { closestWidth, getImage, imageManifest, imageUrl, srcset } from '~/utils/images'
import { formatMonth, formatPeriod, pick, resolveTerm } from '~/utils/localize'

describe('localize', () => {
  it('picks the value for the active locale', () => {
    expect(pick({ en: 'Work', fr: 'Projets' }, 'fr')).toBe('Projets')
  })

  it('resolves plain and localized terms', () => {
    expect(resolveTerm('Symfony', 'fr')).toBe('Symfony')
    expect(resolveTerm({ en: 'Photography', fr: 'Photographie' }, 'fr')).toBe('Photographie')
  })

  it('formats months in each language', () => {
    expect(formatMonth('2022-09', 'en')).toBe('Sep 2022')
    expect(formatMonth('2022-09', 'fr')).toBe('sept. 2022')
    expect(formatMonth('2024', 'en')).toBe('2024')
  })

  it('formats ongoing and finished periods', () => {
    expect(formatPeriod('2024-08', null, 'en', 'present')).toBe('Aug 2024 — present')
    expect(formatPeriod('2022-09', '2024-08', 'fr', 'aujourd’hui')).toBe('sept. 2022 — août 2024')
  })
})

describe('images', () => {
  const [id] = Object.keys(imageManifest)

  it('has a non-empty manifest', () => {
    expect(id).toBeDefined()
  })

  it('builds predictable URLs', () => {
    expect(imageUrl('photo', 800)).toBe('/images/photo-800.webp')
  })

  it('lists every width in the srcset, smallest first', () => {
    const { widths } = getImage(id!)
    const entries = srcset(id!).split(', ')
    expect(entries).toHaveLength(widths.length)
    expect(entries[0]).toBe(`/images/${id}-${widths[0]}.webp ${widths[0]}w`)
  })

  it('picks the smallest width that covers the target, or the largest available', () => {
    const { widths } = getImage(id!)
    expect(closestWidth(id!, 1)).toBe(widths[0])
    expect(closestWidth(id!, 100_000)).toBe(widths.at(-1))
  })

  it('fails loudly on an unknown image', () => {
    expect(() => getImage('does-not-exist')).toThrow(/Unknown image/)
  })
})
