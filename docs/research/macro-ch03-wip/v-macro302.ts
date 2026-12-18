import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro302 } from './part-macro302'

/**
 * v-macro302.ts — verification engine for macroeconomics lesson 3.2
 * "The Multiplier Geometry" (EXAM-GAP LANE RUN 34, seat 34-b;
 * orchestrator-solo per the amendment-5 ladder).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro302.md
 * from primitives declared here. PIN section: audits the part object —
 * block census, quiz key [3,3,3,4,2], 5×5 quiz with explains, the
 * 15-exercise census 2/3/3/3/2/2, array solutions, solution figures,
 * word floor, body-figure captions, svg hygiene (plain text, U+2212
 * minus, no caret, aria, palette hexes, font sizes, stroke widths),
 * prerequisites exact and resolving.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch03-wip/v-macro302.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */
const a = 120
const b = 0.75
const mps = 1 - b
const k = 1 / (1 - b)
const I0 = 150
const Ystar = (a + I0) / (1 - b)
check('E01 Y* = (120+150)/0.25 = 1080', Ystar === 1080)
check('E02 k = 1/(1-0.75) = 4', k === 4)
check('E03 MPS = 0.25', mps === 0.25)
check('E04 S* = 150 = I (the baseline closes)', close(-a + mps * Ystar, I0))
check('E05 AE0 intercept a + I = 270', a + I0 === 270)
// the shift
const dI = 60
const I1 = I0 + dI
const Y1 = (a + I1) / (1 - b)
check('E06 I1 = 210', I1 === 210)
check('E07 Y1 = (120+210)/0.25 = 1320', Y1 === 1320)
check('E08 ΔY = 240 = k × ΔI = 4 × 60', close(Y1 - Ystar, k * dI) && close(Y1 - Ystar, 240))
check('E09 AE1 intercept a + I1 = 330 (parallel: slope unchanged)', a + I1 === 330)
// the rounds chain
const rounds: number[] = []
let spent = dI
for (let i = 0; i < 6; i++) { rounds.push(spent); spent *= b }
check('E10 rounds 60/45/33.75/25.3125/18.984375/14.23828125',
  close(rounds[0], 60) && close(rounds[1], 45) && close(rounds[2], 33.75) &&
  close(rounds[3], 25.3125) && close(rounds[4], 18.984375) && close(rounds[5], 14.23828125),
  rounds.map((v) => String(v)).join(','))
const sums: number[] = []
let acc = 0
for (const r of rounds) { acc += r; sums.push(acc) }
check('E11 partial sums 60/105/138.75/164.0625/183.046875/197.28515625',
  close(sums[0], 60) && close(sums[1], 105) && close(sums[2], 138.75) &&
  close(sums[3], 164.0625) && close(sums[4], 183.046875) && close(sums[5], 197.28515625),
  sums.map((v) => String(v)).join(','))
const tail6 = 240 - sums[5]
check('E12 tail after round 6 = 42.71484375', close(tail6, 42.71484375))
check('E13 tail = ΔI·b⁶/(1−b) closes the sum', close(dI * Math.pow(b, 6) / mps, tail6, 1e-6))
check('E14 infinite sum = ΔI/(1−b) = 240', close(dI / (1 - b), 240))
// the k ladder
const ladder: Array<[number, number]> = [[0.5, 2], [0.6, 2.5], [0.75, 4], [0.8, 5], [0.9, 10]]
check('E15 k-ladder 2/2.5/4/5/10 at 0.5/0.6/0.75/0.8/0.9',
  ladder.every(([m, kv]) => close(1 / (1 - m), kv, 1e-9)))
