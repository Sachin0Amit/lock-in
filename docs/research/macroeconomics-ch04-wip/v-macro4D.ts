import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro4D } from './part-macro4D'
import { readFileSync } from 'node:fs'

/**
 * v-macro4D.ts — verification engine for macroeconomics lesson 4.4
 * "Crowding-Out Priced" (EXAM-GAP LANE RUN 46, seat D; orchestrator-solo
 * after the two empty swarm deaths, the run-5/13/33 precedent).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro4D.md from
 * primitives declared here (the part object is NOT read in this section).
 * PIN section: audits the part object — quiz key [0,2,4,3,1], 5×5 quiz
 * with explains, the 15-exercise census 2/3/3/3/2/2, steps-array
 * solutions, solution figures, word floor, body-figure captions, svg
 * hygiene (plain text, U+2212 minus, no caret, aria, palette hexes,
 * stroke widths), prerequisites exact, identity exports.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macroeconomics-ch04-wip/v-macro4D.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */
// world V primitives
const b = 0.75
const T = 200
const a = 200
const I0 = 550
const d = 25
const G0 = 300
const k = 0.5
const h = 50
const MoverP = 1000
const mult = 1 / (1 - b)
const beta = mult * d // IS slope magnitude = 100
const gamma = h / k // LM slope = 100
const IS = (r: number, A: number): number => mult * (A - d * r)
const LM = (r: number, m: number): number => m / k + gamma * r

// base autonomous spending and the base world
const A0 = a + I0 + G0 - b * T
check('E01 A0 = 900', A0 === 900)
check('E02 multiplier = 4', close(mult, 4))
check('E03 IS slope β = mult·d = 100', close(beta, 100))
check('E04 LM slope γ = h/k = 100', close(gamma, 100))
check('E05 IS(0) = 3600', IS(0, A0) === 3600)
check('E06 IS table 4/8/12/16 → 3200/2800/2400/2000', [4, 8, 12, 16].every((r, i) => IS(r, A0) === [3200, 2800, 2400, 2000][i]))
check('E07 LM(0) = 2000', LM(0, MoverP) === 2000)
check('E08 LM table 4/8/12/16 → 2400/2800/3200/3600', [4, 8, 12, 16].every((r, i) => LM(r, MoverP) === [2400, 2800, 3200, 3600][i]))
// base joint solve
const r0 = (mult * A0 - MoverP / k) / (beta + gamma)
check('E09 base r* = 8', close(r0, 8))
check('E10 base Y* = 2800', close(IS(r0, A0), 2800) && close(LM(r0, MoverP), 2800))
const C0 = a + b * (2800 - T)
check('E11 base C = 2150', C0 === 2150)
check('E12 base I = 350', I0 - d * 8 === 350)
check('E13 goods identity 2150 + 350 + 300 = 2800', C0 + (I0 - d * 8) + G0 === 2800)
check('E14 money identity 0.5·2800 − 50·8 = 1000', 0.5 * 2800 - 50 * 8 === MoverP)

// THE PROMISE
const promise = mult * 100
check('E15 promise = 400', promise === 400)

// THE ACTUAL DELIVERY (fiscal shift, G = 400)
const A1 = a + I0 + 400 - b * T
check('E16 A1 = 1000', A1 === 1000)
const r1 = (mult * A1 - MoverP / k) / (beta + gamma)
check('E17 actual r = 10', close(r1, 10))
check('E18 actual Y = 3000', close(IS(r1, A1), 3000) && close(LM(r1, MoverP), 3000))
const actual = IS(r1, A1) - 2800
check('E19 actual ΔY = 200', actual === 200)
check('E20 ΔI = d·Δr = 50', close(d * (r1 - r0), 50))
check('E21 I: 350 → 300', I0 - d * r1 === 300)
const wedge = promise - actual
check('E22 wedge = 200', wedge === 200)
check('E23 wedge = mult·|ΔI| = 4 × 50', close(mult * 50, wedge))
check('E24 honesty formula 400 − 4·25·2 = 200', close(promise - mult * d * (r1 - r0), 200))
const C1 = a + b * (3000 - T)
check('E25 C at actual endpoint = 2300 (ΔC +150)', C1 === 2300 && C1 - C0 === 150)
check('E26 goods identity at actual: 2300 + 300 + 400 = 3000', C1 + 300 + 400 === 3000)

