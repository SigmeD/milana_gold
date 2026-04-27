'use client'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import type { Translations } from '@/lib/i18n/types'

export function SortDropdown({ t }: { t: Translations }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const value = params.get('sort') ?? 'curated'
  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = new URLSearchParams(params.toString())
    if (e.target.value === 'curated') next.delete('sort')
    else next.set('sort', e.target.value)
    router.replace(`${pathname}?${next.toString()}`)
  }
  return (
    <label className="inline-flex items-center gap-3 text-[12px] tracking-caps uppercase text-ink-dim">
      {t.catalog.sortBy}
      <select value={value} onChange={onChange} className="bg-transparent border border-line h-9 px-3 focus:outline-none focus:border-gold">
        <option value="curated">{t.catalog.sortCurated}</option>
        <option value="new">{t.catalog.sortNew}</option>
        <option value="price-asc">{t.catalog.sortPriceAsc}</option>
        <option value="price-desc">{t.catalog.sortPriceDesc}</option>
      </select>
    </label>
  )
}
