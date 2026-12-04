/**
 * Focus — the auto-log bridge (server only).
 *
 * Owner directive 2026-12-04: "in focus make few more thing if i mark any
 * chapter/ lesson as complete it should automatically a to do task and be
 * mark as complete in focus section with it time stamp already mention in
 * that lesson same for if give any exam or practice paper , or if i revise
 * a lessson from revise section".
 *
 * Every study milestone the learner logs anywhere in the app ALSO lands in
 * the Focus Hub as a to-do task that is already completed — carrying the
 * SAME timestamp the ledger/attempt recorded (the one the lesson reader,
 * Revision Hub and practice results show), so the Focus list is the one
 * honest log of what was actually done and when:
 *
 *   · marking a chapter/lesson studied  → "Completed · …"  (done at mark time)
 *   · a revision from the Revision Hub  → "Revised · …"    (done at revise time)
 *   · a submitted exam / practice paper → "Gave exam · …"  (done at finish time)
 *   · a submitted adaptive drill        → "Practice drill · …"
 *
 * Rows are origin 'auto' with planKey namespaced `auto:` (never colliding
 * with the planner's PLAN_KEY_RE — the apply endpoint rejects them and the
 * pure planner only dedupes open planner rows), created ALREADY done with
 * completedAt = the ledger/attempt timestamp. Unmarking a chapter or lesson
 * removes its completion row again — the mirror never claims a state the
 * ledger no longer holds. The pomodoro→ledger bridge (kind 'focus') is
 * deliberately NOT mirrored: a focus bell is already tracked as a session
 * row on the task it focused, and mirroring it would double-count.
 *
 * Every function here is best-effort by design: the study write is the
 * primary operation and must never fail because its to-do mirror could
 * not be written.
 */
import { db } from '@/lib/db'
import { CATALOG } from '@/lib/builder/catalog'

/* planKey namespaces — mirror of the engine's autoLogKindOf parser */
const PK_COMPLETE = 'auto:complete:'
const PK_REVISE = 'auto:revise:'
const PK_EXAM = 'auto:exam:'
const PK_PAPER = 'auto:paper:'
const PK_DRILL = 'auto:drill:'

