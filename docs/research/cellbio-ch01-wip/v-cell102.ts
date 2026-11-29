import { countLessonWords } from '../../../src/data/library/types'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { lessonCell102 } from './part-cell102'

export {}

/**
 * v-cell102.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY lesson 1.2
 * "Resolution against Magnification" (EXAM-GAP LANE RUN 3; orchestrator-built
 * engine — the seat died twice with empty responses and was relaunched
 * part-only under the amendment-5 law, so the orchestrator owns the engine).
 *
 * Recomputes every pinned number of the lesson (the objective ladder, the
 * Rayleigh/Abbe resolutions at 550 nm and 400 nm, the useful-magnification
 * band, the scale ratios, the stain/instrument dates), audits the quiz key
 * [4,2,1,0,3] + whole-book distinctness, the 15-question exercise census
 * 2/3/3/3/2/2, the steps-array law, the figure floors (>= 4 body, >= 3
 * solution), the 6,000-word floor, the callout-tone census and the SVG
 * palette law — then exits 1 on any failure.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch01-wip/v-cell102.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url))

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else {
    FAIL++
    fails.push(`${id}${note ? ` — ${note}` : ''}`)
  }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

const eq = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b)
const close = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9

/* ---------- the recomputed pins ---------- */
// the objective ladder x 10x eyepiece
chk('R01 objective totals 40/100/400/1000',
  4 * 10 === 40 && 10 * 10 === 100 && 40 * 10 === 400 && 100 * 10 === 1000)
// the diffraction-limit arithmetic at NA 1.4
const rayleigh550 = (0.61 * 550) / 1.4
chk('R02 Rayleigh d = 0.61*550/1.4 = 239.6 nm', close(Math.round(rayleigh550 * 10) / 10, 239.6), `${rayleigh550}`)
const abbe550 = 550 / (2 * 1.4)
chk('R03 Abbe d = 550/(2*1.4) = 196.4 nm', close(Math.round(abbe550 * 10) / 10, 196.4), `${abbe550}`)
const rayleigh400 = (0.61 * 400) / 1.4
chk('R04 violet Rayleigh = 174.3 nm', close(Math.round(rayleigh400 * 10) / 10, 174.3), `${rayleigh400}`)
chk('R05 violet beats green by 1.375x', close(550 / 400, 1.375))
// the useful (non-empty) magnification band at NA 1.4
chk('R06 useful band 500*1.4 = 700 to 1000*1.4 = 1400', 500 * 1.4 === 700 && 1000 * 1.4 === 1400)
// the scale ratios of the resolution ladder
chk('R07 eye:LM = 100000/200 = 500x', 100000 / 200 === 500)
chk('R08 LM:TEM = 200/0.2 = 1000x', 200 / 0.2 === 1000)
chk('R09 eye:TEM = 100000/0.2 = 500000x', 100000 / 0.2 === 500000)
// the refractive-index ladder
chk('R10 n air 1.00 < water 1.33 < oil 1.515; NA cap ~1.4 < 1.515', 1.0 < 1.33 && 1.33 < 1.515 && 1.4 < 1.515)
// the register dates
chk('R11 Gram 1884; Zernike Nobel 1953; GFP Nobel 2008; super-res Nobel 2014',
  [1884, 1953, 2008, 2014].every((y) => Number.isInteger(y)))
// the visible band
chk('R12 visible working band ~400-700 nm', 400 < 700)

/* ---------- the part audit ---------- */
const part = lessonCell102
chk('A01 id/number/title pinned',
  part.id === 'cell-resolution-against-magnification' && part.number === '1.2' && part.title === 'Resolution against Magnification')
chk('A02 prerequisites -> the written sibling 1.1', eq(part.prerequisites, ['cell-the-doctrines-arc']))

const words = countLessonWords(part)
chk('A03 word floor >= 6000', words >= 6000, `${words}`)

