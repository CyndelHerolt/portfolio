<script setup lang="ts">
/**
 * The site's recurring graphic device: crop marks around a figure, as on a
 * contact sheet, with a numbered caption set in mono.
 */
withDefaults(defineProps<{ figure?: string; caption?: string; marks?: boolean }>(), {
  figure: undefined,
  caption: undefined,
  marks: true,
})
</script>

<template>
  <figure class="frame" :class="{ 'has-marks': marks }">
    <div class="body">
      <slot />
      <template v-if="marks">
        <span class="mark tl" aria-hidden="true" />
        <span class="mark tr" aria-hidden="true" />
        <span class="mark bl" aria-hidden="true" />
        <span class="mark br" aria-hidden="true" />
        <span class="reg" aria-hidden="true" />
      </template>
    </div>
    <figcaption v-if="caption || figure" class="caption">
      <span v-if="figure" class="label">{{ figure }}</span>
      <span v-if="caption">{{ caption }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.frame {
  margin: 0;
}

.body {
  position: relative;
}

.has-marks .body {
  --mark: 0.875rem;
  --gap: 0.5rem;
}

.mark {
  position: absolute;
  width: var(--mark);
  height: var(--mark);
  border-color: var(--accent);
  border-style: solid;
  border-width: 0;
  pointer-events: none;
}

.tl {
  top: calc(var(--gap) * -1);
  left: calc(var(--gap) * -1);
  border-top-width: 1px;
  border-left-width: 1px;
}

.tr {
  top: calc(var(--gap) * -1);
  right: calc(var(--gap) * -1);
  border-top-width: 1px;
  border-right-width: 1px;
}

.bl {
  bottom: calc(var(--gap) * -1);
  left: calc(var(--gap) * -1);
  border-bottom-width: 1px;
  border-left-width: 1px;
}

.br {
  bottom: calc(var(--gap) * -1);
  right: calc(var(--gap) * -1);
  border-bottom-width: 1px;
  border-right-width: 1px;
}

/* Registration mark, as on a print proof. */
.reg {
  position: absolute;
  top: 50%;
  right: calc(var(--gap) * -1 - 1.4rem);
  width: 0.9rem;
  height: 0.9rem;
  border: 1px solid var(--accent);
  border-radius: 50%;
  background:
    linear-gradient(var(--accent), var(--accent)) center / 1px 160% no-repeat,
    linear-gradient(var(--accent), var(--accent)) center / 160% 1px no-repeat;
  pointer-events: none;
}

@media (max-width: 30rem) {
  .reg {
    display: none;
  }
}

.caption {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-3);
  margin-top: var(--space-4);
  font-family: var(--font-mono);
  font-size: var(--step--2);
  line-height: 1.5;
  color: var(--muted);
}

.caption .label {
  color: var(--ink);
}
</style>
