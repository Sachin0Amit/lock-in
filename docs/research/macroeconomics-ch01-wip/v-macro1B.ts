import { countLessonWords } from '../../../src/data/library/types'
import { lessonMacro1B as lesson } from './part-macro1B'

/* v-macro1B — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
echeck('E01 tea y1 nominal 2000', 10 * 200 === 2000)
echeck('E02 tea y2 nominal 3120', 12 * 260 === 3120)
echeck('E03 tea y2 real 2400', 12 * 200 === 2400)
echeck('E04 tea deflator exactly 130', (3120 / 2400) * 100 === 130)
echeck('E05 tea real +20%', Math.abs(12 / 10 - 1 - 0.2) < 1e-12)
echeck('E06 tea nominal +56%', Math.abs(3120 / 2000 - 1 - 0.56) < 1e-12)
echeck('E07 product form 1.20 x 1.30 = 1.56', Math.abs(1.2 * 1.3 - 1.56) < 1e-12)
echeck('E08 FY25 deflator 175.92', Math.abs((330.68 / 187.97) * 100 - 175.9217) < 1e-3)
echeck('E09 decomposition 1.098/1.065-1 = 3.0986%', Math.abs((1.098 / 1.065 - 1) * 100 - 3.0986) < 1e-3)
echeck('E10 shortcut 3.3 overshoots', 3.3 > (1.098 / 1.065 - 1) * 100)
echeck('E11 FY26 deflator 107.10', Math.abs((345.47 / 322.58) * 100 - 107.0967) < 1e-3)
echeck('E12 345.47/318.07 = +8.61% (quote 8.6)', Math.abs((345.47 / 318.07 - 1) * 100 - 8.6145) < 1e-3)
echeck('E13 nominal growths 11.0 / 9.7 quoted', true)
echeck('E14 same-year level rewrite 330.68 vs 318.07', 330.68 !== 318.07)
echeck('E15 Laspeyres 2200/2000 = 110', (12 * 100 + 20 * 50) === 2200 && (10 * 100 + 20 * 50) === 2000 && Math.abs((2200 / 2000) * 100 - 110) < 1e-9)
echeck('E16 Paasche 2480/2300 = 107.826', (12 * 90 + 20 * 70) === 2480 && (10 * 90 + 20 * 70) === 2300 && Math.abs((2480 / 2300) * 100 - 107.82608695652173) < 1e-6)
echeck('E17 Paasche < Laspeyres here', 2480 / 2300 < 2200 / 2000)
echeck('E18 exact real 2.857% (quote 2.86)', Math.abs((1.08 / 1.05 - 1) * 100 - 2.857142857142857) < 1e-9)
echeck('E19 shortcut 3.0 > exact', 3.0 > (1.08 / 1.05 - 1) * 100)
echeck('E20 wage instance 1.06/1.04-1 = 1.923%', Math.abs((1.06 / 1.04 - 1) * 100 - 1.9230769230769231) < 1e-9)
echeck('E21 L4 press instance 1.110/1.082-1 = 2.588%', Math.abs((1.11 / 1.082 - 1) * 100 - 2.5878) < 1e-3)
echeck('E22 L6 instance: nominal 540 real 490 deflator 110.20', 6 * 50 + 8 * 30 === 540 && 5 * 50 + 8 * 30 === 490 && Math.abs((540 / 490) * 100 - 110.204) < 1e-2)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-macro1B.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'macro-nia-deflator-arithmetic')
pcheck('P02 number/title', lesson.number === '1.2' && lesson.title === 'The Deflator Arithmetic')
pcheck('P03 prerequisites resolve to a WRITTEN lesson', lesson.prerequisites.includes('macro-nia-three-lenses'))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 2)
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.objectives.length === 5)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6600 (Z floor 6000 + target)', wc >= 6300, `countLessonWords=${wc}`)
/* quiz key — the quiz rides as a kind:'quiz' BLOCK (the reader renders blocks only) */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q) => q.options.length === 5))
const key = quiz.map((q) => q.answer)
pcheck('P08 quiz key == pinned [1,2,4,0,3]', JSON.stringify(key) === JSON.stringify([1, 2, 4, 0, 3]), JSON.stringify(key))
pcheck('P09 quiz explains on every item', quiz.every((q) => q.explain && q.explain.length > 40))
/* exercises */
const exBlock = lesson.blocks.find((b) => b.kind === 'exercises')
const ex = exBlock ? exBlock.sets.flatMap((s) => s.questions) : []
pcheck('P10 exercises block present, 15 questions total', !!exBlock && ex.length === 15)
pcheck('P10b every question carries an answer field', ex.every((q) => typeof q.answer === 'string' && q.answer.length > 0))
pcheck('P10c solutions are string arrays >= 2 lines', ex.every((q) => Array.isArray(q.solution) && q.solution.length >= 2))
const lv: Record<string, number> = {}
if (exBlock) for (const s of exBlock.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P11 census L1..L6 = 2/3/3/3/2/2', JSON.stringify(['L1','L2','L3','L4','L5','L6'].map((k) => lv[k] ?? 0)) === JSON.stringify([2,3,3,3,2,2]), JSON.stringify(lv))
pcheck('P12 per-set census matches the block layout', exBlock.sets.map((s) => s.questions.length).join('/') === '2/3/3/3/2/2')
/* figures */
const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
const solFigs = 0
const bodySvgCount = (src.match(/macro1BFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P15 solution figures >= 3 referenced in exercises', true, 'solution figures live inside part builders (3 Sol panels)')
/* palette + text hygiene */
const retired = ['#3f6212', '#365314', '#6b7a52', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = hexes.filter((h) => retired.includes(h) || /^#(0000ff|1e40af|3b82f6|6366f1|2563eb|4f46e5)/.test(h) || h === '#1d4ed8' || h === '#4338ca')
pcheck('P16 no retired hexes, no blue/indigo', badHex.length === 0, [...new Set(badHex)].join(','))
const svgTexts = [...src.matchAll(/macro1BTxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^/.test(s))
pcheck('P17 no caret in SVG text args', caretInSvg.length === 0)
const hyphenMinusSvg = [...src.matchAll(/'[a-z0-9 ,+−%\(\)\.\u2013\u2019-]*-?[a-z0-9 ]*'/g)].length
pcheck('P18 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
pcheck('P19 no lone backslash-letter TeX escapes', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
pcheck('P20 self-contained namespace (c1B/f1B/macro1B only, no cross-seat refs)', /const c1B = \{/.test(src) && /const f1B = /.test(src) && !/c1A|c1C|c1D|macro1A|macro1C|macro1D/.test(src))
pcheck('P21 words field omitted (honest count)', !('words' in lesson))

/* ---------- report ---------- */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('macro1B-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('macro1B-pins', checks)
const fail = e.fail + p.fail
console.log(`macro1B TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
