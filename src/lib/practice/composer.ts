/**
 * Exam Composer — the server engine (pure over the catalog + matcher).
 *
 * Maps every registry exam's syllabus units to WRITTEN library lessons with
 * the Custom Book Builder's own discovery matcher (exact → synonym →
 * concept/term → partial), so the unified Practice deck's exam scope can
 * show honest per-unit coverage, and a composed paper (or a unit-scoped
 * drill) draws ONLY from the lessons the selected units actually own.
 * Nothing is invented or fetched: a unit with no written content is
 * reported `covered: false` and contributes nothing.
 */
import { CATALOG, type LibraryLessonRecord } from '@/lib/builder/catalog'
import { matchRequirements } from '@/lib/builder/matcher'
import type { ParsedInput } from '@/lib/builder/types'
import { REGISTRY_UNIT_EXAMS, type RegistryUnitExam } from '@/data/exams/registry-units'
import { allPracticeQuestions } from './questions'
import { generatePaper } from './engine'
import type { DifficultyBand } from './types'
import { composedPreset, parseComposedKey } from '@/data/exams/composed'
import type { PaperMeta, PaperSection, PracticeQuestion } from './types'
import type { ExamPreset } from '@/data/exams/presets'

/* ------------------------------------------------------------------ */
/* Unit → lesson mapping                                               */
/* ------------------------------------------------------------------ */

export interface ComposeLessonHit {
  recordId: string
  lessonTitle: string
  location: string
  url: string
  score: number
  via: string
}

export interface ComposeUnitView {
  index: number
  label: string
  covered: boolean
  status: 'exact' | 'equivalent' | 'partial' | 'not_available'
  confidence: number
  lessons: ComposeLessonHit[]
  poolCount: number
}

export interface ComposeExamView {
  id: string
  name: string
  region: string
  category: string
  units: ComposeUnitView[]
  poolTotal: number
  coveredUnits: number
}

/* module-level memo — the catalog and registry are static per process */
const unitMapCache = new Map<string, ComposeUnitView[]>()

function recordOf(recordId: string): LibraryLessonRecord | undefined {
  return CATALOG.lessonById.get(recordId)
}

function unitViews(exam: RegistryUnitExam): ComposeUnitView[] {
  const input: ParsedInput = {
    rootName: exam.name,
    nodes: exam.mathUnits.map((topic) => ({ topic })),
  }
  /* matchRequirements is pure over the catalog — one call matches every
   * unit, order preserved (matchParsed walks nodes in order) */
  const matches = matchRequirements(input)
  const poolByLesson = new Map<string, number>()
  for (const q of allPracticeQuestions()) {
    poolByLesson.set(q.lessonId, (poolByLesson.get(q.lessonId) ?? 0) + 1)
  }

  return exam.mathUnits.map((label, index) => {
    const m = matches[index]
    /* recordId → why it matched (best hit keeps the TopicMatch's own score) */
    const hits = new Map<string, { score: number; via: string }>()
    if (m) {
      if (m.best) hits.set(m.best.recordId, { score: m.best.score, via: m.best.via })
      if (m.expanded) {
        for (const id of m.expanded.recordIds) {
          if (!hits.has(id)) hits.set(id, { score: m.confidence, via: `${m.expanded.kind} match: ${m.expanded.label}` })
        }
      }
      /* plausible near-matches strengthen a partial unit's lesson set */
      if (m.status === 'partial') {
        for (const alt of m.alternatives) {
          if (alt.score >= 0.6 && !hits.has(alt.recordId)) {
            hits.set(alt.recordId, { score: alt.score, via: alt.via })
          }
        }
      }
    }
    const lessons: ComposeLessonHit[] = []
    for (const [id, hit] of hits) {
      const rec = recordOf(id)
      if (!rec) continue
      lessons.push({
        recordId: id,
        lessonTitle: rec.lessonTitle,
        location: `${rec.bookTitle} · Ch ${rec.chapterNumber} · ${rec.chapterTitle}`,
        url: rec.url,
        score: Math.round(hit.score * 100) / 100,
        via: hit.via,
      })
    }
    lessons.sort((a, b) => b.score - a.score || a.lessonTitle.localeCompare(b.lessonTitle))
    const poolCount = lessons.reduce(
      (n, l) => n + (poolByLesson.get(l.recordId) ?? 0),
      0,
    )
    const status = m?.status ?? 'not_available'
    return {
      index,
      label,
      covered: status !== 'not_available' && lessons.length > 0,
      status,
      confidence: Math.round((m?.confidence ?? 0) * 100) / 100,
      lessons,
      poolCount,
    }
  })
}

export function unitsOfExam(examId: string): ComposeUnitView[] {
  const cached = unitMapCache.get(examId)
  if (cached) return cached
  const exam = REGISTRY_UNIT_EXAMS.find((e) => e.id === examId)
  if (!exam) return []
  const views = unitViews(exam)
  unitMapCache.set(examId, views)
  return views
}

