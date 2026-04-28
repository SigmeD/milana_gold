'use client'
import Link from 'next/link'
import { useCart } from '@/lib/store/cart'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils/format'
import type { Translations, Locale } from '@/lib/i18n/types'

export function OrderSummary({ t, locale, ctaHref, ctaLabel }: { t: Translations; locale: Locale; ctaHref?: string; ctaLabel?: string }) {
  const subtotal = useCart((s) => s.totalUSD())
  const free = subtotal >= 200
  const shipping = free ? 0 : 25
  const total = subtotal + shipping
  return (
    <aside className="card-elev border border-line bg-bg-elev p-6 sticky top-24 space-y-4">
      <div className="flex justify-between text-[13px]">
        <span className="text-ink-dim">{t.cart.subtotal}</span>
        <span>{formatPrice(subtotal, locale)}</span>
      </div>
      <div className="flex justify-between text-[13px]">
        <span className="text-ink-dim">{t.cart.shipping}</span>
        <span className={free ? 'text-success' : ''}>{free ? t.cart.shippingFree : formatPrice(shipping, locale)}</span>
      </div>
      <div className="border-t border-line pt-4 flex justify-between text-[14px] tracking-caps uppercase">
        <span>{t.cart.total}</span>
        <span className="text-gold">{formatPrice(total, locale)}</span>
      </div>
      {ctaHref && ctaLabel && (
        <Link href={ctaHref}><Button fullWidth size="lg">{ctaLabel}</Button></Link>
      )}
    </aside>
  )
}
