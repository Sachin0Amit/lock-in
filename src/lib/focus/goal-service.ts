/**
 * Focus — the goal service (server only).
 *
 * The goal engine's persistence + read-model layer (owner chat directive
 * 2026-12-04). The learner declares what they want to crack — exam presets
 * (scope resolved against the live catalog) or custom book bundles, several
 * at once, each with an optional target date.
 *
 * Honest-data rules, same spirit as the focus service:
 *  - goal scopes resolve to canonical catalog keys only; unknown preset
 *    keys and book ids are rejected at write time, dropped honestly at
 *    read time (scope '*' = every chapter with at least one written
 *    lesson — the same rule the practice composer uses).
 *  - per-chapter study state is MERGED from the same revision ledger every
 *    other surface reads (covered = chapter entry OR all lessons marked,
 *    the progress-engine rule); nothing is invented here.
 *  - the weakness census (due mistake cards, weak quiz chapters) comes
 *    from the Mistake Bank and quiz study events — the planner turns it
 *    into practice/mistake items client-side.
 *  - applying a plan re-validates every accepted suggestion exactly like a
 *    manual task create (same trust model); dismissed suggestions become
 *    dropped marker rows for THE SAME DAY so the pure planner stops
 *    offering them today without inventing preferences.
 */
import { db } from '@/lib/db'
import { CATALOG } from '@/lib/builder/catalog'
import { EXAM_PRESETS } from '@/data/exams/presets'
import { BadInput, validDueDate, validEstimate, validLink, validNotes, validPriority, validTitle } from '@/lib/focus/focus-service'
import type {
  ApplyPlanItem,
  ApplyPlanRequest,
  ApplyPlanResponse,
  CreateGoalRequest,
  FocusPlanResponse,
  GoalChapterState,
  GoalKind,
  GoalStatus,
  GoalView,
  PlanWeakness,
  Priority,
  QuizWeakChapter,
  UpdateGoalRequest,
} from '@/lib/focus/types'

const GOAL_KINDS: GoalKind[] = ['exam', 'topic']
const GOAL_STATUSES: GoalStatus[] = ['active', 'achieved', 'dropped']
const MAX_BOOKS_PER_GOAL = 12
const MAX_APPLY_ACTIONS = 40

/** The planner's stable suggestion keys — the only planKeys the apply
 * endpoint accepts (rescue actions update existing tasks, never create). */
const PLAN_KEY_RE = /^(study|revise|practice):chapter:[a-z0-9-]+:\d+$|^mistakes:bank$/

export class BadGoalInput extends Error {}

/* ------------------------------------------------------------------ */
/* Goal CRUD                                                           */
/* ------------------------------------------------------------------ */

function validGoalTitle(v: unknown): string {
  const t = typeof v === 'string' ? v.trim() : ''
  if (t.length < 1 || t.length > 120) throw new BadGoalInput('goal title must be 1..120 characters')
  return t
}

function validGoalStatus(v: unknown): GoalStatus {
  if (typeof v !== 'string' || !GOAL_STATUSES.includes(v as GoalStatus)) {
    throw new BadGoalInput(`status must be one of ${GOAL_STATUSES.join(', ')}`)
  }
  return v as GoalStatus
}

function parseBookIds(v: unknown): string[] {
  if (!Array.isArray(v) || v.length < 1) throw new BadGoalInput('topic goals need bookIds: a non-empty array')
  const seen = new Set<string>()
  const out: string[] = []
  for (const raw of v) {
    if (typeof raw !== 'string' || raw.length === 0) throw new BadGoalInput('bookIds must be strings')
    if (!CATALOG.bookById.has(raw)) throw new BadGoalInput(`unknown book id: ${raw}`)
    if (!seen.has(raw)) {
      seen.add(raw)
      out.push(raw)
    }
  }
  if (out.length > MAX_BOOKS_PER_GOAL) throw new BadGoalInput(`a goal can track at most ${MAX_BOOKS_PER_GOAL} books`)
  return out
}

function dayToDate(day: string): Date {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1, 0, 0, 0, 0)
}

export async function createGoal(userId: string, req: CreateGoalRequest): Promise<GoalView> {
  const title = validGoalTitle(req.title)
  const kind = (() => {
    if (!GOAL_KINDS.includes(req.kind)) throw new BadGoalInput(`kind must be one of ${GOAL_KINDS.join(', ')}`)
    return req.kind
  })()

  let presetKey: string | null = null
  let bookIds: string[] = []
  if (kind === 'exam') {
    if (typeof req.presetKey !== 'string' || !EXAM_PRESETS.some((p) => p.key === req.presetKey)) {
      throw new BadGoalInput('exam goals need a presetKey from the practice registry')
    }
    presetKey = req.presetKey
  } else {
    bookIds = parseBookIds(req.bookIds)
  }
  const targetDate = validDueDate(req.targetDate)

  const row = await db.focusGoal.create({
    data: {
      userId,
      title,
      kind,
      presetKey,
      bookIdsJson: JSON.stringify(bookIds),
      targetDate: targetDate ? dayToDate(targetDate) : null,
    },
  })
  return toGoalView(row, [])
}

