'use client'

/**
 * Book page v3 — arrangement overhaul:
 *  - breadcrumb (Library / discipline / book)
 *  - hero: cover + meta + compact stat strip + progress + actions
 *  - TOC: per-chapter written counters, "Next up" lesson highlighted,
 *    quiz best scores shown on completed lessons, tighter rows
 *  - revision: on-the-go "Mark studied" per chapter AND per section
 *    (1.1, 1.2, …) with live mastery / passes / due state from the study
 *    ledger — open to everyone, no account needed — plus a per-book
 *    revision summary button
 */
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Award,
  BookOpenCheck,
  BrainCircuit,
  ChevronRight,
  CircleDashed,
  Clock3,
  FileText,
  PlayCircle,
  Layers,
  ScrollText,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  bookLessons,
  bookStats,
  disciplineOf,
  paths,
  type Book,
  type BookStats,
  type CoverBook,
} from '@/data/library/derive'
import { coverArtUrl } from '@/data/library/covers'
import { StatusBadge } from './bits'
import { useProgress } from './progress-store'
import { QuickMarkChapter, QuickMarkLesson } from '@/components/revision/quick-mark'
import { fetchOverview, markStudy } from '@/lib/revision/client-api'
import type { EntryView } from '@/lib/revision/types'

/** chapter keys whose device-local guest marks were already moved into the ledger */
const migratedChapterKeys = new Set<string>()

/**
 * BookCover — the AI-generated text-free cover art (owner directive
 * 2026-11-11: "wire the cover image") with the title / subtitle / level /
 * discipline overlaid as CSS typography (the art carries no text by design,
 * so AI-rendered titles can never be wrong). Books without generated art
 * fall back to the classic accent-gradient cover — same geometry, same text
 * hierarchy, so both branches sit comfortably side by side on the shelves.
 */
export function BookCover({ book, large = false }: { book: CoverBook; large?: boolean }) {
  const discipline = disciplineOf(book)
  const art = coverArtUrl(book.id)

  /* Typography overlay — a per-variant text budget keeps every cover
   * composed rather than clipped: the small (card) thumbnail carries the
   * eyebrow + title only; the large (book page) cover shows the full
   * hierarchy, each line clamped so no subtitle can ever overflow the
   * fixed 3:4 art box. Engineering full-shelf pass (2026-11-16): the
   * large title's budget is longest-word aware — titles whose longest
   * single word exceeds 12 characters (Thermodynamics, Electromagnetic,
   * Manufacturing…) step down a size so the word never breaks mid-word
   * in the ~150px-wide cover text column (the VLM catch of this pass). */
  const longestWord = Math.max(
    1,
    ...book.title.split(/[\s\u2013\u2014/-]+/).map((w) => w.length),
  )
  const largeTitleSize = longestWord > 12 ? 'text-[1.22rem]' : 'text-[1.55rem]'
  const typeBlock = (
    <div className="flex flex-col justify-between gap-1.5">
      <div className="min-w-0">
        {large && (
          <p className="truncate font-semibold uppercase leading-normal tracking-[0.16em] text-[11px]">
            {discipline.title}
          </p>
        )}
        <p
          className={`font-reading font-bold leading-[1.14] break-words ${
            large ? `line-clamp-2 ${largeTitleSize}` : 'line-clamp-3 text-[0.82rem]'
          }`}
        >
          {book.title}
        </p>
        {book.subtitle && large && (
          <p className="mt-1 line-clamp-2 max-w-[95%] break-words text-[11px] leading-[1.25]">
            {book.subtitle}
          </p>
        )}
      </div>
      {large && (
        <span className="max-w-full truncate rounded-sm bg-white/15 px-1.5 py-[1px] text-[9px] font-medium leading-normal [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">
          {book.level}
        </span>
      )}
    </div>
  )

  if (art) {
    return (
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-[10px] bg-card shadow-[0_2px_6px_oklch(0_0_0/0.14),0_12px_26px_-8px_oklch(0_0_0/0.28)] ring-1 ring-black/10 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 dark:ring-white/15 dark:shadow-[0_4px_10px_oklch(0_0_0/0.5),0_16px_32px_-10px_oklch(0_0_0/0.75)] ${
          large ? '' : 'max-w-[220px]'
        }`}
        aria-hidden
      >
        <Image
          src={art}
          alt=""
          fill
          sizes={large ? '(min-width: 640px) 208px, 192px' : '96px, 120px'}
          className="object-cover"
        />
        {/* legibility scrim — deeper at the base where the type sits */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15" />
        {/* physical hardcover binding: left spine crease + right page sheen */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/32 via-white/14 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/35" />
        {/* thin accent frame ties the art to the book's own palette */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[10px]"
          style={{ boxShadow: `inset 0 0 0 1px ${book.accent[0]}55, inset 0 -3px 0 ${book.accent[0]}` }}
        />
        <div
          className={`relative flex h-full flex-col justify-between ${large ? 'p-5' : 'p-2.5'} text-white`}
        >
          <span
            className={`truncate font-semibold uppercase leading-normal tracking-[0.1em] text-white/85 [text-shadow:0_1px_2px_rgba(0,0,0,0.5)] ${
              large ? 'text-[11px]' : 'text-[7px]'
            }`}
          >
            {discipline.title}
          </span>
          {typeBlock}
        </div>
      </div>
    )
  }

  /* gradient fallback — the pre-art cover, unchanged */
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-lg text-white shadow-md ${
        large ? 'aspect-[3/4] w-full max-w-[220px] p-5' : 'aspect-[3/4] w-full p-3.5'
      }`}
      style={{ background: `linear-gradient(150deg, ${book.accent[0]} 0%, ${book.accent[1]} 100%)` }}
      aria-hidden
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-black/10" />
      <span className={`font-semibold uppercase tracking-widest opacity-90 ${large ? 'text-[11px]' : 'text-[9px]'}`}>
        {discipline.title}
      </span>
      <div>
        <p className={`font-reading font-bold leading-tight ${large ? 'text-xl' : 'text-sm'}`}>
          {book.title}
        </p>
        {book.subtitle && (
          <p className={`mt-1 leading-snug opacity-85 ${large ? 'text-xs' : 'text-[10px]'}`}>
            {book.subtitle}
          </p>
        )}
      </div>
      <span className={`opacity-80 ${large ? 'text-[10px]' : 'text-[8px]'}`}>{book.level}</span>
    </div>
  )
}

