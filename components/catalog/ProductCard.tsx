import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/lib/mocks/products'
import type { Locale } from '@/lib/i18n/types'
import { Badge } from '@/components/ui/Badge'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'
import { formatPrice } from '@/lib/utils/format'
import { localized } from '@/lib/utils/localized'

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  const primary = product.images[0] ?? '/photos/_placeholder.jpg'
  const secondary = product.images[1] ?? primary
  const meta = `${product.sku} · ${product.metal.toUpperCase()} · ${product.weight}G`
  const oosLabel = locale === 'en' ? 'Out of stock' : 'Нет в наличии'
  return (
    <Link href={`${prefix}/catalog/${product.sku}`} className="group block">
      <div className="relative aspect-[3/4] bg-bg-warm overflow-hidden">
        {USE_PLACEHOLDERS ? (
          <AtelierFrame variant="product" caption={product.sku} />
        ) : (
          <>
            <Image src={primary} alt={localized(product.name, locale)} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover transition-opacity duration-500 group-hover:opacity-0" />
            <Image src={secondary} alt="" fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </>
        )}
        {product.arReady && <div className="absolute top-3 right-3 z-10"><Badge variant="gold">AR</Badge></div>}
        {!product.inStock && <div className="on-dark absolute inset-0 bg-[var(--scrim)] flex items-center justify-center z-20"><span className="text-[11px] tracking-caps uppercase text-ink">{oosLabel}</span></div>}
      </div>
      <div className="pt-5 pb-2 relative">
        <span className="block w-0 h-px bg-gold transition-all duration-500 group-hover:w-12 absolute top-0 left-0" aria-hidden />
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[14px] text-ink group-hover:text-gold transition-colors duration-300">{localized(product.name, locale)}</h3>
          <p className="text-[13px] tracking-caps text-gold whitespace-nowrap">{formatPrice(product.priceUSD, locale)}</p>
        </div>
        <p className="mt-1 text-[10px] tracking-caps uppercase text-ink-mute">{meta}</p>
      </div>
    </Link>
  )
}
