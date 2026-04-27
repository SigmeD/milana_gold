'use client'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/lib/store/cart'
import type { Translations } from '@/lib/i18n/types'

export function AddToCartButton({ sku, size, t, requireSize }: { sku: string; size: number | null; t: Translations; requireSize: boolean }) {
  const add = useCart((s) => s.add)
  const disabled = requireSize && size === null
  function onClick() {
    add({ sku, qty: 1, size: size ?? undefined })
  }
  return (
    <Button onClick={onClick} disabled={disabled} fullWidth size="lg">{t.product.addToBag}</Button>
  )
}
