<script setup lang="ts">
import { portrait } from '~~/content/photography'

const { t } = useI18n()
const { l } = useLocalized()
const localePath = useLocalePath()
</script>

<template>
  <section class="section container" aria-labelledby="about-title">
    <div class="grid">
      <p class="index label" aria-hidden="true">02</p>
      <h2 id="about-title" class="sr-only">{{ t('home.aboutTitle') }}</h2>

      <UiFrame v-reveal="'mask'" class="portrait" :caption="t('about.portraitCaption')">
        <UiResponsiveImage :id="portrait.id" :alt="l(portrait.alt)" sizes="(min-width: 64rem) 33vw, 75vw" ratio="4 / 5" class="crop" />
      </UiFrame>

      <div class="text">
        <p v-reveal class="statement serif">{{ t('home.aboutLede') }}</p>
        <p v-reveal:1 class="body">{{ t('home.aboutBody') }}</p>
        <UiArrowLink v-reveal:2 :to="localePath('/about')">{{ t('home.aboutMore') }}</UiArrowLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  row-gap: var(--space-6);
}

.index {
  grid-column: 1 / -1;
}

.portrait {
  grid-column: 1 / 4;
}

/* The silhouette sits left of centre in the original frame. */
.crop :deep(img) {
  object-position: 38% 50%;
}

.text {
  grid-column: 1 / -1;
  display: grid;
  gap: var(--space-6);
  align-content: start;
  justify-items: start;
}

.statement {
  font-size: var(--step-5);
  line-height: 0.98;
  letter-spacing: -0.025em;
  max-width: 12ch;
}

.body {
  max-width: 52ch;
  font-size: var(--step-1);
  line-height: 1.5;
  color: var(--ink-soft);
}

@media (min-width: 48rem) {
  .portrait {
    grid-column: 1 / 5;
  }

  .text {
    grid-column: 5 / -1;
    align-self: end;
  }
}

@media (min-width: 64rem) {
  .index {
    grid-column: 1 / 3;
  }

  .portrait {
    grid-column: 3 / 7;
    grid-row: 1 / span 2;
  }

  .text {
    grid-column: 8 / -1;
    grid-row: 2;
  }
}
</style>
