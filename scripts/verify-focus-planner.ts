/**
 * verify-focus-planner.ts — pre-UI arithmetic verification for the Focus
 * Hub (study to-do × pomodoro, owner chat directive 2026-11-18).
 *
 * VERIFY-FIRST: every number the Focus Hub will show is checked here
 * BEFORE the UI is written — the pomodoro phase machine (long-every
 * cadence), settings bounds repair, the open-task ordering rule, the due
 * buckets, the stats census (today / week / streak / all-time / top
 * tasks, with complete-vs-stopped honesty), and the engine's insight
 * rules.
 *
 * Run: bun run scripts/verify-focus-planner.ts   (exit 1 on any failure)
 */
export {}

let pass = 0
let fail = 0
const failures: string[] = []

function check(name: string, condition: boolean): void {
  if (condition) {
    pass++
  } else {
    fail++
    failures.push(name)
  }
}

function eq<T>(name: string, actual: T, expected: T): void {
  const ok = JSON.stringify(actual) === JSON.stringify(expected)
  check(`${name} = ${JSON.stringify(expected)} (got ${JSON.stringify(actual)})`, ok)
}

/* ------------------------------------------------------------------ */
/* A. Settings                                                          */
/* ------------------------------------------------------------------ */
import {
  DEFAULT_SETTINGS,
  clampSettings,
  phaseLengthSecs,
  nextPhase,
  phaseWorthLogging,
  outcomeOf,
  dueBucket,
  orderTasks,
  estimateState,
  buildStats,
  buildInsights,
  formatClock,
  taskProgressLabel,
} from '../src/lib/focus/focus-engine'

eq('default settings', DEFAULT_SETTINGS, {
  focusMin: 25,
  shortMin: 5,
  longMin: 15,
  longEvery: 4,
  autoStartBreaks: false,
  autoStartFocus: false,
  sound: true,
  notify: true,
  dailyGoalMin: 0,
})

eq('clampSettings repairs a zero focus length', clampSettings({ focusMin: 0 }).focusMin, 1)
eq('clampSettings caps a runaway focus length', clampSettings({ focusMin: 999 }).focusMin, 90)
eq('clampSettings survives NaN by falling back', clampSettings({ focusMin: Number.NaN }).focusMin, 25)
eq('clampSettings lifts longEvery below the minimum', clampSettings({ longEvery: 1 }).longEvery, 2)
eq('clampSettings caps longEvery', clampSettings({ longEvery: 64 }).longEvery, 8)
eq('clampSettings on garbage → defaults', clampSettings(null), DEFAULT_SETTINGS)
eq('clampSettings keeps booleans', clampSettings({ autoStartBreaks: true, sound: false }),
  { ...DEFAULT_SETTINGS, autoStartBreaks: true, sound: false })

/* daily goal (the 2026-11-30 enhancement): 0 = off, snapped to 5s, floored at 15, capped at 480 */
eq('clampSettings keeps the goal off', clampSettings({ dailyGoalMin: 0 }).dailyGoalMin, 0)
eq('clampSettings snaps the goal to 5-minute steps', clampSettings({ dailyGoalMin: 62 }).dailyGoalMin, 60)
eq('clampSettings floors a tiny goal at 15', clampSettings({ dailyGoalMin: 7 }).dailyGoalMin, 15)
eq('clampSettings caps a runaway goal', clampSettings({ dailyGoalMin: 9_999 }).dailyGoalMin, 480)
eq('clampSettings survives goal NaN by falling back to off', clampSettings({ dailyGoalMin: Number.NaN }).dailyGoalMin, 0)
eq('clampSettings keeps a legal goal', clampSettings({ dailyGoalMin: 90 }).dailyGoalMin, 90)

eq('phaseLength focus', phaseLengthSecs('focus', DEFAULT_SETTINGS), 1500)
eq('phaseLength short', phaseLengthSecs('short', DEFAULT_SETTINGS), 300)
eq('phaseLength long', phaseLengthSecs('long', DEFAULT_SETTINGS), 900)

/* ------------------------------------------------------------------ */
/* B. The phase machine                                                 */
/* ------------------------------------------------------------------ */

