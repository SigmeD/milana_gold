import { Hammer, MapPin, Plane } from 'lucide-react'
import type { Translations } from '@/lib/i18n/types'
import { FadeIn } from '@/components/ui/FadeIn'

export function EditorialStory({ t }: { t: Translations }) {
  const items = [
    { icon: MapPin, ...t.editorialStory.madeIn },
    { icon: Hammer, ...t.editorialStory.crafted },
    { icon: Plane, ...t.editorialStory.delivered },
  ]
  return (
    <section className="border-t border-line">
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24 grid md:grid-cols-3 gap-12">
        {items.map((item, idx) => (
          <FadeIn key={idx} delay={idx * 0.1} className="flex flex-col items-start gap-5">
            <item.icon className="w-7 h-7 text-gold" strokeWidth={1} />
            <h3 className="text-[13px] tracking-caps uppercase">{item.title}</h3>
            <p className="text-ink-dim text-[14px] leading-relaxed">{item.body}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
