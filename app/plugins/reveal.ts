import type { Directive } from 'vue'

/**
 * v-reveal: fades an element in when it enters the viewport.
 *
 *   <p v-reveal>…</p>             fade and rise
 *   <figure v-reveal="'mask'">     editorial mask, top to bottom
 *   <li v-reveal:2>                stagger index (delay = index × 80ms)
 *
 * The attribute is rendered on the server too, so there is no hydration
 * mismatch. Nothing is hidden by the HTML or CSS alone: once the app runs,
 * only elements that start below the fold are marked `is-pending` (hidden)
 * and revealed as they scroll in. Content visible at load is never held back
 * by JavaScript, which keeps first paint and LCP independent of the bundle.
 */
type RevealValue = 'mask' | undefined

let observer: IntersectionObserver | undefined

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-revealed')
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

const reveal: Directive<HTMLElement, RevealValue> = {
  getSSRProps(binding) {
    return {
      'data-reveal': binding.value ?? '',
      style: binding.arg ? `--reveal-index:${binding.arg}` : undefined,
    }
  },
  mounted(el, binding) {
    el.dataset.reveal = binding.value ?? ''
    if (binding.arg) el.style.setProperty('--reveal-index', binding.arg)
    if (!('IntersectionObserver' in window)) return
    // Already on screen: leave it alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return
    el.classList.add('is-pending')
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal)
})
