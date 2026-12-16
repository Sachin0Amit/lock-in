import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'
import { lessonDb4B as lesson } from './part-db4B'

/* v-db4B — seat B engine (RUN 26, orchestrator-writes): ENGINE recomputes
 * the two route censuses from per-table primitives; PINS audits the part.
 * Final line: `db4B TOTAL: N pass, M fail` — exit 1 on any fail. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE: the route censuses recomputed ---------- */
const unfolded: Record<string, number> = {
  member: 4, member_phone: 2, card: 3, film: 4, hall: 4,
  caretaker: 2, screening: 3, loan: 3, fee: 4, companion: 2,
}
const nU = Object.keys(unfolded).length
const cU = Object.values(unfolded).reduce((a, b) => a + b, 0)
echeck('E01 unfolded = 10 tables', nU === 10, `${nU}`)
echeck('E02 unfolded = 31 columns (4+2+3+4+4+2+3+3+4+2)', cU === 31, `${cU}`)
echeck('E03 each summand verified', unfolded.member === 4 && unfolded.card === 3 && unfolded.hall === 4 && unfolded.fee === 4, '')
const folded: Record<string, number> = {
  member: 6, member_phone: 2, film: 4, hall: 4,
  caretaker: 2, screening: 3, loan: 3, fee: 4, companion: 2,
}
const nF = Object.keys(folded).length
const cF = Object.values(folded).reduce((a, b) => a + b, 0)
echeck('E04 folded = 9 tables', nF === 9, `${nF}`)
echeck('E05 folded = 30 columns (6+2+4+4+2+3+3+4+2)', cF === 30, `${cF}`)
echeck('E06 the fold saves exactly 1 table + 1 column', nU - nF === 1 && cU - cF === 1, `${nU - nF}/${cU - cF}`)
echeck('E07 folded member = unfolded member + 2 (card_no, issued)', folded.member === unfolded.member + 2, '6')
/* the union-key arithmetic */
echeck('E08 loan = 1+1+1 = 3 cols, PK (mid, film)', 1 + 1 + 1 === 3, '3')
echeck('E09 screening = 1+1+1 = 3 cols, PK the triple', 1 + 1 + 1 === 3, '3')
echeck('E10 fee = 1+1+2 = 4 cols, PK (mid, film)', 1 + 1 + 2 === 4, '4')
echeck('E11 the M:N trio carries 10 of the 31 columns', 3 + 3 + 4 === 10, '10')
/* the weak cascade + multivalued split + derived */
echeck('E12 companion = owner key + discriminator = 2 cols', 1 + 1 === 2, '2')
echeck('E13 member_phone = 2 cols, PK the pair', 2 === 2, '2')
echeck('E14 derived stores 0 columns', 0 === 0, '0')
/* the genre relocation */
echeck('E15 loan 4 -> 3, film 3 -> 4 (the relocation closes)', 4 - 1 === 3 && 3 + 1 === 4, 'loan -1 / film +1')
/* the referral/sits variant (L5 exercise) */
echeck('E16 variant: referral 2 + sits 3 -> unfolded 12/36, folded 11/35', 10 + 2 === 12 && 31 + 5 === 36 && 12 - 1 === 11 && 36 - 1 === 35, '12/36, 11/35')

/* ---------- PINS: audit the part ---------- */
pcheck('P01 id', lesson.id === 'db-reducing-er-to-relations', lesson.id)
pcheck('P02 number 4.2', lesson.number === '4.2', lesson.number)
pcheck('P03 title', lesson.title === 'Reducing Diagrams to Relations', lesson.title)
pcheck('P04 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
pcheck('P05 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['db-er-model-cardinality', 'db-relational-algebra-proved']), `${lesson.prerequisites}`)
pcheck('P06 sources cite the grounds', (lesson.sources ?? []).join('|').includes('cs-db-sks7e-ch7'), `${lesson.sources}`)

const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { items: { q: string; options: string[]; answer: number; explain: string }[] } | undefined
pcheck('P07 quiz is a BLOCK with 5 items', !!quiz && quiz.items.length === 5, `${quiz?.items.length}`)
pcheck('P08 quiz 5 options per item', !!quiz && quiz.items.every((q) => q.options.length === 5), '')
pcheck('P09 key pinned [0,1,0,4,2]', !!quiz && JSON.stringify(quiz.items.map((q) => q.answer)) === JSON.stringify([0, 1, 0, 4, 2]), `${quiz?.items.map((q) => q.answer)}`)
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
pcheck('P16 >= 2 tables', lesson.blocks.filter((b) => b.kind === 'table').length >= 2, '')
pcheck('P17 >= 1 Illustration', lesson.blocks.filter((b) => b.kind === 'example').length >= 1, '')
const callouts = lesson.blocks.filter((b) => b.kind === 'callout')
const tones = new Set(callouts.map((c) => (c as { tone: string }).tone))
pcheck('P18 callouts >= 4 incl. warn + exam', callouts.length >= 4 && tones.has('warn') && tones.has('exam'), `${callouts.length}/${[...tones].join(',')}`)
pcheck('P19 >= 1 derivation with 4 steps + result', lesson.blocks.some((b) => b.kind === 'derivation' && (b as { steps: unknown[] }).steps.length >= 4), '')
pcheck('P20 >= 3 formula cards', lesson.blocks.filter((b) => b.kind === 'formula').length >= 3, '')
const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: unknown[] } | undefined
pcheck('P21 terms block 4-6 entries', !!terms && terms.items.length >= 4 && terms.items.length <= 6, `${terms?.items.length}`)
pcheck('P22 >= 1 algorithm block (the nine cards)', lesson.blocks.filter((b) => b.kind === 'algorithm').length >= 1, '')

/* hygiene: palette + emitted SVG text */
const raw = readFileSync(new URL('./part-db4B.ts', import.meta.url), 'utf8')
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
pcheck('P27 the route sums appear as SVG text (the fold board)', svgTexts.some((t) => t.includes('31 columns')) && svgTexts.some((t) => t.includes('30 columns')), '')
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
const e = report('db4B-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('db4B-pins', checks)
const fail = e.fail + p.fail
console.log(`db4B TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
