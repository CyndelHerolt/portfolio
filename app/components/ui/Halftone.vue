<script setup lang="ts">
import { getImage } from '~/utils/images'

/**
 * A halftone screen made from one of Cyndel's photographs
 * (public/textures/<id>.webp, see scripts/halftones.mjs). The screen is a
 * mask over a solid colour, so it prints in the theme's --screen colour.
 * Purely decorative: hidden from assistive technology.
 *
 * Screens below the fold are lazy: the mask (a 40–220 kB file) is only set
 * when the screen comes near the viewport, so it does not compete with the
 * first paint. Screens at the top of a page pass `eager`.
 */
const props = withDefaults(defineProps<{ id: string; position?: string; fit?: 'cover' | 'contain'; eager?: boolean }>(), {
  position: 'center',
  fit: 'cover',
  eager: false,
})

const root = useTemplateRef<HTMLElement>('root')
const visible = ref(props.eager)

onMounted(() => {
  if (visible.value || !root.value) return
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        visible.value = true
        observer.disconnect()
      }
    },
    { rootMargin: '400px 0px' },
  )
  observer.observe(root.value)
  onBeforeUnmount(() => observer.disconnect())
})

const image = computed(() => getImage(props.id))
const style = computed(() => ({
  aspectRatio: `${image.value.width} / ${image.value.height}`,
  '--mask': visible.value ? `url(/textures/${props.id}.webp)` : 'none',
  '--mask-position': props.position,
  '--mask-size': props.fit,
}))
</script>

<template>
  <div ref="root" class="halftone" :class="{ 'is-shown': visible }" aria-hidden="true" :style="style" />
</template>

<style scoped>
.halftone {
  background: var(--screen);
  /* Placements set --halftone-opacity to print fainter. */
  opacity: 0;
  -webkit-mask: var(--mask) var(--mask-position) / var(--mask-size) no-repeat;
  mask: var(--mask) var(--mask-position) / var(--mask-size) no-repeat;
  pointer-events: none;
  transition: opacity var(--duration-slow) var(--ease-out);
}

.halftone.is-shown {
  opacity: var(--halftone-opacity, var(--screen-opacity));
}

@media (prefers-reduced-motion: reduce) {
  .halftone {
    transition: none;
  }
}
</style>
