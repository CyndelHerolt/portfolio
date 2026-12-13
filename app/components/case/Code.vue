<script setup lang="ts">
/**
 * A short code excerpt. Deliberately no syntax-highlighting dependency:
 * comments are dimmed with a tiny tokenizer, the rest stays monochrome.
 */
const props = defineProps<{ code: string; language: string; caption: string }>()

const lines = computed(() =>
  props.code.split('\n').map((text) => {
    const trimmed = text.trim()
    const isComment = trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')
    return { text, isComment }
  }),
)
</script>

<template>
  <UiFrame :marks="false" :figure="language.toUpperCase()" :caption="caption">
    <pre
      class="code"
      tabindex="0"
    ><code><span v-for="(line, index) in lines" :key="index" class="line" :class="{ comment: line.isComment }">{{ line.text }}
</span></code></pre>
  </UiFrame>
</template>

<style scoped>
.code {
  margin: 0;
  padding: var(--space-5);
  overflow-x: auto;
  background: var(--ink);
  color: var(--paper);
  font-size: var(--step--1);
  line-height: 1.7;
  tab-size: 2;
}

.code:focus-visible {
  outline-offset: 2px;
}

.line {
  display: block;
  min-height: 1.7em;
}

.comment {
  color: color-mix(in srgb, var(--paper) 62%, var(--ink));
}
</style>
