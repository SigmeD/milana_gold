import { cn } from '@/lib/utils/cn'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'filled' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  children: ReactNode
}

export function Button({ variant = 'filled', size = 'md', fullWidth, className, children, ...rest }: Props) {
  const base = 'inline-flex items-center justify-center gap-2 text-[12px] tracking-caps uppercase font-medium transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
  const variants: Record<Variant, string> = {
    filled: 'text-[var(--btn-fg-on-gold)] bg-gradient-to-b from-gold-light to-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-12px_24px_-12px_rgba(140,110,50,0.6)] hover:from-[#ffe09a] hover:to-gold-light',
    outline: 'border border-gold text-gold hover:border-gold-light hover:text-gold-light',
    ghost: 'text-gold hover:text-gold-light underline-offset-4 hover:underline',
  }
  const sizes: Record<Size, string> = {
    sm: 'h-9 px-4',
    md: 'h-12 px-6',
    lg: 'h-14 px-8 text-[13px]',
  }
  return (
    <button className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)} {...rest}>
      {children}
    </button>
  )
}
