<script setup lang="ts">
import { halftones } from '~~/content/visuals'

/**
 * Interlude before the projects: a contact sheet. Five frames of halftone
 * screens cut from Cyndel's photographs, numbered like negatives, one of
 * them picked out in red as a printer would mark the frame to enlarge.
 * Decorative: hidden from assistive technology.
 */
const { t } = useI18n()

// Five series, one frame each; none of these photographs appears elsewhere on the site.
const frames = [
  { id: halftones.fireworks, position: '50% 40%' },
  { id: halftones.scree, position: '50% 50%' },
  { id: halftones.lanterns, position: '50% 35%' },
  { id: halftones.church, position: '50% 30%' },
  { id: halftones.jellyfish, position: '50% 45%' },
]
const picked = 2
</script>

<template>
  <div class="interlude container" aria-hidden="true">
    <ol role="list" class="frames">
      <li v-for="(frame, i) in frames" :key="frame.id" class="frame" :class="{ 'is-picked': i === picked }">
        <div class="cell">
          <UiHalftone :id="frame.id" class="screen" :position="frame.position" />
        </div>
        <span class="number">{{ String(i + 1).padStart(2, '0') }}A</span>
      </li>
    </ol>
    <p class="caption">{{ t('home.interludeSheet') }}</p>
  </div>
</template>

<style scoped>
.interlude {
  padding-block: var(--space-8);
}

.frames {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);
  margin: 0;
  padding: var(--space-3);
  border-block: 1px solid var(--line-strong);
}

/* Three frames on small screens, five from 48rem: the sheet stays a single row. */
.frame:nth-child(n + 4) {
  display: none;
}

.cell {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--raised);
}

.screen {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  aspect-ratio: auto !important;
}

.number {
  display: block;
  margin-top: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--step--2);
  letter-spacing: 0.08em;
  color: var(--muted);
}

/* The frame picked for enlargement: circled in red on the sheet. */
.is-picked .cell {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.is-picked .number {
  color: var(--accent);
}

.caption {
  margin-top: var(--space-3);
  font-family: var(--font-mono);
  font-size: var(--step--2);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: right;
  color: var(--muted);
}

@media (min-width: 48rem) {
  .frames {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: var(--space-4);
  }

  .frame:nth-child(n + 4) {
    display: block;
  }
}
</style>
