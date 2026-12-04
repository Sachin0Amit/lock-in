/**
 * Focus — the auto-plan engine (pure, isomorphic, zero IO).
 *
 * Owner chat directive 2026-12-04: "an engine where I declare my goals or
 * the exams I want to crack — maybe several — and it builds my daily
 * to-do list automatically, from my real history: my weak spots, the
 * things I keep skipping."
 *
 * The planner runs CLIENT-SIDE (same pattern as buildStats) so "today" is
 * the learner's local day. Inputs: the plan payload (active goals with
 * resolved chapter state + the weakness census) and the focus overview
 * (tasks + sessions). Outputs, all deterministic — pinned by
 * scripts/verify-focus-autoplan.ts BEFORE the UI renders a number:
 *
 *  1. buildBehavior — the honest self-analysis: overdue piles, dropped
 *     rates, estimate calibration (pomos/estimate median), quiet days,
 *     neglected books, weekday completion dips. Every pattern is a rule,
 *     never a guess.
 *  2. buildCapacity — today's honest size from the last 14 days of real
 *     bells (never a default once history exists).
 *  3. buildGoalProgress — coverage, needed chapters/day and pace versus
 *     the actual recent rate, per active goal.
 *  4. buildDailyPlan — the ranked suggestions: overdue rescues first, then
 *     urgency-weighted goal slots (revision due > next chapter > practice
 *     weakness), one global mistake-bank item. Every item carries its
 *     WHY, its calibrated pomodoro estimate, and a stable planKey the
 *     apply endpoint can dedupe and dismiss against.
 */
import { dueBucket, localDateOf, startOfDay } from './focus-engine'
import type {
  GoalChapterState,
  GoalView,
  LinkKind,
  PlanWeakness,
  Priority,
  SessionRow,
  TaskView,
} from './types'

const DAY = 86_400_000

/* ------------------------------------------------------------------ */
/* Contracts                                                           */
/* ------------------------------------------------------------------ */

export type PlanKind = 'overdue-rescue' | 'study' | 'revise' | 'practice' | 'mistakes'

export interface PlanSuggestion {
  /** stable suggestion key — the apply endpoint's dedupe/dismissal handle */
  planKey: string
  kind: PlanKind
  title: string
  reason: string
  estimate: number
  priority: Priority
  goalId: string | null
  goalTitle: string | null
  /** the to-do link (chapter deep-link) when accepted */
  link: { kind: LinkKind; refId: string } | null
  /** display chip for the suggestion row */
  target: { label: string; url: string } | null
  /** overdue-rescue only: the existing task this item rescues */
  taskId: string | null
}

export interface BehaviorPattern {
  /** 'overdue-pile' | 'quiet-days' | 'neglected-book' | 'estimate-bias' | 'dropped-rate' | 'weekday-dip' | 'praise' */
  id: string
  tone: 'info' | 'nudge' | 'praise'
  text: string
}

export interface BehaviorStats {
  openOverdue: number
  /** null until 5+ closed tasks exist */
  droppedRate: number | null
  /** median pomos/estimate; null until 3+ tasks have run pomodoros */
  estimateRatio: number | null
  estimateBias: 'under' | 'over' | 'calibrated' | 'unproven'
  quietDays14: number
  activeDays14: number
}

export interface BehaviorReport {
  patterns: BehaviorPattern[]
  stats: BehaviorStats
}

export interface PlannerCapacity {
  pomos: number
  basis: 'history' | 'default'
  note: string
}

export type GoalPace = 'ahead' | 'on-track' | 'behind' | 'untracked'

export interface GoalProgress {
  goalId: string
  title: string
  daysLeft: number | null
  chaptersInScope: number
  chaptersStudied: number
  remaining: number
  coveragePct: number
  dueChapters: number
  weakChapters: number
  /** chapters newly studied in the last 14 days / 14 (2dp) */
  recentRate: number
  /** ceil(remaining / daysLeft); null when open-ended or no days left */
  neededPerDay: number | null
  pace: GoalPace
}

