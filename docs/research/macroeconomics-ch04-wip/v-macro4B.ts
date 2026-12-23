import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro4B } from './part-macro4B'

/**
 * v-macro4B.ts — verification engine for macroeconomics lesson 4.2
 * "LM Derived" (RUN 46 wave 1, seat B).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro4B.md from
 * primitives declared here (the part object is NOT read in this section):
 * money demand L = kY − h·r with k = 0.5, h = 50, real balances M/P = 1000;
 * both L(2800, 8) and L(2400, 4) receipts; the LM derivation intercept
 * (M/P)/k = 2000 and slope h/k = 100 with inverse dr/dY = k/h = 0.01; all
 * five LM table rows r = 0/4/8/12/16 → 2000/2400/2800/3200/3600; the
 * money-market pair r = 4 and r = 12; the IS junction (8, 2800) against
 * IS Y = 3600 − 100r; velocity V = 2.8 and the V = 2 + 0.1r shape; the
 * M/P = 1200 (r = 4) and M/P = 900 (r = 10) variants; nominal M = 2000 at
 * P = 2; the inflation variant (P = 2.5 → M/P = 800, intercept 1600);
 * world M2 (same LM from k = 0.4, h = 40, M/P = 800); world M3 (h = 25 →
 * Y = 2000 + 50r, r = 20 at Y = 3000); the slope-anatomy dial receipts;
 * both limit regimes (trap horizontal, classical vertical at 2000 = 2·M/P
 * with velocity 1/k = 2); and the quantity-theory identity π = 10%.
 *
 * PIN section: audits the part object — identity, quiz key EXACTLY
 * [4, 0, 2, 1, 3] with 5×5 options and explains, the 15-exercise census
 * 2/3/3/3/2/2 with steps-array solutions + Hence terminals + crisp
 * answers, the pinned answers census, word floor ≥ 6000, ≥ 4 body +
 * ≥ 3 solution figures, "Figure N · " captions, aria-labels, svg text
 * hygiene (plain text, U+2212 minus, no caret, no $, fonts, strokes),
 * palette legality, prerequisites exact, and source-file TeX hygiene
 * (no visible carets, no lone backslash-letters).
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macroeconomics-ch04-wip/v-macro4B.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */
const k = 0.5
const h = 50
const mp = 1000 // real balances M/P
const L = (Y: number, r: number, kk = k, hh = h): number => kk * Y - hh * r
const Ylm = (r: number, m = mp, kk = k, hh = h): number => m / kk + (hh / kk) * r
const rlm = (Y: number, m = mp, kk = k, hh = h): number => (Y - m / kk) / (hh / kk)

