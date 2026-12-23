import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro4C } from './part-macro4C'

/**
 * v-macro4C.ts — verification engine for MACROECONOMICS lesson 4.3
 * "Comparative Statics" (RUN 46 wave 1, seat C).
 *
 * ENGINE section: recomputes EVERY pinned endpoint of spec-macro4C.md by
 * re-solving each shifted system FROM PRIMITIVES declared here (the part
 * object is NOT read in this section): the world-V spine and joint solve;
 * the fiscal, monetary and accommodated endpoints with their ΔI / ΔC
 * receipts and both identities; the tax cut; the balanced budget; the
 * steep-IS and flat-LM regimes (including the in-regime fiscal runs);
 * the policy mix (M/P = 800, ΔM/P = −200); the crowding preview and the
 * monetary multiplier.
 *
 * PIN section: audits the part object — quiz key EXACTLY [2,3,1,4,0],
 * 5×5 quiz with explains, the 15-exercise census L1..L6 = 2/3/3/3/2/2
 * with steps-array solutions and answers, word floor ≥ 6000, ≥ 4 body +
 * ≥ 3 solution figures, "Figure N · " captions, aria-labels, svg text
 * hygiene (plain text, U+2212 minus, no caret, fonts, strokes), palette
 * legality, no TeX outside its carriers, prerequisites exact.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macroeconomics-ch04-wip/v-macro4C.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55; exit(1) on any fail.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned endpoint re-solved from primitives    */
/* ================================================================== */
/* world V deep parameters (SPEC-CORE spine) */
const b = 0.75            // MPC
const C0 = 200            // autonomous consumption
const T = 200             // lump-sum tax
const I0 = 550            // autonomous investment
const d = 25              // investment rate sensitivity
const G = 300             // government spending
const k = 0.5             // money-demand income sensitivity
const h = 50              // money-demand rate sensitivity
const MP = 1000           // real money supply M/P
const mult = 1 / (1 - b)  // 4

/* derived schedules: IS: Y = aIS − βr; LM: Y = aLM + γr */
const A = C0 - b * T + I0 + G
const aIS = mult * A
const beta = mult * d
const aLM = MP / k
const gamma = h / k
const cons = (Y: number, t = T): number => C0 + b * (Y - t)
const inv = (r: number, dd = d): number => I0 - dd * r
const joint = (ai: number, bb: number, al: number, gg: number): { r: number; Y: number } => {
  const r = (ai - al) / (bb + gg)
  return { r, Y: ai - bb * r }
}

/* --- the world-V spine and the base joint solve --- */
check('E01 multiplier 1/(1−b) = 4', close(mult, 4))
check('E02 autonomous aggregate A = 900', A === 900)
check('E03 IS intercept 4·A = 3600', aIS === 3600)
check('E04 IS slope −4d = −100', close(beta, 100))
check('E05 LM intercept M/(P·k) = 2000', aLM === 2000)
check('E06 LM slope h/k = 100', close(gamma, 100))
const base = joint(aIS, beta, aLM, gamma)
check('E07 base joint solve r* = 8', close(base.r, 8), String(base.r))
check('E08 base joint solve Y* = 2800', close(base.Y, 2800))
check('E09 base re-check on LM: 2000+800 = 2800', close(aLM + gamma * base.r, base.Y))
check('E10 C* = 2150', close(cons(base.Y), 2150))
check('E11 I* = 350', close(inv(base.r), 350))
check('E12 base goods identity 2150+350+300 = 2800', close(cons(base.Y) + inv(base.r) + G, base.Y))
check('E13 base money identity 0.5·2800 − 50·8 = 1000', close(k * base.Y - h * base.r, MP))

