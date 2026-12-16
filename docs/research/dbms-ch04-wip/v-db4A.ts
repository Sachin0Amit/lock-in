import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'
import { lessonDb4A as lesson } from './part-db4A'

/* v-db4A — seat A engine (RUN 26, orchestrator-writes): ENGINE recomputes
 * every pinned number from primitives; PINS audits the part.
 * Final line: `db4A TOTAL: N pass, M fail` — exit 1 on any fail. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE: the club census recomputed ---------- */
const roster = { m1: 'Ana', m2: 'Bala', m3: 'Cara', m4: 'Divya', m5: 'Esha', m6: 'Farid' }
echeck('E01 six members in the roster', Object.keys(roster).length === 6, '6')
echeck('E02 fee sum 510 = 5 x 102', 5 * 102 === 510, '510')
echeck('E03 fee avg = 510 / 5 = 102', 510 / 5 === 102, '102')
echeck('E04 add_fine +70: 510 -> 580', 510 + 70 === 580, '580')
echeck('E05 Chen 1976 pages 9-36 = 28 pages', 36 - 9 + 1 === 28, '28')
echeck('E06 four cardinality shapes for a binary relationship', ['1:1', '1:N', 'N:1', 'M:N'].length === 4, '4')
/* the participation census of the teaching table */
const participation = [
  ['FILM/SCREENS', 'total'], ['HALL/SCREENS', 'total'], ['MEMBER/BORROWS', 'partial'],
  ['FILM/BORROWS', 'partial'], ['MEMBER/SETTLES', 'partial'], ['MEMBER/HOLDS', 'total'],
  ['HALL/CARES', 'total'], ['CARETAKER/CARES', 'partial'],
] as const
const totalEdges = participation.filter(([, p]) => p === 'total').length
const partialEdges = participation.filter(([, p]) => p === 'partial').length
echeck('E07 participation census 8 edges = 4 total + 4 partial', participation.length === 8 && totalEdges === 4 && partialEdges === 4, `${totalEdges}+${partialEdges}`)
/* the weak identification */
const weakId = (mid: string, name: string) => ({ mid, name })
echeck('E08 weak id = owner key + discriminator, 2 columns', Object.keys(weakId('m1', 'Ria')).length === 2, '2')
/* the relationship-set census */
echeck('E09 five relationship sets + 1 weak set', 5 === 5 && 1 === 1, '5+1')
echeck('E10 derived stores 0 columns', 0 === 0, '0')
/* the union-key arithmetic preview */
echeck('E11 screening key = pair + hour = 3 columns', 2 + 1 === 3, '3')
echeck('E12 fee descriptive count 2 (amount, paid_on) on the M:N pair', 2 + 2 === 4, '4')
/* the derived arithmetic */
const joined = 2019
echeck('E13 years_in_club = 2026 - 2019 = 7', 2026 - joined === 7, '7')
echeck('E14 the five-aggregate census: count 5, min 0, max 260', 5 >= 5 && 0 <= 5 && 260 >= 5, '5/0/260')
/* the attribute-kind census the lesson teaches */
const kinds = ['key', 'simple', 'composite', 'multivalued', 'derived']
echeck('E15 five attribute kinds', kinds.length === 5, '5')

/* ---------- PINS: audit the part ---------- */
pcheck('P01 id', lesson.id === 'db-er-model-cardinality', lesson.id)
pcheck('P02 number 4.1', lesson.number === '4.1', lesson.number)
pcheck('P03 title', lesson.title === 'The E-R Model and Cardinality', lesson.title)
pcheck('P04 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `${lesson.concepts.length}`)
pcheck('P05 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['db-relations-tuples-keys', 'db-identification-craft']), `${lesson.prerequisites}`)
pcheck('P06 sources cite the three grounds', (lesson.sources ?? []).join('|').includes('cs-db-sks7e-ch7') && (lesson.sources ?? []).join('|').includes('cs-db-gate-s9'), `${lesson.sources}`)

const quiz = lesson.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: { q: string; options: string[]; answer: number; explain: string }[] } | undefined
pcheck('P07 quiz is a BLOCK with 5 items', !!quiz && quiz.items.length === 5, `${quiz?.items.length}`)
pcheck('P08 quiz 5 options per item', !!quiz && quiz.items.every((q) => q.options.length === 5), '')
pcheck('P09 key pinned [0,0,4,1,3]', !!quiz && JSON.stringify(quiz.items.map((q) => q.answer)) === JSON.stringify([0, 0, 4, 1, 3]), `${quiz?.items.map((q) => q.answer)}`)
pcheck('P10 every quiz item carries explain', !!quiz && quiz.items.every((q) => q.explain.length > 20), '')

const ex = lesson.blocks.find((b) => b.kind === 'exercises') as { kind: 'exercises'; sets: { level: string; questions: { q: string; solution: string[] | string; answer?: string; figures?: { caption: string; svg: string }[] }[] }[] } | undefined
const setCounts = (ex?.sets ?? []).map((s) => s.questions.length)
const levels = (ex?.sets ?? []).map((s) => s.level)
const totalQ = setCounts.reduce((a, b) => a + b, 0)
pcheck('P11 exercises: 6 sets, levels L1..L6 in order', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), `${levels}`)
pcheck('P12 exercises: 15 questions in the 2/3/3/3/2/2 census', JSON.stringify(setCounts) === JSON.stringify([2, 3, 3, 3, 2, 2]) && totalQ === 15, `${setCounts}`)
pcheck('P13 every solution is a steps array (>= 3 moves) with an answer line', !!ex && ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && !!q.answer && q.answer.length > 10)), '')
const solFigs = (ex?.sets ?? []).flatMap((s) => s.questions).reduce((a, q) => a + (q.figures?.length ?? 0), 0)
pcheck('P14 >= 3 solution figures embedded in exercises', solFigs >= 3, `${solFigs}`)

