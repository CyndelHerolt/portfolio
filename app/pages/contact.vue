<script setup lang="ts">
import { halftones } from '~~/content/visuals'
import { profile } from '~~/content/profile'

const { t, locale } = useI18n()
const { l } = useLocalized()

usePageSeo(() => ({ title: t('seo.contactTitle'), description: t('seo.contactDescription') }))
</script>

<template>
  <div class="container page">
    <UiHalftone :id="halftones.ribcage" class="page-screen" eager />
    <div class="grid">
      <h1 class="title">
        <span class="display">{{ t('home.contactTitle') }}</span>
        <span class="serif">{{ t('home.contactTitle2') }}</span>
      </h1>

      <div class="main">
        <p class="lede">{{ t('contact.lede') }}</p>
        <h2 class="label">{{ t('contact.email') }}</h2>
        <UiCopyEmail :email="profile.email" large />
      </div>

      <aside class="side">
        <h2 class="label">{{ t('contact.elsewhere') }}</h2>
        <ul role="list" class="links">
          <li><UiArrowLink :to="profile.social.github">GitHub</UiArrowLink></li>
          <li><UiArrowLink :to="profile.social.linkedin">LinkedIn</UiArrowLink></li>
          <li>
            <UiArrowLink :to="`/cv/cyndel-herolt-resume-${locale}.pdf`" download>{{ t('contact.resume') }}</UiArrowLink>
          </li>
        </ul>
        <p class="where">{{ l(profile.location) }}<br />{{ l(profile.availability) }}</p>
        <p class="note">{{ t('contact.availability') }}</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: var(--space-8);
  min-height: 70vh;
}

.grid {
  row-gap: var(--space-8);
}

.title {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  font-size: var(--step-display);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
}

.title .serif {
  font-style: italic;
  letter-spacing: -0.02em;
}

.main,
.side {
  grid-column: 1 / -1;
  display: grid;
  gap: var(--space-4);
  align-content: start;
}

.lede {
  max-width: 40ch;
  margin-bottom: var(--space-5);
  font-size: var(--step-1);
  color: var(--ink-soft);
}

.links {
  display: grid;
  gap: var(--space-1);
  margin: 0 0 var(--space-5);
  justify-items: start;
}

.where {
  font-size: var(--step--1);
}

.note {
  font-size: var(--step--1);
  color: var(--muted);
}

@media (min-width: 64rem) {
  .main {
    grid-column: 1 / 8;
  }

  .side {
    grid-column: 9 / -1;
  }
}
</style>