export interface PlannerOutput {
  /** the local day this plan was generated for (YYYY-MM-DD) */
  today: string
  behavior: BehaviorReport
  capacity: PlannerCapacity
  goalProgress: GoalProgress[]
  plan: PlanSuggestion[]
  summary: { pending: number; headline: string | null }
}

export interface PlannerInput {
  now: number
  goals: GoalView[]
  tasks: TaskView[]
  sessions: SessionRow[]
  weakness: PlanWeakness
}

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const

function median(nums: number[]): number | null {
  if (nums.length === 0) return null
  const s = [...nums].sort((a, b) => a - b)
  const mid = Math.floor(s.length / 2)
  return s.length % 2 === 1 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v))
}

/** days between two local YYYY-MM-DD strings (b - a), floor semantics */
function daysBetween(a: string, b: string): number {
  return Math.round((startOfDay(b) - startOfDay(a)) / DAY)
}

/* ------------------------------------------------------------------ */
/* 1. Behavior — the honest self-analysis                              */
/* ------------------------------------------------------------------ */

export function buildBehavior(input: PlannerInput): BehaviorReport {
  const { now, tasks, sessions, goals } = input
  const today = localDateOf(now)
  const open = tasks.filter((t) => t.status === 'open')
  const openOverdue = open.filter((t) => dueBucket(t, now) === 'overdue')

  /* dropped rate — only honest once a handful of tasks have closed */
  const closed = tasks.filter((t) => t.status === 'done' || t.status === 'dropped')
  const dropped = closed.filter((t) => t.status === 'dropped').length
  const droppedRate = closed.length >= 5 ? Math.round((dropped / closed.length) * 100) / 100 : null

  /* estimate calibration — median pomos/estimate over tasks that ran */
  const ratioSource = tasks.filter((t) => t.pomos > 0 && t.estimate > 0)
  const estimateRatio = ratioSource.length >= 3 ? median(ratioSource.map((t) => t.pomos / t.estimate)) : null
  let estimateBias: BehaviorStats['estimateBias'] = 'unproven'
  if (estimateRatio !== null) {
    estimateBias = estimateRatio >= 1.25 ? 'under' : estimateRatio <= 0.75 ? 'over' : 'calibrated'
  }

  /* the last 14 local days: active vs quiet (a day is active when a focus
   * session row exists — rows only exist for ≥60s honest work) */
  const activeDays = new Set<string>()
  for (const s of sessions) {
    if (s.kind !== 'focus') continue
    activeDays.add(localDateOf(new Date(s.startedAt).getTime()))
  }
  let activeDays14 = 0
  const todayStart = startOfDay(today)
  for (let i = 0; i < 14; i++) {
    if (activeDays.has(localDateOf(todayStart - i * DAY))) activeDays14 += 1
  }
  const quietDays14 = 14 - activeDays14

  /* weekday completion dips — done tasks by weekday of completion */
  const doneByWeekday = new Array<number>(7).fill(0)
  let totalDone = 0
  for (const t of tasks) {
    if (t.status !== 'done' || !t.completedAt) continue
    doneByWeekday[new Date(t.completedAt).getDay()] += 1
    totalDone += 1
  }
  const maxDone = Math.max(...doneByWeekday)
  const weekdayDip: number | null =
    totalDone >= 8 && maxDone >= 3 && doneByWeekday.some((n) => n === 0)
      ? doneByWeekday.findIndex((n) => n === 0)
      : null

  /* neglected books — in an active goal's scope, started, untouched 14d */
  let neglected: { title: string; studied: number } | null = null
  for (const g of goals) {
    if (g.status !== 'active') continue
    const byBook = new Map<string, { title: string; studied: number; lastAt: number }>()
    for (const c of g.chapters) {
      if (!c.studied || c.lastAt === null) continue
      const cur = byBook.get(c.bookId) ?? { title: c.bookTitle, studied: 0, lastAt: 0 }
      cur.studied += 1
      cur.lastAt = Math.max(cur.lastAt, c.lastAt)
      byBook.set(c.bookId, cur)
    }
    for (const b of byBook.values()) {
      if (b.studied < 1 || b.lastAt >= now - 14 * DAY) continue
      if (!neglected || b.studied > neglected.studied) neglected = { title: b.title, studied: b.studied }
    }
  }

  /* ---------------- the patterns (rules, capped at 5) --------------- */
  const patterns: BehaviorPattern[] = []
  const push = (p: BehaviorPattern) => {
    if (patterns.length < 5) patterns.push(p)
  }

  if (openOverdue.length >= 3) {
    const oldest = [...openOverdue].sort((a, b) =>
      (a.dueDate ?? '').localeCompare(b.dueDate ?? '') || a.createdAt.localeCompare(b.createdAt),
    )[0]!
    const days = oldest.dueDate ? Math.max(1, daysBetween(oldest.dueDate, today)) : 1
    push({
      id: 'overdue-pile',
      tone: 'nudge',
      text: `${openOverdue.length} open tasks are overdue — “${oldest.title}” has waited the longest (${days} days). The plan puts rescues first today.`,
    })
  }

  if (quietDays14 >= 5) {
    push({
      id: 'quiet-days',
      tone: 'nudge',
      text: `Only ${activeDays14} of the last 14 days saw a focus bell — today's plan is sized small so starting is the easy part.`,
    })
  }

  if (neglected) {
    push({
      id: 'neglected-book',
      tone: 'info',
      text: `You haven't touched ${neglected.title} in over two weeks — its next chapter keeps its place in today's plan.`,
    })
  }

  if (estimateBias === 'under') {
    push({
      id: 'estimate-bias',
      tone: 'info',
      text: `Your tasks run ~${estimateRatio!.toFixed(1)}× the pomodoros you plan — generated estimates now carry one extra pomodoro.`,
    })
  } else if (estimateBias === 'over') {
    push({
      id: 'estimate-bias',
      tone: 'info',
      text: 'You finish tasks in fewer pomodoros than you plan — generated estimates stay lean.',
    })
  }

  if (droppedRate !== null && droppedRate >= 0.4) {
    push({
      id: 'dropped-rate',
      tone: 'info',
      text: `You drop ${Math.round(droppedRate * 100)}% of the tasks you close — the planner keeps today's list short.`,
    })
  }

  if (weekdayDip !== null) {
    push({
      id: 'weekday-dip',
      tone: 'info',
      text: `No task has ever been completed on a ${WEEKDAYS[weekdayDip]!} — the engine schedules that day lighter.`,
    })
  }

  if (
    openOverdue.length === 0 &&
    (droppedRate === null || droppedRate < 0.25) &&
    activeDays14 >= 7
  ) {
    push({
      id: 'praise',
      tone: 'praise',
      text: 'No overdue pile and a steady bell — the planner trusts you with a fuller day today.',
    })
  }

  return {
    patterns,
    stats: {
      openOverdue: openOverdue.length,
      droppedRate,
      estimateRatio: estimateRatio === null ? null : Math.round(estimateRatio * 100) / 100,
      estimateBias,
      quietDays14,
      activeDays14,
    },
  }
}

