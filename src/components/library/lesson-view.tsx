'use client'

/**
 * The lesson reader — a distraction-free, typeset-textbook reading pane.
 * Upgraded: shareable URL, "On this page" scrollspy, reading progress bar,
 * prerequisite awareness, keyboard shortcuts, quiz scoring, sources,
 * revision-ledger sync (completion feeds the spaced-repetition schedule
 * and the reader shows the next revision date).
 *
 * Keyboard: ← / → previous & next lesson · B bookmark · C mark complete.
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
  Plus,
  RotateCcw,
  SquareDashed,
} from 'lucide-react'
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
  /* the Box-highlighter draw mode (owner directive 2026-12-05, replacing
   * the triple-tap-and-drag of 2026-12-04): ON and a plain drag anywhere
   * in the reading pane frames a translucent box over anything */
  const [boxMode, setBoxMode] = useState(false)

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

  return (
    <div className="relative w-full pb-16 pt-6">
      <ReadingProgress />
      <div className="mx-auto grid w-full max-w-page grid-cols-1 gap-10 px-4 sm:px-6 xl:grid-cols-[minmax(0,1fr)_230px]">
        <article className="mx-auto w-full max-w-reading">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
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

          {/* Lesson header — Cengage chapter-opener family (green ink) */}
          <header className="mb-8 border-t-2 border-[var(--book-green)] pt-4">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--book-green-ink)]">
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
                    className="h-auto whitespace-normal rounded-lg border-[var(--book-sage-line)] bg-[var(--book-sage)]/60 font-normal text-[var(--book-green-ink)] text-left leading-relaxed"
                  >
                    {c}
                  </Badge>
                ))}
              </div>
            )}

            {/* Prerequisites */}
            {prereqs.length > 0 && (
              <div className="mt-5 rounded-lg border px-5 py-4">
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
              <div className="mt-5 rounded-lg border border-[var(--book-sage-line)] bg-[var(--book-sage)] px-5 py-4">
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

          {/* the Box-highlighter toggle (owner directive 2026-12-05) — a
              MODE, not a gesture: switch it on and a plain press-drag
              frames a translucent box over anything in the reading pane
              (prose, figures, images). Sticky so the switch is always in
              reach while reading; Escape turns it off too. The SAME switch
              also lives in the reading pane's right-click context menu
              (owner directive 2026-12-06) — right where the cursor is. */}
          <div className="sticky top-16 z-30 mb-4 flex justify-end">
            <button
              type="button"
              onClick={() => setBoxMode((v) => !v)}
              aria-pressed={boxMode}
              title="Box-drawing mode — or right-click the lesson for the same switch"
              className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium shadow-sm backdrop-blur transition-colors ${
                boxMode
                  ? 'border-primary/60 bg-primary/10 text-primary'
                  : 'bg-background/90 text-muted-foreground hover:border-primary/50 hover:text-foreground'
              }`}
            >
              <SquareDashed className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {boxMode
                ? 'Drawing on — drag on the lesson · Esc to finish'
                : 'Box highlighter'}
              <span className="sr-only">
                {' '}— switches the box-highlighter drawing mode{' '}
                {boxMode ? 'off' : 'on'}; the same switch is also in the
                lesson's right-click menu
              </span>
            </button>
          </div>

          {/* Reading pane — font size driven by persisted scale; every prose
              string inside renders as a highlight anchor host, so the
              multi-colour highlighter can paint any text a reader selects
              (owner directive 2026-11-11); the pane also hosts the box
              highlighter's translucent overlay — armed by the Box highlighter
              toggle above OR the pane's right-click context menu (owner
              directive 2026-12-06), a plain drag lays a rectangle over
              anything, prose/figures/images alike (owner directive
              2026-12-05), a committed box DRAGS to move (the 2026-12-04
              follow-up) and resizes by its corner/edge handles (the
              2026-12-05 follow-up) */}
          <div
            ref={bodyRef}
            className="lesson-body font-reading"
            style={{ ['--fs' as string]: String(fontScale) }}
          >
            <BlockRenderer blocks={lesson.blocks} lessonId={lesson.id} />
          </div>

          {/* highlighter overlays — the selection palette and the
              existing-mark popover (fixed-position, viewport-anchored) */}
          <HighlighterLayer
            lessonId={lesson.id}
            rootRef={bodyRef}
            boxMode={boxMode}
            onBoxModeChange={setBoxMode}
          />

          {/* Sources */}
          {lesson.sources && lesson.sources.length > 0 && (
            <aside className="mt-10 rounded-lg border border-dashed px-5 py-4">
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

          {/* Lesson footer: highlights, bookmark, completion, font scale */}
          <footer className="space-y-6">
            <HighlightsPanel lessonId={lesson.id} rootRef={bodyRef} />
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
              <div className="ml-auto flex items-center gap-1 rounded-md border p-0.5">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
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
                  className="h-8 w-8"
                  onClick={() => stepFont(1)}
                  aria-label="Larger text"
                >
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            {/* revision schedule line — the ledger's promise for this lesson */}
            {ledgerEntry && (
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg border border-primary/25 bg-primary/[0.06] px-4 py-2.5 text-xs text-muted-foreground">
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
                  className="ml-auto shrink-0 rounded-md border bg-background px-2.5 py-1 text-[11px] font-semibold text-foreground/80 transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  Log revision now
                </button>
              </p>
            )}

            <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-sans font-semibold">←</kbd>
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-sans font-semibold">→</kbd>
                previous / next lesson
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-sans font-semibold">B</kbd>
                bookmark
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="rounded border bg-muted px-1.5 py-0.5 font-sans font-semibold">C</kbd>
                complete
              </span>
            </p>

            <nav className="grid gap-3 sm:grid-cols-2" aria-label="Lesson navigation">
              {prev ? (
                <Link
                  href={paths.lesson(prev.bookId, prev.lessonId)}
                  className="group flex items-center gap-3 rounded-lg border p-4 text-left transition-colors hover:border-primary/50 hover:bg-accent/50"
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
                  className="group flex items-center justify-end gap-3 rounded-lg border p-4 text-right transition-colors hover:border-primary/50 hover:bg-accent/50"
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
                  className="group flex items-center justify-end gap-3 rounded-lg border border-dashed p-4 text-right transition-colors hover:border-primary/50 hover:bg-accent/50"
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

        {/* Scrollspy TOC */}
        <aside className="order-first xl:order-last">
          <OnThisPage headings={headings} />
        </aside>
      </div>
    </div>
  )
}
