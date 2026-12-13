<script setup lang="ts">
import type { Annotation, ImageRef } from '~~/content/types'

/** A screenshot or image with optional numbered annotations, listed below for screen readers. */
defineProps<{ image: ImageRef; caption: string; annotations?: Annotation[] }>()
const { l } = useLocalized()
</script>

<template>
  <UiFrame :caption="caption">
    <div class="annotated">
      <UiResponsiveImage :id="image.id" :alt="l(image.alt)" sizes="(min-width: 64rem) 66vw, 100vw" />
      <span
        v-for="(note, index) in annotations"
        :key="note.label"
        class="pin"
        :style="{ left: `${note.x}%`, top: `${note.y}%` }"
        aria-hidden="true"
      >
        {{ index + 1 }}
      </span>
    </div>
    <ol v-if="annotations?.length" class="notes">
      <li v-for="note in annotations" :key="note.label">{{ note.label }}</li>
    </ol>
  </UiFrame>
</template>

<style scoped>
.annotated {
  position: relative;
}

.pin {
  position: absolute;
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  transform: translate(-50%, -50%);
  background: var(--accent);
  color: var(--accent-ink);
  font-family: var(--font-mono);
  font-size: var(--step--2);
}

.notes {
  display: grid;
  gap: var(--space-2);
  margin: var(--space-4) 0 0;
  padding-left: 1.5rem;
  font-size: var(--step--1);
}
</style>