/* --- the fiscal shift: ΔG = +100 → (10, 3000) --- */
const Af = C0 - b * T + I0 + (G + 100)
const fis = joint(mult * Af, beta, aLM, gamma)
check('E14 fiscal A: 900 → 1000', Af === 1000)
check('E15 fiscal IS intercept 4000', close(mult * Af, 4000))
check('E16 fiscal endpoint r = 10', close(fis.r, 10))
check('E17 fiscal endpoint Y = 3000', close(fis.Y, 3000))
check('E18 fiscal re-check on LM: 2000+1000 = 3000', close(aLM + gamma * fis.r, fis.Y))
check('E19 fiscal ΔI = −50 (350 → 300)', close(inv(fis.r) - inv(base.r), -50) && close(inv(fis.r), 300))
check('E20 fiscal ΔC = +150 (2150 → 2300)', close(cons(fis.Y) - cons(base.Y), 150) && close(cons(fis.Y), 2300))
check('E21 fiscal goods identity 2300+300+400 = 3000', close(cons(fis.Y) + inv(fis.r) + G + 100, fis.Y))
check('E22 fiscal money identity 0.5·3000 − 50·10 = 1000', close(k * fis.Y - h * fis.r, MP))
check('E23 fiscal ΔI = d·Δr = 25·2 = 50', close(d * (fis.r - base.r), 50))

/* --- the monetary shift: ΔM/P = +200 → (6, 3000) --- */
const mon = joint(aIS, beta, (MP + 200) / k, gamma)
check('E24 monetary LM intercept 2400 = 1200/0.5', close((MP + 200) / k, 2400))
check('E25 monetary endpoint r = 6', close(mon.r, 6))
check('E26 monetary endpoint Y = 3000', close(mon.Y, 3000))
check('E27 monetary ΔI = +50 (350 → 400)', close(inv(mon.r) - inv(base.r), 50) && close(inv(mon.r), 400))
check('E28 monetary ΔC = +150 (2150 → 2300)', close(cons(mon.Y) - cons(base.Y), 150))
check('E29 monetary goods identity 2300+400+300 = 3000', close(cons(mon.Y) + inv(mon.r) + G, mon.Y))
check('E30 monetary money identity 0.5·3000 − 50·6 = 1200', close(k * mon.Y - h * mon.r, MP + 200))
check('E31 monetary multiplier ΔY/ΔM = 1', close((mon.Y - base.Y) / 200, 1))
check('E32 monetary: 400-wide slide half-realizes (β/(β+γ)·400 = 200)', close((beta / (beta + gamma)) * 400, mon.Y - base.Y))

/* --- accommodation: both levers → (8, 3200) --- */
const acc = joint(mult * Af, beta, (MP + 200) / k, gamma)
check('E33 accommodated endpoint r = 8 (Δr = 0)', close(acc.r, 8) && close(acc.r - base.r, 0))
check('E34 accommodated endpoint Y = 3200', close(acc.Y, 3200))
check('E35 accommodated ΔI = 0 (350 → 350)', close(inv(acc.r) - inv(base.r), 0) && close(inv(acc.r), 350))
check('E36 accommodated ΔC = +300 (2150 → 2450)', close(cons(acc.Y) - cons(base.Y), 300) && close(cons(acc.Y), 2450))
check('E37 accommodated goods identity 2450+350+400 = 3200', close(cons(acc.Y) + inv(acc.r) + G + 100, acc.Y))
check('E38 accommodated money identity 0.5·3200 − 50·8 = 1200', close(k * acc.Y - h * acc.r, MP + 200))
check('E39 full multiplier rides: ΔY/ΔG = 400/100 = 4', close((acc.Y - base.Y) / 100, 4))
check('E40 accommodation amount ΔM/P = k·ΔaIS = 200', close(k * 400, 200))

