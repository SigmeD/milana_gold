import Image from 'next/image'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { ProductCard } from '@/components/catalog/ProductCard'
import { HeritageScrollSection } from '@/components/saray/HeritageScrollSection'
import { Button } from '@/components/ui/Button'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'
import { getProductsByCollection } from '@/lib/mocks/products'

export default function SarayRU() {
  const items = getProductsByCollection('saray')
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main>
        <section className="relative h-[88vh] min-h-[600px] overflow-hidden on-dark">
          {USE_PLACEHOLDERS ? (
            <AtelierFrame variant="hero" script="Saray" caption="AN OTTOMAN HERITAGE · TOPKAPI" />
          ) : (
            <>
              <Image src="/photos/saray/palace-hero.jpg" alt="Saray collection" fill priority sizes="100vw" className="object-cover" />
              <div className="heritage-pattern absolute inset-0" style={{ backgroundImage: "url('/photos/ottoman-pattern.svg')", backgroundSize: '320px' }} aria-hidden />
            </>
          )}
          <div className="absolute inset-0 scrim-cinema-soft" />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
            <p className="text-[12px] tracking-caps uppercase text-gold mb-6">{ru.saray.pageSubtitle}</p>
            <h1 className="font-script text-[clamp(96px,18vw,240px)] text-gold leading-none">{ru.saray.teaserTitle}</h1>
          </div>
        </section>

        <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24">
          <HeritageScrollSection
            sections={[
              { quote: 'Османская империя оставила нам не только дворцы', body: 'Каждое изделие коллекции Saray вдохновлено орнаментами Топкапы и Долмабахче. Мы переосмысливаем эти узоры в современном языке.', image: '/photos/saray/interior.jpg', align: 'left' },
              { quote: 'Ручная работа на Гранд-базаре', body: 'Наши мастера используют традиционные техники чеканки и филиграни. На каждое изделие уходит от трёх до десяти дней.', image: '/photos/saray/craft.jpg', align: 'right' },
              { quote: 'Только золото 22 ayar', body: 'Saray — это самая высокая проба турецкого золота. Глубокий тёплый оттенок, мягкость материала, особая аура.', image: '/photos/saray/quote-1.jpg', align: 'left' },
            ]}
          />
        </section>

        <section className="bg-bg-warm py-24">
          <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16">
            <h2 className="font-light text-[clamp(28px,4vw,48px)] tracking-display mb-12 text-center">Изделия коллекции</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12">
              {items.map((p, idx) => (
                <div key={p.sku} className={idx % 2 === 1 ? 'lg:translate-y-12' : ''}>
                  <ProductCard product={p} locale="ru" />
                </div>
              ))}
            </div>
            <div className="mt-16 text-center">
              <Link href="/catalog?collection=saray"><Button variant="outline" size="lg">{ru.saray.ctaCatalog}</Button></Link>
            </div>
          </div>
        </section>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
