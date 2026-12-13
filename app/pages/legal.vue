<script setup lang="ts">
import { legal } from '~~/content/legal'

const { t } = useI18n()
const { l } = useLocalized()

usePageSeo(() => ({ title: t('seo.legalTitle'), description: t('seo.legalDescription') }))
</script>

<template>
  <div class="container page">
    <UiSectionHead :level="1" :title="t('legal.title')" />
    <div class="sections">
      <section v-for="section in legal" :key="section.title.en" class="section-row grid">
        <h2 class="title">{{ l(section.title) }}</h2>
        <div class="prose body">
          <p v-for="paragraph in l(section.body)" :key="paragraph">{{ paragraph }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: var(--space-8);
}

.section-row {
  row-gap: var(--space-3);
  padding-block: var(--space-5);
  border-top: 1px solid var(--line);
}

.title,
.body {
  grid-column: 1 / -1;
}

.title {
  font-size: var(--step-1);
}

@media (min-width: 64rem) {
  .title {
    grid-column: 1 / 5;
  }

  .body {
    grid-column: 5 / -1;
  }
}
</style>
