import { ru } from '@/lib/i18n/ru'
import { NavSection } from '@/components/layout/NavSection'
import { FooterSection } from '@/components/layout/FooterSection'
import { AccountSidebar } from '@/components/account/AccountSidebar'
import { OrderListItem } from '@/components/account/OrderListItem'
import { orders } from '@/lib/mocks/orders'
import { mockUser } from '@/lib/mocks/user'

export default function AccountRU() {
  return (
    <>
      <NavSection t={ru} locale="ru" />
      <main className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-12">
        <header className="mb-12">
          <h1 className="font-light text-[clamp(32px,5vw,56px)] tracking-display">{ru.account.title}</h1>
          <p className="mt-2 text-[12px] tracking-caps uppercase text-ink-dim">{mockUser.name} · {mockUser.email}</p>
        </header>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3"><AccountSidebar t={ru} active="orders" /></div>
          <div className="lg:col-span-9 space-y-6">
            {orders.map((o) => <OrderListItem key={o.id} order={o} t={ru} locale="ru" />)}
          </div>
        </div>
      </main>
      <FooterSection t={ru} locale="ru" />
    </>
  )
}
