import { en } from '@/lib/i18n/en'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { CheckoutFlow } from '@/components/checkout/CheckoutFlow'

export default function CheckoutEN() {
  return (
    <>
      <NavSection t={en} locale="en" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display mb-12">{en.checkout.title}</h1>
        <CheckoutFlow t={en} locale="en" />
      </main>
      <FooterSection t={en} locale="en" />
    </>
  )
}