eq('1st focus → short', nextPhase('focus', 0, DEFAULT_SETTINGS), { phase: 'short', cycleFocus: 1 })
eq('2nd focus → short', nextPhase('focus', 1, DEFAULT_SETTINGS), { phase: 'short', cycleFocus: 2 })
eq('3rd focus → short', nextPhase('focus', 2, DEFAULT_SETTINGS), { phase: 'short', cycleFocus: 3 })
eq('4th focus → LONG (longEvery 4)', nextPhase('focus', 3, DEFAULT_SETTINGS), { phase: 'long', cycleFocus: 4 })
eq('5th focus after reset → short', nextPhase('focus', 0, DEFAULT_SETTINGS).phase, 'short')
eq('short → focus', nextPhase('short', 2, DEFAULT_SETTINGS), { phase: 'focus', cycleFocus: 2 })
eq('long → focus AND cycle reset', nextPhase('long', 4, DEFAULT_SETTINGS), { phase: 'focus', cycleFocus: 0 })
eq('longEvery 2: 2nd focus → long', nextPhase('focus', 1, { ...DEFAULT_SETTINGS, longEvery: 2 }).phase, 'long')

eq('phaseWorthLogging: 59s focus is nothing yet', phaseWorthLogging('focus', 59), false)
eq('phaseWorthLogging: 60s focus is honest work', phaseWorthLogging('focus', 60), true)
eq('phaseWorthLogging: breaks never log', phaseWorthLogging('short', 300), false)
eq('outcomeOf natural → complete', outcomeOf(true), 'complete')
eq('outcomeOf early → stopped', outcomeOf(false), 'stopped')

/* ------------------------------------------------------------------ */
/* C. Due buckets + task ordering                                       */
/* ------------------------------------------------------------------ */

/* fixed "today": 2026-11-18 20:00 local — buckets are local-midnight maths */
const NOW = new Date(2026, 10, 18, 20, 0, 0, 0).getTime()
const DAY = 86_400_000
const todayStr = '2026-11-18'

eq('dueBucket: null → none', dueBucket({ dueDate: null }, NOW), 'none')
eq('dueBucket: today → today', dueBucket({ dueDate: todayStr }, NOW), 'today')
eq('dueBucket: tomorrow', dueBucket({ dueDate: '2026-11-19' }, NOW), 'tomorrow')
eq('dueBucket: later', dueBucket({ dueDate: '2026-11-25' }, NOW), 'later')
eq('dueBucket: yesterday → overdue', dueBucket({ dueDate: '2026-11-17' }, NOW), 'overdue')

eq('estimateState: 0 pomos → fresh', estimateState({ pomos: 0, estimate: 2 }), 'fresh')
eq('estimateState: 1 of 2 → working', estimateState({ pomos: 1, estimate: 2 }), 'working')
eq('estimateState: met → over', estimateState({ pomos: 2, estimate: 2 }), 'over')
eq('estimateState: blown → over', estimateState({ pomos: 5, estimate: 2 }), 'over')

function task(
  id: string,
  over: Partial<import('../src/lib/focus/types').TaskView>,
): import('../src/lib/focus/types').TaskView {
  return {
    id,
    title: `Task ${id}`,
    notes: null,
    link: null,
    priority: 'normal',
    estimate: 1,
    pomos: 0,
    focusSecs: 0,
    status: 'open',
    dueDate: null,
    createdAt: `2026-11-1${id}T00:00:00.000Z`,
    completedAt: null,
    origin: 'manual',
    planKey: null,
    goalId: null,
    goalTitle: null,
    ...over,
  }
}

const ORDER_FIXTURE = [
  task('a', { title: 'undated low', priority: 'low', createdAt: '2026-11-01T00:00:00.000Z' }),
  task('b', { title: 'later high', dueDate: '2026-11-25', priority: 'high' }),
  task('c', { title: 'tomorrow normal', dueDate: '2026-11-19' }),
  task('d', { title: 'today high', dueDate: todayStr, priority: 'high' }),
  task('e', { title: 'today normal', dueDate: todayStr }),
  task('f', { title: 'overdue low', dueDate: '2026-11-15', priority: 'low' }),
  task('g', { title: 'overdue high', dueDate: '2026-11-16', priority: 'high' }),
  task('h', { title: 'today high blown estimate', dueDate: todayStr, priority: 'high', pomos: 4, estimate: 2 }),
  task('i', { title: 'done task', status: 'done', completedAt: '2026-11-18T10:00:00.000Z' }),
]

eq('orderTasks: overdue → today → tomorrow → later → undated, priority inside',
  orderTasks(ORDER_FIXTURE, NOW).map((t) => t.id),
  ['g', 'f', 'd', 'h', 'e', 'c', 'b', 'a'])

