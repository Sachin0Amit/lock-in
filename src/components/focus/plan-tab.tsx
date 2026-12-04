'use client'

/**
 * Focus — the Auto-plan tab of the Focus Hub (owner chat directive
 * 2026-12-04).
 *
 * Three honest sections:
 *  1. Today's auto-plan — the pure planner's ranked suggestions for the
 *     local day, each carrying its WHY, its calibrated estimate and its
 *     goal. Accept moves it to the to-do; dismiss says "not today" (the
 *     engine remembers for today only). Rescues act on the real task.
 *  2. Your goals — the exam/custom-book goals with coverage, needed
 *     chapters/day, pace versus the actual recent rate, and lifecycle
 *     actions. Add goals from the practice registry or a book bundle.
 *  3. Weak spots & patterns — the behavior report (skipping, dropped
 *     rates, estimate calibration, quiet days) plus the live weakness
 *     census (due mistake cards, weak quiz chapters).
 */
import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  Check,
  FlagOff,
  Gauge,
  ListChecks,
  Plus,
  Sparkles,
  Target,
  Trash2,
  TrendingDown,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import {
  applyFocusPlan,
  createFocusGoal,
  deleteFocusGoal,
  updateFocusGoal,
} from '@/lib/focus/client-api'
import { localDateOf } from '@/lib/focus/focus-engine'
import type { PlannerOutput } from '@/lib/focus/planner'
import type { ApplyPlanItem, FocusPlanResponse, GoalView } from '@/lib/focus/types'
import type { PlanSuggestion } from '@/lib/focus/planner'
import { cn } from '@/lib/utils'

