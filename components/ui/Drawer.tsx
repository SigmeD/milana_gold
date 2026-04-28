'use client'
import { useEffect } from 'react'
import { X } from 'lucide-react'

type Props = { open: boolean; onClose: () => void; title?: string; children: React.ReactNode }

export function Drawer({ open, onClose, title, children }: Props) {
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
  return (
    <>
      <div className={`fixed inset-0 z-50 bg-[var(--scrim)] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} aria-hidden />
      <aside className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-bg-elev border-l border-line transition-transform duration-300 ease-editorial overflow-y-auto ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="sticky top-0 bg-bg-elev border-b border-line px-6 py-4 flex items-center justify-between">
          <h3 className="text-[14px] tracking-caps uppercase">{title}</h3>
          <button onClick={onClose} aria-label="Close"><X className="w-5 h-5 text-ink-dim hover:text-gold transition-colors" strokeWidth={1} /></button>
        </div>
        <div className="p-6">{children}</div>
      </aside>
    </>
  )
}