eq('orderTasks drops non-open rows', orderTasks(ORDER_FIXTURE, NOW).some((t) => t.status !== 'open'), false)

/* ------------------------------------------------------------------ */
/* D. The stats census                                                  */
/* ------------------------------------------------------------------ */

import type { SessionRow, TaskView } from '../src/lib/focus/types'

function session(
  id: string,
  day: number,
  hour: number,
  kind: SessionRow['kind'],
  planned: number,
  actual: number,
  outcome: SessionRow['outcome'],
  taskId: string | null = null,
): SessionRow {
  const start = new Date(2026, 10, day, hour, 0, 0, 0).getTime()
  return {
    id,
    taskId,
    kind,
    plannedSecs: planned,
    actualSecs: actual,
    outcome,
    startedAt: new Date(start).toISOString(),
    endedAt: new Date(start + actual * 1000).toISOString(),
  }
}

const SESSIONS: SessionRow[] = [
  /* 2026-11-16 (−2 days): two complete bells → 50 min, 2 pomos */
  session('s1', 16, 10, 'focus', 1500, 1500, 'complete', 't1'),
  session('s2', 16, 23, 'focus', 1500, 1500, 'complete'), /* 23:00 start still lands on day 16 */
  /* 2026-11-17 (−1 day): one bell + one stopped-at-10-min → 35 min, 1 pomodoro */
  session('s3', 17, 9, 'focus', 1500, 1500, 'complete', 't1'),
  session('s4', 17, 11, 'focus', 1500, 600, 'stopped'),
  session('s5', 17, 12, 'short', 300, 300, 'complete'), /* breaks only count today */
  /* 2026-11-18 (today): one bell + a long break → 25 min, 1 pomodoro, 15 break min */
  session('s6', 18, 18, 'focus', 1500, 1500, 'complete', 't4'),
  session('s7', 18, 19, 'long', 900, 900, 'complete'),
  /* 2026-11-09 (−9 days): outside the week window, inside all-time */
  session('s8', 9, 12, 'focus', 1500, 1500, 'complete', 't5'),
]

const TASKS: TaskView[] = [
  task('t1', { title: 'AM-GM drills', priority: 'high', dueDate: '2026-11-15', estimate: 2, pomos: 3, focusSecs: 3000 }),
  task('t2', { title: 'Read 1.2 tonight', dueDate: todayStr }),
  task('t3', { title: 'Tomorrow plan', dueDate: '2026-11-19' }),
  task('t4', { title: 'Clear the inbox', priority: 'low', estimate: 4, pomos: 5, focusSecs: 1500 }),
  task('t5', { title: 'Finished thing', status: 'done', completedAt: '2026-11-18T09:00:00.000Z', focusSecs: 600, pomos: 1, estimate: 1 }),
  task('t6', { title: 'Old finished', status: 'done', completedAt: '2026-11-15T09:00:00.000Z', focusSecs: 0 }),
]

const stats = buildStats(SESSIONS, TASKS, NOW)

eq('today.focusMins', stats.today.focusMins, 25)
eq('today.pomos (only the bell that rang)', stats.today.pomos, 1)
eq('today.breakMins (long break today)', stats.today.breakMins, 15)
eq('today.tasksDone (completedAt lands today)', stats.today.tasksDone, 1)

eq('week window (7 days oldest-first)', stats.week.map((d) => d.date),
  ['2026-11-12', '2026-11-13', '2026-11-14', '2026-11-15', '2026-11-16', '2026-11-17', '2026-11-18'])
eq('week day −2: 50 min / 2 pomos', [stats.week[4]!.focusMins, stats.week[4]!.pomos], [50, 2])
eq('week day −1: 35 min / 1 pomodoro (stopped session honest)', [stats.week[5]!.focusMins, stats.week[5]!.pomos], [35, 1])
eq('week today: 25 min / 1 pomodoro', [stats.week[6]!.focusMins, stats.week[6]!.pomos], [25, 1])
eq('week empty days are zeroed', stats.week.slice(0, 4).map((d) => [d.focusMins, d.pomos]),
  [[0, 0], [0, 0], [0, 0], [0, 0]])

