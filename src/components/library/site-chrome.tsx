'use client'

/**
 * Site chrome — permanent floating vertical left navigation rail (logo,
 * primary nav with due-count badge, optional resume action, completed count,
 * search, account chip, theme) and footer, shared by every routed page.
 *
 * Reading routes (`/book/.../lesson/...` and `/reader/...`) stay completely
 * distraction-free (no global rail, `Ctrl+K` remains active).
 *
 * No sign-in anywhere in the UX: Library, Builder, My Books and the
 * Revision Hub all work without an account. The account chip only appears
 * for a live signed-in session (cross-device continuity); guests get a
 * clean rail.
 */
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import {
  BookMarked,
  BookOpenCheck,
  BookPlus,
  BrainCircuit,
  Library,
  LogOut,
  Moon,
  PlayCircle,
  Sun,
  Target,
  Timer,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { paths } from '@/data/library/derive'
import { useLessonStubs } from '@/lib/library-client'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { CommandPalette } from './command-palette'
import { useProgress } from './progress-store'
import { useAuth } from '@/components/builder/auth-store'
import { useRevisionBadge } from '@/components/revision/revision-store'

const NAV_ITEMS = [
  { href: paths.home(), label: 'Academic Library', short: 'Library', icon: Library },
  { href: '/builder', label: 'Custom Book Builder', short: 'Book Builder', icon: BookPlus },
  { href: '/my-books', label: 'My Custom Books', short: 'My Books', icon: BookMarked },
  { href: '/revision', label: 'Revision Hub', short: 'Revision', icon: BrainCircuit },
  { href: '/practice', label: 'Practice', short: 'Practice', icon: Target },
  { href: '/focus', label: 'Focus Hub — to-do & pomodoro', short: 'Focus', icon: Timer },
]

/** A nav item is active for its whole route tree (library also owns /book/*). */
function isNavItemActive(href: string, pathname: string): boolean {
  if (href === '/') return pathname === '/' || pathname.startsWith('/book/')
  return pathname === href || pathname.startsWith(`${href}/`)
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <Tooltip delayDuration={250}>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="glass-control h-9 w-9 shrink-0 rounded-full border-0 sm:h-10 sm:w-10"
          aria-label="Toggle dark mode"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          <Sun className="hidden h-4 w-4 dark:block" aria-hidden />
          <Moon className="h-4 w-4 dark:hidden" aria-hidden />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right">Toggle theme</TooltipContent>
    </Tooltip>
  )
}

