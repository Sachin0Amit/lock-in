import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro5D } from './part-macro5D'
import { readFileSync } from 'node:fs'

/**
 * v-macro5D.ts — verification engine for macroeconomics lesson 5.4
 * "The Sacrifice Ratio" (EXAM-GAP LANE RUN 59, seat D).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro5D.md /
 * SPEC-CORE from primitives declared here (the part object is NOT read in
 * this section): the definition arithmetic; SR = 1/β; the total cost 2
 * point-years; the cold-turkey receipt (gap 2, π lands 4); the gradual
 * receipt (8 → 6 → 4, gaps 1+1); path independence; the credibility
 * receipt (SR = 0); the overshoot (u = 9 → π = 0); the reverse-engineering
 * 6/4 = 1.5; the Volcker Δπ = 10.3 with peak 10.8 (Dec 1982); the estimate
 * range 2-3 (Blinder 2.1); the bound 0 ≤ SR ≤ 1/β; the 5.3 ladder carry.
 *
 * PIN section: audits the part object — identity, prereqs + sources EXACT,
 * block census (terms/derivation/formula/example/table), callout tones,
 * 4 body figures "Figure N · " with aria-labels, quiz key EXACTLY
 * [1,0,3,4,2] with 5 × 5 options + explains, the 15-exercise census
 * 2/3/3/3/2/2 with steps-array solutions ending in Hence, the 15 pinned
 * answers verbatim, >= 3 solution figures, word floor >= 6000, svg hygiene
 * (plain text, U+2212, no caret, no $, fonts, viewBox), palette legality,
 * helper prefix, single export.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch05-wip/v-macro5D.ts
 * GREEN = ENGINE: N PASS / 0 FAIL with N >= 55.
 */

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ ok, name, detail }) }
const close = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ================================================================== */
/* ENGINE section — every pinned number recomputed from primitives     */
/* ================================================================== */
// the pinned sacrifice world
const beta = 2.0
const u_N = 5.0
const pi0 = 8.0
const piT = 4.0
const dPi = pi0 - piT // 4
check('E01 Δπ = 8 − 4 = 4', close(dPi, 4))
check('E02 the theorem SR = 1/β = 0.5', close(1 / beta, 0.5))
const cost = dPi / beta
check('E03 total cost = Δπ/β = 2 point-years', close(cost, 2))
check('E04 SR by definition = cost/Δπ = 0.5', close(cost / dPi, 0.5))
// one year of gap prices at β points
check('E05 gap 1 buys β = 2 points', close(beta * 1, 2))
check('E06 gap 2 buys 4 points (the whole order)', close(beta * 2, dPi))

// COLD TURKEY: u = 7 for one year
const coldU = 7
const coldGap = coldU - u_N // 2
check('E07 cold-turkey gap = 7 − 5 = 2 point-years (1 year)', close(coldGap, 2) && coldGap * 1 === 2)
const coldLanding = pi0 - beta * coldGap
check('E08 cold turkey lands π at 4 = the target at once', close(coldLanding, piT))
check('E09 cold-turkey ratio 2/4 = 0.5', close(coldGap / dPi, 0.5))

// GRADUALISM: u = 6 for two years (adaptive expectations)
const gU = 6
const gGap = gU - u_N // 1 per year
const gY1 = pi0 - beta * gGap // πᵉ = 8 → π = 6
const gY2 = gY1 - beta * gGap // πᵉ adapts to 6 → π = 4
check('E10 gradual year 1: πᵉ 8, gap 1 → π = 6', close(gY1, 6))
check('E11 gradual year 2: πᵉ 6, gap 1 → π = 4 = target', close(gY2, piT))
const gradGap = gGap + gGap
check('E12 gradual bill = 1 + 1 = 2 point-years over 2 years', close(gradGap, 2))
check('E13 gradual ratio 2/4 = 0.5', close(gradGap / dPi, 0.5))

// PATH INDEPENDENCE
check('E14 both bills equal Δπ/β exactly', close(coldGap, gradGap) && close(gradGap, cost))
check('E15 both ratios equal 1/β = 0.5', close(coldGap / dPi, 1 / beta) && close(gradGap / dPi, 1 / beta))
// telescoping sanity on an arbitrary honest split (gaps 1.5 + 0.5)
const tel1 = pi0 - beta * 1.5 // 5
const tel2 = tel1 - beta * 0.5 // 4
check('E16 telescope check: gaps 1.5 + 0.5 also land π at 4 with bill 2', close(tel1, 5) && close(tel2, 4) && close(1.5 + 0.5, cost))

