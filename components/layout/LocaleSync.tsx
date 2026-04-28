'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import type { Locale } from '@/lib/i18n/types'

function detectLocale(pathname: string): Locale {
  if (pathname.startsWith('/tr')) return 'tr'
  if (pathname.startsWith('/en')) return 'en'
  return 'ru'
}

export function LocaleSync() {
  const pathname = usePathname()
  useEffect(() => {
    const locale = detectLocale(pathname)
    document.documentElement.dataset.locale = locale
    document.documentElement.lang = locale
    try { localStorage.setItem('milagold.locale', locale) } catch {}
  }, [pathname])
  return null
}