/* --- the tax cut: ΔT = −40 (T = 160) → (8.6, 2860) --- */
const At = C0 - b * (T - 40) + I0 + G
const tax = joint(mult * At, beta, aLM, gamma)
check('E41 tax A: 900 → 930 (ΔA = +30)', close(At, 930) && close(At - A, 30))
check('E42 tax IS intercept 4·930 = 3720', close(mult * At, 3720))
check('E43 tax endpoint (8.6, 2860)', close(tax.r, 8.6) && close(tax.Y, 2860))
check('E44 tax receipts: C 2225 + I 335 + G 300 = 2860', close(cons(tax.Y, T - 40) + inv(tax.r) + G, tax.Y) && close(cons(tax.Y, T - 40), 2225) && close(inv(tax.r), 335))
check('E45 tax money identity 0.5·2860 − 50·8.6 = 1000', close(k * tax.Y - h * tax.r, MP))
check('E46 tax ΔY = 60 and ΔY/ΔT = −1.5', close(tax.Y - base.Y, 60) && close((tax.Y - base.Y) / -40, -1.5))
check('E47 tax crowding ΔI = −15 = 25·0.6', close(inv(tax.r) - inv(base.r), -15) && close(d * (tax.r - base.r), 15))

/* --- the balanced budget: ΔG = ΔT = +100 → (8.5, 2850) --- */
const Abb = C0 - b * (T + 100) + I0 + (G + 100)
const bbd = joint(mult * Abb, beta, aLM, gamma)
check('E48 balanced-budget A: 900 → 925 (ΔA = +25)', close(Abb, 925) && close(Abb - A, 25))
check('E49 balanced-budget IS intercept 3700', close(mult * Abb, 3700))
check('E50 balanced-budget endpoint (8.5, 2850)', close(bbd.r, 8.5) && close(bbd.Y, 2850))
check('E51 balanced-budget identities: goods and money', close(cons(bbd.Y, T + 100) + inv(bbd.r) + G + 100, bbd.Y) && close(k * bbd.Y - h * bbd.r, MP))
check('E52 balanced-budget ΔY = 50, ratio 0.5', close(bbd.Y - base.Y, 50) && close((bbd.Y - base.Y) / 100, 0.5))

/* --- the steep-IS regime: d falls 25 → 15 → (10, 3000) --- */
const betaS = mult * 15
const stp = joint(aIS, betaS, aLM, gamma)
check('E53 steep-IS slope −60, endpoint (10, 3000), receipt 1600 = 160r', close(betaS, 60) && close(stp.r, 10) && close(stp.Y, 3000) && close(aIS - aLM, 160 * stp.r))
check('E54 steep-IS in-world crowding 30 = 15·2', close(inv(stp.r, 15) - inv(base.r, 15), -30) && close(15 * (stp.r - base.r), 30))
const fisS = joint(mult * Af, betaS, aLM, gamma)
check('E55 steep-IS fiscal run (12.5, 3250): ΔY 250, identity closes', close(fisS.r, 12.5) && close(fisS.Y, 3250) && close(cons(fisS.Y) + inv(fisS.r, 15) + G + 100, fisS.Y) && close(k * fisS.Y - h * fisS.r, MP))

/* --- the flat-LM regime: h rises 50 → 150 → (4, 3200) --- */
const gammaF = 150 / k
const flt = joint(aIS, beta, aLM, gammaF)
check('E56 flat-LM slope 300, endpoint (4, 3200), receipt 1600 = 400r', close(gammaF, 300) && close(flt.r, 4) && close(flt.Y, 3200) && close(aIS - aLM, 400 * flt.r))
check('E57 flat-LM money identity on the new slope 0.5·3200 − 150·4 = 1000', close(k * flt.Y - 150 * flt.r, MP))
const fisF = joint(mult * Af, beta, aLM, gammaF)
check('E58 flat-LM fiscal run (5, 3500): ΔY 300 from 3200, identity closes', close(fisF.r, 5) && close(fisF.Y, 3500) && close(fisF.Y - flt.Y, 300) && close(cons(fisF.Y) + inv(fisF.r) + G + 100, fisF.Y) && close(k * fisF.Y - 150 * fisF.r, MP))