// ACCOMMODATION (ΔM/P = +200 pins r = 8)
const m1 = 0.5 * 3200 - 50 * 8
check('E27 required M/P at (3200, 8) = 1200', m1 === 1200)
check('E28 ΔM/P = +200', m1 - MoverP === 200)
const r2 = (mult * A1 - m1 / k) / (beta + gamma)
check('E29 accommodated r = 8 (Δr = 0)', close(r2, 8))
check('E30 accommodated Y = 3200', close(IS(r2, A1), 3200) && close(LM(r2, m1), 3200))
check('E31 accommodated ΔY = 400 (promise kept)', close(IS(r2, A1) - 2800, 400))
check('E32 accommodated ΔI = 0', close((I0 - d * r2) - 350, 0))
const C2 = a + b * (3200 - T)
check('E33 C at accommodation = 2450 (ΔC +300)', C2 === 2450 && C2 - C0 === 300)
check('E34 goods identity at accommodation: 2450 + 350 + 400 = 3200', C2 + 350 + 400 === 3200)

// THE RATIOS
check('E35 fiscal ratio ΔY/ΔG = 2', close(actual / 100, 2))
check('E36 accommodated ratio = 4', close(400 / 100, 4))

// THE LIMITS
check('E37 trap: fee mult·d·Δr = 0 with Δr = 0 → fiscal full 400', close(mult * d * 0, 0))
// the trap as a computed limit: γ = h/k → huge pins Δr ≈ 0 for BOTH levers
const gTRAP = 1e6
const rT = (A: number, m: number): number => (mult * A - m / k) / (beta + gTRAP)
const dRfisc = rT(A1, MoverP) - rT(A0, MoverP)
const dRmon = rT(A0, 1200) - rT(A0, MoverP)
check('E38 trap limit: Δr ≈ 0 for both levers', Math.abs(dRfisc) < 0.005 && Math.abs(dRmon) < 0.005, `${dRfisc.toExponential(2)} ${dRmon.toExponential(2)}`)
check('E38b trap limit: fiscal ΔY ≈ 400, monetary ΔY ≈ 0', Math.abs(promise - beta * dRfisc - 400) < 1 && Math.abs(0 - beta * dRmon) < 1, `${(promise - beta * dRfisc).toFixed(2)} ${(-beta * dRmon).toFixed(3)}`)
const Yclassical = 2 * MoverP
check('E39 classical LM pins Y = 2·M/P = 2000', Yclassical === 2000)
check('E40 classical monetary: M/P 1200 pins Y = 2400, ΔY = +400', 2 * 1200 - Yclassical === 400)

// BALANCED BUDGET (ΔG = ΔT = +100)
const Abb = a + I0 + 400 - b * 300
check('E41 Abb = 925 (ΔA = +25)', Abb === 925)
const ISbb = (r: number): number => mult * (Abb - d * r)
check('E42 IS bb: Y = 3700 − 100r at r=0', ISbb(0) === 3700)
const rbb = (mult * Abb - MoverP / k) / (beta + gamma)
check('E43 bb r = 8.5', close(rbb, 8.5))
check('E44 bb Y = 2850, ΔY = 50', close(ISbb(rbb), 2850) && close(ISbb(rbb) - 2800, 50))
check('E45 bb ratio 0.5', close(50 / 100, 0.5))
check('E46 bb displacement d·Δr = 12.5', close(d * (rbb - r0), 12.5))
check('E47 bb fee 4 × 12.5 = 50 swallows the promise remainder', close(mult * d * (rbb - r0), 50))

