export function formatPrice(usd: number, locale: 'ru' | 'en' = 'en'): string {
  if (locale === 'ru') {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
      .format(usd * 95) // mock-курс
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
    .format(usd)
}

export function formatRingSize(size: number): string {
  return `RU ${size}`
}
