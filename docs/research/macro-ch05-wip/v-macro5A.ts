import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro5A } from './part-macro5A'
import * as fs from 'node:fs'

/**
 * v-macro5A.ts — verification engine for macroeconomics lesson 5.1
 * "AD Assembled" (RUN 59 wave 1 RELAUNCH, seat A of the four-seat
 * chapter-5 swarm).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro5A.md /
 * SPEC-CORE from primitives declared here (the part object is NOT read in
 * this section): world W's multiplier 4, the chained solve (IS read
 * sideways r = (3600 − Y)/100 threaded through 0.5Y − 50r = M/P via a
 * numerical bisection, closed form Y − 1800 = M/P), AD at the five P rows
 * (0.625/0.8/1/1.25/2 → 3400/3050/2800/2600/2300), the chained r table
 * (2/5.5/8/10/13 via r = 18 − 10/P), the inverse read at 2600/2300, the
 * asymptote 1800 (and the zero-money-demand story behind it), the joint
 * anchor (2800, 1) with M/P = 1000, r = 8, I = 350, C = 2150, the
 * Keynes-effect ladder rung by rung (M/P 1250, r 5.5, I 412.5, ΔI 62.5,
 * ΔY = 4 × 62.5 = 250 = 3050 − 2800), both shift registers (fiscal
 * AD′: Y = 2000 + 1000/P with +200 at EVERY P, promise 400 = 4 × 100,
 * haircut 200 = 4 × 50 from the dial 8 → 10 and I 350 → 300; monetary
 * AD″: Y = 1800 + 1250/P with +250 at P = 1 and +312.5 at P = 0.8) and
 * dY/dM = 1 at P = 1.
 *
 * PIN section: audits the part object — identity, prerequisites exact,
 * sources exact, block census (terms/derivation/formula/example/table,
 * callout tones definition+insight+warn+exam), 4 body figures "Figure N · "
 * with aria-labels, quiz key EXACTLY [2,4,1,3,0] with 5 × 5 options and
 * explains, the 15-exercise census 2/3/3/3/2/2 with steps-array solutions,
 * terminal Hence steps, pinned answer tokens, ≥3 solution figures, word
 * floor ≥ 6000, svg hygiene (plain text, U+2212, no caret, fonts ≥ 10.5,
 * strokes ≥ 1.2) and palette hexes legal.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch05-wip/v-macro5A.ts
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
const M = 1000
const k = 1 / (1 - b)
const A = a + I0 + G - b * T
const ISY = (r: number): number => (A - d * r) / (1 - b)
const goodsR = (Y: number): number => (3600 - Y) / 100
const Iof = (r: number): number => I0 - d * r
const C = (Y: number): number => a + b * (Y - T)

// money market at price P: 0.5Y − 50r = M/P; thread the goods rule through it
const moneyLHS = (Y: number): number => 0.5 * Y - 50 * goodsR(Y) // simplifies to Y − 1800
const bisect = (f: (x: number) => number, lo: number, hi: number): number => {
  let lo0 = lo
  let hi0 = hi
  for (let i = 0; i < 90; i++) {
    const mid = (lo0 + hi0) / 2
    if (f(lo0) * f(mid) <= 0) hi0 = mid
    else lo0 = mid
  }
  return (lo0 + hi0) / 2
}
const Yroot = (P: number): number => bisect((Y) => moneyLHS(Y) - M / P, 1801, 4000)
const ADY = (P: number): number => 1800 + M / P
const rChain = (P: number): number => 18 - 10 / P
const Pinv = (Y: number): number => 1000 / (Y - 1800)

check('E01 multiplier k = 1/(1-b) = 4', close(k, 4))
check('E02 A = a+I0+G-bT = 900, IS intercept 3600, slope -100', close(A, 900) && close(k * A, 3600) && close(-k * d, -100))
check('E03 IS at r=8 gives 2800 (the P=1 anchor)', close(ISY(8), 2800))
check('E04 real balances at P=1: M/P = 1000 (world V continuity)', close(M / 1, 1000))
check('E05 LM at P=1 reads Y = 2000 + 100r (2000/P = 2000)', close(2000 / 1, 2000))
check('E06 LM at P=2 reads Y = 1000 + 100r; at P=0.5 reads Y = 4000 + 100r', close(2000 / 2, 1000) && close(2000 / 0.5, 4000))
check('E07 moneyLHS simplifies to Y - 1800 (samples 2300..3400)', [2300, 2600, 2800, 3050, 3400].every((Y) => close(moneyLHS(Y), Y - 1800)))
check('E08 chained root at P=1 via bisection = 2800', close(Yroot(1), 2800, 1e-4))
check('E09 chained root at P=2 via bisection = 2300', close(Yroot(2), 2300, 1e-4))
check('E10 chained root at P=1.25 via bisection = 2600', close(Yroot(1.25), 2600, 1e-4))
check('E11 chained root at P=0.8 via bisection = 3050', close(Yroot(0.8), 3050, 1e-4))
check('E12 chained root at P=0.625 via bisection = 3400', close(Yroot(0.625), 3400, 1e-4))
check('E13 closed form AD(1) = 2800 matches the root', close(ADY(1), 2800) && close(ADY(1), Yroot(1), 1e-4))
check('E14 closed form AD(2) = 2300', close(ADY(2), 2300))
check('E15 closed form AD(1.25) = 2600', close(ADY(1.25), 2600))
check('E16 closed form AD(0.8) = 3050', close(ADY(0.8), 3050))
check('E17 closed form AD(0.625) = 3400', close(ADY(0.625), 3400))
check('E18 chained r table: 2 / 5.5 / 8 / 10 / 13', [0.625, 0.8, 1, 1.25, 2].every((P, i) => close(rChain(P), [2, 5.5, 8, 10, 13][i])))
check('E19 chained r = goodsR(AD(P)) at all five rows', [0.625, 0.8, 1, 1.25, 2].every((P) => close(goodsR(ADY(P)), rChain(P))))
check('E20 inverse read: Y=2600 -> P=1.25; Y=2300 -> P=2', close(Pinv(2600), 1.25) && close(Pinv(2300), 2))
check('E21 asymptote: AD(P) -> 1800 as P grows; never below', close(ADY(1e7), 1800, 1e-3) && ADY(1e6) > 1800)
check('E22 AD strictly decreasing in P (sample slopes)', ADY(2) < ADY(1.25) && ADY(1.25) < ADY(1) && ADY(1) < ADY(0.8) && ADY(0.8) < ADY(0.625))
check('E23 doubling read: from P=1.25 to 0.625 the 1000/P term doubles 800 -> 1600', close(ADY(0.625) - 1800, 2 * (ADY(1.25) - 1800)))
check('E24 zero-money-demand story: at Y=1800 the chained rule names r=18', close(goodsR(1800), 18) && close(0.5 * 1800 - 50 * 18, 0))
check('E25 anchor (2800, 1): M/P = 1000, r = 8, I = 350, C = 2150', close(M / 1, 1000) && close(goodsR(2800), 8) && close(Iof(8), 350) && close(C(2800), 2150))
check('E26 anchor audit: C+I+G = 2800 and money market clears', close(C(2800) + Iof(8) + G, 2800) && close(0.5 * 2800 - 50 * 8, M / 1))
// Keynes-effect chain, P 1 -> 0.8
const m08 = M / 0.8
const r08 = 18 - 10 / 0.8
const I08 = Iof(r08)
check('E27 ladder rung 1: M/P at P=0.8 = 1250', close(m08, 1250))
check('E28 ladder rung 2: r = 5.5 (from 18 - 10/P and goodsR(3050))', close(r08, 5.5) && close(goodsR(3050), 5.5))
check('E29 ladder rung 3: I(5.5) = 412.5, dI = +62.5', close(I08, 412.5) && close(I08 - Iof(8), 62.5))
check('E30 ladder rung 4: dY = 4 x 62.5 = 250', close(k * (I08 - Iof(8)), 250))
check('E31 ladder rung 5: 2800 + 250 = 3050 = AD(0.8)', close(2800 + k * (I08 - Iof(8)), 3050) && close(ADY(0.8), 3050))
check('E32 ladder landing audit: C(3050) + I(5.5) + G = 3050; money clears', close(C(3050) + I08 + G, 3050) && close(0.5 * 3050 - 50 * r08, 1250))
// fiscal shift register
const A1 = a + I0 + (G + 100) - b * T
const goodsR1 = (Y: number): number => (4000 - Y) / 100
const moneyLHS1 = (Y: number): number => 0.5 * Y - 50 * goodsR1(Y)
const Yroot1 = (P: number): number => bisect((Y) => moneyLHS1(Y) - M / P, 2001, 4200)
const AD1Y = (P: number): number => 2000 + M / P
check('E33 fiscal IS: A = 1000, intercept 4000, slope -100', close(A1, 1000) && close(k * A1, 4000))
check('E34 fiscal chained root at P=1 = 3000 (bisection and closed form)', close(Yroot1(1), 3000, 1e-4) && close(AD1Y(1), 3000))
check('E35 fiscal shift +200 at EVERY P (five rows)', [0.625, 0.8, 1, 1.25, 2].every((P) => close(AD1Y(P) - ADY(P), 200)))
check('E36 promise 400 = k x dG; haircut 200 = k x dI', close(k * 100, 400) && close(k * 50, 200) && close(400 - 200, AD1Y(1) - ADY(1)))
check('E37 crowding out: dial 8 -> 10 at P=1, I 350 -> 300', close(goodsR1(3000), 10) && close(Iof(10), 300) && close(Iof(10) - Iof(8), -50))
check('E38 fiscal AD(1) audit: C(3000) + I(10) + 400 = 3000; money clears', close(C(3000) + Iof(10) + 400, 3000) && close(0.5 * 3000 - 50 * 10, 1000))
// monetary shift register
const M2 = 1250
const Yroot2 = (P: number): number => bisect((Y) => moneyLHS(Y) - M2 / P, 1801, 4200)
const AD2Y = (P: number): number => 1800 + M2 / P
check('E39 monetary chained root at P=1 = 3050 (bisection and closed form)', close(Yroot2(1), 3050, 1e-4) && close(AD2Y(1), 3050))
check('E40 monetary shift +250 = dM at P=1; dY/dM = 1', close(AD2Y(1) - ADY(1), 250) && close((AD2Y(1) - ADY(1)) / 250, 1))
check('E41 monetary shift at P=0.8: +312.5 (3050 -> 3362.5)', close(AD2Y(0.8) - ADY(0.8), 312.5) && close(AD2Y(0.8), 3362.5))
check('E42 monetary asymptote stays 1800; dial falls 8 -> 5.5 at P=1', close(AD2Y(1e7), 1800, 1e-3) && close(goodsR(3050), 5.5))
check('E43 general receipt Y = 1800 + M/P answers M=1250 rows', close(1800 + 1250 / 1, 3050) && close(1800 + 1250 / 0.8, 3362.5))
check('E44 two doors, one landing: P 1 -> 0.8 along AD and M +250 at P=1 both reach 3050, r 5.5', close(ADY(0.8), 3050) && close(AD2Y(1), 3050) && close(r08, 5.5))
check('E45 registers compared: fiscal actual 200 < promise 400; monetary 250 = promise (no haircut)', AD1Y(1) - ADY(1) < 400 && close(AD2Y(1) - ADY(1), 250))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro5A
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

check('P01 id macro-ad-assembled', L.id === 'macro-ad-assembled')
check('P02 number 5.1', L.number === '5.1')
check('P03 title AD Assembled', L.title === 'AD Assembled')
check('P04 concepts 5-8 (pinned 6)', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4-6, each "you can"', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6 && (L.objectives ?? []).every((o) => o.includes('you can')), String(L.objectives?.length))
check('P06 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-isl-is-derived', 'macro-isl-lm-derived']), JSON.stringify(L.prerequisites))
check('P07 sources exact', JSON.stringify(L.sources) === JSON.stringify(['keynes-1936-general-theory', 'ncert-macro-xii-income-determination']), JSON.stringify(L.sources))
const blocks = L.blocks
check('P08 exactly one quiz block', blocks.filter((x) => x.kind === 'quiz').length === 1)
check('P09 exactly one exercises block', blocks.filter((x) => x.kind === 'exercises').length === 1)
const bodyFigs = blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
check('P10 body figures = 4', bodyFigs.length === 4, String(bodyFigs.length))
check('P11 body captions "Figure N · "', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)), bodyFigs.map((f) => f.caption.slice(0, 9)).join(','))
check('P12 every body svg has aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))
check('P13 callout tones cover definition+insight+warn+exam', ['definition', 'insight', 'warn', 'exam'].every((tn) => blocks.some((x) => x.kind === 'callout' && x.tone === tn)))
check('P13b every definition callout carries "In five-year-old words:"', blocks.filter((x) => x.kind === 'callout' && x.tone === 'definition').every((x) => x.text.includes('In five-year-old words:')))
check('P14 at least one terms block (>= 8 items)', blocks.some((x) => x.kind === 'terms' && x.items.length >= 8))
check('P15 at least one derivation (the chained solve)', blocks.some((x) => x.kind === 'derivation'))
check('P16 at least one formula (>= 5)', blocks.filter((x) => x.kind === 'formula').length >= 5)
check('P17 at least one example', blocks.some((x) => x.kind === 'example'))
check('P18 at least one table (the AD table)', blocks.some((x) => x.kind === 'table'))
// quiz pin
const quiz = blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')!
check('P19 quiz 5 items', quiz.items.length === 5)
check('P20 quiz key exactly [2,4,1,3,0]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([2, 4, 1, 3, 0]), JSON.stringify(quiz.items.map((i) => i.answer)))
check('P21 quiz 5 options each', quiz.items.every((i) => i.options.length === 5))
check('P22 quiz explains present (each > 40 chars)', quiz.items.every((i) => i.explain.length > 40))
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
  '2800', 'r = 8', '2300', '3050', '1800',
  '3000', '800', 'r = 13', '3050', '1.25',
  'dY/dM = 1', '250 = 4 × 62.5', '3400', '1800 + M/P', '400',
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
check('P36 U+2212 minus present in the negative-value svgs (>= 2)', allSvgs.filter((s) => s.includes('−')).length >= 2, String(allSvgs.filter((s) => s.includes('−')).length))
check('P37 every svg declares role=img', allSvgs.every((s) => s.includes('role="img"')))
// no caret outside KaTeX in the whole part source (imported here as text)
const partSrc = fs.readFileSync(new URL('./part-macro5A.ts', import.meta.url), 'utf-8')
const stripped = partSrc
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
check('P38 no visible caret outside $...$/latex:/formula:', !(stripped.match(/\^/g) ?? []).length)
check('P39 no lone backslash-letter TeX outside \\\\ and \\u', (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0)
const decls = [...partSrc.matchAll(/^const ([A-Za-z0-9_]+)\s*[=:(]/gm)].map((m) => m[1])
check('P40 helper prefix discipline: only macro5A* helpers declared', decls.length > 0 && decls.every((nm) => nm.startsWith('macro5A')), decls.join(','))
check('P41 quiz title Self-check, exercises title Exercises', (quiz.title ?? '').startsWith('Self-check') && (ex.title ?? '').startsWith('Exercises'))

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`WORDS: ${words}  FIGURES: ${bodyFigs.length} body / ${solFigs} solution  EXERCISES: ${allQ.length}  QUIZ KEY: [${quiz.items.map((i) => i.answer).join(',')}]`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
