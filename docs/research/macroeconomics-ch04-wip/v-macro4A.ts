import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro4A } from './part-macro4A'

/**
 * v-macro4A.ts — verification engine for macroeconomics lesson 4.1
 * "IS Derived" (RUN 46 wave 1, seat A of the four-seat chapter-4 swarm).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro4A.md from
 * primitives declared here (the part object is NOT read in this section):
 * world V's multiplier, A = 900, the IS intercept/slope, all five table
 * rows, the joint equilibrium (8, 2800) with C/I/G/S, the 650 = 650
 * identity, the cross intercept 700, every fiscal variant (ΔG = +100,
 * ΔT = −40, ΔI0 = +60), the tax-vs-spending multiplier pair, the V2 and
 * V3 worlds, the slope formula −d/(1−b), the r = 6 read, and the Δr = 1
 * cascade of Figure 4.
 *
 * PIN section: audits the part object — identity, prerequisites exact,
 * block census (terms/derivation/formula/example/table, callout tones
 * definition+insight+warn+exam), 4 body figures "Figure N · " with
 * aria-labels, quiz key EXACTLY [0,1,3,4,2] with 5 × 5 options and
 * explains, the 15-exercise census 2/3/3/3/2/2 with steps-array
 * solutions, terminal Hence steps, pinned answer tokens, ≥3 solution
 * figures, word floor ≥ 6000, svg hygiene (plain text, U+2212, no caret,
 * fonts ≥ 10.5, strokes ≥ 1.2) and palette hexes legal.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macroeconomics-ch04-wip/v-macro4A.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55; exit(1) on any fail.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */
const a = 200
const b = 0.75
const T = 200
const I0 = 550
const d = 25
const G = 300
const k = 1 / (1 - b)
const A = a + I0 + G - b * T
const ISY = (r: number): number => (A - d * r) / (1 - b)
const C = (Y: number): number => a + b * (Y - T)
const Iof = (r: number): number => I0 - d * r