export async function updateGoal(userId: string, req: UpdateGoalRequest): Promise<GoalView> {
  if (typeof req.id !== 'string' || req.id.length === 0) throw new BadGoalInput('id is required')
  const existing = await db.focusGoal.findFirst({ where: { id: req.id, userId } })
  if (!existing) throw new BadGoalInput('goal not found')

  const data: Record<string, unknown> = {}
  if (req.title !== undefined) data.title = validGoalTitle(req.title)
  if (req.targetDate !== undefined) {
    const day = validDueDate(req.targetDate)
    data.targetDate = day ? dayToDate(day) : null
  }
  if (req.status !== undefined) {
    const status = validGoalStatus(req.status)
    data.status = status
    data.achievedAt = status === 'achieved' ? (existing.achievedAt ?? new Date()) : null
  }

  const row = await db.focusGoal.update({ where: { id: existing.id }, data })
  return toGoalView(row, [])
}

export async function deleteGoal(userId: string, id: string): Promise<void> {
  if (typeof id !== 'string' || id.length === 0) throw new BadGoalInput('id is required')
  const existing = await db.focusGoal.findFirst({ where: { id, userId } })
  if (!existing) throw new BadGoalInput('goal not found')
  /* planner rows keep living with goalId null (onDelete: SetNull) — the
   * tasks survive, only their goal chip loses its name */
  await db.focusGoal.delete({ where: { id: existing.id } })
}

/* ------------------------------------------------------------------ */
/* The plan payload (GET /api/focus/plan)                              */
/* ------------------------------------------------------------------ */

type GoalRow = {
  id: string
  title: string
  kind: string
  presetKey: string | null
  bookIdsJson: string
  targetDate: Date | null
  status: string
  achievedAt: Date | null
  createdAt: Date
}

