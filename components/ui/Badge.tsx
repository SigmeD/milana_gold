import { cn } from '@/lib/utils/cn'

type Variant = 'gold' | 'success' | 'danger' | 'mute'

export function Badge({ children, variant = 'gold', className }: { children: React.ReactNode; variant?: Variant; className?: string }) {
  const variants: Record<Variant, string> = {
    gold: 'border-gold text-gold',
    success: 'border-success text-success',
    danger: 'border-danger text-danger',
    mute: 'border-ink-mute text-ink-mute',
  }
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 h-6 text-[10px] tracking-caps uppercase border bg-transparent', variants[variant], className)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', variant === 'gold' && 'bg-gold', variant === 'success' && 'bg-success', variant === 'danger' && 'bg-danger', variant === 'mute' && 'bg-ink-mute')} />
      {children}
    </span>
  )
}
