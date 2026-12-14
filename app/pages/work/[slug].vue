<script setup lang="ts">
import { caseScreens } from '~~/content/visuals'
import { findProject, projects } from '~~/content/projects'
import { projectSchema } from '~/utils/structured-data'

const route = useRoute()
const { t } = useI18n()
const { l, locale } = useLocalized()
const localePath = useLocalePath()
const { public: config } = useRuntimeConfig()

const project = findProject(String(route.params.slug))
if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const screen = caseScreens[project.slug]!
const copy = computed(() => l(project.copy))
const index = projects.indexOf(project)
const next = projects[(index + 1) % projects.length]!

usePageSeo(() => ({
  title: copy.value.title,
  description: copy.value.seoDescription,
  type: 'article',
  image: { path: `/og/${project.slug}-${locale.value}.png`, alt: t('seo.ogProjectAlt', { title: copy.value.title }) },
}))

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(
        projectSchema(project, config.siteUrl, `${config.siteUrl}${localePath(`/work/${project.slug}`)}`, locale.value),
      ),
    },
  ],
}))
</script>

<template>
  <article class="case">
    <UiHalftone v-if="screen.layout === 'corner'" :id="screen.id" class="page-screen" eager />
    <header class="container intro grid">
      <NuxtLink :to="localePath('/work')" class="back label">← {{ t('project.back') }}</NuxtLink>
      <p class="kind label">{{ String(index + 1).padStart(2, '0') }} — {{ copy.category }}</p>
      <h1 class="title display">{{ copy.title }}</h1>
      <p class="summary">{{ copy.summary }}</p>
      <dl class="meta">
        <div>
          <dt class="label">{{ t('work.year') }}</dt>
          <dd>{{ l(project.period) }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('work.role') }}</dt>
          <dd>{{ copy.role }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('work.stack') }}</dt>
          <dd class="mono">{{ project.stack.join(' · ') }}</dd>
        </div>
        <div v-if="project.links.repository || project.links.live">
          <dt class="sr-only">{{ t('project.linksLabel') }}</dt>
          <dd class="links">
            <UiArrowLink v-if="project.links.repository" :to="project.links.repository">{{ t('project.repository') }}</UiArrowLink>
            <UiArrowLink v-if="project.links.live" :to="project.links.live">{{ t('project.live') }}</UiArrowLink>
          </dd>
        </div>
      </dl>
    </header>

    <div class="container">
      <div class="hero-wrap" :class="`is-${screen.layout}`">
        <UiHalftone v-if="screen.layout === 'offset'" :id="screen.id" class="case-screen" :position="screen.position" eager />
        <UiFrame class="hero-visual" :caption="project.plate ? l(project.plate.caption) : undefined">
          <WorkVisual :project="project" sizes="100vw" priority />
        </UiFrame>
      </div>
      <p v-if="project.slug === 'uniservices'" class="notice">{{ t('project.noScreenshots') }}</p>
    </div>

    <UiHalftone v-if="screen.layout === 'band'" :id="screen.id" class="case-band" :position="screen.position" />

    <div class="container body grid">
      <nav class="toc" :aria-label="t('project.contents')">
        <p class="label">{{ t('project.contents') }}</p>
        <ol role="list">
          <li v-for="(section, i) in copy.sections" :key="section.id">
            <a :href="`#${section.id}`">
              <span class="label" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              {{ section.title }}
            </a>
          </li>
        </ol>
        <UiHalftone v-if="screen.layout === 'margin'" :id="screen.id" class="margin-screen" :position="screen.position" />
      </nav>

      <div class="sections">
        <section
          v-for="(section, i) in copy.sections"
          :id="section.id"
          :key="section.id"
          class="section-block"
          :aria-labelledby="`${section.id}-title`"
        >
          <h2 :id="`${section.id}-title`" v-reveal class="section-title">
            <span class="label" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            {{ section.title }}
          </h2>
          <div class="blocks">
            <CaseBlock v-for="(block, b) in section.blocks" :key="b" :block="block" />
          </div>
        </section>
      </div>
    </div>

    <nav class="container next" :aria-label="t('project.next')">
      <NuxtLink :to="localePath(`/work/${next.slug}`)" class="next-link">
        <span class="label">{{ t('project.next') }}</span>
        <span class="next-title">{{ l(next.copy).title }} <span class="arrow" aria-hidden="true">→</span></span>
      </NuxtLink>
    </nav>
  </article>
</template>

<style scoped>
.intro {
  row-gap: var(--space-5);
  padding-top: var(--space-7);
  padding-bottom: var(--space-7);
}

