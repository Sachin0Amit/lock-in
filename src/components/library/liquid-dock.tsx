'use client'

/**
 * LiquidDock — floating iPhone iOS 26 capsule dock.
 *
 * Floats cleanly at the bottom of browsing views (Library home, Book TOC,
 * Practice Hub, Revision Hub, Focus Hub, Builder, My Books) so underlying cards,
 * covers, and typography refract visibly underneath its curved bezel as the
 * user scrolls. Automatically hidden on reader routes (`/book/.../lesson/...`,
 * `/reader/...`, flashcards, and `/practice` live papers) so nothing ever
 * overlaps textbook content or interactive reading exercises.
 */
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSyncExternalStore } from 'react'
import {
  BrainCircuit,
  Library,
  Moon,
  PlayCircle,
  Sun,
  Target,
  Timer,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { paths } from '@/data/library/derive'
import { useLessonStubs } from '@/lib/library-client'
import { useProgress } from './progress-store'
import { cn } from '@/lib/utils'

const emptySubscribe = () => () => {}

function shouldHideDock(pathname: string): boolean {
  return (
    pathname === '/' ||
    pathname.includes('/lesson/') ||
    pathname.includes('/revise') ||
    pathname.startsWith('/reader/')
  )
}

export function LiquidDock() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )
  const lastLessonId = useProgress((s) => s.lastLessonId)
  const stubs = useLessonStubs()

  if (!mounted || shouldHideDock(pathname)) return null

  const resume = lastLessonId ? stubs.find((l) => l.id === lastLessonId) : undefined

  const items = [
    { href: paths.home(), label: 'Library', icon: Library, active: pathname === '/' || pathname.startsWith('/book/') },
    { href: '/revision', label: 'Revision', icon: BrainCircuit, active: pathname.startsWith('/revision') },
    { href: '/practice', label: 'Practice', icon: Target, active: pathname.startsWith('/practice') },
    { href: '/focus', label: 'Focus', icon: Timer, active: pathname.startsWith('/focus') },
  ]

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3.5 z-30 flex justify-center px-3 sm:bottom-4 sm:px-4">
      <nav
        aria-label="Quick dock"
        className="glass-dock pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full p-1 sm:gap-1 sm:p-1.5"
      >
        {items.map((it) => {
          const Icon = it.icon
          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                'flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-95 sm:gap-1.5 sm:px-3 sm:text-xs',
                it.active
                  ? 'glass-thumb text-foreground'
                  : 'text-foreground/75 hover:bg-black/[0.045] hover:text-foreground dark:text-foreground/80 dark:hover:bg-white/[0.1]',
              )}
            >
              <Icon className={cn('h-3.5 w-3.5 shrink-0', it.active && 'text-primary')} aria-hidden />
              <span>{it.label}</span>
            </Link>
          )
        })}

        {resume && (
          <>
            <span className="mx-0.5 hidden h-4 w-px bg-foreground/15 sm:inline-block" aria-hidden />
            <Link
              href={paths.lesson(resume.bookId, resume.id)}
              title={`Continue ${resume.number} ${resume.title}`}
              className="btn-liquid-primary hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03] active:scale-95 sm:inline-flex"
            >
              <PlayCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="max-w-[110px] truncate">{resume.number}</span>
            </Link>
          </>
        )}

        <span className="mx-0.5 h-4 w-px bg-foreground/15" aria-hidden />
        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          aria-label="Toggle dark mode"
          className="glass-control lg-orb-lens flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
        >
          <Sun className="hidden h-3.5 w-3.5 dark:block" aria-hidden />
          <Moon className="h-3.5 w-3.5 dark:hidden" aria-hidden />
        </button>
      </nav>
    </div>
  )
}
