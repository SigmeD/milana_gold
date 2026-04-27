import { Hammer, MapPin, Plane } from 'lucide-react'
import type { Translations } from '@/lib/i18n/types'

export function EditorialStory({ t }: { t: Translations }) {
  const items = [
    { icon: MapPin, ...t.editorialStory.madeIn },
    { icon: Hammer, ...t.editorialStory.crafted },
    { icon: Plane, ...t.editorialStory.delivered },
  ]
  return (
    <section className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24 grid md:grid-cols-3 gap-12 border-t border-line">
      {items.map((item, idx) => (
        <div key={idx} className="flex flex-col items-start gap-5">
          <item.icon className="w-7 h-7 text-gold" strokeWidth={1} />
          <h3 className="text-[13px] tracking-caps uppercase">{item.title}</h3>
          <p className="text-ink-dim text-[14px] leading-relaxed">{item.body}</p>
        </div>
      ))}
    </section>
  )
}
