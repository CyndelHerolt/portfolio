<script setup lang="ts">
import type { CaseBlock } from '~~/content/types'

/** Three columns that keep project, team and personal contributions apart. */
const props = defineProps<{ block: Extract<CaseBlock, { type: 'contributions' }> }>()
const { t } = useI18n()

const columns = computed(() => [
  { key: 'project', title: t('project.projectScope'), items: props.block.project },
  { key: 'team', title: t('project.teamScope'), items: props.block.team },
  { key: 'mine', title: t('project.myScope'), items: props.block.mine },
])
</script>

<template>
  <div class="contributions">
    <div class="columns">
      <section v-for="column in columns" :key="column.key" class="column" :class="`is-${column.key}`">
        <h3 class="label title">{{ column.title }}</h3>
        <ul role="list">
          <li v-for="item in column.items" :key="item">{{ item }}</li>
        </ul>
      </section>
    </div>
    <p v-if="block.source" class="source">{{ block.source }}</p>
  </div>
</template>

<style scoped>
.columns {
  display: grid;
  gap: var(--gutter);
}

.column {
  padding-top: var(--space-4);
  border-top: 1px solid var(--line-strong);
}

.is-mine {
  border-top: 3px solid var(--accent);
}

.is-mine .title {
  color: var(--accent);
}

.title {
  margin-bottom: var(--space-4);
}

ul {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  font-size: var(--step--1);
  color: var(--ink-soft);
}

.source {
  margin-top: var(--space-5);
  max-width: 70ch;
  font-family: var(--font-mono);
  font-size: var(--step--2);
  line-height: 1.6;
  color: var(--muted);
}

@media (min-width: 64rem) {
  .columns {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
