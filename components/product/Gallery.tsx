'use client'
import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils/cn'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [idx, setIdx] = useState(0)
  const list = images.length > 0 ? images : ['/photos/_placeholder.jpg']
  return (
    <div className="flex gap-4 lg:gap-6">
      <div className="hidden lg:flex flex-col gap-3">
        {list.map((src, i) => (
          <button key={src + i} onClick={() => setIdx(i)} className={cn('relative w-20 aspect-[4/5] border bg-bg-warm overflow-hidden', idx === i ? 'border-gold' : 'border-line hover:border-gold-dim')}>
            {USE_PLACEHOLDERS ? (
              <AtelierFrame variant="tile" />
            ) : (
              <Image src={src} alt={`${alt} ${i + 1}`} fill sizes="80px" className="object-cover" />
            )}
          </button>
        ))}
        <div className="w-20 aspect-[4/5] border border-line flex items-center justify-center text-[10px] tracking-caps uppercase text-ink-mute">360°</div>
      </div>
      <div className="relative flex-1 aspect-[4/5] bg-bg-warm overflow-hidden">
        {USE_PLACEHOLDERS ? (
          <AtelierFrame variant="product" caption={alt.toUpperCase()} />
        ) : (
          <Image src={list[idx]} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
        )}
      </div>
    </div>
  )
}