/* ------------------------------------------------------------------ */
/* 2. Capacity — today's honest size                                   */
/* ------------------------------------------------------------------ */

export function buildCapacity(sessions: SessionRow[], now: number): PlannerCapacity {
  const today = localDateOf(now)
  const todayStart = startOfDay(today)
  const pomosByDay = new Map<string, number>()
  for (const s of sessions) {
    if (s.kind !== 'focus' || s.outcome !== 'complete') continue
    const day = localDateOf(new Date(s.startedAt).getTime())
    pomosByDay.set(day, (pomosByDay.get(day) ?? 0) + 1)
  }
  let sum = 0
  let days = 0
  for (let i = 0; i < 14; i++) {
    const day = localDateOf(todayStart - i * DAY)
    const n = pomosByDay.get(day) ?? 0
    if (n > 0) days += 1
    sum += n
  }
  /* history is trusted once at least 3 days rang a bell; until then the
   * honest answer is "we don't know you yet" — a 6-pomodoro default */
  if (days >= 3) {
    const mean = sum / 14
    const pomos = clamp(Math.round(mean * 1.15), 2, 12)
    return {
      pomos,
      basis: 'history',
      note: `From your last 14 days (${sum} bells over ${days} active days) — sized at ~1.15× your real daily mean.`,
    }
  }
  return {
    pomos: 6,
    basis: 'default',
    note: 'Not enough history yet — a 6-pomodoro day until your real bells calibrate this.',
  }
}

