<script setup lang="ts">
import { personSchema } from '~/utils/structured-data'

const { t } = useI18n()
const { locale } = useLocalized()
const head = useLocaleHead({ dir: true, lang: true, seo: true })
const { public: config } = useRuntimeConfig()

useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs?.lang, dir: head.value.htmlAttrs?.dir },
  link: head.value.link ?? [],
  meta: head.value.meta ?? [],
  titleTemplate: (title?: string) =>
    title && !title.startsWith('Cyndel Herolt') ? `${title} — Cyndel Herolt` : (title ?? 'Cyndel Herolt'),
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(personSchema(config.siteUrl, locale.value)),
    },
  ],
}))
</script>

<template>
  <div class="site">
    <a class="skip-link" href="#main">{{ t('a11y.skip') }}</a>
    <SiteHeader />
    <main id="main" tabindex="-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.site {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

main {
  flex: 1;
  outline: none;
}

.skip-link {
  position: fixed;
  top: var(--space-3);
  left: var(--space-3);
  z-index: 100;
  padding: var(--space-3) var(--space-4);
  background: var(--ink);
  color: var(--paper);
  font-family: var(--font-mono);
  font-size: var(--step--1);
  text-decoration: none;
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: none;
}
</style>
