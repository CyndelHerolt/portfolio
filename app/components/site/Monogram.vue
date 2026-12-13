<script setup lang="ts">
/**
 * The CH monogram. The C is a framing bracket, the corner of a crop; the H
 * carries its crossbar on the lower third line, as a photograph would.
 * A small accent square marks the focus point. Strokes draw in once on load.
 */
withDefaults(defineProps<{ size?: number; animated?: boolean }>(), { size: 32, animated: true })
</script>

<template>
  <svg
    class="monogram"
    :class="{ 'is-animated': animated }"
    :width="size * 1.2"
    :height="size"
    viewBox="0 0 48 40"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <path class="stroke" pathLength="1" d="M17 3.5H3.5V36.5H17" />
    <path class="stroke" pathLength="1" d="M25 3.5V36.5" />
    <path class="stroke" pathLength="1" d="M41 3.5V36.5" />
    <path class="stroke cross" pathLength="1" d="M25 25H41" />
    <rect class="focus" x="43.5" y="32.5" width="4" height="4" />
  </svg>
</template>

<style scoped>
.monogram {
  display: block;
  overflow: visible;
}

.stroke {
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: square;
}

.focus {
  fill: var(--accent);
}

@media (prefers-reduced-motion: no-preference) {
  .is-animated .stroke {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: draw 900ms var(--ease-in-out) forwards;
  }

  .is-animated .stroke:nth-child(2) {
    animation-delay: 120ms;
  }

  .is-animated .stroke:nth-child(3) {
    animation-delay: 220ms;
  }

  .is-animated .cross {
    animation-delay: 420ms;
  }

  .is-animated .focus {
    opacity: 0;
    animation: appear 300ms 900ms forwards;
  }
}

@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes appear {
  to {
    opacity: 1;
  }
}
</style>
