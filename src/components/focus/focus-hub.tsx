'use client'

/**
 * Focus — the Focus Hub shell (/focus, owner chat directive 2026-11-18).
 *
 * The sixth primary surface: a very advanced study to-do integrated with
 * a pomodoro engine. Left: the task list (mark, estimate, link, jump) and
 * the stats census. Right rail (sticky): the wall-clock-honest timer plus
 * the engine's own notes — what it thinks you should focus on next.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { BarChart3, Crosshair, Lightbulb, ListTodo, Loader2, Sparkles, Target, Timer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { useRevisionBadge } from '@/components/revision/revision-store'
import { fetchFocusOverview, fetchFocusPlan } from '@/lib/focus/client-api'
import { buildInsights, buildStats } from '@/lib/focus/focus-engine'
import { runPlanner, type PlannerOutput } from '@/lib/focus/planner'
import type { FocusOverviewResponse, FocusPlanResponse } from '@/lib/focus/types'
import { useFocusTimer } from './focus-store'
import { setHubPresent, useTimerNotes } from './timer-runtime'
import { PomodoroTimer } from './pomodoro-timer'
import { TaskList } from './task-list'
import { StatsTab } from './stats-tab'
import { PlanTab } from './plan-tab'
import { cn } from '@/lib/utils'

const TONE_STYLE = {
  info: 'border-border bg-muted/40',
  nudge: 'border-amber-500/40 bg-amber-500/10',
  praise: 'border-emerald-500/40 bg-emerald-500/10',
} as const

export function FocusHub() {
  const refreshBadge = useRevisionBadge((s) => s.refresh)
  const [overview, setOverview] = useState<FocusOverviewResponse | null>(null)
  const [planData, setPlanData] = useState<FocusPlanResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [tab, setTab] = useState<'todo' | 'plan' | 'stats'>('todo')
  const taskId = useFocusTimer((s) => s.taskId)
  const startTimer = useFocusTimer((s) => s.start)
  const settings = useFocusTimer((s) => s.settings)
  const updateSettings = useFocusTimer((s) => s.updateSettings)

  const reload = useCallback(async () => {
    const [data, plan] = await Promise.all([fetchFocusOverview(), fetchFocusPlan()])
    if (data) setError(null)
    else setError('Could not load your to-do and focus data. Check your connection and retry.')
    setOverview(data)
    setPlanData(plan)
    setLoading(false)
  }, [])

  useEffect(() => {
    /* post-mount rehydrate (skipHydration) — no SSR mismatch; expiry and
     * the bell are owned by the root-layout timer-runtime from here on */
    void useFocusTimer.persist.rehydrate()
    void reload()
  }, [reload])

  /* the hub is present — the runtime suppresses its off-hub toast while
   * this page shows the same news inline */
  useEffect(() => {
    setHubPresent(true)
    return () => setHubPresent(false)
  }, [])

  /* the runtime rang a bell and logged a study pass somewhere: refresh the
   * census (and the revision badge when the ledger actually wrote) */
  const noteSeq = useTimerNotes((s) => s.seq)
  const noteLedger = useTimerNotes((s) => s.ledger)
  useEffect(() => {
    if (noteSeq === 0) return
    void reload()
    if (noteLedger?.logged) void refreshBadge()
  }, [noteSeq, noteLedger, reload, refreshBadge])

  const stats = useMemo(
    () => buildStats(overview?.sessions ?? [], overview?.tasks ?? [], Date.now()),
    [overview],
  )
  const insights = useMemo(
    () => buildInsights(overview?.tasks ?? [], stats, Date.now()),
    [overview, stats],
  )

  /* the auto-plan engine (owner directive 2026-12-04): goals × real
   * history → today's plan, pure and client-side like the stats */
  const planner = useMemo<PlannerOutput | null>(() => {
    if (!planData || !overview) return null
    return runPlanner({
      now: Date.now(),
      goals: planData.goals,
      tasks: overview.tasks,
      sessions: overview.sessions,
      weakness: planData.weakness,
    })
  }, [planData, overview])

  const onFocusTask = useCallback(
    (id: string) => {
      const s = useFocusTimer.getState()
      if (s.running && s.taskId === id) return
      startTimer(id)
    },
    [startTimer],
  )

  if (loading && !overview) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" aria-hidden />
        <span className="ml-2 text-sm text-muted-foreground">Loading your plan…</span>
      </div>
    )
  }

  if ((error || !overview) && !loading) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center sm:px-6">
        <p className="font-reading text-xl font-bold">Something went wrong</p>
        <p className="mt-2 text-sm text-muted-foreground">{error ?? 'Your focus data could not be loaded.'}</p>
        <Button onClick={() => void reload()} className="mt-6">Retry</Button>
      </div>
    )
  }

  if (!overview) return null

  return (
    <div className="mx-auto w-full max-w-page px-4 pb-16 pt-8 sm:px-6">
      <header className="mb-6">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground hover:underline">Library</Link>
          <span aria-hidden>/</span>
          <span className="text-foreground/80">Focus</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-sm">
            <Timer className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <h1 className="font-reading text-2xl font-bold tracking-tight sm:text-3xl">Focus Hub</h1>
            <p className="text-sm text-muted-foreground">
              Your study to-do × the pomodoro engine — declare your{' '}
              <button type="button" onClick={() => setTab('plan')} className="text-primary hover:underline">goals</button>, and the engine builds each day from your real history.
            </p>
          </div>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 order-2 lg:order-1">
          <Tabs value={tab} onValueChange={(v) => setTab(v as 'todo' | 'plan' | 'stats')}>
            <TabsList className="mb-4 h-auto w-full flex-wrap justify-start gap-1 sm:h-9 sm:w-auto sm:justify-center">
              <TabsTrigger value="todo" className="gap-1.5">
                <ListTodo className="h-4 w-4" aria-hidden /> To-do
              </TabsTrigger>
              <TabsTrigger value="plan" className="gap-1.5">
                <Sparkles className="h-4 w-4" aria-hidden /> Auto-plan
                {planner && planner.summary.pending > 0 ? (
                  <span className="rounded-full border border-primary/40 bg-primary/10 px-1.5 text-[10px] font-semibold tabular-nums text-primary">
                    {planner.summary.pending}
                  </span>
                ) : null}
              </TabsTrigger>
              <TabsTrigger value="stats" className="gap-1.5">
                <BarChart3 className="h-4 w-4" aria-hidden /> Stats
              </TabsTrigger>
            </TabsList>
            <TabsContent value="todo">
              <TaskList
                tasks={overview.tasks}
                activeTaskId={taskId}
                onChanged={() => void reload()}
                onFocusTask={onFocusTask}
              />
            </TabsContent>
            <TabsContent value="plan">
              {planData && planner ? (
                <PlanTab planPayload={planData} planner={planner} onChanged={() => void reload()} />
              ) : (
                <p className="rounded-xl border border-dashed bg-card/40 p-5 text-sm text-muted-foreground">
                  The goal engine could not load. Check your connection and retry.
                </p>
              )}
            </TabsContent>
            <TabsContent value="stats">
              <StatsTab stats={stats} tasks={overview.tasks} />
            </TabsContent>
          </Tabs>
        </div>

        <aside className="order-1 space-y-4 lg:order-2 lg:sticky lg:top-20" aria-label="Pomodoro timer">
          <PomodoroTimer tasks={overview.tasks} />

          {/* the daily goal — the honest minutes-of-focus meter (0 = hidden) */}
          {settings.dailyGoalMin > 0 && stats && (
            <section aria-label="Daily goal" className="rounded-xl border bg-card p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-sm font-semibold">
                  <Crosshair className="h-4 w-4 text-primary" aria-hidden /> Today&apos;s goal
                </p>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {stats.today.focusMins}/{settings.dailyGoalMin} min
                </span>
              </div>
              <Progress
                value={Math.min(100, Math.round((stats.today.focusMins / settings.dailyGoalMin) * 100))}
                aria-label={`Daily focus goal ${stats.today.focusMins} of ${settings.dailyGoalMin} minutes`}
                className="h-2"
              />
              <p className="mt-2 text-[11px] leading-4 text-muted-foreground">
                {stats.today.focusMins >= settings.dailyGoalMin ? (
                  <>Goal met — every further minute is surplus. Great day.</>
                ) : (
                  <>
                    {Math.max(1, settings.dailyGoalMin - stats.today.focusMins)} min to go — stopped
                    sessions count their honest seconds too.
                  </>
                )}{' '}
                <button
                  type="button"
                  onClick={() => updateSettings({ dailyGoalMin: 0 })}
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Turn off
                </button>
              </p>
            </section>
          )}

          <section aria-label="What the engine suggests" className="rounded-xl border bg-card p-4">
            <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
              <Lightbulb className="h-4 w-4 text-primary" aria-hidden /> The engine suggests
            </p>
            {insights.length === 0 ? (
              <p className="text-xs text-muted-foreground">Nothing to nag about — yet.</p>
            ) : (
              <ul className="space-y-2">
                {insights.map((i) => (
                  <li
                    key={i.id}
                    className={cn('rounded-lg border px-3 py-2 text-xs leading-5', TONE_STYLE[i.tone])}
                  >
                    {i.text}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-2 text-[11px] leading-4 text-muted-foreground">
              Rules, not guesses — the same pure engine that computes your stats: overdue first,
              cold starts, blown estimates, streaks.
            </p>
          </section>

          {/* the auto-plan summary (owner directive 2026-12-04) — the goal
           * engine's daily hand-off to the Plan tab */}
          {planner && planner.summary.headline ? (
            <section aria-label="Auto-plan summary" className="rounded-xl border border-primary/30 bg-primary/5 p-4">
              <p className="mb-1 flex items-center gap-1.5 text-sm font-semibold">
                <Target className="h-4 w-4 text-primary" aria-hidden /> The auto-plan is ready
              </p>
              <p className="text-xs leading-5 text-muted-foreground">
                {planner.summary.headline} Rescues first, then goal work sized to {planner.capacity.pomos}{' '}
                honest pomodoros.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-2.5 h-8 gap-1.5 px-3 text-xs"
                onClick={() => setTab('plan')}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden /> Review today&apos;s plan
              </Button>
            </section>
          ) : null}
        </aside>
      </div>
    </div>
  )
}
