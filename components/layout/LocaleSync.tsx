'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export function LocaleSync() {
  const pathname = usePathname()
  useEffect(() => {
    const locale = pathname.startsWith('/en') ? 'en' : 'ru'
    document.documentElement.dataset.locale = locale
    document.documentElement.lang = locale
    try { localStorage.setItem('milagold.locale', locale) } catch {}
  }, [pathname])
  return null
}
