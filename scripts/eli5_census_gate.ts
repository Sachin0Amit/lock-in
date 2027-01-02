/**
 * eli5_census_gate.ts — the ELI5 retrofit campaign's generic never-touch
 * gate for chapters WITHOUT a dedicated per-chapter verifier.
 *
 * Walks a chapter file's exported Chapter and prints a deterministic
 * census of every never-touch surface (ELI5_PEDAGOGY.md §2): identity
 * fields, block kind sequence, quiz keys, exercise answer strings, term
 * names, figure svg checksums, table shapes, objective counts, word
 * counts. Run BEFORE the retrofit (bank) and AFTER (compare) — the two
 * outputs must be IDENTICAL except that word counts may only grow
 * (never-thin law; the gate prints them last, clearly separated).
 *
 *   bun run scripts/eli5_census_gate.ts <absolute-or-relative chapter.ts>
 */
import * as fs from 'fs'
import { createHash } from 'crypto'
import { pathToFileURL } from 'url'

const path = process.argv[2]
if (!path) { console.error('usage: bun run scripts/eli5_census_gate.ts <chapter.ts>'); process.exit(1) }
const mod = await import(pathToFileURL(fs.realpathSync(path)).href)
const chapter: { number: number; slug: string; title: string; status: string; plannedLessons: string[]; lessons: import('../src/data/library/types').Lesson[] } = Object.values(mod).find(
  (v): v is typeof chapter => !!v && typeof v === 'object' && 'lessons' in (v as Record<string, unknown>) && Array.isArray((v as { lessons: unknown }).lessons),
)
if (!chapter) { console.error('no Chapter export found in ' + path); process.exit(1) }

const sha = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 16)
const out: Record<string, unknown> = {}
out.chapter = { number: chapter.number, slug: chapter.slug, title: chapter.title, status: chapter.status, planned: (chapter as any).plannedLessons?.length ?? 0 }

chapter.lessons.forEach((L: import('../src/data/library/types').Lesson) => {
  const rec: Record<string, unknown> = {}
  rec.number = L.number
  rec.title = L.title
  rec.id = L.id
  rec.prereq = L.prerequisites ?? null
  rec.sources = L.sources ?? null
  rec.concepts = L.concepts
  rec.objectivesCount = (L.objectives ?? []).length
  rec.blockKindSeq = L.blocks.map((b: { kind: string }) => b.kind).join('>')
  const counters: Record<string, number> = {}
  const hashes: string[] = []
  const quizKeys: unknown[] = []
  const answers: string[] = []
  const termNames: string[] = []
  const tableShapes: unknown[] = []
  L.blocks.forEach((b: Record<string, unknown>) => {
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
  out['lesson_' + L.number] = rec
})

// word counts LAST — the only field allowed to change (grow, never shrink)
const wc: Record<string, unknown> = {}
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { countLessonWords } = await import('../src/data/library/types')
chapter.lessons.forEach((L: import('../src/data/library/types').Lesson) => { wc[L.number] = countLessonWords(L) })
out._wordCounts = wc

console.log(JSON.stringify(out, null, 1))
console.error('census written for ' + path + ' (' + chapter.lessons.length + ' lessons)')
console.error('file mtime ' + fs.statSync(path).mtime.toISOString())