check('E16 k = 1/MPS identity', close(1 / mps, 4))
// the wedge at the old Y*
const ADold = (a + I1) + b * Ystar
check('E17 AD(1080) = 1140', close(ADold, 1140))
check('E18 excess demand at old Y* = 60 = ΔI', close(ADold - Ystar, dI))
// the named NCERT cross-check pair (cited, never ours)
const ncB = 0.8
const ncA = 40
check('E19 NCERT pair: I = 10 → Y = 250', close((ncA + 10) / (1 - ncB), 250))
check('E20 NCERT pair: I = 20 → Y = 300', close((ncA + 20) / (1 - ncB), 300))
check('E21 NCERT k = 5, ΔY = 50 = 5 × 10', close(1 / (1 - ncB), 5) && close(300 - 250, 50))
// variant world V2 (exercises)
const v2a = 90
const v2b = 0.8
const v2I = 110
const v2Y = (v2a + v2I) / (1 - v2b)
check('E22 V2 Y* = (90+110)/0.2 = 1000', close(v2Y, 1000))
check('E23 V2 k = 5', close(1 / (1 - v2b), 5))
check('E24 V2 ΔI = +50 → Y1 = 1250, ΔY = 250 = 5 × 50', close((v2a + v2I + 50) / (1 - v2b), 1250) && close(1250 - 1000, 250))
check('E25 V2 rounds 50/40/32', close(50 * v2b, 40) && close(50 * v2b * v2b, 32))
check('E26 V2 partial sum after 3 rounds = 122', close(50 + 40 + 32, 122))
check('E27 V2 wedge at old Y*: AD(1000) = 1050, excess 50', close(v2a + v2I + 50 + v2b * 1000, 1050) && close(v2a + v2I + 50 + v2b * 1000 - 1000, 50))
check('E28 MPC 0.75 vs 0.8: same 60 → 240 vs 300', close(4 * 60, 240) && close(5 * 60, 300))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro302
const svgHygiene = (svg: string): string[] => {
  const bad: string[] = []
  const texts = svg.match(/<text[^>]*>[\s\S]*?<\/text>/g) ?? []
  for (const t of texts) {
    const inner = t.replace(/<[^>]+>/g, '')
    if (inner.includes('$')) bad.push(`$ in text: ${inner.slice(0, 30)}`)
    if (inner.includes('^')) bad.push(`caret: ${inner.slice(0, 30)}`)
    if (/-%?\.?\d/.test(inner.replace(/−/g, ''))) bad.push(`hyphen-minus before digit: ${inner.slice(0, 30)}`)
  }
  for (const m of svg.matchAll(/font-size="(\d+\.?\d*)"/g)) if (Number(m[1]) < 10.5) bad.push(`font ${m[1]}`)
  for (const m of svg.matchAll(/stroke-width="(\d+\.?\d*)"/g)) if (Number(m[1]) < 1.2) bad.push(`stroke ${m[1]}`)
  return bad
}
const allowedHexes = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5'])
const paletteBad = (svg: string): string[] =>
  (svg.match(/#[0-9a-fA-F]{6}/g) ?? []).filter((h) => !allowedHexes.has(h.toLowerCase()))

check('P01 id', L.id === 'macro-kc-multiplier-geometry')
check('P02 number 3.2', L.number === '3.2')
check('P03 title', L.title === 'The Multiplier Geometry')
check('P04 concepts 5–8', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4–6', L.objectives.length >= 4 && L.objectives.length <= 6, String(L.objectives.length))
check('P06 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-kc-mpc-ledger']))
check('P07 sources present', (L.sources ?? []).length >= 1)
const blocks = L.blocks
check('P08 exactly one quiz block', blocks.filter((x) => x.kind === 'quiz').length === 1)
check('P09 exactly one exercises block', blocks.filter((x) => x.kind === 'exercises').length === 1)
const bodyFigs = blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
check('P10 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P11 body captions "Figure N · "', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)), bodyFigs.map((f) => f.caption.slice(0, 12)).join(','))
check('P12 every body svg has aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))
check('P13 callout tones union covers definition+insight+warn+exam', ['definition', 'insight', 'warn', 'exam'].every((t) => blocks.some((x) => x.kind === 'callout' && x.tone === t)))
check('P14 at least one terms block', blocks.some((x) => x.kind === 'terms'))
check('P15 at least one derivation', blocks.some((x) => x.kind === 'derivation'))
check('P16 at least one formula', blocks.some((x) => x.kind === 'formula'))
check('P17 at least one example', blocks.some((x) => x.kind === 'example'))
check('P18 at least one table', blocks.some((x) => x.kind === 'table'))
check('P19 at least one roman list', blocks.some((x) => x.kind === 'list' && x.marker === 'roman'))
// quiz pin
const quiz = blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')!
check('P20 quiz 5 items', quiz.items.length === 5)
check('P21 quiz key [3,3,3,4,2]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([3, 3, 3, 4, 2]), JSON.stringify(quiz.items.map((i) => i.answer)))
check('P22 quiz 5 options each', quiz.items.every((i) => i.options.length === 5))
check('P23 quiz explains present', quiz.items.every((i) => i.explain.length > 40))
// exercises pin
const ex = blocks.find((x): x is Extract<typeof x, { kind: 'exercises' }> => x.kind === 'exercises')!
const levels = ex.sets.map((s) => ({ level: s.level, n: s.questions.length }))
check('P24 exercise census 2/3/3/3/2/2', JSON.stringify(levels.map((s) => s.n)) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(levels))
check('P25 levels L1..L6 in order', levels.map((s) => s.level).join() === 'L1,L2,L3,L4,L5,L6')
const allQ = ex.sets.flatMap((s) => s.questions)
check('P26 every solution is a steps array', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
check('P27 every answer a nonempty string', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
const figQs = allQ.filter((q) => (q.figures?.length ?? 0) > 0)
check('P28 >= 6 questions carry solution figures', figQs.length >= 6, String(figQs.length))
const solFigs = allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0)
check('P29 solution figures >= 3', solFigs >= 3, String(solFigs))
// word floor
const words = countLessonWords(L)
check('P30 word floor >= 6000', words >= 6000, String(words))
// svg hygiene across every svg in the lesson
const allSvgs: string[] = [
  ...bodyFigs.map((f) => f.svg),
  ...allQ.flatMap((q) => (q.figures ?? []).map((f) => f.svg)),
]
check('P31 all svgs clean (no $/caret/hyphen-minus, fonts, strokes)', allSvgs.every((s) => svgHygiene(s).length === 0), allSvgs.flatMap((s) => svgHygiene(s)).slice(0, 4).join(' | '))
check('P32 palette hexes only', allSvgs.every((s) => paletteBad(s).length === 0), allSvgs.flatMap((s) => paletteBad(s)).slice(0, 4).join(','))
// no caret outside KaTeX in the whole file source (imported here as text)
import * as fs from 'node:fs'
const partSrc = fs.readFileSync(new URL('./part-macro302.ts', import.meta.url), 'utf-8')
const stripped = partSrc
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/formula:\s*'[^']*'/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
check('P33 no visible caret outside $...$/latex:/formula:', !(stripped.match(/\^/g) ?? []).length)
check('P34 no lone backslash-letter TeX outside \\\\ and \\u', (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0)

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)