<script setup lang="ts">
import { featuredProjects } from '~~/content/projects'

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section id="work" class="section container" aria-labelledby="work-title">
    <UiSectionHead index="01" title-id="work-title" :title="t('home.workTitle')" :intro="t('home.workIntro')" />
    <WorkEntry v-for="(project, index) in featuredProjects" :key="project.slug" :project="project" :index="index" />
    <div class="more">
      <UiArrowLink :to="localePath('/work')">{{ t('home.allWork') }}</UiArrowLink>
    </div>
  </section>
</template>

<style scoped>
.more {
  padding-top: var(--space-6);
  border-top: 1px solid var(--line);
}
</style>
