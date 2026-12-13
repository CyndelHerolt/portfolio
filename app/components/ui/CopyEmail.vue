<script setup lang="ts">
/** The e-mail address as a mailto link, plus a button that copies it, with a polite status message. */
const props = defineProps<{ email: string; large?: boolean }>()
const { t } = useI18n()

const status = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(props.email)
    status.value = t('contact.copied')
  } catch {
    status.value = t('contact.copyFailed', { email: props.email })
  }
  clearTimeout(timer)
  timer = setTimeout(() => (status.value = ''), 4000)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="copy-email" :class="{ 'is-large': large }">
    <a :href="`mailto:${email}`" class="address">{{ email }}</a>
    <button type="button" class="copy" @click="copy">
      <span class="icon" aria-hidden="true" />
      {{ t('contact.copy') }}
    </button>
    <p class="status" role="status" aria-live="polite">{{ status }}</p>
  </div>
</template>

<style scoped>
.copy-email {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-3) var(--space-5);
}

.address {
  font-size: var(--step-2);
  letter-spacing: -0.02em;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-decoration-color: var(--line-strong);
  text-underline-offset: 0.18em;
  overflow-wrap: anywhere;
  transition: text-decoration-color var(--duration-fast) ease;
}

.is-large .address {
  font-size: var(--step-3);
}

.address:hover {
  text-decoration-color: var(--accent);
}

.copy {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 2.75rem;
  padding: 0 var(--space-4);
  border: 1px solid var(--line-strong);
  background: none;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: var(--step--1);
  transition:
    border-color var(--duration-fast) ease,
    background-color var(--duration-fast) ease,
    color var(--duration-fast) ease;
}

.copy:hover {
  border-color: var(--ink);
  background: var(--ink);
  color: var(--paper);
}

/* Two offset squares: a copy, drawn with borders. */
.icon {
  position: relative;
  width: 0.75rem;
  height: 0.75rem;
  border: 1px solid currentColor;
}

.icon::after {
  content: '';
  position: absolute;
  top: -4px;
  left: 3px;
  width: 100%;
  height: 100%;
  border-top: 1px solid currentColor;
  border-right: 1px solid currentColor;
}

.status {
  flex-basis: 100%;
  min-height: 1.5em;
  font-family: var(--font-mono);
  font-size: var(--step--1);
  color: var(--muted);
}
</style>
