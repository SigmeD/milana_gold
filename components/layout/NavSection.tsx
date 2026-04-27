import Link from 'next/link'
import type { Translations, Locale } from '@/lib/i18n/types'
import { CartIndicator } from './CartIndicator'
import { LanguageSwitch } from './LanguageSwitch'
import { ThemeSwitch } from './ThemeSwitch'

export function NavSection({ t, locale }: { t: Translations; locale: Locale }) {
  const prefix = locale === 'en' ? '/en' : ''
  return (
    <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-line">
      <nav className="max-w-content mx-auto px-5 md:px-8 lg:px-16 h-16 md:h-20 flex items-center justify-between">
        <Link href={`${prefix}/`} className="font-script text-3xl text-gold leading-none" aria-label="Mila Gold home">
          Mila Gold
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-[12px] tracking-caps uppercase text-ink-dim">
          <li><Link href={`${prefix}/catalog`} className="hover:text-gold transition-colors">{t.nav.catalog}</Link></li>
          <li><Link href={`${prefix}/collections/saray`} className="hover:text-gold transition-colors">{t.nav.saray}</Link></li>
          <li><Link href={`${prefix}/gift`} className="hover:text-gold transition-colors">{t.nav.gift}</Link></li>
          <li><Link href={`${prefix}/about`} className="hover:text-gold transition-colors">{t.nav.about}</Link></li>
        </ul>
        <div className="flex items-center gap-5">
          <LanguageSwitch />
          <ThemeSwitch />
          <Link href={`${prefix}/account`} className="text-ink-dim hover:text-gold transition-colors text-[12px] tracking-caps uppercase hidden sm:inline">{t.nav.account}</Link>
          <CartIndicator href={`${prefix}/cart`} label={t.nav.cart} />
        </div>
      </nav>
    </header>
  )
}
