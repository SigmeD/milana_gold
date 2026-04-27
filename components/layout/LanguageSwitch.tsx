'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function LanguageSwitch() {
  const pathname = usePathname()
  const [locale, setLocale] = useState<'ru' | 'en'>('ru')
  useEffect(() => {
    setLocale(pathname.startsWith('/en') ? 'en' : 'ru')
  }, [pathname])
  const otherLocale = locale === 'ru' ? 'en' : 'ru'
  const otherPath = locale === 'ru' ? `/en${pathname}` : pathname.replace(/^\/en/, '') || '/'
  return (
    <div className="text-[12px] tracking-caps uppercase">
      <span className={locale === 'ru' ? 'text-gold' : 'text-ink-dim'}>RU</span>
      <span className="mx-2 text-ink-mute">/</span>
      <Link href={otherPath} onClick={() => { try { localStorage.setItem('milagold.locale', otherLocale) } catch {} }} className={locale === 'en' ? 'text-gold' : 'text-ink-dim hover:text-gold transition-colors'}>EN</Link>
    </div>
  )
}
