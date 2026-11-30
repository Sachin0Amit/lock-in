'use client'

/**
 * Practice — the unified surface (owner chat directive 2026-11-30: "remove
 * those 4 [tabs] and make a single which have all those features
 * integrated, removing the useless things and keeping the useful things").
 *
 * ONE page, three zones, no tabs:
 *   1. The Launch Deck — scope (weakest chapters · a book · whole library
 *      · an exam syllabus with the honest unit map) × mode (quick drill ·
 *      timed paper with the real or your own format) → one Start button.
 *      Every launch path the old Compose / Mock exams / Drill tabs had.
 *   2. The Mistake Bank — spaced-repetition review of every miss.
 *   3. Progress — readiness (coverage × mastery × freshness) per book and
 *      library, plus every attempt from both modes in one history.
 *
 * The fifth primary surface of the app (Library · Builder · My Books ·
 * Revision Hub · Practice): open to everyone, no account needed.
 */
import Link from 'next/link'
import { Layers, RotateCcw, Target, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ExamRunner } from './exam-runner'
import { DrillRunner } from './drill-runner'
import { LaunchDeck, type DeckExamLaunch, type DeckDrillLaunch } from './launch-deck'
import { MistakesZone } from './mistakes-zone'
import { ProgressZone } from './progress-zone'
import { formatClock } from './bits'
import { fetchAttempts, fetchReadiness, startExamPaper } from '@/lib/practice/client-api'
import { clearSitting, loadSitting, type ExamSitting } from '@/lib/practice/sitting-store'
import type {
  AttemptView,
  ReadinessResponse,
} from '@/lib/practice/types'

export function PracticeHub() {
  /* Deep link (Progress-tab recommendations): /practice?book=<id> opens
   * with that book pre-selected in the Launch Deck. */
  const searchParams = useSearchParams()
  const deepBook = searchParams.get('book')

  const [readiness, setReadiness] = useState<ReadinessResponse | null>(null)
  const [attempts, setAttempts] = useState<AttemptView[] | null>(null)
  const [sitting, setSitting] = useState<ExamSitting | null>(null)
  const [examRun, setExamRun] = useState<DeckExamLaunch | null>(null)
  const [resume, setResume] = useState<ExamSitting | null>(null)
  const [drillRun, setDrillRun] = useState<DeckDrillLaunch | null>(null)

  const reload = useCallback(async () => {
    const [r, a] = await Promise.all([fetchReadiness(), fetchAttempts()])
    setReadiness(r)
    setAttempts(a ? a.attempts : [])
  }, [])

  useEffect(() => {
    setSitting(loadSitting())
    void reload()
  }, [reload])

  const onExamLaunch = useCallback((l: DeckExamLaunch) => {
    setSitting(null)
    setResume(null)
    setExamRun(l)
  }, [])

  const onDrillLaunch = useCallback((l: DeckDrillLaunch) => {
    setDrillRun(l)
  }, [])

  /* a runner owns the whole viewport while active */
  if (examRun) {
    return (
      <ExamRunner
        preset={examRun.preset}
        paper={examRun.paper}
        meta={examRun.meta}
        resume={resume}
        onClose={() => {
          setExamRun(null)
          setResume(null)
        }}
        onFinished={() => {
          /* the runner keeps its results screen mounted — only refresh the
           * hub data behind it (attempts, readiness, sitting state) */
          void reload()
          setSitting(loadSitting())
        }}
        onRestart={() => {
          /* regenerate the same paper deterministically (same key + band,
           * a fresh seed) — the deck's own launch path */
          setResume(null)
          void (async () => {
            const res = await startExamPaper(examRun.meta.presetKey, examRun.meta.band)
            if (res && res.paper.length > 0 && res.preset) {
              setExamRun({ preset: res.preset, paper: res.paper, meta: res.meta, fresh: true })
            }
          })()
        }}
      />
    )
  }
  if (drillRun) {
    return (
      <DrillRunner
        paper={drillRun.paper}
        meta={drillRun.meta}
        onClose={() => setDrillRun(null)}
        onFinished={() => {
          /* same contract: the drill summary stays on screen, refresh data */
          void reload()
        }}
      />
    )
  }

  return (
    <div className="mx-auto w-full max-w-page px-4 pb-16 pt-8 sm:px-6">
      <header className="mb-6">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground hover:underline">
            Library
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground/80">Practice</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-sm">
            <Target className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h1 className="font-reading text-2xl font-bold tracking-tight sm:text-3xl">Practice</h1>
            <p className="text-sm text-muted-foreground">
              One deck to build any practice — drills, timed papers, exam compositions — plus your
              Mistake Bank and honest readiness, all from the library&apos;s own questions.
            </p>
          </div>
        </div>
      </header>

      {/* a saved sitting — refresh-safe resume with the honest wall-clock
       * countdown (time away counts) */}
      {sitting && (
        <section
          aria-label="Paper in progress"
          className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-primary/30 bg-primary/[0.05] px-5 py-4"
        >
          <Layers className="h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="font-reading text-sm font-bold">{sitting.preset.name} — in progress</p>
            <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
              {sitting.paper.filter(
                (p) =>
                  p.kind === 'mcq'
                    ? sitting.answers[p.id] !== undefined
                    : (sitting.values[p.id] ?? '').trim() !== '',
              ).length}
              /{sitting.paper.length} answered ·{' '}
              {formatClock(
                Math.max(
                  0,
                  sitting.preset.durationMins * 60 -
                    Math.floor((Date.now() - sitting.startedAt) / 1000),
                ),
              )}
              left · saved{' '}
              {new Date(sitting.savedAt).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              clearSitting()
              setSitting(null)
            }}
            className="gap-1.5 text-muted-foreground"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden /> Discard
          </Button>
          <Button
            size="sm"
            className="gap-1.5"
            onClick={() => {
              setResume(sitting)
              setExamRun({
                preset: sitting.preset,
                paper: sitting.paper,
                meta: sitting.meta,
                fresh: false,
              })
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Resume paper
          </Button>
        </section>
      )}

      <div className="space-y-10">
        <LaunchDeck
          readiness={readiness}
          deepBook={deepBook}
          onExamLaunch={onExamLaunch}
          onDrillLaunch={onDrillLaunch}
        />
        <section aria-label="Mistake Bank">
          <MistakesZone />
        </section>
        <ProgressZone readiness={readiness} attempts={attempts} />
      </div>
    </div>
  )
}
