<script setup lang="ts">
import { story } from '~~/content/about'
import { halftones, portrait } from '~~/content/visuals'
import { certifications, education, profile, skills } from '~~/content/profile'

const { t } = useI18n()
const { l, term } = useLocalized()

usePageSeo(() => ({
  title: t('seo.aboutTitle'),
  description: t('seo.aboutDescription'),
  type: 'profile',
}))
</script>

<template>
  <div>
    <UiHalftone :id="halftones.horns" class="page-screen is-tall" eager />
    <div class="container page">
      <header class="intro grid">
        <h1 class="title display">{{ t('about.title') }}</h1>
        <p class="lede">{{ t('about.lede') }}</p>
        <UiFrame class="portrait" :figure="t('about.portraitFigure')" :caption="t('about.portraitCaption')">
          <UiResponsiveImage
            :id="portrait.id"
            :alt="l(portrait.alt)"
            sizes="(min-width: 64rem) 58vw, 100vw"
            ratio="16 / 9"
            priority
            class="duotone"
          />
        </UiFrame>
      </header>

      <section class="story" aria-labelledby="story-title">
        <h2 id="story-title" class="block-title">{{ t('about.storyTitle') }}</h2>
        <ol role="list" class="chapters">
          <li v-for="chapter in story" :key="chapter.marker" v-reveal class="chapter grid">
            <p class="label marker" aria-hidden="true">{{ chapter.marker }}</p>
            <h3 class="chapter-title">{{ l(chapter.title) }}</h3>
            <div class="chapter-body prose">
              <p v-for="paragraph in l(chapter.body)" :key="paragraph">{{ paragraph }}</p>
            </div>
          </li>
        </ol>
      </section>

      <!-- Photography and analogue collage, laid out as a pasted-up poster. -->
      <AboutOffscreen />

      <section class="skills" aria-labelledby="skills-title">
        <h2 id="skills-title" class="block-title">{{ t('about.skillsTitle') }}</h2>
        <div class="skill-groups">
          <div v-for="group in skills" :key="group.title.en" class="group">
            <h3 class="label group-title">{{ l(group.title) }}</h3>
            <p class="tier">{{ t('about.skillsCore') }}</p>
            <ul role="list" class="terms">
              <li v-for="item in group.core" :key="term(item)">{{ term(item) }}</li>
            </ul>
            <p class="tier">{{ t('about.skillsFamiliar') }}</p>
            <ul role="list" class="terms is-familiar">
              <li v-for="item in group.familiar" :key="term(item)">{{ term(item) }}</li>
            </ul>
          </div>
        </div>
      </section>

      <div class="facts grid">
        <section class="col" aria-labelledby="education-title">
          <h2 id="education-title" class="block-title small">{{ t('about.educationTitle') }}</h2>
          <ol role="list" class="rows">
            <li v-for="item in education" :key="item.start">
              <p class="label">{{ item.start }} — {{ item.end }}</p>
              <h3 class="row-title">{{ l(item.title) }}</h3>
              <p class="muted">{{ l(item.detail) }} {{ item.school }}.</p>
              <p v-if="item.note" class="muted">{{ l(item.note) }}</p>
            </li>
          </ol>
        </section>

        <section class="col" aria-labelledby="cert-title">
          <h2 id="cert-title" class="block-title small">{{ t('about.certificationsTitle') }}</h2>
          <ul role="list" class="rows">
            <li v-for="item in certifications" :key="item.title.en">
              <h3 class="row-title">{{ l(item.title) }}</h3>
              <p class="muted">{{ l(item.detail) }}</p>
            </li>
          </ul>

          <h2 class="block-title small spaced">{{ t('about.languagesTitle') }}</h2>
          <dl class="languages">
            <div v-for="language in profile.languages" :key="language.name.en">
              <dt>{{ l(language.name) }}</dt>
              <dd class="muted">{{ l(language.level) }}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
    <HomeContactInvite />
  </div>
</template>

<style scoped>
.page {
  padding-top: var(--space-8);
}

