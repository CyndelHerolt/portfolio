<script setup lang="ts">
/**
 * A drawn "plate" standing in for a screenshot, in the manner of a technical
 * illustration. Used for internal tools that cannot be shown publicly.
 */
const props = defineProps<{ motif: 'modules' | 'portfolio' | 'grid'; label: string }>()

// Modules: four bundles I created are drawn solid, the others outlined.
const bundles = [
  'auth',
  'intranet',
  'unifolio',
  'parcauto',
  'document',
  'finance',
  'helpdesk',
  'message',
  'questionnaire',
  'stage',
  'shell',
]
const mine = new Set(['auth', 'intranet', 'unifolio', 'parcauto'])

const tree = [
  { x: 80, label: 'C1' },
  { x: 230, label: 'C2' },
  { x: 380, label: 'C3' },
  { x: 530, label: 'C4' },
  { x: 680, label: 'C5' },
]

const columns = computed(() => Array.from({ length: 12 }, (_, i) => 40 + i * 62))
const motifTitle = computed(() => props.label)
</script>

<template>
  <svg class="plate" viewBox="0 0 800 600" role="img" :aria-label="motifTitle">
    <!-- Sheet grid -->
    <g class="grid-lines">
      <line v-for="x in [100, 200, 300, 400, 500, 600, 700]" :key="`v${x}`" :x1="x" y1="0" :x2="x" y2="600" />
      <line v-for="y in [100, 200, 300, 400, 500]" :key="`h${y}`" x1="0" :y1="y" x2="800" :y2="y" />
    </g>

    <g v-if="motif === 'modules'" class="drawing">
      <text x="40" y="56" class="tag">packages/</text>
      <g v-for="(bundle, i) in bundles" :key="bundle">
        <rect
          :x="40 + (i % 6) * 122"
          :y="76 + Math.floor(i / 6) * 96"
          width="108"
          height="80"
          :class="mine.has(bundle) ? 'solid' : 'outline'"
        />
        <text :x="48 + (i % 6) * 122" :y="148 + Math.floor(i / 6) * 96" class="tag small" :class="{ inverse: mine.has(bundle) }">
          {{ bundle }}
        </text>
      </g>
      <text x="40" y="318" class="tag">shared/</text>
      <rect x="40" y="330" width="720" height="56" class="outline" />
      <line v-for="x in [220, 400, 580]" :key="x" :x1="x" y1="330" :x2="x" y2="386" class="thin" />
      <text x="40" y="434" class="tag">back/</text>
      <rect x="40" y="446" width="720" height="104" class="solid" />
      <text x="56" y="530" class="big inverse">core</text>
      <circle cx="736" cy="470" r="7" class="accent" />
    </g>

    <g v-else-if="motif === 'portfolio'" class="drawing">
      <rect x="320" y="60" width="160" height="64" class="solid" />
      <text x="336" y="100" class="tag inverse">framework</text>
      <g v-for="node in tree" :key="node.label">
        <path :d="`M400 124 V170 H${node.x + 40} V220`" class="thin" />
        <rect :x="node.x" y="220" width="80" height="56" class="outline" />
        <text :x="node.x + 12" y="254" class="tag">{{ node.label }}</text>
        <g v-for="level in 3" :key="level">
          <line :x1="node.x + 40" :y1="276 + (level - 1) * 80" :x2="node.x + 40" :y2="300 + (level - 1) * 80" class="thin" />
          <rect :x="node.x + 16" :y="300 + (level - 1) * 80" width="48" height="56" :class="level === 3 ? 'solid' : 'outline'" />
        </g>
      </g>
      <circle cx="736" cy="72" r="7" class="accent" />
    </g>

    <g v-else class="drawing">
      <rect v-for="x in columns" :key="x" :x="x" y="40" width="46" height="520" class="column" />
      <rect x="40" y="96" width="480" height="200" class="solid" />
      <rect x="598" y="96" width="162" height="300" class="outline" />
      <line x1="40" y1="360" x2="520" y2="360" class="thin" />
      <line x1="40" y1="392" x2="460" y2="392" class="thin" />
      <line x1="40" y1="424" x2="500" y2="424" class="thin" />
      <circle cx="694" cy="452" r="7" class="accent" />
    </g>
  </svg>
</template>

<style scoped>
.plate {
  display: block;
  width: 100%;
  height: auto;
  background: var(--paper-raised);
}

.grid-lines line {
  stroke: var(--line);
  stroke-width: 1;
}

.solid {
  fill: var(--ink);
}

.outline,
.column {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1.5;
}

.column {
  stroke: var(--line-strong);
  stroke-width: 1;
}

.thin {
  fill: none;
  stroke: var(--ink);
  stroke-width: 1;
}

.accent {
  fill: var(--accent);
}

.tag {
  font-family: var(--font-mono);
  font-size: 15px;
  fill: var(--ink);
  letter-spacing: 0.02em;
}

.tag.small {
  font-size: 12px;
  letter-spacing: 0;
}

.big {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 56px;
}

.inverse {
  fill: var(--paper);
}
</style>
