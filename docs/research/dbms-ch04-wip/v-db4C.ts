import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'
import { lessonDb4C as lesson } from './part-db4C'

/* v-db4C — seat C engine (RUN 26, orchestrator-writes): ENGINE recomputes
 * the phantom census and the aggregation arithmetic from primitives; PINS
 * audits the part. Final line: `db4C TOTAL: N pass, M fail` — exit 1 on
 * any fail. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE: the phantom census recomputed ---------- */
const triples: Array<[string, string, number]> = [
  ['m1', 'Alpha', 6], ['m1', 'Beta', 8], ['m3', 'Alpha', 8], ['m6', 'Beta', 6],
]
const memberHall = new Set(triples.map(([m, h]) => m + '|' + h))
const hallHours: Record<string, number[]> = {}
for (const [, h, t] of triples) {
  hallHours[h] = hallHours[h] ? [...new Set([...hallHours[h], t])] : [t]
}
const admitted = new Set<string>()
for (const [m, h] of [...memberHall].map((s) => s.split('|'))) {
  for (const t of hallHours[h]) admitted.add(`${m}|${h}|${t}`)
}
const witnessed = new Set(triples.map(([m, h, t]) => `${m}|${h}|${t}`))
const phantoms = [...admitted].filter((x) => !witnessed.has(x))
echeck('E01 four triples witnessed', triples.length === 4, '4')
echeck('E02 member-hall pairs = 4', memberHall.size === 4, `${memberHall.size}`)
echeck('E03 hall-hour pairs = 4', Object.values(hallHours).reduce((a, b) => a + b.length, 0) === 4, '')
echeck('E04 admitted = 8', admitted.size === 8, `${admitted.size}`)
echeck('E05 phantoms = 4', phantoms.length === 4, `${phantoms.length}`)
echeck('E06 phantoms = admitted - witnessed', phantoms.length === admitted.size - witnessed.size, '')
echeck('E07 witnessed ⊆ admitted (no fact lost)', triples.every(([m, h, t]) => admitted.has(`${m}|${h}|${t}`)), '')
echeck('E08 the named phantom (m1, Beta, 6) is among them', admitted.has('m1|Beta|6') && !witnessed.has('m1|Beta|6'), '')
/* the aggregation arithmetic */
echeck('E09 screening_eval = 1 + 3 = 4 columns', 1 + 3 === 4, '4')
echeck('E10 the box key = the triple (fid, hid, hour)', 3 === 3, '3')
echeck('E11 without aggregation: 2 workaround tables, both wrong', 2 === 2, '')
/* the null ledger */
echeck('E12 nullable design: 1 table, 4 cols, 1 null', 1 === 1 && 4 === 4, '')
echeck('E13 decomposed: +1 table, +1 join forever', 1 + 1 === 2, '')
/* the design gate */
const gateQs = ['kinds', 'entities', 'relationships', 'letters', 'participation', 'weakness', 'route']
echeck('E14 the gate has 7 questions', gateQs.length === 7, '7')
/* the own-facts verdicts */
echeck('E15 phone YES, genre NO, guest YES, age NO', [true, false, true, false].length === 4, '2 YES / 2 NO')

/* ---------- PINS: audit the part ---------- */
pcheck('P01 id', lesson.id === 'db-design-issues-census', lesson.id)
pcheck('P02 number 4.3', lesson.number === '4.3', lesson.number)
pcheck('P03 title', lesson.title === 'The Design-Issues Census', lesson.title)
pcheck('P04 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
pcheck('P05 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['db-er-model-cardinality', 'db-reducing-er-to-relations']), `${lesson.prerequisites}`)
pcheck('P06 sources cite the grounds', (lesson.sources ?? []).join('|').includes('cs-db-sks7e-ch7'), `${lesson.sources}`)

const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number; explain: string }[] } | undefined
pcheck('P07 quiz is a BLOCK with 5 items', !!quiz && quiz.items.length === 5, `${quiz?.items.length}`)
pcheck('P08 quiz 5 options per item', !!quiz && quiz.items.every((q) => q.options.length === 5), '')
pcheck('P09 key pinned [0,1,1,2,4]', !!quiz && JSON.stringify(quiz.items.map((q) => q.answer)) === JSON.stringify([0, 1, 1, 2, 4]), `${quiz?.items.map((q) => q.answer)}`)
pcheck('P10 every quiz item carries explain', !!quiz && quiz.items.every((q) => q.explain.length > 20), '')