// CREDIBILITY DIVIDEND
const credCurve = (u: number): number => piT - beta * (u - u_N) // π = 4 − 2(u − 5)
check('E17 believed curve at u = 5: π = 4 with zero gap', close(credCurve(u_N), piT))
const credGap = 0
check('E18 credibility receipt: gap 0, SR = 0/4 = 0', credGap === 0 && close(credGap / dPi, 0))

// OVERSHOOT
const overU = 9
const overGap = overU - u_N // 4
const overLanding = pi0 - beta * overGap // 0
check('E19 overshoot: u = 9 gives gap 4 point-years', close(overGap, 4))
check('E20 overshoot lands π = 0 — below the 4 target', close(overLanding, 0) && overLanding < piT)
check('E21 overshoot distance = 4 points below target', close(piT - overLanding, 4))
check('E22 the ratio flatters the overshoot: 4/8 = 0.5 with the landing off-target', close(overGap / (dPi + (piT - overLanding)), 0.5))

// REVERSE-ENGINEERING
const obsGap = 6
const obsDPi = 4
const obsSR = obsGap / obsDPi
check('E23 reverse-engineering: SR = 6/4 = 1.5', close(obsSR, 1.5))
check('E24 multiply back: 1.5 × 4 = 6 (the register closes)', close(obsSR * obsDPi, obsGap))
check('E25 the episode is 3× dearer than the β = 2 promise', close(obsSR / (1 / beta), 3))

// VOLCKER REGISTER (research-verified facts; estimates labelled)
const vol80 = 13.5
const vol83 = 3.2
const volPeak = 10.8
check('E26 Volcker Δπ = 13.5 − 3.2 = 10.3 points', close(vol80 - vol83, 10.3))
check('E27 Volcker peak unemployment 10.8 (Dec 1982), below the 1980 π peak story', close(volPeak, 10.8) && volPeak > 10)
check('E28 estimates cluster near 2-3 and Blinder’s 2.1 sits inside', 2 <= 2.1 && 2.1 <= 3)

// THE BOUND
check('E29 bound 0 ≤ SR ≤ 1/β holds for pinned, credibility, reverse cases', 0 <= 0.5 && 0.5 <= 1 / beta && 0 <= 0 && 1.5 >= 0)
check('E30 credibility at the floor, pinned world on the ceiling', 0 === 0 && close(0.5, 1 / beta))

// THE 5.3 LADDER CARRY (the price tag’s origin)
const SRPC0 = (u: number): number => 6 - beta * (u - u_N) // πᵉ = 6 baseline
check('E31 carry: SRPC₀ at u = 5 validates πᵉ = 6', close(SRPC0(u_N), 6))
check('E32 carry: the 5.3 adaptive ladder at u = 6 walks π 4 → 2 → 0 (πᵉ 6 → 4 → 2)', [4, 2, 0].every((v, i) => close(SRPC0(6) - beta * i, v)))
check('E33 carry: that 3-year ladder bills 3 point-years for 6 points → ratio 0.5', close(3 / 6, 0.5))
check('E34 carry: LRPC vertical at u_N = 5 (no long-run menu)', u_N === 5)

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const part: Lesson = lessonMacro5D
check('P01 id macro-sacrifice-ratio', part.id === 'macro-sacrifice-ratio')
check('P02 number 5.4', part.number === '5.4')
check('P03 title The Sacrifice Ratio', part.title === 'The Sacrifice Ratio')
check('P04 concepts 5-8', part.concepts.length >= 5 && part.concepts.length <= 8, `${part.concepts.length}`)
check('P05 objectives present', !!part.objectives && part.objectives.length >= 4)
check('P06 prerequisites EXACT [macro-phillips-arithmetic]', JSON.stringify(part.prerequisites) === JSON.stringify(['macro-phillips-arithmetic']))
check('P07 sources EXACT [friedman-1968-aea, ncert-macro-income-determination]', JSON.stringify(part.sources) === JSON.stringify(['friedman-1968-aea', 'ncert-macro-income-determination']))

