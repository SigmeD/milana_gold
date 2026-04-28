'use client'
import { useEffect } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

type Props = { open: boolean; onClose: () => void; children: React.ReactNode; className?: string; ariaLabel?: string }

export function Modal({ open, onClose, children, className, ariaLabel }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div role="dialog" aria-modal="true" aria-label={ariaLabel} className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-[var(--scrim)] backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div className={cn('relative card-elev bg-bg-elev border border-line max-w-3xl w-[92vw] max-h-[88vh] overflow-y-auto', className)}>
        <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 text-ink-dim hover:text-gold transition-colors z-10">
          <X className="w-5 h-5" strokeWidth={1} />
        </button>
        {children}
      </div>
    </div>
  )
}
