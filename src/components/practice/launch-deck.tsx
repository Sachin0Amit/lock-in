'use client'

/**
 * Practice — the Launch Deck (owner chat directive 2026-11-30: "remove those
 * 4 [tabs] and make a single which have all those features integrated").
 *
 * ONE setup card that answers two questions and launches:
 *   1. WHAT — Weakest chapters · A book · Whole library · An exam syllabus
 *      (the exam scope carries the full census + the honest unit map: every
 *      syllabus unit matched to written library lessons, status chips, pool
 *      counts, covered units pre-selected).
 *   2. HOW  — Quick drill (untimed, one question at a time, instant
 *      feedback, honest self-marking) or Timed paper (the CBT runner):
 *      the real researched format (sections, marking, calculator, caveats)
 *      or your own composition (counts, duration, marking, difficulty
 *      band). Any scope pairs with any mode where it is honest — the
 *      library scope papers as the Library Sweep, weakest/book scopes are
 *      drill-only, and the new units-drill scopes a drill lesson-precise
 *      to the chosen syllabus units.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleSlash,
  GraduationCap,
  Layers,
  Library,
  Loader2,
  PlayCircle,
  Search,
  SlidersHorizontal,
  Sparkles,
  Timer,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DIFFICULTY_BANDS } from '@/lib/practice/engine'
import { startDrillPaper, startExamPaper } from '@/lib/practice/client-api'
import { composeKey } from '@/data/exams/composed'
import { EXAM_PRESETS, examGroupLabel } from '@/data/exams/presets'
import type {
  ComposeExamView,
  ComposeUnitView,
  DifficultyBand,
  ExamPresetView,
  PaperMeta,
  PracticeQuestion,
  ReadinessResponse,
} from '@/lib/practice/types'

export interface DeckExamLaunch {
  preset: ExamPresetView
  paper: PracticeQuestion[]
  meta: PaperMeta
  /** the sitting was just cleared for a fresh start */
  fresh: boolean
}
export interface DeckDrillLaunch {
  paper: PracticeQuestion[]
  meta: PaperMeta
}

type Scope = 'weakest' | 'book' | 'library' | 'exam'
type Mode = 'drill' | 'paper'

const STATUS_LABEL: Record<ComposeUnitView['status'], string> = {
  exact: 'covered',
  equivalent: 'covered',
  partial: 'partly covered',
  not_available: 'not written yet',
}

const STATUS_CLS: Record<ComposeUnitView['status'], string> = {
  exact: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  equivalent: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  partial: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  not_available: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
}

const COUNTS = [5, 10, 20] as const

interface Props {
  readiness: ReadinessResponse | null
  /** /practice?book=<id> deep link (Progress-tab recommendations) */
  deepBook: string | null
  onExamLaunch: (l: DeckExamLaunch) => void
  onDrillLaunch: (l: DeckDrillLaunch) => void
}

