import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="font-script text-[clamp(96px,14vw,200px)] text-gold leading-none">404</h1>
      <p className="mt-6 text-ink-dim">Page not found</p>
      <Link href="/" className="mt-12"><Button variant="outline" size="lg">Go home</Button></Link>
    </main>
  )
}
