<script setup lang="ts">
/**
 * Interlude before the contact: a printer's colour control bar, the strip
 * printed in the margin of a sheet to check the inks. It shows the site's
 * own inks (ink, signal red, paper) and four dot screens whose coverage is
 * computed (dot radius = pitch × √(coverage / π)), between two
 * registration marks. Decorative: hidden from assistive technology.
 */
const { t } = useI18n()

const pitch = 6
const screens = [10, 30, 50, 70].map((coverage) => ({
  coverage,
  radius: +(pitch * Math.sqrt(coverage / 100 / Math.PI)).toFixed(2),
}))
</script>

<template>
  <div class="interlude container" aria-hidden="true">
    <svg class="reg" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="7" />
      <path d="M12 0v24M0 12h24" />
    </svg>

    <ol role="list" class="bar">
      <li class="patch">
        <span class="swatch ink" />
        <span class="name">{{ t('home.interludeInk') }}</span>
      </li>
      <li class="patch">
        <span class="swatch red" />
        <span class="name">{{ t('home.interludeRed') }}</span>
      </li>
      <li class="patch">
        <span class="swatch paper" />
        <span class="name">{{ t('home.interludePaper') }}</span>
      </li>
      <li v-for="screen in screens" :key="screen.coverage" class="patch">
        <span class="swatch dots" :style="{ '--r': `${screen.radius}px`, '--pitch': `${pitch}px` }" />
        <span class="name">{{ t('home.interludeScreen', { value: screen.coverage }) }}</span>
      </li>
    </ol>

    <svg class="reg" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="7" />
      <path d="M12 0v24M0 12h24" />
    </svg>
  </div>
</template>

<style scoped>
.interlude {
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
  padding-block: var(--space-8);
}

.reg {
  flex: none;
  width: 1.5rem;
  margin-top: 0.75rem;
  fill: none;
  stroke: var(--accent);
  stroke-width: 1;
}

.bar {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-4) 0;
  margin: 0;
}

.patch {
  display: grid;
  gap: var(--space-2);
}

.swatch {
  display: block;
  height: 3rem;
  border: 1px solid var(--line-strong);
}

.ink {
  background: var(--ink);
}

.red {
  background: var(--accent);
}

.paper {
  background: var(--paper);
}

/* A dot screen: one dot per cell of the pitch, its radius sets the coverage. */
.dots {
  background: radial-gradient(circle, var(--ink) var(--r), transparent calc(var(--r) + 0.5px)) 0 0 / var(--pitch) var(--pitch);
}

.name {
  padding-inline: var(--space-1);
  font-family: var(--font-mono);
  font-size: var(--step--2);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}

/* Small screens: ink, red and two screens, on a single row. */
@media (max-width: 47.99rem) {
  .patch:nth-child(3),
  .patch:nth-child(4),
  .patch:nth-child(6) {
    display: none;
  }
}

@media (min-width: 48rem) {
  .bar {
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }
}
</style>
