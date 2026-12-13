<script setup lang="ts">
import type { Fact } from '~~/content/types'

defineProps<{ items: Fact[] }>()
</script>

<template>
  <dl class="facts">
    <div v-for="item in items" :key="item.label" class="fact">
      <dt class="label">{{ item.label }}</dt>
      <dd>{{ item.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  border-top: 1px solid var(--ink);
}

.fact {
  padding: var(--space-4) var(--space-4) var(--space-4) 0;
  border-bottom: 1px solid var(--line);
}

dd {
  margin-top: var(--space-2);
  font-size: var(--step--1);
}
</style>
