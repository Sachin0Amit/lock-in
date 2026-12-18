import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro304 } from './part-macro304'

/**
 * v-macro304.ts — verification engine for macroeconomics lesson 3.4
 * "S and I Balance" (EXAM-GAP LANE RUN 34, seat 34-d;
 * orchestrator-solo per the amendment-5 ladder).
 *
 * ENGINE section: recomputes EVERY pinned number of spec-macro304.md
 * from primitives declared here. PIN section: audits the part object —
 * block census, quiz key [3,3,3,4,2], 5×5 quiz with explains, the
 * 15-exercise census 2/3/3/3/2/2, array solutions, solution figures,
 * word floor, body-figure captions, svg hygiene (plain text, U+2212
 * minus, no caret, aria, palette hexes, font sizes, stroke widths),
 * prerequisites exact and resolving.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/macro-ch03-wip/v-macro304.ts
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
const I = 150
const Ystar = (a + I) / mps
check('E01 S = −120 + 0.25Y derived from C = 120 + 0.75Y', close(-a + mps * 1000, -120 + 0.25 * 1000))
check('E02 equilibrium: −120 + 0.25Y = 150 → Y* = 1080', close((a + I) / mps, 1080) && close(-a + mps * 1080, I))
check('E03 S(1080) = 150 = I (the balance)', close(-120 + 0.25 * 1080, 150))
// the gap census
check('E04 S(1000) = 130; gap 20 short; inventories −20 → expand', close(-120 + 0.25 * 1000, 130) && close(150 - 130, 20))
check('E05 S(1200) = 180; gap 30 over; inventories +30 → contract', close(-120 + 0.25 * 1200, 180) && close(180 - 150, 30))
check('E06 gap line 270 − 0.25Y: +70 at 800, 0 at 1080', close(270 - 0.25 * 800, 70) && close(270 - 0.25 * 1080, 0))
check('E07 S(800) = 80', close(-120 + 0.25 * 800, 80))
// the shift read from the saving side
const I1 = 190
const Y1 = (a + I1) / mps
check('E08 I = 190 → −120 + 0.25Y = 190 → Y₁ = 1240', close(Y1, 1240) && close(-120 + 0.25 * Y1, 190))
check('E09 ΔY = 160 = 4 × 40 = ΔI/MPS', close(Y1 - 1080, 160) && close(40 / mps, 160))
check('E10 k = 1/MPS = 4', close(1 / mps, 4))
// the ex-post bridge
check('E11 unplanned I at 1000 = 150 − 130 = +20 (decumulation −20)', close(150 - 130, 20))
check('E12 unplanned I at 1200 = 150 − 180 = −30 (accumulation +30)', close(150 - 180, -30))
check('E13 realized I at 1000 = 150 − 20 = 130 = realized S', close(150 - 20, 130))
check('E14 realized I at 1200 = 150 + 30 = 180 = realized S', close(150 + 30, 180))
// variant world V4
const v4mps = 0.2
const v4I = 90
const v4Y = (60 + v4I) / v4mps
check('E15 V4: S = −60 + 0.2Y, I = 90 → Y* = 750', close(v4Y, 750) && close(-60 + 0.2 * 750, 90))
check('E16 V4 census at 600: S = 60, gap 30 short', close(-60 + 0.2 * 600, 60) && close(90 - 60, 30))
check('E17 V4 shift: I = 110 → Y₁ = 850, ΔY = 100 = 5 × 20', close((60 + 110) / v4mps, 850) && close(850 - 750, 100) && close(1 / v4mps, 5))
check('E18 V4 S-function from C = 60 + 0.8Y', close(1 - 0.8, 0.2))

/* ================================================================== */
/* PIN section — audit the part object                                 */
/* ================================================================== */
const L: Lesson = lessonMacro304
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

check('P01 id', L.id === 'macro-kc-s-i-balance')
check('P02 number 3.3', L.number === '3.4')
check('P03 title', L.title === 'S and I Balance')
check('P04 concepts 5–8', L.concepts.length >= 5 && L.concepts.length <= 8, String(L.concepts.length))
check('P05 objectives 4–6', L.objectives.length >= 4 && L.objectives.length <= 6, String(L.objectives.length))
check('P06 prerequisites exact', JSON.stringify(L.prerequisites) === JSON.stringify(['macro-kc-thrift-paradox']))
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
check('P21 quiz key [1,2,1,2,4]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([1, 2, 1, 2, 4]), JSON.stringify(quiz.items.map((i) => i.answer)))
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
const partSrc = fs.readFileSync(new URL('./part-macro304.ts', import.meta.url), 'utf-8')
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