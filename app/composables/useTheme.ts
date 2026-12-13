export type ThemePreference = 'system' | 'light' | 'dark'

const STORAGE_KEY = 'theme'

/**
 * Colour theme preference. "system" follows prefers-color-scheme; an explicit
 * choice is stored in localStorage (not a cookie) and applied before first
 * paint by the inline script in nuxt.config.ts.
 */
export function useTheme() {
  const preference = useState<ThemePreference>('theme-preference', () => 'system')

  function apply(value: ThemePreference) {
    const root = document.documentElement
    if (value === 'system') delete root.dataset.theme
    else root.dataset.theme = value
    try {
      if (value === 'system') localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this visit.
    }
  }

  function set(value: ThemePreference) {
    preference.value = value
    apply(value)
  }

  /** Cycles system → light → dark → system. */
  function cycle() {
    const order: ThemePreference[] = ['system', 'light', 'dark']
    set(order[(order.indexOf(preference.value) + 1) % order.length]!)
  }

  onMounted(() => {
    const stored = document.documentElement.dataset.theme
    preference.value = stored === 'light' || stored === 'dark' ? stored : 'system'
  })

  return { preference: readonly(preference), set, cycle }
}
