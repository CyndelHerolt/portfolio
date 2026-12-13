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
    <HomeWork />
    <HomeAbout />
    <HomeExpertise />
    <HomeExperience />
    <HomePhotography />
    <HomeContactInvite />
  </div>
</template>
