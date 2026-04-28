import Image from 'next/image'
import Link from 'next/link'
import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { ProductCard } from '@/components/catalog/ProductCard'
import { HeritageScrollSection } from '@/components/saray/HeritageScrollSection'
import { Button } from '@/components/ui/Button'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'
import { getProductsByCollection } from '@/lib/mocks/products'

export default function SarayEN() {
  const items = getProductsByCollection('saray')
  return (
    <>
      <NavSection t={en} locale="en" />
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
            <p className="text-[12px] tracking-caps uppercase text-gold mb-6">{en.saray.pageSubtitle}</p>
            <h1 className="font-script text-[clamp(96px,18vw,240px)] text-gold leading-none">{en.saray.teaserTitle}</h1>
          </div>
        </section>

        <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24">
          <HeritageScrollSection
            sections={[
              { quote: 'The Ottoman Empire left more than palaces', body: 'Every Saray piece is inspired by the ornaments of Topkapı and Dolmabahçe. We reinterpret these motifs in a contemporary language.', image: '/photos/saray/interior.jpg', align: 'left' },
              { quote: 'Hand-crafted at the Grand Bazaar', body: 'Our masters use traditional techniques of chasing and filigree. Each piece takes between three and ten days to complete.', image: '/photos/saray/craft.jpg', align: 'right' },
              { quote: '22 ayar gold only', body: 'Saray uses the highest grade of Turkish gold — a deep warm hue, soft to the touch, an aura of its own.', image: '/photos/saray/quote-1.jpg', align: 'left' },
            ]}
          />
        </section>

        <section className="bg-bg-warm py-24">
          <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16">
            <h2 className="font-light text-[clamp(28px,4vw,48px)] tracking-display mb-12 text-center">Pieces in the collection</h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12">
              {items.map((p, idx) => (
                <div key={p.sku} className={idx % 2 === 1 ? 'lg:translate-y-12' : ''}>
                  <ProductCard product={p} locale="en" />
                </div>
              ))}
            </div>
            <div className="mt-16 text-center">
              <Link href="/en/catalog?collection=saray"><Button variant="outline" size="lg">{en.saray.ctaCatalog}</Button></Link>
            </div>
          </div>
        </section>
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
