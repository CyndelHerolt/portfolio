<script setup lang="ts">
import type { Project } from '~~/content/types'

/**
 * One project in an editorial list: large visual, numbered title, metadata.
 * The whole entry is clickable through a single link on the title.
 */
const props = defineProps<{ project: Project; index: number; headingLevel?: 2 | 3 }>()

const { t } = useI18n()
const { l } = useLocalized()
const localePath = useLocalePath()

const copy = computed(() => l(props.project.copy))
const reversed = computed(() => props.index % 2 === 1)
const number = computed(() => String(props.index + 1).padStart(2, '0'))
</script>

<template>
  <article class="entry grid" :class="{ 'is-reversed': reversed }">
    <div v-reveal="'mask'" class="media">
      <WorkVisual :project="project" />
    </div>

    <div class="text">
      <p class="label number" aria-hidden="true">
        <span class="num">{{ number }}</span> — {{ t(`work.kinds.${project.kind}`) }}
      </p>
      <component :is="`h${headingLevel ?? 3}`" class="title display">
        <NuxtLink :to="localePath(`/work/${project.slug}`)" class="stretched">{{ copy.title }}</NuxtLink>
      </component>
      <p class="summary">{{ copy.summary }}</p>

      <dl class="meta">
        <div>
          <dt class="label">{{ t('work.year') }}</dt>
          <dd>{{ l(project.period) }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('work.category') }}</dt>
          <dd>{{ copy.category }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('work.role') }}</dt>
          <dd>{{ copy.role }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('work.stack') }}</dt>
          <dd class="stack">{{ project.stack.join(' · ') }}</dd>
        </div>
      </dl>

      <p class="cta" aria-hidden="true">{{ t('work.caseStudy') }} <span class="arrow">→</span></p>
    </div>
  </article>
</template>

<style scoped>
.entry {
  position: relative;
  row-gap: var(--space-5);
  padding-block: var(--space-7);
  border-top: 2px solid var(--ink);
}

.media,
.text {
  grid-column: 1 / -1;
}

/* The title is sized on the width of its column (see .title). */
.text {
  container-type: inline-size;
}

.number {
  margin-bottom: var(--space-3);
}

.number .num {
  color: var(--accent);
}

/* Never larger than the column allows for the longest word ("Communication"). */
.title {
  font-size: min(var(--step-4), 11.5cqi);
  line-height: 0.9;
}

.stretched {
  text-decoration: none;
}

/* Makes the whole entry the link's click target without nesting interactive content. */
.stretched::after {
  content: '';
  position: absolute;
  inset: 0;
}

.stretched:focus-visible {
  outline: none;
}

.entry:has(.stretched:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.summary {
  margin-top: var(--space-4);
  max-width: 46ch;
  color: var(--ink-soft);
}

.meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4) var(--gutter);
  margin-top: var(--space-6);
  font-size: var(--step--1);
}

.meta dd {
  margin-top: var(--space-1);
}

.stack {
  font-family: var(--font-mono);
  font-size: var(--step--2);
  line-height: 1.6;
}

.cta {
  display: inline-flex;
  gap: 0.5em;
  margin-top: var(--space-6);
  padding-bottom: 0.3em;
  border-bottom: 1px solid var(--line-strong);
  font-size: var(--step--1);
}

.arrow {
  display: inline-block;
  font-family: var(--font-mono);
  transition: transform var(--duration) var(--ease-out);
}

.entry:hover .arrow {
  transform: translateX(0.3em);
}

.entry:hover .media :deep(img),
.entry:hover .media :deep(svg) {
  transform: scale(1.025);
}

.entry:hover .title {
  color: var(--accent);
}

.title {
  transition: color var(--duration-fast) ease;
  /* Words are never cut: the font size above keeps them whole. */
  hyphens: manual;
}

@media (min-width: 64rem) {
  .media {
    grid-column: 1 / 7;
  }

  .text {
    grid-column: 8 / -1;
    align-self: center;
  }

  .is-reversed .media {
    grid-column: 7 / -1;
    grid-row: 1;
  }

  .is-reversed .text {
    grid-column: 1 / 6;
    grid-row: 1;
  }
}

/* With more room, the image takes the larger share again. */
@media (min-width: 90rem) {
  .media {
    grid-column: 1 / 8;
  }

  .text {
    grid-column: 9 / -1;
  }

  .is-reversed .media {
    grid-column: 6 / -1;
  }

  .is-reversed .text {
    grid-column: 1 / 5;
  }
}
</style>
