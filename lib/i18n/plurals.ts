import type { Locale } from './types'

export function pluralizeItems(n: number, locale: Locale): string {
  if (locale === 'ru') {
    const mod10 = n % 10
    const mod100 = n % 100
    let word = 'изделий'
    if (mod10 === 1 && mod100 !== 11) word = 'изделие'
    else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) word = 'изделия'
    return `${n} ${word}`
  }
  if (locale === 'tr') {
    // Turkish counted nouns stay singular: "3 parça" not "3 parçalar"
    return `${n} parça`
  }
  return `${n} ${n === 1 ? 'item' : 'items'}`
}

export function orderSuccessBody(id: string, locale: Locale): string {
  if (locale === 'ru') return `Заказ ${id} принят и собирается в Стамбуле`
  if (locale === 'tr') return `${id} numaralı siparişiniz İstanbul'da hazırlanıyor`
  return `Your order ${id} is being prepared in Istanbul`
}
