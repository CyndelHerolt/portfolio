<script setup lang="ts">
/** Numbered section heading, set as a poster: "01 ●——" then the title in heavy condensed capitals. */
withDefaults(defineProps<{ index?: string; title: string; titleId?: string; intro?: string; level?: 1 | 2 }>(), {
  index: undefined,
  titleId: undefined,
  intro: undefined,
  level: 2,
})
</script>

<template>
  <header class="head grid">
    <div v-if="index" class="hud marker" aria-hidden="true">
      <span class="num">{{ index }}</span>
      <span class="dot" />
      <span class="rule" />
    </div>
    <component :is="`h${level}`" :id="titleId" v-reveal class="title display" :class="{ 'is-page': level === 1 }">{{ title }}</component>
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

.marker {
  grid-column: 1 / -1;
}

.num {
  color: var(--accent);
}

.title {
  grid-column: 1 / -1;
  font-size: var(--step-5);
  overflow-wrap: anywhere;
  hyphens: auto;
}

.title.is-page {
  font-size: var(--step-display);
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
  .title {
    grid-column: 1 / 9;
  }

  .intro {
    grid-column: 9 / -1;
  }

  .actions {
    grid-column: 1 / -1;
  }
}
</style>
