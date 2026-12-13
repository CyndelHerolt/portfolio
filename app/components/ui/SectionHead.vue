<script setup lang="ts">
/** Numbered section heading: "02 — Selected work", with an optional intro. */
withDefaults(defineProps<{ index?: string; title: string; titleId?: string; intro?: string; level?: 1 | 2 }>(), {
  index: undefined,
  titleId: undefined,
  intro: undefined,
  level: 2,
})
</script>

<template>
  <header class="head grid">
    <p v-if="index" class="index label" aria-hidden="true">{{ index }}</p>
    <component :is="`h${level}`" :id="titleId" v-reveal class="title" :class="{ 'is-page': level === 1 }">{{ title }}</component>
    <p v-if="intro" v-reveal:1 class="intro">{{ intro }}</p>
    <div class="actions"><slot /></div>
  </header>
</template>

<style scoped>
.head {
  row-gap: var(--space-4);
  margin-bottom: var(--space-8);
  align-items: end;
}

.index {
  grid-column: 1 / -1;
}

.title {
  grid-column: 1 / -1;
  font-size: var(--step-4);
  line-height: 1;
  letter-spacing: var(--tracking-display);
}

.title.is-page {
  font-size: var(--step-5);
  line-height: var(--leading-tight);
}

.intro {
  grid-column: 1 / -1;
  max-width: 44ch;
  color: var(--ink-soft);
  font-size: var(--step-1);
  line-height: 1.4;
}

.actions:empty {
  display: none;
}

.actions {
  grid-column: 1 / -1;
}

@media (min-width: 64rem) {
  .index {
    grid-column: 1 / 3;
    align-self: start;
    padding-top: 0.6em;
  }

  .title {
    grid-column: 3 / 9;
  }

  .intro {
    grid-column: 9 / -1;
  }

  .actions {
    grid-column: 3 / -1;
  }
}
</style>
