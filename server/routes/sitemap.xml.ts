import { localizedPath, sitePaths } from '../utils/routes'

/** XML sitemap with hreflang alternates, prerendered at build time. */
export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const lastmod = new Date().toISOString().slice(0, 10)

  const urls = sitePaths().flatMap((path) =>
    (['en', 'fr'] as const).map((locale) => {
      const alternates = (['en', 'fr'] as const)
        .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${siteUrl}${localizedPath(path, alt)}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${localizedPath(path, 'en')}"/>`)
        .join('\n')
      return `  <url>\n    <loc>${siteUrl}${localizedPath(path, locale)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`
    }),
  )

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
})
