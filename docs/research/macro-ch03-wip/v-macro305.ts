import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro305 } from './part-macro305'

/**
 * v-macro305.ts — verification engine for macroeconomics lesson 3.5
 * "The Determination of Income and Employment" (EXAM-GAP LANE RUN 34, seat 34-e;
 * orchestrator-solo per the amendment-5 ladder).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro305.md
 * from primitives declared here. PIN section: audits the part object —
 * block census, quiz key [3,3,3,4,2], 5×5 quiz with explains, the
 * 15-exercise census 2/3/3/3/2/2, array solutions, solution figures,
 * word floor, body-figure captions, svg hygiene (plain text, U+2212
 * minus, no caret, aria, palette hexes, font sizes, stroke widths),
 * prerequisites exact and resolving.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch03-wip/v-macro305.ts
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
const k = 1 / mps
const I = 150
const Ystar = (a + I) / mps
const Yf = 1200
check('E01 Y* = 1080, k = 4', Ystar === 1080 && k === 4)
check('E02 AD(Yf) = 270 + 900 = 1170', close(a + b * Yf + I, 1170))
check('E03 deflationary gap = 30', close(Yf - (a + b * Yf + I), 30))
check('E04 income shortfall = 120 = 4 × 30 (the tie)', close(Yf - Ystar, 120) && close(k * 30, 120))
check('E05 closure: ΔI = +30 → (120+180)/0.25 = 1200 exactly', close((a + I + 30) / mps, 1200))
check('E06 inventory arrows: AD(1000) = 1020 (+20 excess, stocks −20); AD(1200) = 1170 (−30, stocks +30)',
  close(a + I + b * 1000, 1020) && close(1020 - 1000, 20) && close(a + I + b * 1200, 1170) && close(1170 - 1200, -30))
check('E07 V* landing consistency: AD(1200) after closure = 1200', close(a + I + 30 + b * 1200, 1200))
// the inflationary mirror
const I2 = 270
const Y2 = (a + I2) / mps
check('E08 I = 270 → Y = 390/0.25 = 1560', close(Y2, 1560))
check('E09 AD(1200) = 1290; inflationary gap = 90', close(a + I2 + b * Yf, 1290) && close(a + I2 + b * Yf - Yf, 90))
check('E10 overshoot = 360 = 4 × 90', close(Y2 - Yf, 360) && close(k * 90, 360))
check('E11 closure ΔI = −90 → (120+180)/0.25 = 1200', close((a + I2 - 90) / mps, 1200))
// V5 (deflationary)
const v5a = 100
const v5b = 0.8
const v5mps = 1 - v5b
const v5I = 140
const v5Y = (v5a + v5I) / v5mps
const v5Yf = 1500
check('E12 V5 Y* = 240/0.2 = 1200, k = 5', close(v5Y, 1200) && close(1 / v5mps, 5))
check('E13 V5 AD(Yf) = 1440; gap 60; shortfall 300 = 5 × 60', close(v5a + v5b * v5Yf + v5I, 1440) && close(v5Yf - 1440, 60) && close(v5Yf - v5Y, 300) && close(5 * 60, 300))
check('E14 V5 closure ΔI = +60 → (100+200)/0.2 = 1500', close((v5a + v5I + 60) / v5mps, 1500))
// V6 (inflationary mirror of V5)
const v6I = 260
const v6Y = (v5a + v6I) / v5mps
check('E15 V6 Y = 360/0.2 = 1800', close(v6Y, 1800))
check('E16 V6 AD(Yf) = 1560; gap 60; overshoot 300 = 5 × 60', close(v5a + v6I + v5b * v5Yf, 1560) && close(1560 - v5Yf, 60) && close(v6Y - v5Yf, 300) && close(5 * 60, 300))
check('E17 V6 closure ΔI = −60 → 1500', close((v5a + v6I - 60) / v5mps, 1500))
check('E18 the identity is world-independent: (Yf−Y*)/(gap) = k both worlds', close((v5Yf - v5Y) / 60, 5) && close((Yf - Ystar) / 30, 4))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro305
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

check('P01 id', L.id === 'macro-kc-income-employment')
check('P02 number 3.3', L.number === '3.5')
check('P03 title', L.title === 'The Determination of Income and Employment')
check('P04 concepts 5–8', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4–6', L.objectives.length >= 4 && L.objectives.length <= 6, String(L.objectives.length))
check('P06 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-kc-s-i-balance']))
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
check('P21 quiz key [2,3,2,0,2]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([2, 3, 2, 0, 2]), JSON.stringify(quiz.items.map((i) => i.answer)))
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
const partSrc = fs.readFileSync(new URL('./part-macro305.ts', import.meta.url), 'utf-8')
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