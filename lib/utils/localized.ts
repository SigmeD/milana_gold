import type { Locale } from '@/lib/i18n/types'

// Mock content fields ship with RU and EN authored, TR optional. Until the
// client provides Turkish copy, TR falls back to the English string at the
// access site so adding 'tr' to Locale does not crash anything.
export type LocalizedField = { ru: string; en: string; tr?: string }

export function localized(field: LocalizedField, locale: Locale): string {
  return field[locale] ?? field.en
}
