import { profile, experience } from '~~/content/profile'
import type { Locale, Project } from '~~/content/types'

/** Schema.org Person, rendered on every page. */
export function personSchema(siteUrl: string, locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}/images/portrait-1200.webp`,
    jobTitle: profile.role[locale],
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Troyes', addressCountry: 'FR' },
    worksFor: {
      '@type': 'CollegeOrUniversity',
      name: experience[0]?.organisation,
      parentOrganization: { '@type': 'CollegeOrUniversity', name: 'Université de Reims Champagne-Ardenne' },
    },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'IUT de Troyes' },
    knowsLanguage: ['fr', 'en', 'es', 'ja'],
    knowsAbout: ['PHP', 'Symfony', 'API Platform', 'Vue.js', 'Nuxt', 'JavaScript', 'REST APIs', 'Graphic design', 'Photography'],
    sameAs: [profile.social.github, profile.social.linkedin],
  }
}

/** Schema.org CreativeWork for a case study page. */
export function projectSchema(project: Project, siteUrl: string, pageUrl: string, locale: Locale) {
  const copy = project.copy[locale]
  return {
    '@context': 'https://schema.org',
    '@type': project.links.repository ? 'SoftwareSourceCode' : 'CreativeWork',
    name: copy.title,
    description: copy.summary,
    url: pageUrl,
    inLanguage: locale,
    keywords: project.stack.join(', '),
    author: { '@id': `${siteUrl}/#person` },
    ...(project.links.repository ? { codeRepository: project.links.repository } : {}),
  }
}