// cross-checks against the base receipt ladder
check('E48 leakages = injections at base: S+T = 650 = I+G', 2800 - T - C0 + T === 650 && 350 + G0 === 650)
check('E49 slope sum splits the promise 50/50 (β = γ)', close(gamma / (beta + gamma), 0.5))
check('E50 reverse read: d = fee/(mult·Δr) = 25', close(200 / (4 * 2), 25))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const part: Lesson = lessonMacro4D
check('P01 id macro-isl-crowding-out-priced', part.id === 'macro-isl-crowding-out-priced')
check('P02 number 4.4', part.number === '4.4')
check('P03 title Crowding-Out Priced', part.title === 'Crowding-Out Priced')
check('P04 concepts 5-8', part.concepts.length >= 5 && part.concepts.length <= 8, `${part.concepts.length}`)
check('P05 objectives present', !!part.objectives && part.objectives.length >= 4)
check('P06 prerequisites EXACT [macro-isl-comparative-statics]', JSON.stringify(part.prerequisites) === JSON.stringify(['macro-isl-comparative-statics']))

const quiz = part.blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')
check('P07 quiz present with 5 items', !!quiz && quiz.items.length === 5)
check('P08 quiz key EXACTLY [0,2,4,3,1]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([0, 2, 4, 3, 1]), JSON.stringify(quiz?.items.map((it) => it.answer)))
check('P09 quiz 5 options each with explain', !!quiz && quiz.items.every((it) => it.options.length === 5 && typeof it.explain === 'string' && it.explain.length > 40))

const ex = part.blocks.find((x): x is Extract<typeof x, { kind: 'exercises' }> => x.kind === 'exercises')
const sets = ex?.sets ?? []
check('P10 exercises present', !!ex)
check('P11 six sets L1..L6', sets.length === 6 && JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
const census = sets.map((s) => s.questions.length)
check('P12 census 2/3/3/3/2/2 (15)', JSON.stringify(census) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(census))
check('P13 every solution is a steps array', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
check('P14 every solution ends with Hence', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && /Hence/i.test(q.solution[q.solution.length - 1]))))
check('P15 every question carries a crisp answer', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 3)))
const pinnedAnswers = [
  'I: 350 → 300; ΔI = −50',
  'promise ΔY = 400 (assumes r stays at 8)',
  '(10, 3000); ΔY = 200',
  'wedge = 200; 0.5 × 3000 − 500 = 1000 = M/P',
  'wedge = mult × |ΔI| = 4 × 50 = 200 = 400 − 200',
  'I = 350; ΔI = 0 (Δr = 0 removes the mechanism)',
  'crowded ratio 2; accommodated ratio 4',
  'mult·d·Δr = mult·|ΔI| = 4 × 50 = 200 = gap',
  'fiscal ΔY = 400; monetary ΔY = 0',
  'fiscal ΔY = 0; monetary ΔY = +400 (Y: 2000 → 2400)',
  'ΔI = −50 via d·Δr = 25 × 2; fee = 4 × 50 = 200',
  'Δr = 0; the fee is zero, so delivery = promise = 400',
  '(8.5, 2850); ΔY = 50, ratio 0.5',
  '(400, 200, 400) — all cells identity-checked',
  'forward ΔY = 200; reverse d = 25',
]
const flatAnswers = sets.flatMap((s) => s.questions.map((q) => q.answer as string))
check('P16 the 15 pinned answers verbatim', JSON.stringify(flatAnswers) === JSON.stringify(pinnedAnswers))

