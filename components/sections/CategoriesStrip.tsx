import Link from 'next/link'
import Image from 'next/image'
import type { Translations, Locale } from '@/lib/i18n/types'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'

const ITEMS = [
  { key: 'rings', img: '/photos/categories/rings.jpg', n: '01' },
  { key: 'earrings', img: '/photos/categories/earrings.jpg', n: '02' },
  { key: 'chains', img: '/photos/categories/chains.jpg', n: '03' },
  { key: 'necklaces', img: '/photos/categories/necklaces.jpg', n: '04' },
] as const

export function CategoriesStrip({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  const overline = locale === 'en' ? 'Four families · One workshop' : 'Четыре семьи · Одна мастерская'
  return (
    <section className="py-24 max-w-content mx-auto px-5 md:px-8 lg:px-16">
      <div className="mb-12 flex items-center gap-4">
        <span className="block w-10 h-px bg-gold-dim" aria-hidden />
        <p className="text-[11px] tracking-caps uppercase text-ink-dim">{overline}</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-line">
        {ITEMS.map((item) => (
          <Link key={item.key} href={`${prefix}/catalog?category=${item.key}`} className="group relative aspect-[3/4] bg-bg-warm overflow-hidden">
            {USE_PLACEHOLDERS ? (
              <AtelierFrame variant="tile" />
            ) : (
              <Image src={item.img} alt={t.categories[item.key]} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            )}
            <div className="absolute inset-0 category-scrim" />
            <span className="absolute top-6 left-6 font-script text-[40px] text-gold leading-none transition-opacity duration-500 group-hover:opacity-100 opacity-80 z-10" aria-hidden>{item.n}</span>
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
              <span className="block w-0 h-px bg-gold transition-all duration-500 group-hover:w-12 mb-3" aria-hidden />
              <h3 className="text-[14px] tracking-caps uppercase text-ink">{t.categories[item.key]}</h3>
              <p className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[11px] tracking-caps text-gold mt-1">{t.categories.viewAll}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
