/**
 * Focus — shared contracts (isomorphic).
 *
 * The Focus Hub (/focus) is the study to-do × pomodoro surface (owner chat
 * directive 2026-11-18): tasks carry pomodoro estimates and an optional
 * canonical library link (book · chapter · lesson — catalog keys only),
 * the timer logs every finished session against its task, and a completed
 * focus session on a linked topic also writes a study pass into the SAME
 * revision ledger (kind 'focus', honest engagement seconds).
 *
 * The engine in focus-engine.ts is PURE: the verify script and the client
 * compute every number you see on the page from the same functions.
 */
export type Phase = 'focus' | 'short' | 'long'

export type Priority = 'low' | 'normal' | 'high'

export type TaskStatus = 'open' | 'done' | 'dropped'

export type SessionOutcome = 'complete' | 'stopped'

export type LinkKind = 'book' | 'chapter' | 'lesson'

export const PRIORITIES: Priority[] = ['low', 'normal', 'high']

/** Pomodoro settings (persisted per device; bounds enforced by clampSettings). */
export interface FocusSettings {
  focusMin: number
  shortMin: number
  longMin: number
  /** long break after every Nth completed focus session (2..8) */
  longEvery: number
  autoStartBreaks: boolean
  autoStartFocus: boolean
  sound: boolean
  notify: boolean
  /** the daily focus-minutes goal (0 = goal hidden; 15..480 when set) */
  dailyGoalMin: number
}

/** The task's deep-link target, resolved against the live catalog (server). */
export interface TaskLinkView {
  kind: LinkKind
  /** book → bookId · chapter → `${bookId}:${n}` · lesson → lesson id */
  refId: string
  /** "Foundation Mathematics · Ch 1 · 1.2 Comparing & Ordering Numbers" */
  label: string
  /** "1.2 Comparing & Ordering Numbers" (chapter: "Ch 1 · Numbers…") */
  shortLabel: string
  bookTitle: string
  url: string
}

export interface TaskView {
  id: string
  title: string
  notes: string | null
  link: TaskLinkView | null
  priority: Priority
  /** planned pomodoros */
  estimate: number
  /** completed focus sessions logged against this task */
  pomos: number
  /** total honest focus seconds logged against this task */
  focusSecs: number
  status: TaskStatus
  /** YYYY-MM-DD or null */
  dueDate: string | null
  createdAt: string
  completedAt: string | null
  /** who created the row: 'manual' (the add form) · 'planner' (an accepted
   * suggestion) · 'auto' (the study-log mirror — owner directive 2026-12-04) */
  origin: 'manual' | 'planner' | 'auto'
  /** planner rows: the stable suggestion key; auto rows: the `auto:` mirror
   * key (see autoLogKindOf); manual rows are null */
  planKey: string | null
  /** the goal this task serves; null for manual/unlinked rows */
  goalId: string | null
  /** resolved goal title (overview payload only — the join lives there) */
  goalTitle: string | null
}

/** One logged timer session (raw row — the client engine does all maths). */
export interface SessionRow {
  id: string
  taskId: string | null
  kind: Phase
  plannedSecs: number
  actualSecs: number
  outcome: SessionOutcome
  startedAt: string
  endedAt: string
}

export interface DayStat {
  /** YYYY-MM-DD */
  date: string
  /** honest focus minutes (complete + stopped sessions) */
  focusMins: number
  /** completed focus sessions (the bell rang) */
  pomos: number
}

export interface FocusStats {
  today: {
    focusMins: number
    pomos: number
    breakMins: number
    tasksDone: number
  }
  /** last 7 days incl. today, oldest first */
  week: DayStat[]
  /** consecutive days with ≥1 focus session, ending today or yesterday */
  streakDays: number
  allTime: {
    focusSecs: number
    focusSessions: number
    tasksDone: number
    avgFocusMins: number
    bestDayMins: number
    bestDayDate: string | null
    longestSessionMins: number
  }
  topTasks: { id: string; title: string; pomos: number; focusMins: number; status: TaskStatus }[]
}

export type InsightTone = 'info' | 'nudge' | 'praise'

export interface FocusInsight {
  /** stable rule id: 'overdue' | 'cold-start' | 'over-estimate' | 'streak' | 'empty-plan' | 'all-done' */
  id: string
  tone: InsightTone
  text: string
}

export interface FocusOverviewResponse {
  /** every task, open + done (status distinguishes; open come ordered by the engine) */
  tasks: TaskView[]
  /** raw sessions of the last 60 days (stats are computed client-side,
   * so "today" honours the learner's timezone, not the server's) */
  sessions: SessionRow[]
  generatedAt: string
}

/* ------------------------------------------------------------------ */
/* Write contracts (POST/PATCH bodies)                                 */
/* ------------------------------------------------------------------ */

export interface TaskLinkInput {
  kind: LinkKind
  refId: string
}

export interface CreateTaskRequest {
  title: string
  notes?: string | null
  link?: TaskLinkInput | null
  priority?: Priority
  estimate?: number
  /** YYYY-MM-DD */
  dueDate?: string | null
}

export interface UpdateTaskRequest {
  id: string
  title?: string
  notes?: string | null
  /** null clears the link */
  link?: TaskLinkInput | null
  priority?: Priority
  estimate?: number
  /** YYYY-MM-DD; null clears */
  dueDate?: string | null
  status?: TaskStatus
}

