<script setup lang="ts">
import type { ImageRef } from '~~/content/types'

/**
 * Before/after comparison. A native range input drives the split, so it is
 * keyboard and screen-reader operable without custom ARIA.
 */
defineProps<{
  before: { image: ImageRef; label: string }
  after: { image: ImageRef; label: string }
  caption?: string
}>()
const { t } = useI18n()
const { l } = useLocalized()
const split = ref(50)
const id = useId()
</script>

<template>
  <UiFrame :caption="caption">
    <div class="compare" :style="{ '--split': `${split}%` }">
      <UiResponsiveImage :id="after.image.id" :alt="l(after.image.alt)" sizes="(min-width: 64rem) 66vw, 100vw" />
      <div class="before">
        <UiResponsiveImage :id="before.image.id" :alt="l(before.image.alt)" sizes="(min-width: 64rem) 66vw, 100vw" />
      </div>
      <span class="tag tag-before label">{{ before.label }}</span>
      <span class="tag tag-after label">{{ after.label }}</span>
      <span class="divider" aria-hidden="true" />
    </div>
    <label :for="id" class="sr-only">{{ t('project.before') }} / {{ t('project.after') }}</label>
    <input :id="id" v-model.number="split" class="range" type="range" min="0" max="100" step="1" />
  </UiFrame>
</template>

<style scoped>
.compare {
  position: relative;
}

.before {
  position: absolute;
  inset: 0;
  clip-path: inset(0 calc(100% - var(--split)) 0 0);
}

.divider {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--split);
  width: 1px;
  background: var(--paper);
  box-shadow: 0 0 0 1px rgb(0 0 0 / 20%);
}

.tag {
  position: absolute;
  top: var(--space-3);
  padding: var(--space-1) var(--space-2);
  background: var(--paper);
  color: var(--ink);
}

.tag-before {
  left: var(--space-3);
}

.tag-after {
  right: var(--space-3);
}

.range {
  width: 100%;
  margin-top: var(--space-4);
  accent-color: var(--accent);
}
</style>
