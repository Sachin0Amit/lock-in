/**
 * eli5_ds_seat_census.ts — per-seat census for the ELI5 data-structures
 * retrofit: imports ONE part file (a single `export const lesson…`),
 * computes the identical never-touch census the chapter gate banks
 * (same fields as scripts/eli5_census_gate.ts) PLUS the bold-balance /
 * backtick scan over reader-facing strings, and prints ONE JSON object.
 *
 *   bun run scripts/eli5_ds_seat_census.ts <part-file.ts>
 */
import * as fs from 'fs'
import { createHash } from 'crypto'
import { pathToFileURL } from 'url'

const path = process.argv[2]
if (!path) { console.error('usage: bun run scripts/eli5_ds_seat_census.ts <part.ts>'); process.exit(2) }
const mod = await import(pathToFileURL(fs.realpathSync(path)).href)
const lesson = Object.values(mod).find(
  (v): v is import('../src/data/library/types').Lesson =>
    !!v && typeof v === 'object' && 'blocks' in (v as Record<string, unknown>) && 'id' in (v as Record<string, unknown>),
)
if (!lesson) { console.error('no Lesson export found in ' + path); process.exit(2) }

const sha = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 16)

// ---- reader-facing string walk (bold balance + backtick law) ----
// keys whose string values are mechanical/never-voiced: exempt.
const EXEMPT_KEYS = new Set(['svg', 'latex', 'code', 'formula', 'equation', 'result', 'src'])
const boldFails: string[] = []
const tickFails: string[] = []

function walk(v: unknown, keyPath: string): void {
  if (typeof v === 'string') {
    const key = keyPath.split('.').pop() ?? ''
    if (EXEMPT_KEYS.has(key)) return
    const ticks = (v.match(/`/g) ?? []).length
    if (ticks > 0) tickFails.push(keyPath + ' :: ' + v.slice(0, 80))
    const bolds = (v.match(/\*\*/g) ?? []).length
    if (bolds % 2 !== 0) boldFails.push(keyPath + ' :: ' + v.slice(0, 80))
    return
  }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, keyPath + '.' + i)); return }
  if (v && typeof v === 'object') {
    for (const [k, x] of Object.entries(v as Record<string, unknown>)) walk(x, keyPath + '.' + k)
  }
}
walk(lesson, 'lesson')

const rec: Record<string, unknown> = {}
rec.number = lesson.number
rec.title = lesson.title
rec.id = lesson.id
rec.prereq = lesson.prerequisites ?? null
rec.sources = lesson.sources ?? null
rec.concepts = lesson.concepts
rec.objectivesCount = (lesson.objectives ?? []).length
rec.blockKindSeq = lesson.blocks.map((b: { kind: string }) => b.kind).join('>')
const counters: Record<string, number> = {}
const hashes: string[] = []
const quizKeys: unknown[] = []
const answers: string[] = []
const termNames: string[] = []
const tableShapes: unknown[] = []
lesson.blocks.forEach((b: Record<string, unknown>) => {
  counters[b.kind as string] = (counters[b.kind as string] ?? 0) + 1
  if (b.kind === 'figure') hashes.push(sha(String(b.svg)))
  if (b.kind === 'image') hashes.push(sha(String(b.src)))
  if (b.kind === 'quiz') { const qz = b as { items?: { answer?: unknown }[] }; (qz.items ?? []).forEach((it) => quizKeys.push(it.answer)) }
  if (b.kind === 'exercises') {
    const sets = (b as { sets?: { questions?: Record<string, unknown>[] }[] }).sets ?? []
    sets.forEach((s) => (s.questions ?? []).forEach((q) => { answers.push(String(q.answer ?? '')) }))
  }
  if (b.kind === 'terms') { (b as { items?: { term?: string }[] }).items?.forEach((it) => termNames.push(it.term ?? '')) }
  if (b.kind === 'table') { const t = b as { head?: unknown[]; rows?: unknown[][] }; tableShapes.push([t.head?.length, t.rows?.length]) }
})
rec.blockCounts = counters
rec.svgAndImageHashes = hashes
rec.quizKeys = quizKeys
rec.exerciseAnswers = answers
rec.termNames = termNames
rec.tableShapes = tableShapes

const { countLessonWords } = await import('../src/data/library/types')
rec.wordCount = countLessonWords(lesson)
rec.boldFails = boldFails
rec.tickFails = tickFails

console.log(JSON.stringify(rec, null, 1))