interface Props {
  book: Book
  /** precomputed stats from the content database (packer-computed, honest
   * term/formula counts). Falls back to the pure derivation when absent. */
  stats?: BookStats
}

export function BookView({ book, stats: statsProp }: Props) {
  const discipline = disciplineOf(book)
  const lessons = bookLessons(book)
  const stats = statsProp ?? bookStats(book)
  const completedMap = useProgress((s) => s.completed)
  const quizBest = useProgress((s) => s.quizBest)
  const [chapterEntries, setChapterEntries] = useState<Map<string, EntryView>>(new Map())
  const [lessonEntries, setLessonEntries] = useState<Map<string, EntryView>>(new Map())
  const [revTick, setRevTick] = useState(0)

  /* ledger state for this book's chapters and sections — open to everyone,
   * no account needed */
  useEffect(() => {
    let cancelled = false
    void (async () => {
      const o = await fetchOverview()
      if (cancelled) return
      const chapters: Map<string, EntryView> = o
        ? new Map(o.entries.filter((e) => e.scope === 'chapter').map((e) => [e.refId, e]))
        : new Map()
      const lessons: Map<string, EntryView> = o
        ? new Map(o.entries.filter((e) => e.scope === 'lesson').map((e) => [e.refId, e]))
        : new Map()

      /* one-time migration: chapters marked while signed out (device-local
       * store) move up into the server ledger so the schedule sees them */
      const locals = useProgress.getState().chapterStudied
      const pending = book.chapters
        .map((c) => `${book.id}:${c.number}`)
        .filter((key) => locals[key] && !chapters.has(key) && !migratedChapterKeys.has(key))
      if (pending.length > 0) {
        for (const key of pending) migratedChapterKeys.add(key)
        const results = await markStudy({
          items: pending.map((refId) => ({ scope: 'chapter', refId })),
          action: 'study',
          kind: 'chapter-mark',
        }).catch(() => null)
        if (results && !cancelled) {
          for (const r of results) {
            if (r.ok && r.entry && r.entry.scope === 'chapter') chapters.set(r.entry.refId, r.entry)
          }
        }
      }

      if (!cancelled) {
        setChapterEntries(chapters)
        setLessonEntries(lessons)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [book, revTick])

  const myChapterEntries = book.chapters
    .map((c) => chapterEntries.get(`${book.id}:${c.number}`))
    .filter((e): e is EntryView => !!e)
  /* due sections count only when their chapter is not itself tracked —
   * the hub queue's orphan rule, so the badge never double-counts */
  const myLessonEntries = book.chapters
    .flatMap((c) => c.lessons.map((l) => lessonEntries.get(l.id)))
    .filter((e): e is EntryView => !!e)
  const dueInBook =
    myChapterEntries.filter(
      (e) => e.overdueDays > 0 || new Date(e.dueAt).getTime() <= Date.now(),
    ).length +
    myLessonEntries.filter(
      (e) =>
        !chapterEntries.has(`${e.bookId}:${e.chapterNumber}`) &&
        (e.overdueDays > 0 || new Date(e.dueAt).getTime() <= Date.now()),
    ).length

  const completed = lessons.filter((l) => completedMap[l.lesson.id]).length
  const lastLessonId = useProgress((s) => s.lastLessonId)
  /* resume-in-this-book: the book's own lesson list answers it — no global
   * registry lookup needed client-side */
  const resumeLesson = lastLessonId
    ? lessons.find((l) => l.lesson.id === lastLessonId)
    : undefined

  const percent = lessons.length ? Math.round((completed / lessons.length) * 100) : 0
  /* first written-but-not-completed lesson → the natural next read */
  const nextUp = lessons.find((l) => !completedMap[l.lesson.id])?.lesson.id
  /* the lesson the primary button should open */
  const startLesson = resumeLesson?.lesson ?? lessons.find((l) => l.lesson.id === nextUp)?.lesson
  const startLabel = resumeLesson
    ? `Continue — ${resumeLesson.lesson.number}`
    : completed > 0 && startLesson
      ? `Next — ${startLesson.number}`
      : 'Start chapter 1'

  const metaItems = [
    { icon: BookOpenCheck, text: `${stats.written} written` },
    { icon: CircleDashed, text: `${stats.planned} planned` },
    { icon: FileText, text: `${stats.words.toLocaleString()} words` },
    { icon: Clock3, text: `${stats.readMins} min` },
  ]

  return (
    <div className="mx-auto w-full max-w-page px-4 pb-16 pt-8 sm:px-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="glass-pill mb-6 inline-flex flex-wrap items-center gap-1.5 px-3.5 py-1 text-xs font-medium text-muted-foreground"
      >
        <Link href={paths.home()} className="hover:text-foreground hover:underline">
          Library
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span>{discipline.title}</span>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground/80">{book.title}</span>
      </nav>

      {/* Hero */}
      <section className="flex flex-col gap-8 sm:flex-row sm:gap-10">
        <div className="mx-auto w-48 shrink-0 sm:mx-0 sm:w-52">
          <BookCover book={book} large />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-reading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {book.title}
          </h1>
          {book.subtitle && (
            <p className="mt-1.5 font-reading text-lg text-muted-foreground">{book.subtitle}</p>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <StatusBadge status={book.status} />
            <Badge variant="secondary" className="font-normal whitespace-normal text-left hyphens-auto max-w-full">{book.level}</Badge>
          </div>
          <p className="mt-4 leading-7 text-foreground/90">{book.description}</p>

          {/* compact meta strip */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {metaItems.map((m) => (
              <span key={m.text} className="inline-flex items-center gap-1.5">
                <m.icon className="h-4 w-4" aria-hidden /> {m.text}
              </span>
            ))}
          </div>

          {lessons.length > 0 && (
            <div className="mt-5">
              <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                <span>Your progress</span>
                <span className="tabular-nums">
                  {completed}/{lessons.length} lessons · {percent}%
                </span>
              </div>
              <Progress value={percent} className="h-2" aria-label="Reading progress" />
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {startLesson && (
              <Button asChild className="gap-2">
                <Link href={paths.lesson(book.id, startLesson.id)}>
                  <PlayCircle className="h-4 w-4" aria-hidden />
                  {startLabel}
                </Link>
              </Button>
            )}
            {stats.terms > 0 && (
              <Button asChild variant="outline" className="gap-2">
                <Link href={paths.revise(book.id)}>
                  <Layers className="h-4 w-4" aria-hidden />
                  Revise {stats.terms} terms
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" className="gap-2">
              <Link href={paths.glossary(book.id)}>
                <ScrollText className="h-4 w-4" aria-hidden />
                Glossary &amp; formulas
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link href="/revision">
                <BrainCircuit className="h-4 w-4" aria-hidden />
                Revision Hub
                {dueInBook > 0 && (
                  <span className="ml-1 inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 tabular-nums dark:text-rose-300">
                    {dueInBook} due
                  </span>
                )}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Separator className="my-9" />

      {/* Table of contents */}
      <section aria-label="Table of contents">
        <h2 className="mb-5 font-reading text-xl font-bold">Table of contents</h2>
        <div className="space-y-8">
          {book.chapters.map((ch) => {
            const chLessons = lessons.filter((l) => l.chapter.number === ch.number)
            const plannedCount = ch.plannedLessons?.length ?? 0
            const chDone = chLessons.filter((l) => completedMap[l.lesson.id]).length
            return (
              <div key={ch.number} className="glass-card overflow-hidden rounded-[24px]" id={`ch-${ch.number}`}>
                <div className="flex flex-wrap items-start gap-4 border-b border-border/50 bg-foreground/[0.02] px-5 py-4">
                  <span className="font-reading text-2xl font-bold text-primary/80 tabular-nums">
                    {String(ch.number).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-reading text-lg font-semibold leading-snug">{ch.title}</h3>
                      <StatusBadge status={ch.status} />
                    </div>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{ch.summary}</p>
                    <div className="mt-2">
                      <QuickMarkChapter
                        chapterKey={`${book.id}:${ch.number}`}
                        entry={chapterEntries.get(`${book.id}:${ch.number}`)}
                        onChanged={() => setRevTick((t) => t + 1)}
                      />
                    </div>
                  </div>
                  <Badge variant="secondary" className="mt-1 shrink-0 font-normal tabular-nums">
                    {chLessons.length > 0
                      ? `${chDone}/${chLessons.length} done`
                      : `${plannedCount} planned`}
                  </Badge>
                </div>
                <ul className="divide-y divide-border/70">
                  {chLessons.map(({ lesson, readMins }) => {
                    const done = !!completedMap[lesson.id]
                    const isNext = lesson.id === nextUp
                    const best = quizBest[lesson.id]
                    return (
                      <li key={lesson.id}>
                        <div
                          className={`flex w-full items-center gap-1 transition-colors hover:bg-accent/50 ${
                            isNext ? 'bg-primary/[0.06] dark:bg-primary/[0.1]' : ''
                          }`}
                        >
                          <Link
                            href={paths.lesson(book.id, lesson.id)}
                            className="flex min-w-0 flex-1 items-center gap-3 py-3 pl-5 pr-2 text-left"
                          >
                          {done ? (
                            <BookOpenCheck
                              className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                              aria-hidden
                            />
                          ) : (
                            <span
                              className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                                isNext ? 'border-primary' : 'border-muted-foreground/40'
                              }`}
                              aria-hidden
                            />
                          )}
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block leading-snug ${
                                done ? 'text-muted-foreground' : 'font-medium'
                              }`}
                            >
                              <span className="mr-1.5 text-primary">{lesson.number}</span>
                              {lesson.title}
                            </span>
                          </span>
                          {best && (
                            <span
                              className="glass-pill hidden shrink-0 items-center gap-1 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground tabular-nums sm:inline-flex"
                              title={`Best quiz score: ${best.best}/${best.total}`}
                            >
                              <Award className="h-3 w-3 text-amber-600 dark:text-amber-400" aria-hidden />
                              {best.best}/{best.total}
                            </span>
                          )}
                          {isNext && (
                            <span className="glass-pill hidden shrink-0 items-center gap-1 border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary sm:inline-flex">
                              <Sparkles className="h-3 w-3" aria-hidden />
                              Next up
                            </span>
                          )}
                          </Link>
                          <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5 py-1.5 pl-2 pr-5">
                            <QuickMarkLesson
                              lessonId={lesson.id}
                              number={lesson.number}
                              entry={lessonEntries.get(lesson.id)}
                              onChanged={() => setRevTick((t) => t + 1)}
                            />
                            <span className="shrink-0 text-xs text-muted-foreground">{readMins} min</span>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                  {ch.plannedLessons?.map((title, i) => (
                    <li key={title} className="flex items-center gap-3 px-5 py-3 opacity-60">
                      <CircleDashed className="h-4 w-4 shrink-0" aria-hidden />
                      <span className="flex-1 leading-snug text-muted-foreground">
                        <span className="mr-1.5">{ch.number}.{chLessons.length + i + 1}</span>
                        {title}
                      </span>
                      <Badge variant="secondary" className="shrink-0 font-normal">
                        Planned
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
