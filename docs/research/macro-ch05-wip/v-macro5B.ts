import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro5B } from './part-macro5B'

/**
 * v-macro5B.ts — verification engine for macroeconomics lesson 5.2
 * "The AS Register" (RUN 59 wave 1, seat B).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro5B.md /
 * SPEC-CORE.md from primitives declared here (the part object is NOT read
 * in this section): world W chained from world V (C = 200 + 0.75(Y − T),
 * T = 200, I = 550 − 25r, G = 300, multiplier 4 → IS Y = 3600 − 100r) plus
 * nominal M = 1000 → LM 0.5Y − 50r = 1000/P; the chained solve r = 18 − 10/P
 * and AD Y = 1800 + 1000/P with its five-row table 3400/3050/2800/2600/2300
 * and r table 2/5.5/8/10/13; the (2800, 1) identity (M/P = 1000, r = 8,
 * I = 350, C = 2150); the expectations-graded SRAS P = 1 + (Y − 2800)/1600
 * on all five rows (0.5/0.75/1.0/1.25/1.5), slope 1/1600 = 0.000625 and the
 * +400 → +0.25 rung rhythm; the crossings SRAS × AD = (2800, 1) (quadratic
 * 16P² − 6P − 10 = 0, negative root refused) and floor × AD = (2800, 1) and
 * vertical × AD = (3050, 0.8); the recessionary gap 250; the closure slide
 * P 1 → 0.8 (−20%); the expectations shift Pᵉ 1 → 1.25 lifting SRAS +0.25
 * at every Y with the slope unmoved; the Keynesian receipt (+250 at ΔP = 0,
 * ladder 1250 / 5.5 / 412.5 / 4 × 62.5); the classical receipt (P_FE 0.8 →
 * 1.0 via P_FE = M/1250) and the neutrality identity 1250/1000 = 1.0/0.8 =
 * 1.25; the fixed-P shift receipt +312.5 at P = 0.8 and dY/dM = 1 at P = 1.
 *
 * PIN section: audits the part object — identity, prereqs EXACT
 * ['macro-ad-assembled'], sources EXACT, block census, 4 body figures with
 * "Figure N · " captions + aria-labels, quiz key EXACTLY [3,1,4,2,0] with
 * 5 × 5 options + explains, the 15-exercise census 2/3/3/3/2/2 with
 * steps-array solutions ending in Hence, the pinned answers census, >= 3
 * solution figures on <= 2 questions, word floor >= 6000, svg hygiene
 * (plain text, U+2212, no caret, fonts >= 10.5, strokes >= 1.2), palette
 * legality, and source-file TeX hygiene.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch05-wip/v-macro5B.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */
const b = 0.75
const T = 200
const c0 = 200
const I0 = 550
const dd = 25
const G = 300
const mult = 1 / (1 - b)                 // 4
const A = c0 - b * T + I0 + G            // 900
const kk = 0.5
const hh = 50
const M = 1000
const IS = (r: number): number => A * mult - dd * mult * r       // 3600 − 100r
const LMint = (P: number, m = M): number => (m / P) / kk         // 2000/P
const LM = (r: number, P: number, m = M): number => (m / P) / kk + (hh / kk) * r
const rChain = (P: number, m = M): number =>
  ((A * mult) - (m / P) / kk) / (dd * mult + hh / kk)            // r = 18 − 10/P
const AD = (P: number, m = M): number => IS(rChain(P, m))        // Y = 1800 + m/P