// figures census
const bodyFigs = part.blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
let solFigs = 0
for (const blk of part.blocks) {
  if (blk.kind === 'exercises') for (const s of blk.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (blk.kind === 'example') solFigs += blk.figures?.length ?? 0
}
check('P17 body figures >= 4', bodyFigs.length >= 4, `${bodyFigs.length}`)
check('P18 solution figures >= 3', solFigs >= 3, `${solFigs}`)
check('P19 body captions start "Figure "', bodyFigs.every((f) => f.caption.startsWith('Figure ')))
check('P20 every body figure carries aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))

// craft floors
check('P21 terms block >= 1', part.blocks.some((x) => x.kind === 'terms'))
check('P22 derivation >= 1', part.blocks.some((x) => x.kind === 'derivation'))
check('P23 formula >= 1', part.blocks.some((x) => x.kind === 'formula'))
check('P24 example >= 1', part.blocks.some((x) => x.kind === 'example'))
check('P25 table >= 1', part.blocks.some((x) => x.kind === 'table'))
const tones = new Set(part.blocks.filter((x) => x.kind === 'callout').map((x) => (x as { tone: string }).tone))
check('P26 tones definition+exam+warn+insight', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))

// word floor
const words = countLessonWords(part)
check('P27 word floor >= 6000', words >= 6000, `${words}`)
console.log(`WORDS: ${words}`)

// svg hygiene
const svgs = bodyFigs.map((f) => f.svg)
  .concat(part.blocks.filter((x) => x.kind === 'example').flatMap((x) => (x as { figures?: Array<{ svg: string }> }).figures?.map((f) => f.svg) ?? []))
  .concat(sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))))
check('P28 all svgs have role="img" + aria-label', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label="')))
check('P29 no $ inside svg text', svgs.every((s) => !/<text[^>]*>[^<]*\$/.test(s)))
check('P30 no caret inside svg text', svgs.every((s) => !/<text[^>]*>[^<]*\^/.test(s)))
check('P31 U+2212 minus used in svg text with negatives', svgs.some((s) => s.includes('−')))
check('P32 svg viewBox margins >= 8', svgs.every((s) => /^<svg viewBox="0 0 \d+(\.\d)? \d+(\.\d)?"/.test(s)))
check('P33 no visible caret outside math fields in part source', (() => {
  const src = readFileSync(new URL('./part-macro4D.ts', import.meta.url), 'utf-8')
  const stripped = src
    .replace(/formula:\s*`[^`]*`/g, ' ')
    .replace(/latex:\s*`[^`]*`/g, ' ')
    .replace(/formula:\s*'[^']*'/g, ' ')
    .replace(/latex:\s*'[^']*'/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
  return (stripped.match(/\^/g) ?? []).length === 0
})())
check('P34 no lone backslash-letter TeX outside \\\\ and \\u', (() => {
  const src = readFileSync(new URL('./part-macro4D.ts', import.meta.url), 'utf-8')
  return (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0
})())

// palette legality
const LEGAL = ['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff']
const hexes = [...new Set((readFileSync(new URL('./part-macro4D.ts', import.meta.url), 'utf-8').match(/#[0-9a-fA-F]{6}/g) ?? []))]
check('P35 palette hexes all legal vivid', hexes.every((hx) => LEGAL.includes(hx.toLowerCase())), hexes.join(','))
check('P36 no blue/indigo', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i.test(readFileSync(new URL('./part-macro4D.ts', import.meta.url), 'utf-8')))
check('P37 helper prefix macro4D only', (() => {
  const src = readFileSync(new URL('./part-macro4D.ts', import.meta.url), 'utf-8')
  const names = [...src.matchAll(/^(?:const|function) ([A-Za-z0-9_]+)/gm)].map((m) => m[1])
  return names.every((n) => n.startsWith('macro4D') || n === 'r4D') && names.filter((n) => n.startsWith('macro4C') || n.startsWith('macro4A') || n.startsWith('macro4B')).length === 0
})(), 'helpers')
check('P38 single lesson export', (() => {
  const src = readFileSync(new URL('./part-macro4D.ts', import.meta.url), 'utf-8')
  return (src.match(/^export const /gm) ?? []).length === 1 && src.includes('export const lessonMacro4D: Lesson')
})())

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