export interface LogSessionRequest {
  taskId: string | null
  kind: Phase
  plannedSecs: number
  actualSecs: number
  outcome: SessionOutcome
  /** epoch ms — logged honestly from the client's wall clock */
  startedAt: number
  endedAt: number
}

export interface LogSessionResponse {
  ok: true
  /** the updated task row (pomos/focusSecs moved) when the session had one */
  task: TaskView | null
  /** the ledger study pass: written when a COMPLETED focus session focused a
   * linked topic — the Revision Hub and Progress engine both see it */
  ledger: { logged: boolean; label: string | null }
}

/* ------------------------------------------------------------------ */
/* The goal engine (owner chat directive 2026-12-04)                    */
/*                                                                     */
/* The learner declares what they want to crack — exam presets or      */
/* custom book bundles, several at once, each with an optional target  */
/* date. GET /api/focus/plan returns the goals with their RESOLVED     */
/* scope (per-chapter study state merged from the ledger) plus the     */
/* weakness census (due mistakes, weak quiz chapters); the PURE        */
/* planner (planner.ts) then turns goals × real history into today's   */
/* to-do plan on the client, so "today" is the learner's local day.    */
/* ------------------------------------------------------------------ */

export type GoalKind = 'exam' | 'topic'
export type GoalStatus = 'active' | 'achieved' | 'dropped'

/** One chapter of a goal's resolved scope, with its honest ledger state. */
export interface GoalChapterState {
  /** `${bookId}:${chapterNumber}` — the catalog key */
  key: string
  bookId: string
  bookTitle: string
  chapterNumber: number
  chapterTitle: string
  url: string
  /** honest prose word count — the planner's estimate input */
  words: number
  lessonsTotal: number
  lessonsStudied: number
  /** covered = chapter entry OR every lesson marked (progress-engine rule) */
  studied: boolean
  mastery: number | null
  passes: number | null
  /** epoch ms or null */
  dueAt: number | null
  /** epoch ms or null */
  lastAt: number | null
  /** epoch ms or null — the planner's recent-rate input */
  firstAt: number | null
}

export interface GoalView {
  id: string
  title: string
  kind: GoalKind
  presetKey: string | null
  /** exam display name (e.g. "JEE Main · Mathematics"); null for topic goals */
  presetName: string | null
  bookIds: string[]
  status: GoalStatus
  /** YYYY-MM-DD or null (open-ended) */
  targetDate: string | null
  createdAt: string
  /** the RESOLVED scope — only active goals carry chapters */
  chapters: GoalChapterState[]
}

/** The weakness census the planner turns into practice/mistake items. */
export interface ChapterWeakSpot {
  key: string
  count: number
  title: string
  url: string
}

export interface QuizWeakChapter {
  key: string
  title: string
  url: string
  /** integer percent 0..100 */
  accuracy: number
  answered: number
}

export interface PlanWeakness {
  /** unresolved mistake cards due in the bank */
  dueMistakes: number
  dueMistakesByChapter: ChapterWeakSpot[]
  weakQuizChapters: QuizWeakChapter[]
  generatedAt: string
}

export interface FocusPlanResponse {
  /** every goal; active ones first (status distinguishes, planner double-checks) */
  goals: GoalView[]
  weakness: PlanWeakness
  /** the exam picker source (practice registry presets) */
  examCatalog: { key: string; name: string; category: string }[]
  /** the custom-goal book picker source (compact catalog) */
  bookCatalog: { bookId: string; title: string; disciplineTitle: string }[]
  generatedAt: string
}

/* ---------------------- goal writes ---------------------- */

export interface CreateGoalRequest {
  title: string
  kind: GoalKind
  /** exam goals only — a key from the practice registry */
  presetKey?: string | null
  /** topic goals only — the bookIds in scope */
  bookIds?: string[] | null
  /** YYYY-MM-DD or null (open-ended) */
  targetDate?: string | null
}

export interface UpdateGoalRequest {
  id: string
  title?: string
  targetDate?: string | null
  /** 'active' | 'achieved' | 'dropped' */
  status?: GoalStatus
}

/* ---------------------- plan application ---------------------- */

/** The client sends the planner's own output back; the server re-validates
 * every field exactly like a manual create (same trust model). */
export interface AcceptPlanItem {
  action: 'accept'
  planKey: string
  kind: 'study' | 'revise' | 'practice' | 'mistakes'
  title: string
  reason: string
  link: TaskLinkInput | null
  estimate: number
  priority: Priority
  goalId: string | null
  /** YYYY-MM-DD — the local day the plan was generated for */
  dueDate: string
}

export interface DismissPlanItem {
  action: 'dismiss'
  planKey: string
  title: string
  dueDate: string
}

/** overdue-rescue accept: move the existing task's due date to today. */
export interface ReschedulePlanItem {
  action: 'reschedule'
  taskId: string
  dueDate: string
}

/** overdue-rescue dismiss: let the task go honestly. */
export interface DropTaskPlanItem {
  action: 'drop'
  taskId: string
}

export type ApplyPlanItem = AcceptPlanItem | DismissPlanItem | ReschedulePlanItem | DropTaskPlanItem

export interface ApplyPlanRequest {
  actions: ApplyPlanItem[]
}

export interface ApplyPlanResponse {
  ok: true
  created: number
  dismissed: number
  rescheduled: number
  dropped: number
}
