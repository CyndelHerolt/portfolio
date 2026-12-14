<script setup lang="ts">
import { profile } from '~~/content/profile'
import { halftones } from '~~/content/visuals'

const { t } = useI18n()
const localePath = useLocalePath()

const facts = computed(() => [t('hero.facts.experience'), t('hero.facts.stack'), t('hero.facts.languages')])
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <!-- A skull from the Paris palaeontology gallery, as a red halftone screen. -->
    <UiHalftone :id="halftones.skull" class="screen" position="70% 50%" eager />

    <div class="container inner">
      <div class="hud top">
        <span class="dot" />
        <span>{{ t('hero.eyebrow') }}</span>
        <span class="rule" />
        <span class="coords">Troyes, FR — 48.30° N, 4.08° E</span>
      </div>

      <h1 id="hero-title" class="title">
        <span class="name serif">{{ profile.name }}</span>
        <span class="line display"
          ><span class="line-inner">{{ t('hero.titleLine1') }}</span></span
        >
        <span class="line display"
          ><span class="line-inner">{{ t('hero.titleLine2') }}</span></span
        >
      </h1>

      <div class="grid lower">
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
            <span class="num" aria-hidden="true">0{{ index + 1 }}</span>
            <span>{{ fact }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-top: var(--space-5);
  padding-bottom: var(--space-9);
}

.screen {
  position: absolute;
  z-index: -1;
  top: 3rem;
  right: -30%;
  width: 130%;
  max-width: none;
  /* The title crosses the screen: printed fainter so the capitals keep their contrast. */
  --halftone-opacity: 0.6;
}

.top {
  margin-bottom: var(--space-6);
}

.coords {
  display: none;
}

.title {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  /* "Développeuse" (12 capitals) must hold on one line from 320 px up. */
  font-size: clamp(2.3rem, 0.2rem + 12.4vw, 16.5rem);
  line-height: 0.82;
  text-wrap: initial;
}

.name {
  position: relative;
  z-index: 1;
  display: block;
  align-self: flex-start;
  margin-bottom: -0.08em;
  margin-left: 0.04em;
  /* A strip of paper pasted over the screen: the red name keeps its contrast. */
  padding: 0.02em 0.18em 0.06em;
  background: var(--paper);
  color: var(--accent);
  font-size: max(2.2rem, 0.36em);
  font-style: italic;
  line-height: 1;
  transform: rotate(-4deg);
  transform-origin: left bottom;
}

.line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.04em;
}

.line-inner {
  display: block;
}

.lower {
  row-gap: var(--space-6);
  margin-top: var(--space-7);
}

.photo {
  grid-column: 2 / -1;
}

.intro {
  grid-column: 1 / -1;
  display: grid;
  gap: var(--space-5);
}

.lede {
  max-width: 30ch;
}

.where {
  max-width: 36ch;
  color: var(--ink-soft);
}

.where strong {
  font-weight: 600;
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
  margin: 0;
  border-top: 2px solid var(--ink);
}

.facts li {
  display: grid;
  grid-template-columns: 2.75rem 1fr;
  align-items: baseline;
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--line);
  font-size: var(--step--1);
  background: var(--paper);
}

.num {
  font-family: var(--font-mono);
  font-size: var(--step--2);
  color: var(--accent);
}

@media (prefers-reduced-motion: no-preference) {
  .js .line-inner {
    animation: rise 1s var(--ease-out) both;
  }

  .js .line:nth-of-type(3) .line-inner {
    animation-delay: 90ms;
  }

  .js .name {
    animation: stamp 700ms 350ms var(--ease-out) both;
  }

  .js .screen {
    animation: fade 1.6s 200ms var(--ease-out) both;
  }
}

@keyframes rise {
  from {
    transform: translateY(105%);
  }
}

@keyframes stamp {
  from {
    opacity: 0;
    transform: rotate(-4deg) scale(1.15);
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

@media (min-width: 48rem) {
  .screen {
    top: 0;
    right: -12%;
    width: 78%;
  }

  .photo {
    grid-column: 5 / -1;
    grid-row: 1 / span 2;
  }

  .intro {
    grid-column: 1 / 5;
    grid-row: 1;
  }

  .facts {
    grid-column: 1 / 5;
    grid-row: 2;
    align-self: end;
  }
}

@media (min-width: 64rem) {
  .hero {
    padding-top: var(--space-6);
  }

  .screen {
    top: -4rem;
    right: -6%;
    width: 58%;
  }

  .coords {
    display: inline;
  }

  .lower {
    margin-top: calc(var(--space-7) * -0.4);
  }

  .photo {
    grid-column: 10 / -1;
    grid-row: 1 / span 2;
    margin-top: calc(var(--space-9) * -1.2);
  }

  .intro {
    grid-column: 1 / 6;
    grid-row: 1;
    margin-top: var(--space-7);
  }

  .facts {
    grid-column: 6 / 10;
    grid-row: 1;
    align-self: start;
    margin-top: var(--space-7);
  }
}
</style>