eq('streak: three consecutive focus days ending today', stats.streakDays, 3)
const noTodayStats = buildStats(SESSIONS.filter((s) => s.id !== 's6'), TASKS, NOW)
eq('streak alive from yesterday when today is empty', noTodayStats.streakDays, 2)
const gapStats = buildStats([session('s8', 9, 12, 'focus', 1500, 1500, 'complete')], TASKS, NOW)
eq('streak zero when the last focus day has a gap', gapStats.streakDays, 0)

eq('allTime.focusSecs (every focus row, complete + stopped)', stats.allTime.focusSecs, 8100)
eq('allTime.focusSessions (6 focus rows; breaks never count)', stats.allTime.focusSessions, 6)
eq('allTime.tasksDone', stats.allTime.tasksDone, 2)
eq('allTime.avgFocusMins (8100s / 6 sessions, rounds to 23)', stats.allTime.avgFocusMins, 23)
eq('allTime.bestDayMins + date (day −2: 50)', [stats.allTime.bestDayMins, stats.allTime.bestDayDate], [50, '2026-11-16'])
eq('allTime.longestSessionMins', stats.allTime.longestSessionMins, 25)

eq('topTasks by focusSecs with live rows',
  stats.topTasks.map((t) => [t.id, t.focusMins, t.status]),
  [['t1', 50, 'open'], ['t4', 25, 'open'], ['t5', 10, 'done']])
eq('topTasks caps at 5', buildStats(SESSIONS, [...Array(9)].map((_, i) => task(`x${i}`, { focusSecs: 100 * (9 - i) })), NOW).topTasks.length, 5)

/* ------------------------------------------------------------------ */
/* E. The engine's own insights                                         */
/* ------------------------------------------------------------------ */

const insights = buildInsights(TASKS, stats, NOW)
eq('insights: overdue nudge first (t1 alone is overdue)', insights[0]!,
  { id: 'overdue', tone: 'nudge', text: '1 task is overdue — reschedule them honestly or let them go.' })
eq('insights: over-estimate names the first blown task',
  insights[1]!.id === 'over-estimate' && insights[1]!.text.includes('“AM-GM drills” has run 3 of its planned 2'), true)
eq('insights: streak praise', insights[2]!.id, 'streak')
eq('insights: capped at 4', insights.length <= 4, true)
eq('insights: no cold-start when a bell rang today', insights.some((i) => i.id === 'cold-start'), false)

const coldStart = buildInsights(TASKS, { ...stats, today: { ...stats.today, pomos: 0 } }, NOW)
eq('insights: cold-start names the first task still under its estimate',
  coldStart.some((i) => i.id === 'cold-start' && i.text.includes('“Read 1.2 tonight”')), true)

const emptyPlan = buildInsights([], buildStats([], [], NOW), NOW)
eq('insights: empty plan', emptyPlan.map((i) => i.id), ['empty-plan'])

const allDone = buildInsights(
  [task('t5', { title: 'Finished thing', status: 'done', completedAt: '2026-11-18T09:00:00.000Z' })],
  buildStats([], [], NOW),
  NOW,
)
eq('insights: all-done praise', allDone.map((i) => i.id), ['all-done'])

/* ------------------------------------------------------------------ */
/* F. Presentational helpers + write contracts                          */
/* ------------------------------------------------------------------ */

eq('formatClock 25:00', formatClock(1500), '25:00')
eq('formatClock 00:05', formatClock(5), '00:05')
eq('formatClock never negative', formatClock(-3), '00:00')
eq('taskProgressLabel', taskProgressLabel(TASKS[0]!), '3 of 2 pomodoros · 50 min focused')

import type { LogSessionRequest } from '../src/lib/focus/types'
import type { EventKind } from '../src/lib/revision/types'
const ledgerWrite: LogSessionRequest = {
  taskId: 't1',
  kind: 'focus',
  plannedSecs: 1500,
  actualSecs: 1500,
  outcome: 'complete',
  startedAt: NOW,
  endedAt: NOW + 1500 * 1000,
}
eq('the session write contract carries honest seconds', [ledgerWrite.actualSecs, ledgerWrite.outcome], [1500, 'complete'])
const focusKind: EventKind = 'focus'
eq('the revision ledger accepts the focus event kind', focusKind, 'focus')

