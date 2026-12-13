interface PageSeo {
  title: string
  description: string
  /**
   * Share card under /public (PNG, 1200×630, rendered by scripts/render-assets.mjs).
   * PNG rather than WebP because several link previewers still reject WebP.
   */
  image?: { path: string; alt: string }
  type?: 'website' | 'article' | 'profile'
}

/**
 * Title, description, Open Graph and Twitter metadata for a page.
 * Canonical and hreflang links are set once in the default layout.
 */
export function usePageSeo(seo: () => PageSeo) {
  const { public: config } = useRuntimeConfig()
  const { locale, t } = useI18n()

  const image = computed(() => seo().image ?? { path: `/og/default-${locale.value}.png`, alt: t('seo.ogAlt') })
  const imagePath = computed(() => image.value.path)

  useSeoMeta({
    title: () => seo().title,
    description: () => seo().description,
    ogTitle: () => seo().title,
    ogDescription: () => seo().description,
    ogType: () => seo().type ?? 'website',
    ogSiteName: 'Cyndel Herolt',
    ogImage: () => `${config.siteUrl}${imagePath.value}`,
    ogImageAlt: () => image.value.alt,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/png',
    twitterCard: 'summary_large_image',
    twitterTitle: () => seo().title,
    twitterDescription: () => seo().description,
    twitterImage: () => `${config.siteUrl}${imagePath.value}`,
  })
}
