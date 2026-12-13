<script setup lang="ts">
import { photoSeries } from '~~/content/photography'
import { profile } from '~~/content/profile'

const { t } = useI18n()
const { l } = useLocalized()

usePageSeo(() => ({
  title: t('seo.photographyTitle'),
  description: t('seo.photographyDescription'),
}))

/** One flat list for the viewer, so arrows move across series. */
const photos = photoSeries.flatMap((series) => series.photos)
const offsets = photoSeries.reduce<number[]>((acc, series, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1]! + photoSeries[i - 1]!.photos.length)
  return acc
}, [])

const current = ref<number | null>(null)
</script>

<template>
  <div class="container page">
    <UiSectionHead :level="1" :title="t('photography.title')" :intro="t('photography.lede')">
      <nav :aria-label="t('photography.series')" class="series-nav">
        <a v-for="(series, i) in photoSeries" :key="series.id" :href="`#${series.id}`">
          <span class="label" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          {{ l(series.title) }}
        </a>
      </nav>
    </UiSectionHead>

    <section v-for="(series, i) in photoSeries" :id="series.id" :key="series.id" class="series" :aria-labelledby="`${series.id}-title`">
      <header class="series-head grid">
        <p class="label index" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</p>
        <h2 :id="`${series.id}-title`" class="series-title">{{ l(series.title) }}</h2>
        <p class="meta label">{{ l(series.period) }} · {{ t('photography.count', series.photos.length) }}</p>
        <p class="intro serif">{{ l(series.intro) }}</p>
      </header>
      <PhotoGrid :photos="series.photos" :offset="offsets[i]!" @open="current = $event" />
    </section>

    <p v-if="profile.social.instagram" class="more">
      <UiArrowLink :to="profile.social.instagram">{{ t('photography.instagram') }}</UiArrowLink>
    </p>

    <PhotoLightbox v-model:index="current" :photos="photos" />
  </div>
</template>

<style scoped>
.page {
  padding-top: var(--space-8);
}

.series-nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
}

.series-nav a {
  display: inline-flex;
  gap: var(--space-2);
  align-items: baseline;
  min-height: 2.75rem;
  align-items: center;
  font-size: var(--step--1);
  text-decoration: none;
}

.series-nav a:hover {
  color: var(--accent);
}

.series {
  padding-block: var(--space-8);
  border-top: 1px solid var(--line);
  scroll-margin-top: var(--header-height);
}

.series-head {
  row-gap: var(--space-3);
  margin-bottom: var(--space-6);
  align-items: baseline;
}

.index,
.series-title,
.meta,
.intro {
  grid-column: 1 / -1;
}

.series-title {
  font-size: var(--step-4);
  letter-spacing: var(--tracking-display);
  line-height: 1;
}

.intro {
  max-width: 36ch;
  font-size: var(--step-2);
  font-style: italic;
  line-height: 1.2;
  color: var(--ink-soft);
}

.more {
  margin-top: var(--space-7);
}

@media (min-width: 64rem) {
  .index {
    grid-column: 1 / 2;
  }

  .series-title {
    grid-column: 2 / 7;
  }

  .meta {
    grid-column: 7 / 9;
  }

  .intro {
    grid-column: 9 / -1;
  }
}
</style>
