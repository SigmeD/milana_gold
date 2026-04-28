'use client'
import Image from 'next/image'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'
import { useCart } from '@/lib/store/cart'
import type { Translations } from '@/lib/i18n/types'
import type { Product } from '@/lib/mocks/products'

export function ARModal({ open, onClose, product, t, selectedSize }: { open: boolean; onClose: () => void; product: Product; t: Translations; selectedSize: number | null }) {
  const add = useCart((s) => s.add)
  const mockImage = product.category === 'earrings' ? '/photos/ar-mock/earring-on-ear.jpg' : product.category === 'rings' ? '/photos/ar-mock/ring-on-hand.jpg' : '/photos/ar-mock/chain-on-neck.jpg'
  function addToCart() {
    add({ sku: product.sku, qty: 1, size: selectedSize ?? undefined })
    onClose()
  }
  return (
    <Modal open={open} onClose={onClose} ariaLabel={t.ar.title} className="max-w-5xl">
      <div className="relative aspect-video bg-bg-warm overflow-hidden">
        {USE_PLACEHOLDERS ? (
          <AtelierFrame variant="ar" script={product.name.en} caption={`AR PREVIEW · ${product.category.toUpperCase()}`} />
        ) : (
          <Image src={mockImage} alt="AR mock" fill sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-12 border border-gold/60 animate-pulse pointer-events-none">
          <span className="absolute -top-px -left-px w-6 h-6 border-l border-t border-gold" />
          <span className="absolute -top-px -right-px w-6 h-6 border-r border-t border-gold" />
          <span className="absolute -bottom-px -left-px w-6 h-6 border-l border-b border-gold" />
          <span className="absolute -bottom-px -right-px w-6 h-6 border-r border-b border-gold" />
        </div>
        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-bg/80 border border-gold-dim text-[10px] tracking-caps uppercase text-gold">
          {t.ar.statusNote}
        </div>
      </div>
      <div className="p-6 flex flex-col sm:flex-row gap-4">
        <Button variant="outline" onClick={() => alert('Mock photo capture')} fullWidth>{t.ar.takePhoto}</Button>
        <Button onClick={addToCart} fullWidth>{t.ar.addToCart}</Button>
      </div>
    </Modal>
  )
}
