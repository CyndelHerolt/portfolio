import type { Locale, Localized, Term } from '~~/content/types'

/** Returns the value for `locale`. Content tests guarantee every locale exists. */
export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale]
}

export function resolveTerm(value: Term, locale: Locale): string {
  return typeof value === 'string' ? value : value[locale]
}

const months: Record<Locale, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
}

/** Formats an ISO "YYYY" or "YYYY-MM" date for display, e.g. "Sep 2022" or "sept. 2022". */
export function formatMonth(iso: string, locale: Locale): string {
  const [year, month] = iso.split('-')
  if (!month) return year ?? iso
  const name = months[locale][Number(month) - 1]
  return name ? `${name} ${year}` : iso
}

/** Formats a period; a `null` end means the role is ongoing. */
export function formatPeriod(start: string, end: string | null, locale: Locale, presentLabel: string): string {
  return `${formatMonth(start, locale)} — ${end ? formatMonth(end, locale) : presentLabel}`
}
