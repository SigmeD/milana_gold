'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import type { Translations, Locale } from '@/lib/i18n/types'

const FOR_OPTIONS = [
  { id: 'wife' },
  { id: 'mother' },
  { id: 'daughter' },
  { id: 'friend' },
  { id: 'self' },
] as const
const BUDGETS = [
  { id: 'low', label: '< $300' },
  { id: 'mid', label: '$300–800' },
  { id: 'high', label: '$800–1500' },
  { id: 'lux', label: '$1500+' },
] as const
const OCCASIONS = ['anniversary', 'birthday', 'wedding', 'justBecause'] as const

type ForKey = typeof FOR_OPTIONS[number]['id']
type OccKey = typeof OCCASIONS[number]

export function GiftQuiz({ t, locale }: { t: Translations; locale: Locale }) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [forKey, setForKey] = useState<ForKey | null>(null)
  const [budget, setBudget] = useState<typeof BUDGETS[number]['id'] | null>(null)
  const [occasion, setOccasion] = useState<OccKey | null>(null)

  function finish() {
    const params = new URLSearchParams({ gift: 'true' })
    if (forKey) params.set('for', forKey)
    if (occasion) params.set('occasion', occasion)
    if (budget) params.set('budget', budget)
    const prefix = locale === 'en' ? '/en' : ''
    router.push(`${prefix}/catalog?${params.toString()}`)
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="h-px bg-line relative mb-12">
        <div className="absolute top-0 left-0 h-px bg-gold transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }} />
      </div>
      <p className="text-[11px] tracking-caps uppercase text-ink-dim text-center mb-8">{step}/3</p>

      {step === 1 && (
        <>
          <h2 className="font-light text-[clamp(28px,4vw,40px)] tracking-display text-center mb-12">{t.gift.step1}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {FOR_OPTIONS.map((f) => (
              <button key={f.id} onClick={() => { setForKey(f.id); setStep(2) }} className={`aspect-[3/4] border transition-colors flex items-center justify-center ${forKey === f.id ? 'border-gold' : 'border-line hover:border-gold-dim'}`}>
                <span className="text-[13px] tracking-caps uppercase">{t.gift.for[f.id]}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="font-light text-[clamp(28px,4vw,40px)] tracking-display text-center mb-12">{t.gift.step2}</h2>
          <div className="grid grid-cols-2 gap-4">
            {BUDGETS.map((b) => (
              <button key={b.id} onClick={() => { setBudget(b.id); setStep(3) }} className={`h-16 border text-[13px] tracking-caps uppercase transition-colors ${budget === b.id ? 'border-gold text-gold' : 'border-line hover:border-gold-dim'}`}>
                {b.label}
              </button>
            ))}
          </div>
          <div className="mt-12 flex justify-between">
            <Button variant="ghost" onClick={() => setStep(1)}>{t.gift.back}</Button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2 className="font-light text-[clamp(28px,4vw,40px)] tracking-display text-center mb-12">{t.gift.step3}</h2>
          <div className="grid grid-cols-2 gap-4">
            {OCCASIONS.map((o) => (
              <button key={o} onClick={() => setOccasion(o)} className={`h-16 border text-[13px] tracking-caps uppercase transition-colors ${occasion === o ? 'border-gold text-gold' : 'border-line hover:border-gold-dim'}`}>
                {t.gift.occasion[o]}
              </button>
            ))}
          </div>
          <div className="mt-12 flex justify-between gap-4">
            <Button variant="ghost" onClick={() => setStep(2)}>{t.gift.back}</Button>
            <Button onClick={finish} disabled={!occasion}>{t.gift.seeSuggestions}</Button>
          </div>
        </>
      )}
    </div>
  )
}
