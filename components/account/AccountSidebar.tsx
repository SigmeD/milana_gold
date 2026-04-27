import type { Translations } from '@/lib/i18n/types'

const ITEMS: (keyof Translations['account'])[] = ['orders', 'addresses', 'wishlist', 'settings']

export function AccountSidebar({ t, active }: { t: Translations; active: typeof ITEMS[number] }) {
  return (
    <aside className="space-y-3">
      {ITEMS.map((key) => (
        <button key={key} className={`block w-full text-left text-[12px] tracking-caps uppercase transition-colors ${active === key ? 'text-gold' : 'text-ink-dim hover:text-ink'}`} disabled={key !== 'orders'}>
          {t.account[key]}
        </button>
      ))}
    </aside>
  )
}
