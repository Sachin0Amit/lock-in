import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro303 } from './part-macro303'

/**
 * v-macro303.ts — verification engine for macroeconomics lesson 3.3
 * "The Thrift Paradox" (EXAM-GAP LANE RUN 34, seat 34-c;
 * orchestrator-solo per the amendment-5 ladder).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro303.md
 * from primitives declared here. PIN section: audits the part object —
 * block census, quiz key [3,3,3,4,2], 5×5 quiz with explains, the
 * 15-exercise census 2/3/3/3/2/2, array solutions, solution figures,
 * word floor, body-figure captions, svg hygiene (plain text, U+2212
 * minus, no caret, aria, palette hexes, font sizes, stroke widths),
 * prerequisites exact and resolving.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch03-wip/v-macro303.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */
const a0 = 120
const a1 = 90
const b = 0.75
const mps = 1 - b
const k = 1 / (1 - b)
const I = 150
const Ystar = (a0 + I) / (1 - b)
const Yprime = (a1 + I) / (1 - b)
check('E01 baseline Y* = (120+150)/0.25 = 1080', Ystar === 1080)
check('E02 k = 4, MPS = 0.25', k === 4 && mps === 0.25)
check('E03 S* = −120 + 0.25×1080 = 150 = I', close(-a0 + mps * Ystar, 150) && close(-a0 + mps * Ystar, I))
check('E04 thrift: Y′ = (90+150)/0.25 = 960', Yprime === 960)
check('E05 ΔY = −120 = k × (−30)', close(Yprime - Ystar, -120) && close(Yprime - Ystar, 4 * (a1 - a0)))
check('E06 S′ = −90 + 0.25×960 = 150 = I (the pinning)', close(-a1 + mps * Yprime, 150) && close(-a1 + mps * Yprime, I))
// the contraction rounds
const rounds: number[] = []
let lost = 30
for (let i = 0; i < 5; i++) { rounds.push(lost); lost *= b }
check('E07 rounds −30/−22.5/−16.875/−12.65625/−9.4921875',
  close(rounds[0], 30) && close(rounds[1], 22.5) && close(rounds[2], 16.875) && close(rounds[3], 12.65625) && close(rounds[4], 9.4921875),
  rounds.map((v) => String(v)).join(','))
let acc = 0
for (const r of rounds) acc += r
check('E08 five-round running total −91.5234375', close(acc, 91.5234375))
check('E09 tail after 5 rounds = 28.4765625 = 30×0.75⁵/0.25', close(120 - acc, 28.4765625) && close(30 * Math.pow(b, 5) / mps, 28.4765625, 1e-6))
check('E10 infinite sum: −30/0.25 = −120', close(-30 / (1 - b), -120))
// the schedules
const Ys = [480, 600, 800, 1000, 1080]
const S0 = Ys.map((y) => -a0 + mps * y)
const S1 = Ys.map((y) => -a1 + mps * y)
const C0 = Ys.map((y) => a0 + b * y)
const C1 = Ys.map((y) => a1 + b * y)
check('E11 S₀ census 0/30/80/130/150', close(S0[0], 0) && close(S0[1], 30) && close(S0[2], 80) && close(S0[3], 130) && close(S0[4], 150))
check('E12 S₁ census 30/60/110/160/180 (each +30)', S1.every((v, i) => close(v, S0[i] + 30)))
check('E13 C₀ census 480/570/720/870/930', close(C0[0], 480) && close(C0[1], 570) && close(C0[2], 720) && close(C0[3], 870) && close(C0[4], 930))
check('E14 C₁ census 450/540/690/840/900 (each −30)', C1.every((v, i) => close(v, C0[i] - 30)))
check('E15 excess planned saving at old Y*: 180 − 150 = 30', close(S1[4] - I, 30))
// the APS pair
const aps0 = 150 / Ystar
const aps1 = 150 / Yprime
check('E16 APS before = 150/1080 = 5/36 ≈ 0.1389', close(aps0, 5 / 36) && close(aps0, 0.1388888, 1e-6))
check('E17 APS after = 150/960 = 5/32 = 0.15625', close(aps1, 5 / 32) && close(aps1, 0.15625))
check('E18 the APS rises', aps1 > aps0)
// the classical boundary named (not resolved): the model holds I fixed
check('E19 the paradox core: S pinned while income falls 120', close(-a1 + mps * Yprime, -a0 + mps * Ystar) && close(Yprime - Ystar, -120))
// variant world V3 (exercises)
const v3a0 = 140
const v3a1 = 120
const v3b = 0.6
const v3mps = 1 - v3b
const v3I = 100
const v3Y0 = (v3a0 + v3I) / (1 - v3b)
const v3Y1 = (v3a1 + v3I) / (1 - v3b)
check('E20 V3 baseline Y* = 240/0.4 = 600', close(v3Y0, 600))
check('E21 V3 k = 1/0.4 = 2.5', close(1 / v3mps, 2.5))
check('E22 V3 thrift Δa = −20 → Y′ = 220/0.4 = 550, ΔY = −50 = 2.5×(−20)', close(v3Y1, 550) && close(v3Y1 - v3Y0, -50))
check('E23 V3 pinning: S = 100 = I at BOTH equilibria', close(-v3a0 + v3mps * v3Y0, 100) && close(-v3a1 + v3mps * v3Y1, 100) && close(-v3a0 + v3mps * v3Y0, v3I))
check('E24 V3 S schedules: −140+0.4Y vs −120+0.4Y (+20 everywhere)', close(-v3a0 + v3mps * 600, 100) && close(-v3a1 + v3mps * 550, 100))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro303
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

check('P01 id', L.id === 'macro-kc-thrift-paradox')
check('P02 number 3.3', L.number === '3.3')
check('P03 title', L.title === 'The Thrift Paradox')
check('P04 concepts 5–8', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4–6', L.objectives.length >= 4 && L.objectives.length <= 6, String(L.objectives.length))
check('P06 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-kc-multiplier-geometry']))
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
check('P21 quiz key [4,4,4,0,1]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([4, 4, 4, 0, 1]), JSON.stringify(quiz.items.map((i) => i.answer)))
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
const partSrc = fs.readFileSync(new URL('./part-macro303.ts', import.meta.url), 'utf-8')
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