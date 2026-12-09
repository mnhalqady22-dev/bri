import { cn } from '@/lib/utils'

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <span
      className={cn(
        'flex items-center gap-2 font-[family-name:var(--font-heading)] text-xl font-extrabold tracking-tight',
        tone === 'light' ? 'text-primary-foreground' : 'text-foreground',
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-extrabold text-primary-foreground"
      >
        BX
      </span>
      <span>
        BridgeX <span className="text-coral">B2B</span>
      </span>
    </span>
  )
}
