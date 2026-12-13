<script setup lang="ts">
import { profile } from '~~/content/profile'

const { t } = useI18n()
const localePath = useLocalePath()

const facts = computed(() => [t('hero.facts.experience'), t('hero.facts.stack'), t('hero.facts.languages')])
</script>

<template>
  <section class="hero container" aria-labelledby="hero-title">
    <div class="grid">
      <p class="eyebrow label">{{ t('hero.eyebrow') }}</p>
      <p class="coords label" aria-hidden="true">Troyes, FR — 48.30° N, 4.08° E</p>

      <h1 id="hero-title" class="title">
        <span class="name serif">{{ profile.name }}</span>
        <span class="line"
          ><span class="line-inner">{{ t('hero.titleLine1') }}</span></span
        >
        <span class="line"
          ><span class="line-inner">{{ t('hero.titleLine2') }}</span></span
        >
      </h1>

      <UiFrame class="photo" :figure="t('hero.figure')" :caption="t('hero.photoCaption')">
        <UiResponsiveImage
          id="hero-portrait"
          :alt="t('hero.photoAlt')"
          sizes="(min-width: 64rem) 24vw, (min-width: 48rem) 40vw, 62vw"
          ratio="3 / 4"
          priority
        />
      </UiFrame>

      <div class="intro">
        <p class="lede">{{ t('hero.intro') }}</p>
        <p class="where">
          <strong>{{ t('hero.location') }}</strong> {{ t('hero.availability') }}
        </p>
        <div class="actions">
          <UiArrowLink :to="localePath('/work')" variant="solid">{{ t('hero.ctaWork') }}</UiArrowLink>
          <UiArrowLink :to="localePath('/resume')" variant="outline">{{ t('hero.ctaResume') }}</UiArrowLink>
        </div>
      </div>

      <ol role="list" class="facts">
        <li v-for="(fact, index) in facts" :key="fact">
          <span class="label" aria-hidden="true">0{{ index + 1 }}</span>
          <span>{{ fact }}</span>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: var(--space-6);
  padding-bottom: var(--space-9);
}

.grid {
  row-gap: var(--space-5);
}

.eyebrow {
  grid-column: 1 / -1;
}

.coords {
  display: none;
}

.title {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  font-weight: 500;
  font-size: clamp(2.6rem, 0.9rem + 8.4vw, 11rem);
  font-stretch: 92%;
  line-height: 0.9;
  letter-spacing: var(--tracking-display);
  text-wrap: initial;
}

.name {
  display: block;
  margin-bottom: 0.35em;
  font-size: max(1.5rem, 0.24em);
  font-style: italic;
  letter-spacing: -0.01em;
  line-height: 1;
}

.line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.06em;
}

.line-inner {
  display: block;
}

.photo {
  grid-column: 2 / -1;
  margin-top: var(--space-4);
}

.intro {
  grid-column: 1 / -1;
  display: grid;
  gap: var(--space-5);
  margin-top: var(--space-5);
}

.lede {
  max-width: 30ch;
}

.where {
  max-width: 36ch;
  color: var(--ink-soft);
}

.where strong {
  font-weight: 500;
  color: var(--ink);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.facts {
  grid-column: 1 / -1;
  display: grid;
  margin: var(--space-5) 0 0;
  border-top: 1px solid var(--line);
}

.facts li {
  display: grid;
  grid-template-columns: 2.5rem 1fr;
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--line);
  font-size: var(--step--1);
}

.facts .label {
  padding-top: 0.2em;
}

@media (prefers-reduced-motion: no-preference) {
  .js .line-inner {
    animation: rise 1s var(--ease-out) both;
  }

  .js .line:nth-of-type(2) .line-inner {
    animation-delay: 90ms;
  }

  .js .name {
    animation: fade 900ms var(--ease-out) both;
  }

  /*
   * A paper-coloured veil withdraws from the photograph. The image itself is
   * painted immediately underneath (it is the page's largest element), so the
   * animation does not delay Largest Contentful Paint.
   */
  .js .photo :deep(.picture) {
    position: relative;
  }

  .js .photo :deep(.picture)::after {
    content: '';
    position: absolute;
    inset: -1px;
    background: var(--paper);
    transform-origin: bottom;
    animation: unveil 1.1s 150ms var(--ease-in-out) both;
    pointer-events: none;
  }
}

@keyframes rise {
  from {
    transform: translateY(105%);
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

@keyframes unveil {
  to {
    transform: scaleY(0);
  }
}

@media (min-width: 48rem) {
  .photo {
    grid-column: 5 / -1;
    grid-row: 2 / span 2;
    margin-top: 0;
  }

  .title {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .intro {
    grid-column: 1 / 5;
    grid-row: 3;
    align-self: start;
  }

  .facts {
    grid-column: 1 / -1;
  }
}

@media (min-width: 64rem) {
  .hero {
    padding-top: var(--space-7);
    min-height: calc(100svh - var(--header-height));
  }

  .eyebrow {
    grid-column: 1 / 7;
  }

  .coords {
    display: block;
    grid-column: 7 / -1;
    text-align: right;
  }

  .title {
    grid-column: 1 / 10;
    grid-row: 2;
    margin-top: var(--space-6);
  }

  .photo {
    grid-column: 10 / -1;
    grid-row: 2 / span 2;
    align-self: start;
    margin-top: var(--space-7);
  }

  .intro {
    grid-column: 1 / 6;
    grid-row: 3;
    margin-top: var(--space-7);
  }

  .facts {
    grid-column: 6 / 10;
    grid-row: 3;
    align-self: start;
    margin-top: var(--space-7);
  }
}
</style>
