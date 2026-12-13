<script setup lang="ts">
import type { Photo } from '~~/content/types'

/**
 * Justified rows: each photograph grows in proportion to its aspect ratio,
 * so every image keeps its original framing and rows share a height.
 * Reading order and tab order follow the visual order.
 */
const props = defineProps<{ photos: Photo[]; offset: number }>()
const emit = defineEmits<{ open: [index: number] }>()
const { t } = useI18n()
const { l } = useLocalized()

const items = computed(() =>
  props.photos.map((photo, i) => {
    const { width, height } = getImage(photo.id)
    return { photo, ratio: width / height, index: props.offset + i }
  }),
)
</script>

<template>
  <ul role="list" class="photo-grid">
    <li
      v-for="item in items"
      :key="item.photo.id"
      v-reveal="'mask'"
      class="cell"
      :style="{ flexGrow: item.ratio, flexBasis: `calc(${item.ratio} * var(--row))` }"
    >
      <button
        type="button"
        class="open"
        :data-photo="item.photo.id"
        :aria-label="t('photography.open', { alt: l(item.photo.alt) })"
        @click="emit('open', item.index)"
      >
        <UiResponsiveImage :id="item.photo.id" alt="" sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 45vw, 90vw" />
      </button>
    </li>
    <!-- Keeps the last row from stretching. -->
    <li class="filler" aria-hidden="true" />
  </ul>
</template>

<style scoped>
.photo-grid {
  --row: 9rem;

  display: flex;
  flex-wrap: wrap;
  gap: var(--gutter);
  margin: 0;
}

.cell {
  min-width: 0;
}

.filler {
  flex-grow: 10;
}

.open {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}

.open :deep(img) {
  transition:
    transform 1.2s var(--ease-out),
    filter var(--duration) ease;
}

.open:hover :deep(img) {
  transform: scale(1.02);
}

.open:focus-visible {
  outline-offset: 4px;
}

@media (min-width: 48rem) {
  .photo-grid {
    --row: 14rem;
  }
}

@media (min-width: 90rem) {
  .photo-grid {
    --row: 18rem;
  }
}
</style>
