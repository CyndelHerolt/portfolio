<script setup lang="ts">
import type { Photo } from '~~/content/types'
import { closestWidth, imageUrl } from '~/utils/images'

/**
 * Full-screen viewer built on the native <dialog> element: it traps focus,
 * makes the page inert and closes with Escape on its own. On top of that:
 * arrow keys, swipe, a position counter announced politely, and focus
 * returned to the thumbnail that opened it.
 */
const props = defineProps<{ photos: Photo[] }>()
const index = defineModel<number | null>('index', { required: true })

const { t } = useI18n()
const { l, locale } = useLocalized()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
let opener: HTMLElement | null = null

const photo = computed(() => (index.value === null ? null : (props.photos[index.value] ?? null)))
const total = computed(() => props.photos.length)

watch(index, async (value, previous) => {
  const el = dialog.value
  if (!el) return
  if (value !== null && previous === null) {
    opener = document.activeElement as HTMLElement | null
    await nextTick() // let the content render so `autofocus` lands on the close button
    el.showModal()
  } else if (value === null && el.open) {
    el.close()
  }
  if (value !== null) preloadNeighbours(value)
})

function close() {
  index.value = null
}

function onClose() {
  // Return focus to the thumbnail of the photo last viewed, so keyboard users
  // resume where they left off; fall back to the element that opened the viewer.
  const lastId = photo.value?.id
  index.value = null
  const thumb = lastId ? document.querySelector<HTMLElement>(`[data-photo="${lastId}"]`) : null
  ;(thumb ?? opener)?.focus()
  opener = null
}

function go(step: number) {
  if (index.value === null) return
  index.value = (index.value + step + total.value) % total.value
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    go(1)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    go(-1)
  }
}

/** Clicking the backdrop (the dialog element itself, outside the content) closes the viewer. */
function onClick(event: MouseEvent) {
  if (event.target === dialog.value) close()
}

let startX = 0
function onPointerDown(event: PointerEvent) {
  startX = event.clientX
}
function onPointerUp(event: PointerEvent) {
  const delta = event.clientX - startX
  if (event.pointerType !== 'mouse' && Math.abs(delta) > 50) go(delta < 0 ? 1 : -1)
}

function preloadNeighbours(current: number) {
  for (const offset of [1, -1]) {
    const neighbour = props.photos[(current + offset + total.value) % total.value]
    if (!neighbour) continue
    const img = new Image()
    img.src = imageUrl(neighbour.id, closestWidth(neighbour.id, 1600))
  }
}
</script>

<template>
  <dialog ref="dialog" class="lightbox" :aria-label="t('lightbox.label')" @close="onClose" @keydown="onKeydown" @click="onClick">
    <div v-if="photo" class="inner" @pointerdown="onPointerDown" @pointerup="onPointerUp">
      <div class="bar">
        <p class="counter label" aria-live="polite">{{ t('lightbox.position', { current: (index ?? 0) + 1, total }) }}</p>
        <button type="button" class="control close" autofocus @click="close">
          {{ t('lightbox.close') }} <span aria-hidden="true">×</span>
        </button>
      </div>

      <figure :key="photo.id" class="stage">
        <UiResponsiveImage :id="photo.id" :alt="l(photo.alt)" sizes="100vw" priority class="image" />
        <figcaption class="caption">
          <span>{{ l(photo.place) }}</span>
          <span v-if="photo.date" class="label">{{ formatMonth(photo.date, locale) }}</span>
        </figcaption>
      </figure>

      <div class="nav">
        <button type="button" class="control" @click="go(-1)">
          <span aria-hidden="true">←</span>
          <span class="sr-only">{{ t('lightbox.previous') }}</span>
        </button>
        <p class="hint label">{{ t('lightbox.hint') }}</p>
        <button type="button" class="control" @click="go(1)">
          <span class="sr-only">{{ t('lightbox.next') }}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.lightbox {
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: #0d0d0c;
  color: #ecebe6;
}

.lightbox::backdrop {
  background: #0d0d0c;
}

.inner {
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100%;
  padding: var(--space-3) var(--page-margin);
  touch-action: pan-y;
}

.bar,
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.label {
  color: #a8a6a0;
}

.stage {
  display: grid;
  grid-template-rows: 1fr auto;
  min-height: 0;
  margin: 0;
  padding-block: var(--space-4);
  animation: fade 400ms var(--ease-out);
}

.image {
  min-height: 0;
  background: transparent !important;
  aspect-ratio: auto !important;
}

.image :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.caption {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  padding-top: var(--space-3);
  font-size: var(--step--1);
}

.control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0 var(--space-3);
  border: 1px solid rgb(236 235 230 / 30%);
  background: none;
  color: inherit;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: var(--step--1);
}

.control:hover {
  border-color: currentColor;
}

.control:focus-visible {
  outline-color: #8295ff;
}

.hint {
  display: none;
  text-transform: none;
  letter-spacing: 0.01em;
}

@media (min-width: 48rem) {
  .hint {
    display: block;
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
}
</style>