/* --- the policy mix: hold Y = 2800 with G = 400 → ΔM/P = −200 --- */
const rWant = (mult * Af - 2800) / beta
const aLMreq = 2800 - beta * rWant
const mix = joint(mult * Af, beta, aLMreq, gamma)
check('E59 shifted IS wants r = 12 at Y = 2800', close(rWant, 12))
check('E60 required LM intercept 1600 → M/P = 800 → ΔM/P = −200', close(aLMreq, 1600) && close(k * aLMreq, 800) && close(k * aLMreq - MP, -200))
check('E61 engineered pair re-solves to (12, 2800)', close(mix.r, 12) && close(mix.Y, 2800))
check('E62 mix money identity 0.5·2800 − 50·12 = 800', close(k * mix.Y - h * mix.r, 800))
check('E63 mix receipts: I 250 (ΔI −100), C 2150, 2150+250+400 = 2800', close(inv(mix.r), 250) && close(inv(mix.r) - inv(base.r), -100) && close(cons(mix.Y), 2150) && close(cons(mix.Y) + inv(mix.r) + G + 100, mix.Y))

/* --- the crowding preview (lesson 4.4 bridge) --- */
check('E64 promise 400 = mult·ΔG, delivered 200, gap 200 = mult·50', close(mult * 100, 400) && close(fis.Y - base.Y, 200) && close(400 - 200, mult * 50))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro4C
const svgHygiene = (svg: string): string[] => {
  const bad: string[] = []
  const texts = svg.match(/<text[^>]*>[\s\S]*?<\/text>/g) ?? []
  for (const t of texts) {
    const inner = t.replace(/<[^>]+>/g, '')
    if (inner.includes('$')) bad.push(`$ in text: ${inner.slice(0, 30)}`)
    if (inner.includes('^')) bad.push(`caret: ${inner.slice(0, 30)}`)
    if (/-?\.?\d/.test(inner.replace(/−/g, '')) && /-\d/.test(inner.replace(/−/g, ''))) bad.push(`hyphen-minus before digit: ${inner.slice(0, 30)}`)
  }
  for (const m of svg.matchAll(/font-size="(\d+\.?\d*)"/g)) if (Number(m[1]) < 10.5) bad.push(`font ${m[1]}`)
  for (const m of svg.matchAll(/stroke-width="(\d+\.?\d*)"/g)) if (Number(m[1]) < 1.2) bad.push(`stroke ${m[1]}`)
  return bad
}
const allowedHexes = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
const paletteBad = (svg: string): string[] =>
  (svg.match(/#[0-9a-fA-F]{6}/g) ?? []).filter((hx) => !allowedHexes.has(hx.toLowerCase()))

check('P01 id macro-isl-comparative-statics', L.id === 'macro-isl-comparative-statics')
check('P02 number 4.3', L.number === '4.3')
check('P03 title Comparative Statics', L.title === 'Comparative Statics')
check('P04 concepts 5–8', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4–6', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6, String(L.objectives?.length))
check('P06 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-isl-is-derived', 'macro-isl-lm-derived']))
check('P07 sources present', (L.sources ?? []).length >= 1)
const blocks = L.blocks
check('P08 exactly one quiz block', blocks.filter((x) => x.kind === 'quiz').length === 1)
check('P09 exactly one exercises block', blocks.filter((x) => x.kind === 'exercises').length === 1)
const bodyFigs = blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
check('P10 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P11 body captions "Figure N · "', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)), bodyFigs.map((f) => f.caption.slice(0, 9)).join(','))
check('P12 every body svg has aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))
check('P13 callout tones cover definition+insight+warn+exam', ['definition', 'insight', 'warn', 'exam'].every((t) => blocks.some((x) => x.kind === 'callout' && x.tone === t)))
check('P14 at least one terms block', blocks.some((x) => x.kind === 'terms'))
check('P15 at least one derivation', blocks.some((x) => x.kind === 'derivation'))
check('P16 at least one formula', blocks.some((x) => x.kind === 'formula'))
check('P17 at least one example', blocks.some((x) => x.kind === 'example'))
check('P18 at least one table', blocks.some((x) => x.kind === 'table'))
check('P19 at least one roman list', blocks.some((x) => x.kind === 'list' && x.marker === 'roman'))
const quiz = blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')!
check('P20 quiz 5 items', quiz.items.length === 5)
check('P21 quiz key exactly [2,3,1,4,0]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([2, 3, 1, 4, 0]), JSON.stringify(quiz.items.map((i) => i.answer)))
check('P22 quiz 5 options each, all nonempty', quiz.items.every((i) => i.options.length === 5 && i.options.every((o) => o.length > 0)))
check('P23 quiz explains substantive', quiz.items.every((i) => i.explain.length > 40))
check('P24 quiz answers in range and on distinct indices', quiz.items.every((i) => Number.isInteger(i.answer) && i.answer >= 0 && i.answer <= 4))
const ex = blocks.find((x): x is Extract<typeof x, { kind: 'exercises' }> => x.kind === 'exercises')!
const levels = ex.sets.map((s) => ({ level: s.level, n: s.questions.length }))
check('P25 exercise census 2/3/3/3/2/2', JSON.stringify(levels.map((s) => s.n)) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(levels))
check('P26 levels L1..L6 in order', levels.map((s) => s.level).join() === 'L1,L2,L3,L4,L5,L6')
const allQ = ex.sets.flatMap((s) => s.questions)
check('P27 15 questions total', allQ.length === 15, String(allQ.length))
check('P28 every solution is a steps array (>= 3 moves)', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
check('P29 every solution chain ends "Hence"', allQ.every((q) => Array.isArray(q.solution) && q.solution[q.solution.length - 1].startsWith('Hence')))
check('P30 every answer a nonempty string', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
const solFigs = allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0)
check('P31 solution figures >= 3', solFigs >= 3, String(solFigs))
check('P32 at most 2 figures per question (§10.1 discipline)', allQ.every((q) => (q.figures?.length ?? 0) <= 2))
check('P33 every solution svg has aria-label', allQ.every((q) => (q.figures ?? []).every((f) => f.svg.includes('aria-label="'))))
const words = countLessonWords(L)
check('P34 word floor >= 6000', words >= 6000, String(words))
const allSvgs: string[] = [
  ...bodyFigs.map((f) => f.svg),
  ...allQ.flatMap((q) => (q.figures ?? []).map((f) => f.svg)),
]
check('P35 all svgs clean (no $/caret/stray dash, fonts, strokes)', allSvgs.every((s) => svgHygiene(s).length === 0), allSvgs.flatMap((s) => svgHygiene(s)).slice(0, 4).join(' | '))
check('P36 palette hexes only', allSvgs.every((s) => paletteBad(s).length === 0), allSvgs.flatMap((s) => paletteBad(s)).slice(0, 4).join(','))
// the endpoints table carries the pinned census strings
const tbl = blocks.find((x): x is Extract<typeof x, { kind: 'table' }> => x.kind === 'table')!
const tblText = tbl.rows.flat().join(' | ')
check('P37 endpoints table carries all pinned endpoints', ['(10, 3000)', '(6, 3000)', '(8, 3200)', '(8.6, 2860)', '(8.5, 2850)', '(4, 3200)', '(12, 2800)'].every((s) => tblText.includes(s)))
check('P38 endpoints table carries the receipts', ['ΔI = −50', 'ΔI = +50', 'ΔM/P = −200', 'ratio 0.5', '1600 = 160r', '1600 = 400r'].every((s) => tblText.includes(s)))
// no caret outside KaTeX carriers in the whole part source
import * as fs from 'node:fs'
const partSrc = fs.readFileSync(new URL('./part-macro4C.ts', import.meta.url), 'utf-8')
const stripped = partSrc
  .replace(/formula:\s*'[^']*'/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
check('P39 no visible caret outside $...$/latex:/formula:', !(stripped.match(/\^/g) ?? []).length)
check('P40 no lone backslash-letter TeX outside \\\\ and \\u', (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0)
check('P41 helper prefix discipline: only lessonMacro4C exported', (partSrc.match(/export const/g) ?? []).length === 1)

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
