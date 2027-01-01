'use client'

/**
 * Library home v3 — arrangement overhaul:
 *  - two-column hero (message + living book-shelf visual, paper texture)
 *  - one inline stat strip instead of four stat boxes
 *  - "Your desk" condensed to a light strip of stat tiles + bookmark chips
 *  - shelves with count badges and refined book cards
 *  - roadmap: only the not-yet-live shelves, as compact chips
 *
 * Data: everything renders from the `snapshot` prop the server page
 * builds out of the packed content database (book cards + precomputed
 * stats + written-lesson stubs). No registry import — the home bundle
 * carries zero lesson content.
 */
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  BookOpenCheck,
  Bookmark,
  CircleDashed,
  FileText,
  Library,
  PlayCircle,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { paths, type LessonStub, type LibrarySnapshot, type ShelfBook } from '@/data/library/derive'
import { BookCover } from './book-view'
import { DISCIPLINE_ICONS, StatusBadge } from './bits'
import { useProgress } from './progress-store'
import { RevisionBanner } from '@/components/revision/revision-banner'

/* ---------------------------------------------------------------- */
/* Hero — the living shelf visual                                     */
/* ---------------------------------------------------------------- */

const GHOST_HEIGHTS = [196, 172, 204, 182, 200, 176, 188]

function ShelfVisual({ snapshot }: { snapshot: LibrarySnapshot }) {
  const liveBooks = snapshot.books
  const planned = snapshot.disciplines.filter(
    (d) => !snapshot.books.some((b) => b.discipline === d.id),
  )

  return (
    <div
      aria-hidden
      className="glass-card relative hidden select-none self-center overflow-hidden rounded-[28px] p-6 lg:block"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,oklch(0.89_0.075_232/0.48),transparent_56%),radial-gradient(circle_at_84%_88%,oklch(0.92_0.065_66/0.4),transparent_52%)] dark:bg-[radial-gradient(circle_at_18%_14%,oklch(0.32_0.08_245/0.32),transparent_56%),radial-gradient(circle_at_84%_88%,oklch(0.3_0.06_188/0.26),transparent_52%)]" />
      <div className="paper-dots pointer-events-none absolute inset-0 opacity-65" />
      <div className="relative flex h-[236px] items-end justify-center gap-2.5">
        {/* live spines — real covers, front of the shelf */}
        {liveBooks.slice(0, 3).map((b) => (
          <div
            key={b.id}
            className="relative flex h-[212px] w-[42px] items-center justify-center overflow-hidden rounded-[6px] shadow-[inset_1px_0_0_oklch(1_0_0/0.35),inset_-2px_0_4px_oklch(0_0_0/0.22),0_10px_22px_-6px_oklch(0_0_0/0.38)]"
            style={{ background: `linear-gradient(165deg, ${b.accent[0]}, ${b.accent[1]})` }}
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-white/25 to-transparent" />
            <span className="spine-label relative whitespace-nowrap px-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] text-white/95 [text-shadow:0_1px_2px_rgba(0,0,0,0.28)]">
              {b.title}
            </span>
            <span className="absolute inset-x-1.5 top-2 h-[2px] rounded-full bg-white/30" />
            <span className="absolute inset-x-1.5 bottom-2 h-[2px] rounded-full bg-white/22" />
          </div>
        ))}
        <div className="mx-1 h-[204px] w-px bg-border" aria-hidden />
        {/* ghost spines — shelves still to be filled */}
        {planned.slice(0, 5).map((d, i) => (
          <div
            key={d.id}
            className={`glass-subtle flex items-center justify-center rounded-[8px] border-dashed border-muted-foreground/45 ${
              i === 3 ? 'h-[182px] w-[32px] rotate-[7deg] translate-y-[3px]' : ''
            }`}
            style={
              i === 3
                ? undefined
                : { height: `${GHOST_HEIGHTS[i % GHOST_HEIGHTS.length]}px`, width: '32px' }
            }
          >
            <span className="spine-label whitespace-nowrap px-0.5 text-[10px] font-medium uppercase text-muted-foreground dark:text-foreground/75">
              {d.title}
            </span>
          </div>
        ))}
      </div>
      {/* the shelf itself */}
      <div className="relative mt-3.5 h-2.5 rounded-full bg-gradient-to-r from-[oklch(0.62_0.16_244/0.55)] via-[oklch(0.56_0.22_256/0.92)] to-[oklch(0.62_0.14_210/0.55)] shadow-[inset_0_1px_0_oklch(1_0_0/0.55),0_6px_16px_-3px_oklch(0.54_0.22_256/0.45)]" />
      <p className="glass-pill relative mx-auto mt-3.5 w-fit px-3 py-1 text-center text-[11px] leading-4 text-muted-foreground">
        One shelf is live — {planned.length} more being written, one chapter at a time.
      </p>
    </div>
  )
}