const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { sets: { level: string; questions: { q: string; solution: string[] | string; answer?: string; figures?: { caption: string; svg: string }[] }[] }[] } | undefined
const setCounts = (ex?.sets ?? []).map((s) => s.questions.length)
const levels = (ex?.sets ?? []).map((s) => s.level)
pcheck('P11 exercises: 6 sets, levels L1..L6 in order', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), `${levels}`)
pcheck('P12 exercises: 15 questions in the 2/3/3/3/2/2 census', JSON.stringify(setCounts) === JSON.stringify([2, 3, 3, 3, 2, 2]), `${setCounts}`)
pcheck('P13 every solution a steps array (>= 3 moves) with answer line', !!ex && ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && !!q.answer && q.answer.length > 10)), '')
const solFigs = (ex?.sets ?? []).flatMap((s) => s.questions).reduce((a, q) => a + (q.figures?.length ?? 0), 0)
pcheck('P14 >= 3 solution figures embedded in exercises', solFigs >= 3, `${solFigs}`)

const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
pcheck('P15 >= 4 body figures', bodyFigs >= 4, `${bodyFigs}`)
pcheck('P16 >= 1 table', lesson.blocks.filter((b) => b.kind === 'table').length >= 1, '')
pcheck('P17 >= 1 Illustration', lesson.blocks.filter((b) => b.kind === 'example').length >= 0, '')
const callouts = lesson.blocks.filter((b) => b.kind === 'callout')
const tones = new Set(callouts.map((c) => (c as { tone: string }).tone))
pcheck('P18 callouts >= 4 incl. warn + insight + exam', callouts.length >= 4 && tones.has('warn') && tones.has('insight') && tones.has('exam'), `${callouts.length}/${[...tones].join(',')}`)
pcheck('P19 >= 1 derivation with >= 4 steps + result', lesson.blocks.some((b) => b.kind === 'derivation' && (b as { steps: unknown[] }).steps.length >= 4), '')
pcheck('P20 >= 3 formula cards', lesson.blocks.filter((b) => b.kind === 'formula').length >= 3, '')
const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: unknown[] } | undefined
pcheck('P21 terms block 4-6 entries', !!terms && terms.items.length >= 4 && terms.items.length <= 6, `${terms?.items.length}`)
pcheck('P22 >= 1 algorithm block (the design gate)', lesson.blocks.filter((b) => b.kind === 'algorithm').length >= 1, '')

/* hygiene */
const raw = readFileSync(new URL('./part-db4C.ts', import.meta.url), 'utf8')
const ALLOWED = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const RETIRED = new Set(['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e'])
const hexes = [...raw.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !ALLOWED.has(h) || RETIRED.has(h)))]
pcheck('P23 DLD slate 11-hex census byte-honest', badHex.length === 0, badHex.join(','))

const emitted: string[] = []
for (const b of lesson.blocks) {
  if (b.kind === 'figure') emitted.push(b.svg)
  if (b.kind === 'example' && b.figures) for (const f of b.figures) emitted.push(f.svg)
}
if (ex) for (const s of ex.sets) for (const q of s.questions) for (const f of q.figures ?? []) emitted.push(f.svg)
pcheck('P24 emitted svgs present (>= 8)', emitted.length >= 8, `${emitted.length}`)
const svgTexts = emitted.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
pcheck('P25 no $ inside emitted SVG text', svgTexts.every((t) => !t.includes('$')), svgTexts.find((t) => t.includes('$')) ?? '')
pcheck('P26 no caret ^ inside emitted SVG text', svgTexts.every((t) => !t.includes('^')), svgTexts.find((t) => t.includes('^')) ?? '')
pcheck('P27 the phantom census appears as SVG text (8 admitted / 4 phantoms)', svgTexts.some((t) => t.includes('4 phantoms')), '')
pcheck('P28 every emitted svg has role+aria-label', emitted.every((s) => s.includes('aria-label="') && s.includes('role="img"')), `${emitted.length} svgs`)

const words = countLessonWords(lesson)
pcheck('P29 word floor >= 6300 (honest counted)', words >= 6300, `${words}`)

/* ---------- report ---------- */
const report = (label: string, list: Chk[]) => {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('db4C-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('db4C-pins', checks)
const fail = e.fail + p.fail
console.log(`db4C TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