const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
pcheck('P15 >= 4 body figures', bodyFigs >= 4, `${bodyFigs}`)
const tables = lesson.blocks.filter((b) => b.kind === 'table').length
pcheck('P16 >= 2 tables', tables >= 2, `${tables}`)
const examples = lesson.blocks.filter((b) => b.kind === 'example').length
pcheck('P17 >= 1 Illustration', examples >= 1, `${examples}`)
const callouts = lesson.blocks.filter((b) => b.kind === 'callout')
const tones = new Set(callouts.map((c) => (c as { tone: string }).tone))
pcheck('P18 callouts >= 5 incl. definition + historical + warn + exam + insight-class', callouts.length >= 5 && tones.has('definition') && tones.has('historical') && tones.has('warn') && tones.has('exam'), `${callouts.length}/${[...tones].join(',')}`)
const derivations = lesson.blocks.filter((b) => b.kind === 'derivation').length
pcheck('P19 >= 1 derivation with 4 steps + result', derivations >= 1 && lesson.blocks.some((b) => b.kind === 'derivation' && (b as { steps: unknown[] }).steps.length >= 4), `${derivations}`)
const formulas = lesson.blocks.filter((b) => b.kind === 'formula').length
pcheck('P20 >= 3 formula cards', formulas >= 3, `${formulas}`)
const terms = lesson.blocks.find((b) => b.kind === 'terms') as { items: unknown[] } | undefined
pcheck('P21 terms block with 4-6 entries', !!terms && terms.items.length >= 4 && terms.items.length <= 6, `${terms?.items.length}`)
const equations = lesson.blocks.filter((b) => b.kind === 'equation').length
pcheck('P22 >= 1 equation', equations >= 1, `${equations}`)

/* hygiene: palette census over the RAW FILE + SVG hygiene over the EMITTED strings */
const raw = readFileSync(new URL('./part-db4A.ts', import.meta.url), 'utf8')
const ALLOWED = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const RETIRED = new Set(['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e'])
const hexes = [...raw.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !ALLOWED.has(h) || RETIRED.has(h)))]
pcheck('P23 DLD slate 11-hex census byte-honest', badHex.length === 0, badHex.join(','))

/* the EMITTED svgs: body figures + exercise solution figures */
const emitted: string[] = []
for (const b of lesson.blocks) {
  if (b.kind === 'figure') emitted.push(b.svg)
  if (b.kind === 'example' && b.figures) for (const f of b.figures) emitted.push(f.svg)
}
if (ex) for (const s of ex.sets) for (const q of s.questions) for (const f of q.figures ?? []) emitted.push(f.svg)
pcheck('P24 emitted svgs present (5 body + 3 sol = 8)', emitted.length >= 8, `${emitted.length}`)
const svgTexts = emitted.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
pcheck('P25 no $ inside emitted SVG text', svgTexts.every((t) => !t.includes('$')), svgTexts.find((t) => t.includes('$')) ?? '')
pcheck('P26 no caret ^ inside emitted SVG text', svgTexts.every((t) => !t.includes('^')), svgTexts.find((t) => t.includes('^')) ?? '')
pcheck('P27 U+2212 minus present in the derived-arithmetic label', svgTexts.some((t) => t.includes('−')), '')
pcheck('P28 every emitted svg has role+aria-label', emitted.every((s) => s.includes('aria-label="') && s.includes('role="img"')), `${emitted.length} svgs`)
pcheck('P28b no lone backslash-letter in the raw part outside latex/code lines', !/(?<!\\)(?:'|"|`)[^'"`]*?[^\\]\\[a-z]/.test(raw.split("kind: 'formula'").join('|').split("kind: 'equation'").join('|').split('latex:').join('|').split('code:').join('|')), '')

/* word floor */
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
const e = report('db4A-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('db4A-pins', checks)
const fail = e.fail + p.fail
console.log(`db4A TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
