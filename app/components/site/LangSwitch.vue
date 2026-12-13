<script setup lang="ts">
/** Language switch: keeps the visitor on the same page in the other language. */
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

// Written in the target language, so the label is meaningful to the person who needs it.
const labels: Record<string, string> = { en: 'Read this page in English', fr: 'Lire cette page en français' }

const items = computed(() =>
  locales.value.map((entry) => ({
    code: entry.code,
    language: entry.language,
    to: switchLocalePath(entry.code),
    active: entry.code === locale.value,
  })),
)
</script>

<template>
  <nav class="lang" :aria-label="t('a11y.language')">
    <template v-for="(item, index) in items" :key="item.code">
      <span v-if="index > 0" class="sep" aria-hidden="true">/</span>
      <span v-if="item.active" class="item is-active" aria-current="true" :lang="item.language">
        {{ item.code.toUpperCase() }}
      </span>
      <NuxtLink
        v-else
        class="item"
        :to="item.to"
        :hreflang="item.language"
        :lang="item.language"
        :aria-label="`${item.code.toUpperCase()}, ${labels[item.code]}`"
      >
        {{ item.code.toUpperCase() }}
      </NuxtLink>
    </template>
  </nav>
</template>

<style scoped>
.lang {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-family: var(--font-mono);
  font-size: var(--step--1);
}

.item {
  display: inline-grid;
  place-items: center;
  min-width: 1.75rem;
  min-height: 2.75rem;
  color: var(--muted);
  text-decoration: none;
  transition: color var(--duration-fast) ease;
}

.item:hover,
.item.is-active {
  color: var(--ink);
}

.item.is-active {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.35em;
}

.sep {
  color: var(--line-strong);
}
</style>
