import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { products } from '@/lib/mocks/products'

export type CartItem = { sku: string; qty: number; size?: number }

type CartStore = {
  items: CartItem[]
  add: (item: CartItem) => void
  remove: (sku: string, size?: number) => void
  updateQty: (sku: string, size: number | undefined, qty: number) => void
  clear: () => void
  totalCount: () => number
  totalUSD: () => number
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.sku === item.sku && i.size === item.size)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.sku === item.sku && i.size === item.size ? { ...i, qty: i.qty + item.qty } : i,
              ),
            }
          }
          return { items: [...state.items, item] }
        }),
      remove: (sku, size) =>
        set((state) => ({ items: state.items.filter((i) => !(i.sku === sku && i.size === size)) })),
      updateQty: (sku, size, qty) =>
        set((state) => ({
          items: qty <= 0
            ? state.items.filter((i) => !(i.sku === sku && i.size === size))
            : state.items.map((i) => (i.sku === sku && i.size === size ? { ...i, qty } : i)),
        })),
      clear: () => set({ items: [] }),
      totalCount: () => get().items.reduce((sum, i) => sum + i.qty, 0),
      totalUSD: () =>
        get().items.reduce((sum, i) => {
          const product = products.find((p) => p.sku === i.sku)
          return sum + (product?.priceUSD ?? 0) * i.qty
        }, 0),
    }),
    { name: 'milagold-cart' },
  ),
)