.intro {
  row-gap: var(--space-6);
}

.title {
  grid-column: 1 / -1;
  font-size: var(--step-5);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
}

.lede {
  grid-column: 1 / -1;
  max-width: 30ch;
  font-family: var(--font-serif);
  font-size: var(--step-3);
  line-height: 1.1;
}

.portrait {
  grid-column: 1 / -1;
  margin-top: var(--space-5);
}

/*
 * The photograph is printed in two colours: its greys
 * multiplied over signal red. On hover, the red withdraws and leaves the
 * photograph in black and white.
 */
.duotone {
  position: relative;
  background: #000 !important;
}

.duotone :deep(img) {
  object-position: 50% 40%;
  filter: grayscale(1) contrast(1.25) brightness(0.95);
}

/* The red ink, multiplied over the black-and-white print. */
.duotone::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--screen);
  mix-blend-mode: multiply;
  pointer-events: none;
  transition: opacity var(--duration-slow) var(--ease-out);
}

.portrait:hover .duotone::after {
  opacity: 0;
}

.block-title {
  margin-bottom: var(--space-6);
  font-size: var(--step-4);
  letter-spacing: var(--tracking-display);
  line-height: 1;
}

.block-title.small {
  font-size: var(--step-2);
}

.spaced {
  margin-top: var(--space-7);
}

.story,
.offscreen,
.skills,
.facts {
  margin-top: var(--space-9);
}

.chapters {
  margin: 0;
}

.chapter {
  row-gap: var(--space-3);
  padding-block: var(--space-6);
  border-top: 1px solid var(--line);
}

.marker,
.chapter-title,
.chapter-body {
  grid-column: 1 / -1;
}

.chapter-title {
  font-size: var(--step-2);
}

.chapter-body {
  font-size: var(--step-1);
  line-height: 1.5;
}

.skill-groups {
  display: grid;
  gap: var(--space-6) var(--gutter);
}

.group {
  padding-top: var(--space-4);
  border-top: 1px solid var(--ink);
}

.group-title {
  color: var(--ink);
  margin-bottom: var(--space-4);
}

.tier {
  margin-top: var(--space-4);
  font-size: var(--step--2);
  color: var(--muted);
}

.terms {
  display: flex;
  flex-wrap: wrap;
  gap: 0 0.5em;
  margin: var(--space-2) 0 0;
  font-size: var(--step-0);
}

.terms li:not(:last-child)::after {
  content: ' /';
  color: var(--line-strong);
}

.terms.is-familiar {
  color: var(--ink-soft);
  font-size: var(--step--1);
}

.note {
  margin-top: var(--space-6);
  max-width: 70ch;
  font-family: var(--font-mono);
  font-size: var(--step--2);
  line-height: 1.6;
  color: var(--muted);
}

.facts {
  row-gap: var(--space-8);
}

.col {
  grid-column: 1 / -1;
}

.rows {
  display: grid;
  gap: var(--space-5);
  margin: 0;
}

.rows li {
  display: grid;
  gap: var(--space-1);
  padding-top: var(--space-4);
  border-top: 1px solid var(--line);
}

.row-title {
  font-size: var(--step-1);
}

.muted {
  color: var(--muted);
  font-size: var(--step--1);
}

.languages {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4) var(--gutter);
}

@media (min-width: 48rem) {
  .skill-groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 64rem) {
  .title {
    grid-column: 1 / 6;
  }

  .lede {
    grid-column: 6 / -1;
    align-self: end;
  }

  /* Left-aligned: the halftone screen behind the title stays visible on the right. */
  .portrait {
    grid-column: 1 / 9;
  }

  .marker {
    grid-column: 1 / 3;
  }

  .chapter-title {
    grid-column: 3 / 6;
  }

  .chapter-body {
    grid-column: 6 / -1;
  }

  .skill-groups {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .col:first-child {
    grid-column: 1 / 7;
  }

  .col:last-child {
    grid-column: 8 / -1;
  }
}
</style>
