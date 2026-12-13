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
  <div class="visual" :style="{ viewTransitionName: `project-${project.slug}` }">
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
</style>
