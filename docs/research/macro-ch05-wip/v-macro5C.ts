import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro5C } from './part-macro5C'

/**
 * v-macro5C.ts — verification engine for MACROECONOMICS lesson 5.3
 * "The Phillips Arithmetic" (RUN 59 relaunch, seat C).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro5C.md /
 * SPEC-CORE.md from primitives declared here (the part object is NOT read
 * in this section): the Phillips register β = 2, u_N = 5, πᵉ = 6 and the
 * assembled line SRPC₀ = 16 − 2u on all six rows (u = 2..7 → π =
 * 12/10/8/6/4/2); the slope −2 = −β from the table rows themselves; the
 * surprise term −β(u − u_N) at u = 3 (+4) and u = 6 (−2); the NAIRU
 * property π(5) = πᵉ; the expectations shift πᵉ 6 → 10 building
 * SRPC₁ = 20 − 2u (+4 at every u, slope kept, anchor (5, 10)); the supply
 * shock ν = +2 building π = 18 − 2u (at u = 5 → 8, at u = 7 → 4, and the
 * stagflation marker (6, 6) where SRPC₀ prints only 4); the adaptive
 * ladder at u = 6 (π 6 → 4 → 2 → 0, three years, shave 2 = β per year,
 * cumulative gap 3 point-years, ratio 3/6 = 0.5, two-year teaser 2/4 =
 * 0.5, and the no-rest extrapolation −2 in year 4); the LRPC claim (the
 * surprise vanishes only at u = 5, so resting points (5, πᵉ) line up
 * vertically); and the demand-pull / cost-push pair (SRPC₀(4) = 8 vs
 * shock(5) = 8 — same print, different seat).
 *
 * PIN section: audits the part object — identity, prereqs EXACT
 * ['macro-as-register'], sources EXACT, block census (terms / derivation /
 * formula / example / table / roman list), callout tones definition +
 * historical + warn + insight (+ exam), "In five-year-old words:" inside
 * every definition callout, 4 body figures "Figure N · " with aria-labels,
 * quiz key EXACTLY [4, 2, 0, 3, 1] with 5 × 5 options + substantive
 * explains and pinned reads on the correct options, the 15-exercise census
 * 2/3/3/3/2/2 with steps-array solutions ending in Hence and the pinned
 * answer census per level, >= 3 solution figures on <= 2 questions, word
 * floor >= 6000, svg hygiene (plain text, U+2212 minus, no caret, fonts
 * >= 10.5, strokes >= 1.2), palette legality, historical-honesty strings,
 * and source-file TeX / export hygiene.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch05-wip/v-macro5C.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55; exit(1) on any fail.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */
/* the Phillips register (SPEC-CORE "The Phillips world (5.3, pinned)") */
const beta = 2      // the seesaw tilt: points of inflation per point of u
const uN = 5        // the natural rate / NAIRU
const pe0 = 6       // expected inflation, baseline
const nu = 2        // the supply shock

/* the master equation: π = πᵉ − β(u − u_N) + ν */
const pi = (u: number, pe: number = pe0, v: number = 0): number => pe + v - beta * (u - uN)
const SRPC0 = (u: number): number => pi(u)
const SRPC1 = (u: number): number => pi(u, 10)
const SHOCK = (u: number): number => pi(u, pe0, nu)

/* --- assembling SRPC₀ from the pinned register --- */
check('E01 intercept = πᵉ + β·u_N = 6 + 10 = 16', close(pe0 + beta * uN, 16))
check('E02 slope from table rows u=2,3: (10 − 12)/(3 − 2) = −2 = −β', close((SRPC0(3) - SRPC0(2)) / (3 - 2), -2) && close(-beta, -2))
check('E03 SRPC₀(2) = 12', close(SRPC0(2), 12))
check('E04 SRPC₀(3) = 10', close(SRPC0(3), 10))
check('E05 SRPC₀(4) = 8', close(SRPC0(4), 8))
check('E06 SRPC₀(5) = 6', close(SRPC0(5), 6))
check('E07 SRPC₀(6) = 4', close(SRPC0(6), 4))
check('E08 SRPC₀(7) = 2', close(SRPC0(7), 2))
check('E09 bracket expansion: πᵉ − β(u − u_N) = 16 − 2u on all six rows', [2, 3, 4, 5, 6, 7].every((u) => close(pi(u), 16 - 2 * u)))
check('E10 NAIRU property: π(5) = πᵉ = 6 exactly', close(SRPC0(uN), pe0))
check('E11 surprise at u = 3: π − πᵉ = +4 = β × (u_N − u)', close(SRPC0(3) - pe0, 4) && close(beta * (uN - 3), 4))
check('E12 surprise at u = 6: π − πᵉ = −2', close(SRPC0(6) - pe0, -2))

