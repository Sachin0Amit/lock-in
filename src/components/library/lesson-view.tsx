'use client'

/**
 * The lesson reader — a distraction-free, typeset-textbook reading pane.
 * Upgraded: shareable URL, "On this page" scrollspy, reading progress bar,
 * prerequisite awareness, keyboard shortcuts, quiz scoring, sources,
 * revision-ledger sync (completion feeds the spaced-repetition schedule
 * and the reader shows the next revision date).
 *
 * Keyboard: ← / → previous & next lesson · B bookmark · C mark complete ·
 * Ctrl+S sticky note at the pointer.
 */
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock3,
  ExternalLink,
  ListTree,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  Sun,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { lessonHeadings, paths, type LessonRef, type NavLesson } from '@/data/library/derive'
import { BlockRenderer } from './blocks'
import { RichText } from './math'
import { OnThisPage } from './on-this-page'
import { useProgress } from './progress-store'
import { ReadingProgress } from './reading-progress'
import { HighlighterLayer, HighlightsPanel } from './highlight-layer'
import { StickyLayer, StickyPanel } from './sticky-layer'
import { useLedgerSync } from '@/components/revision/use-ledger-sync'
import { formatDate } from '@/components/revision/mastery-bits'
import type { EntryView } from '@/lib/revision/types'

interface Props {
  ref_: LessonRef
  /** prev/next lessons in the library's global reading order (server-computed) */
  prev?: NavLesson | null
  next?: NavLesson | null
  /** prerequisite lessons that exist in the library (server-computed) */
  prereqs?: NavLesson[]
}