function localDay(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function toGoalView(row: GoalRow, chapters: GoalChapterState[]): GoalView {
  let bookIds: string[] = []
  try {
    const parsed = JSON.parse(row.bookIdsJson)
    if (Array.isArray(parsed)) bookIds = parsed.filter((x): x is string => typeof x === 'string')
  } catch {
    bookIds = []
  }
  const preset = row.presetKey ? EXAM_PRESETS.find((p) => p.key === row.presetKey) ?? null : null
  return {
    id: row.id,
    title: row.title,
    kind: row.kind === 'exam' ? 'exam' : 'topic',
    presetKey: row.presetKey,
    presetName: preset?.name ?? null,
    bookIds,
    status: (GOAL_STATUSES.includes(row.status as GoalStatus) ? row.status : 'active') as GoalStatus,
    targetDate: row.targetDate ? localDay(row.targetDate) : null,
    createdAt: row.createdAt.toISOString(),
    chapters,
  }
}

/** Resolve a goal's scope to catalog chapters — the honest rules:
 * exam '*' = every chapter with ≥1 written lesson (the composer's rule);
 * explicit preset scopes keep only keys the live catalog still knows. */
function scopeChaptersOf(goal: GoalRow): { key: string; bookId: string; chapterNumber: number }[] {
  if (goal.kind === 'exam') {
    const preset = goal.presetKey ? EXAM_PRESETS.find((p) => p.key === goal.presetKey) : null
    if (!preset) return []
    if (preset.scope === '*') {
      return CATALOG.chapters
        .filter((c) => c.lessonRecordIds.length > 0)
        .map((c) => ({ key: c.key, bookId: c.bookId, chapterNumber: c.chapterNumber }))
    }
    return preset.scope
      .map((key) => CATALOG.chapterByKey.get(key))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map((c) => ({ key: c.key, bookId: c.bookId, chapterNumber: c.chapterNumber }))
  }
  let bookIds: string[] = []
  try {
    const parsed = JSON.parse(goal.bookIdsJson)
    if (Array.isArray(parsed)) bookIds = parsed.filter((x): x is string => typeof x === 'string')
  } catch {
    bookIds = []
  }
  const ids = new Set(bookIds)
  return CATALOG.chapters
    .filter((c) => ids.has(c.bookId))
    .map((c) => ({ key: c.key, bookId: c.bookId, chapterNumber: c.chapterNumber }))
}

/** Merge one chapter's honest ledger state (covered = chapter entry OR all
 * lessons marked — the progress-engine rule; else aggregate the lessons). */
function chapterStateOf(
  chapterEntry: { passes: number; mastery: number; dueAt: Date; lastAt: Date; firstAt: Date } | undefined,
  lessonEntries: Map<string, { passes: number; mastery: number; dueAt: Date; lastAt: Date; firstAt: Date }>,
  lessonsTotal: number,
): { studied: boolean; mastery: number | null; passes: number | null; dueAt: number | null; lastAt: number | null; firstAt: number | null } {
  if (chapterEntry) {
    return {
      studied: true,
      mastery: Math.round(chapterEntry.mastery),
      passes: chapterEntry.passes,
      dueAt: chapterEntry.dueAt.getTime(),
      lastAt: chapterEntry.lastAt.getTime(),
      firstAt: chapterEntry.firstAt.getTime(),
    }
  }
  if (lessonEntries.size === 0) {
    return { studied: false, mastery: null, passes: null, dueAt: null, lastAt: null, firstAt: null }
  }
  const vals = [...lessonEntries.values()]
  /* every lesson marked → covered; a partial set is honest "in progress" */
  const covered = lessonsTotal > 0 && lessonEntries.size === lessonsTotal
  return {
    studied: covered,
    mastery: Math.round(vals.reduce((n, e) => n + e.mastery, 0) / vals.length),
    passes: vals.reduce((n, e) => n + e.passes, 0),
    dueAt: Math.min(...vals.map((e) => e.dueAt.getTime())),
    lastAt: Math.max(...vals.map((e) => e.lastAt.getTime())),
    firstAt: Math.min(...vals.map((e) => e.firstAt.getTime())),
  }
}

/** The per-goal chapter views with ledger state merged in. */
function goalChapters(
  goal: GoalRow,
  scope: { key: string; bookId: string; chapterNumber: number }[],
  chapterEntries: Map<string, { passes: number; mastery: number; dueAt: Date; lastAt: Date; firstAt: Date }>,
  lessonEntries: Map<string, { passes: number; mastery: number; dueAt: Date; lastAt: Date; firstAt: Date }>,
): GoalChapterState[] {
  const out: GoalChapterState[] = []
  for (const s of scope) {
    const c = CATALOG.chapterByKey.get(s.key)
    if (!c) continue
    const lessons = new Map<string, { passes: number; mastery: number; dueAt: Date; lastAt: Date; firstAt: Date }>()
    let lessonsStudied = 0
    for (const id of c.lessonRecordIds) {
      const e = lessonEntries.get(id)
      if (e) {
        lessons.set(id, e)
        lessonsStudied += 1
      }
    }
    const state = chapterStateOf(chapterEntries.get(s.key), lessons, c.lessonRecordIds.length)
    out.push({
      key: s.key,
      bookId: c.bookId,
      bookTitle: c.bookTitle,
      chapterNumber: c.chapterNumber,
      chapterTitle: c.chapterTitle,
      url: `/book/${c.bookId}#ch-${c.chapterNumber}`,
      words: c.words,
      lessonsTotal: c.lessonRecordIds.length,
      lessonsStudied: state.studied ? c.lessonRecordIds.length : lessonsStudied,
      studied: state.studied,
      mastery: state.mastery,
      passes: state.passes,
      dueAt: state.dueAt,
      lastAt: state.lastAt,
      firstAt: state.firstAt,
    })
  }
  return out
}

/** The weakness census: due mistake cards + weak quiz chapters. */
async function buildWeakness(userId: string, now: number): Promise<PlanWeakness> {
  /* --- the Mistake Bank: unresolved cards due today or earlier --- */
  const mistakeRows = await db.mistake.findMany({
    where: { userId, resolvedAt: null, dueAt: { lte: new Date(now) } },
    select: { lessonId: true },
  })
  const byChapter = new Map<string, number>()
  for (const m of mistakeRows) {
    const l = CATALOG.lessonById.get(m.lessonId)
    if (!l) continue
    const key = `${l.bookId}:${l.chapterNumber}`
    byChapter.set(key, (byChapter.get(key) ?? 0) + 1)
  }
  const dueMistakesByChapter = [...byChapter.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5)
    .flatMap(([key, count]) => {
      const c = CATALOG.chapterByKey.get(key)
      if (!c) return [] /* unknown ref — dropped honestly */
      return [{ key, count, title: c.chapterTitle, url: `/book/${c.bookId}#ch-${c.chapterNumber}` }]
    })

  /* --- quiz weakness per chapter (exact rows carry raw score/total;
   *     legacy rows are estimated from the quality ratio, honestly) --- */
  const quizRows = await db.studyEvent.findMany({
    where: { userId, kind: 'quiz' },
    select: { quizScore: true, quizTotal: true, quality: true, entry: { select: { scope: true, refId: true } } },
  })
  const quizByLesson = new Map<string, { correct: number; answered: number }>()
  for (const ev of quizRows) {
    if (ev.entry.scope !== 'lesson') continue
    const lesson = CATALOG.lessonById.get(ev.entry.refId)
    let correct = 0
    let answered = 0
    if (ev.quizScore !== null && ev.quizTotal !== null && ev.quizTotal > 0) {
      correct = Math.max(0, Math.min(ev.quizScore, ev.quizTotal))
      answered = ev.quizTotal
    } else {
      const total = lesson?.quizQuestions ?? 0
      if (total > 0) {
        const ratio = ev.quality !== null ? Math.max(0, Math.min(5, ev.quality)) / 5 : 0
        correct = Math.round(ratio * total)
        answered = total
      }
    }
    if (answered === 0) continue
    const agg = quizByLesson.get(ev.entry.refId) ?? { correct: 0, answered: 0 }
    agg.correct += correct
    agg.answered += answered
    quizByLesson.set(ev.entry.refId, agg)
  }
  const quizByChapter = new Map<string, { correct: number; answered: number }>()
  for (const [lessonId, agg] of quizByLesson) {
    const l = CATALOG.lessonById.get(lessonId)
    if (!l) continue
    const key = `${l.bookId}:${l.chapterNumber}`
    const cur = quizByChapter.get(key) ?? { correct: 0, answered: 0 }
    cur.correct += agg.correct
    cur.answered += agg.answered
    quizByChapter.set(key, cur)
  }
  const weakQuizChapters: QuizWeakChapter[] = []
  for (const [key, agg] of quizByChapter) {
    if (agg.answered < 3) continue
    const accuracy = Math.round((agg.correct / agg.answered) * 100)
    if (accuracy >= 60) continue
    const c = CATALOG.chapterByKey.get(key)
    if (!c) continue
    weakQuizChapters.push({
      key,
      title: c.chapterTitle,
      url: `/book/${c.bookId}#ch-${c.chapterNumber}`,
      accuracy,
      answered: agg.answered,
    })
  }
  weakQuizChapters.sort((a, b) => a.accuracy - b.accuracy || a.key.localeCompare(b.key))

  return {
    dueMistakes: mistakeRows.length,
    dueMistakesByChapter,
    weakQuizChapters: weakQuizChapters.slice(0, 5),
    generatedAt: new Date(now).toISOString(),
  }
}

export async function getFocusPlan(userId: string): Promise<FocusPlanResponse> {
  const now = Date.now()

  const [goalRows, entries] = await Promise.all([
    db.focusGoal.findMany({ where: { userId }, orderBy: { createdAt: 'asc' } }),
    db.studyEntry.findMany({ where: { userId } }),
  ])

  const chapterEntries = new Map<string, { passes: number; mastery: number; dueAt: Date; lastAt: Date; firstAt: Date }>()
  const lessonEntries = new Map<string, { passes: number; mastery: number; dueAt: Date; lastAt: Date; firstAt: Date }>()
  for (const e of entries) {
    const rec = { passes: e.passes, mastery: e.mastery, dueAt: e.dueAt, lastAt: e.lastAt, firstAt: e.firstAt }
    if (e.scope === 'chapter') chapterEntries.set(e.refId, rec)
    else lessonEntries.set(e.refId, rec)
  }

  const views: GoalView[] = goalRows.map((row) => {
    const goal = toGoalView(row, [])
    if (goal.status !== 'active') return goal
    goal.chapters = goalChapters(row, scopeChaptersOf(row), chapterEntries, lessonEntries)
    return goal
  })
  views.sort((a, b) => {
    const rank = (s: GoalStatus) => (s === 'active' ? 0 : s === 'achieved' ? 1 : 2)
    return rank(a.status) - rank(b.status) || a.createdAt.localeCompare(b.createdAt)
  })

  const weakness = await buildWeakness(userId, now)

  return {
    goals: views,
    weakness,
    examCatalog: EXAM_PRESETS.map((p) => ({ key: p.key, name: p.name, category: p.category })),
    bookCatalog: CATALOG.books.map((b) => ({ bookId: b.bookId, title: b.title, disciplineTitle: b.disciplineTitle })),
    generatedAt: new Date(now).toISOString(),
  }
}

/* ------------------------------------------------------------------ */
/* Plan application (POST /api/focus/plan/apply)                       */
/* ------------------------------------------------------------------ */

export async function applyPlan(userId: string, req: ApplyPlanRequest): Promise<ApplyPlanResponse> {
  if (!Array.isArray(req.actions) || req.actions.length < 1) {
    throw new BadGoalInput('actions must be a non-empty array')
  }
  if (req.actions.length > MAX_APPLY_ACTIONS) {
    throw new BadGoalInput(`at most ${MAX_APPLY_ACTIONS} actions per call`)
  }

  const activeGoalIds = new Set(
    (await db.focusGoal.findMany({ where: { userId, status: 'active' }, select: { id: true } })).map((g) => g.id),
  )

  let created = 0
  let dismissed = 0
  let rescheduled = 0
  let dropped = 0

  for (const item of req.actions as ApplyPlanItem[]) {
    if (!item || typeof item !== 'object' || typeof item.action !== 'string') {
      throw new BadGoalInput('every action needs an action discriminator')
    }

    if (item.action === 'accept') {
      const planKey = item.planKey
      if (typeof planKey !== 'string' || !PLAN_KEY_RE.test(planKey)) {
        throw new BadGoalInput(`planKey is not a valid suggestion key: ${String(planKey)}`)
      }
      const title = validTitle(item.title)
      const notes = validNotes(item.reason)
      const link = validLink(item.link)
      const estimate = validEstimate(item.estimate)
      const priority = validPriority(item.priority) as Priority
      const dueDay = validDueDate(item.dueDate)
      if (!dueDay) throw new BadGoalInput('accept actions need a dueDate (YYYY-MM-DD)')
      let goalId: string | null = null
      if (item.goalId !== null && item.goalId !== undefined) {
        if (typeof item.goalId !== 'string' || !activeGoalIds.has(item.goalId)) {
          throw new BadGoalInput('goalId must be one of your active goals')
        }
        goalId = item.goalId
      }
      await db.focusTask.create({
        data: {
          userId,
          title,
          notes,
          linkKind: link?.linkKind ?? null,
          linkRef: link?.linkRef ?? null,
          priority,
          estimate,
          dueDate: dayToDate(dueDay),
          origin: 'planner',
          planKey,
          goalId,
        },
      })
      created += 1
      continue
    }

    if (item.action === 'dismiss') {
      const planKey = item.planKey
      if (typeof planKey !== 'string' || !PLAN_KEY_RE.test(planKey)) {
        throw new BadGoalInput(`planKey is not a valid suggestion key: ${String(planKey)}`)
      }
      const title = validTitle(item.title)
      const dueDay = validDueDate(item.dueDate)
      if (!dueDay) throw new BadGoalInput('dismiss actions need a dueDate (YYYY-MM-DD)')
      /* the marker row: dropped + planner origin + same-day due date —
       * the pure planner reads it as "not today, honestly" */
      await db.focusTask.create({
        data: {
          userId,
          title,
          priority: 'low',
          estimate: 1,
          status: 'dropped',
          dueDate: dayToDate(dueDay),
          origin: 'planner',
          planKey,
        },
      })
      dismissed += 1
      continue
    }

    if (item.action === 'reschedule') {
      if (typeof item.taskId !== 'string' || item.taskId.length === 0) throw new BadGoalInput('taskId is required')
      const existing = await db.focusTask.findFirst({ where: { id: item.taskId, userId } })
      if (!existing) throw new BadGoalInput('task not found')
      if (existing.status !== 'open') throw new BadGoalInput('only open tasks can be rescheduled')
      const dueDay = validDueDate(item.dueDate)
      if (!dueDay) throw new BadGoalInput('reschedule actions need a dueDate (YYYY-MM-DD)')
      await db.focusTask.update({ where: { id: existing.id }, data: { dueDate: dayToDate(dueDay) } })
      rescheduled += 1
      continue
    }

    if (item.action === 'drop') {
      if (typeof item.taskId !== 'string' || item.taskId.length === 0) throw new BadGoalInput('taskId is required')
      const existing = await db.focusTask.findFirst({ where: { id: item.taskId, userId } })
      if (!existing) throw new BadGoalInput('task not found')
      if (existing.status !== 'open') throw new BadGoalInput('only open tasks can be dropped')
      await db.focusTask.update({ where: { id: existing.id }, data: { status: 'dropped', completedAt: null } })
      dropped += 1
      continue
    }

    throw new BadGoalInput(`unknown action: ${String((item as { action: string }).action)}`)
  }

  return { ok: true, created, dismissed, rescheduled, dropped }
}
