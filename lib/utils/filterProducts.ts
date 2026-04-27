import type { Product, Category, Collection, Metal } from '@/lib/mocks/products'

export type CatalogFilters = {
  category?: Category
  metal?: Metal
  collection?: Collection
  ar?: boolean
}

export type SortKey = 'curated' | 'new' | 'price-asc' | 'price-desc'

export function applyFilters(items: Product[], f: CatalogFilters): Product[] {
  return items.filter((p) => {
    if (f.category && p.category !== f.category) return false
    if (f.metal && p.metal !== f.metal) return false
    if (f.collection && p.collection !== f.collection) return false
    if (f.ar && !p.arReady) return false
    return true
  })
}

export function applySort(items: Product[], key: SortKey): Product[] {
  const arr = [...items]
  switch (key) {
    case 'price-asc': return arr.sort((a, b) => a.priceUSD - b.priceUSD)
    case 'price-desc': return arr.sort((a, b) => b.priceUSD - a.priceUSD)
    case 'new': return arr.reverse()
    default: return arr
  }
}