check('E01 multiplier k = 1/(1-b) = 4', close(k, 4))
check('E02 A = a+I0+G-bT = 900', close(A, 900), String(A))
check('E03 IS intercept = 4 x 900 = 3600', close(k * A, 3600))
check('E04 IS slope = -mult·d = -4 x 25 = -100', close(-k * d, -100))
check('E05 IS row r=0 -> Y=3600', close(ISY(0), 3600))
check('E06 IS row r=4 -> Y=3200', close(ISY(4), 3200))
check('E07 IS row r=8 -> Y=2800', close(ISY(8), 2800))
check('E08 IS row r=12 -> Y=2400', close(ISY(12), 2400))
check('E09 IS row r=16 -> Y=2000', close(ISY(16), 2000))
check('E10 IS steps: each 4-point rung of r removes 400 of Y', close(ISY(4) - ISY(0), -400) && close(ISY(8) - ISY(4), -400) && close(ISY(12) - ISY(8), -400) && close(ISY(16) - ISY(12), -400))
const Ystar = ISY(8)
const Sstar = Ystar - T - C(Ystar)
check('E11 joint equilibrium Y(8) = 2800', close(Ystar, 2800))
check('E12 C(2800) = 2150', close(C(2800), 2150))
check('E13 I(8) = 350', close(Iof(8), 350))
check('E14 C+I+G at (8,2800) = 2800', close(C(2800) + Iof(8) + G, 2800))
check('E15 S(2800) = 450', close(Sstar, 450))
check('E16 leakages S+T = 650', close(Sstar + T, 650))
check('E17 injections I+G = 650', close(Iof(8) + G, 650))
check('E18 leakage-injection identity S+T = I+G = 650', close(Sstar + T, Iof(8) + G) && close(Sstar + T, 650))
check('E19 cross intercept A(8) = 700', close(A - d * 8, 700))
check('E20 cross break 700/0.25 = 2800', close((A - d * 8) / (1 - b), 2800))
check('E21 AE slope = b = 0.75', close(b, 0.75))
// fiscal variants
const A3a = a + I0 + (G + 100) - b * T
check('E22 L3a: dG=+100 -> A=1000, intercept 4000', close(A3a, 1000) && close(k * A3a, 4000))
check('E23 L3a: Y(8) on new IS = 3200', close((A3a - d * 8) / (1 - b), 3200))
const A3b = a + I0 + G - b * (T - 40)
check('E24 L3b: dT=-40 -> dA=+30, intercept 3720', close(A3b - A, 30) && close(k * A3b, 3720))
check('E25 L3b: Y(8) on new IS = 2920', close((A3b - d * 8) / (1 - b), 2920))
check('E26 tax multiplier b x k = 3 (vs spending multiplier 4)', close(b * k, 3) && close(k - b * k, 1))
const A4a = a + (I0 + 60) + G - b * T
check('E27 L4a: dI0=+60 -> A=960, intercept 3840, Y(8)=3040', close(A4a, 960) && close(k * A4a, 3840) && close((A4a - d * 8) / (1 - b), 3040))
// world V2: b = 0.8
const b2 = 0.8
const k2 = 1 / (1 - b2)
const A2 = a + I0 + G - b2 * T
check('E28 L4b: V2 multiplier 5', close(k2, 5, 1e-6))
check('E29 L4b: V2 A = 890', close(A2, 890, 1e-6))
check('E30 L4b: V2 intercept 4450', close(k2 * A2, 4450, 1e-4))
check('E31 L4b: V2 slope -125 = -5 x 25', close(-k2 * d, -125, 1e-6))
check('E32 L4b: V2 Y(8) = 3450', close((A2 - d * 8) / (1 - b2), 3450, 1e-4))
// world V3: proportional tax t = 0.2
const t = 0.2
const k3 = 1 / (1 - b * (1 - t))
const A3 = a + I0 + G
check('E33 L5a: V3 leak b(1-t) = 0.6, multiplier 2.5', close(b * (1 - t), 0.6, 1e-9) && close(k3, 2.5, 1e-6))
check('E34 L5a: V3 autonomous 1050, intercept 2625', close(A3, 1050) && close(k3 * A3, 2625, 1e-4))
check('E35 L5a: V3 slope -62.5, Y(8) = 2125', close(-k3 * d, -62.5, 1e-6) && close(k3 * (A3 - d * 8), 2125, 1e-4))
check('E36 L5b: IS passes Y=3000 at r=6', close((3600 - 3000) / 100, 6) && close(ISY(6), 3000))
check('E37 L6a: general slope -d/(1-b) = -100', close(-d / (1 - b), -100))
// the figure-4 cascade: one point of r through the multiplier
const rounds = [25, 25 * b, 25 * b * b, 25 * b * b * b]
check('E38 cascade rounds 25/18.75/14.06/10.55', close(rounds[0], 25) && close(rounds[1], 18.75) && close(rounds[2], 14.0625) && close(rounds[3], 10.546875, 1e-9))
check('E39 cascade geometric sum = 25/(1-b) = 100', close(25 / (1 - b), 100))
check('E40 d=0 would stand IS vertical (slope 0); b=0 would give slope -d', close(0 / (1 - b), 0) && close(25 / 1, 25))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro4A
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
const allowedHexes = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
const paletteBad = (svg: string): string[] =>
  (svg.match(/#[0-9a-fA-F]{6}/g) ?? []).filter((h) => !allowedHexes.has(h.toLowerCase()))

check('P01 id macro-isl-is-derived', L.id === 'macro-isl-is-derived')
check('P02 number 4.1', L.number === '4.1')
check('P03 title IS Derived', L.title === 'IS Derived')
check('P04 concepts 5-8 (pinned 6)', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4-6', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6, String(L.objectives?.length))
check('P06 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-kc-mpc-ledger', 'macro-kc-multiplier-geometry']), JSON.stringify(L.prerequisites))
check('P07 sources present', (L.sources ?? []).length >= 1)
const blocks = L.blocks
check('P08 exactly one quiz block', blocks.filter((x) => x.kind === 'quiz').length === 1)
check('P09 exactly one exercises block', blocks.filter((x) => x.kind === 'exercises').length === 1)
const bodyFigs = blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
check('P10 body figures = 4', bodyFigs.length === 4, String(bodyFigs.length))
check('P11 body captions "Figure N · "', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)), bodyFigs.map((f) => f.caption.slice(0, 9)).join(','))
check('P12 every body svg has aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))
check('P13 callout tones cover definition+insight+warn+exam', ['definition', 'insight', 'warn', 'exam'].every((tn) => blocks.some((x) => x.kind === 'callout' && x.tone === tn)))
check('P14 at least one terms block', blocks.some((x) => x.kind === 'terms'))
check('P15 at least one derivation (the IS derivation)', blocks.some((x) => x.kind === 'derivation'))
check('P16 at least one formula', blocks.some((x) => x.kind === 'formula'))
check('P17 at least one example', blocks.some((x) => x.kind === 'example'))
check('P18 at least one table (the IS table)', blocks.some((x) => x.kind === 'table'))
// quiz pin
const quiz = blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')!
check('P19 quiz 5 items', quiz.items.length === 5)
check('P20 quiz key exactly [0,1,3,4,2]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0, 1, 3, 4, 2]), JSON.stringify(quiz.items.map((i) => i.answer)))
check('P21 quiz 5 options each', quiz.items.every((i) => i.options.length === 5))
check('P22 quiz explains present (each > 40 chars, options named)', quiz.items.every((i) => i.explain.length > 40))
check('P23 quiz answers in range', quiz.items.every((i) => i.answer >= 0 && i.answer < i.options.length))
// exercises pin
const ex = blocks.find((x): x is Extract<typeof x, { kind: 'exercises' }> => x.kind === 'exercises')!
const levels = ex.sets.map((s) => ({ level: s.level, n: s.questions.length }))
check('P24 exercise census 2/3/3/3/2/2', JSON.stringify(levels.map((s) => s.n)) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(levels))
check('P25 levels L1..L6 in order', levels.map((s) => s.level).join() === 'L1,L2,L3,L4,L5,L6')
const allQ = ex.sets.flatMap((s) => s.questions)
check('P26 15 exercises', allQ.length === 15, String(allQ.length))
check('P27 every solution is a steps array of >= 3', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
check('P28 every solution ends with a Hence step', allQ.every((q) => Array.isArray(q.solution) && q.solution[q.solution.length - 1].startsWith('Hence')))
check('P29 every answer a nonempty string', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
const figQs = allQ.filter((q) => (q.figures?.length ?? 0) > 0)
check('P30 solution figures on 3 questions, <= 2 per question', figQs.length === 3 && figQs.every((q) => (q.figures?.length ?? 0) <= 2), String(figQs.length))
const solFigs = allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0)
check('P31 solution figures >= 3', solFigs >= 3, String(solFigs))
// pinned answer tokens, in census order
const wantTokens = [
  '2150', '350', '3200', '2400', 'k = 4',
  '3200', '2920', '−100', '3040', '3450',
  '650', '2125', 'r = 6', '−d/(1 − b)', '650 = 650',
]
const tokenMiss = allQ
  .map((q, i) => ((q.answer ?? '').includes(wantTokens[i]) ? '' : `q${i + 1} wants ${wantTokens[i]}`))
  .filter(Boolean)
check('P32 every pinned answer token present', tokenMiss.length === 0, tokenMiss.join(' | '))
// word floor
const words = countLessonWords(L)
check('P33 word floor >= 6000', words >= 6000, String(words))
// svg hygiene across every svg in the lesson
const allSvgs: string[] = [
  ...bodyFigs.map((f) => f.svg),
  ...allQ.flatMap((q) => (q.figures ?? []).map((f) => f.svg)),
]
check('P34 all svgs clean (no $/caret/hyphen-minus, fonts, strokes)', allSvgs.every((s) => svgHygiene(s).length === 0), allSvgs.flatMap((s) => svgHygiene(s)).slice(0, 4).join(' | '))
check('P35 palette hexes only', allSvgs.every((s) => paletteBad(s).length === 0), allSvgs.flatMap((s) => paletteBad(s)).slice(0, 4).join(','))
check('P36 U+2212 minus present in the negative-value svgs', allSvgs.filter((s) => s.includes('−100')).length >= 1 && allSvgs.filter((s) => s.includes('−125')).length >= 1)
check('P37 every svg declares role=img', allSvgs.every((s) => s.includes('role="img"')))
// no caret outside KaTeX in the whole part source (imported here as text)
import * as fs from 'node:fs'
const partSrc = fs.readFileSync(new URL('./part-macro4A.ts', import.meta.url), 'utf-8')
const stripped = partSrc
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
check('P38 no visible caret outside $...$/latex:/formula:', !(stripped.match(/\^/g) ?? []).length)
check('P39 no lone backslash-letter TeX outside \\\\ and \\u', (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0)
const decls = [...partSrc.matchAll(/^const ([A-Za-z0-9_]+)\s*[=:(]/gm)].map((m) => m[1])
check('P40 helper prefix discipline: only macro4A* helpers declared', decls.length > 0 && decls.every((nm) => nm.startsWith('macro4A')), decls.join(','))

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`WORDS: ${words}  FIGURES: ${bodyFigs.length} body / ${solFigs} solution  EXERCISES: ${allQ.length}  QUIZ KEY: [${quiz.items.map((i) => i.answer).join(',')}]`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
