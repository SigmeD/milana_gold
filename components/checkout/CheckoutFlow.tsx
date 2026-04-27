'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { OrderSummary } from '@/components/cart/OrderSummary'
import { useCart } from '@/lib/store/cart'
import { orderSuccessBody } from '@/lib/i18n/plurals'
import type { Translations, Locale } from '@/lib/i18n/types'

const DELIVERY = [
  { id: 'cdek', label: 'CDEK', sub: '7–14 days · Russia' },
  { id: 'dhl', label: 'DHL Express', sub: '3–5 days · Worldwide' },
  { id: 'boxberry', label: 'Boxberry', sub: '10–14 days · Russia' },
]
const PAYMENT = [
  { id: 'card', label: 'Card / Mir' },
  { id: 'sbp', label: 'SBP' },
]

function generateOrderId() {
  return 'MG-' + String(Math.floor(40000 + Math.random() * 9999)).padStart(5, '0')
}

export function CheckoutFlow({ t, locale }: { t: Translations; locale: Locale }) {
  const [delivery, setDelivery] = useState('cdek')
  const [payment, setPayment] = useState('card')
  const [orderId, setOrderId] = useState<string | null>(null)
  const clear = useCart((s) => s.clear)

  function placeOrder(e: React.FormEvent) {
    e.preventDefault()
    const id = generateOrderId()
    setOrderId(id)
    clear()
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (orderId) {
    return (
      <div className="py-24 text-center max-w-2xl mx-auto">
        <h2 className="font-script text-[clamp(64px,9vw,120px)] text-gold leading-none">{t.checkout.orderSuccessHeading}</h2>
        <p className="mt-8 text-ink text-lg">{orderSuccessBody(orderId, locale)}</p>
        <div className="mt-12 inline-flex flex-col gap-2 border border-gold-dim px-8 py-6 text-left">
          <span className="text-[11px] tracking-caps uppercase text-ink-dim">{t.account.orderStatus}</span>
          <span className="text-gold tracking-caps text-[14px]">{t.account.statusProcessing}</span>
        </div>
        <div className="mt-12">
          <Link href={locale === 'en' ? '/en/catalog' : '/catalog'}><Button variant="outline" size="lg">{t.checkout.continueShopping}</Button></Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={placeOrder} className="grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-8 space-y-12">
        <section>
          <h2 className="text-[14px] tracking-caps uppercase text-ink-dim mb-6">{t.checkout.address}</h2>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Name" name="name" required />
            <Input label="Phone" name="phone" required />
            <Input label="City" name="city" required />
            <Input label="Postal" name="postal" required />
            <div className="col-span-2"><Input label="Address" name="address" required /></div>
          </div>
        </section>
        <section>
          <h2 className="text-[14px] tracking-caps uppercase text-ink-dim mb-6">{t.checkout.delivery}</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {DELIVERY.map((d) => (
              <label key={d.id} className={`cursor-pointer border p-4 transition-colors ${delivery === d.id ? 'border-gold' : 'border-line hover:border-gold-dim'}`}>
                <input type="radio" name="delivery" value={d.id} checked={delivery === d.id} onChange={() => setDelivery(d.id)} className="sr-only" />
                <span className={`block text-[13px] tracking-caps uppercase ${delivery === d.id ? 'text-gold' : ''}`}>{d.label}</span>
                <span className="block text-[11px] text-ink-dim mt-1">{d.sub}</span>
              </label>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-[14px] tracking-caps uppercase text-ink-dim mb-6">{t.checkout.payment}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {PAYMENT.map((p) => (
              <label key={p.id} className={`cursor-pointer border p-4 transition-colors ${payment === p.id ? 'border-gold' : 'border-line hover:border-gold-dim'}`}>
                <input type="radio" name="payment" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} className="sr-only" />
                <span className={`text-[13px] tracking-caps uppercase ${payment === p.id ? 'text-gold' : ''}`}>{p.label}</span>
              </label>
            ))}
          </div>
        </section>
        <Button type="submit" size="lg" fullWidth>{t.checkout.placeOrder}</Button>
      </div>
      <div className="lg:col-span-4"><OrderSummary t={t} locale={locale} /></div>
    </form>
  )
}
