/**
 * Exam Composer — the composed-paper key codec (isomorphic, pure).
 *
 * A composed paper is a mock the learner assembles in the unified Practice
 * deck (exam scope → Timed paper → My format): an exam from the registry,
 * a subset of its syllabus units, and their own format (question counts,
 * duration, marking). The WHOLE spec is encoded into one stable preset
 * key so the existing practice machinery — deterministic paper
 * generation, server-side re-grading on submit, sitting persistence,
 * attempt history — works unchanged:
 *
 *   composed:<examId>:<unitMaskB36>:<mcq>-<numeric>:<mins>:<marks>-<negative>
 *
 * e.g. composed:jee-main:1z3:20-5:75:4-1
 *
 * HONESTY RULES (same spirit as the fixed presets):
 *  - Questions still come ONLY from the written library (the compose engine
 *    maps each selected unit to library lessons via the same discovery
 *    matcher the Custom Book Builder uses — nothing is invented).
 *  - The format is the learner's own; the label says "Custom" everywhere.
 *  - Units with no written library content are reported honestly and can
 *    still be included (they simply contribute no questions).
 */
import type { ExamPreset } from './presets'
import { REGISTRY_EXAM_BY_ID } from './registry-units'

export const COMPOSED_PREFIX = 'composed:'

export interface ComposedSpec {
  examId: string
  /** indices (into the exam's mathUnits) of the selected units */
  unitIdx: number[]
  mcq: number
  numeric: number
  durationMins: number
  marks: number
  negative: number
}

export const COMPOSE_BOUNDS = {
  mcq: [5, 60],
  numeric: [0, 20],
  durationMins: [5, 240],
  marks: [1, 8],
  negative: [0, 4],
} as const

const clampInt = (v: number, lo: number, hi: number, fb: number): number =>
  Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : fb

/** Repair any spec to the honest bounds (bad input survives as a sane paper). */
export function clampSpec(raw: Partial<ComposedSpec>): ComposedSpec {
  const exam = REGISTRY_EXAM_BY_ID.get(raw.examId ?? '')
  const unitCount = exam?.mathUnits.length ?? 0
  const unitIdx = (raw.unitIdx ?? []).filter(
    (i) => Number.isInteger(i) && i >= 0 && i < unitCount,
  )
  return {
    examId: exam ? exam.id : 'library-sweep',
    unitIdx: unitIdx.length > 0 ? [...new Set(unitIdx)].sort((a, b) => a - b) : Array.from({ length: unitCount }, (_, i) => i),
    mcq: clampInt(raw.mcq ?? 20, COMPOSE_BOUNDS.mcq[0], COMPOSE_BOUNDS.mcq[1], 20),
    numeric: clampInt(raw.numeric ?? 0, COMPOSE_BOUNDS.numeric[0], COMPOSE_BOUNDS.numeric[1], 0),
    durationMins: clampInt(raw.durationMins ?? 45, COMPOSE_BOUNDS.durationMins[0], COMPOSE_BOUNDS.durationMins[1], 45),
    marks: clampInt(raw.marks ?? 4, COMPOSE_BOUNDS.marks[0], COMPOSE_BOUNDS.marks[1], 4),
    negative: clampInt(raw.negative ?? 0, COMPOSE_BOUNDS.negative[0], COMPOSE_BOUNDS.negative[1], 0),
  }
}

/* base-36 unit bitmask — up to 25 units per exam stays well inside the
 * safe integer range (2^53), and registry exams carry at most ~22 */
function maskToB36(unitIdx: number[]): string {
  let mask = 0
  for (const i of unitIdx) mask |= 1 << i
  return mask.toString(36)
}

function b36ToMask(s: string): number {
  const v = parseInt(s, 36)
  return Number.isFinite(v) && v >= 0 ? v : 0
}

/** Serialize a spec into its stable preset key. */
export function composeKey(spec: ComposedSpec): string {
  const s = clampSpec(spec)
  /* NOTE: the prefix already carries its colon — the parts join AFTER it,
   * never with the prefix inside the join (that produced the
   * double-colon `composed::<id>` bug the 2026-11-30 unified-deck e2e
   * caught: the key failed to parse back and every UI-composed paper
   * 400'd, while hand-built API keys worked) */
  return (
    COMPOSED_PREFIX +
    [s.examId, maskToB36(s.unitIdx), `${s.mcq}-${s.numeric}`, String(s.durationMins), `${s.marks}-${s.negative}`].join(':')
  )
}

/** Parse a composed key; null when the key is not a composed key. */
export function parseComposedKey(key: string): ComposedSpec | null {
  if (!key.startsWith(COMPOSED_PREFIX)) return null
  const rest = key.slice(COMPOSED_PREFIX.length).split(':')
  const [examId, mask, counts, mins, marking] = rest
  if (!examId || !REGISTRY_EXAM_BY_ID.has(examId)) return null
  const [mcqStr, numStr] = (counts ?? '').split('-')
  const [marksStr, negStr] = (marking ?? '').split('-')
  const exam = REGISTRY_EXAM_BY_ID.get(examId)!
  const maskV = b36ToMask(mask ?? '')
  const unitIdx: number[] = []
  for (let i = 0; i < exam.mathUnits.length; i++) {
    if (maskV & (1 << i)) unitIdx.push(i)
  }
  return clampSpec({
    examId,
    unitIdx,
    mcq: Number(mcqStr),
    numeric: Number(numStr ?? 0) || 0,
    durationMins: Number(mins),
    marks: Number(marksStr),
    negative: Number(negStr ?? 0) || 0,
  })
}

/** The preset VIEW of a composed key — same shape the fixed presets use. */
export function composedPreset(key: string): ExamPreset | null {
  const spec = parseComposedKey(key)
  if (!spec) return null
  const exam = REGISTRY_EXAM_BY_ID.get(spec.examId)
  if (!exam) return null
  const sections: ExamPreset['sections'] = [
    {
      label: 'Section 1 · MCQ',
      questionCount: spec.mcq,
      marks: spec.marks,
      negative: spec.negative,
      type: 'mcq',
      typeName: 'MCQ',
    },
  ]
  if (spec.numeric > 0) {
    sections.push({
      label: 'Section 2 · Numerical value',
      questionCount: spec.numeric,
      marks: spec.marks,
      negative: spec.negative,
      type: 'numeric',
      typeName: 'Numerical value',
    })
  }
  const unitCount = spec.unitIdx.length
  return {
    key,
    registryId: exam.id,
    name: `Custom · ${exam.name}`,
    region: exam.region,
    category: 'composed',
    formatNote: `Your own composition: ${unitCount} of ${exam.mathUnits.length} ${
      exam.name
    } syllabus unit${unitCount === 1 ? '' : 's'}, ${spec.mcq} MCQ${
      spec.numeric > 0 ? ` + ${spec.numeric} numerical-value` : ''
    } questions in ${spec.durationMins} min (+${spec.marks}${
      spec.negative > 0 ? ` / −${spec.negative}` : ' / no negative'
    }). Exam-style items drawn from your written library only — never real past-paper questions.`,
    scopeStatus: 'provisional',
    durationMins: spec.durationMins,
    sections,
    /* the true scope is lesson-level and resolved by the compose engine
     * (server) — chapters are derived from the selected units' lessons */
    scope: '*',
    caveats: [],
  }
}
