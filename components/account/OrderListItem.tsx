import Image from 'next/image'
import { products } from '@/lib/mocks/products'
import type { Order } from '@/lib/mocks/orders'
import type { Translations, Locale } from '@/lib/i18n/types'
import { Badge } from '@/components/ui/Badge'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'
import { formatPrice } from '@/lib/utils/format'
import { pluralizeItems } from '@/lib/i18n/plurals'

const STATUS_VARIANT = { processing: 'gold', shipped: 'mute', delivered: 'success' } as const

export function OrderListItem({ order, t, locale }: { order: Order; t: Translations; locale: Locale }) {
  const first = products.find((p) => p.sku === order.items[0]?.sku)
  const statusKey = `status${order.status[0].toUpperCase()}${order.status.slice(1)}` as 'statusProcessing' | 'statusShipped' | 'statusDelivered'
  const statusLabel = t.account[statusKey]
  return (
    <article className="border border-line p-6 flex flex-col sm:flex-row gap-6">
      <div className="relative w-24 h-32 bg-bg-warm shrink-0 overflow-hidden">
        {USE_PLACEHOLDERS ? (
          <AtelierFrame variant="tile" />
        ) : (
          first && <Image src={first.images[0] ?? '/photos/_placeholder.jpg'} alt="" fill sizes="96px" className="object-cover" />
        )}
      </div>
      <div className="flex-1">
        <div className="flex flex-wrap gap-3 items-center">
          <h3 className="text-[14px] tracking-caps uppercase">{t.account.orderId} {order.id}</h3>
          <Badge variant={STATUS_VARIANT[order.status]}>{statusLabel}</Badge>
        </div>
        <p className="mt-1 text-[12px] tracking-caps uppercase text-ink-dim">{order.date} · {pluralizeItems(order.items.length, locale)}</p>
        <p className="mt-3 text-gold tracking-caps">{formatPrice(order.totalUSD, locale)}</p>
      </div>
    </article>
  )
}