/* ------------------------------------------------------------------ */
/* 3. Goal progress                                                    */
/* ------------------------------------------------------------------ */

export function buildGoalProgress(goals: GoalView[], now: number): GoalProgress[] {
  const today = localDateOf(now)
  const out: GoalProgress[] = []
  for (const g of goals) {
    if (g.status !== 'active') continue
    const chapters = g.chapters
    const studied = chapters.filter((c) => c.studied)
    const remaining = chapters.length - studied.length
    const dueChapters = studied.filter((c) => c.dueAt !== null && c.dueAt <= now).length
    const weakChapters = studied.filter((c) => c.mastery !== null && c.mastery < 40).length

    const daysLeft = g.targetDate === null ? null : daysBetween(today, g.targetDate)

    const recentWindow = now - 14 * DAY
    const recentStudied = chapters.filter((c) => c.firstAt !== null && c.firstAt >= recentWindow).length
    const recentRate = Math.round((recentStudied / 14) * 100) / 100

    let neededPerDay: number | null = null
    if (daysLeft !== null && daysLeft > 0) neededPerDay = Math.ceil(remaining / daysLeft)

    let pace: GoalPace = 'untracked'
    if (remaining === 0) {
      pace = 'ahead'
    } else if (daysLeft !== null && daysLeft <= 0) {
      pace = 'behind'
    } else if (neededPerDay !== null) {
      if (recentRate >= neededPerDay * 1.15) pace = 'ahead'
      else if (recentRate < neededPerDay * 0.85) pace = 'behind'
      else pace = 'on-track'
    }

    out.push({
      goalId: g.id,
      title: g.title,
      daysLeft,
      chaptersInScope: chapters.length,
      chaptersStudied: studied.length,
      remaining,
      coveragePct: chapters.length > 0 ? Math.round((studied.length / chapters.length) * 100) : 0,
      dueChapters,
      weakChapters,
      recentRate,
      neededPerDay,
      pace,
    })
  }
  return out
}

/* ------------------------------------------------------------------ */
/* 4. The daily plan                                                   */
/* ------------------------------------------------------------------ */

/** Urgency weight from the days left before the target date. */
export function goalWeight(daysLeft: number | null): number {
  if (daysLeft === null) return 0.7
  if (daysLeft <= 0) return 3.5
  if (daysLeft <= 7) return 3.0
  if (daysLeft <= 14) return 2.2
  if (daysLeft <= 30) return 1.6
  if (daysLeft <= 60) return 1.3
  if (daysLeft <= 90) return 1.0
  return 0.85
}

/** Remaining-work pressure: 0.5 when the scope is done, up to 1.5. */
export function goalPressure(remaining: number): number {
  if (remaining === 0) return 0.5
  if (remaining <= 20) return 1 + (remaining / 20) * 0.5
  return 1.5
}

/** The calibrated pomodoro estimate for studying one chapter. */
export function studyEstimate(words: number, bias: BehaviorStats['estimateBias']): number {
  const base = clamp(Math.ceil(words / 1100) + 1, 1, 6)
  if (bias === 'under') return clamp(base + 1, 1, 8)
  if (bias === 'over') return clamp(base - 1, 1, 8)
  return clamp(base, 1, 8)
}

