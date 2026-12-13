<script setup lang="ts">
import type { Decision } from '~~/content/types'

defineProps<{ items: Decision[] }>()
const { t } = useI18n()
</script>

<template>
  <ol role="list" class="decisions">
    <li v-for="(item, index) in items" :key="item.title" v-reveal class="decision">
      <h3 class="title">
        <span class="label" aria-hidden="true">D{{ index + 1 }}</span>
        {{ item.title }}
      </h3>
      <dl class="rows">
        <div>
          <dt class="label">{{ t('project.decision.context') }}</dt>
          <dd>{{ item.context }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('project.decision.choice') }}</dt>
          <dd>{{ item.choice }}</dd>
        </div>
        <div>
          <dt class="label">{{ t('project.decision.tradeoff') }}</dt>
          <dd>{{ item.tradeoff }}</dd>
        </div>
      </dl>
    </li>
  </ol>
</template>

<style scoped>
.decisions {
  display: grid;
  gap: var(--space-6);
  margin: 0;
}

.decision {
  padding-top: var(--space-4);
  border-top: 1px solid var(--ink);
}

.title {
  display: flex;
  gap: var(--space-4);
  align-items: baseline;
  font-size: var(--step-2);
  line-height: 1.15;
}

.rows {
  display: grid;
  gap: var(--space-4);
  margin-top: var(--space-5);
}

dd {
  margin-top: var(--space-1);
  color: var(--ink-soft);
}

@media (min-width: 48rem) {
  .rows {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: var(--gutter);
  }
}
</style>
