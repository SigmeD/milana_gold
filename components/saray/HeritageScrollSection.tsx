import Image from 'next/image'
import { HairlineDivider } from '@/components/ui/HairlineDivider'
import { AtelierFrame } from '@/components/ui/AtelierFrame'
import { USE_PLACEHOLDERS } from '@/lib/utils/placeholders'

type Section = { quote: string; body: string; image: string; align: 'left' | 'right' }

export function HeritageScrollSection({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-24">
      {sections.map((s, idx) => (
        <div key={idx}>
          <div className={`grid md:grid-cols-2 gap-12 items-center ${s.align === 'right' ? 'md:[&>*:first-child]:order-2' : ''}`}>
            <div className="relative aspect-[4/5] bg-bg-warm overflow-hidden">
              {USE_PLACEHOLDERS ? (
                <AtelierFrame variant="product" script="Saray" caption={`HERITAGE · ${String(idx + 1).padStart(2, '0')}`} />
              ) : (
                <Image src={s.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              )}
            </div>
            <div>
              <p className="font-script text-[clamp(40px,5vw,80px)] text-gold leading-tight">«{s.quote}»</p>
              <p className="mt-8 text-ink-dim leading-relaxed text-[15px]">{s.body}</p>
            </div>
          </div>
          {idx < sections.length - 1 && <HairlineDivider withDiamond />}
        </div>
      ))}
    </div>
  )
}