function AccountChip() {
  const user = useAuth((s) => s.user)
  const loaded = useAuth((s) => s.loaded)
  const signOut = useAuth((s) => s.signOut)

  if (!loaded || !user) return null

  const initials = user.name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Account: ${user.name}`}
          className="glass-control flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold tracking-wide sm:h-10 sm:w-10"
        >
          {initials}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="right" align="end" sideOffset={10} className="w-52">
        <DropdownMenuLabel className="font-normal">
          <span className="block text-sm font-semibold">{user.name}</span>
          <span className="block text-xs text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/my-books" className="cursor-pointer">
            <BookMarked className="h-4 w-4" aria-hidden /> My custom books
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/builder" className="cursor-pointer">
            <BookPlus className="h-4 w-4" aria-hidden /> Build a book
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/revision" className="cursor-pointer">
            <BrainCircuit className="h-4 w-4" aria-hidden /> Revision Hub
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/practice" className="cursor-pointer">
            <Target className="h-4 w-4" aria-hidden /> Practice
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/focus" className="cursor-pointer">
            <Timer className="h-4 w-4" aria-hidden /> Focus — to-do & pomodoro
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void signOut()} className="cursor-pointer">
          <LogOut className="h-4 w-4" aria-hidden /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function isReadingRoute(pathname: string): boolean {
  return pathname.includes('/lesson/') || pathname.startsWith('/reader/')
}

export function SiteHeader() {
  const pathname = usePathname()
  const reading = isReadingRoute(pathname)
  const completedCount = Object.keys(useProgress((s) => s.completed)).length
  const lastLessonId = useProgress((s) => s.lastLessonId)
  const stubs = useLessonStubs()
  const load = useAuth((s) => s.load)
  const dueSummary = useRevisionBadge((s) => s.summary)
  const refreshDue = useRevisionBadge((s) => s.refresh)

  useEffect(() => {
    void load()
  }, [load])

  useEffect(() => {
    if (!reading) void refreshDue()
  }, [reading, refreshDue])

  useEffect(() => {
    const root = document.documentElement
    if (reading) root.dataset.reading = 'true'
    else delete root.dataset.reading
    return () => {
      delete root.dataset.reading
    }
  }, [reading])

  /* Distraction-free reading mode: remove all global navigation chrome
   * while inside a book chapter or custom-book reader, keeping Ctrl+K active. */
  if (reading) {
    return <CommandPalette hideTrigger />
  }

  const due = dueSummary?.dueCount ?? 0
  const resume = lastLessonId ? stubs.find((l) => l.id === lastLessonId) : undefined

  return (
    <aside
      aria-label="Primary navigation"
      className="pointer-events-none fixed bottom-2 left-0 top-2 z-40 flex w-[60px] flex-col items-center gap-2.5 overflow-y-auto px-2 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:bottom-2.5 sm:top-2.5 sm:w-[80px] sm:gap-3 sm:px-3 sm:py-1.5"
    >
      {/* Standalone logo orb */}
      <Tooltip delayDuration={250}>
        <TooltipTrigger asChild>
          <Link
            href={paths.home()}
            aria-label="LockIn Library home"
            className="pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[oklch(0.65_0.19_242)] via-[oklch(0.56_0.22_256)] to-[oklch(0.47_0.21_268)] text-white shadow-[inset_0_1px_0_0_oklch(1_0_0/0.65),0_8px_18px_-4px_oklch(0.54_0.22_256/0.55)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.06] active:scale-[0.94] sm:h-11 sm:w-11"
          >
            <Library className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden />
          </Link>
        </TooltipTrigger>
        <TooltipContent side="right">LockIn Library</TooltipContent>
      </Tooltip>

      {/* Detached primary navigation pill */}
      <nav
        aria-label="Primary"
        className="glass-rail site-header-bar pointer-events-auto flex w-full shrink-0 flex-col items-center gap-1 rounded-full py-1.5 sm:py-2"
      >
        {NAV_ITEMS.map((item) => {
          const active = isNavItemActive(item.href, pathname)
          const Icon = item.icon
          const showDue = item.href === '/revision' && due > 0
          return (
            <Tooltip key={item.href} delayDuration={200}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  aria-label={showDue ? `${item.label} (${due} due)` : item.label}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.93] sm:h-10 sm:w-10',
                    active
                      ? 'glass-thumb text-foreground'
                      : 'text-foreground/75 hover:bg-black/[0.05] hover:text-foreground dark:text-foreground/80 dark:hover:bg-white/[0.1]',
                  )}
                >
                  <Icon className={cn('h-4 w-4 shrink-0', active && 'text-primary dark:text-white')} aria-hidden />
                  {showDue && (
                    <span
                      aria-hidden
                      className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[9px] font-bold leading-none text-white shadow-sm"
                    >
                      {due > 99 ? '99+' : due}
                    </span>
                  )}
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">
                {showDue ? `${item.label} · ${due} due` : item.label}
              </TooltipContent>
            </Tooltip>
          )
        })}
      </nav>

      {/* Detached resume orb */}
      {resume && (
        <Tooltip delayDuration={200}>
          <TooltipTrigger asChild>
            <Link
              href={paths.lesson(resume.bookId, resume.id)}
              aria-label={`Continue ${resume.number} ${resume.title}`}
              className="btn-liquid-primary pointer-events-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.06] active:scale-[0.94] sm:h-11 sm:w-11"
            >
              <PlayCircle className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px]" aria-hidden />
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right">
            Continue {resume.number} {resume.title}
          </TooltipContent>
        </Tooltip>
      )}

      {/* Detached bottom utilities pill */}
      <div className="glass-rail site-header-bar pointer-events-auto mt-auto flex w-full shrink-0 flex-col items-center gap-1.5 rounded-full py-1.5 sm:py-2">
        {completedCount > 0 && (
          <Tooltip delayDuration={200}>
            <TooltipTrigger asChild>
              <span
                className="flex w-9 shrink-0 flex-col items-center justify-center gap-0.5 rounded-2xl bg-emerald-500/12 py-1 text-[10px] font-semibold leading-none text-emerald-700 dark:text-emerald-300 sm:w-10"
                aria-label={`${completedCount} lessons completed`}
              >
                <BookOpenCheck className="h-3.5 w-3.5" aria-hidden />
                <span className="tabular-nums">{completedCount}</span>
              </span>
            </TooltipTrigger>
            <TooltipContent side="right">{completedCount} lessons completed</TooltipContent>
          </Tooltip>
        )}
        <CommandPalette compact />
        <AccountChip />
        <ThemeToggle />
      </div>
    </aside>
  )
}

export function SiteFooter({ firstBookId = 'foundation-mathematics' }: { firstBookId?: string }) {
  return (
    <footer className="mt-auto px-3 pb-10 pt-12 sm:px-5 sm:pb-12">
      <div className="glass-card mx-auto w-full max-w-page rounded-[28px] px-5 py-7 sm:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.65_0.19_242)] via-[oklch(0.56_0.22_256)] to-[oklch(0.47_0.21_268)] text-white shadow-[inset_0_1px_0_0_oklch(1_0_0/0.55),0_4px_12px_-4px_oklch(0.54_0.22_256/0.5)]">
                <Library className="h-3.5 w-3.5" aria-hidden />
              </span>
              <span className="font-reading text-base font-bold tracking-tight">
                LockIn <span className="font-normal text-muted-foreground">Library</span>
              </span>
            </div>
            <p className="mt-3 max-w-md text-xs leading-5 text-muted-foreground">
              A growing digital library of complete textbooks — from absolute zero to
              research level — written to teach understanding, not memorisation.
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs text-muted-foreground"
          >
            <Link href={paths.home()} className="font-medium hover:text-foreground hover:underline">
              Academic Library
            </Link>
            <Link href="/builder" className="font-medium hover:text-foreground hover:underline">
              Custom Book Builder
            </Link>
            <Link href="/my-books" className="font-medium hover:text-foreground hover:underline">
              My Custom Books
            </Link>
            <Link href="/revision" className="font-medium hover:text-foreground hover:underline">
              Revision Hub
            </Link>
            <Link href="/practice" className="font-medium hover:text-foreground hover:underline">
              Practice
            </Link>
            <Link href="/focus" className="font-medium hover:text-foreground hover:underline">
              Focus — to-do & pomodoro
            </Link>
            <Link
              href={paths.glossary(firstBookId)}
              className="font-medium hover:text-foreground hover:underline"
            >
              Glossary &amp; formulas
            </Link>
            <a
              href="https://github.com/Sachin0Amit/lock-in"
              className="font-medium hover:text-foreground hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              GitHub — Sachin0Amit/lock-in
            </a>
          </nav>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-foreground/10 pt-4 text-xs text-muted-foreground">
          <p>Books are TypeScript data · progress saved on this device.</p>
          <p className="hidden sm:flex sm:items-center sm:gap-1">
            Press <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold text-foreground">Ctrl</kbd>{' '}
            <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold text-foreground">K</kbd> to
            search the library
          </p>
        </div>
      </div>
    </footer>
  )
}

export function SiteShell({
  firstBookId,
  children,
}: {
  firstBookId?: string
  children: ReactNode
}) {
  const pathname = usePathname()
  const reading = isReadingRoute(pathname)

  return (
    <div
      className={cn(
        'flex min-h-screen flex-col',
        !reading && 'pl-[54px] sm:pl-[76px]',
      )}
    >
      <SiteHeader />
      <main className="min-w-0 flex-1">{children}</main>
      <SiteFooter firstBookId={firstBookId} />
    </div>
  )
}
