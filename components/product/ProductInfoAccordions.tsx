'use client'
import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import type { Translations, Locale } from '@/lib/i18n/types'
import type { Product } from '@/lib/mocks/products'
import { localized } from '@/lib/utils/localized'

export function ProductInfoAccordions({ product, t, locale }: { product: Product; t: Translations; locale: Locale }) {
  const sections = [
    { key: 'desc', title: t.product.description, body: localized(product.description, locale) },
    { key: 'spec', title: t.product.specifications, body: `${t.catalog.metal}: ${product.metal} · ${t.catalog.weight}: ${product.weight}g · Hallmark: ${product.hallmark}` },
    { key: 'origin', title: t.product.madeInIstanbul, body: 'Все изделия сделаны вручную в нашей мастерской на Гранд-базаре. Каждое изделие проходит контроль качества и получает сертификат подлинности.' },
    { key: 'delivery', title: t.product.deliveryReturns, body: 'Бесплатная застрахованная доставка от $200. Возврат в течение 14 дней через российский ПВЗ.' },
  ]
  const [openKey, setOpenKey] = useState<string | null>('desc')
  return (
    <div className="border-t border-line">
      {sections.map((s) => (
        <div key={s.key} className="border-b border-line">
          <button onClick={() => setOpenKey(openKey === s.key ? null : s.key)} className="w-full py-4 flex items-center justify-between text-[12px] tracking-caps uppercase">
            <span>{s.title}</span>
            {openKey === s.key ? <Minus className="w-4 h-4" strokeWidth={1} /> : <Plus className="w-4 h-4" strokeWidth={1} />}
          </button>
          {openKey === s.key && <div className="pb-4 text-[13px] text-ink-dim leading-relaxed">{s.body}</div>}
        </div>
      ))}
    </div>
  )
}