// the chain from world V + nominal money to AD
check('E01 multiplier 1/(1 − 0.75) = 4', close(mult, 4))
check('E02 autonomous spending A = 900', close(A, 900))
check('E03 IS form Y = 3600 − 100r: IS(8) = 2800', close(IS(8), 2800) && close(A * mult, 3600) && close(dd * mult, 100))
check('E04 LM at P = 1: Y = 2000 + 100r, Y(8) = 2800', close(LM(8, 1), 2800) && close(LM(0, 1), 2000) && close(hh / kk, 100))
check('E05 chained solve r = 18 − 10/P: r(1) = 8', close(rChain(1), 8) && close(18 - 10 / 1, 8))
check('E06 AD at P = 1 reads Y = 2800 = 1800 + 1000', close(AD(1), 2800) && close(1800 + 1000 / 1, 2800))
check('E07 chained identity Y − 1800 = 1000/P holds at P = 1', close(AD(1) - 1800, 1000))
// the AD table (all five rows) and the r table
check('E08 AD(0.625) = 3400', close(AD(0.625), 3400))
check('E09 AD(0.8) = 3050', close(AD(0.8), 3050))
check('E10 AD(1.25) = 2600', close(AD(1.25), 2600))
check('E11 AD(2) = 2300', close(AD(2), 2300))
check('E12 AD strictly falls as P rises across all five rows', [0.625, 0.8, 1, 1.25, 2].every((P, i, arr) => i === 0 || AD(P) < AD(arr[i - 1])))
check('E13 r table 2/5.5/8/10/13 at P = 0.625/0.8/1/1.25/2', [0.625, 0.8, 1, 1.25, 2].every((P, i) => close(rChain(P), [2, 5.5, 8, 10, 13][i])))
check('E14 inverse read P = 1000/(Y − 1800): P(2800) = 1, P(3050) = 0.8', close(1000 / (2800 - 1800), 1) && close(1000 / (3050 - 1800), 0.8))
// the (2800, 1) identity — the ch.4 cross inside world W
check('E15 money identity at (2800, 8): 0.5·2800 − 50·8 = 1000 = M/P', close(kk * 2800 - hh * 8, 1000) && close(M / 1, 1000))
check('E16 goods identity at (2800, 1): C = 2150, I = 350, C+I+G = 2800', close(c0 + b * (2800 - T), 2150) && close(I0 - dd * 8, 350) && close(2150 + 350 + G, 2800))
// the expectations-graded SRAS: five rows, slope, rhythm
const SRAS = (Y: number, pe = 1): number => pe + (Y - 2800) / 1600
check('E17 SRAS(2000) = 0.5', close(SRAS(2000), 0.5))
check('E18 SRAS(2400) = 0.75', close(SRAS(2400), 0.75))
check('E19 SRAS(2800) = 1.0 — the anchor row', close(SRAS(2800), 1))
check('E20 SRAS(3200) = 1.25', close(SRAS(3200), 1.25))
check('E21 SRAS(3600) = 1.5', close(SRAS(3600), 1.5))
check('E22 wedge slope dP/dY = 1/1600 = 0.000625', close(1 / 1600, 0.000625))
check('E23 rung rhythm: every +400 of Y lifts P by +0.25', [2000, 2400, 2800, 3200].every((Y) => close(SRAS(Y + 400) - SRAS(Y), 0.25)))
check('E24 inverse SRAS form Y = 2800 + 1600(P − 1) returns the five table rows', [0.5, 0.75, 1.0, 1.25, 1.5].every((P, i) => close(2800 + 1600 * (P - 1), [2000, 2400, 2800, 3200, 3600][i])))
// the crossings
check('E25 uniqueness probe below the anchor: AD(0.75) = 3133 1/3 > 2400', close(AD(0.75), 1800 + 1000 / 0.75) && close(AD(0.75) - 2400, 2200 / 3))
check('E26 uniqueness probe above the anchor: AD(1.25) = 2600 < 3200', close(AD(1.25), 2600))
check('E27 SRAS × AD quadratic 16P² − 6P − 10 = 0: root P = 1, twin −0.625 refused', close(16 * 1 - 6 * 1 - 10, 0) && close(16 * (-0.625) * (-0.625) - 6 * (-0.625) - 10, 0) && close((-0.625) * 1, -10 / 16))
check('E28 SRAS × AD lands exactly at (2800, 1)', close(SRAS(2800), 1) && close(AD(1), 2800))
check('E29 floor × AD: P = 1 gives Y = 2800 — the same short-run point', close(1800 + 1000 / 1, 2800))
check('E30 vertical × AD: Y_FE = 3050 meets AD at P = 0.8', close(1000 / (3050 - 1800), 0.8) && close(AD(0.8), 3050))
// the gap and the closure slide
check('E31 recessionary gap Y_FE − Y_SR = 3050 − 2800 = 250', close(3050 - 2800, 250))
check('E32 closure slide P 1 → 0.8 is a 20% fall', close((1 - 0.8) / 1, 0.2))
check('E33 both slide endpoints sit ON AD', close(AD(1), 2800) && close(AD(0.8), 3050))
// the expectations shift
const SRAS1 = (Y: number): number => SRAS(Y, 1.25)
check('E34 expectations lift: SRAS₁ = SRAS₀ + 0.25 on all five rows', [2000, 2400, 2800, 3200, 3600].every((Y) => close(SRAS1(Y) - SRAS(Y), 0.25)))
check('E35 expectations shift leaves the slope 1/1600 unmoved', close((SRAS1(3200) - SRAS1(2800)) / 400, 1 / 1600))
check('E36 shifted anchor row reads 1.25; shifted row at 3200 reads 1.5', close(SRAS1(2800), 1.25) && close(SRAS1(3200), 1.5))
// the two-regime honesty: one ΔM = +250, two receipts
check('E37 Keynesian receipt: AD₁ at the floor P = 1 reads 3050', close(AD(1, 1250), 3050))
check('E38 Keynesian receipt: ΔY = +250 at ΔP = 0 — the gap closes', close(AD(1, 1250) - AD(1, 1000), 250))
check('E39 ladder rung 1: M/P rises 1000 → 1250', close(1250 / 1, 1250))
check('E40 ladder rung 2: money market at Y = 3050 clears at r = 5.5', close((kk * 3050 - 1250) / hh, 5.5))
check('E41 ladder rung 3: I = 550 − 25 × 5.5 = 412.5, ΔI = 62.5', close(I0 - dd * 5.5, 412.5) && close(I0 - dd * 5.5 - 350, 62.5))
check('E42 ladder rung 4: ΔY = 4 × 62.5 = 250 = 3050 − 2800', close(mult * 62.5, 250))
check('E43 classical receipt: P_FE = M/1250 gives 0.8 then 1.0', close(1000 / 1250, 0.8) && close(1250 / 1250, 1.0))
check('E44 neutrality identity: 1250/1000 = 1.0/0.8 = 1.25 — M +25% → P_FE +25%', close(1250 / 1000, 1.25) && close(1.0 / 0.8, 1.25))
check('E45 fixed-P shift receipt: AD₁(0.8) − AD₀(0.8) = +312.5', close(AD(0.8, 1250) - AD(0.8, 1000), 312.5))
check('E46 dY/dM = 1 at P = 1: ΔY = 250 = ΔM', close(AD(1, 1250) - AD(1, 1000), 1250 - 1000))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const Less: Lesson = lessonMacro5B
check('P01 id', Less.id === 'macro-as-register')
check('P02 number 5.2', Less.number === '5.2')
check('P03 title', Less.title === 'The AS Register')
check('P04 concepts 5–8', Less.concepts.length >= 5 && Less.concepts.length <= 8, String(Less.concepts.length))
check('P05 objectives 4–6', (Less.objectives?.length ?? 0) >= 4 && (Less.objectives?.length ?? 0) <= 6, String(Less.objectives?.length))
check('P06 prerequisites EXACT macro-ad-assembled', JSON.stringify(Less.prerequisites) === JSON.stringify(['macro-ad-assembled']))
check('P07 sources EXACT keynes-1936 + ncert-macro-xii', JSON.stringify(Less.sources) === JSON.stringify(['keynes-1936-general-theory', 'ncert-macro-xii-income-determination']))
const blocks = Less.blocks
check('P08 exactly one quiz block', blocks.filter((x) => x.kind === 'quiz').length === 1)
check('P09 exactly one exercises block', blocks.filter((x) => x.kind === 'exercises').length === 1)
const bodyFigs = blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
check('P10 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P11 body captions "Figure N · " in order', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)), bodyFigs.map((f) => f.caption.slice(0, 9)).join(','))
check('P12 every body svg has aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))
check('P13 callout tones cover definition+insight+warn+exam', ['definition', 'insight', 'warn', 'exam'].every((t) => blocks.some((x) => x.kind === 'callout' && x.tone === t)))
check('P13b every definition callout carries "In five-year-old words:"', blocks.filter((x) => x.kind === 'callout' && x.tone === 'definition').every((x) => x.text.includes('In five-year-old words:')))
check('P14 at least one terms block', blocks.some((x) => x.kind === 'terms'))
check('P15 at least one derivation', blocks.some((x) => x.kind === 'derivation'))
check('P16 at least one formula block', blocks.some((x) => x.kind === 'formula'))
check('P17 at least one example block', blocks.some((x) => x.kind === 'example'))
check('P18 at least one table block', blocks.some((x) => x.kind === 'table'))
check('P19 at least one roman list', blocks.some((x) => x.kind === 'list' && x.marker === 'roman'))
// quiz pin
const quiz = blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')!
check('P20 quiz 5 items', quiz.items.length === 5)
check('P21 quiz key EXACTLY [3,1,4,2,0]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([3, 1, 4, 2, 0]), JSON.stringify(quiz.items.map((i) => i.answer)))
check('P22 quiz 5 options each', quiz.items.every((i) => i.options.length === 5))
check('P23 quiz explains present and substantive', quiz.items.every((i) => i.explain.length > 40))
check('P24 quiz titles follow the Self-check convention', (quiz.title ?? '').startsWith('Self-check'), quiz.title ?? '')
check('P25 quiz correct options carry the pinned reads', quiz.items[0].options[3].includes('1.0') && quiz.items[0].options[3].includes('Pᵉ') && quiz.items[1].options[1].includes('1/1600') && quiz.items[2].options[4].includes('0.8') && quiz.items[3].options[2].includes('250') && quiz.items[4].options[0].includes('25%') && quiz.items[4].options[0].includes('unchanged'))
// exercises pin
const ex = blocks.find((x): x is Extract<typeof x, { kind: 'exercises' }> => x.kind === 'exercises')!
const levels = ex.sets.map((s) => ({ level: s.level, n: s.questions.length }))
check('P26 exercise census 2/3/3/3/2/2', JSON.stringify(levels.map((s) => s.n)) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(levels))
check('P27 levels L1..L6 in order', levels.map((s) => s.level).join() === 'L1,L2,L3,L4,L5,L6')
check('P28 exercises title convention', (ex.title ?? '').startsWith('Exercises'), ex.title ?? '')
const allQ = ex.sets.flatMap((s) => s.questions)
check('P29 15 questions total', allQ.length === 15, String(allQ.length))
check('P30 every solution is a steps array with >= 3 lines', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
check('P31 every solution carries a terminal-style Hence line', allQ.every((q) => (q.solution as string[]).some((line) => line.startsWith('Hence'))))
check('P31b every solution line keeps the Cengage staircase connectives', allQ.every((q) => (q.solution as string[]).some((line) => /^(Split|Take|Now,|So,|Check|Hence)/.test(line))))
check('P32 every answer a nonempty string', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
const figQs = allQ.filter((q) => (q.figures?.length ?? 0) > 0)
check('P33 >= 3 solution figures', allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0) >= 3, String(allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0)))
check('P34 at most 2 figures per question', allQ.every((q) => (q.figures?.length ?? 0) <= 2))
check('P35 solution-figure questions <= 2 (spec-macro5B cap)', figQs.length <= 2, String(figQs.length))
check('P36 solution svgs have aria-labels', figQs.every((q) => (q.figures ?? []).every((f) => f.svg.includes('aria-label="'))))
// pinned answers census (SPEC-CORE 5.2, verbatim)
const qText = (i: number): string => allQ[i].answer + ' | ' + allQ[i].q
check('P37 L1a/L1b pinned: SRAS(2800) = 1.0 and SRAS(3200) = 1.25', qText(0).includes('1.0') && qText(1).includes('1.25'))
check('P38 L2 pinned: slope 1/1600, SRAS(2000) = 0.5, crossing (2800, 1)', qText(2).includes('1/1600') && qText(3).includes('0.5') && qText(4).includes('2800'))
check('P39 L3 pinned: (3050, 0.8), gap 250, floor crossing 2800', qText(5).includes('3050') && qText(5).includes('0.8') && qText(6).includes('250') && qText(7).includes('2800'))
check('P40 L4 pinned: slide −20%, Keynesian +250, classical 0.8 → 1.0', qText(8).includes('20%') && qText(9).includes('250') && qText(10).includes('0.8') && qText(10).includes('1.0'))
check('P41 L5 pinned: expectations lift +0.25, wedge read SRAS(3200) = 1.25', qText(11).includes('0.25') && qText(12).includes('1.25'))
check('P42 L6 pinned: three crossings at (3050, 0.8), neutrality divisor 1250', qText(13).includes('3050') && qText(13).includes('0.8') && qText(14).includes('1250'))
// word floor
const words = countLessonWords(Less)
check('P43 word floor >= 6000', words >= 6000, String(words))
// svg hygiene across every svg in the lesson
const svgHygiene = (svg: string): string[] => {
  const bad: string[] = []
  const texts = svg.match(/<text[^>]*>[\s\S]*?<\/text>/g) ?? []
  for (const t of texts) {
    const inner = t.replace(/<[^>]+>/g, '')
    if (inner.includes('$')) bad.push(`$ in text: ${inner.slice(0, 30)}`)
    if (inner.includes('^')) bad.push(`caret: ${inner.slice(0, 30)}`)
    if (inner.includes('\\')) bad.push(`backslash in text: ${inner.slice(0, 30)}`)
    if (/-%?\.?\d/.test(inner.replace(/−/g, ''))) bad.push(`hyphen-minus before digit: ${inner.slice(0, 30)}`)
  }
  for (const m of svg.matchAll(/font-size="(\d+\.?\d*)"/g)) if (Number(m[1]) < 10.5) bad.push(`font ${m[1]}`)
  for (const m of svg.matchAll(/stroke-width="(\d+\.?\d*)"/g)) if (Number(m[1]) < 1.2) bad.push(`stroke ${m[1]}`)
  return bad
}
const allowedHexes = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
const paletteBad = (svg: string): string[] =>
  (svg.match(/#[0-9a-fA-F]{6}/g) ?? []).filter((hx) => !allowedHexes.has(hx.toLowerCase()))
const allSvgs: string[] = [
  ...bodyFigs.map((f) => f.svg),
  ...allQ.flatMap((q) => (q.figures ?? []).map((f) => f.svg)),
]
check('P44 all svgs present (7 total)', allSvgs.length === bodyFigs.length + allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0) && allSvgs.length >= 7, String(allSvgs.length))
check('P45 all svgs clean (no $/caret/backslash/hyphen-minus, fonts, strokes)', allSvgs.every((s) => svgHygiene(s).length === 0), allSvgs.flatMap((s) => svgHygiene(s)).slice(0, 4).join(' | '))
check('P46 palette hexes only (no blue/indigo, no retired hexes)', allSvgs.every((s) => paletteBad(s).length === 0), allSvgs.flatMap((s) => paletteBad(s)).slice(0, 4).join(','))
// source-file TeX hygiene
import * as fs from 'node:fs'
const partSrc = fs.readFileSync(new URL('./part-macro5B.ts', import.meta.url), 'utf-8')
const stripped = partSrc
  .replace(/formula:\s*(['"`])[^'"`]*\1/g, ' ')
  .replace(/latex:\s*(['"`])[^'"`]*\1/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
check('P47 no visible caret outside $...$/latex:/formula:', !(stripped.match(/\^/g) ?? []).length, (stripped.match(/\^/g) ?? []).slice(0, 3).join(' '))
check('P48 no lone backslash-letter TeX outside \\\\ and \\u', (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0, (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).slice(0, 3).join(' '))
const srcHexes = (partSrc.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase())
check('P49 every hex in the part source is a legal palette hex', srcHexes.every((h) => allowedHexes.has(h)) && !/(#3b82f6|#6366f1|#2563eb|#4f46e5|#1d4ed8)/i.test(partSrc), srcHexes.filter((h) => !allowedHexes.has(h)).slice(0, 3).join(','))

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