const KIND_META: Record<PlanSuggestion['kind'], { label: string; chip: string }> = {
  'overdue-rescue': { label: 'Rescue', chip: 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400' },
  study: { label: 'Study', chip: 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300' },
  revise: { label: 'Revise', chip: 'border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300' },
  practice: { label: 'Practice', chip: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300' },
  mistakes: { label: 'Mistakes', chip: 'border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-300' },
}

const PACE_META = {
  ahead: { label: 'Ahead of pace', chip: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' },
  'on-track': { label: 'On pace', chip: 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300' },
  behind: { label: 'Behind pace', chip: 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400' },
  untracked: { label: 'No target date', chip: 'border-border bg-muted/40 text-muted-foreground' },
} as const

const TONE_STYLE = {
  info: 'border-border bg-muted/40',
  nudge: 'border-amber-500/40 bg-amber-500/10',
  praise: 'border-emerald-500/40 bg-emerald-500/10',
} as const

const PRIORITY_DOT = {
  high: 'bg-rose-500',
  normal: 'bg-sky-500',
  low: 'bg-muted-foreground/40',
} as const

export function PlanTab({
  planPayload,
  planner,
  onChanged,
}: {
  planPayload: FocusPlanResponse
  planner: PlannerOutput
  onChanged: () => void
}) {
  const [busy, setBusy] = useState(false)
  const today = planner.today
  const dueDay = useMemo(() => localDateOf(Date.now()), [])

  const applyActions = async (actions: ApplyPlanItem[]) => {
    if (busy || actions.length === 0) return
    setBusy(true)
    try {
      await applyFocusPlan({ actions })
      onChanged()
    } finally {
      setBusy(false)
    }
  }

  const accept = (s: PlanSuggestion) =>
    applyActions([
      {
        action: 'accept',
        planKey: s.planKey,
        kind: s.kind === 'overdue-rescue' ? 'study' : s.kind,
        title: s.title,
        reason: s.reason,
        link: s.link,
        estimate: s.estimate,
        priority: s.priority,
        goalId: s.goalId,
        dueDate: dueDay,
      },
    ])

  const dismiss = (s: PlanSuggestion) =>
    applyActions([{ action: 'dismiss', planKey: s.planKey, title: s.title, dueDate: dueDay }])

  /* rescues act on the EXISTING task: accept = move to today, dismiss = let go */
  const reschedule = (s: PlanSuggestion) =>
    s.taskId ? applyActions([{ action: 'reschedule', taskId: s.taskId, dueDate: dueDay }]) : undefined
  const letGo = (s: PlanSuggestion) =>
    s.taskId ? applyActions([{ action: 'drop', taskId: s.taskId }]) : undefined

  const addAll = () => {
    const actions: ApplyPlanItem[] = planner.plan.map((s) =>
      s.kind === 'overdue-rescue'
        ? { action: 'reschedule', taskId: s.taskId!, dueDate: dueDay }
        : {
            action: 'accept',
            planKey: s.planKey,
            kind: s.kind,
            title: s.title,
            reason: s.reason,
            link: s.link,
            estimate: s.estimate,
            priority: s.priority,
            goalId: s.goalId,
            dueDate: dueDay,
          },
    )
    void applyActions(actions)
  }

  return (
    <div className="space-y-5">
      {/* ---------------- 1. Today's auto-plan ---------------- */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex flex-wrap items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden /> Today&apos;s auto-plan
            <span className="text-xs font-normal text-muted-foreground">
              for {new Date(`${today}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
            </span>
            {planner.plan.length > 0 ? (
              <Button
                variant="outline"
                size="sm"
                className="ml-auto h-8 gap-1.5 px-2.5 text-xs"
                onClick={addAll}
                disabled={busy}
              >
                <Check className="h-3.5 w-3.5" aria-hidden /> Add all to today
              </Button>
            ) : null}
          </CardTitle>
          <p className="text-xs leading-5 text-muted-foreground">
            Recomputed from your real history every time this tab opens — goals × weak spots × skipped things.
            Today&apos;s honest capacity: <strong className="font-semibold text-foreground">{planner.capacity.pomos} pomodoros</strong>.{' '}
            {planner.capacity.note}
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          {planner.plan.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-card/40 px-4 py-8 text-center">
              <Target className="mx-auto h-7 w-7 text-muted-foreground/60" aria-hidden />
              <p className="mt-2 font-reading text-base font-bold">Nothing to plan for today</p>
              <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
                No overdue rescues, no revision falling due, no weak spots begging for practice — and every
                active goal is either served or complete. The engine speaks up the moment that changes.
              </p>
            </div>
          ) : (
            <ul className="space-y-2.5" aria-label="Today's suggestions">
              {planner.plan.map((s) => (
                <SuggestionRow
                  key={s.planKey}
                  s={s}
                  busy={busy}
                  onAccept={() => (s.kind === 'overdue-rescue' ? void reschedule(s) : void accept(s))}
                  onDismiss={() => (s.kind === 'overdue-rescue' ? void letGo(s) : void dismiss(s))}
                />
              ))}
            </ul>
          )}
          <p className="mt-3 text-[11px] leading-4 text-muted-foreground">
            Accept adds it to your to-do for today (a real task, engine-generated, carrying its reason as the
            note). Dismiss means “not today” — the engine will offer it again tomorrow, not nag you tonight.
          </p>
        </CardContent>
      </Card>

      {/* ---------------- 2. Goals ---------------- */}
      <GoalsSection planPayload={planPayload} planner={planner} onChanged={onChanged} />

      {/* ---------------- 3. Weak spots & patterns ---------------- */}
      <WeakSpotsSection planPayload={planPayload} planner={planner} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* One suggestion row                                                  */
/* ------------------------------------------------------------------ */

function SuggestionRow({
  s,
  busy,
  onAccept,
  onDismiss,
}: {
  s: PlanSuggestion
  busy: boolean
  onAccept: () => void
  onDismiss: () => void
}) {
  const kind = KIND_META[s.kind]
  return (
    <li className="rounded-xl border bg-card px-3 py-3">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide', kind.chip)}>
              {kind.label}
            </span>
            <span className={cn('mt-0.5 inline-block h-1.5 w-1.5 rounded-full', PRIORITY_DOT[s.priority])} aria-hidden />
            <p className="min-w-0 truncate text-sm font-medium">{s.title}</p>
          </div>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{s.reason}</p>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              {Array.from({ length: Math.min(s.estimate, 8) }, (_, i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-primary/70" aria-hidden />
              ))}
              <span className="sr-only">{s.estimate} pomodoros</span>
            </span>
            <span>· {s.estimate} pomos</span>
            {s.goalTitle ? (
              <>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1 font-medium text-primary/90">
                  <Target className="h-3 w-3" aria-hidden /> {s.goalTitle}
                </span>
              </>
            ) : null}
            {s.target ? (
              <>
                <span aria-hidden>·</span>
                <a href={s.target.url} className="inline-flex max-w-full items-center gap-1 truncate text-primary hover:underline">
                  <BookOpen className="h-3 w-3 shrink-0" aria-hidden />
                  <span className="truncate">{s.target.label}</span>
                </a>
              </>
            ) : null}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-1.5">
          {s.kind === 'overdue-rescue' ? (
            <>
              <Button variant="outline" size="sm" className="h-7 gap-1 px-2.5 text-xs" disabled={busy} onClick={onAccept}>
                <CalendarDays className="h-3 w-3" aria-hidden /> Today
              </Button>
              <Button variant="ghost" size="sm" className="h-7 gap-1 px-2.5 text-xs text-muted-foreground hover:text-destructive" disabled={busy} onClick={onDismiss}>
                <FlagOff className="h-3 w-3" aria-hidden /> Let go
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" className="h-7 gap-1 px-2.5 text-xs" disabled={busy} onClick={onAccept}>
                <Plus className="h-3 w-3" aria-hidden /> Add
              </Button>
              <Button variant="ghost" size="sm" className="h-7 gap-1 px-2.5 text-xs text-muted-foreground hover:text-foreground" disabled={busy} onClick={onDismiss}>
                <X className="h-3 w-3" aria-hidden /> Not today
              </Button>
            </>
          )}
        </div>
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* Goals section                                                       */
/* ------------------------------------------------------------------ */

function goalsDaysLeftLabel(daysLeft: number | null): { text: string; chip: string } {
  if (daysLeft === null) return { text: 'Open-ended', chip: 'border-border bg-muted/40 text-muted-foreground' }
  if (daysLeft < 0) return { text: `${Math.abs(daysLeft)}d passed`, chip: 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400' }
  if (daysLeft === 0) return { text: 'Today is the day', chip: 'border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300' }
  if (daysLeft === 1) return { text: 'Tomorrow', chip: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300' }
  if (daysLeft <= 30) return { text: `${daysLeft} days left`, chip: 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300' }
  return { text: `${daysLeft} days left`, chip: 'border-border bg-muted/40 text-muted-foreground' }
}

function GoalsSection({
  planPayload,
  planner,
  onChanged,
}: {
  planPayload: FocusPlanResponse
  planner: PlannerOutput
  onChanged: () => void
}) {
  const [adding, setAdding] = useState(false)
  const active = planPayload.goals.filter((g) => g.status === 'active')
  const archived = planPayload.goals.filter((g) => g.status !== 'active')
  const progressByGoal = useMemo(
    () => new Map(planner.goalProgress.map((p) => [p.goalId, p])),
    [planner],
  )

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex flex-wrap items-center gap-2 text-base">
          <Target className="h-4 w-4 text-primary" aria-hidden /> Your goals
          <span className="text-xs font-normal text-muted-foreground">
            {active.length === 0 ? '— none yet' : `${active.length} active`}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="ml-auto h-8 gap-1.5 px-2.5 text-xs"
            aria-expanded={adding}
            onClick={() => setAdding((a) => !a)}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden /> {adding ? 'Close' : 'Add a goal'}
          </Button>
        </CardTitle>
        <p className="text-xs leading-5 text-muted-foreground">
          Declare what you want to crack — an exam from the practice registry or a bundle of library books,
          several at once. The engine weights each goal by its deadline and remaining scope every single day.
        </p>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {adding ? <AddGoalForm planPayload={planPayload} onDone={() => { setAdding(false); onChanged() }} /> : null}

        {active.length === 0 && !adding ? (
          <p className="rounded-xl border border-dashed bg-card/40 p-5 text-sm text-muted-foreground">
            No active goals. Add one — “JEE Main · Mathematics by March”, or “Finish Foundation Mathematics and
            Elementary Algebra this quarter” — and the planner starts building your days around it.
          </p>
        ) : (
          <ul className="space-y-3" aria-label="Active goals">
            {active.map((g) => {
              const p = progressByGoal.get(g.id)
              const dl = goalsDaysLeftLabel(p?.daysLeft ?? null)
              const pace = p ? PACE_META[p.pace] : null
              return (
                <li key={g.id} className="rounded-xl border bg-card px-3.5 py-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="text-sm font-semibold">{g.title}</p>
                    <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-semibold', dl.chip)}>{dl.text}</span>
                    {pace ? <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-semibold', pace.chip)}>{pace.label}</span> : null}
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {g.kind === 'exam' ? `Exam goal · ${g.presetName ?? g.presetKey}` : `Book bundle · ${g.bookIds.length} book${g.bookIds.length === 1 ? '' : 's'}`}
                  </p>

                  {p && p.chaptersInScope > 0 ? (
                    <>
                      <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                        <span className="tabular-nums text-muted-foreground">
                          {p.chaptersStudied}/{p.chaptersInScope} chapters · {p.coveragePct}%
                        </span>
                        <span className="tabular-nums text-muted-foreground">
                          {p.neededPerDay !== null && p.remaining > 0
                            ? `need ~${p.neededPerDay}/day · recent ${p.recentRate}/day`
                            : p.remaining === 0
                              ? 'scope complete'
                              : `recent ${p.recentRate}/day (14d)`}
                        </span>
                      </div>
                      <Progress value={p.coveragePct} aria-label={`${g.title} coverage ${p.coveragePct}%`} className="mt-1.5 h-2" />
                      <p className="mt-1.5 text-[11px] text-muted-foreground">
                        {p.dueChapters > 0 ? `${p.dueChapters} revision${p.dueChapters === 1 ? '' : 's'} due` : 'No revision due'}
                        {p.weakChapters > 0 ? ` · ${p.weakChapters} weak (mastery &lt; 40)` : ''}
                      </p>
                    </>
                  ) : (
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      No chapters in scope yet — the written library does not cover this goal&apos;s units for now.
                    </p>
                  )}

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <GoalDatePicker goal={g} onChanged={onChanged} />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 gap-1 px-2 text-[11px] text-emerald-700 hover:text-emerald-600 dark:text-emerald-400"
                      onClick={() => void updateFocusGoal({ id: g.id, status: 'achieved' }).then(() => onChanged())}
                    >
                      <Trophy className="h-3 w-3" aria-hidden /> Achieved
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 gap-1 px-2 text-[11px] text-muted-foreground hover:text-foreground"
                      onClick={() => void updateFocusGoal({ id: g.id, status: 'dropped' }).then(() => onChanged())}
                    >
                      <FlagOff className="h-3 w-3" aria-hidden /> Drop
                    </Button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        {archived.length > 0 ? (
          <Collapsible>
            <CollapsibleTrigger className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
              <ListChecks className="h-3.5 w-3.5" aria-hidden />
              Closed goals ({archived.length})
            </CollapsibleTrigger>
            <CollapsibleContent>
              <ul className="mt-2 space-y-1.5">
                {archived.map((g) => (
                  <li key={g.id} className="flex flex-wrap items-center gap-2 rounded-lg border border-dashed px-3 py-2 text-xs">
                    <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-semibold', g.status === 'achieved' ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'border-border bg-muted/40 text-muted-foreground')}>
                      {g.status === 'achieved' ? 'Achieved' : 'Dropped'}
                    </span>
                    <span className={cn('min-w-0 flex-1 truncate', g.status === 'dropped' && 'text-muted-foreground line-through')}>{g.title}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-[11px] text-primary hover:text-primary"
                      onClick={() => void updateFocusGoal({ id: g.id, status: 'active' }).then(() => onChanged())}
                    >
                      Reactivate
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      aria-label={`Delete goal: ${g.title}`}
                      onClick={() => void deleteFocusGoal(g.id).then(() => onChanged())}
                    >
                      <Trash2 className="h-3 w-3" aria-hidden />
                    </Button>
                  </li>
                ))}
              </ul>
            </CollapsibleContent>
          </Collapsible>
        ) : null}
      </CardContent>
    </Card>
  )
}

/** inline target-date editor per goal */
function GoalDatePicker({ goal, onChanged }: { goal: GoalView; onChanged: () => void }) {
  const [value, setValue] = useState(goal.targetDate ?? '')
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
      <CalendarDays className="h-3 w-3" aria-hidden /> Target
      <input
        type="date"
        value={value}
        aria-label={`Target date for ${goal.title}`}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => {
          if (value !== (goal.targetDate ?? '')) {
            void updateFocusGoal({ id: goal.id, targetDate: value || null }).then(() => onChanged())
          }
        }}
        className="h-7 rounded-md border bg-transparent px-1.5 text-[11px]"
      />
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Add-goal form                                                       */
/* ------------------------------------------------------------------ */

function AddGoalForm({ planPayload, onDone }: { planPayload: FocusPlanResponse; onDone: () => void }) {
  const [kind, setKind] = useState<'exam' | 'topic'>('exam')
  const [title, setTitle] = useState('')
  const [presetKey, setPresetKey] = useState('')
  const [bookIds, setBookIds] = useState<string[]>([])
  const [bookPick, setBookPick] = useState('')
  const [targetDate, setTargetDate] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const presetName = planPayload.examCatalog.find((p) => p.key === presetKey)?.name ?? null

  const submit = () => {
    if (busy) return
    setError(null)
    if (kind === 'exam' && !presetKey) return setError('Pick an exam to crack.')
    if (kind === 'topic' && bookIds.length === 0) return setError('Pick at least one book for the bundle.')
    const finalTitle = title.trim() || (kind === 'exam' ? (presetName ?? '') : '') || (kind === 'topic' ? `${bookIds.length}-book bundle` : '')
    if (!finalTitle) return setError('Give the goal a name.')
    setBusy(true)
    void createFocusGoal({
      title: finalTitle,
      kind,
      presetKey: kind === 'exam' ? presetKey : null,
      bookIds: kind === 'topic' ? bookIds : null,
      targetDate: targetDate || null,
    })
      .then((g) => {
        if (g) onDone()
        else setError('Could not save the goal — check your connection and retry.')
      })
      .finally(() => setBusy(false))
  }

  return (
    <div className="rounded-xl border bg-muted/30 p-3">
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Goal type">
        {(['exam', 'topic'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              kind === k ? 'border-primary/60 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground',
            )}
          >
            {k === 'exam' ? 'Exam to crack' : 'Book bundle'}
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="goal-title" className="mb-1 block text-[11px] font-medium text-muted-foreground">
            Name (optional — filled from the exam when left empty)
          </label>
          <Input
            id="goal-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={kind === 'exam' ? 'Crack JEE Main · Mathematics' : 'Foundations first — finish both books'}
            maxLength={120}
            className="h-9 text-sm"
          />
        </div>

        {kind === 'exam' ? (
          <div className="sm:col-span-2">
            <label htmlFor="goal-exam" className="mb-1 block text-[11px] font-medium text-muted-foreground">Exam</label>
            <select
              id="goal-exam"
              value={presetKey}
              onChange={(e) => setPresetKey(e.target.value)}
              className="h-9 w-full rounded-md border bg-transparent px-2 text-sm"
            >
              <option value="">Pick an exam…</option>
              {Object.entries(
                planPayload.examCatalog.reduce<Record<string, typeof planPayload.examCatalog>>((acc, p) => {
                  ;(acc[p.category] ??= []).push(p)
                  return acc
                }, {}),
              ).map(([category, presets]) => (
                <optgroup key={category} label={category}>
                  {presets.map((p) => (
                    <option key={p.key} value={p.key}>{p.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        ) : (
          <div className="sm:col-span-2">
            <label htmlFor="goal-book" className="mb-1 block text-[11px] font-medium text-muted-foreground">
              Books in scope (picked {bookIds.length})
            </label>
            <select
              id="goal-book"
              value={bookPick}
              onChange={(e) => {
                if (e.target.value && !bookIds.includes(e.target.value)) setBookIds((b) => [...b, e.target.value])
                setBookPick('')
              }}
              className="h-9 w-full rounded-md border bg-transparent px-2 text-sm"
            >
              <option value="">Add a book…</option>
              {Object.entries(
                planPayload.bookCatalog.reduce<Record<string, typeof planPayload.bookCatalog>>((acc, b) => {
                  ;(acc[b.disciplineTitle] ??= []).push(b)
                  return acc
                }, {}),
              ).map(([discipline, books]) => (
                <optgroup key={discipline} label={discipline}>
                  {books.map((b) => (
                    <option key={b.bookId} value={b.bookId} disabled={bookIds.includes(b.bookId)}>{b.title}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            {bookIds.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {bookIds.map((id) => {
                  const b = planPayload.bookCatalog.find((x) => x.bookId === id)
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setBookIds((cur) => cur.filter((x) => x !== id))}
                      className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary hover:bg-primary/10"
                      aria-label={`Remove ${b?.title ?? id}`}
                    >
                      {b?.title ?? id} <X className="h-3 w-3" aria-hidden />
                    </button>
                  )
                })}
              </div>
            ) : null}
          </div>
        )}

        <div>
          <label htmlFor="goal-target" className="mb-1 block text-[11px] font-medium text-muted-foreground">Target date (optional)</label>
          <input
            id="goal-target"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="h-9 w-full rounded-md border bg-transparent px-2 text-sm"
          />
        </div>

        <div className="flex items-end justify-end gap-2 sm:col-span-2">
          {error ? <p className="mr-auto text-[11px] text-rose-600 dark:text-rose-400">{error}</p> : null}
          <Button size="sm" className="h-9 gap-1.5" disabled={busy} onClick={submit}>
            <Plus className="h-4 w-4" aria-hidden /> Save goal
          </Button>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Weak spots & patterns                                               */
/* ------------------------------------------------------------------ */

function WeakSpotsSection({ planPayload, planner }: { planPayload: FocusPlanResponse; planner: PlannerOutput }) {
  const { behavior } = planner
  const w = planPayload.weakness
  const hasWeakness = w.dueMistakes > 0 || w.weakQuizChapters.length > 0

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Gauge className="h-4 w-4 text-primary" aria-hidden /> Weak spots &amp; skipping patterns
        </CardTitle>
        <p className="text-xs leading-5 text-muted-foreground">
          The honest self-analysis of your previous to-dos and focus history — rules, not guesses. The same
          findings already shaped today&apos;s plan above.
        </p>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <StatChip label="Overdue now" value={String(behavior.stats.openOverdue)} warn={behavior.stats.openOverdue > 0} />
          <StatChip
            label="Dropped rate"
            value={behavior.stats.droppedRate === null ? '—' : `${Math.round(behavior.stats.droppedRate * 100)}%`}
            warn={(behavior.stats.droppedRate ?? 0) >= 0.4}
          />
          <StatChip
            label="Estimate bias"
            value={
              behavior.stats.estimateBias === 'unproven'
                ? 'unproven'
                : `${behavior.stats.estimateBias} (${behavior.stats.estimateRatio?.toFixed(2) ?? ''}×)`
            }
            warn={behavior.stats.estimateBias === 'under'}
          />
          <StatChip label="Quiet days / 14" value={String(behavior.stats.quietDays14)} warn={behavior.stats.quietDays14 >= 5} />
        </div>

        {behavior.patterns.length > 0 ? (
          <ul className="space-y-2" aria-label="Behaviour patterns">
            {behavior.patterns.map((p) => (
              <li key={p.id} className={cn('rounded-lg border px-3 py-2 text-xs leading-5', TONE_STYLE[p.tone])}>
                {p.text}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-dashed bg-card/40 px-3 py-3 text-xs text-muted-foreground">
            No pattern worth reporting yet — keep using the hub; the engine needs a couple of weeks of honest
            rows before it can say anything true about you.
          </p>
        )}

        {hasWeakness ? (
          <div className="space-y-2 rounded-xl border bg-muted/30 p-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden /> Live weakness census
            </p>
            {w.dueMistakes > 0 ? (
              <div className="text-xs">
                <p className="text-muted-foreground">
                  <strong className="font-semibold text-foreground">{w.dueMistakes}</strong> mistake cards due in the bank
                  {w.dueMistakesByChapter.length > 0 ? ' — heaviest chapters:' : ''}
                </p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {w.dueMistakesByChapter.map((c) => (
                    <a
                      key={c.key}
                      href={c.url}
                      className="inline-flex items-center gap-1 rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-medium text-orange-700 hover:bg-orange-500/20 dark:text-orange-300"
                    >
                      {c.title} · {c.count}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
            {w.weakQuizChapters.length > 0 ? (
              <div className="text-xs">
                <p className="text-muted-foreground">Quiz accuracy below 60% in:</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {w.weakQuizChapters.map((c) => (
                    <a
                      key={c.key}
                      href={c.url}
                      className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 hover:bg-amber-500/20 dark:text-amber-300"
                    >
                      {c.title} · {c.accuracy}%
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <p className="flex items-center gap-1.5 text-[11px] leading-4 text-muted-foreground">
          {behavior.stats.activeDays14 >= 7 ? (
            <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
          )}
          {behavior.stats.activeDays14} of the last 14 days had a focus bell — every pattern above traces to
          the same verified engine that computes your stats.
        </p>
      </CardContent>
    </Card>
  )
}

function StatChip({ label, value, warn }: { label: string; value: string; warn: boolean }) {
  return (
    <div className={cn('rounded-lg border px-3 py-2', warn ? 'border-amber-500/40 bg-amber-500/10' : 'border-border bg-muted/30')}>
      <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums">{value}</p>
    </div>
  )
}
