<script setup lang="ts">
import type { ImageRef } from '~~/content/types'

/** A row of images at their natural proportions, aligned on a shared baseline. */
const props = defineProps<{ images: ImageRef[]; caption?: string }>()
const { l } = useLocalized()

const items = computed(() =>
  props.images.map((image) => {
    const { width, height } = getImage(image.id)
    // flex-grow proportional to aspect ratio gives every image the same height.
    return { image, grow: width / height }
  }),
)
</script>

<template>
  <UiFrame :marks="false" :caption="caption">
    <ul role="list" class="gallery">
      <li v-for="item in items" :key="item.image.id" v-reveal="'mask'" :style="{ flexGrow: item.grow, flexBasis: `${item.grow * 12}rem` }">
        <UiResponsiveImage :id="item.image.id" :alt="l(item.image.alt)" sizes="(min-width: 64rem) 33vw, 100vw" />
      </li>
    </ul>
  </UiFrame>
</template>

<style scoped>
.gallery {
  display: flex;
  flex-wrap: wrap;
  gap: var(--gutter);
  margin: 0;
  align-items: flex-end;
}

.gallery li {
  min-width: 0;
}
</style>
