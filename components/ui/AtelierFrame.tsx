import { cn } from '@/lib/utils/cn'

type Variant = 'hero' | 'tile' | 'product' | 'ar'

type Props = {
  variant?: Variant
  /** Optional caps line beneath the script monogram. */
  caption?: string
  /** Override the default monogram. */
  script?: string
  /** Hide the centre monogram entirely (keeps bg + ornament + frame). */
  noMark?: boolean
  className?: string
}

const DEFAULTS: Record<Variant, { script: string; caption: string }> = {
  hero: { script: 'Mila Gold', caption: 'İSTANBUL · KAPALIÇARŞI · EST. 1924' },
  tile: { script: 'Mila Gold', caption: 'PHOTO · TBD' },
  product: { script: 'MG', caption: 'PHOTO · TBD' },
  ar: { script: 'Mila Gold', caption: 'AR PREVIEW · MOCK' },
}

export function AtelierFrame({ variant = 'hero', caption, script, noMark, className }: Props) {
  const def = DEFAULTS[variant]
  const showMonogram = !noMark && variant !== 'tile'
  return (
    <div className={cn('atelier-frame', `atelier-frame--${variant}`, 'absolute inset-0', className)} aria-hidden>
      <span className="atelier-pattern" />
      <span className="atelier-edge" />
      {showMonogram && (
        <div className="atelier-mark">
          <span className="atelier-mark__hair" />
          <p className="atelier-mark__script">{script ?? def.script}</p>
          <span className="atelier-mark__diamond" />
          <p className="atelier-mark__caps">{caption ?? def.caption}</p>
          <span className="atelier-mark__hair" />
        </div>
      )}
    </div>
  )
}
