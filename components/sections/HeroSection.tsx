import Link from 'next/link'
import type { Translations, Locale } from '@/lib/i18n/types'
import { Button } from '@/components/ui/Button'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'

export function HeroSection({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  const overline = locale === 'en'
    ? 'İSTANBUL · KAPALIÇARŞI · EST. 1924'
    : 'ИСТАНБУЛ · KAPALIÇARŞI · С 1924'
  // Allura supports Latin only — keep the script accent locale-agnostic.
  const accent = 'Kapalıçarşı'
  return (
    <section className="relative h-[88vh] min-h-[600px] w-full overflow-hidden">
      {USE_PLACEHOLDERS ? (
        <AtelierFrame variant="hero" noMark />
      ) : (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/photos/hero/hero-1.jpg"
        >
          <source src="/photos/hero/hero-1.mp4" type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 hero-scrim" />
      <div className="relative h-full max-w-content mx-auto px-5 md:px-8 lg:px-16 flex flex-col justify-end pb-24">
        <div className="flex items-center gap-4 mb-8">
          <span className="block w-10 h-px bg-gold" aria-hidden />
          <p className="text-[11px] tracking-caps uppercase text-gold">{overline}</p>
        </div>
        <h1 className="font-sans font-light tracking-display text-[clamp(48px,8vw,120px)] leading-[0.95] text-ink whitespace-pre-line max-w-3xl">
          {t.hero.title}
        </h1>
        <p className="mt-6 text-ink-dim text-[clamp(14px,1.6vw,18px)] italic max-w-xl">{t.hero.subtitle}</p>
        <p className="mt-2 font-script text-[clamp(28px,3.5vw,44px)] text-gold leading-none">{accent}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={`${prefix}/catalog?ar=true`}><Button variant="outline" size="lg">{t.hero.ctaAR}</Button></Link>
          <Link href={`${prefix}/catalog`}><Button variant="ghost" size="lg">{t.hero.ctaCatalog}</Button></Link>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-10 bg-gold animate-pulse" aria-hidden />
    </section>
  )
}
