<script setup lang="ts">
import type { CaseBlock } from '~~/content/types'

/** Renders one content block of a case study by delegating to the matching component. */
defineProps<{ block: CaseBlock }>()
</script>

<template>
  <div v-if="block.type === 'text'" class="prose">
    <p v-for="paragraph in block.paragraphs" :key="paragraph">{{ paragraph }}</p>
  </div>

  <component :is="block.ordered ? 'ol' : 'ul'" v-else-if="block.type === 'list'" role="list" class="case-list">
    <li v-for="item in block.items" :key="item">{{ item }}</li>
  </component>

  <blockquote v-else-if="block.type === 'quote'" class="quote serif">{{ block.text }}</blockquote>

  <CaseFacts v-else-if="block.type === 'facts'" :items="block.items" />
  <CaseContributions v-else-if="block.type === 'contributions'" :block="block" />
  <CaseArchitecture v-else-if="block.type === 'architecture'" :layers="block.layers" :caption="block.caption" />
  <CaseDecisions v-else-if="block.type === 'decisions'" :items="block.items" />
  <CaseCode v-else-if="block.type === 'code'" :code="block.code" :language="block.language" :caption="block.caption" />
  <CaseFigure v-else-if="block.type === 'figure'" :image="block.image" :caption="block.caption" :annotations="block.annotations" />
  <CaseGallery v-else-if="block.type === 'gallery'" :images="block.images" :caption="block.caption" />
  <CaseBeforeAfter v-else-if="block.type === 'beforeAfter'" :before="block.before" :after="block.after" :caption="block.caption" />
  <CaseDevices v-else-if="block.type === 'devices'" :desktop="block.desktop" :mobile="block.mobile" :caption="block.caption" />
</template>

<style scoped>
.prose {
  font-size: var(--step-1);
  line-height: 1.5;
}

.case-list {
  display: grid;
  gap: var(--space-4);
  max-width: var(--measure);
  margin: 0;
  counter-reset: item;
}

.case-list li {
  position: relative;
  padding-left: 2.75rem;
  color: var(--ink-soft);
  counter-increment: item;
}

.case-list li::before {
  content: counter(item, decimal-leading-zero);
  position: absolute;
  left: 0;
  top: 0.2em;
  font-family: var(--font-mono);
  font-size: var(--step--2);
  color: var(--muted);
}

.quote {
  max-width: 28ch;
  font-size: var(--step-3);
  line-height: 1.1;
}
</style>
