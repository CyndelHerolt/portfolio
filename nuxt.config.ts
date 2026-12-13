import { projects } from './content/projects'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL ?? 'https://cyndelherolt.fr'

const pages = ['', '/work', '/about', '/photography', '/contact', '/resume', '/legal']
const projectPages = projects.map((project) => `/work/${project.slug}`)
const prerenderRoutes = [...pages, ...projectPages].flatMap((path) => [path || '/', `/fr${path}`])

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },

  modules: ['@nuxtjs/i18n', '@nuxt/eslint'],

  css: [
    '@fontsource-variable/instrument-sans/wdth.css',
    '@fontsource/instrument-serif/400.css',
    '@fontsource/instrument-serif/400-italic.css',
    '@fontsource/ibm-plex-mono/400.css',
    '@fontsource/ibm-plex-mono/500.css',
    '~/assets/css/main.css',
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'color-scheme', content: 'light dark' },
        { name: 'theme-color', content: '#f7f6f2', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#121211', media: '(prefers-color-scheme: dark)' },
        { name: 'author', content: 'Cyndel Herolt' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      script: [
        {
          // Runs before first paint: applies the stored theme and flags JS for reveal animations.
          innerHTML:
            "(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){d.dataset.theme=t}}catch(e){}})()",
          tagPosition: 'head',
        },
      ],
    },
  },

  experimental: {
    viewTransition: true,
  },

  // Critical CSS is inlined in each prerendered page: one less render-blocking request.
  features: {
    inlineStyles: true,
  },

  runtimeConfig: {
    public: {
      siteUrl,
    },
  },

  i18n: {
    baseUrl: siteUrl,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en-GB', name: 'English', file: 'en.json' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
    ],
    // Messages are only used through `t()`: ship without the legacy API.
    // The message compiler stays: locale files are served as JSON and compiled
    // in the browser (dropping it breaks placeholders such as "{count}").
    bundle: {
      compositionOnly: true,
      fullInstall: false,
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [...prerenderRoutes, '/sitemap.xml', '/robots.txt'],
      failOnError: true,
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  eslint: {
    config: { stylistic: false },
  },
})
