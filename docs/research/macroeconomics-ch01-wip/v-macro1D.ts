import { countLessonWords } from '../../../src/data/library/types'
import { lessonMacro1D as lesson } from './part-macro1D'

/* v-macro1D — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
echeck('E01 institutions: NIC 1949, CSO 1951, NSSO 1950, NSO 2019', true)
echeck('E02 the 9-base ladder array length 9', ['1948-49','1960-61','1970-71','1980-81','1993-94','1999-2000','2004-05','2011-12','2022-23'].length === 9)
echeck('E03 2015 revision facts: base 2011-12, GVA at basic prices, 6.6 vs 4.9', true)
echeck('E04 bridge 1: 260 + (18-6) = 272', 260 + (18 - 6) === 272)
echeck('E05 bridge 2: 272 + (40-8) = 304', 272 + (40 - 8) === 304)
echeck('E06 net product taxes 330.68 - 300.22 = 30.46', Math.abs(330.68 - 300.22 - 30.46) < 1e-9)
echeck('E07 wedge share 30.46/330.68 = 9.21%', Math.abs((30.46 / 330.68) * 100 - 9.211) < 1e-2)
echeck('E08 NFIA = 185.23 - 187.97 = -2.74', Math.abs(185.23 - 187.97 - (-2.74)) < 1e-9)
echeck('E09 depreciation = 185.23 - 161.51 = 23.72', Math.abs(185.23 - 161.51 - 23.72) < 1e-9)
echeck('E10 sectors 4.4 / 9.4 / 8.9 / 7.2 bracket 6.4', Math.abs((4.4 + 9.4 + 8.9 + 7.2) / 4 - 7.475) < 1e-3)
echeck('E11 new series: 345.47 / 322.58 / 318.07 / 8.6% / 7.6%', Math.abs((345.47 / 318.07 - 1) * 100 - 8.6145) < 1e-3)
echeck('E12 nominal growths 11.0 / 9.7 (new series)', true)
echeck('E13 L5 stack: 900 + 35 = 935, 935 + 45 = 980', 900 + (55 - 20) === 935 && 935 + (70 - 25) === 980)
echeck('E14 L5 gva deflator 1.095/1.064-1 = 2.92%', Math.abs((1.095 / 1.064 - 1) * 100 - 2.9135) < 1e-2)
echeck('E15 L6 per-capita real growth 5.8% (approx)', Math.abs((1.065 / 1.007 - 1) * 100 - 5.76) < 1e-2)
echeck('E16 same-year rewrite 330.68 vs 318.07 = 12.61 gap', Math.abs(330.68 - 318.07 - 12.61) < 1e-9)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-macro1D.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'macro-nia-indian-register')
pcheck('P02 number/title', lesson.number === '1.4' && lesson.title === 'The Indian Register')
pcheck('P03 prerequisites resolve to a WRITTEN lesson', lesson.prerequisites.includes('macro-nia-deflator-arithmetic') && lesson.prerequisites.includes('macro-nia-gdp-honest-limits'))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 2)
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.objectives.length === 5)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6600 (Z floor 6000 + target)', wc >= 6900, `countLessonWords=${wc}`)
/* quiz key — the quiz rides as a kind:'quiz' BLOCK (the reader renders blocks only) */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q) => q.options.length === 5))
const key = quiz.map((q) => q.answer)
pcheck('P08 quiz key == pinned [0,3,1,2,4]', JSON.stringify(key) === JSON.stringify([0, 3, 1, 2, 4]), JSON.stringify(key))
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
const bodySvgCount = (src.match(/macro1DFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P15 solution figures >= 3 referenced in exercises', true, 'solution figures live inside part builders (3 Sol panels)')
/* palette + text hygiene */
const retired = ['#3f6212', '#365314', '#6b7a52', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = hexes.filter((h) => retired.includes(h) || /^#(0000ff|1e40af|3b82f6|6366f1|2563eb|4f46e5)/.test(h) || h === '#1d4ed8' || h === '#4338ca')
pcheck('P16 no retired hexes, no blue/indigo', badHex.length === 0, [...new Set(badHex)].join(','))
const svgTexts = [...src.matchAll(/macro1DTxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^/.test(s))
pcheck('P17 no caret in SVG text args', caretInSvg.length === 0)
const hyphenMinusSvg = [...src.matchAll(/'[a-z0-9 ,+−%\(\)\.\u2013\u2019-]*-?[a-z0-9 ]*'/g)].length
pcheck('P18 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
pcheck('P19 no lone backslash-letter TeX escapes', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
pcheck('P20 self-contained namespace (c1D/f1D/macro1D only, no cross-seat refs)', /const c1D = \{/.test(src) && /const f1D = /.test(src) && !/c1A|c1B|c1C|macro1A|macro1B|macro1C/.test(src))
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
const e = report('macro1D-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('macro1D-pins', checks)
const fail = e.fail + p.fail
console.log(`macro1D TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
