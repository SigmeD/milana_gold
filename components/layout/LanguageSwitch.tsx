'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SHIPPED_LOCALES, LOCALE_LABELS, type Locale } from '@/lib/i18n/types'

const LOCALE_PREFIXES: Record<Locale, string> = { ru: '', en: '/en', tr: '/tr' }

function detectLocale(pathname: string): Locale {
  if (pathname.startsWith('/tr')) return 'tr'
  if (pathname.startsWith('/en')) return 'en'
  return 'ru'
}

function pathFor(target: Locale, currentPath: string): string {
  const stripped = currentPath.replace(/^\/(en|tr)/, '') || '/'
  const prefix = LOCALE_PREFIXES[target]
  return prefix ? `${prefix}${stripped === '/' ? '' : stripped}` || prefix : stripped
}

export function LanguageSwitch() {
  const pathname = usePathname()
  const [locale, setLocale] = useState<Locale>('ru')
  useEffect(() => {
    setLocale(detectLocale(pathname))
  }, [pathname])
  return (
    <div className="text-[12px] tracking-caps uppercase flex items-center">
      {SHIPPED_LOCALES.map((l, idx) => (
        <span key={l} className="contents">
          {idx > 0 && <span className="mx-2 text-ink-mute">/</span>}
          {l === locale ? (
            <span className="text-gold">{LOCALE_LABELS[l]}</span>
          ) : (
            <Link
              href={pathFor(l, pathname)}
              onClick={() => { try { localStorage.setItem('milagold.locale', l) } catch {} }}
              className="text-ink-dim hover:text-gold transition-colors"
            >
              {LOCALE_LABELS[l]}
            </Link>
          )}
        </span>
      ))}
    </div>
  )
}
