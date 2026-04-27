import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { CartList } from '@/components/cart/CartList'
import { OrderSummary } from '@/components/cart/OrderSummary'

export default function CartPageEN() {
  return (
    <>
      <NavSection t={en} locale="en" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display mb-12">{en.cart.title}</h1>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8"><CartList t={en} locale="en" /></div>
          <div className="lg:col-span-4"><OrderSummary t={en} locale="en" ctaHref="/en/checkout" ctaLabel={en.cart.checkout} /></div>
        </div>
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