/* ------------------------------------------------------------------ */
/* G. The floating pomodoro icon — hover = how much time is left        */
/*    (owner chat directive 2026-11-18; pinned before any UI)           */
/* ------------------------------------------------------------------ */
import {
  floatingKind,
  floatingLeftMs,
  floatingPlannedMs,
  ringFraction,
  clockOfDayLabel,
  floatingAriaLabel,
  clampDrag,
  type FloatingTimerLike,
} from '../src/lib/focus/floating-view'

const G_NOW = 1_763_000_000_000
const base = (patch: Partial<FloatingTimerLike>): FloatingTimerLike => ({
  phase: 'focus',
  running: false,
  endsAt: null,
  remainingMs: null,
  phaseStartedAt: null,
  ...patch,
})

eq('float: kind running while the wall clock runs', floatingKind(base({ running: true, endsAt: G_NOW + 90_000, phaseStartedAt: G_NOW })), 'running')
eq('float: kind paused carries the stored remainder', floatingKind(base({ running: false, remainingMs: 63_000, phaseStartedAt: G_NOW })), 'paused')
eq('float: kind armed never started (phaseStartedAt null)', floatingKind(base({ running: false, remainingMs: 300_000 })), 'armed')
eq('float: kind idle fresh store', floatingKind(base({})), 'idle')
eq('float: corrupt running-without-endsAt degrades to idle', floatingKind(base({ running: true, endsAt: null })), 'idle')

eq('float: leftMs running reads the wall clock', floatingLeftMs(base({ running: true, endsAt: G_NOW + 90_000 }), DEFAULT_SETTINGS, G_NOW), 90_000)
eq('float: leftMs running expired clamps at zero', floatingLeftMs(base({ running: true, endsAt: G_NOW - 5_000 }), DEFAULT_SETTINGS, G_NOW), 0)
eq('float: leftMs paused shows the stored remainder', floatingLeftMs(base({ running: false, remainingMs: 63_000 }), DEFAULT_SETTINGS, G_NOW), 63_000)
eq('float: leftMs idle shows the full phase', floatingLeftMs(base({}), DEFAULT_SETTINGS, G_NOW), 1_500_000)
eq('float: plannedMs focus/short', [floatingPlannedMs(base({}), DEFAULT_SETTINGS), floatingPlannedMs(base({ phase: 'short' }), DEFAULT_SETTINGS)], [1_500_000, 300_000])

eq('float: ring half', ringFraction(750_000, 1_500_000), 0.5)
eq('float: ring clamps at full', ringFraction(2_000_000, 1_500_000), 1)
eq('float: ring zero-planned never NaN', [ringFraction(0, 0), ringFraction(Number.NaN, 1_500_000)], [0, 0])

/* clockOfDayLabel: both sides derive from the same local Date — any timezone agrees */
const D930 = new Date(2026, 10, 18, 9, 30, 0, 0).getTime()
const D2359 = new Date(2026, 10, 18, 23, 59, 0, 0).getTime()
eq('float: clockOfDayLabel 09:30', clockOfDayLabel(D930), '09:30')
eq('float: clockOfDayLabel 23:59', clockOfDayLabel(D2359), '23:59')

eq('float: aria running floors to whole minutes', floatingAriaLabel('running', 'focus', 720_000), 'Pomodoro: 12 minutes left in Focus')
eq('float: aria running under a minute is honest', floatingAriaLabel('running', 'focus', 45_000), 'Pomodoro: under a minute left in Focus')
eq('float: aria running time is up', floatingAriaLabel('running', 'focus', 0), 'Pomodoro: time is up in Focus')
eq('float: aria paused names the phase', floatingAriaLabel('paused', 'short', 63_000), 'Pomodoro paused — a minute left in Short break')
eq('float: aria armed states readiness', floatingAriaLabel('armed', 'long', 300_000), 'Pomodoro armed — 5 minutes of Long break ready')
eq('float: aria idle invites the hub', floatingAriaLabel('idle', 'focus', 0), 'Pomodoro idle — open the Focus Hub')

eq('float: drag clamp keeps the origin margin', clampDrag(-100, -100, 390, 844, 48), { x: 8, y: 8 })
eq('float: drag clamp keeps inside the viewport', clampDrag(500, 900, 390, 844, 48), { x: 334, y: 788 })
eq('float: drag clamp rounds to whole pixels', clampDrag(100.6, 200.4, 390, 844, 48), { x: 101, y: 200 })
eq('float: drag clamp on a tiny viewport still keeps it on screen', clampDrag(-50, -50, 60, 60, 48), { x: 8, y: 8 })
eq('float: header-safe clamp never parks on the header', clampDrag(-100, -100, 390, 844, 48, 80), { x: 8, y: 80 })
eq('float: header-safe clamp keeps the bottom edge honest', clampDrag(500, 900, 390, 844, 48, 80), { x: 334, y: 788 })

