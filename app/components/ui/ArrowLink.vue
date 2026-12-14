<script setup lang="ts">
/** A text link with an arrow that moves on hover. `variant="solid"` renders a button-like link. */
const props = withDefaults(defineProps<{ to: string; variant?: 'text' | 'solid' | 'outline'; external?: boolean; download?: boolean }>(), {
  variant: 'text',
  external: false,
  download: false,
})
const { t } = useI18n()
const isExternal = computed(() => props.external || /^https?:/.test(props.to))
</script>

<template>
  <NuxtLink
    :to="to"
    class="arrow-link"
    :class="`is-${variant}`"
    :external="isExternal || download"
    :download="download || undefined"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener' : undefined"
  >
    <span><slot /></span>
    <span class="arrow" aria-hidden="true">{{ download ? '↓' : isExternal ? '↗' : '→' }}</span>
    <span v-if="isExternal" class="sr-only">({{ t('a11y.external') }})</span>
  </NuxtLink>
</template>

<style scoped>
.arrow-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  min-height: 2.75rem;
  font-size: var(--step-0);
  text-decoration: none;
}

.is-text {
  border-bottom: 1px solid var(--line-strong);
  min-height: auto;
  padding-block: 0.4em;
  transition: border-color var(--duration-fast) ease;
}

.is-text:hover {
  border-color: currentColor;
}

.is-solid,
.is-outline {
  padding: 0.75em 1.25em;
  border: 1px solid var(--ink);
  transition:
    background-color var(--duration-fast) ease,
    color var(--duration-fast) ease,
    border-color var(--duration-fast) ease;
}

.is-solid,
.is-outline {
  font-family: var(--font-mono);
  font-size: var(--step--1);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.is-solid {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-ink);
}

.is-solid:hover {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.is-outline:hover {
  background: var(--ink);
  color: var(--paper);
}

.arrow {
  display: inline-block;
  font-family: var(--font-mono);
  transition: transform var(--duration) var(--ease-out);
}

.arrow-link:hover .arrow {
  transform: translateX(0.25em);
}
</style>
