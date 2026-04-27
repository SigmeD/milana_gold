'use client'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback } from 'react'
import type { Translations } from '@/lib/i18n/types'

const METALS = ['14k', '18k', '22k'] as const
const COLLECTIONS = ['saray', 'bosphorus', 'mila'] as const
const CATEGORIES = ['rings', 'earrings', 'chains', 'necklaces'] as const

export function FilterRail({ t }: { t: Translations }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()

  const update = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString())
      if (value === null || next.get(key) === value) next.delete(key)
      else next.set(key, value)
      router.replace(`${pathname}?${next.toString()}`)
    },
    [params, pathname, router],
  )

  const toggle = useCallback(
    (key: string, value: string) => {
      const current = params.get(key)
      update(key, current === value ? null : value)
    },
    [params, update],
  )

  const isActive = (k: string, v: string) => params.get(k) === v
  const arOnly = params.get('ar') === 'true'

  return (
    <aside className="space-y-8 sticky top-24">
      <div>
        <h3 className="text-[12px] tracking-caps uppercase text-ink-mute mb-3">{t.catalog.filterTitle}</h3>
        <button onClick={() => router.replace(pathname)} className="text-[11px] tracking-caps uppercase text-gold hover:text-gold-light transition-colors">{t.catalog.clearAll}</button>
      </div>
      <div>
        <h4 className="text-[11px] tracking-caps uppercase text-ink-dim mb-3">{t.nav.catalog}</h4>
        <ul className="space-y-2">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <button onClick={() => toggle('category', c)} className={`text-[13px] hover:text-gold transition-colors ${isActive('category', c) ? 'text-gold' : 'text-ink-dim'}`}>
                {t.categories[c]}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-[11px] tracking-caps uppercase text-ink-dim mb-3">{t.catalog.metal}</h4>
        <ul className="space-y-2">
          {METALS.map((m) => (
            <li key={m}>
              <button onClick={() => toggle('metal', m)} className={`text-[13px] hover:text-gold transition-colors ${isActive('metal', m) ? 'text-gold' : 'text-ink-dim'}`}>{m}</button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-[11px] tracking-caps uppercase text-ink-dim mb-3">{t.catalog.collection}</h4>
        <ul className="space-y-2">
          {COLLECTIONS.map((c) => (
            <li key={c}>
              <button onClick={() => toggle('collection', c)} className={`text-[13px] capitalize hover:text-gold transition-colors ${isActive('collection', c) ? 'text-gold' : 'text-ink-dim'}`}>{c}</button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <label className="flex items-center gap-3 cursor-pointer text-[13px]">
          <input type="checkbox" checked={arOnly} onChange={() => update('ar', arOnly ? null : 'true')} className="appearance-none w-4 h-4 border border-line checked:bg-gold checked:border-gold" />
          <span className={arOnly ? 'text-gold' : 'text-ink-dim'}>{t.catalog.arOnly}</span>
        </label>
      </div>
    </aside>
  )
}