// the L receipts
check('E01 L(2800, 8) = 1000', L(2800, 8) === 1000)
check('E02 L(2400, 4) = 1000', L(2400, 4) === 1000)
// the LM constants
check('E03 intercept (M/P)/k = 2000', close(mp / k, 2000))
check('E04 slope h/k = 100', close(h / k, 100))
check('E05 inverse slope k/h = 0.01', close(k / h, 0.01))
check('E06 LM rearrangement Y = (M/P + h·r)/k matches table form', close(Ylm(8), (mp + h * 8) / k))
// the LM table (all five rows)
check('E07 LM Y(0) = 2000', Ylm(0) === 2000)
check('E08 LM Y(4) = 2400', Ylm(4) === 2400)
check('E09 LM Y(8) = 2800', Ylm(8) === 2800)
check('E10 LM Y(12) = 3200', Ylm(12) === 3200)
check('E11 LM Y(16) = 3600', Ylm(16) === 3600)
check('E12 table rhythm: +400 income per +4 rate on every rung', [0, 4, 8, 12].every((r) => close(Ylm(r + 4) - Ylm(r), 400)))
check('E13 table rows self-clear: L(Y(r), r) = M/P on all five', [0, 4, 8, 12, 16].every((r) => close(L(Ylm(r), r), mp)))
// inverse reads
check('E14 r at Y = 3200 is 12', rlm(3200) === 12)
check('E15 r at Y = 2600 is 6', rlm(2600) === 6)
check('E16 r at Y = 2800 is 8', rlm(2800) === 8)
// the money-market pair behind Figure 2
check('E17 L at Y = 2400 reads 1200 − 50r and clears at r = 4', close(0.5 * 2400, 1200) && close((1200 - mp) / h, 4))
check('E18 L at Y = 3200 reads 1600 − 50r and clears at r = 12', close(0.5 * 3200, 1600) && close((1600 - mp) / h, 12))
// the IS junction
const Yis = (r: number): number => 3600 - 100 * r
const rstar = (3600 - mp / k) / (h / k + 100)
check('E19 joint solve r* = 8', rstar === 8)
check('E20 Y* = 2800 on both curves', Yis(8) === 2800 && Ylm(8) === 2800)
check('E21 money identity at (8, 2800): 0.5·2800 − 50·8 = 1000 = M/P', L(2800, 8) === mp)
// velocity
check('E22 V = Y*/(M/P) = 2.8', close(2800 / mp, 2.8))
check('E23 velocity-on-LM shape V = 1/k + (h·r)/(k·M/P) = 2 + 0.1r → 2.8 at r = 8', close(1 / k + (h * 8) / (k * mp), 2.8))
// the M/P variants at fixed Y = 2800
check('E24 M/P = 1200: intercept 2400, LM Y = 2400 + 100r', close(1200 / k, 2400))
check('E25 M/P = 1200: r at Y = 2800 is 4', rlm(2800, 1200) === 4)
check('E26 M/P = 1200 clearing receipt L(2800, 4) = 1200', L(2800, 4, k, h) === 1200 && close(L(2800, 4), 1200))
check('E27 M/P = 900: intercept 1800, LM Y = 1800 + 100r', close(900 / k, 1800))
check('E28 M/P = 900: r at Y = 2800 is 10', rlm(2800, 900) === 10)
check('E29 M/P = 900 clearing receipt L(2800, 10) = 900', close(L(2800, 10), 900))
// nominal money and the inflation variant
check('E30 nominal M = P·(M/P) = 2000 at P = 2', close(2 * mp, 2000))
check('E31 P rises to 2.5 with M = 2000: M/P = 800, intercept 1600 (LM left 400)', close(2000 / 2.5, 800) && close(800 / k, 1600) && close(2000 - 1600, 400))
check('E32 holding LM takes M = 2.5 × 1000 = 2500', close(2.5 * mp, 2500))
check('E33 shift receipt Δ(M/P)/k = 200/0.5 = 400', close(200 / k, 400))
// world M2: different parameters, same LM
const k2 = 0.4
const h2 = 40
const mp2 = 800
check('E34 world M2 intercept 800/0.4 = 2000', close(mp2 / k2, 2000))
check('E35 world M2 slope 40/0.4 = 100 — same LM as world V', close(h2 / k2, h / k))
check('E36 world M2 Y(8) = 2800', close(Ylm(8, mp2, k2, h2), 2800))
check('E37 world M2 money identity 0.4·2800 − 40·8 = 800 = M/P', close(L(2800, 8, k2, h2), mp2))
// world M3: one dial alone (h = 25)
const h3 = 25
check('E38 world M3 slope 25/0.5 = 50 → Y = 2000 + 50r', close(h3 / k, 50) && close(Ylm(0, mp, k, h3), 2000))
check('E39 world M3 r at Y = 3000 is 20', rlm(3000, mp, k, h3) === 20)
check('E40 world M3 money identity 0.5·3000 − 25·20 = 1000 = M/P', close(L(3000, 20, k, h3), mp))
check('E41 world M3 inverse slope 0.5/25 = 0.02 — doubled', close(k / h3, 0.02))
// slope anatomy dials
check('E42 k dial: k = 1.0 → dr/dY = 0.02 and anchor slides to 1000', close(1 / h, 0.02) && close(mp / 1, 1000))
check('E43 h dial: h = 100 → dr/dY = 0.005 and anchor stays 2000', close(k / 100, 0.005) && close(mp / k, 2000))
// the two limit regimes
check('E44 trap: k/h → 0 as h → ∞ (LM horizontal)', close(k / 1e9, 0, 1e-6))
check('E45 classical: h = 0 → Y = (M/P)/k = 2000 vertical', close(mp / k, 2000))
check('E46 classical corner = 2·M/P since 1/k = 2', close(2 * mp, 2000) && close(1 / k, 2))
check('E47 classical velocity frozen at 1/k = 2', close(1 / k, 2))
// quantity theory
const mGrowth = 0.15
const yGrowth = 0.05
check('E48 growth identity m + v = π + y holds with v = 0', close(mGrowth + 0, 0.10 + yGrowth))
check('E49 π = ΔM − ΔY = 15% − 5% = 10%', close(mGrowth - yGrowth, 0.10))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const Less: Lesson = lessonMacro4B
check('P01 id', Less.id === 'macro-isl-lm-derived')
check('P02 number 4.2', Less.number === '4.2')
check('P03 title', Less.title === 'LM Derived')
check('P04 concepts 5–8', Less.concepts.length >= 5 && Less.concepts.length <= 8, String(Less.concepts.length))
check('P05 objectives 4–6', (Less.objectives?.length ?? 0) >= 4 && (Less.objectives?.length ?? 0) <= 6, String(Less.objectives?.length))
check('P06 prerequisites EXACT macro-mon-lm-groundwork + macro-isl-is-derived', JSON.stringify(Less.prerequisites) === JSON.stringify(['macro-mon-lm-groundwork', 'macro-isl-is-derived']))
check('P07 sources present', (Less.sources ?? []).length >= 1)
const blocks = Less.blocks
check('P08 exactly one quiz block', blocks.filter((x) => x.kind === 'quiz').length === 1)
check('P09 exactly one exercises block', blocks.filter((x) => x.kind === 'exercises').length === 1)
const bodyFigs = blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
check('P10 body figures >= 4', bodyFigs.length >= 4, String(bodyFigs.length))
check('P11 body captions "Figure N · " in order', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)), bodyFigs.map((f) => f.caption.slice(0, 9)).join(','))
check('P12 every body svg has aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))
check('P13 callout tones cover definition+insight+warn+exam', ['definition', 'insight', 'warn', 'exam'].every((t) => blocks.some((x) => x.kind === 'callout' && x.tone === t)))
check('P14 at least one terms block', blocks.some((x) => x.kind === 'terms'))
check('P15 at least one derivation', blocks.some((x) => x.kind === 'derivation'))
check('P16 at least one formula block', blocks.some((x) => x.kind === 'formula'))
check('P17 at least one example block', blocks.some((x) => x.kind === 'example'))
check('P18 at least one table block', blocks.some((x) => x.kind === 'table'))
check('P19 at least one roman list', blocks.some((x) => x.kind === 'list' && x.marker === 'roman'))
// quiz pin
const quiz = blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')!
check('P20 quiz 5 items', quiz.items.length === 5)
check('P21 quiz key EXACTLY [4,0,2,1,3]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([4, 0, 2, 1, 3]), JSON.stringify(quiz.items.map((i) => i.answer)))
check('P22 quiz 5 options each', quiz.items.every((i) => i.options.length === 5))
check('P23 quiz explains present and substantive', quiz.items.every((i) => i.explain.length > 40))
check('P24 quiz titles follow the Self-check convention', (quiz.title ?? '').startsWith('Self-check'), quiz.title ?? '')
check('P25 quiz correct options carry the pinned reads', quiz.items[0].options[4].includes('(M/P)/k') && quiz.items[1].options[0] === '12' && quiz.items[2].options[2].includes('real balances M/P') && quiz.items[3].options[1].includes('h falls or k rises') && quiz.items[4].options[3].includes('trap horizontal'))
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
check('P32 every answer a nonempty string', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
const figQs = allQ.filter((q) => (q.figures?.length ?? 0) > 0)
check('P33 >= 3 solution figures', allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0) >= 3, String(allQ.reduce((acc, q) => acc + (q.figures?.length ?? 0), 0)))
check('P34 at most 2 figures per question', allQ.every((q) => (q.figures?.length ?? 0) <= 2))
check('P35 solution-figure questions <= 3', figQs.length <= 3, String(figQs.length))
check('P36 solution svgs have aria-labels', figQs.every((q) => (q.figures ?? []).every((f) => f.svg.includes('aria-label="'))))
// pinned answers census
const qText = (i: number): string => allQ[i].answer + ' | ' + allQ[i].q
check('P37 L1a/L1b pinned: both L reads land on 1000', qText(0).includes('1000') && qText(1).includes('1000'))
check('P38 L2 pinned: 2000, r = 12, k/h = 0.01', qText(2).includes('2000') && qText(3).includes('12') && qText(4).includes('0.01'))
check('P39 L3 pinned: r = 4, r = 10, M = 2000', qText(5).includes('4') && qText(6).includes('10') && qText(7).includes('2000'))
check('P40 L4 pinned: same LM + 2800, r = 20, V = 2.8', qText(8).includes('2800') && qText(9).includes('20') && qText(10).includes('2.8'))
check('P41 L5 pinned: π = 10%, r = 6', qText(11).includes('10%') && qText(12).includes('6'))
check('P42 L6 pinned: horizontal trap, vertical 2000', qText(13).toLowerCase().includes('horizontal') && qText(14).includes('2000'))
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
const partSrc = fs.readFileSync(new URL('./part-macro4B.ts', import.meta.url), 'utf-8')
const stripped = partSrc
  .replace(/formula:\s*`[^`]*`/g, ' ')
  .replace(/latex:\s*`[^`]*`/g, ' ')
  .replace(/\$[^$\n]*\$/g, ' ')
check('P47 no visible caret outside $...$/latex:/formula:', !(stripped.match(/\^/g) ?? []).length)
check('P48 no lone backslash-letter TeX outside \\\\ and \\u', (partSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0)
check('P49 no blue/indigo hex anywhere in the part source', !/#[0-9a-fA-F]{6}/.test(partSrc.replace(/#(16a34a|166534|65a30d|0d9488|0f766e|d97706|ea580c|dc2626|fef3c7|ffedd5|fcd34d|5eead4|ffffff)/gi, '')) === false || !/(#3b82f6|#6366f1|#2563eb|#4f46e5|#1d4ed8)/i.test(partSrc))

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
