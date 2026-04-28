'use client'
import { ru } from './ru'
import { en } from './en'
import { tr } from './tr'
import type { Locale, Translations } from './types'

export function getTranslations(locale: Locale): Translations {
  if (locale === 'ru') return ru
  if (locale === 'tr') return tr
  return en
}

export function useLocale(): Locale {
  if (typeof document === 'undefined') return 'ru'
  return (document.documentElement.dataset.locale as Locale) ?? 'ru'
}
