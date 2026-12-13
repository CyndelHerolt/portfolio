/** Every page of the site, in English. French pages are the same paths under /fr. */
export const pages = [
  '/',
  '/work',
  '/work/uniservices',
  '/work/unifolio',
  '/work/iut-visual-communication',
  '/work/this-portfolio',
  '/about',
  '/photography',
  '/contact',
  '/resume',
  '/legal',
]

export const allPages = [...pages, ...pages.map((path) => (path === '/' ? '/fr' : `/fr${path}`))]
