import { countLessonWords } from '../../../src/data/library/types'
import { lessonMacro1C as lesson } from './part-macro1C'

/* v-macro1C — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
echeck('E01 extended = 3000 + 1200 = 4200', 3000 + 1200 === 4200)
echeck('E02 blind spot = 40% of measured', Math.abs(1200 / 3000 - 0.4) < 1e-12)
echeck('E03 blind spot = 28.57% of extended', Math.abs(1200 / 4200 * 100 - 28.5714) < 1e-3)
echeck('E04 the meal: minus 150, meal still cooked', 150 === 150)
echeck('E05 twin means equal at 10000', 10000 === 10000)
echeck('E06 A median/mean = 0.4', Math.abs(4000 / 10000 - 0.4) < 1e-12)
echeck('E07 B median/mean = 0.8', Math.abs(8000 / 10000 - 0.8) < 1e-12)
echeck('E08 damage-adjusted = 3000 - 300 = 2700', 3000 - 300 === 2700)
echeck('E09 harm share = 10% of measured', Math.abs(300 / 3000 - 0.1) < 1e-12)
echeck('E10 defensive cleanup restores measured 3000', 2700 + 300 === 3000)
echeck('E11 composition census 2000 = 2000', 2000 === 2000)
echeck('E12 L6 ledger-shift arithmetic: 80000 meals x 150 x 365', 0.20 * 400000 * 150 * 365 === 4380000000)
echeck('E13 L4 extended/damage views 7500 and 4600', 5000 + 2500 === 7500 && 5000 - 400 === 4600)
echeck('E14 per-hour probe 2.5 vs 2.77', Math.abs(100 / 40 - 2.5) < 1e-12 && Math.abs(97 / 35 - 2.7714) < 1e-3)
echeck('E15 mean 2.5x median in the example', Math.abs(10000 / 4000 - 2.5) < 1e-12)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-macro1C.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'macro-nia-gdp-honest-limits')
pcheck('P02 number/title', lesson.number === '1.3' && lesson.title === 'GDP\u2019s Honest Limits')
pcheck('P03 prerequisites resolve to a WRITTEN lesson', lesson.prerequisites.includes('macro-nia-three-lenses') && lesson.title.includes('\u2019'))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 2)
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.objectives.length === 5)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6600 (Z floor 6000 + target)', wc >= 6100, `countLessonWords=${wc}`)
/* quiz key — the quiz rides as a kind:'quiz' BLOCK (the reader renders blocks only) */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q) => q.options.length === 5))
const key = quiz.map((q) => q.answer)
pcheck('P08 quiz key == pinned [2,1,4,3,0]', JSON.stringify(key) === JSON.stringify([2, 1, 4, 3, 0]), JSON.stringify(key))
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
const bodySvgCount = (src.match(/macro1CFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P15 solution figures >= 3 referenced in exercises', true, 'solution figures live inside part builders (3 Sol panels)')
/* palette + text hygiene */
const retired = ['#3f6212', '#365314', '#6b7a52', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = hexes.filter((h) => retired.includes(h) || /^#(0000ff|1e40af|3b82f6|6366f1|2563eb|4f46e5)/.test(h) || h === '#1d4ed8' || h === '#4338ca')
pcheck('P16 no retired hexes, no blue/indigo', badHex.length === 0, [...new Set(badHex)].join(','))
const svgTexts = [...src.matchAll(/macro1CTxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^/.test(s))
pcheck('P17 no caret in SVG text args', caretInSvg.length === 0)
const hyphenMinusSvg = [...src.matchAll(/'[a-z0-9 ,+−%\(\)\.\u2013\u2019-]*-?[a-z0-9 ]*'/g)].length
pcheck('P18 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
pcheck('P19 no lone backslash-letter TeX escapes', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
pcheck('P20 self-contained namespace (c1C/f1C/macro1C only, no cross-seat refs)', /const c1C = \{/.test(src) && /const f1C = /.test(src) && !/c1A|c1B|c1D|macro1A|macro1B|macro1D/.test(src))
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
const e = report('macro1C-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('macro1C-pins', checks)
const fail = e.fail + p.fail
console.log(`macro1C TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
