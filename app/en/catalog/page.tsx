import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { ProductCard } from '@/components/catalog/ProductCard'
import { FilterRail } from '@/components/catalog/FilterRail'
import { SortDropdown } from '@/components/catalog/SortDropdown'
import { products, type Category, type Collection, type Metal } from '@/lib/mocks/products'
import { applyFilters, applySort, type SortKey } from '@/lib/utils/filterProducts'
import { pluralizeItems } from '@/lib/i18n/plurals'

type Search = { category?: string; metal?: string; collection?: string; ar?: string; sort?: string }

export default function CatalogEN({ searchParams }: { searchParams: Search }) {
  const filtered = applyFilters(products, {
    category: searchParams.category as Category | undefined,
    metal: searchParams.metal as Metal | undefined,
    collection: searchParams.collection as Collection | undefined,
    ar: searchParams.ar === 'true',
  })
  const sorted = applySort(filtered, (searchParams.sort as SortKey) ?? 'curated')
  return (
    <>
      <NavSection t={en} locale="en" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <header className="mb-12 flex items-end justify-between gap-6 flex-wrap">
          <div>
            <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display">{en.catalog.title}</h1>
            <div className="mt-3 flex items-center gap-3">
              <span className="block w-12 h-px bg-gold-dim" aria-hidden />
              <p className="text-[12px] tracking-caps uppercase text-ink-dim">{pluralizeItems(sorted.length, 'en')}</p>
            </div>
          </div>
          <SortDropdown t={en} />
        </header>
        <div className="grid grid-cols-12 gap-8">
          <div className="hidden lg:block lg:col-span-3"><FilterRail t={en} /></div>
          <div className="col-span-12 lg:col-span-9 grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {sorted.map((p) => <ProductCard key={p.sku} product={p} locale="en" />)}
          </div>
        </div>
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