/** The full compose overview — every registry exam with its unit coverage. */
export function composeOverview(): ComposeExamView[] {
  return REGISTRY_UNIT_EXAMS.map((exam) => {
    const units = unitsOfExam(exam.id)
    return {
      id: exam.id,
      name: exam.name,
      region: exam.region,
      category: exam.category,
      units,
      poolTotal: units.reduce((n, u) => n + u.poolCount, 0),
      coveredUnits: units.filter((u) => u.covered).length,
    }
  })
}

/* ------------------------------------------------------------------ */
/* Paper generation                                                    */
/* ------------------------------------------------------------------ */

export interface ComposedPaperResult {
  paper: PracticeQuestion[]
  meta: PaperMeta
  preset: ExamPreset
  /** the unit labels each paper question belongs to (results screen) */
  unitOfLesson: Map<string, string>
}

/** Lesson ids owned by the selected units of a composed key. */
function lessonsOfSpec(spec: { examId: string; unitIdx: number[] }): {
  lessonIds: Set<string>
  unitOfLesson: Map<string, string>
} {
  const units = unitsOfExam(spec.examId)
  const lessonIds = new Set<string>()
  const unitOfLesson = new Map<string, string>()
  for (const idx of spec.unitIdx) {
    const u = units[idx]
    if (!u) continue
    for (const l of u.lessons) {
      lessonIds.add(l.recordId)
      /* a lesson claimed by two units belongs to the first (registry order) */
      if (!unitOfLesson.has(l.recordId)) unitOfLesson.set(l.recordId, u.label)
    }
  }
  return { lessonIds, unitOfLesson }
}

/**
 * Lesson-precision scope of chosen syllabus units — shared by the composed
 * PAPER engine above and the UNITS-SCOPED DRILL (the unified Practice deck
 * lets any scope pair with any mode). Empty when nothing maps.
 */
export function lessonsOfUnits(
  examId: string,
  unitIdx: readonly number[],
): { lessonIds: Set<string>; unitOfLesson: Map<string, string>; unitLabels: string[] } {
  const units = unitsOfExam(examId)
  const valid = unitIdx.filter((i) => Number.isInteger(i) && i >= 0 && i < units.length)
  const { lessonIds, unitOfLesson } = lessonsOfSpec({ examId, unitIdx: valid })
  return {
    lessonIds,
    unitOfLesson,
    unitLabels: valid.map((i) => units[i]!.label),
  }
}

export function buildComposedPaper(
  key: string,
  seed: number,
  band: DifficultyBand,
  difficultyById: ReadonlyMap<string, number>,
): ComposedPaperResult | null {
  const spec = parseComposedKey(key)
  const preset = spec ? composedPreset(key) : null
  if (!spec || !preset) return null

  const { lessonIds, unitOfLesson } = lessonsOfSpec(spec)
  if (lessonIds.size === 0) return null

  /* lesson-precision pool: only questions from the selected units */
  const pool = allPracticeQuestions().filter((q) => lessonIds.has(q.lessonId))

  const picked: PracticeQuestion[] = []
  const sectionsMeta: PaperSection[] = []
  let remaining = pool
  preset.sections.forEach((s, si) => {
    const part = generatePaper({
      questions: remaining,
      count: s.questionCount,
      seed: seed + 7919 * (si + 1),
      mcqOnly: (s.type ?? 'mcq') !== 'numeric',
      numericOnly: s.type === 'numeric',
      difficulty: { byId: difficultyById, band },
    })
    const pickedIds = new Set(part.map((q) => q.id))
    remaining = remaining.filter((q) => !pickedIds.has(q.id))
    const from = picked.length
    picked.push(...part)
    if (part.length > 0) {
      sectionsMeta.push({
        label: s.label,
        type: s.type ?? 'mcq',
        typeName: s.typeName ?? (s.type === 'numeric' ? 'Numerical value' : 'MCQ'),
        from,
        to: picked.length - 1,
        count: part.length,
        marks: s.marks,
        negative: s.negative,
      })
    }
  })
  if (picked.length === 0) return null

  const chapters = new Set(picked.map((q) => q.chapterKey))
  const meta: PaperMeta = {
    seed,
    presetKey: key,
    kind: 'exam',
    scopeChapters: chapters.size,
    questionCount: picked.length,
    band,
    sections: sectionsMeta,
  }
  return { paper: picked, meta, preset, unitOfLesson }
}

/** Per-unit performance of a finished composed attempt (results screen). */
export function unitBreakdownOf(
  key: string,
  results: readonly { lessonId: string; outcome: string }[],
): { label: string; total: number; correct: number; wrong: number }[] {
  const spec = parseComposedKey(key)
  if (!spec) return []
  const { unitOfLesson } = lessonsOfSpec(spec)
  const byUnit = new Map<string, { label: string; total: number; correct: number; wrong: number }>()
  for (const r of results) {
    const label = unitOfLesson.get(r.lessonId)
    if (!label) continue
    const agg = byUnit.get(label) ?? { label, total: 0, correct: 0, wrong: 0 }
    agg.total++
    if (r.outcome === 'correct' || r.outcome === 'self-right') agg.correct++
    else if (r.outcome === 'wrong' || r.outcome === 'self-wrong') agg.wrong++
    byUnit.set(label, agg)
  }
  return [...byUnit.values()].sort((a, b) => b.total - a.total || a.label.localeCompare(b.label))
}
