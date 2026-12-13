<script setup lang="ts">
import { projects } from '~~/content/projects'

const { t } = useI18n()

usePageSeo(() => ({ title: t('seo.workTitle'), description: t('seo.workDescription') }))
</script>

<template>
  <div class="container page">
    <UiSectionHead :level="1" :title="t('work.title')" :intro="t('work.intro')" />

    <WorkEntry v-for="(project, index) in projects" :key="project.slug" :project="project" :index="index" :heading-level="2" />
  </div>
</template>

<style scoped>
.page {
  padding-top: var(--space-8);
}
</style>
