<script setup lang="ts">
import { profile } from '~~/content/profile'

const { t, locale } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="section container invite" aria-labelledby="contact-title">
    <div class="grid">
      <p class="index label" aria-hidden="true">06</p>
      <h2 id="contact-title" v-reveal class="title">
        <span>{{ t('home.contactTitle') }}</span>
        <span class="serif">{{ t('home.contactTitle2') }}</span>
      </h2>
      <div class="body">
        <UiCopyEmail :email="profile.email" />
        <ul role="list" class="links">
          <li><UiArrowLink :to="profile.social.github">GitHub</UiArrowLink></li>
          <li><UiArrowLink :to="profile.social.linkedin">LinkedIn</UiArrowLink></li>
          <li>
            <UiArrowLink :to="`/cv/cyndel-herolt-resume-${locale}.pdf`" download>{{ t('contact.resume') }}</UiArrowLink>
          </li>
          <li>
            <UiArrowLink :to="localePath('/contact')">{{ t('nav.contact') }}</UiArrowLink>
          </li>
        </ul>
        <p class="availability label">{{ t('contact.availability') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  row-gap: var(--space-6);
}

.index,
.title,
.body {
  grid-column: 1 / -1;
}

.title {
  display: flex;
  flex-direction: column;
  font-size: var(--step-5);
  line-height: 0.95;
  letter-spacing: var(--tracking-display);
}

.title .serif {
  font-style: italic;
  letter-spacing: -0.02em;
}

.body {
  display: grid;
  gap: var(--space-6);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-6);
  margin: 0;
}

.availability {
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: var(--step--1);
}

@media (min-width: 64rem) {
  .index {
    grid-column: 1 / 3;
  }

  .title {
    grid-column: 3 / -1;
  }

  .body {
    grid-column: 7 / -1;
  }
}
</style>
