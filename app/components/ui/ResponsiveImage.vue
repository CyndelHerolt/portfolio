<script setup lang="ts">
import { getImage, imageUrl, srcset } from '~/utils/images'

/**
 * Renders a pre-processed WebP image with a responsive srcset, intrinsic
 * dimensions (no layout shift) and its dominant colour as placeholder.
 */
const props = withDefaults(
  defineProps<{
    id: string
    alt: string
    /** The `sizes` attribute: how wide the image is displayed. */
    sizes?: string
    priority?: boolean
    /** Optional CSS aspect-ratio to crop to, e.g. "4 / 5". Defaults to the original ratio. */
    ratio?: string
  }>(),
  { sizes: '100vw', priority: false, ratio: undefined },
)

const image = computed(() => getImage(props.id))
const fallback = computed(() => imageUrl(props.id, image.value.widths.at(-1)!))
</script>

<template>
  <picture class="picture" :style="{ backgroundColor: image.color, aspectRatio: ratio ?? `${image.width} / ${image.height}` }">
    <img
      :src="fallback"
      :srcset="srcset(id)"
      :sizes="sizes"
      :alt="alt"
      :width="image.width"
      :height="image.height"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : 'auto'"
      decoding="async"
    />
  </picture>
</template>

<style scoped>
.picture {
  display: block;
  overflow: hidden;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
