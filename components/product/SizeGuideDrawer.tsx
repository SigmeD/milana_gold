'use client'
import { useState } from 'react'
import { Drawer } from '@/components/ui/Drawer'
import { Input } from '@/components/ui/Input'
import type { Translations } from '@/lib/i18n/types'

export function SizeGuideDrawer({ t }: { t: Translations }) {
  const [open, setOpen] = useState(false)
  const [diameter, setDiameter] = useState('')
  const ringSize = diameter ? Math.round(parseFloat(diameter) * Math.PI - 38) : null
  return (
    <>
      <button onClick={() => setOpen(true)} className="text-[12px] tracking-caps uppercase text-gold underline underline-offset-4 hover:text-gold-light transition-colors">
        {t.product.sizeGuide}
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} title={t.product.sizeGuide}>
        <div className="space-y-6">
          <p className="text-[13px] text-ink-dim leading-relaxed">Измерьте диаметр внутреннего кольца в миллиметрах с помощью линейки или штангенциркуля.</p>
          <Input label="Диаметр, мм" type="number" step="0.1" value={diameter} onChange={(e) => setDiameter(e.target.value)} />
          {ringSize !== null && ringSize > 0 && (
            <div className="border border-gold-dim p-4">
              <p className="text-[11px] tracking-caps uppercase text-ink-dim mb-1">Ваш размер</p>
              <p className="text-3xl text-gold font-light">RU {ringSize}</p>
            </div>
          )}
        </div>
      </Drawer>
    </>
  )
}
