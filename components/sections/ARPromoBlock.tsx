import type { Translations } from '@/lib/i18n/types'
import { FadeIn } from '@/components/ui/FadeIn'

export function ARPromoBlock({ t }: { t: Translations }) {
  return (
    <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24">
      <FadeIn className="card-elev border border-line p-8 md:p-16 grid md:grid-cols-2 gap-12 items-center bg-bg-elev">
        <div className="aspect-video bg-bg-warm border border-line flex items-center justify-center">
          <span className="text-ink-mute text-[11px] tracking-caps uppercase">AR DEMO MOCK</span>
        </div>
        <div>
          <h2 className="font-light text-[clamp(28px,3.5vw,48px)] tracking-display leading-tight">{t.arPromo.title}</h2>
          <p className="mt-4 text-ink-dim italic text-lg">{t.arPromo.subtitle}</p>
          <p className="mt-8 text-[11px] tracking-caps uppercase text-gold-dim">{t.arPromo.mockNote}</p>
        </div>
      </FadeIn>
    </section>
  )
}