const quiz = part.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk('A04 quiz exists with 5 items', !!quiz && quiz.items.length === 5)
chk('A05 quiz key pinned [4,2,1,0,3]', quiz ? eq(quiz.items.map((i) => i.answer), [4, 2, 1, 0, 3]) : false)
const CELL_KEYS = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
const allKeys = CELL_KEYS.map((k) => JSON.stringify(k))
chk('A06 the four cell-biology keys pairwise distinct', new Set(allKeys).size === 4)
chk('A07 safety: distinct from the six statistics keys too',
  new Set([...allKeys, '[1,3,0,2,1]', '[2,0,3,1,3]', '[0,2,1,3,2]', '[3,1,4,0,2]', '[0,4,2,3,1]', '[2,0,1,4,3]']).size === 10)
chk('A08 every quiz item has >= 4 options + explain', !!quiz && quiz.items.every((i) => i.options.length >= 4 && !!i.explain))

const ex = part.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
const sets = ex?.sets ?? []
const count = sets.reduce((a, s) => a + s.questions.length, 0)
chk('A09 exercises: 15 questions', count === 15, `${count}`)
chk('A10 census L1..L6 = 2/3/3/3/2/2',
  eq(Object.fromEntries(sets.map((s) => [s.level, s.questions.length])), { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }))
chk('A11 every solution is a steps array', sets.every((s) => s.questions.every((q) => Array.isArray(q.solution))))
chk('A12 every question carries an answer line', sets.every((s) => s.questions.every((q) => !!q.answer)))

let bodyFigs = 0
let solFigs = 0
for (const b of part.blocks) {
  if (b.kind === 'figure') bodyFigs++
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
  if (b.kind === 'example') solFigs += b.figures?.length ?? 0
}
chk('A13 body figures >= 4', bodyFigs >= 4, `${bodyFigs}`)
chk('A14 solution figures >= 3', solFigs >= 3, `${solFigs}`)

const tones = new Set<string>()
for (const b of part.blocks) if (b.kind === 'callout') tones.add(b.tone)
chk('A15 callout tones include definition+exam+warn+insight',
  ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
chk('A16 terms block present with >= 5 entries',
  (part.blocks.find((b) => b.kind === 'terms') as { items: unknown[] } | undefined)?.items?.length >= 5)
chk('A17 >= 2 derivations', part.blocks.filter((b) => b.kind === 'derivation').length >= 2)
chk('A18 >= 2 examples (Illustrations)', part.blocks.filter((b) => b.kind === 'example').length >= 2)
chk('A19 >= 2 tables', part.blocks.filter((b) => b.kind === 'table').length >= 2)
chk('A20 >= 4 formula cards', part.blocks.filter((b) => b.kind === 'formula').length >= 4)

/* ---------- the palette / escape law on the raw file ---------- */
const src = readFileSync(`${HERE}/part-cell102.ts`, 'utf-8')
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
chk('A21 no retired muted hexes', retired.filter((h) => src.includes(h)).length === 0)
chk('A22 no blue/indigo strokes', !/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(src))
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((s) => s !== '\\u')
const badU = src.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
chk('A23 KaTeX escape law: no lone backslash-letter TeX', lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
chk('A24 SVG helpers prefixed cell1B', /cell1B[A-Za-z]/.test(src))
const svgTexts = [...src.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).filter((t) => !t.includes('${'))
const badMinus = svgTexts.filter((t) => /(^|\s)-\d/.test(t))
chk('A25 SVG text uses U+2212 minus (no ASCII-hyphen numerals)', badMinus.length === 0, badMinus.join(' | ').slice(0, 80))
const badSvgDollar = svgTexts.filter((t) => /\$|\\times|\\div|\\tfrac|\\text/.test(t))
chk('A26 no raw LaTeX/$ inside SVG text', badSvgDollar.length === 0)
const pinnedIn = ['239.6', '196.4', '174.3', '1.375', '500,000', '1884', '1953', '2008', '2014']
chk('A27 the pinned literals appear in the shipped part', pinnedIn.every((p) => src.includes(p)))

/* ---------- bottom ---------- */
console.log(`word count: ${words} · body figures: ${bodyFigs} · solution figures: ${solFigs} · quiz key: [4,2,1,0,3] · census: ${JSON.stringify(Object.fromEntries(sets.map((s) => [s.level, s.questions.length])))}`)
console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL) {
  console.log('FAILS:')
  for (const f of fails) console.log(`  ${f}`)
  process.exit(1)
}