export function LessonView({ ref_, prev = null, next = null, prereqs = [] }: Props) {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const { book, chapter, lesson, words, readMins } = ref_
  const headings = lessonHeadings(lesson)
  /* the reading pane — the highlighter's whole world: selection palette,
   * painted marks and the jump-to target all operate inside this root */
  const bodyRef = useRef<HTMLDivElement>(null)

  const completed = useProgress((s) => !!s.completed[lesson.id])
  const bookmarks = useProgress((s) => s.bookmarks)
  const bookmarked = !!bookmarks[lesson.id]
  const completedMap = useProgress((s) => s.completed)
  const fontScale = useProgress((s) => s.fontScale)
  const toggleCompleted = useProgress((s) => s.toggleCompleted)
  const toggleBookmark = useProgress((s) => s.toggleBookmark)
  const setLastLesson = useProgress((s) => s.setLastLesson)
  const stepFont = useProgress((s) => s.stepFont)
  const { mark, syncLessonComplete } = useLedgerSync()
  const [ledgerEntry, setLedgerEntry] = useState<EntryView | null>(null)

  useEffect(() => {
    setLastLesson(lesson.id)
  }, [lesson.id, setLastLesson])

  /* the lesson's ledger entry (schedule + passes) — open to everyone */
  useEffect(() => {
    let cancelled = false
    void (async () => {
      const res = await fetch(`/api/revision/entry?scope=lesson&refId=${encodeURIComponent(lesson.id)}`, {
        cache: 'no-store',
      }).catch(() => null)
      if (!res || !res.ok || cancelled) return
      const data = (await res.json().catch(() => null)) as { entry?: EntryView | null } | null
      if (!cancelled) setLedgerEntry(data?.entry ?? null)
    })()
    return () => {
      cancelled = true
    }
  }, [lesson.id])

  /* one handler for the completion toggle: device-local store + the study
   * ledger (works without an account) */
  const handleToggleCompleted = () => {
    const next = !completed
    toggleCompleted(lesson.id)
    setLedgerEntry(null)
    if (next) {
      void syncLessonComplete(lesson.id, true).then((results) => {
        const r = results?.[0]
        if (r?.ok && r.entry) setLedgerEntry(r.entry)
      })
    } else {
      void syncLessonComplete(lesson.id, false)
    }
  }

  /* Keyboard navigation: ←/→ lessons, B bookmark, C complete. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as EventTarget | null
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [cmdk-root], [role="dialog"]')
      )
        return
      const k = e.key.toLowerCase()
      if (e.key === 'ArrowLeft' && prev) {
        e.preventDefault()
        router.push(paths.lesson(prev.bookId, prev.lessonId))
      } else if (e.key === 'ArrowRight' && next) {
        e.preventDefault()
        router.push(paths.lesson(next.bookId, next.lessonId))
      } else if (k === 'b') {
        e.preventDefault()
        toggleBookmark(lesson.id)
      } else if (k === 'c') {
        e.preventDefault()
        handleToggleCompleted()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lesson.id, next, prev, router, toggleBookmark, handleToggleCompleted])

  const prereqsDone = prereqs.filter((p) => completedMap[p.lessonId])
  const prereqsTodo = prereqs.length - prereqsDone.length

  const hasToc = headings.length >= 2

  const sideNavBar = (
    <nav
      aria-label="Reader quick actions"
      className="glass-bar flex shrink-0 flex-row items-center gap-0.5 rounded-full px-2 py-1 lg:w-11 lg:flex-col lg:gap-1 lg:px-1 lg:py-2"
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <Button asChild variant="ghost" size="icon" className="h-8 w-8 rounded-full">
            <Link href={paths.book(book.id)} aria-label={`Back to ${book.title}`}>
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Back to {book.title}</TooltipContent>
      </Tooltip>

      <span className="mx-0.5 h-5 w-px bg-foreground/15 lg:mx-0 lg:my-0.5 lg:h-px lg:w-5" aria-hidden />

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-full"
            onClick={() => stepFont(1)}
            aria-label="Larger text"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Larger text</TooltipContent>
      </Tooltip>
      <span className="select-none text-[9px] font-semibold tabular-nums text-muted-foreground">
        {Math.round(fontScale * 100)}%
      </span>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-full"
            onClick={() => stepFont(-1)}
            aria-label="Smaller text"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Smaller text</TooltipContent>
      </Tooltip>

      <span className="mx-0.5 h-5 w-px bg-foreground/15 lg:mx-0 lg:my-0.5 lg:h-px lg:w-5" aria-hidden />

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={() => toggleBookmark(lesson.id)}
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
          >
            {bookmarked ? (
              <BookmarkCheck className="h-4 w-4 text-primary" aria-hidden />
            ) : (
              <Bookmark className="h-4 w-4" aria-hidden />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">{bookmarked ? 'Remove bookmark (B)' : 'Bookmark (B)'}</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={handleToggleCompleted}
            aria-label={completed ? 'Mark lesson incomplete' : 'Mark lesson complete'}
          >
            {completed ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
            ) : (
              <Circle className="h-4 w-4" aria-hidden />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">{completed ? 'Completed (C)' : 'Mark complete (C)'}</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle dark mode"
          >
            <Sun className="hidden h-3.5 w-3.5 dark:block" aria-hidden />
            <Moon className="h-3.5 w-3.5 dark:hidden" aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Toggle theme</TooltipContent>
      </Tooltip>
    </nav>
  )

  return (
    <div className="relative w-full pb-12 pt-2 sm:pt-3">
      <ReadingProgress />

      {/* Mobile always-visible compact action bar (no prose overlap) */}
      <div className="sticky top-2 z-40 mb-2 flex justify-center px-2 lg:hidden">{sideNavBar}</div>

      <div
        className={`grid w-full grid-cols-1 gap-3 px-2 sm:px-3 ${
          hasToc ? 'lg:grid-cols-[minmax(0,1fr)_272px]' : 'lg:grid-cols-[minmax(0,1fr)_44px]'
        }`}
      >
        <article className="reading-sheet mx-auto min-h-[calc(100vh-1.5rem)] w-full max-w-[84rem] lg:px-14 xl:px-16">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="glass-pill mb-6 inline-flex max-w-full flex-wrap items-center gap-1.5 px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <Link href={paths.home()} className="hover:text-foreground hover:underline">
              Library
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href={paths.book(book.id)} className="hover:text-foreground hover:underline">
              {book.title}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-foreground/80">
              Chapter {chapter.number}: {chapter.title}
            </span>
          </nav>

          {/* Lesson header — chapter-opener family */}
          <header className="mb-8 border-t-[1.5px] border-[var(--book-green)] pt-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--book-green-ink)] sm:text-sm">
              Lesson {lesson.number}
            </p>
            <h1 className="font-reading text-3xl font-bold leading-tight tracking-tight text-[var(--book-green-ink)] sm:text-4xl">
              {lesson.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" aria-hidden /> {readMins} min read
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ListTree className="h-3.5 w-3.5" aria-hidden /> {words.toLocaleString()} words
              </span>
            </div>
            {lesson.concepts.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {lesson.concepts.map((c) => (
                  <Badge
                    key={c}
                    variant="outline"
                    className="h-auto whitespace-normal rounded-full border-[var(--book-sage-line)] bg-[var(--book-sage)] px-2.5 py-0.5 text-left text-[12px] font-medium leading-relaxed text-[var(--book-green-ink)]"
                  >
                    {c}
                  </Badge>
                ))}
              </div>
            )}

            {/* Prerequisites */}
            {prereqs.length > 0 && (
              <div className="mt-5 rounded-2xl border border-border bg-muted/35 px-5 py-4">
                <p className="mb-2 text-sm font-semibold">Before this lesson</p>
                <div className="flex flex-wrap items-center gap-2">
                  {prereqs.map((p) => {
                    const done = !!completedMap[p.lessonId]
                    return (
                      <Link
                        key={p.lessonId}
                        href={paths.lesson(p.bookId, p.lessonId)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          done
                            ? 'border-emerald-500/50 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border-border bg-card text-foreground/80 hover:border-primary/50'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                        ) : (
                          <Circle className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                        )}
                        {p.number} {p.title}
                      </Link>
                    )
                  })}
                </div>
                {prereqsTodo > 0 && (
                  <p className="mt-2.5 text-xs leading-5 text-muted-foreground">
                    You have not marked {prereqsTodo} prerequisite lesson
                    {prereqsTodo === 1 ? '' : 's'} complete — skim it first if any step below feels
                    unexplained. Links above jump straight there.
                  </p>
                )}
              </div>
            )}

            {lesson.objectives && (
              <div className="mt-5 rounded-2xl border border-[var(--book-sage-line)] bg-[var(--book-sage)] px-5 py-4">
                <p className="mb-1.5 text-sm font-semibold text-[var(--book-green-ink)]">
                  By the end of this lesson you will be able to
                </p>
                <ul className="list-inside list-disc space-y-0.5 text-sm leading-6 text-foreground/90">
                  {/* RichText so $...$ inline math in an objective typesets
                      instead of leaking raw LaTeX into the objectives box. */}
                  {lesson.objectives.map((o, i) => (
                    <li key={i}>
                      <RichText text={o} host={`obj${i}`} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </header>

          <Separator className="mb-8" />

          {/* Reading pane — font size driven by persisted scale; every prose
              string inside renders as a highlight anchor host, so the
              multi-colour highlighter can paint any text a reader selects
              (owner directive 2026-11-11); the pane also hosts the box
              highlighter's translucent overlay — armed by nothing but the
              gesture itself: hold Ctrl (⌘) and drag to lay a rectangle over
              anything, prose/figures/images alike (owner directive
              2026-12-06, superseding the 2026-12-05 corner-pill toggle it
              removed with the same breath), a committed box DRAGS to move
              (the 2026-12-04 follow-up) and resizes by its corner/edge
              handles (the 2026-12-05 follow-up) */}
          <div
            ref={bodyRef}
            className="lesson-body font-reading"
            style={{ ['--fs' as string]: String(fontScale) }}
          >
            <BlockRenderer blocks={lesson.blocks} lessonId={lesson.id} />
          </div>

          {/* highlighter overlays — the selection palette and the
              existing-mark popover (fixed-position, viewport-anchored) */}
          <HighlighterLayer lessonId={lesson.id} rootRef={bodyRef} />

          {/* sticky notes — Ctrl+S drops an annotation card at the
              pointer: rich text, pasted/dropped images, drag-to-move,
              corner-grip resize, device-local persistence (owner
              directive 2026-12-12) */}
          <StickyLayer lessonId={lesson.id} rootRef={bodyRef} />

          {/* Sources */}
          {lesson.sources && lesson.sources.length > 0 && (
            <aside className="glass-subtle mt-10 rounded-2xl border-dashed px-5 py-4">
              <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
                <ExternalLink className="h-4 w-4 text-primary" aria-hidden /> Sources consulted for
                this lesson
              </p>
              <ul className="space-y-1 text-sm leading-6 text-muted-foreground">
                {lesson.sources.map((s) => (
                  <li key={s} className="font-mono text-xs">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Source keys resolve in <span className="font-mono">docs/project/SOURCE_LOG.md</span>.
              </p>
            </aside>
          )}

          <Separator className="my-10" />

          {/* Lesson footer: highlights, sticky notes, bookmark, completion, font scale */}
          <footer className="space-y-6">
            <HighlightsPanel lessonId={lesson.id} rootRef={bodyRef} />
            <StickyPanel lessonId={lesson.id} rootRef={bodyRef} />
            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={handleToggleCompleted}
                variant={completed ? 'secondary' : 'default'}
                className="gap-2"
              >
                {completed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
                    Completed — tap to undo
                  </>
                ) : (
                  <>
                    <BookOpenCheck className="h-4 w-4" aria-hidden />
                    Mark lesson complete
                  </>
                )}
              </Button>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button onClick={() => toggleBookmark(lesson.id)} variant="outline" className="gap-2">
                    {bookmarked ? (
                      <BookmarkCheck className="h-4 w-4 text-primary" aria-hidden />
                    ) : (
                      <Bookmark className="h-4 w-4" aria-hidden />
                    )}
                    {bookmarked ? 'Bookmarked' : 'Bookmark'}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Saved on this device · shortcut: B</TooltipContent>
              </Tooltip>
              <div className="glass-well ml-auto flex items-center gap-0.5 rounded-full p-0.5">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => stepFont(-1)}
                  aria-label="Smaller text"
                >
                  <Minus className="h-3.5 w-3.5" />
                </Button>
                <span className="w-12 text-center text-xs tabular-nums text-muted-foreground">
                  {Math.round(fontScale * 100)}%
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => stepFont(1)}
                  aria-label="Larger text"
                >
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            {/* revision schedule line — the ledger's promise for this lesson */}
            {ledgerEntry && (
              <p className="glass-subtle flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border-primary/25 bg-primary/[0.06] px-4 py-2.5 text-xs text-muted-foreground">
                <RotateCcw className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                <span>
                  Revision pass <span className="font-semibold text-foreground/80">{ledgerEntry.passes}</span> ·
                  next revision{' '}
                  <span className="font-semibold text-foreground/80">
                    {formatDate(ledgerEntry.dueAt)}
                  </span>{' '}
                  (mastery {ledgerEntry.mastery}/100)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    void mark({ scope: 'lesson', refId: lesson.id }, 'revise', {
                      quality: 4,
                      kind: 'revision',
                    }).then((results) => {
                      const r = results?.[0]
                      if (r?.ok && r.entry) setLedgerEntry(r.entry)
                    })
                  }}
                  className="glass-control ml-auto shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold text-foreground/85"
                >
                  Log revision now
                </button>
              </p>
            )}

            <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold">←</kbd>
                <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold">→</kbd>
                previous / next lesson
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold">B</kbd>
                bookmark
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold">C</kbd>
                complete
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold">Ctrl</kbd>
                + drag — box highlighter
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold">Ctrl</kbd>
                + <kbd className="glass-well rounded-md px-1.5 py-0.5 font-sans font-semibold">S</kbd>
                sticky note at the pointer
              </span>
            </p>

            <nav className="grid gap-3 sm:grid-cols-2" aria-label="Lesson navigation">
              {prev ? (
                <Link
                  href={paths.lesson(prev.bookId, prev.lessonId)}
                  className="glass-card glass-lift group flex items-center gap-3 rounded-2xl p-4 text-left"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted-foreground">Previous</span>
                    <span className="block font-medium leading-snug">
                      {prev.number} {prev.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
              {next ? (
                <Link
                  href={paths.lesson(next.bookId, next.lessonId)}
                  className="glass-card glass-lift group flex items-center justify-end gap-3 rounded-2xl p-4 text-right"
                >
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted-foreground">Next</span>
                    <span className="block font-medium leading-snug">
                      {next.number} {next.title}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
                </Link>
              ) : (
                <Link
                  href={paths.book(book.id)}
                  className="glass-card glass-lift group flex items-center justify-end gap-3 rounded-2xl border-dashed p-4 text-right"
                >
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted-foreground">End of written lessons</span>
                    <span className="block font-medium leading-snug">Back to the table of contents</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
                </Link>
              )}
            </nav>
          </footer>
        </article>

        {/* Permanent vertical action bar directly LEFT of the small chapter TOC box */}
        <aside className="hidden lg:block">
          <div className="sticky top-3 flex items-start justify-end gap-2">
            {sideNavBar}
            {hasToc && (
              <OnThisPage
                headings={headings}
                label={`Ch. ${chapter.number} · ${lesson.number}`}
                className="min-w-0 flex-1"
              />
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
