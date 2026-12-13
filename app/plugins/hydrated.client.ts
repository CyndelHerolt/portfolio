/**
 * Marks the document once the app is hydrated and interactive
 * (`<html data-hydrated>`). End-to-end tests wait for it before clicking
 * buttons that need JavaScript; it has no visual effect.
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:suspense:resolve', () => {
    document.documentElement.dataset.hydrated = ''
  })
})
