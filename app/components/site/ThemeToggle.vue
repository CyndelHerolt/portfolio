<script setup lang="ts">
import type { ThemePreference } from '~/composables/useTheme'

const { t } = useI18n()
const { preference, cycle } = useTheme()

const next: Record<ThemePreference, ThemePreference> = { system: 'light', light: 'dark', dark: 'system' }
const label = computed(() => t(`theme.${preference.value}`))
const action = computed(() => t('theme.switchTo', { theme: t(`theme.${next[preference.value]}`).toLowerCase() }))
</script>

<template>
  <button type="button" class="theme" :aria-label="`${t('theme.label')}: ${label}. ${action}`" @click="cycle">
    <span class="dial" :data-mode="preference" aria-hidden="true" />
    <span class="text" aria-hidden="true">{{ label }}</span>
  </button>
</template>

<style scoped>
.theme {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  padding: 0 var(--space-1);
  border: 0;
  background: none;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: var(--step--1);
  color: var(--muted);
  transition: color var(--duration-fast) ease;
}

.theme:hover {
  color: var(--ink);
}

/* A half-filled disc: a lens cap, or a moon, depending on how you look at it. */
.dial {
  position: relative;
  width: 0.875rem;
  height: 0.875rem;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  overflow: hidden;
}

.dial::after {
  content: '';
  position: absolute;
  inset: 0;
  background: currentColor;
  transform: translateX(50%);
  transition: transform var(--duration) var(--ease-out);
}

.dial[data-mode='light']::after {
  transform: translateX(100%);
}

.dial[data-mode='dark']::after {
  transform: translateX(0);
}

.text {
  min-width: 3.5em;
  text-align: left;
}
</style>
