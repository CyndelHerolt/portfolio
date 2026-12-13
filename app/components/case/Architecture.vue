<script setup lang="ts">
import type { ArchitectureLayer } from '~~/content/types'

/**
 * Layered architecture diagram built from data, in HTML so it reflows on
 * small screens and stays readable by assistive technology.
 */
defineProps<{ layers: ArchitectureLayer[]; caption: string }>()
const { t } = useI18n()
</script>

<template>
  <UiFrame class="architecture" :caption="caption">
    <ol role="list" class="layers">
      <li v-for="(layer, index) in layers" :key="layer.label" v-reveal :class="{ 'is-mine': layer.mine }" class="layer">
        <div class="head">
          <span class="label">L{{ index + 1 }}</span>
          <span class="name">{{ layer.label }}</span>
          <code v-if="layer.path" class="path">{{ layer.path }}</code>
          <span v-if="layer.mine" class="mine label">{{ t('project.mine') }}</span>
        </div>
        <ul role="list" class="items">
          <li v-for="item in layer.items" :key="item">{{ item }}</li>
        </ul>
        <p v-if="layer.note" class="note">{{ layer.note }}</p>
      </li>
    </ol>
  </UiFrame>
</template>

<style scoped>
.layers {
  display: grid;
  gap: 0;
  margin: 0;
  padding: var(--space-4);
  background: var(--paper-raised);
}

.layer {
  position: relative;
  display: grid;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--line-strong);
  background: var(--paper);
}

.layer + .layer {
  margin-top: var(--space-5);
}

/* Connector between layers */
.layer + .layer::before {
  content: '';
  position: absolute;
  left: 2rem;
  top: calc(var(--space-5) * -1 - 1px);
  height: var(--space-5);
  border-left: 1px dashed var(--line-strong);
}

.layer.is-mine {
  border-color: var(--ink);
  box-shadow: inset 3px 0 0 var(--accent);
}

.head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2) var(--space-4);
}

.name {
  font-size: var(--step-1);
  font-weight: 500;
}

.path {
  color: var(--muted);
  font-size: var(--step--1);
}

.mine {
  margin-left: auto;
  color: var(--accent);
}

.items {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0;
}

.items li {
  padding: var(--space-1) var(--space-3);
  border: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: var(--step--2);
  line-height: 1.6;
}

.note {
  font-size: var(--step--1);
  color: var(--muted);
}
</style>