export function LaunchDeck({ readiness, deepBook, onExamLaunch, onDrillLaunch }: Props) {
  const [exams, setExams] = useState<ComposeExamView[] | null>(null)
  const [scope, setScope] = useState<Scope>(() => (deepBook ? 'book' : 'weakest'))
  const [bookId, setBookId] = useState<string>(() => deepBook ?? '')
  const [examId, setExamId] = useState<string | null>(null)
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [mode, setMode] = useState<Mode>('drill')
  const [format, setFormat] = useState<'real' | 'custom'>('real')
  const [count, setCount] = useState<number>(10)
  const [mcq, setMcq] = useState(20)
  const [numeric, setNumeric] = useState(0)
  const [durationMins, setDurationMins] = useState(45)
  const [marks, setMarks] = useState(4)
  const [negative, setNegative] = useState(1)
  const [band, setBand] = useState<DifficultyBand>('standard')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [expandedUnit, setExpandedUnit] = useState<number | null>(null)

  const books = readiness?.books ?? []

  /* the compose overview (exam census + unit map) — the deck is its only consumer */
  useEffect(() => {
    let cancelled = false
    void (async () => {
      const res = await fetch('/api/practice/compose', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
      if (cancelled || !res) {
        if (!cancelled) setExams([])
        return
      }
      const data = res as { exams: ComposeExamView[] }
      setExams(data.exams)
      /* first exam with covered units pre-selected — the natural start */
      const first = data.exams.find((e) => e.coveredUnits > 0) ?? data.exams[0]
      if (first) {
        setExamId(first.id)
        setSelected(new Set(first.units.filter((u) => u.covered).map((u) => u.index)))
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  /* keep a valid book selected as readiness loads / deep link settles */
  useEffect(() => {
    if (books.length === 0) return
    setBookId((b) => (b && books.some((x) => x.bookId === b) ? b : books[0]!.bookId))
  }, [books])

  const exam = useMemo(() => exams?.find((e) => e.id === examId) ?? null, [exams, examId])

  /* every registry format preset of the selected exam (some exams have two,
   * e.g. AMC 12 + AIME share the amc-aime-usamo registry entry) */
  const presetsOfExam = useMemo(
    () => (examId ? EXAM_PRESETS.filter((p) => p.registryId === examId) : []),
    [examId],
  )
  const [presetKey, setPresetKey] = useState<string>('')
  useEffect(() => {
    setPresetKey(presetsOfExam[0]?.key ?? '')
  }, [presetsOfExam])

  const presetView = useMemo(
    () => readiness?.presets.find((p) => p.key === presetKey) ?? null,
    [readiness, presetKey],
  )
  const presetReady = useMemo(
    () => readiness?.exams.find((e) => e.presetKey === presetKey) ?? null,
    [readiness, presetKey],
  )
  const sweepView = useMemo(
    () => readiness?.presets.find((p) => p.key === 'library-sweep') ?? null,
    [readiness],
  )

  const filtered = useMemo(() => {
    if (!exams) return []
    const q = query.trim().toLowerCase()
    if (!q) return exams
    return exams.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.region.toLowerCase().includes(q) ||
        e.units.some((u) => u.label.toLowerCase().includes(q)),
    )
  }, [exams, query])

  const pickExam = useCallback((id: string) => {
    setExamId(id)
    setError(null)
    setExpandedUnit(null)
  }, [])

  /* selecting an exam selects its covered units by default */
  useEffect(() => {
    if (!exam) return
    setSelected(new Set(exam.units.filter((u) => u.covered).map((u) => u.index)))
  }, [exam])

  /* weakest/book scopes have no honest exam format — fall back to drill */
  useEffect(() => {
    if ((scope === 'weakest' || scope === 'book') && mode === 'paper') setMode('drill')
  }, [scope, mode])

  const toggleUnit = (index: number) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const selectedUnits = useMemo(
    () => (exam ? exam.units.filter((u) => selected.has(u.index)) : []),
    [exam, selected],
  )
  const selectedPool = useMemo(
    () => selectedUnits.reduce((n, u) => n + u.poolCount, 0),
    [selectedUnits],
  )
  const numericPool = useMemo(() => Math.round(selectedPool * 0.35), [selectedPool])

  const pickScope = (s: Scope) => {
    setScope(s)
    setError(null)
  }

  const paperModeAvailable = scope === 'library' || scope === 'exam'

  const summary = useMemo(() => {
    if (mode === 'drill') {
      if (scope === 'weakest') return `Drill · ${count} questions · your weakest chapters`
      if (scope === 'book') {
        const b = books.find((x) => x.bookId === bookId)
        return `Drill · ${count} questions · ${b ? b.title : 'one book'}`
      }
      if (scope === 'library') return `Drill · ${count} questions · whole library`
      return `Drill · ${count} questions · ${selected.size} selected unit${selected.size === 1 ? '' : 's'}`
    }
    if (scope === 'library') return 'Library Sweep · 20 questions · 30 min · +1 / no negative'
    if (format === 'real') {
      return presetView
        ? `Real format · ${presetView.name} · ${presetView.questionCount} questions · ${presetView.durationMins} min`
        : ''
    }
    return `My format · ${mcq + numeric} questions · ${durationMins} min · +${marks}${
      negative > 0 ? ` / −${negative}` : ' / no negative'
    }`
  }, [mode, scope, count, books, bookId, selected.size, format, presetView, mcq, numeric, durationMins, marks, negative])

  const launch = useCallback(async () => {
    setError(null)
    /* honest client-side guards (the server re-validates everything).
     * NOTE: real-format papers scope to the PRESET's researched chapter
     * map — they never depend on unit selection (most registry exams map
     * 0 units through the fine matcher while their preset chapters are
     * written); My-format papers and unit drills DO need selected units. */
    if (scope === 'book' && !bookId) {
      setError('Pick a book first.')
      return
    }
    const needsUnits =
      scope === 'exam' && (mode === 'drill' || (mode === 'paper' && format === 'custom'))
    if (needsUnits && selected.size === 0) {
      setError('Select at least one syllabus unit first — unwritten units cannot be selected alone.')
      return
    }
    if (mode === 'paper' && scope === 'exam' && format === 'custom' && mcq + numeric < 5) {
      setError('A paper needs at least 5 questions.')
      return
    }
    if (mode === 'paper' && scope === 'exam' && format === 'real' && !presetKey) {
      setError('No researched format exists for this exam yet — compose your own format instead.')
      return
    }
    setBusy(true)
    if (mode === 'drill') {
      const res =
        scope === 'weakest'
          ? await startDrillPaper({ focus: 'auto', count })
          : scope === 'book'
            ? await startDrillPaper({ focus: 'book', bookId, count })
            : scope === 'library'
              ? await startDrillPaper({ focus: 'library', count })
              : await startDrillPaper({
                  focus: 'units',
                  examId: examId ?? undefined,
                  unitIdx: [...selected].sort((a, b) => a - b),
                  count,
                })
      setBusy(false)
      if (!res || res.paper.length === 0) {
        setError(
          res === null
            ? 'Could not build the practice set — check your connection and retry.'
            : 'Not enough questions in this scope yet — try again after more lessons are written.',
        )
        return
      }
      onDrillLaunch({ paper: res.paper, meta: res.meta })
      return
    }
    const key =
      scope === 'library'
        ? 'library-sweep'
        : format === 'real'
          ? presetKey
          : composeKey({
              examId: examId ?? '',
              unitIdx: [...selected].sort((a, b) => a - b),
              mcq,
              numeric,
              durationMins,
              marks,
              negative,
            })
    const res = await startExamPaper(key, band)
    setBusy(false)
    if (!res || res.paper.length === 0 || !res.preset) {
      setError(
        res === null
          ? 'Could not generate the paper — check your connection and retry.'
          : 'Not enough questions in this scope yet — add more units or try again after more lessons are written.',
      )
      return
    }
    onExamLaunch({ preset: res.preset, paper: res.paper, meta: res.meta, fresh: true })
  }, [
    scope,
    bookId,
    selected,
    mode,
    format,
    mcq,
    numeric,
    count,
    examId,
    presetKey,
    band,
    durationMins,
    marks,
    negative,
    onDrillLaunch,
    onExamLaunch,
  ])

  const startLabel =
    mode === 'drill'
      ? 'Start drill'
      : scope === 'exam' && format === 'custom'
        ? 'Compose paper'
        : 'Start paper'

  return (
    <section aria-label="Build your practice" className="lg rounded-[1.25rem] p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <SlidersHorizontal className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Build your practice</h2>
          <p className="text-xs text-muted-foreground">
            Everything the old Compose, Mock exams and Drill tabs did — one scope, one mode, one
            button.
          </p>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mb-5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300"
        >
          {error}
        </p>
      )}

      {/* ---------- STEP 1 · what to practise ---------- */}
      <div aria-label="Practise what">
        <p className="mb-2 text-sm font-semibold">1 · Practise what?</p>
        <div role="radiogroup" aria-label="Practice scope" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <ScopeOption
            title="Weakest chapters"
            hint="Auto-picked from your study ledger — forgetting risk, overdue days, low mastery."
            icon={<Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />}
            selected={scope === 'weakest'}
            onClick={() => pickScope('weakest')}
          />
          <ScopeOption
            title="One book"
            hint="Mix questions from every written chapter of a chosen book."
            icon={<BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden />}
            selected={scope === 'book'}
            onClick={() => pickScope('book')}
          />
          <ScopeOption
            title="Whole library"
            hint="A balanced sweep across every written chapter — drill it, or paper it as the Library Sweep."
            icon={<Library className="h-3.5 w-3.5 text-primary" aria-hidden />}
            selected={scope === 'library'}
            onClick={() => pickScope('library')}
          />
          <ScopeOption
            title="An exam syllabus"
            hint="Any researched exam's units, matched honestly to your written library."
            icon={<GraduationCap className="h-3.5 w-3.5 text-primary" aria-hidden />}
            selected={scope === 'exam'}
            onClick={() => pickScope('exam')}
          />
        </div>

        {scope === 'book' && (
          <div className="mt-4 max-w-md">
            <label htmlFor="deck-book" className="mb-2 block text-sm font-semibold">
              Book
            </label>
            <select
              id="deck-book"
              value={bookId}
              onChange={(e) => setBookId(e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {books.map((b) => (
                <option key={b.bookId} value={b.bookId}>
                  {b.title} · {b.chaptersTotal} chapters
                </option>
              ))}
              {books.length === 0 && <option>Loading books…</option>}
            </select>
          </div>
        )}

        {scope === 'exam' && (
          <div className="mt-4 grid gap-5 lg:grid-cols-[300px_1fr]">
            {/* the exam census — searchable, grouped by family */}
            <section aria-label="Examination" className="min-w-0 rounded-xl border bg-muted/20 p-3">
              <div className="relative mb-2">
                <Search
                  className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search exams or units…"
                  className="h-9 pl-8"
                  aria-label="Search examinations"
                />
              </div>
              {exams === null ? (
                <div className="flex items-center gap-2 py-5 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Mapping syllabi…
                </div>
              ) : (
                <div className="max-h-80 space-y-3 overflow-y-auto pr-1 lg:max-h-[460px]">
                  {Object.entries(
                    filtered.reduce<Record<string, ComposeExamView[]>>((acc, e) => {
                      const g = examGroupLabel(e.category)
                      ;(acc[g] ??= []).push(e)
                      return acc
                    }, {}),
                  ).map(([group, list]) => (
                    <div key={group}>
                      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {group}
                      </p>
                      <ul className="space-y-1">
                        {list.map((e) => {
                          const r = readiness?.exams.find(
                            (x) => x.presetKey === EXAM_PRESETS.find((p) => p.registryId === e.id)?.key,
                          )
                          return (
                            <li key={e.id}>
                              <button
                                type="button"
                                onClick={() => pickExam(e.id)}
                                aria-pressed={examId === e.id}
                                className={`w-full rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
                                  examId === e.id
                                    ? 'border-primary/50 bg-primary/10'
                                    : 'border-transparent hover:bg-accent'
                                }`}
                              >
                                <span className="flex items-center justify-between gap-2">
                                  <span className="min-w-0 truncate text-sm font-medium">{e.name}</span>
                                  <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                                    {e.coveredUnits}/{e.units.length}
                                  </span>
                                </span>
                                {r && (
                                  <span className="mt-0.5 block text-[10px] text-muted-foreground">
                                    {r.readiness}% ready · {r.coverage}% covered
                                  </span>
                                )}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ))}
                  {filtered.length === 0 && (
                    <p className="py-4 text-sm text-muted-foreground">
                      No examination matches “{query}”.
                    </p>
                  )}
                </div>
              )}
            </section>

            {/* the honest unit map */}
            {exam ? (
              <section aria-label="Syllabus units" className="min-w-0 rounded-xl border bg-muted/20 p-3">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" aria-hidden />
                  <h3 className="font-reading text-sm font-bold">{exam.name} — syllabus units</h3>
                  <Badge variant="secondary" className="font-normal">
                    {exam.region}
                  </Badge>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {selected.size} selected ·{' '}
                    <span className="font-semibold tabular-nums text-foreground">{selectedPool}</span>{' '}
                    questions available
                  </span>
                </div>
                <ul className="max-h-80 space-y-1.5 overflow-y-auto pr-1">
                  {exam.units.map((u) => {
                    const on = selected.has(u.index)
                    const open = expandedUnit === u.index
                    return (
                      <li key={u.index} className="lg-thin rounded-xl">
                        <div className="flex items-center gap-2 px-3 py-2">
                          <input
                            type="checkbox"
                            checked={on}
                            onChange={() => toggleUnit(u.index)}
                            aria-label={`Include unit: ${u.label}`}
                            className="h-4 w-4 shrink-0 accent-[var(--primary)]"
                          />
                          <button
                            type="button"
                            onClick={() => setExpandedUnit(open ? null : u.index)}
                            aria-expanded={open}
                            className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
                          >
                            {open ? (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
                            )}
                            <span className="min-w-0 flex-1 truncate text-sm">{u.label}</span>
                          </button>
                          {u.lessons.length > 0 && (
                            <span className="hidden shrink-0 text-[11px] tabular-nums text-muted-foreground sm:inline">
                              {u.lessons.length} lesson{u.lessons.length === 1 ? '' : 's'}
                            </span>
                          )}
                          {u.poolCount > 0 && (
                            <span className="hidden shrink-0 text-[11px] tabular-nums text-muted-foreground md:inline">
                              {u.poolCount} q
                            </span>
                          )}
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${STATUS_CLS[u.status]}`}
                          >
                            {STATUS_LABEL[u.status]}
                          </span>
                        </div>
                        {open && (
                          <div className="border-t bg-muted/20 px-4 py-2.5">
                            {u.lessons.length === 0 ? (
                              <p className="flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
                                <CircleSlash className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                                No written lesson maps to this unit yet — it is tracked in the exam-gap
                                research backlog and contributes no questions.
                              </p>
                            ) : (
                              <ul className="space-y-1">
                                {u.lessons.map((l) => (
                                  <li
                                    key={l.recordId}
                                    className="flex flex-wrap items-baseline gap-x-2 text-xs"
                                  >
                                    <Library className="h-3 w-3 shrink-0 translate-y-0.5 text-muted-foreground" aria-hidden />
                                    <span className="font-medium">{l.lessonTitle}</span>
                                    <span className="text-muted-foreground">{l.location}</span>
                                    <span className="ml-auto tabular-nums text-muted-foreground">
                                      {Math.round(l.score * 100)}%
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-2 flex items-start gap-1.5 border-t pt-2 text-xs leading-5 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                  {exam.coveredUnits} of {exam.units.length} units have written library content
                  ({exam.poolTotal} questions across the exam) — the paper grows as the library does.
                </p>
              </section>
            ) : (
              <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
                {exams === null ? 'Mapping syllabi…' : 'Pick an examination.'}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ---------- STEP 2 · how to practise ---------- */}
      <div aria-label="Practise how" className="mt-6 border-t pt-5">
        <p className="mb-2 text-sm font-semibold">2 · Practise how?</p>
        <div role="radiogroup" aria-label="Practice mode" className="grid gap-2 sm:grid-cols-2">
          <ScopeOption
            title="Quick drill"
            hint="Untimed, one question at a time — MCQs grade instantly, exercises trust your honest self-marking."
            icon={<Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden />}
            selected={mode === 'drill'}
            onClick={() => setMode('drill')}
          />
          <ModeOptionPaper
            selected={mode === 'paper'}
            available={paperModeAvailable}
            onClick={() => paperModeAvailable && setMode('paper')}
          />
        </div>

        {mode === 'drill' ? (
          <div className="mt-4">
            <p className="mb-2 text-sm font-semibold">Questions</p>
            <div className="flex flex-wrap gap-2">
              {COUNTS.map((c) => (
                <Button
                  key={c}
                  variant={count === c ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCount(c)}
                  className="w-16 tabular-nums"
                >
                  {c}
                </Button>
              ))}
            </div>
            {scope === 'exam' && (
              <p className="mt-2 text-xs text-muted-foreground">
                Draws only from the {selected.size} selected unit{selected.size === 1 ? '' : 's'}&apos;
                lessons ({selectedPool} questions available).
              </p>
            )}
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {scope === 'library' && sweepView && (
              <FormatSummary view={sweepView} ready={readiness?.exams.find((e) => e.presetKey === 'library-sweep') ?? null} />
            )}

            {scope === 'exam' && (
              <>
                <div>
                  <p className="mb-2 text-sm font-semibold">Format</p>
                  <div
                    role="radiogroup"
                    aria-label="Paper format"
                    className="grid gap-2 sm:grid-cols-2"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={format === 'real'}
                      disabled={presetsOfExam.length === 0}
                      onClick={() => setFormat('real')}
                      className={`rounded-lg border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                        format === 'real'
                          ? 'border-primary bg-primary/[0.06]'
                          : 'border-border bg-card hover:border-primary/40'
                      }`}
                    >
                      <p className="flex items-center gap-1.5 text-sm font-semibold">
                        <GraduationCap className="h-3.5 w-3.5 text-primary" aria-hidden /> Real format
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {presetsOfExam.length === 0
                          ? 'No researched format for this exam yet — compose your own.'
                          : 'The researched sections, duration and marking of the real paper (approximate, labelled).'}
                      </p>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={format === 'custom'}
                      onClick={() => setFormat('custom')}
                      className={`rounded-lg border p-3 text-left transition-colors ${
                        format === 'custom'
                          ? 'border-primary bg-primary/[0.06]'
                          : 'border-border bg-card hover:border-primary/40'
                      }`}
                    >
                      <p className="flex items-center gap-1.5 text-sm font-semibold">
                        <SlidersHorizontal className="h-3.5 w-3.5 text-primary" aria-hidden /> My
                        format
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Your own composition from the selected units — counts, duration, marking,
                        difficulty band.
                      </p>
                    </button>
                  </div>
                </div>

                {/* multiple presets share one registry entry (AMC 12 + AIME) */}
                {format === 'real' && presetsOfExam.length > 1 && (
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Which paper">
                    {presetsOfExam.map((p) => (
                      <Button
                        key={p.key}
                        size="sm"
                        variant={presetKey === p.key ? 'default' : 'outline'}
                        onClick={() => setPresetKey(p.key)}
                        className="gap-1.5"
                      >
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden /> {p.name}
                      </Button>
                    ))}
                  </div>
                )}

                {format === 'real' && presetKey && presetView && (
                  <FormatSummary view={presetView} ready={presetReady} />
                )}

                {format === 'real' && presetKey && !presetView && (
                  <p className="text-sm text-muted-foreground">Loading the format…</p>
                )}

                {format === 'real' && (
                  <p className="text-xs leading-5 text-muted-foreground">
                    Real-format papers scope to the preset&apos;s researched chapter map — the unit
                    list above is the finer syllabus-unit ↔ lesson view and does not gate this
                    paper. Unit selection shapes My-format papers and unit drills.
                  </p>
                )}

                {format === 'custom' && (
                  <div className="rounded-xl border bg-muted/20 p-4">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <Label htmlFor="d-mcq" className="text-xs">
                          MCQ questions (5–60)
                        </Label>
                        <Input
                          id="d-mcq"
                          type="number"
                          min={5}
                          max={60}
                          value={mcq}
                          onChange={(e) => setMcq(Math.max(5, Math.min(60, Number(e.target.value) || 5)))}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="d-num" className="text-xs">
                          Numerical-value questions (0–20)
                        </Label>
                        <Input
                          id="d-num"
                          type="number"
                          min={0}
                          max={20}
                          value={numeric}
                          onChange={(e) => setNumeric(Math.max(0, Math.min(20, Number(e.target.value) || 0)))}
                          className="mt-1"
                        />
                        {numeric > 0 && (
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            ≈{numericPool} numeric-capable in selection (estimate)
                          </p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="d-mins" className="text-xs">
                          Duration (minutes, 5–240)
                        </Label>
                        <Input
                          id="d-mins"
                          type="number"
                          min={5}
                          max={240}
                          value={durationMins}
                          onChange={(e) =>
                            setDurationMins(Math.max(5, Math.min(240, Number(e.target.value) || 5)))
                          }
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="d-marks" className="text-xs">
                          Marks per correct (1–8)
                        </Label>
                        <Input
                          id="d-marks"
                          type="number"
                          min={1}
                          max={8}
                          value={marks}
                          onChange={(e) => setMarks(Math.max(1, Math.min(8, Number(e.target.value) || 1)))}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="d-neg" className="text-xs">
                          Negative marking (0–4)
                        </Label>
                        <Input
                          id="d-neg"
                          type="number"
                          min={0}
                          max={4}
                          value={negative}
                          onChange={(e) => setNegative(Math.max(0, Math.min(4, Number(e.target.value) || 0)))}
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-muted-foreground">
                      {selected.size} unit{selected.size === 1 ? '' : 's'} · {selectedPool} questions
                      available · {(mcq + numeric) * marks} marks max.
                    </p>
                  </div>
                )}
              </>
            )}

            {/* the ONE difficulty band selector (was duplicated on two tabs) */}
            <div className="max-w-xl">
              <BandPicker band={band} onChange={setBand} />
            </div>
          </div>
        )}
      </div>

      {/* ---------- launch ---------- */}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5">
        <p className="min-w-0 flex-1 text-xs leading-5 text-muted-foreground">{summary}</p>
        <Button
          onClick={() => void launch()}
          disabled={
            busy ||
            (scope === 'exam' &&
              (mode === 'drill' || format === 'custom') &&
              selected.size === 0)
          }
          className="gap-2"
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <PlayCircle className="h-4 w-4" aria-hidden />
          )}
          {busy ? 'Building…' : startLabel}
        </Button>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* local bits                                                          */
/* ------------------------------------------------------------------ */

function ScopeOption({
  title,
  hint,
  icon,
  selected,
  onClick,
}: {
  title: string
  hint: string
  icon: React.ReactNode
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      aria-label={title}
      className={`rounded-xl border p-3 text-left transition-all ${
        selected
          ? 'border-primary bg-primary/[0.08] shadow-[0_0_0_3px_oklch(0.60_0.17_258/0.14)]'
          : 'lg-thin hover:border-primary/40 active:scale-[0.99]'
      }`}
    >
      <p className="flex items-center gap-1.5 text-sm font-semibold">
        {icon}
        {title}
      </p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{hint}</p>
    </button>
  )
}

function ModeOptionPaper({
  selected,
  available,
  onClick,
}: {
  selected: boolean
  available: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-disabled={!available}
      onClick={onClick}
      disabled={!available}
      title={
        available
          ? undefined
          : 'Timed papers follow exam formats — pick an exam syllabus (or the whole library) instead.'
      }
      className={`rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed ${
        selected
          ? 'border-primary bg-primary/[0.08]'
          : available
            ? 'lg-thin hover:border-primary/40'
            : 'lg-thin border-dashed text-muted-foreground'
      }`}
    >
      <p className="flex items-center gap-1.5 text-sm font-semibold">
        <Timer className="h-3.5 w-3.5 text-primary" aria-hidden /> Timed paper
        {!available && (
          <span className="ml-auto rounded-full border border-dashed px-1.5 py-px text-[10px] font-medium text-muted-foreground">
            needs exam scope
          </span>
        )}
      </p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        The full CBT shell — palette, sections, honest negative marking, server-graded.
        {!available && ' Pick an exam syllabus (or the whole library) to unlock.'}
      </p>
    </button>
  )
}

/** The honest per-section format summary (the old ExamCard body). */
function FormatSummary({
  view,
  ready,
}: {
  view: ExamPresetView
  ready: ReadinessResponse['exams'][number] | null
}) {
  const multi = view.sections.length > 1
  return (
    <div aria-label="Paper format summary" className="rounded-xl border bg-muted/20 p-4">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <GraduationCap className="h-4 w-4 text-primary" aria-hidden />
        <h3 className="font-reading text-sm font-bold">{view.name}</h3>
        {view.region !== '—' && (
          <Badge variant="secondary" className="font-normal">
            {view.region}
          </Badge>
        )}
        {view.calculator && (
          <Badge variant="outline" className="gap-1 font-normal">
            <Layers className="h-3 w-3" aria-hidden /> calculator
          </Badge>
        )}
        <span className="ml-auto text-xs tabular-nums text-muted-foreground">
          {view.questionCount} questions · {view.durationMins} min
        </span>
      </div>
      <ul className="mb-2 space-y-1">
        {view.sections.map((s) => (
          <li
            key={s.label}
            className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground"
          >
            <Badge variant="outline" className="shrink-0 font-normal">
              {s.typeName}
            </Badge>
            <span className="tabular-nums">{s.questionCount} questions</span>
            <span className="font-semibold text-foreground">+{s.marks}</span>
            {s.negative > 0 ? (
              <span className="text-rose-700 dark:text-rose-300">−{s.negative}</span>
            ) : (
              <span>no negative</span>
            )}
          </li>
        ))}
      </ul>
      <p className="mb-1 text-xs leading-5 text-muted-foreground">{view.formatNote}</p>
      {ready && (
        <p className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-5 text-muted-foreground">
          <span className="tabular-nums">
            <span className="font-semibold text-foreground">{ready.readiness}%</span> ready ·{' '}
            {ready.coverage}% covered
          </span>
          {typeof ready.difficultyMix === 'number' && ready.difficultyMix > 0 && (
            <span className="tabular-nums">pool difficulty {ready.difficultyMix}/100</span>
          )}
          {typeof ready.difficultyData === 'number' && ready.difficultyData > 0 && (
            <span className="tabular-nums">{ready.difficultyData} calibrated from attempts</span>
          )}
        </p>
      )}
      {view.caveats.length > 0 && (
        <p className="flex items-start gap-1.5 text-xs leading-5 text-amber-700 dark:text-amber-300">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>Pending in the library: {view.caveats.join(' · ')} — readiness reflects written chapters only.</span>
        </p>
      )}
    </div>
  )
}

/** The single difficulty-band selector for every timed paper. */
function BandPicker({
  band,
  onChange,
}: {
  band: DifficultyBand
  onChange: (b: DifficultyBand) => void
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Difficulty band
      </p>
      <div
        role="radiogroup"
        aria-label="Difficulty band"
        className="grid grid-cols-3 gap-1 rounded-lg border bg-muted/40 p-1"
      >
        {DIFFICULTY_BANDS.map((b) => (
          <button
            key={b.key}
            type="button"
            role="radio"
            aria-checked={band === b.key}
            onClick={() => onChange(b.key)}
            title={b.hint}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              band === b.key
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-foreground hover:bg-accent'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-[11px] leading-4 text-muted-foreground">
        Calibrated from every attempt saved on this install (pooled correct-rate per question,
        smoothed toward the exercise level; unattempted questions fall back to level-based
        estimates, labelled <span className="italic">est.</span>).
      </p>
    </div>
  )
}