/* ------------------------------------------------------------------ */
/* H. Quick adjust — the ±minute buttons on the hover panel            */
/*    (owner chat directive 2026-11-18, later: "the icon should show  */
/*     more features like add more time, adjust time or play pause";  */
/*     pinned BEFORE any UI ships)                                    */
/* ------------------------------------------------------------------ */
import {
  quickAdjust,
  playPauseAriaLabel,
  adjustAriaLabel,
  stepLabel,
  QUICK_ADJUST_STEPS_MS,
  QUICK_ADJUST_MAX_MS,
  type QuickAdjustPatch,
} from '../src/lib/focus/floating-view'

eq('adjust: the steps the panel offers', [...QUICK_ADJUST_STEPS_MS], [-60_000, 60_000, 300_000])
eq('adjust: the tailored-length cap (4 h)', QUICK_ADJUST_MAX_MS, 240 * 60_000)

/* Fixture A — RUNNING, 10 min focused of a legacy 25-min phase (left 15 min) */
const rPlus = quickAdjust(
  base({ running: true, endsAt: G_NOW + 900_000, phaseStartedAt: G_NOW - 600_000 }),
  DEFAULT_SETTINGS, 300_000, G_NOW)
eq('adjust: running +5 pushes the end epoch and tailors the length', rPlus,
  { endsAt: G_NOW + 1_200_000, phasePlannedMs: 1_800_000 })
const rMinusDeep = quickAdjust(
  base({ running: true, endsAt: G_NOW + 900_000, phaseStartedAt: G_NOW - 600_000 }),
  DEFAULT_SETTINGS, -26 * 60_000, G_NOW)
eq('adjust: running −26 (beyond the left) clamps to end-now', rMinusDeep,
  { endsAt: G_NOW, phasePlannedMs: 600_000 })

/* THE honesty invariant: planned − left = truly focused time, every state */
const focusedOf = (p: QuickAdjustPatch): number =>
  p.phasePlannedMs - (p.endsAt !== undefined ? p.endsAt - G_NOW : (p.remainingMs ?? 0))
eq('adjust: +5 keeps planned − left = 10 min truly focused', focusedOf(rPlus!), 600_000)
eq('adjust: the deep −26 clamp also keeps exactly the 10 min focused', focusedOf(rMinusDeep!), 600_000)

/* Fixture B — PAUSED with 63 s stored (phaseStartedAt carries the past) */
const pPlus = quickAdjust(
  base({ running: false, remainingMs: 63_000, phaseStartedAt: G_NOW - 300_000 }),
  DEFAULT_SETTINGS, 60_000, G_NOW)
eq('adjust: paused +1 grows the stored remainder', pPlus,
  { remainingMs: 123_000, phasePlannedMs: 1_560_000 })
const pMinusDeep = quickAdjust(
  base({ running: false, remainingMs: 63_000, phaseStartedAt: G_NOW - 300_000 }),
  DEFAULT_SETTINGS, -300_000, G_NOW)
eq('adjust: paused −5 clamps the remainder at zero (planned keeps elapsed)', pMinusDeep,
  { remainingMs: 0, phasePlannedMs: 1_437_000 })

/* Fixture C — ARMED short break, never started */
const aPlus = quickAdjust(
  base({ phase: 'short', remainingMs: 300_000, phasePlannedMs: 300_000 }),
  DEFAULT_SETTINGS, 60_000, G_NOW)
eq('adjust: armed +1 grows the armed remainder and its tailored length', aPlus,
  { remainingMs: 360_000, phasePlannedMs: 360_000 })

/* Fixture D/E — idle and corrupt rows: nothing to adjust */
eq('adjust: idle offers nothing', quickAdjust(base({}), DEFAULT_SETTINGS, 60_000, G_NOW), null)
eq('adjust: corrupt running-without-endsAt degrades to nothing',
  quickAdjust(base({ running: true, endsAt: null }), DEFAULT_SETTINGS, 60_000, G_NOW), null)