/* --- the expectations shift: πᵉ 6 → 10 --- */
check('E13 SRPC₁ intercept = 10 + β·u_N = 20', close(10 + beta * uN, 20))
check('E14 SRPC₁(5) = 10 = πᵉ — expectations validated on the new menu', close(SRPC1(5), 10))
check('E15 expectations shift = +4 at EVERY u (rows 2, 5, 7)', [2, 5, 7].every((u) => close(SRPC1(u) - SRPC0(u), 4)))
check('E16 SRPC₁ slope −2 kept (rows u = 5, 6)', close((SRPC1(6) - SRPC1(5)) / 1, -2))
check('E17 the shifted curve passes (2, 16)', close(SRPC1(2), 16))

/* --- the supply shock: ν = +2 --- */
check('E18 shock intercept = πᵉ + ν + β·u_N = 18', close(pe0 + nu + beta * uN, 18))
check('E19 shock at the NAIRU: π(5) = 8', close(SHOCK(5), 8))
check('E20 stagflation marker: shock(6) = 6', close(SHOCK(6), 6))
check('E21 shock adds exactly ν = 2 over SRPC₀ at u = 6 (4 → 6)', close(SHOCK(6) - SRPC0(6), nu))
check('E22 shock at u = 7 reads 4', close(SHOCK(7), 4))
check('E23 shock surprise at the NAIRU = ν = +2', close(SHOCK(5) - pe0, nu))
check('E24 shock curve = SRPC₁ − 2 at the same πᵉ baseline (rows 2, 5, 7)', [2, 5, 7].every((u) => close(SHOCK(u), SRPC1(u) - 2)))

/* --- the adaptive ladder at u = 6 --- */
const ladder = [6, 4, 2, 0] // start π, then year 1, 2, 3 prints
const ladderFromPrimitives = (years: number, u = 6): number[] => {
  const out: number[] = [pe0]
  let pe = pe0
  for (let t = 1; t <= years; t++) {
    const print = pi(u, pe)
    out.push(print)
    pe = print
  }
  return out
}
const run = ladderFromPrimitives(3)
check('E25 ladder year 1: π = 4', close(run[1], 4))
check('E26 ladder year 2: π = 2', close(run[2], 2))
check('E27 ladder year 3: π = 0', close(run[3], 0))
check('E28 ladder run equals the pinned 6 → 4 → 2 → 0', JSON.stringify(run) === JSON.stringify(ladder))
check('E29 per-year shave = β = 2 (every successive difference)', run.slice(1).every((v, i) => close(run[i] - v, beta)))
check('E30 adaptation echo: each πᵉ = last year\u2019s π', run.slice(2).every((v, i) => close(v, run[i + 1] - beta)))
check('E31 cumulative gap = 1 × 3 = 3 point-years', close((6 - uN) * 3, 3))
check('E32 disinflation = 6 − 0 = 6 points', close(ladder[0] - ladder[3], 6))
check('E33 ratio 3/6 = 0.5 point-years per point', close(3 / 6, 0.5))
check('E34 two-year teaser: gap 2, Δπ 4, ratio 2/4 = 0.5', close((6 - uN) * 2, 2) && close(ladder[0] - ladder[2], 4) && close(2 / 4, 0.5))
check('E35 the ladder never rests: year 4 prints −2', close(ladderFromPrimitives(4)[4], -2))

