/**
 * check-seat41-census.ts — the STRONG never-touch check for seat 41:
 * parses the part file's Lesson export and recomputes the exact census
 * fields eli5_census_gate.ts produces, then compares them to pins-41.txt.
 * Verifies: blockKindSeq, blockCounts, quizKeys, exerciseAnswers,
 * termNames, tableShapes, objectivesCount, id/number/title/prereq/
 * sources/concepts, and the sha256-16 svg/image hashes (so every svg
 * string is proven byte-identical without touching it).
 */
import { createHash } from 'crypto'
const mod = await import((await import('url')).pathToFileURL(require('fs').realpathSync('docs/research/eli5-cf-ch04-wip/part-eli5-41.ts')).href)
const fs = await import('fs')
const L = Object.values(mod).find((v: unknown) => !!v && typeof v === 'object' && 'blocks' in (v as Record<string, unknown>)) as import('../../src/data/library/types').Lesson
const pins = JSON.parse(fs.readFileSync('docs/research/eli5-cf-ch04-wip/pins-41.txt', 'utf8').split('\n').slice(1).join('\n'))

const sha = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 16)
let fails = 0
const ok = (name: string, cond: boolean, detail?: unknown) => {
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail !== undefined ? '  ' + JSON.stringify(detail) : ''))
  if (!cond) fails++
}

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
  if (b.kind === 'exercises') { const sets = (b as { sets?: { questions?: Record<string, unknown>[] }[] }).sets ?? []; sets.forEach((s) => (s.questions ?? []).forEach((q) => answers.push(String(q.answer ?? '')))) }
  if (b.kind === 'terms') { (b as { items?: { term?: string }[] }).items?.forEach((it) => termNames.push(it.term ?? '')) }
  if (b.kind === 'table') { const t = b as { head?: unknown[]; rows?: unknown[][] }; tableShapes.push([t.head?.length, t.rows?.length]) }
})

ok('blockKindSeq', L.blocks.map((b: { kind: string }) => b.kind).join('>') === pins.blockKindSeq)
ok('blockCounts', JSON.stringify(Object.entries(counters).sort()) === JSON.stringify(Object.entries(pins.blockCounts).sort()))
ok('svgAndImageHashes (every svg string byte-identical)', JSON.stringify(hashes) === JSON.stringify(pins.svgAndImageHashes), hashes)
ok('quizKeys [2,0,3,1,3]', JSON.stringify(quizKeys) === JSON.stringify(pins.quizKeys), quizKeys)
ok('exerciseAnswers (15, byte-identical)', JSON.stringify(answers) === JSON.stringify(pins.exerciseAnswers))
ok('termNames', JSON.stringify(termNames) === JSON.stringify(pins.termNames))
ok('tableShapes', JSON.stringify(tableShapes) === JSON.stringify(pins.tableShapes))
ok('objectivesCount', L.objectives?.length === pins.objectivesCount)
ok('id', L.id === pins.id)
ok('number', L.number === pins.number)
ok('title', L.title === pins.title)
ok('prereq', JSON.stringify(L.prerequisites) === JSON.stringify(pins.prereq))
ok('sources', JSON.stringify(L.sources) === JSON.stringify(pins.sources))
ok('concepts', JSON.stringify(L.concepts) === JSON.stringify(pins.concepts))
process.exit(fails ? 1 : 0)
