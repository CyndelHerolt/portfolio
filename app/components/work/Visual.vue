<script setup lang="ts">
import type { Project } from '~~/content/types'

/** The visual of a project: its cover photograph, or a drawn plate for internal tools. */
const props = withDefaults(defineProps<{ project: Project; sizes?: string; priority?: boolean }>(), {
  sizes: '(min-width: 64rem) 55vw, 100vw',
  priority: false,
})
const { l } = useLocalized()
const label = computed(() => (props.project.plate ? l(props.project.plate.caption) : ''))
</script>

<template>
  <div class="visual" :class="{ 'is-photo': project.cover }" :style="{ viewTransitionName: `project-${project.slug}` }">
    <UiResponsiveImage
      v-if="project.cover"
      :id="project.cover.id"
      :alt="l(project.cover.alt)"
      :sizes="sizes"
      :priority="priority"
      ratio="4 / 3"
    />
    <WorkPlate v-else-if="project.plate" :motif="project.plate.motif" :label="label" />
  </div>
</template>

<style scoped>
.visual {
  overflow: hidden;
  background: var(--photo-bg);
}

.visual :deep(img),
.visual :deep(svg) {
  transition: transform 1.2s var(--ease-out);
}

/*
 * Cover photographs are printed like the other photographs of the site:
 * their greys under the red ink, which withdraws on hover to leave them in
 * black and white. The work itself is shown in colour in the case study.
 */
.is-photo {
  position: relative;
}

.is-photo :deep(img) {
  filter: grayscale(1) contrast(1.3) brightness(0.85);
}

.is-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--screen);
  mix-blend-mode: multiply;
  pointer-events: none;
  transition: opacity var(--duration-slow) var(--ease-out);
}

.is-photo:hover::after {
  opacity: 0;
}
</style>
