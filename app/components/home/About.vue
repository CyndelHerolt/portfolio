<script setup lang="ts">
import { halftones } from '~~/content/visuals'

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="section container" aria-labelledby="about-title">
    <div class="grid">
      <div class="index hud" aria-hidden="true">
        <span class="num">02</span>
        <span class="dot" />
        <span class="rule" />
      </div>
      <h2 id="about-title" class="sr-only">{{ t('home.aboutTitle') }}</h2>

      <!-- A primate skeleton from the Paris palaeontology gallery, as a halftone screen. -->
      <div class="visual">
        <UiHalftone :id="halftones.primate" class="screen" />
      </div>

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

.index .num {
  color: var(--accent);
}

.visual {
  grid-column: 1 / -1;
  max-width: 26rem;
}

.screen {
  width: 100%;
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
  line-height: 0.95;
  letter-spacing: -0.025em;
  max-width: 12ch;
  font-style: italic;
}

.body {
  max-width: 52ch;
  font-size: var(--step-1);
  line-height: 1.5;
  color: var(--ink-soft);
}

@media (min-width: 48rem) {
  .visual {
    grid-column: 1 / 5;
    max-width: none;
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

  .visual {
    grid-column: 2 / 7;
    grid-row: 1 / span 2;
  }

  .text {
    grid-column: 8 / -1;
    grid-row: 2;
  }
}
</style>
