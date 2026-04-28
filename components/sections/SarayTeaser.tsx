import Link from 'next/link'
import Image from 'next/image'
import type { Translations, Locale } from '@/lib/i18n/types'
import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/ui/FadeIn'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'

export function SarayTeaser({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  return (
    <section className="relative bg-bg-warm overflow-hidden">
      <div className="heritage-pattern absolute inset-0" style={{ backgroundImage: "url('/photos/ottoman-pattern.svg')", backgroundSize: '320px' }} aria-hidden />
      <FadeIn className="relative max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="relative aspect-[4/5] order-2 md:order-1 overflow-hidden">
          {USE_PLACEHOLDERS ? (
            <AtelierFrame variant="product" script="Saray" caption="OTTOMAN HERITAGE · MOCK" />
          ) : (
            <Image src="/photos/saray/teaser.jpg" alt="Saray collection" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          )}
        </div>
        <div className="order-1 md:order-2">
          <p className="text-[12px] tracking-caps uppercase text-gold mb-4">{t.saray.teaserSubtitle}</p>
          <h2 className="font-script text-[clamp(80px,12vw,160px)] text-gold leading-none">{t.saray.teaserTitle}</h2>
          <p className="mt-6 max-w-md text-ink-dim leading-relaxed">{t.saray.storyHeadline}</p>
          <div className="mt-10">
            <Link href={`${prefix}/collections/saray`}><Button variant="outline" size="lg">{t.saray.teaserCTA}</Button></Link>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
