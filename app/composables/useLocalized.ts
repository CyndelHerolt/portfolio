import type { Locale, Localized, Term } from '~~/content/types'
import { pick, resolveTerm } from '~/utils/localize'

/**
 * Reads localized content for the active locale.
 * `l(value)` picks the right language; `term(value)` also accepts plain strings.
 */
export function useLocalized() {
  const { locale } = useI18n()
  const current = computed(() => locale.value as Locale)

  return {
    locale: current,
    l: <T>(value: Localized<T>): T => pick(value, current.value),
    term: (value: Term): string => resolveTerm(value, current.value),
  }
}