function Hero({ snapshot }: { snapshot: LibrarySnapshot }) {
  const stats = snapshot.stats
  const lastLessonId = useProgress((s) => s.lastLessonId)
  const resume = lastLessonId ? snapshot.lessons.find((l) => l.id === lastLessonId) : undefined
  const start = snapshot.lessons[0]
  const target = resume ?? start

  const statItems = [
    { label: 'Disciplines', value: stats.disciplines.toLocaleString() },
    { label: 'Books', value: stats.books.toLocaleString() },
    { label: 'Lessons written', value: stats.written.toLocaleString() },
    { label: 'Words authored', value: stats.words.toLocaleString() },
  ]

  return (
    <section className="relative pt-8 sm:pt-12">
      <div className="paper-dots pointer-events-none absolute inset-0 -z-10 opacity-45" />
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <div className="glass-pill mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-foreground/75">
            <Library className="h-3.5 w-3.5 text-primary" aria-hidden />
            A growing digital library · built one chapter at a time
          </div>
          <h1 className="font-reading text-4xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-[3.35rem]">
            Every subject,
            <br />
            <span className="bg-gradient-to-r from-[oklch(0.46_0.22_258)] via-[oklch(0.54_0.21_246)] to-[oklch(0.46_0.16_210)] bg-clip-text text-transparent dark:from-[oklch(0.84_0.14_235)] dark:via-[oklch(0.75_0.175_248)] dark:to-[oklch(0.78_0.13_202)]">
              from absolute zero to mastery.
            </span>
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
            Complete digital textbooks with derivations, figures, worked examples and graded
            exercises — written to be understood from a standing start, broad enough for
            competitive examinations, honest enough for university study.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {target ? (
              <Button asChild size="lg" className="h-11 gap-2 px-6">
                <Link href={paths.lesson(target.bookId, target.id)}>
                  <PlayCircle className="h-4.5 w-4.5" aria-hidden />
                  {resume ? `Continue — ${resume.number}` : 'Start reading'}
                </Link>
              </Button>
            ) : (
              <Button asChild size="lg" className="h-11 gap-2 px-6">
                <a href="#shelves">
                  <PlayCircle className="h-4.5 w-4.5" aria-hidden />
                  Start reading
                </a>
              </Button>
            )}
            <Button asChild variant="outline" size="lg" className="h-11 gap-2 px-6">
              <a href="#shelves">
                Browse the shelves
                <ArrowDown className="h-4 w-4" aria-hidden />
              </a>
            </Button>
          </div>
        </div>
        <ShelfVisual snapshot={snapshot} />
      </div>

      {/* sculpted crystal KPI strip */}
      <dl className="glass-card mt-8 grid grid-cols-2 divide-y divide-foreground/[0.07] overflow-hidden rounded-[24px] sm:mt-10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {statItems.map((s) => (
          <div key={s.label} className="px-5 py-4 sm:px-6">
            <dd className="font-reading text-2xl font-bold tabular-nums leading-none tracking-tight sm:text-[1.7rem]">
              {s.value}
            </dd>
            <dt className="mt-1.5 text-xs font-medium text-muted-foreground">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}

/* ---------------------------------------------------------------- */
/* Reader dashboard — "Your desk" (only once reading has begun)       */
/* ---------------------------------------------------------------- */

function YourDesk({ snapshot }: { snapshot: LibrarySnapshot }) {
  const completed = useProgress((s) => s.completed)
  const bookmarks = useProgress((s) => s.bookmarks)
  const knownTerms = useProgress((s) => s.knownTerms)
  const lastLessonId = useProgress((s) => s.lastLessonId)

  const completedCount = Object.keys(completed).length
  const masteredCount = Object.keys(knownTerms).length
  const bookmarkList = Object.keys(bookmarks)
    .map((id) => snapshot.lessons.find((l) => l.id === id))
    .filter((l): l is LessonStub => !!l)
  const resume = lastLessonId ? snapshot.lessons.find((l) => l.id === lastLessonId) : undefined
  const wordsRead = snapshot.lessons
    .filter((l) => completed[l.id])
    .reduce((n, l) => n + l.words, 0)

  if (completedCount === 0 && bookmarkList.length === 0 && !resume) return null

  const tiles = [
    {
      label: 'Lessons completed',
      value: completedCount,
      icon: BookOpenCheck,
      chip: 'bg-emerald-500/14 text-emerald-700 border-emerald-500/25 dark:bg-emerald-500/18 dark:text-emerald-300',
    },
    {
      label: 'Words read',
      value: wordsRead.toLocaleString(),
      icon: FileText,
      chip: 'bg-sky-500/14 text-sky-700 border-sky-500/25 dark:bg-sky-500/18 dark:text-sky-300',
    },
    {
      label: 'Terms mastered',
      value: masteredCount,
      icon: Library,
      chip: 'bg-indigo-500/14 text-indigo-700 border-indigo-500/25 dark:bg-indigo-500/18 dark:text-indigo-300',
    },
    {
      label: 'Bookmarks',
      value: bookmarkList.length,
      icon: Bookmark,
      chip: 'bg-amber-500/14 text-amber-700 border-amber-500/25 dark:bg-amber-500/18 dark:text-amber-300',
    },
  ]

  return (
    <section className="glass-card mt-10 rounded-[28px] p-5 sm:mt-12 sm:p-6" aria-label="Your desk">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-reading text-lg font-bold">Your desk</h2>
        {resume && (
          <Link
            href={paths.lesson(resume.bookId, resume.id)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Resume {resume.number} {resume.title}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {tiles.map((t) => {
          const Icon = t.icon
          return (
            <div key={t.label} className="glass-subtle rounded-2xl px-4 py-3">
              <dd className="flex items-center gap-2.5 font-reading text-lg font-bold tabular-nums">
                <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border ${t.chip}`}>
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                </span>
                {t.value}
              </dd>
              <dt className="mt-1 text-xs text-muted-foreground">{t.label}</dt>
            </div>
          )
        })}
      </div>

      {bookmarkList.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-foreground/10 pt-4">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Bookmark className="h-3.5 w-3.5" aria-hidden /> Bookmarked
          </span>
          {bookmarkList.slice(0, 6).map((l) => (
            <Link
              key={l.id}
              href={paths.lesson(l.bookId, l.id)}
              className="glass-pill glass-interactive inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium"
            >
              <span className="text-primary">{l.number}</span>
              <span className="max-w-[180px] truncate">{l.title}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

/* ---------------------------------------------------------------- */
/* Book card                                                          */
/* ---------------------------------------------------------------- */

function BookCard({ book, lessons }: { book: ShelfBook; lessons: LessonStub[] }) {
  const stats = book.stats
  const completedMap = useProgress((s) => s.completed)
  const writtenLessons = lessons
  const completed = writtenLessons.filter((l) => completedMap[l.id]).length
  const percent = writtenLessons.length ? Math.round((completed / writtenLessons.length) * 100) : 0

  return (
    <Link
      href={paths.book(book.id)}
      className="glass-card glass-lift group relative flex w-full gap-5 overflow-hidden rounded-[26px] p-4 text-left sm:p-5"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 rounded-full opacity-22 transition-opacity duration-300 group-hover:opacity-40 dark:opacity-26 dark:group-hover:opacity-42"
        style={{ background: `radial-gradient(circle, ${book.accent[0]} 0%, transparent 72%)` }}
      />
      <div className="relative w-24 shrink-0 self-start transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:scale-[1.03]">
        <BookCover book={book} />
      </div>
      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-reading text-lg font-bold leading-snug group-hover:text-primary">
            {book.title}
          </h3>
          <StatusBadge status={book.status} />
        </div>
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {book.subtitle ?? book.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <BookOpenCheck className="h-3.5 w-3.5" aria-hidden /> {stats.written} written
          </span>
          <span className="inline-flex items-center gap-1">
            <CircleDashed className="h-3.5 w-3.5" aria-hidden /> {stats.planned} planned
          </span>
          <span className="inline-flex items-center gap-1">
            <FileText className="h-3.5 w-3.5" aria-hidden /> {stats.words.toLocaleString()} words
          </span>
        </div>
        {writtenLessons.length > 0 && (
          <div className="mt-2.5">
            <Progress value={percent} className="h-1.5" aria-label="Progress" />
          </div>
        )}
      </div>
    </Link>
  )
}

/* ---------------------------------------------------------------- */
/* Home                                                               */
/* ---------------------------------------------------------------- */

export function HomeView({ snapshot }: { snapshot: LibrarySnapshot }) {
  const shelvesWithBooks = snapshot.disciplines.filter((d) =>
    snapshot.books.some((b) => b.discipline === d.id),
  )
  const plannedShelves = snapshot.disciplines.filter(
    (d) => !snapshot.books.some((b) => b.discipline === d.id),
  )

  return (
    <div className="mx-auto w-full max-w-page px-4 pb-16 sm:px-6">
      <Hero snapshot={snapshot} />
      <RevisionBanner />
      <YourDesk snapshot={snapshot} />

      {/* Shelves with live books */}
      <section id="shelves" className="mt-14 space-y-10 scroll-mt-6">
        {shelvesWithBooks.map((d, si) => {
          const Icon = DISCIPLINE_ICONS[d.id]
          const books = snapshot.books.filter((b) => b.discipline === d.id)
          const immediate = si === 0 ? books.slice(0, 9) : books
          const deferred = si === 0 ? books.slice(9) : []
          const chunks: ShelfBook[][] = []
          for (let i = 0; i < deferred.length; i += 9) {
            chunks.push(deferred.slice(i, i + 9))
          }
          return (
            <div key={d.id} className={si > 0 ? 'cv-shelf' : undefined}>
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[oklch(0.65_0.19_242)] via-[oklch(0.56_0.22_256)] to-[oklch(0.47_0.21_268)] text-white shadow-[inset_0_1px_0_0_oklch(1_0_0/0.58),0_8px_18px_-6px_oklch(0.54_0.22_256/0.5)]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h2 className="font-reading text-xl font-bold">{d.title}</h2>
                    <p className="mt-0.5 max-w-2xl text-sm leading-6 text-muted-foreground">
                      {d.blurb}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="mt-1 shrink-0 font-normal">
                  {books.length} live
                </Badge>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {immediate.map((b) => (
                  <BookCard
                    key={b.id}
                    book={b}
                    lessons={snapshot.lessons.filter((l) => l.bookId === b.id)}
                  />
                ))}
              </div>
              {chunks.map((chunk, ci) => (
                <div
                  key={`${d.id}-chunk-${ci}`}
                  className="cv-shelf mt-1 -mx-2 grid gap-4 px-2 py-3 md:grid-cols-2 xl:grid-cols-3"
                >
                  {chunk.map((b) => (
                    <BookCard
                      key={b.id}
                      book={b}
                      lessons={snapshot.lessons.filter((l) => l.bookId === b.id)}
                    />
                  ))}
                </div>
              ))}
            </div>
          )
        })}
      </section>

      {/* Roadmap — shelves still to come */}
      {plannedShelves.length > 0 && (
        <section className="mt-14 border-t pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-reading text-xl font-bold">On the roadmap</h2>
            <p className="text-xs text-muted-foreground">
              {plannedShelves.length} shelves open as their books are written
            </p>
          </div>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {plannedShelves.map((d) => {
              const Icon = DISCIPLINE_ICONS[d.id]
              return (
                <div
                  key={d.id}
                  title={d.blurb}
                  className="glass-subtle glass-interactive flex items-center gap-3 rounded-2xl border-dashed px-3.5 py-2.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground/70" aria-hidden />
                  <span className="truncate text-sm font-medium">{d.title}</span>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
