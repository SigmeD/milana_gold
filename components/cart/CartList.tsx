'use client'
import Image from 'next/image'
import { Minus, Plus, X } from 'lucide-react'
import { useCart } from '@/lib/store/cart'
import { products } from '@/lib/mocks/products'
import { formatPrice } from '@/lib/utils/format'
import type { Translations, Locale } from '@/lib/i18n/types'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'
import { localized } from '@/lib/utils/localized'

export function CartList({ t, locale }: { t: Translations; locale: Locale }) {
  const items = useCart((s) => s.items)
  const update = useCart((s) => s.updateQty)
  const remove = useCart((s) => s.remove)
  if (items.length === 0) {
    return (
      <div className="py-24 text-center">
        <h2 className="font-script text-[clamp(48px,7vw,96px)] text-gold">{t.cart.empty}</h2>
        <a href={locale === 'en' ? '/en/catalog' : '/catalog'} className="mt-8 inline-block text-[12px] tracking-caps uppercase text-gold underline underline-offset-4 hover:text-gold-light transition-colors">{t.cart.emptyCTA}</a>
      </div>
    )
  }
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => {
        const product = products.find((p) => p.sku === item.sku)
        if (!product) return null
        return (
          <li key={`${item.sku}-${item.size ?? 'one'}`} className="py-6 flex gap-6">
            <div className="relative w-24 h-32 bg-bg-warm shrink-0 overflow-hidden">
              {USE_PLACEHOLDERS ? (
                <AtelierFrame variant="tile" />
              ) : (
                <Image src={product.images[0] ?? '/photos/_placeholder.jpg'} alt={localized(product.name, locale)} fill sizes="96px" className="object-cover" />
              )}
            </div>
            <div className="flex-1 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[14px]">{localized(product.name, locale)}</h3>
                  <p className="text-[11px] tracking-caps uppercase text-ink-dim mt-1">{product.sku}{item.size ? ` · ${t.catalog.size} ${item.size}` : ''}</p>
                </div>
                <button onClick={() => remove(item.sku, item.size)} aria-label={t.cart.remove} className="text-ink-mute hover:text-danger transition-colors"><X className="w-4 h-4" strokeWidth={1} /></button>
              </div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center border border-line">
                  <button onClick={() => update(item.sku, item.size, item.qty - 1)} aria-label="Decrease" className="w-9 h-9 flex items-center justify-center hover:text-gold transition-colors"><Minus className="w-3 h-3" strokeWidth={1.5} /></button>
                  <span className="w-9 text-center text-[13px]">{item.qty}</span>
                  <button onClick={() => update(item.sku, item.size, item.qty + 1)} aria-label="Increase" className="w-9 h-9 flex items-center justify-center hover:text-gold transition-colors"><Plus className="w-3 h-3" strokeWidth={1.5} /></button>
                </div>
                <span className="text-gold tracking-caps">{formatPrice(product.priceUSD * item.qty, locale)}</span>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
