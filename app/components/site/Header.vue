<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const links = computed(() => [
  { to: localePath('/work'), label: t('nav.work') },
  { to: localePath('/about'), label: t('nav.about') },
  { to: localePath('/photography'), label: t('nav.photography') },
  { to: localePath('/contact'), label: t('nav.contact') },
])

const open = ref(false)
const scrolled = ref(false)
const toggleButton = useTemplateRef<HTMLButtonElement>('menuToggle')
const panel = useTemplateRef<HTMLElement>('panel')

function close(returnFocus = true) {
  if (!open.value) return
  open.value = false
  if (returnFocus) toggleButton.value?.focus()
}

async function toggle() {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    panel.value?.querySelector<HTMLElement>('a')?.focus()
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

watch(
  () => route.fullPath,
  () => close(false),
)
watch(open, (value) => document.documentElement.classList.toggle('menu-open', value))

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

/** A link is current when the route starts with it (so case studies light up "Work"). */
function isCurrent(to: string) {
  const home = localePath('/')
  return to !== home && (route.path === to || route.path.startsWith(`${to}/`))
}
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled, 'is-open': open }" @keydown="onKeydown">
    <div class="container bar">
      <NuxtLink :to="localePath('/')" class="brand" :aria-label="t('a11y.home')">
        <SiteMonogram :size="26" />
        <span class="name" aria-hidden="true">Cyndel Herolt</span>
      </NuxtLink>

      <nav class="nav" :aria-label="t('a11y.mainNav')">
        <ul role="list" class="links">
          <li v-for="link in links" :key="link.to">
            <NuxtLink :to="link.to" class="link" :aria-current="isCurrent(link.to) ? 'page' : undefined">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink :to="localePath('/resume')" class="resume" :aria-current="isCurrent(localePath('/resume')) ? 'page' : undefined">
          {{ t('nav.resume') }}
        </NuxtLink>
      </nav>

      <div class="tools">
        <SiteLangSwitch />
        <SiteThemeToggle />
        <button ref="menuToggle" type="button" class="menu-button" :aria-expanded="open" aria-controls="mobile-menu" @click="toggle">
          <span class="sr-only">{{ open ? t('a11y.closeMenu') : t('a11y.openMenu') }}</span>
          <span class="bars" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div id="mobile-menu" ref="panel" class="panel" :hidden="!open">
      <nav class="container" :aria-label="t('a11y.mainNav')">
        <ol role="list" class="panel-links">
          <li v-for="(link, index) in links" :key="link.to">
            <NuxtLink :to="link.to" :aria-current="isCurrent(link.to) ? 'page' : undefined">
              <span class="label" aria-hidden="true">0{{ index + 1 }}</span>
              {{ link.label }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/resume')">
              <span class="label" aria-hidden="true">0{{ links.length + 1 }}</span>
              {{ t('nav.resume') }}
            </NuxtLink>
          </li>
        </ol>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--paper);
  border-bottom: 1px solid transparent;
  transition: border-color var(--duration) var(--ease-out);
}

.header.is-scrolled {
  border-bottom-color: var(--line);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
  height: var(--header-height);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 2.75rem;
  text-decoration: none;
}

.name {
  font-size: var(--step--1);
  font-weight: 500;
  letter-spacing: -0.005em;
}

.nav {
  display: none;
  align-items: center;
  gap: var(--space-6);
  margin-left: auto;
}

.links {
  display: flex;
  gap: var(--space-5);
  margin: 0;
}

.link,
.resume {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-size: var(--step--1);
  text-decoration: none;
}

/* Underline that draws from the left: the current page keeps it. */
.link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.7rem;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform var(--duration) var(--ease-out);
}

.link:hover::after,
.link[aria-current='page']::after {
  transform: scaleX(1);
  transform-origin: left;
}

.resume {
  min-height: 2.25rem;
  padding-inline: var(--space-3);
  border: 1px solid var(--ink);
  transition:
    background-color var(--duration-fast) ease,
    color var(--duration-fast) ease;
}

.resume:hover,
.resume[aria-current='page'] {
  background: var(--ink);
  color: var(--paper);
}

.tools {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.menu-button {
  display: inline-grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-right: calc(var(--space-2) * -1);
  border: 0;
  background: none;
  cursor: pointer;
}

.bars,
.bars::before {
  display: block;
  width: 1.375rem;
  height: 1.5px;
  background: currentColor;
  transition: transform var(--duration) var(--ease-out);
}

.bars {
  position: relative;
  transform: translateY(-3px);
}

.bars::before {
  content: '';
  position: absolute;
  top: 6px;
}

.is-open .bars {
  transform: translateY(0) rotate(45deg);
}

.is-open .bars::before {
  transform: translateY(-6px) rotate(-90deg);
}

.panel {
  position: fixed;
  inset: var(--header-height) 0 0;
  overflow-y: auto;
  padding-block: var(--space-7);
  background: var(--paper);
  border-top: 1px solid var(--line);
}

.panel-links {
  display: grid;
  gap: var(--space-2);
  margin: 0;
}

.panel-links a {
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--line);
  font-size: var(--step-4);
  letter-spacing: var(--tracking-display);
  line-height: 1;
  text-decoration: none;
}

.panel-links a[aria-current='page'] {
  color: var(--accent);
}

@media (prefers-reduced-motion: no-preference) {
  .panel:not([hidden]) li {
    animation: slide-in var(--duration-slow) var(--ease-out) both;
  }

  .panel li:nth-child(2) {
    animation-delay: 50ms;
  }

  .panel li:nth-child(3) {
    animation-delay: 100ms;
  }

  .panel li:nth-child(4) {
    animation-delay: 150ms;
  }

  .panel li:nth-child(5) {
    animation-delay: 200ms;
  }
}

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
}

@media (max-width: 30rem) {
  .name {
    display: none;
  }

  .tools {
    gap: var(--space-2);
  }

  .tools :deep(.theme .text) {
    display: none;
  }
}

@media (min-width: 64rem) {
  .nav {
    display: flex;
  }

  .menu-button,
  .panel {
    display: none;
  }
}
</style>

<style>
html.menu-open {
  overflow: hidden;
}
</style>
