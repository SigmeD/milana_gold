import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { CartList } from '@/components/cart/CartList'
import { OrderSummary } from '@/components/cart/OrderSummary'

export default function CartPageRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display mb-12">{ru.cart.title}</h1>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8"><CartList t={ru} locale="ru" /></div>
          <div className="lg:col-span-4"><OrderSummary t={ru} locale="ru" ctaHref="/checkout" ctaLabel={ru.cart.checkout} /></div>
        </div>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
