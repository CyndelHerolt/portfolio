<script setup lang="ts">
import { halftones } from '~~/content/visuals'

/**
 * Interlude before the experience: one wide photograph, letterboxed like a
 * film still and printed as a halftone screen like the other photographs
 * of the home page, framed with the site's crop marks and captioned as a
 * figure. The screen itself is decorative; the caption is read.
 */
const { t } = useI18n()
</script>

<template>
  <div class="interlude container">
    <UiFrame :figure="t('home.interludeFigure')" :caption="t('home.interludeCaption')">
      <div class="still">
        <UiHalftone :id="halftones.bassist" class="screen" position="50% 40%" />
      </div>
    </UiFrame>
  </div>
</template>

<style scoped>
.interlude {
  padding-block: var(--space-8);
}

.still {
  position: relative;
  aspect-ratio: 21 / 9;
  overflow: hidden;
  background: var(--raised);
}

.screen {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  aspect-ratio: auto !important;
}
</style>
