/**
 * Exam Composer — registry-units generator.
 *
 * Reads docs/project/EXAM_REGISTRY.json (the researched syllabus registry,
 * updated by the exam-gap lane) and emits src/data/exams/registry-units.ts —
 * the isomorphic unit list the Practice Compose tab and the composed-paper
 * codec both read. Regenerate after any registry research lands:
 *
 *   bun run scripts/gen-exam-units.ts
 *
 * Deterministic: sorted by registry order, units verbatim.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

type RegistryExam = {
  id: string
  name: string
  region?: string
  category?: string
  status?: string
  mathUnits?: string[]
}

const root = process.cwd()
const raw = JSON.parse(
  readFileSync(join(root, 'docs/project/EXAM_REGISTRY.json'), 'utf8'),
) as { exams: RegistryExam[] }

const exams = raw.exams
  .filter((e) => Array.isArray(e.mathUnits) && e.mathUnits.length > 0)
  .map((e) => ({
    id: e.id,
    name: e.name,
    region: e.region ?? '—',
    category: e.category ?? 'general',
    mathUnits: e.mathUnits as string[],
  }))

const totalUnits = exams.reduce((n, e) => n + e.mathUnits.length, 0)

const body = `/**
 * Exam Composer — the registry unit lists (GENERATED — do not edit by hand).
 *
 * Source: docs/project/EXAM_REGISTRY.json (the researched syllabus registry;
 * updated by the exam-gap lane). Regenerate with:
 *   bun run scripts/gen-exam-units.ts
 *
 * Only exams with a researched mathematics section (${exams.length} of ${
  raw.exams.length
}, ${totalUnits} syllabus units) are listed; each unit string is the registry's
 * own phrasing, matched against the written library by the compose engine.
 */

export interface RegistryUnitExam {
  id: string
  name: string
  region: string
  category: string
  mathUnits: string[]
}

export const REGISTRY_UNIT_EXAMS: readonly RegistryUnitExam[] = [
${exams
  .map(
    (e) => `  {
    id: ${JSON.stringify(e.id)},
    name: ${JSON.stringify(e.name)},
    region: ${JSON.stringify(e.region)},
    category: ${JSON.stringify(e.category)},
    mathUnits: [
${e.mathUnits.map((u) => `      ${JSON.stringify(u)},`).join('\n')}
    ],
  },`,
  )
  .join('\n')}
]

export const REGISTRY_EXAM_BY_ID: ReadonlyMap<string, RegistryUnitExam> = new Map(
  REGISTRY_UNIT_EXAMS.map((e) => [e.id, e] as const),
)
`

writeFileSync(join(root, 'src/data/exams/registry-units.ts'), body)
console.log(
  `registry-units.ts: ${exams.length} exams, ${totalUnits} units (${raw.exams.length} registry entries total)`,
)
