<script setup lang="ts">
import { expertise } from '~~/content/profile'

const { t } = useI18n()
const { l } = useLocalized()
</script>

<template>
  <section class="section container" aria-labelledby="expertise-title">
    <UiSectionHead index="03" title-id="expertise-title" :title="t('home.expertiseTitle')" :intro="t('home.expertiseIntro')" />

    <ol role="list" class="areas">
      <li v-for="(area, index) in expertise" :key="area.id" v-reveal class="area grid">
        <p class="number label" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</p>
        <h3 class="title">{{ l(area.title) }}</h3>
        <div class="detail">
          <p class="description">{{ l(area.description) }}</p>
          <ul role="list" class="builds">
            <li v-for="item in l(area.builds)" :key="item">{{ item }}</li>
          </ul>
          <p class="tools">{{ area.tools.join(' · ') }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.areas {
  margin: 0;
}

.area {
  row-gap: var(--space-4);
  padding-block: var(--space-6);
  border-top: 1px solid var(--line);
}

.number,
.title,
.detail {
  grid-column: 1 / -1;
}

.title {
  font-size: var(--step-3);
  line-height: 1.05;
  letter-spacing: var(--tracking-display);
}

.detail {
  display: grid;
  gap: var(--space-5);
}

.description {
  max-width: 54ch;
  color: var(--ink-soft);
}

.builds {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  font-size: var(--step--1);
}

.builds li {
  position: relative;
  padding-left: 1.25rem;
}

.builds li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.7em;
  width: 0.625rem;
  height: 1px;
  background: var(--ink);
}

.tools {
  font-family: var(--font-mono);
  font-size: var(--step--2);
  color: var(--muted);
  letter-spacing: 0.02em;
}

@media (min-width: 48rem) {
  .builds {
    grid-template-columns: 1fr 1fr;
    column-gap: var(--gutter);
  }
}

@media (min-width: 64rem) {
  .number {
    grid-column: 1 / 3;
    padding-top: 0.75em;
  }

  .title {
    grid-column: 3 / 7;
  }

  .detail {
    grid-column: 7 / -1;
  }
}
</style>