.back,
.kind,
.title,
.summary,
.meta {
  grid-column: 1 / -1;
}

.back {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  text-decoration: none;
  justify-self: start;
}

.back:hover {
  color: var(--ink);
}

/* Sized so that the longest word of a project name ("Communication") holds on one line. */
.title {
  font-size: clamp(2.1rem, 0.25rem + 9.4vw, 14rem);
  overflow-wrap: anywhere;
}

.summary {
  font-size: var(--step-2);
  line-height: 1.3;
  letter-spacing: -0.015em;
  max-width: 38ch;
}

.meta {
  display: grid;
  gap: var(--space-4);
  align-self: end;
  font-size: var(--step--1);
}

.meta dd {
  margin-top: var(--space-1);
}

.mono {
  font-family: var(--font-mono);
  font-size: var(--step--2);
  line-height: 1.6;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-5);
}

.hero-visual :deep(.visual) {
  max-height: 80vh;
}

/* Halftone placements, one per project (content/visuals.ts, caseScreens). */
.hero-wrap {
  position: relative;
  isolation: isolate;
}

/* offset: behind the visual, shifted up and right like a misregistered plate. */
.is-offset .case-screen {
  position: absolute;
  z-index: -1;
  top: calc(var(--space-7) * -1);
  right: calc(var(--gutter) * -1);
  width: 60%;
  height: 100%;
  aspect-ratio: auto !important;
}

/*
 * margin: an ornament of the page, not of the project. A narrow column of
 * screen under the table of contents, bleeding off the left edge of the page
 * and following the reading on large screens; a short strip on small ones.
 */
.margin-screen {
  height: clamp(5rem, 3rem + 6vw, 8rem);
  margin-top: var(--space-6);
  margin-inline-start: calc(var(--gutter) * -1);
  aspect-ratio: auto !important;
}

@media (min-width: 64rem) {
  .margin-screen {
    width: 70%;
    height: min(62vh, 36rem);
  }
}

/* band: a full-width strip between the visual and the text. */
.case-band {
  height: clamp(7rem, 4rem + 10vw, 14rem);
  margin-top: var(--space-8);
  aspect-ratio: auto !important;
}

.notice {
  margin-top: var(--space-4);
  max-width: 70ch;
  font-size: var(--step--1);
  color: var(--muted);
}

.body {
  padding-top: var(--space-9);
  row-gap: var(--space-8);
}

.toc {
  grid-column: 1 / -1;
}

.toc ol {
  display: grid;
  gap: var(--space-1);
  margin: var(--space-3) 0 0;
}

.toc a {
  display: flex;
  gap: var(--space-3);
  align-items: baseline;
  padding-block: var(--space-1);
  font-size: var(--step--1);
  text-decoration: none;
  color: var(--ink-soft);
}

.toc a:hover {
  color: var(--accent);
}

.sections {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-9);
  min-width: 0;
}

.section-block {
  scroll-margin-top: calc(var(--header-height) + var(--space-5));
}

.section-title {
  display: flex;
  gap: var(--space-4);
  align-items: baseline;
  margin-bottom: var(--space-6);
  font-size: var(--step-3);
  letter-spacing: var(--tracking-display);
  line-height: 1.05;
}

.blocks {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-7);
}

.next {
  margin-top: var(--space-9);
}

.next-link {
  display: grid;
  gap: var(--space-3);
  padding-block: var(--space-7);
  border-top: 1px solid var(--ink);
  text-decoration: none;
}

.next-title {
  min-width: 0;
  font-size: var(--step-5);
  line-height: 1;
  letter-spacing: var(--tracking-display);
  overflow-wrap: break-word;
  hyphens: auto;
}

.next-link:hover .next-title {
  color: var(--accent);
}

.arrow {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.6em;
  transition: transform var(--duration) var(--ease-out);
}

.next-link:hover .arrow {
  transform: translateX(0.2em);
}

@media (min-width: 64rem) {
  /* Nine columns: the longest word still holds on one line. */
  .title {
    grid-column: 1 / 10;
    font-size: min(7.4vw, 12rem);
  }

  .summary {
    grid-column: 1 / 8;
  }

  .meta {
    grid-column: 9 / -1;
    grid-row: 3 / span 2;
  }

  .toc {
    grid-column: 1 / 4;
    position: sticky;
    top: calc(var(--header-height) + var(--space-6));
    align-self: start;
  }

  .sections {
    grid-column: 4 / -1;
  }
}
</style>
