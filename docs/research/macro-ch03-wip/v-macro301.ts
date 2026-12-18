import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro301 } from './part-macro301'

/**
 * v-macro301.ts — verification engine for macroeconomics lesson 3.1
 * "The MPC Ledger" (EXAM-GAP LANE RUN 33, seat 33-a; orchestrator-solo).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro301.md from
 * primitives declared here (the part object is NOT read in this section).
 * PIN section: audits the part object — block census, quiz key [0,0,0,1,4],
 * 5×5 quiz with explains, the 15-exercise census 2/3/3/3/2/2, array
 * solutions, solution figures, word floor, body-figure captions, svg
 * hygiene (plain text, U+2212 minus, no caret, aria, palette hexes, font
 * sizes, stroke widths), prerequisites exact and resolving.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch03-wip/v-macro301.ts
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
const Ys = [0, 200, 400, 480, 600, 800, 1000]
const C = Ys.map((y) => a + b * y)
const S = Ys.map((y, i) => y - C[i])

// the schedule census
check('E01 C(0) = 120', C[0] === 120)
check('E02 C(200) = 270', C[1] === 270)
check('E03 C(400) = 420', C[2] === 420)
check('E04 C(480) = 480 (break-even)', C[3] === 480)
check('E05 C(600) = 570', C[4] === 570)
check('E06 C(800) = 720', C[5] === 720)
check('E07 C(1000) = 870', C[6] === 870)
check('E08 S census', JSON.stringify(S) === JSON.stringify([-120, -70, -20, 0, 30, 80, 130]), JSON.stringify(S))
check('E09 break-even a/(1-b) = 480', a / mps === 480)
check('E10 MPC constant on every consecutive pair', Ys.slice(1).every((y, i) => close((C[i + 1] - C[i]) / (y - Ys[i]), b)))
check('E11 MPS constant on every consecutive pair', Ys.slice(1).every((y, i) => close((S[i + 1] - S[i]) / (y - Ys[i]), mps)))
check('E12 MPC + MPS = 1', close(b + mps, 1))
// the APC/APS ladders
const apc = Ys.filter((y) => y).map((y) => (a + b * y) / y)
const apcWant = [1.35, 1.05, 1.0, 0.95, 0.9, 0.87]
check('E13 APC ladder 1.35/1.05/1.00/0.95/0.90/0.87', apc.every((v, i) => close(v, apcWant[i], 1e-9)), apc.map((v) => v.toFixed(4)).join(','))
const apsWant = [-0.35, -0.05, 0, 0.05, 0.1, 0.13]
const aps = Ys.filter((y) => y).map((y) => (y - (a + b * y)) / y)
check('E14 APS ladder −0.35/−0.05/0/0.05/0.10/0.13', aps.every((v, i) => close(v, apsWant[i], 1e-9)))
check('E15 APC + APS = 1 at every row', apc.every((v, i) => close(v + aps[i], 1, 1e-9)))
check('E16 APC monotone decreasing', apc.every((v, i) => i === 0 || v < apc[i - 1]))
check('E17 APC = a/Y + b decomposition', Ys.filter((y) => y).every((y, i) => close(a / y + b, apc[i], 1e-9)))
// the multiplier preview (chapter world W)
const I0 = 150
const Ystar = (a + I0) / (1 - b)
check('E18 chapter world: Y* = 1080 with I = 150', Ystar === 1080)
check('E19 multiplier k = 4', close(k, 4))
check('E20 equilibrium saving S* = 150 = I', close(-a + mps * Ystar, I0))
// variant world V1 (exercises)
const v1a = 100
const v1b = 0.8
check('E21 V1 C(250) = 300', v1a + v1b * 250 === 300)
check('E22 V1 break-even 500', close(v1a / (1 - v1b), 500, 1e-9))
check('E23 V1 APC(250) = 1.2', close((v1a + v1b * 250) / 250, 1.2, 1e-9))
check('E24 V1 S(600) = 20', 600 - (v1a + v1b * 600) === 20)
check('E25 V1 schedule rung ΔC = 80 per ΔY = 100', close(v1b * 100, 80))
check('E26 V1 APC(600) = 29/30', close((v1a + v1b * 600) / 600, 29 / 30, 1e-9))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro301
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

check('P01 id', L.id === 'macro-kc-mpc-ledger')
check('P02 number 3.1', L.number === '3.1')
check('P03 title', L.title === 'The MPC Ledger')
check('P04 concepts 5–8', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4–6', L.objectives.length >= 4 && L.objectives.length <= 6, String(L.objectives.length))
check('P06 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-mon-ncert-money-banking']))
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
check('P21 quiz key [0,0,0,1,4]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0, 0, 0, 1, 4]), JSON.stringify(quiz.items.map((i) => i.answer)))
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
const partSrc = fs.readFileSync(new URL('./part-macro301.ts', import.meta.url), 'utf-8')
const stripped = partSrc
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
check('P33 no visible caret outside $...$/latex:/formula:', !(stripped.match(/\^/g) ?? []).length)
check('P34 no lone backslash-letter TeX outside \\\\ and \\u', (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0)

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
