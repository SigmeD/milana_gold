'use client'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeSwitch() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  useEffect(() => {
    const t = (document.documentElement.dataset.theme as 'dark' | 'light') ?? 'dark'
    setTheme(t)
  }, [])
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('milagold.theme', next) } catch {}
    setTheme(next)
  }
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="text-ink-dim hover:text-gold transition-colors duration-300">
      {theme === 'dark' ? <Sun className="w-4 h-4" strokeWidth={1} /> : <Moon className="w-4 h-4" strokeWidth={1} />}
    </button>
  )
}
