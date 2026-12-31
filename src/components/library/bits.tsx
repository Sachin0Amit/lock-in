'use client'

/**
 * Shared presentation bits — discipline icons and status badges used by
 * the home page, book page and roadmap. One source of truth so every
 * surface stays visually consistent.
 */
import type { LucideIcon } from 'lucide-react'
import {
  Atom,
  Cpu,
  Dna,
  FlaskConical,
  Globe2,
  Languages,
  Palette,
  Sigma,
  Stethoscope,
  TrendingUp,
  Wrench,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'

/* Discipline icons (kept explicit so tree-shaking works) */
export const DISCIPLINE_ICONS: Record<string, LucideIcon> = {
  mathematics: Sigma,
  physics: Atom,
  chemistry: FlaskConical,
  'computer-science': Cpu,
  engineering: Wrench,
  'medical-sciences': Stethoscope,
  biology: Dna,
  'economics-commerce': TrendingUp,
  humanities: Globe2,
  languages: Languages,
  'arts-music': Palette,
}

export const STATUS_BADGE: Record<string, { label: string; className: string }> = {
  planned: {
    label: 'Planned',
    className:
      'border-black/10 bg-white/55 text-stone-700 shadow-[inset_0_1px_0_oklch(1_0_0/0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/8 dark:text-stone-300 dark:shadow-[inset_0_1px_0_oklch(1_0_0/0.16)]',
  },
  'in-progress': {
    label: 'In progress',
    className:
      'border-amber-500/45 bg-amber-500/14 text-amber-900 shadow-[inset_0_1px_0_oklch(1_0_0/0.6)] backdrop-blur-md dark:border-amber-400/40 dark:bg-amber-500/18 dark:text-amber-200 dark:shadow-[inset_0_1px_0_oklch(1_0_0/0.18)]',
  },
  complete: {
    label: 'Complete',
    className:
      'border-emerald-500/45 bg-emerald-500/14 text-emerald-900 shadow-[inset_0_1px_0_oklch(1_0_0/0.6)] backdrop-blur-md dark:border-emerald-400/40 dark:bg-emerald-500/18 dark:text-emerald-200 dark:shadow-[inset_0_1px_0_oklch(1_0_0/0.18)]',
  },
}

export function StatusBadge({ status }: { status: string }) {
  const b = STATUS_BADGE[status] ?? STATUS_BADGE.planned
  return (
    <Badge variant="outline" className={b.className}>
      {b.label}
    </Badge>
  )
}
