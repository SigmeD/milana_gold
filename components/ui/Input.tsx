import { cn } from '@/lib/utils/cn'
import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }

export function Input({ label, error, className, id, ...rest }: Props) {
  const inputId = id ?? rest.name
  return (
    <div className="flex flex-col gap-2">
      {label && <label htmlFor={inputId} className="text-[11px] tracking-caps uppercase text-ink-dim">{label}</label>}
      <input
        id={inputId}
        className={cn(
          'h-12 px-4 bg-transparent border border-line text-ink placeholder:text-ink-mute focus:outline-none focus:border-gold transition-colors duration-300',
          error && 'border-danger',
          className,
        )}
        {...rest}
      />
      {error && <span className="text-[11px] text-danger">{error}</span>}
    </div>
  )
}
