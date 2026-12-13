<script setup lang="ts">
import { allPhotos, featuredPhotoIds } from '~~/content/photography'

const { t } = useI18n()
const { l } = useLocalized()
const localePath = useLocalePath()

const photos = computed(() =>
  featuredPhotoIds.map((id) => allPhotos.find((photo) => photo.id === id)).filter((photo) => photo !== undefined),
)
</script>

<template>
  <section class="section container" aria-labelledby="photo-title">
    <UiSectionHead index="05" title-id="photo-title" :title="t('home.photoTitle')" :intro="t('home.photoIntro')" />

    <ul role="list" class="spread">
      <li v-for="(photo, index) in photos" :key="photo.id" v-reveal="'mask'" class="cell" :class="`cell-${index + 1}`">
        <UiFrame
          :marks="index === 0"
          :figure="`Fig. ${String(index + 2).padStart(2, '0')}`"
          :caption="`${l(photo.place)}${photo.date ? `, ${photo.date.slice(0, 4)}` : ''}`"
        >
          <div class="drift">
            <UiResponsiveImage
              :id="photo.id"
              :alt="l(photo.alt)"
              :sizes="index === 0 ? '(min-width: 64rem) 40vw, 100vw' : '(min-width: 64rem) 25vw, 50vw'"
            />
          </div>
        </UiFrame>
      </li>
    </ul>

    <div class="more">
      <UiArrowLink :to="localePath('/photography')">{{ t('home.photoMore') }}</UiArrowLink>
    </div>
  </section>
</template>

<style scoped>
.spread {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-7) var(--gutter);
  margin: 0;
  align-items: start;
}

.cell-1 {
  grid-column: 1 / -1;
}

.cell-2 {
  grid-column: 1 / 3;
}

.cell-3 {
  grid-column: 3 / -1;
  margin-top: var(--space-8);
}

.cell-4 {
  grid-column: 2 / -1;
}

.cell-5 {
  grid-column: 1 / 3;
}

.cell-6 {
  grid-column: 3 / -1;
  margin-top: var(--space-7);
}

.drift {
  overflow: hidden;
}

/* Subtle parallax driven by scroll position, CSS only, where supported. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .drift :deep(img) {
      transform: scale(1.08);
      animation: drift linear both;
      animation-timeline: view();
    }
  }
}

@keyframes drift {
  from {
    translate: 0 -3%;
  }

  to {
    translate: 0 3%;
  }
}

.more {
  margin-top: var(--space-8);
}

@media (min-width: 64rem) {
  .spread {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }

  .cell-1 {
    grid-column: 1 / 6;
    grid-row: 1 / span 2;
  }

  .cell-2 {
    grid-column: 7 / 10;
  }

  .cell-3 {
    grid-column: 10 / -1;
    margin-top: var(--space-9);
  }

  .cell-4 {
    grid-column: 8 / 11;
    grid-row: 2;
    margin-top: 0;
  }

  .cell-5 {
    grid-column: 2 / 5;
    grid-row: 3;
    /* Tucks under the tall first image, beside the pagoda, to avoid an empty column. */
    margin-top: calc(var(--space-9) * -1.5);
  }

  .cell-6 {
    grid-column: 6 / 9;
    grid-row: 3;
    margin-top: var(--space-8);
  }
}
</style>
