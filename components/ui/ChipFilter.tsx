'use client'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

type Props = { active?: boolean; onClick?: () => void; onRemove?: () => void; children: React.ReactNode }

export function ChipFilter({ active, onClick, onRemove, children }: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2 px-3 h-8 text-[11px] tracking-caps uppercase border transition-colors duration-300',
        active ? 'border-gold text-gold' : 'border-line text-ink-dim hover:border-gold-dim hover:text-ink',
      )}
    >
      {children}
      {onRemove && <X className="w-3 h-3" strokeWidth={1.5} onClick={(e) => { e.stopPropagation(); onRemove() }} />}
    </button>
  )
}