function clip(s: string, max: number): string {
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`
}

/** Catalog-resolved short label for a chapter/lesson refId (null = unknown id). */
function labelOf(
  scope: 'chapter' | 'lesson',
  refId: string,
): { title: string; linkKind: 'chapter' | 'lesson' } | null {
  if (scope === 'lesson') {
    const l = CATALOG.lessonById.get(refId)
    if (!l) return null
    return { title: clip(`${l.lessonNumber} ${l.lessonTitle}`, 180), linkKind: 'lesson' }
  }
  const c = CATALOG.chapterByKey.get(refId)
  if (!c) return null
  return { title: clip(`Ch ${c.chapterNumber} ${c.chapterTitle}`, 180), linkKind: 'chapter' }
}

/* ------------------------------------------------------------------ */
/* Completion (action 'study' on a fresh ledger entry)                  */
/* ------------------------------------------------------------------ */

/**
 * Marking a chapter/lesson studied writes one "Completed · …" row, done at
 * the mark's own timestamp. Stable planKey per item: re-marking after an
 * unmark refreshes the SAME row (the ledger entry is recreated, so the
 * timestamp moves honestly), never duplicates.
 */
export async function logCompletionAutoTask(
  userId: string,
  scope: 'chapter' | 'lesson',
  refId: string,
  at: Date,
): Promise<boolean> {
  try {
    const label = labelOf(scope, refId)
    if (!label) return false
    const planKey = `${PK_COMPLETE}${scope}:${refId}`
    const existing = await db.focusTask.findFirst({ where: { userId, planKey }, select: { id: true } })
    if (existing) {
      await db.focusTask.update({
        where: { id: existing.id },
        data: {
          title: `Completed · ${label.title}`,
          linkKind: label.linkKind,
          linkRef: refId,
          status: 'done',
          completedAt: at,
        },
      })
    } else {
      await db.focusTask.create({
        data: {
          userId,
          title: `Completed · ${label.title}`,
          linkKind: label.linkKind,
          linkRef: refId,
          status: 'done',
          origin: 'auto',
          planKey,
          createdAt: at,
          completedAt: at,
        },
      })
    }
    return true
  } catch {
    return false
  }
}

/** Unmarking removes the mirror row — the log never claims a state the ledger dropped. */
export async function removeCompletionAutoTask(
  userId: string,
  scope: 'chapter' | 'lesson',
  refId: string,
): Promise<void> {
  try {
    await db.focusTask.deleteMany({
      where: { userId, origin: 'auto', planKey: `${PK_COMPLETE}${scope}:${refId}` },
    })
  } catch {
    /* best-effort mirror — the unmark itself already succeeded */
  }
}

/* ------------------------------------------------------------------ */
/* Revision (action 'revise', kind 'revision')                          */
/* ------------------------------------------------------------------ */

/**
 * One "Revised · …" row per revision EVENT (every revision sitting has its
 * own timestamp, exactly like the hub's pass log). Idempotent on the event
 * timestamp: a double-submit of the same mark never duplicates the row.
 */
export async function logRevisionAutoTask(
  userId: string,
  scope: 'chapter' | 'lesson',
  refId: string,
  at: Date,
  passes: number,
): Promise<boolean> {
  try {
    const label = labelOf(scope, refId)
    if (!label) return false
    const planKey = `${PK_REVISE}${scope}:${refId}:${at.getTime()}`
    const dup = await db.focusTask.findFirst({ where: { userId, planKey }, select: { id: true } })
    if (dup) return false
    await db.focusTask.create({
      data: {
        userId,
        title: `Revised · ${label.title}`,
        notes: `Revision pass ${passes}`,
        linkKind: label.linkKind,
        linkRef: refId,
        status: 'done',
        origin: 'auto',
        planKey,
        createdAt: at,
        completedAt: at,
      },
    })
    return true
  } catch {
    return false
  }
}

/* ------------------------------------------------------------------ */
/* Practice (a submitted exam / practice paper / drill)                 */
/* ------------------------------------------------------------------ */

export interface PracticeAutoLog {
  attemptId: string
  kind: 'exam' | 'drill'
  /** composed papers (presetKey 'composed:…') read as "practice paper" */
  practicePaper: boolean
  presetName: string
  score: number
  maxScore: number
  percent: number
  correct: number
  wrong: number
  skipped: number
  secs: number
  finishedAt: Date
}

/**
 * Every finished practice run — mock exam, composed practice paper or
 * adaptive drill — writes one completed row done at the attempt's own
 * finishedAt, with the honest score line as its note. One row per attempt
 * (planKey carries the attempt id), so a re-grade can never duplicate it.
 */
export async function logPracticeAutoTask(userId: string, log: PracticeAutoLog): Promise<boolean> {
  try {
    const planKey = `${log.kind === 'exam' ? (log.practicePaper ? PK_PAPER : PK_EXAM) : PK_DRILL}${log.attemptId}`
    const dup = await db.focusTask.findFirst({ where: { userId, planKey }, select: { id: true } })
    if (dup) return false
    const title =
      log.kind === 'drill'
        ? `Practice drill · ${log.presetName}`
        : log.practicePaper
          ? `Practice paper · ${log.presetName}`
          : `Gave exam · ${log.presetName}`
    const mins = Math.floor(log.secs / 60)
    const total = log.correct + log.wrong + log.skipped
    /* each surface's own headline: exams report marks (with negative
     * marking), drills report the correct count — mirror the same frame */
    const notes =
      log.kind === 'drill'
        ? [
            `${log.correct}/${total} correct · ${log.percent}%`,
            ...(log.skipped > 0 ? [`${log.skipped} skipped`] : []),
            ...(log.secs > 0 ? [mins >= 1 ? `${mins} min` : `${log.secs}s`] : []),
          ].join(' · ')
        : [
            `Score ${log.score}/${log.maxScore} · ${log.percent}%`,
            `${log.correct} correct · ${log.wrong} wrong`,
            ...(log.skipped > 0 ? [`${log.skipped} skipped`] : []),
            ...(log.secs > 0 ? [mins >= 1 ? `${mins} min` : `${log.secs}s`] : []),
          ].join(' · ')
    await db.focusTask.create({
      data: {
        userId,
        title: clip(title, 200),
        notes: clip(notes, 2000),
        status: 'done',
        origin: 'auto',
        planKey,
        createdAt: log.finishedAt,
        completedAt: log.finishedAt,
      },
    })
    return true
  } catch {
    return false
  }
}
