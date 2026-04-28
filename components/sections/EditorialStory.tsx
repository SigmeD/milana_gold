import type { Translations } from '@/lib/i18n/types'
import { FadeIn } from '@/components/ui/FadeIn'

type GlyphProps = { className?: string }

// Damga-style Turkish hallmark — octagonal seal with 8-pointed star.
function GlyphStamp({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeLinejoin="miter" aria-hidden>
      <path d="M22 4 H42 L60 22 V42 L42 60 H22 L4 42 V22 Z" strokeWidth={1.1} />
      <path d="M25 11 H39 L53 25 V39 L39 53 H25 L11 39 V25 Z" strokeWidth={0.6} opacity={0.65} />
      <g className="glyph-stamp-star" strokeLinecap="round">
        <path d="M32 18 L35 29 L46 32 L35 35 L32 46 L29 35 L18 32 L29 29 Z" strokeWidth={1} />
        <path d="M32 24 V40 M24 32 H40" strokeWidth={0.55} opacity={0.6} />
      </g>
    </svg>
  )
}

// Crossed jeweler's hammer + burin — bolder shapes so the X reads at small sizes.
function GlyphCraft({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="miter" aria-hidden>
      <g className="glyph-craft-hammer">
        <rect x={20} y={11} width={24} height={9} strokeWidth={1.4} />
        <line x1={32} y1={20} x2={32} y2={52} strokeWidth={1.4} />
      </g>
      <g className="glyph-craft-burin">
        <line x1={32} y1={9} x2={32} y2={42} strokeWidth={1.4} />
        <path d="M27 42 L32 52 L37 42 Z" strokeWidth={1.2} fill="currentColor" fillOpacity={0.9} />
      </g>
      <path d="M32 56 L34.5 58.5 L32 61 L29.5 58.5 Z" strokeWidth={0.9} fill="currentColor" fillOpacity={0.9} />
    </svg>
  )
}

// Compass rose — concentric rings, cardinal arrow, faint inter-cardinal cross.
function GlyphCompass({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeLinejoin="miter" aria-hidden>
      <circle cx={32} cy={32} r={26} strokeWidth={1.1} />
      <circle cx={32} cy={32} r={20} strokeWidth={0.5} opacity={0.55} />
      <g strokeWidth={0.45} opacity={0.45}>
        <path d="M14 14 L50 50 M50 14 L14 50" />
      </g>
      <g className="glyph-compass-arrow">
        <path d="M32 8 L35 32 L32 56 L29 32 Z" strokeWidth={1} fill="currentColor" fillOpacity={0.9} />
        <path d="M8 32 L32 29 L56 32 L32 35 Z" strokeWidth={0.8} fill="currentColor" fillOpacity={0.4} />
      </g>
      <circle cx={32} cy={32} r={2.2} strokeWidth={0.8} fill="currentColor" />
    </svg>
  )
}

export function EditorialStory({ t }: { t: Translations }) {
  const items = [
    { Glyph: GlyphStamp, ...t.editorialStory.madeIn },
    { Glyph: GlyphCraft, ...t.editorialStory.crafted },
    { Glyph: GlyphCompass, ...t.editorialStory.delivered },
  ]
  return (
    <section className="border-t border-line">
      <div className="max-w-content mx-auto px-5 md:px-8 lg:px-16 py-24 grid md:grid-cols-3 gap-x-12 gap-y-14">
        {items.map((item, idx) => (
          <FadeIn key={idx} delay={idx * 0.1} className="group flex flex-col items-start">
            <div className="flex items-center gap-3 mb-7">
              <span className="font-script text-[28px] text-gold leading-none">{`0${idx + 1}`}</span>
              <span className="block h-px w-10 bg-gold-dim transition-all duration-500 group-hover:w-16 group-hover:bg-gold" aria-hidden />
            </div>
            <div className="relative w-16 h-16 border border-gold-dim/60 flex items-center justify-center transition-colors duration-500 group-hover:border-gold">
              <item.Glyph className="w-9 h-9 text-gold transition-transform duration-500 group-hover:-translate-y-px" />
              <span className="absolute -top-px -left-px w-1.5 h-1.5 border-t border-l border-gold" aria-hidden />
              <span className="absolute -top-px -right-px w-1.5 h-1.5 border-t border-r border-gold" aria-hidden />
              <span className="absolute -bottom-px -left-px w-1.5 h-1.5 border-b border-l border-gold" aria-hidden />
              <span className="absolute -bottom-px -right-px w-1.5 h-1.5 border-b border-r border-gold" aria-hidden />
            </div>
            <h3 className="mt-7 text-[13px] tracking-caps uppercase">{item.title}</h3>
            <p className="mt-4 text-ink-dim text-[14px] leading-relaxed">{item.body}</p>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
