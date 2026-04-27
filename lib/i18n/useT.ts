'use client'
import { ru } from './ru'
import { en } from './en'
import type { Locale, Translations } from './types'

export function getTranslations(locale: Locale): Translations {
  return locale === 'ru' ? ru : en
}

export function useLocale(): Locale {
  if (typeof document === 'undefined') return 'ru'
  return (document.documentElement.dataset.locale as Locale) ?? 'ru'
}
