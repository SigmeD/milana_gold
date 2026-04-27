'use client'
import { useState } from 'react'
import { Camera } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ARModal } from '@/components/ar/ARModal'
import type { Translations } from '@/lib/i18n/types'
import type { Product } from '@/lib/mocks/products'

export function ARButton({ product, t, selectedSize }: { product: Product; t: Translations; selectedSize: number | null }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" size="lg" fullWidth onClick={() => setOpen(true)}>
        <Camera className="w-4 h-4" strokeWidth={1} /> {t.product.tryAR}
      </Button>
      <ARModal open={open} onClose={() => setOpen(false)} product={product} t={t} selectedSize={selectedSize} />
    </>
  )
}
