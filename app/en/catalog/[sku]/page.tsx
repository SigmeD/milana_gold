import { notFound } from 'next/navigation'
import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { ProductDetail } from '@/components/product/ProductDetail'
import { ProductCard } from '@/components/catalog/ProductCard'
import { getProduct, products } from '@/lib/mocks/products'

export function generateStaticParams() {
  return products.map((p) => ({ sku: p.sku }))
}

export default function ProductPageEN({ params }: { params: { sku: string } }) {
  const product = getProduct(params.sku)
  if (!product) notFound()
  const related = products.filter((p) => p.category === product.category && p.sku !== product.sku).slice(0, 4)
  return (
    <>
      <NavSection t={en} locale="en" />
      <main>
        <ProductDetail product={product} t={en} locale="en" />
        <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-16 border-t border-line">
          <h2 className="text-[12px] tracking-caps uppercase text-ink-dim mb-8">{en.product.youMightLike}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {related.map((p) => <ProductCard key={p.sku} product={p} locale="en" />)}
          </div>
        </section>
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
