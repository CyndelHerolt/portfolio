<script setup lang="ts">
const { t } = useI18n()

usePageSeo(() => ({
  title: t('seo.homeTitle'),
  description: t('seo.homeDescription'),
  type: 'profile',
}))
</script>

<template>
  <div>
    <HomeHero />
    <!-- Three interludes, each its own printed device: contact sheet, letterboxed figure, colour bar. -->
    <HomeInterludeSheet />
    <HomeWork />
    <HomeAbout />
    <HomeExpertise />
    <HomeInterludeFigure />
    <HomeExperience />
    <HomeInterludeBar />
    <HomeContactInvite />
  </div>
</template>