/* Fixture F — the 4 h cap: +5 on a maxed phase is an honest no-op */
const capped = quickAdjust(
  base({ running: true, endsAt: G_NOW + 14_400_000, phasePlannedMs: 14_400_000 }),
  DEFAULT_SETTINGS, 300_000, G_NOW)
eq('adjust: the cap pins the patch (a no-op at 4 h)', capped,
  { endsAt: G_NOW + 14_400_000, phasePlannedMs: 14_400_000 })

/* the ring rides the tailored length — a +5 refills toward full, a clamp empties */
eq('adjust: planned reads the tailored length',
  floatingPlannedMs(base({ phasePlannedMs: 1_800_000 }), DEFAULT_SETTINGS), 1_800_000)
eq('adjust: the ring after +5 (20 left of a 30-min phase)', ringFraction(1_200_000, 1_800_000), 1_200_000 / 1_800_000)
eq('adjust: the ring after the end-now clamp', ringFraction(0, 600_000), 0)

/* the control labels */
eq('adjust: play/pause label per state', [
  playPauseAriaLabel('running'), playPauseAriaLabel('paused'),
  playPauseAriaLabel('armed'), playPauseAriaLabel('idle')], [
  'Pause the pomodoro', 'Resume the pomodoro',
  'Start the armed phase', 'Start a focus block'])
eq('adjust: step faces (a true minus, never a hyphen)', [
  stepLabel(-60_000), stepLabel(60_000), stepLabel(300_000)], ['\u22121', '+1', '+5'])
eq('adjust: step aria labels', [
  adjustAriaLabel(-60_000), adjustAriaLabel(60_000), adjustAriaLabel(300_000)], [
  'Subtract one minute from the phase', 'Add one minute to the phase', 'Add five minutes to the phase'])

/* ------------------------------------------------------------------ */
/* H. Auto-logged tasks (owner chat directive 2026-12-04) — the          */
/*    planKey namespace parser the server writer and the UI share        */
/* ------------------------------------------------------------------ */
import { AUTO_LOG_LABELS, autoLogKindOf } from '../src/lib/focus/focus-engine'

eq('auto-log: manual rows carry no kind', autoLogKindOf({ origin: 'manual', planKey: null }), null)
eq('auto-log: planner rows are never auto-logged',
  autoLogKindOf({ origin: 'planner', planKey: 'study:chapter:geometry:11' }), null)
eq('auto-log: auto origin but no planKey', autoLogKindOf({ origin: 'auto', planKey: null }), null)
eq('auto-log: lesson completion', autoLogKindOf({ origin: 'auto', planKey: 'auto:complete:lesson:fm-comparing-ordering-numbers' }), 'complete')
eq('auto-log: chapter completion (refId keeps its own colon)',
  autoLogKindOf({ origin: 'auto', planKey: 'auto:complete:chapter:geometry:11' }), 'complete')
eq('auto-log: revision (event key carries the timestamp)',
  autoLogKindOf({ origin: 'auto', planKey: 'auto:revise:lesson:os-the-manager-layer-and-its-illusions:1762302245000' }), 'revise')
eq('auto-log: exam attempt', autoLogKindOf({ origin: 'auto', planKey: 'auto:exam:clx1a2b3c' }), 'exam')
eq('auto-log: composed practice paper', autoLogKindOf({ origin: 'auto', planKey: 'auto:paper:clx4d5e6f' }), 'paper')
eq('auto-log: adaptive drill', autoLogKindOf({ origin: 'auto', planKey: 'auto:drill:clx7g8h9i' }), 'drill')
eq('auto-log: unknown namespace under auto:', autoLogKindOf({ origin: 'auto', planKey: 'auto:other:xyz' }), null)
eq('auto-log: labels are the five the UI chips render', AUTO_LOG_LABELS, {
  complete: 'Completed',
  revise: 'Revised',
  exam: 'Exam',
  paper: 'Practice paper',
  drill: 'Drill',
})
eq('auto-log: the namespace never collides with planner keys', [
  'auto:complete:lesson:x',
  'auto:revise:chapter:geometry:11:1',
  'auto:exam:a',
  'auto:paper:a',
  'auto:drill:a',
].every((k) => !/^(study|revise|practice):chapter:[a-z0-9-]+:\d+$|^mistakes:bank$/.test(k)), true)

/* ------------------------------------------------------------------ */
console.log(`\nverify-focus-planner: ${pass} pass / ${fail} fail`)
if (fail > 0) {
  console.error(failures.join('\n'))
  process.exit(1)
}
