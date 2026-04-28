import type { Locale } from '@/lib/i18n/types'

export function formatPrice(usd: number, locale: Locale = 'en'): string {
  if (locale === 'ru') {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
      .format(usd * 95) // mock-курс
  }
  if (locale === 'tr') {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
      .format(usd * 38) // mock-курс
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
    .format(usd)
}

export function formatRingSize(size: number): string {
  return `RU ${size}`
}