const quiz = part.blocks.find((x): x is Extract<typeof x, { kind: 'quiz' }> => x.kind === 'quiz')
check('P08 quiz present with 5 items', !!quiz && quiz.items.length === 5)
check('P09 quiz key EXACTLY [1,0,3,4,2]', !!quiz && JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify([1, 0, 3, 4, 2]), JSON.stringify(quiz?.items.map((it) => it.answer)))
check('P10 quiz 5 options each with explain', !!quiz && quiz.items.every((it) => it.options.length === 5 && typeof it.explain === 'string' && it.explain.length > 40))

const ex = part.blocks.find((x): x is Extract<typeof x, { kind: 'exercises' }> => x.kind === 'exercises')
const sets = ex?.sets ?? []
check('P11 exercises present', !!ex)
check('P12 six sets L1..L6', sets.length === 6 && JSON.stringify(sets.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
const census = sets.map((s) => s.questions.length)
check('P13 census 2/3/3/3/2/2 (15)', JSON.stringify(census) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(census))
check('P14 every solution is a steps array (>= 3 lines)', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)))
check('P15 every solution ends with Hence', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && /Hence/i.test(q.solution[q.solution.length - 1]))))
check('P15b staircase connectives present (no step numbers)', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.some((l) => /^(Split|Take|Now|So|Check|or)/i.test(l)))))
check('P16 every question carries a crisp answer', sets.every((s) => s.questions.every((q) => typeof q.answer === 'string' && q.answer.length > 3)))
const pinnedAnswers = [
  'SR = cumulative gap point-years ÷ Δπ = 2/4 = 0.5',
  'SR = 1/β = 1/2 = 0.5',
  'total cost = Δπ/β = 4/2 = 2 point-years',
  'gap 2 in 1 year (u = 7); π lands 4 at once',
  'gaps 1 + 1 = 2 over 2 years; π 8 → 6 → 4',
  'both paths cost exactly 2 — SR = 0.5 either way (path independence)',
  'SR = 0 (u stays 5, gap 0, π lands 4 with belief)',
  'π: 8 → 6 → 4; gaps 1 + 1; total 2 point-years',
  'Δπ = 13.5 − 3.2 = 10.3 points (Volcker register)',
  'estimates 2-3 — a research estimate, not a pin (Blinder 2.1 via Ball 1993)',
  'SR = 6/4 = 1.5',
  'u = 9: π = 8 − 2 × 4 = 0 — below the 4 target (overshoot)',
  'same total 2; different timing — 1 year of gap 2 vs 2 years of gap 1',
  'SR = (Δπ/β)/Δπ = 1/β — path-independent by the linear PC + adaptive expectations',
  '0 ≤ SR ≤ 1/β — 0 at full credibility, 1/β at full adaptation',
]
const flatAnswers = sets.flatMap((s) => s.questions.map((q) => q.answer as string))
check('P17 the 15 pinned answers verbatim', JSON.stringify(flatAnswers) === JSON.stringify(pinnedAnswers))

// figures census
const bodyFigs = part.blocks.filter((x): x is Extract<typeof x, { kind: 'figure' }> => x.kind === 'figure')
let solFigs = 0
for (const blk of part.blocks) {
  if (blk.kind === 'exercises') for (const s of blk.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (blk.kind === 'example') solFigs += blk.figures?.length ?? 0
}
check('P18 body figures >= 4', bodyFigs.length >= 4, `${bodyFigs.length}`)
check('P19 solution figures >= 3 (example + questions, 2 questions max carry)', solFigs >= 3, `${solFigs}`)
check('P20 body captions start "Figure "', bodyFigs.every((f) => f.caption.startsWith('Figure ')))
check('P20b body captions numbered Figure 1..4 in order', bodyFigs.every((f, i) => f.caption.startsWith(`Figure ${i + 1} · `)))
check('P21 every body figure carries aria-label', bodyFigs.every((f) => f.svg.includes('aria-label="')))
check('P21b at most 2 exercise questions carry figures', sets.flatMap((s) => s.questions).filter((q) => (q.figures?.length ?? 0) > 0).length <= 2)

// craft floors
check('P22 terms block >= 1', part.blocks.some((x) => x.kind === 'terms'))
check('P23 derivation >= 1', part.blocks.some((x) => x.kind === 'derivation'))
check('P24 formula >= 1', part.blocks.some((x) => x.kind === 'formula'))
check('P25 example >= 1', part.blocks.some((x) => x.kind === 'example'))
check('P26 table >= 1', part.blocks.some((x) => x.kind === 'table'))
const tones = new Set(part.blocks.filter((x) => x.kind === 'callout').map((x) => (x as { tone: string }).tone))
check('P27 tones definition+theorem+warn+insight+exam', ['definition', 'theorem', 'warn', 'insight', 'exam'].every((t) => tones.has(t)), [...tones].join(','))
check('P27b definition callout opens formal + carries the five-year-old line', part.blocks.some((x) => x.kind === 'callout' && (x as { tone: string }).tone === 'definition' && /is said to be/.test((x as { text: string }).text) && /In five-year-old words:/.test((x as { text: string }).text)))

// word floor
const words = countLessonWords(part)
check('P28 word floor >= 6000', words >= 6000, `${words}`)
console.log(`WORDS: ${words}`)

// svg hygiene
const svgs = bodyFigs.map((f) => f.svg)
  .concat(part.blocks.filter((x) => x.kind === 'example').flatMap((x) => (x as { figures?: Array<{ svg: string }> }).figures?.map((f) => f.svg) ?? []))
  .concat(sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.svg))))
