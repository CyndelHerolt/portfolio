<script setup lang="ts">
import type { NuxtError } from '#app'

/**
 * Custom error page. A 404 is framed like a photograph that missed its
 * subject: crop marks around an empty frame.
 */
const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const localePath = useLocalePath()

const notFound = computed(() => props.error.statusCode === 404)

useHead({ title: () => (notFound.value ? '404' : String(props.error.statusCode)) })
useSeoMeta({ robots: 'noindex' })

function home() {
  clearError({ redirect: localePath('/') })
}
</script>

<template>
  <NuxtLayout>
    <div class="container page grid">
      <p class="label code">{{ t('error.code', { code: error.statusCode }) }}</p>
      <h1 class="title display">{{ notFound ? t('error.notFoundTitle') : t('error.genericTitle') }}</h1>
      <div class="body">
        <p v-if="notFound" class="text">{{ t('error.notFoundBody') }}</p>
        <button type="button" class="home" @click="home">{{ t('error.home') }} <span aria-hidden="true">→</span></button>
      </div>
      <UiFrame class="empty" figure="Fig. 404" :caption="notFound ? t('error.notFoundTitle') : undefined">
        <div class="void" aria-hidden="true">
          <span class="cross" />
        </div>
      </UiFrame>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.page {
  row-gap: var(--space-6);
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
}

.code,
.title,
.body,
.empty {
  grid-column: 1 / -1;
}

.title {
  font-size: var(--step-5);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
}

.body {
  display: grid;
  gap: var(--space-5);
  justify-items: start;
}

.text {
  max-width: 40ch;
  color: var(--ink-soft);
}

.home {
  display: inline-flex;
  gap: 0.6em;
  min-height: 2.75rem;
  align-items: center;
  padding: 0 1.25em;
  border: 1px solid var(--ink);
  background: var(--ink);
  color: var(--paper);
  cursor: pointer;
}

.home:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-ink);
}

.void {
  position: relative;
  aspect-ratio: 3 / 2;
  background: var(--paper-raised);
}

.cross {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to top right, transparent calc(50% - 0.5px), var(--line-strong) 50%, transparent calc(50% + 0.5px)),
    linear-gradient(to bottom right, transparent calc(50% - 0.5px), var(--line-strong) 50%, transparent calc(50% + 0.5px));
}

@media (min-width: 64rem) {
  .title {
    grid-column: 1 / 8;
  }

  .code {
    grid-column: 1 / 8;
  }

  .body {
    grid-column: 1 / 7;
  }

  .empty {
    grid-column: 8 / -1;
    grid-row: 1 / span 3;
  }
}
</style>
