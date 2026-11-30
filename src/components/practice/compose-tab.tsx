'use client'

/**
 * Practice — the Exam Composer tab (owner chat directive 2026-11-30:
 * "implement exam composer"): pick any researched exam from the registry,
 * see every syllabus unit honestly mapped to your written library (the
 * Custom Book Builder matcher — exact → synonym → concept/term → partial),
 * choose the units, set your own format (MCQ + numerical-value counts,
 * duration, marking, difficulty band) and compose a timed paper that draws
 * ONLY from the selected units' lessons. Every finished attempt reports
 * per-unit syllabus coverage. Nothing is invented: units with no written
 * content are labelled and contribute nothing.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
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
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DIFFICULTY_BANDS } from '@/lib/practice/engine'
import { startExamPaper } from '@/lib/practice/client-api'
import { ExamRunner } from './exam-runner'
import { composeKey } from '@/data/exams/composed'
import { examGroupLabel } from '@/data/exams/presets'
import type { ExamSitting } from '@/lib/practice/sitting-store'
import type {
  ComposeExamView,
  ComposeUnitView,
  DifficultyBand,
  ExamPresetView,
  PaperMeta,
  PracticeQuestion,
} from '@/lib/practice/types'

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

export function ComposeTab() {
  const [exams, setExams] = useState<ComposeExamView[] | null>(null)
  const [query, setQuery] = useState('')
  const [examId, setExamId] = useState<string | null>(null)
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [mcq, setMcq] = useState(20)
  const [numeric, setNumeric] = useState(0)
  const [durationMins, setDurationMins] = useState(45)
  const [marks, setMarks] = useState(4)
  const [negative, setNegative] = useState(1)
  const [band, setBand] = useState<DifficultyBand>('standard')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [expandedUnit, setExpandedUnit] = useState<number | null>(null)
  const [running, setRunning] = useState<{
    preset: ExamPresetView
    paper: PracticeQuestion[]
    meta: PaperMeta
    resume: ExamSitting | null
  } | null>(null)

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

  const exam = useMemo(() => exams?.find((e) => e.id === examId) ?? null, [exams, examId])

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
  const numericPool = useMemo(() => {
    /* numeric questions are free-response exercises with a single numeric
     * answer — a rough census is shown honestly as an estimate */
    return Math.round(selectedPool * 0.35)
  }, [selectedPool])

  const compose = useCallback(async () => {
    if (!exam || selected.size === 0) {
      setError('Select at least one syllabus unit first.')
      return
    }
    if (mcq + numeric < 5) {
      setError('A paper needs at least 5 questions.')
      return
    }
    setBusy(true)
    setError(null)
    const key = composeKey({
      examId: exam.id,
      unitIdx: [...selected].sort((a, b) => a - b),
      mcq,
      numeric,
      durationMins,
      marks,
      negative,
    })
    const res = await startExamPaper(key, band)
    setBusy(false)
    if (!res || res.paper.length === 0) {
      setError(
        res === null
          ? 'Could not compose the paper — check your connection and retry.'
          : 'The selected units do not have enough written questions yet — add more units or try again after more lessons are written.',
      )
      return
    }
    setRunning({ preset: res.preset!, paper: res.paper, meta: res.meta, resume: null })
  }, [exam, selected, mcq, numeric, durationMins, marks, negative, band])

  if (running) {
    return (
      <ExamRunner
        preset={running.preset}
        paper={running.paper}
        meta={running.meta}
        resume={running.resume}
        onClose={() => setRunning(null)}
        onFinished={() => setRunning(null)}
        onRestart={() => void compose()}
      />
    )
  }
  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
        Compose your own mock from any researched exam&apos;s syllabus: each unit is matched against
        the lessons your library has actually written (the same discovery engine as the Custom Book
        Builder), you choose the units and the format, and the paper draws only from those lessons.
        Finished attempts report per-unit coverage. Nothing is invented — unwritten units are
        labelled and add nothing.
      </p>

      {error && (
        <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          {error}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* the exam census — searchable, grouped by family */}
        <section aria-label="Examination" className="min-w-0 rounded-xl border bg-card p-4 shadow-sm">
          <h2 className="mb-3 flex items-center gap-2 font-reading text-base font-bold">
            <GraduationCap className="h-4 w-4 text-primary" aria-hidden /> Examination
          </h2>
          <div className="relative mb-3">
            <Search
              className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search exams or units…"
              className="pl-8"
              aria-label="Search examinations"
            />
          </div>
          {exams === null ? (
            <div className="flex items-center gap-2 py-6 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Mapping syllabi to your
              library…
            </div>
          ) : (
            <div className="max-h-[560px] space-y-4 overflow-y-auto pr-1">
              {Object.entries(
                filtered.reduce<Record<string, ComposeExamView[]>>((acc, e) => {
                  const g = examGroupLabel(e.category)
                  ;(acc[g] ??= []).push(e)
                  return acc
                }, {}),
              ).map(([group, list]) => (
                <div key={group}>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {group}
                  </p>
                  <ul className="space-y-1">
                    {list.map((e) => (
                      <li key={e.id}>
                        <button
                          type="button"
                          onClick={() => pickExam(e.id)}
                          aria-pressed={examId === e.id}
                          className={`w-full rounded-lg border px-3 py-2 text-left transition-colors ${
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
                        </button>
                      </li>
                    ))}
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

        {/* the unit map + format composer */}
        {exam ? (
          <div className="min-w-0 space-y-6">
            <section aria-label="Syllabus units" className="rounded-xl border bg-card p-4 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Layers className="h-4 w-4 text-primary" aria-hidden />
                <h2 className="font-reading text-base font-bold">{exam.name} — syllabus units</h2>
                <Badge variant="secondary" className="font-normal">
                  {exam.region}
                </Badge>
                <span className="ml-auto text-xs text-muted-foreground">
                  {selected.size} selected ·{' '}
                  <span className="font-semibold tabular-nums text-foreground">{selectedPool}</span>{' '}
                  questions available
                </span>
              </div>
              <ul className="space-y-1.5">
                {exam.units.map((u) => {
                  const on = selected.has(u.index)
                  const open = expandedUnit === u.index
                  return (
                    <li key={u.index} className="rounded-lg border">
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
            </section>

            {/* the format composer */}
            <section aria-label="Paper format" className="rounded-xl border bg-card p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden />
                <h2 className="font-reading text-base font-bold">Your format</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <Label htmlFor="c-mcq" className="text-xs">
                    MCQ questions (5–60)
                  </Label>
                  <Input
                    id="c-mcq"
                    type="number"
                    min={5}
                    max={60}
                    value={mcq}
                    onChange={(e) => setMcq(Math.max(5, Math.min(60, Number(e.target.value) || 5)))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="c-num" className="text-xs">
                    Numerical-value questions (0–20)
                  </Label>
                  <Input
                    id="c-num"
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
                  <Label htmlFor="c-mins" className="text-xs">
                    Duration (minutes, 5–240)
                  </Label>
                  <Input
                    id="c-mins"
                    type="number"
                    min={5}
                    max={240}
                    value={durationMins}
                    onChange={(e) => setDurationMins(Math.max(5, Math.min(240, Number(e.target.value) || 5)))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="c-marks" className="text-xs">
                    Marks per correct (1–8)
                  </Label>
                  <Input
                    id="c-marks"
                    type="number"
                    min={1}
                    max={8}
                    value={marks}
                    onChange={(e) => setMarks(Math.max(1, Math.min(8, Number(e.target.value) || 1)))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="c-neg" className="text-xs">
                    Negative marking (0–4)
                  </Label>
                  <Input
                    id="c-neg"
                    type="number"
                    min={0}
                    max={4}
                    value={negative}
                    onChange={(e) => setNegative(Math.max(0, Math.min(4, Number(e.target.value) || 0)))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-xs">Difficulty band</Label>
                  <div
                    role="radiogroup"
                    aria-label="Difficulty band"
                    className="mt-1 grid grid-cols-3 gap-1 rounded-lg border bg-muted/40 p-1"
                  >
                    {DIFFICULTY_BANDS.map((b) => (
                      <button
                        key={b.key}
                        type="button"
                        role="radio"
                        aria-checked={band === b.key}
                        onClick={() => setBand(b.key)}
                        title={b.hint}
                        className={`rounded-md px-2 py-1.5 text-xs font-semibold transition-colors ${
                          band === b.key
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-foreground hover:bg-accent'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <p className="flex-1 text-xs leading-5 text-muted-foreground">
                  {selected.size === 0 ? (
                    <span className="flex items-start gap-1.5 text-amber-700 dark:text-amber-300">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                      Select at least one unit to compose.
                    </span>
                  ) : (
                    <>
                      {selected.size} unit{selected.size === 1 ? '' : 's'} ·{' '}
                      {mcq + numeric} question{mcq + numeric === 1 ? '' : 's'} ·{' '}
                      {durationMins} min · +{marks}
                      {negative > 0 ? ` / −${negative}` : ' / no negative'} ·{' '}
                      {(mcq + numeric) * marks} marks max
                    </>
                  )}
                </p>
                <Button onClick={() => void compose()} disabled={busy || selected.size === 0} className="gap-1.5">
                  {busy ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <PlayCircle className="h-4 w-4" aria-hidden />
                  )}
                  {busy ? 'Composing…' : 'Compose paper'}
                </Button>
              </div>
            </section>

            {/* honest coverage summary of this exam */}
            <section aria-label="Coverage summary" className="rounded-xl border bg-card p-4 shadow-sm">
              <h2 className="mb-2 flex items-center gap-2 font-reading text-base font-bold">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden /> Library coverage
              </h2>
              <p className="text-sm leading-6 text-muted-foreground">
                {exam.coveredUnits} of {exam.units.length} syllabus units have written library
                content ({exam.poolTotal} questions across the exam). The rest are tracked openly —
                compose with what is written, and the paper grows as the library does.
              </p>
            </section>
          </div>
        ) : (
          <div className="flex min-h-64 items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
            {exams === null ? 'Mapping syllabi…' : 'Pick an examination to compose from.'}
          </div>
        )}
      </div>
    </div>
  )
}