/* --- the LRPC claim --- */
check('E36 the surprise vanishes ONLY at u = u_N (4 → +2, 5 → 0, 6 → −2)', [4, 5, 6].every((u) => close(SRPC0(u) - pe0, -beta * (u - uN))) && close(SRPC0(uN) - pe0, 0))
check('E37 resting points (5, πᵉ) for πᵉ = 6/10/0 all sit at u = 5 — vertical', [6, 10, 0].every((pe) => close(pi(uN, pe), pe) && close(uN, 5)))
check('E38 held u = 6 drifts forever (π₅ = −4) — no rest off the vertical', close(ladderFromPrimitives(5)[5], -4))

/* --- demand-pull vs cost-push: same print, different seat --- */
check('E39 demand-pull: SRPC₀(4) = 8 — hot seat below u_N', close(SRPC0(4), 8))
check('E40 cost-push: shock(5) = 8 — shock at the NAIRU', close(SHOCK(5), 8))
check('E41 same print 8, different seats u = 4 vs u = 5 — the tell is the seat', close(SRPC0(4), SHOCK(5)) && 4 !== 5)
check('E42 the per-year shave (6 − 0)/3 = 2 equals β', close((ladder[0] - ladder[3]) / 3, beta))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro5C
const svgHygiene = (svg: string): string[] => {
  const bad: string[] = []
  const texts = svg.match(/<text[^>]*>[\s\S]*?<\/text>/g) ?? []
  for (const t of texts) {
    const inner = t.replace(/<[^>]+>/g, '')
    if (inner.includes('$')) bad.push(`$ in text: ${inner.slice(0, 30)}`)
    if (inner.includes('^')) bad.push(`caret: ${inner.slice(0, 30)}`)
    if (inner.includes('\\')) bad.push(`backslash in text: ${inner.slice(0, 30)}`)
    if (/-?\.?\d/.test(inner.replace(/−/g, '')) && /-\d/.test(inner.replace(/−/g, ''))) bad.push(`hyphen-minus before digit: ${inner.slice(0, 30)}`)
  }
  for (const m of svg.matchAll(/font-size="(\d+\.?\d*)"/g)) if (Number(m[1]) < 10.5) bad.push(`font ${m[1]}`)
  for (const m of svg.matchAll(/stroke-width="(\d+\.?\d*)"/g)) if (Number(m[1]) < 1.2) bad.push(`stroke ${m[1]}`)
  return bad
}
const allowedHexes = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
const paletteBad = (svg: string): string[] =>
  (svg.match(/#[0-9a-fA-F]{6}/g) ?? []).filter((hx) => !allowedHexes.has(hx.toLowerCase()))

check('P01 id macro-phillips-arithmetic', L.id === 'macro-phillips-arithmetic')
check('P02 number 5.3', L.number === '5.3')
check('P03 title The Phillips Arithmetic', L.title === 'The Phillips Arithmetic')
check('P04 concepts 5–8', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4–6', (L.objectives?.length ?? 0) >= 4 && (L.objectives?.length ?? 0) <= 6, String(L.objectives?.length))
check('P06 prerequisites EXACT macro-as-register', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-as-register']))
check('P07 sources EXACT per spec', JSON.stringify(L.sources) === JSON.stringify(['phillips-1958-economica', 'friedman-1968-aea', 'ncert-macro-income-determination']))
const blocks = L.blocks
check('P08 exactly one quiz block', blocks.filter((x) => x.kind === 'quiz').length === 1)
check('P09 exactly one exercises block', blocks.filter((x) => x.kind === 'exercises').length === 1)
const bodyFigs = blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
check('P10 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P11 body captions "Figure N · " in order', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)), bodyFigs.map((f) => f.caption.slice(0, 9)).join(','))
check('P12 every body svg has aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))
check('P13 callout tones cover definition+historical+warn+insight', ['definition', 'historical', 'warn', 'insight'].every((t) => blocks.some((x) => x.kind === 'callout' && x.tone === t)))
check('P13b exam tone present (the exam corner)', blocks.some((x) => x.kind === 'callout' && x.tone === 'exam'))
check('P13c every definition callout carries "In five-year-old words:"', blocks.filter((x) => x.kind === 'callout' && x.tone === 'definition').every((x) => x.text.includes('In five-year-old words:')))
check('P14 at least one terms block', blocks.some((x) => x.kind === 'terms'))
check('P15 at least one derivation', blocks.some((x) => x.kind === 'derivation'))
check('P16 at least one formula block', blocks.some((x) => x.kind === 'formula'))
check('P17 at least one example block', blocks.some((x) => x.kind === 'example'))
check('P18 at least one table block', blocks.some((x) => x.kind === 'table'))
check('P19 at least one roman list', blocks.some((x) => x.kind === 'list' && x.marker === 'roman'))
const quiz = blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')!
check('P20 quiz 5 items', quiz.items.length === 5)
check('P21 quiz key EXACTLY [4,2,0,3,1]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([4, 2, 0, 3, 1]), JSON.stringify(quiz.items.map((i) => i.answer)))
check('P22 quiz 5 options each, all nonempty', quiz.items.every((i) => i.options.length === 5 && i.options.every((o) => o.length > 0)))
check('P23 quiz explains present and substantive', quiz.items.every((i) => i.explain.length > 40))
check('P24 quiz answers in range 0..4 and pairwise distinct', quiz.items.every((i) => Number.isInteger(i.answer) && i.answer >= 0 && i.answer <= 4) && new Set(quiz.items.map((i) => i.answer)).size === 5)
check('P25 quiz titles follow the Self-check convention', (quiz.title ?? '').startsWith('Self-check'), quiz.title ?? '')
check('P26 quiz correct options carry the pinned reads', quiz.items[0].options[4].includes('π = 6') && quiz.items[0].options[4].includes('πᵉ') && quiz.items[1].options[2].includes('−2') && quiz.items[2].options[0].includes('20 − 2u') && quiz.items[2].options[0].includes('shift UP by 4') && quiz.items[3].options[3].includes('(6, 6)') && quiz.items[4].options[1].includes('6 → 4 → 2 → 0'))
const ex = blocks.find((x): x is Extract<typeof x, { kind: 'exercises' }> => x.kind === 'exercises')!
const levels = ex.sets.map((s) => ({ level: s.level, n: s.questions.length }))
check('P27 exercise census 2/3/3/3/2/2', JSON.stringify(levels.map((s) => s.n)) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(levels))
check('P28 levels L1..L6 in order', levels.map((s) => s.level).join() === 'L1,L2,L3,L4,L5,L6')
check('P29 exercises title convention', (ex.title ?? '').startsWith('Exercises'), ex.title ?? '')
const allQ = ex.sets.flatMap((s) => s.questions)
check('P30 15 questions total', allQ.length === 15, String(allQ.length))
check('P31 every solution is a steps array with >= 3 lines', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
check('P32 every solution carries a terminal-style Hence line', allQ.every((q) => (q.solution as string[]).some((line) => line.startsWith('Hence'))))
check('P33 every solution line keeps the Cengage staircase connectives', allQ.every((q) => (q.solution as string[]).some((line) => /^(Split|Take|Now,|So,|Check|Hence)/.test(line))))
check('P34 every answer a nonempty string', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
const figQs = allQ.filter((q) => (q.figures?.length ?? 0) > 0)
const solFigs = allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0)
check('P35 >= 3 solution figures', solFigs >= 3, String(solFigs))
check('P36 at most 2 figures per question', allQ.every((q) => (q.figures?.length ?? 0) <= 2))
check('P37 solution-figure questions <= 2 (§10.1 discipline)', figQs.length <= 2, String(figQs.length))
check('P38 solution svgs have aria-labels', figQs.every((q) => (q.figures ?? []).every((f) => f.svg.includes('aria-label="'))))
const qText = (i: number): string => `${allQ[i].q} ${allQ[i].answer}`
check('P39 L1 pinned: π(5) = 6 and π(4) = 8', qText(0).includes('π(5)') && qText(0).includes('6') && qText(1).includes('u = 4') && qText(1).includes('8'))
check('P40 L2 pinned: slope −2, π(6) = 4, π(7) = 2', qText(2).includes('−2') && qText(3).includes('u = 6') && qText(3).includes('4') && qText(4).includes('u = 7') && qText(4).includes('2'))
check('P41 L3 pinned: SRPC₁ = 20 − 2u at 10, shock 18 − 2u at 8, marker (6, 6)', qText(5).includes('20 − 2u') && qText(5).includes('10') && qText(6).includes('18 − 2u') && qText(6).includes('8') && qText(7).includes('(6, 6)'))
check('P42 L4 pinned: ladder 6 → 4 → 2 → 0, LRPC vertical, teaser 0.5', qText(8).includes('6 → 4 → 2 → 0') && qText(8).includes('0.5') && qText(9).includes('vertical') && qText(10).includes('0.5'))
check('P43 L5 pinned: surprise π(3) = 10 with +4; wage-inflation honesty', qText(11).includes('u = 3') && qText(11).includes('10') && qText(11).includes('+4') && qText(12).includes('1958') && qText(12).includes('WAGE') && qText(12).includes('Economica'))
check('P44 L6 pinned: no rest below u_N; demand-pull vs cost-push', qText(13).includes('u < 5') && qText(14).includes('demand-pull') && qText(14).includes('cost-push'))
const words = countLessonWords(L)
check('P45 word floor >= 6000', words >= 6000, String(words))
const allSvgs: string[] = [
  ...bodyFigs.map((f) => f.svg),
  ...allQ.flatMap((q) => (q.figures ?? []).map((f) => f.svg)),
]
check('P46 all svgs present (4 body + 3 solution >= 7)', allSvgs.length === bodyFigs.length + solFigs && allSvgs.length >= 7, String(allSvgs.length))
check('P47 all svgs clean (no $/caret/backslash/stray dash, fonts, strokes)', allSvgs.every((s) => svgHygiene(s).length === 0), allSvgs.flatMap((s) => svgHygiene(s)).slice(0, 4).join(' | '))
check('P48 palette hexes only (no blue/indigo, no retired hexes)', allSvgs.every((s) => paletteBad(s).length === 0), allSvgs.flatMap((s) => paletteBad(s)).slice(0, 4).join(','))
const tbls = blocks.filter((x): x is Extract<typeof x, { kind: 'table' }> => x.kind === 'table')
const srpcTbl = tbls.find((t) => (t.caption ?? '').includes('SRPC₀'))
const ladderTbl = tbls.find((t) => (t.caption ?? '').includes('ladder'))
check('P49 SRPC₀ table carries the pinned rows and the anchor', !!srpcTbl && ['16 − 2u', '16 − 2×2 = 16 − 4 = 12', '16 − 2×5 = 16 − 10 = 6', 'NAIRU', '−4'].every((s) => (srpcTbl!.caption! + ' ' + srpcTbl!.rows.flat().join(' | ')).includes(s)))
check('P50 ladder table carries the reprinted lines and the shave', !!ladderTbl && ['6 → 4 → 2 → 0', '16 − 2u', '14 − 2u', '12 − 2u', '−2'].every((s) => (ladderTbl!.caption! + ' ' + ladderTbl!.rows.flat().join(' | ')).includes(s)))
// pinned register strings somewhere in the part prose
const prose = blocks.map((b) => {
  const t = b as { text?: string; caption?: string; title?: string; items?: Array<{ term: string; def: string }>; note?: string; result?: string; statement?: string; steps?: Array<{ label?: string; explanation?: string } | string>; answer?: string }
  const bits: string[] = []
  if (t.text) bits.push(t.text)
  if (t.caption) bits.push(t.caption)
  if (t.title) bits.push(t.title)
  if (t.note) bits.push(t.note)
  if (t.result) bits.push(t.result)
  if (t.statement) bits.push(t.statement)
  if (t.answer) bits.push(t.answer)
  for (const it of t.items ?? []) bits.push(it.term, it.def)
  for (const s of t.steps ?? []) bits.push(typeof s === 'string' ? s : `${s.label ?? ''} ${s.explanation ?? ''}`)
  return bits.join(' ')
}).join(' ') + ' ' + quiz.items.map((i) => `${i.q} ${i.options.join(' ')} ${i.explain}`).join(' ') + ' ' + allQ.map((q) => `${q.q} ${q.answer} ${(q.solution as string[]).join(' ')}`).join(' ')
check('P51 pinned register present in prose: β = 2, u_N = 5, πᵉ = 6', ['β = 2', 'u_N = 5', 'πᵉ = 6'].every((s) => prose.includes(s)))
check('P52 pinned lines present in prose: 16 − 2u, 20 − 2u, 18 − 2u, marker, ladder', ['16 − 2u', '20 − 2u', '18 − 2u', '(6, 6)', '6 → 4 → 2 → 0'].every((s) => prose.includes(s)))
check('P53 the three pinned ratios present: 3/6 = 0.5 and 2/4 = 0.5', prose.includes('3/6 = 0.5') && prose.includes('2/4 = 0.5'))
// historical honesty (research-verified strings, verbatim)
import * as fs from 'node:fs'
const partSrc = fs.readFileSync(new URL('./part-macro5C.ts', import.meta.url), 'utf-8')
check('P54 Phillips 1958 verbatim: Economica Vol. 25 (100), pp. 283-299 + the full title + WAGE honesty', partSrc.includes('Economica Vol. 25 (100), pp. 283-299') && partSrc.includes('The Relation Between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861–1957') && partSrc.includes('WAGE inflation'))
check('P55 Samuelson-Solow 1960 verbatim: AER Vol. 50 (2), pp. 177-194 + the title', partSrc.includes('American Economic Review Vol. 50 (2), pp. 177-194') && partSrc.includes('Analytical Aspects of Anti-Inflation Policy'))
check('P56 Friedman 1968 verbatim: AER Vol. 58 (1), pp. 1-17 + the title', partSrc.includes('American Economic Review Vol. 58 (1), pp. 1-17') && partSrc.includes('The Role of Monetary Policy'))
check('P57 the 1970s named as the episode, no invented statistics', partSrc.includes('the 1970s') && !/\b197[0-9]\b\s*(percent|%)/.test(partSrc))
// source-file hygiene
const stripped = partSrc
  .replace(/formula:\s*'[^']*'/g, ' ')
  .replace(/latex:\s*'[^']*'/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
check('P58 no visible caret outside $...$/latex:/formula:', !(stripped.match(/\^/g) ?? []).length, (stripped.match(/\^/g) ?? []).slice(0, 3).join(' '))
check('P59 no lone backslash-letter TeX outside \\\\ and \\u', (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0, (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).slice(0, 3).join(' '))
const srcHexes = (partSrc.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase())
check('P60 every hex in the part source is a legal palette hex', srcHexes.every((h) => allowedHexes.has(h)) && !/(#3b82f6|#6366f1|#2563eb|#4f46e5|#1d4ed8)/i.test(partSrc), srcHexes.filter((h) => !allowedHexes.has(h)).slice(0, 3).join(','))
check('P61 helper prefix discipline: only lessonMacro5C exported', (partSrc.match(/export const/g) ?? []).length === 1, String((partSrc.match(/export const/g) ?? []).length))
check('P62 no sibling prefix leakage (macro5B/macro4C helpers absent)', !/macro5B|macro4C/.test(partSrc))
check('P63 block census healthy (>= 30 blocks)', blocks.length >= 30, String(blocks.length))
check('P64 "In five-year-old words:" appears >= 2 times', (prose.match(/In five-year-old words:/g) ?? []).length >= 2, String((prose.match(/In five-year-old words:/g) ?? []).length))
check('P65 every derivation has >= 3 steps', blocks.filter((x) => x.kind === 'derivation').every((d) => (d as { steps: unknown[] }).steps.length >= 3))
check('P66 formula blocks >= 3', blocks.filter((x) => x.kind === 'formula').length >= 3, String(blocks.filter((x) => x.kind === 'formula').length))
check('P67 terms block carries >= 8 entries', Math.max(...blocks.filter((x) => x.kind === 'terms').map((t) => (t as { items: unknown[] }).items.length)) >= 8)

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
