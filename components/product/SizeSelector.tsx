'use client'
import { cn } from '@/lib/utils/cn'

export function SizeSelector({ sizes, value, onChange }: { sizes: number[]; value: number | null; onChange: (size: number) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((s) => (
        <button
          key={s}
          onClick={() => onChange(s)}
          className={cn(
            'h-10 min-w-[44px] px-3 text-[12px] tracking-caps uppercase border transition-colors duration-300',
            value === s ? 'bg-gold text-bg border-gold' : 'border-gold-dim text-ink hover:border-gold',
          )}
        >
          {s}
        </button>
      ))}
    </div>
  )
}
