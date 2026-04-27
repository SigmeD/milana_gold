import { cn } from '@/lib/utils/cn'

export function HairlineDivider({ withDiamond, className }: { withDiamond?: boolean; className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 my-12', className)}>
      <div className="flex-1 h-px bg-gold-dim" />
      {withDiamond && <span className="w-2 h-2 rotate-45 bg-gold" />}
      <div className="flex-1 h-px bg-gold-dim" />
    </div>
  )
}