function revisionEstimate(words: number): number {
  return words > 2500 ? 2 : 1
}

interface GoalSlotPlan {
  goal: GoalView
  items: PlanSuggestion[]
}

export function buildDailyPlan(input: PlannerInput, capacity: PlannerCapacity, bias: BehaviorStats['estimateBias']): PlanSuggestion[] {
  const { now, goals, tasks, weakness } = input
  const today = localDateOf(now)

  /* ---------------- dedupe sets (all honest, all from real rows) --- */
  const dismissedToday = new Set<string>()
  const openPlanKeys = new Set<string>()
  const openChapterLinks = new Set<string>()
  for (const t of tasks) {
    if (t.status !== 'open') {
      if (t.status === 'dropped' && t.origin === 'planner' && t.planKey && t.dueDate === today) {
        dismissedToday.add(t.planKey)
      }
      continue
    }
    if (t.planKey) openPlanKeys.add(t.planKey)
    if (t.link?.kind === 'chapter') openChapterLinks.add(t.link.refId)
  }

  /* ---------------- goal ordering + slot distribution -------------- */
  const active = goals.filter((g) => g.status === 'active')
  const todayKey = today
  const ranked = active
    .map((g) => {
      const daysLeft = g.targetDate === null ? null : daysBetween(todayKey, g.targetDate)
      const remaining = g.chapters.filter((c) => !c.studied).length
      const weight = goalWeight(daysLeft) * goalPressure(remaining)
      return { goal: g, daysLeft, remaining, weight }
    })
    .sort((a, b) => b.weight - a.weight || a.goal.title.localeCompare(b.goal.title))

  const mistakesSlot = weakness.dueMistakes >= 2 && !dismissedToday.has('mistakes:bank') && !openPlanKeys.has('mistakes:bank') ? 1 : 0
  const targetItems = clamp(Math.ceil(capacity.pomos / 2.2), 2, 5)
  /* the mistake bank is housekeeping: it never steals a goal slot — the
   * soft capacity trim below polices the total instead */
  let slots = targetItems

  /* round-robin distribution over ranked goals, ≤2 slots per goal */
  const quota = new Map<string, number>()
  let pass = 0
  while (slots > 0 && pass < 2) {
    let handed = false
    for (const r of ranked) {
      if (slots === 0) break
      if ((quota.get(r.goal.id) ?? 0) >= 2) continue
      quota.set(r.goal.id, (quota.get(r.goal.id) ?? 0) + 1)
      slots -= 1
      handed = true
    }
    if (!handed) break
    pass += 1
  }

  const practiceUsed = new Set<string>()
  const goalPlans: GoalSlotPlan[] = []

  for (const r of ranked) {
    const q = quota.get(r.goal.id) ?? 0
    if (q === 0) continue
    const items: PlanSuggestion[] = []
    const chapters = r.goal.chapters

    /* --- slot 1 candidate: a revision that is due or fading -------- */
    const reviseCandidates = chapters
      .filter((c) => c.studied && c.dueAt !== null && c.dueAt <= now + 2 * DAY)
      .filter((c) => c.dueAt <= now || (c.mastery !== null && c.mastery < 80))
      .filter((c) => !openChapterLinks.has(c.key) && !dismissedToday.has(`revise:chapter:${c.key}`) && !openPlanKeys.has(`revise:chapter:${c.key}`))
      .sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0) || (a.mastery ?? 100) - (b.mastery ?? 100) || a.key.localeCompare(b.key))

    if (reviseCandidates.length > 0) {
      const c = reviseCandidates[0]!
      const overdue = c.dueAt !== null && c.dueAt <= now
      items.push({
        planKey: `revise:chapter:${c.key}`,
        kind: 'revise',
        title: `Revise Ch ${c.chapterNumber} · ${c.chapterTitle} (${c.bookTitle})`,
        reason: overdue
          ? `Revision is due (scheduled ${Math.max(1, Math.round((now - c.dueAt!) / DAY))}d ago) — mastery ${c.mastery ?? '?'}/100. Revise before it fades further.`
          : `Mastery ${c.mastery ?? '?'}/100 after ${c.passes ?? '?'} passes — a short revision pass keeps it alive.`,
        estimate: revisionEstimate(c.words),
        priority: overdue || (c.mastery !== null && c.mastery < 40) ? 'high' : 'normal',
        goalId: r.goal.id,
        goalTitle: r.goal.title,
        link: { kind: 'chapter', refId: c.key },
        target: { label: `${c.bookTitle} · Ch ${c.chapterNumber} · ${c.chapterTitle}`, url: c.url },
        taskId: null,
      })
    }

    /* --- study slots: continuation-first, finish-what-you-started --- */
    const studiedInBook = new Map<string, number>()
    for (const c of chapters) if (c.studied) studiedInBook.set(c.bookId, (studiedInBook.get(c.bookId) ?? 0) + 1)

    const studyCandidates = chapters
      .filter((c) => !c.studied)
      .filter((c) => !openChapterLinks.has(c.key) && !dismissedToday.has(`study:chapter:${c.key}`) && !openPlanKeys.has(`study:chapter:${c.key}`))
      .sort((a, b) => {
        const score = (c: GoalChapterState) =>
          (c.lessonsStudied > 0 ? 15 : 0) + (studiedInBook.get(c.bookId) ?? 0) * 10 - c.chapterNumber
        return score(b) - score(a) || a.key.localeCompare(b.key)
      })

    const studySlots = Math.max(0, q - items.length)
    for (const c of studyCandidates.slice(0, studySlots)) {
      const inBook = studiedInBook.get(c.bookId) ?? 0
      const chaptersInBookInScope = chapters.filter((x) => x.bookId === c.bookId).length
      const reason =
        c.lessonsStudied > 0
          ? `${c.lessonsStudied} of ${c.lessonsTotal} sections already studied — finish the chapter to close it out.`
          : inBook > 0
            ? `The next step in ${c.bookTitle} — ${inBook} of ${chaptersInBookInScope} in-scope chapters covered so far.`
            : `Fresh start in ${c.bookTitle} — the lowest unopened chapter in this goal's scope.`
      items.push({
        planKey: `study:chapter:${c.key}`,
        kind: 'study',
        title: `Study Ch ${c.chapterNumber} · ${c.chapterTitle} (${c.bookTitle})`,
        reason,
        estimate: studyEstimate(c.words, bias),
        priority: r.daysLeft !== null && r.daysLeft <= 14 ? 'high' : 'normal',
        goalId: r.goal.id,
        goalTitle: r.goal.title,
        link: { kind: 'chapter', refId: c.key },
        target: { label: `${c.bookTitle} · Ch ${c.chapterNumber} · ${c.chapterTitle}`, url: c.url },
        taskId: null,
      })
    }

    /* --- practice slot: quiz weakness inside this goal's scope ------ */
    if (items.length < q) {
      const candidate = weakness.weakQuizChapters.find(
        (w) =>
          chapters.some((c) => c.key === w.key) &&
          !practiceUsed.has(w.key) &&
          !openChapterLinks.has(w.key) &&
          !dismissedToday.has(`practice:chapter:${w.key}`) &&
          !openPlanKeys.has(`practice:chapter:${w.key}`),
      )
      if (candidate) {
        practiceUsed.add(candidate.key)
        const c = chapters.find((x) => x.key === candidate.key)
        items.push({
          planKey: `practice:chapter:${candidate.key}`,
          kind: 'practice',
          title: `Practice questions — Ch ${c?.chapterNumber ?? ''} · ${candidate.title}`,
          reason: `Quiz accuracy ${candidate.accuracy}% over ${candidate.answered} answered — practice here before it hardens into a gap.`,
          estimate: bias === 'under' ? 3 : 2,
          priority: candidate.accuracy < 40 ? 'high' : 'normal',
          goalId: r.goal.id,
          goalTitle: r.goal.title,
          link: { kind: 'chapter', refId: candidate.key },
          target: { label: candidate.title, url: candidate.url },
          taskId: null,
        })
      }
    }

    if (items.length > 0) goalPlans.push({ goal: r.goal, items })
  }

  /* ---------------- interleave the goal queues fairly -------------- */
  const interleaved: PlanSuggestion[] = []
  const queues = goalPlans.map((gp) => gp.items)
  let cursor = 0
  let produced = true
  while (produced) {
    produced = false
    for (const q of queues) {
      if (cursor < q.length) {
        interleaved.push(q[cursor]!)
        produced = true
      }
    }
    cursor += 1
  }

  /* ---------------- overdue rescues first, then goals, then
   * housekeeping — so a capacity trim sheds housekeeping first ------ */
  const rescues = tasks
    .filter((t) => t.status === 'open' && dueBucket(t, now) === 'overdue')
    .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? '') || b.estimate - a.estimate || a.createdAt.localeCompare(b.createdAt))
    .slice(0, 2)
    .map<PlanSuggestion>((t) => ({
      planKey: `rescue:task:${t.id}`,
      kind: 'overdue-rescue' as const,
      title: t.title,
      reason: `${t.dueDate ? Math.max(1, daysBetween(t.dueDate, today)) : 1} days overdue — the thing you keep skipping. Move it to today, or let it go honestly.`,
      estimate: Math.max(1, t.estimate - t.pomos),
      priority: 'high' as const,
      goalId: t.goalId,
      goalTitle: t.goalTitle,
      link: t.link ? { kind: t.link.kind, refId: t.link.refId } : null,
      target: t.link ? { label: t.link.label, url: t.link.url } : null,
      taskId: t.id,
    }))

  const full: PlanSuggestion[] = [...rescues, ...interleaved]
  if (mistakesSlot > 0) {
    const heavy = weakness.dueMistakes >= 8
    full.push({
      planKey: 'mistakes:bank',
      kind: 'mistakes',
      title: `Clear ${weakness.dueMistakes} due mistake cards`,
      reason: `${weakness.dueMistakes} mistake cards are due in the bank — they resurface until you beat them. Ten honest minutes beats a guilty week.`,
      estimate: heavy ? 2 : 1,
      priority: heavy ? 'high' : 'normal',
      goalId: null,
      goalTitle: null,
      link: null,
      target: { label: 'Practice Hub · Mistake Bank', url: '/practice' },
      taskId: null,
    })
  }

  /* ---------------- the soft capacity trim ------------------------- */
  const softCap = Math.round(capacity.pomos * 1.25)
  const pomosOf = (arr: PlanSuggestion[]) => arr.reduce((n, s) => n + s.estimate, 0)
  let trimmed = full
  while (trimmed.length > rescues.length && pomosOf(trimmed) > softCap) {
    trimmed = trimmed.slice(0, -1)
  }
  return trimmed
}

/* ------------------------------------------------------------------ */
/* The top-level run                                                   */
/* ------------------------------------------------------------------ */

export function runPlanner(input: PlannerInput): PlannerOutput {
  const today = localDateOf(input.now)
  const behavior = buildBehavior(input)
  const capacity = buildCapacity(input.sessions, input.now)
  const goalProgress = buildGoalProgress(input.goals, input.now)
  const plan = buildDailyPlan(input, capacity, behavior.stats.estimateBias)

  const headline =
    plan.length === 0
      ? null
      : plan.length === 1
        ? '1 suggestion ready for today.'
        : `${plan.length} suggestions ready for today.`

  return {
    today,
    behavior,
    capacity,
    goalProgress,
    plan,
    summary: { pending: plan.length, headline },
  }
}
