'use client'
import { useState } from 'react'
import type { Product } from '@/lib/mocks/products'
import type { Translations, Locale } from '@/lib/i18n/types'
import { Gallery } from './Gallery'
import { SizeSelector } from './SizeSelector'
import { SizeGuideDrawer } from './SizeGuideDrawer'
import { AddToCartButton } from './AddToCartButton'
import { ARButton } from './ARButton'
import { ProductInfoAccordions } from './ProductInfoAccordions'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils/format'
import { localized } from '@/lib/utils/localized'

export function ProductDetail({ product, t, locale }: { product: Product; t: Translations; locale: Locale }) {
  const [size, setSize] = useState<number | null>(null)
  const requireSize = !!product.sizes && product.sizes.length > 0
  return (
    <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-7">
        <Gallery images={product.images} alt={localized(product.name, locale)} />
      </div>
      <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
        <p className="text-[11px] tracking-caps uppercase text-ink-dim">{t.product.sku}: {product.sku}</p>
        <h1 className="mt-3 font-light text-[clamp(28px,3.5vw,40px)] tracking-display leading-tight">{localized(product.name, locale)}</h1>
        <div className="mt-5 flex items-center gap-3">
          <p className="text-[24px] text-gold font-medium tracking-caps">{formatPrice(product.priceUSD, locale)}</p>
          {product.arReady && <Badge variant="gold">{t.product.arBadge}</Badge>}
          {product.inStock ? <Badge variant="success">{t.product.inStock}</Badge> : <Badge variant="danger">{t.product.outOfStock}</Badge>}
        </div>

        {requireSize && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] tracking-caps uppercase text-ink-dim">{t.catalog.size}</span>
              <SizeGuideDrawer t={t} />
            </div>
            <SizeSelector sizes={product.sizes!} value={size} onChange={setSize} />
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3">
          <AddToCartButton sku={product.sku} size={size} t={t} requireSize={requireSize} />
          <ARButton product={product} t={t} selectedSize={size} />
        </div>

        <div className="mt-12">
          <ProductInfoAccordions product={product} t={t} locale={locale} />
        </div>
      </div>
    </div>
  )
}