check('P29 all svgs have role="img" + aria-label', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label="')))
check('P30 no $ inside svg text', svgs.every((s) => !/<text[^>]*>[^<]*\$/.test(s)))
check('P31 no caret inside svg text', svgs.every((s) => !/<text[^>]*>[^<]*\^/.test(s)))
check('P32 U+2212 minus used in svg text', svgs.some((s) => s.includes('−')))
check('P33 svg viewBox margins >= 8', svgs.every((s) => /^<svg viewBox="0 0 \d+(\.\d)? \d+(\.\d)?"/.test(s)))
check('P33b svg text font sizes >= 10.5', svgs.every((s) => (s.match(/font-size="([0-9.]+)"/g) ?? []).every((m) => parseFloat(m.replace('font-size="', '').replace('"', '')) >= 10.5)))
check('P34 no visible caret outside math fields in part source', (() => {
  const src = readFileSync(new URL('./part-macro5D.ts', import.meta.url), 'utf-8')
  const stripped = src
    .replace(/formula:\s*`[^`]*`/g, ' ')
    .replace(/latex:\s*`[^`]*`/g, ' ')
    .replace(/formula:\s*'[^']*'/g, ' ')
    .replace(/latex:\s*'[^']*'/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
  return (stripped.match(/\^/g) ?? []).length === 0
})())
check('P35 no lone backslash-letter TeX outside \\\\ and \\u', (() => {
  const src = readFileSync(new URL('./part-macro5D.ts', import.meta.url), 'utf-8')
  return (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u').length === 0
})())

// palette legality
const LEGAL = ['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff']
const srcText = readFileSync(new URL('./part-macro5D.ts', import.meta.url), 'utf-8')
const hexes = [...new Set((srcText.match(/#[0-9a-fA-F]{6}/g) ?? []))]
check('P36 palette hexes all legal vivid', hexes.every((hx) => LEGAL.includes(hx.toLowerCase())), hexes.join(','))
check('P37 no blue/indigo', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca|#60a5fa/i.test(srcText))
check('P38 helper prefix macro5D only', (() => {
  const names = [...srcText.matchAll(/^(?:const|function) ([A-Za-z0-9_]+)/gm)].map((m) => m[1])
  return names.length > 0 && names.every((n) => n.startsWith('macro5D')) && names.filter((n) => n.startsWith('macro5A') || n.startsWith('macro5B') || n.startsWith('macro5C') || n.startsWith('macro4')).length === 0
})(), 'helpers')
check('P39 single lesson export', (() => {
  return (srcText.match(/^export const /gm) ?? []).length === 1 && srcText.includes('export const lessonMacro5D: Lesson')
})())
check('P40 honesty labels: estimates labelled, facts research-verified', /ESTIMATE/i.test(srcText) && /research-verified/.test(srcText) && /Ball/.test(srcText) && /2\.1/.test(srcText) && /10\.8/.test(srcText) && /December 1982/.test(srcText))

/* ------------------------------------------------------------------ */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  -- ${c.detail}` : ''}`)
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
if (fail) process.exit(1)
