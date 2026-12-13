<script setup lang="ts">
import type { ImageRef } from '~~/content/types'

/** Desktop and mobile screenshots side by side, drawn as simple frames rather than device mock-ups. */
defineProps<{ desktop: ImageRef; mobile: ImageRef; caption?: string }>()
const { t } = useI18n()
const { l } = useLocalized()
</script>

<template>
  <UiFrame :marks="false" :caption="caption">
    <div class="devices">
      <figure class="desktop">
        <div class="screen"><UiResponsiveImage :id="desktop.id" :alt="l(desktop.alt)" sizes="(min-width: 64rem) 50vw, 100vw" /></div>
        <figcaption class="label">{{ t('project.desktop') }}</figcaption>
      </figure>
      <figure class="mobile">
        <div class="screen"><UiResponsiveImage :id="mobile.id" :alt="l(mobile.alt)" sizes="(min-width: 64rem) 16vw, 40vw" /></div>
        <figcaption class="label">{{ t('project.mobile') }}</figcaption>
      </figure>
    </div>
  </UiFrame>
</template>

<style scoped>
.devices {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: var(--gutter);
  align-items: end;
  padding: var(--space-6);
  background: var(--paper-raised);
}

figure {
  margin: 0;
}

.screen {
  border: 1px solid var(--line-strong);
  border-top-width: 10px;
  background: var(--paper);
}

.mobile .screen {
  border-width: 10px 4px 14px;
  border-radius: 0;
}

figcaption {
  margin-top: var(--space-2);
}
</style>
