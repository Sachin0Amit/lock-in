'use client'

/**
 * Revision & Mastery — the library-home prompt card. Shown whenever the
 * study ledger has something due (no account needed): the app proactively
 * tells you what to revise.
 */
import { useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, BrainCircuit, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRevisionBadge } from './revision-store'

export function RevisionBanner() {
  const summary = useRevisionBadge((s) => s.summary)
  const refresh = useRevisionBadge((s) => s.refresh)

  useEffect(() => {
    void refresh()
  }, [refresh])

  const due = summary?.dueCount ?? 0
  const watch = summary?.watchCount ?? 0
  if (due <= 0 && watch <= 0) return null

  return (
    <section
      aria-label="Revision reminders"
      className="glass-card relative mt-6 overflow-hidden rounded-[26px] border-rose-500/25 bg-[linear-gradient(125deg,oklch(1_0_0/0.62),oklch(0.95_0.032_12/0.52))] p-5 dark:bg-[linear-gradient(125deg,oklch(0.22_0.025_256/0.65),oklch(0.24_0.055_14/0.42))]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[radial-gradient(circle,oklch(0.65_0.2_15/0.24)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,oklch(0.62_0.2_15/0.28)_0%,transparent_70%)]"
      />
      <div className="relative flex flex-wrap items-center gap-4">
        <span className="glass-subtle flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-rose-500/25 bg-rose-500/14 text-rose-600 shadow-[inset_0_1px_0_oklch(1_0_0/0.65),0_6px_16px_-6px_oklch(0.6_0.2_15/0.35)] dark:text-rose-300">
          <BrainCircuit className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-snug">
            {due > 0
              ? `${due} chapter${due === 1 ? '' : 's'} due for revision`
              : 'Revision watch-list has entries'}{' '}
            {watch > 0 && (
              <span className="font-normal text-muted-foreground">
                · {watch} more at risk of fading
              </span>
            )}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Your spaced-repetition schedule picked these — revising now costs minutes, later costs
            relearning.
          </p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/revision">
            <RefreshCw className="h-4 w-4" aria-hidden />
            Revise now
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </div>
    </section>
  )
}
