'use client'
import Link from 'next/link'
import { useCart } from '@/lib/store/cart'
import { ShoppingBag } from 'lucide-react'

export function CartIndicator({ href, label }: { href: string; label: string }) {
  const count = useCart((s) => s.totalCount())
  return (
    <Link href={href} className="relative inline-flex items-center gap-2 hover:text-gold transition-colors duration-300" aria-label={label}>
      <ShoppingBag className="w-4 h-4" strokeWidth={1} />
      {count > 0 && (
        <span className="absolute -top-2 -right-2 min-w-[16px] h-4 px-1 text-[10px] tracking-caps rounded-full bg-gold text-bg flex items-center justify-center">{count}</span>
      )}
    </Link>
  )
}
