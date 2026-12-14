<script setup lang="ts">
import { halftones, offscreenPhoto } from '~~/content/visuals'
import { profile } from '~~/content/profile'

/**
 * "Off screen": photography and analogue collage. Built from the site's own
 * vocabulary: the hud marker, a display title, a framed photograph printed
 * in red (black and white on hover, like the About portrait), a halftone
 * screen behind it, the italic statement and an arrow link.
 */
const { t } = useI18n()
const { l } = useLocalized()
</script>

<template>
  <section class="offscreen grid" aria-labelledby="offscreen-title">
    <div class="head">
      <p class="hud">
        <span class="dot" aria-hidden="true" />
        <span>{{ t('about.offscreenTag') }}</span>
        <span class="rule" aria-hidden="true" />
      </p>
      <h2 id="offscreen-title" class="title display">{{ t('about.offscreenTitle') }}</h2>
    </div>

    <div class="visual">
      <UiHalftone :id="halftones.balconies" class="screen" />
      <UiFrame class="photo" :figure="t('about.offscreenFigure')" :caption="t('about.offscreenCaption')">
        <UiResponsiveImage
          :id="offscreenPhoto.id"
          :alt="l(offscreenPhoto.alt)"
          sizes="(min-width: 64rem) 20rem, 13rem"
          ratio="4 / 5"
          class="duotone"
        />
      </UiFrame>
    </div>

    <div class="text">
      <p class="body">{{ t('about.offscreenBody') }}</p>
      <p class="statement serif">{{ t('about.offscreenMore') }}</p>
      <UiArrowLink v-if="profile.social.instagram" :to="profile.social.instagram" variant="outline">{{
        t('about.offscreenLink')
      }}</UiArrowLink>
    </div>
  </section>
</template>

<style scoped>
.offscreen {
  row-gap: var(--space-6);
  padding-top: var(--space-6);
  border-top: 2px solid var(--ink);
}

.head,
.visual,
.text {
  grid-column: 1 / -1;
}

.hud {
  margin-bottom: var(--space-4);
}

.title {
  font-size: var(--step-5);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
}

/* The halftone screen sits behind the photograph, offset like a misregistered print. */
.visual {
  position: relative;
  isolation: isolate;
  max-width: 13rem;
}

.screen {
  position: absolute;
  z-index: -1;
  top: 10%;
  left: 36%;
  /* Stays within the height of the frame: never under the text that follows. */
  width: 70%;
}

@media (min-width: 64rem) {
  .screen {
    top: 14%;
    left: 32%;
    width: 100%;
  }
}

/* Printed like the About portrait: greys under a red ink that withdraws on hover. */
.duotone {
  position: relative;
  background: #000 !important;
}

.duotone :deep(img) {
  filter: grayscale(1) contrast(1.25) brightness(0.95);
}

.duotone::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--screen);
  mix-blend-mode: multiply;
  pointer-events: none;
  transition: opacity var(--duration-slow) var(--ease-out);
}

.photo:hover .duotone::after {
  opacity: 0;
}

.text {
  display: grid;
  gap: var(--space-5);
  align-content: end;
  justify-items: start;
}

.statement {
  max-width: 18ch;
  font-size: var(--step-3);
  font-style: italic;
  line-height: 1.05;
  color: var(--accent);
}

.body {
  max-width: 46ch;
  font-size: var(--step-1);
  line-height: 1.5;
  color: var(--ink-soft);
}

@media (min-width: 64rem) {
  .head {
    grid-column: 1 / 7;
  }

  .visual {
    grid-column: 2 / 5;
    grid-row: 2;
    max-width: 20rem;
  }

  .text {
    grid-column: 7 / -1;
    grid-row: 2;
  }
}
</style>
