import { projects } from '../../content/projects'

export const STATIC_PAGES = ['/', '/work', '/about', '/photography', '/contact', '/resume', '/legal'] as const

/** Every indexable path, without locale prefix. */
export function sitePaths(): string[] {
  return [...STATIC_PAGES, ...projects.map((project) => `/work/${project.slug}`)]
}

/** English is served without prefix; French under /fr. */
export function localizedPath(path: string, locale: 'en' | 'fr'): string {
  if (locale === 'en') return path
  return path === '/' ? '/fr' : `/fr${path}`
}
