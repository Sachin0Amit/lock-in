'use client'

/**
 * Site chrome — header (logo, primary nav, command palette, lessons-done
 * badge, revision due chip, account chip, theme) and footer, shared by every
 * routed page. Lives in the root layout.
 *
 * No sign-in anywhere in the UX: Library, Builder, My Books and the
 * Revision Hub all work without an account. The account chip only appears
 * for a live signed-in session (cross-device continuity); guests get a
 * clean bar.
 */
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { BookOpenCheck, BookPlus, BookMarked, BrainCircuit, Library, LogOut, Menu, Moon, Sun, Target, Timer } from 'lucide-react'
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
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { CommandPalette } from './command-palette'
import { useProgress } from './progress-store'
import { useAuth } from '@/components/builder/auth-store'
import { RevisionDueChip } from '@/components/revision/due-chip'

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

/**
 * Primary navigation — symbols first. Between md and lg the bar shows the
 * four feature symbols only (full name on hover via tooltip and as the
 * accessible label); from lg up each symbol is paired with its compact name.
 * The route you are on stays highlighted.
 */
function PrimaryNav() {
  const pathname = usePathname()
  return (
    <nav
      aria-label="Primary"
      className="glass-bar site-header-bar hidden shrink-0 items-center gap-0.5 rounded-full p-1 md:flex"
    >
      {NAV_ITEMS.map((item) => {
        const active = isNavItemActive(item.href, pathname)
        const Icon = item.icon
        return (
          <Tooltip key={item.href} delayDuration={250}>
            <TooltipTrigger asChild>
              <Link
                href={item.href}
                aria-label={item.label}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.95]',
                  active
                    ? 'glass-thumb text-foreground'
                    : 'text-foreground/75 hover:bg-black/[0.04] hover:text-foreground dark:text-foreground/80 dark:hover:bg-white/[0.09]',
                )}
              >
                <Icon className={cn('h-4 w-4 shrink-0', active && 'text-primary')} aria-hidden />
                <span className="hidden lg:inline">{item.short}</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="bottom">{item.label}</TooltipContent>
          </Tooltip>
        )
      })}
    </nav>
  )
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <Button
      variant="outline"
      size="icon"
      className="glass-interactive lg-orb-lens rounded-full"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden />
      <Moon className="h-4 w-4 dark:hidden" aria-hidden />
    </Button>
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
          className="flex h-9 w-9 items-center justify-center rounded-full border bg-card text-xs font-semibold tracking-wide transition-colors hover:border-primary/50"
        >
          {initials}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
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

export function SiteHeader() {
  const completedCount = Object.keys(useProgress((s) => s.completed)).length
  const load = useAuth((s) => s.load)

  useEffect(() => {
    void load()
  }, [load])

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-3.5">
      <div className="mx-auto flex w-full max-w-page items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2">
          <Link
            href={paths.home()}
            className="glass-pill site-header-bar glass-interactive flex h-11 shrink-0 items-center gap-2.5 p-1.5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.015] active:scale-[0.96] lg:pl-1.5 lg:pr-3.5"
            aria-label="LockIn Library home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[oklch(0.65_0.19_242)] via-[oklch(0.56_0.22_256)] to-[oklch(0.47_0.21_268)] text-white shadow-[inset_0_1px_0_0_oklch(1_0_0/0.6),0_6px_14px_-4px_oklch(0.54_0.22_256/0.55)]">
              <Library className="h-4 w-4" aria-hidden />
            </span>
            <span className="hidden font-reading text-base font-bold tracking-tight lg:block">
              LockIn <span className="font-normal text-muted-foreground">Library</span>
            </span>
          </Link>

          {/* Mobile navigation pill */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="lg-orb-lens h-11 w-11 rounded-full md:hidden" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-60 md:hidden">
              {NAV_ITEMS.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link href={item.href} className="cursor-pointer">
                    <item.icon className="h-4 w-4" aria-hidden /> {item.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <PrimaryNav />

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="sm:w-44">
            <CommandPalette />
          </div>
          <RevisionDueChip />
          {completedCount > 0 && (
            <span
              className="glass-pill hidden items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 sm:inline-flex"
              title={`${completedCount} lessons completed`}
            >
              <BookOpenCheck className="h-3.5 w-3.5" aria-hidden />
              <span className="tabular-nums">{completedCount}</span>
              <span className="sr-only">lessons completed</span>
            </span>
          )}
          <AccountChip />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export function SiteFooter({ firstBookId = 'foundation-mathematics' }: { firstBookId?: string }) {
  const pathname = usePathname()
  const dockHidden =
    pathname === '/' ||
    pathname.includes('/lesson/') ||
    pathname.includes('/revise') ||
    pathname.startsWith('/reader/')

  return (
    <footer className={cn('mt-auto px-3 pt-12 sm:px-5', dockHidden ? 'pb-10 sm:pb-12' : 'pb-24 sm:pb-24')}>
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
