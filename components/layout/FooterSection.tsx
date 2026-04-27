import Link from 'next/link'
import type { Translations, Locale } from '@/lib/i18n/types'

export function FooterSection({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  return (
    <footer className="mt-24 border-t border-line">
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-16 grid grid-cols-2 md:grid-cols-4 gap-12">
        <div>
          <p className="text-[10px] tracking-caps uppercase text-ink-mute mb-3">EST. 1924 · İstanbul</p>
          <div className="font-script text-3xl text-gold mb-4 leading-none">Mila Gold</div>
          <p className="text-ink-dim text-[13px] leading-relaxed">{t.about.address}</p>
        </div>
        <div>
          <h4 className="text-[12px] tracking-caps uppercase text-ink-mute mb-4">{t.nav.catalog}</h4>
          <ul className="space-y-2 text-[13px]">
            <li><Link href={`${prefix}/catalog?category=rings`} className="hover:text-gold transition-colors">{t.categories.rings}</Link></li>
            <li><Link href={`${prefix}/catalog?category=earrings`} className="hover:text-gold transition-colors">{t.categories.earrings}</Link></li>
            <li><Link href={`${prefix}/catalog?category=chains`} className="hover:text-gold transition-colors">{t.categories.chains}</Link></li>
            <li><Link href={`${prefix}/catalog?category=necklaces`} className="hover:text-gold transition-colors">{t.categories.necklaces}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[12px] tracking-caps uppercase text-ink-mute mb-4">{t.nav.about}</h4>
          <ul className="space-y-2 text-[13px]">
            <li><Link href={`${prefix}/about`} className="hover:text-gold transition-colors">{t.about.title}</Link></li>
            <li><Link href={`${prefix}/collections/saray`} className="hover:text-gold transition-colors">Saray</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[12px] tracking-caps uppercase text-ink-mute mb-4">Contact</h4>
          <ul className="space-y-2 text-[13px] text-ink-dim">
            <li>hello@milagold.com</li>
            <li>+90 212 555 0142</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-6 px-5 md:px-8 lg:px-16 text-[11px] tracking-caps uppercase text-ink-mute text-center">
        {t.footer.rights}
      </div>
    </footer>
  )
}
