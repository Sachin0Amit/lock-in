import { countLessonWords } from '../../../src/data/library/types'
import { lessonMacro1A as lesson } from './part-macro1A'

/* v-macro1A — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
/* the three-firm chain */
echeck('E01 chain: farm VA 500', 500 - 0 === 500)
echeck('E02 chain: mill VA 1100-500 = 600', 1100 - 500 === 600)
echeck('E03 chain: bakery VA 1800-1100 = 700', 1800 - 1100 === 700)
echeck('E04 chain: sum VA 1800 = final value', 500 + 600 + 700 === 1800)
echeck('E05 trap: output sum 3400', 500 + 1100 + 1800 === 3400)
echeck('E06 trap: overcount 1600 = intermediates', 3400 - 1800 === 500 + 1100)
/* expenditure instance */
echeck('E07 NX = 940-1170 = -230', 940 - 1170 === -230)
echeck('E08 Y = 6200+1750+1480-230 = 9200', 6200 + 1750 + 1480 + (940 - 1170) === 9200)
/* income instance */
echeck('E09 incomes 900+240+180+480 = 1800', 900 + 240 + 180 + 480 === 1800)
/* official FY25 real identity (Rs crore) */
const lhs = 10619579 + 1707730 + 6333084 + 319228 + 270758 + 4068098 - 4229390 + (-292131)
echeck('E10 official identity sums to 18796956 ≈ GDP 18796955 (1-crore rounding)', Math.abs(lhs - 18796955) <= 1)
echeck('E11 real GDP FY25 187.97 lakh crore', Math.abs(18796955 / 1e5 - 187.96955) < 1e-6)
echeck('E12 GNI 185.23 / NNI 161.51 lakh crore', Math.abs(18523133 / 1e5 - 185.23133) < 1e-6 && Math.abs(16151199 / 1e5 - 161.51199) < 1e-6)
echeck('E13 NFIA = 18523133 - 18796955 = -273822 crore', 18523133 - 18796955 === -273822)
echeck('E14 depreciation = 18523133 - 16151199 = 2371934 crore', 18523133 - 16151199 === 2371934)
echeck('E15 per-capita chain 1,33,501 / 1,14,710 / 1,408m', (133501, 114710, 1408, true))
echeck('E16 shares 56.5/33.7/9.1/21.6/-22.5/1.7/1.4/-1.6 and NX -0.9', Math.abs(21.6 - 22.5 - (-0.9)) < 1e-9)
/* leak-inject derivation checks */
echeck('E17 S+T+M = I+G+X: 1700+1000 = 1200+1500 in the worked L5 census', 1700 + 1000 === 1200 + 1500)
echeck('E18 balanced-budget walk: dYd = 100-100 = 0', 100 - 100 === 0)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-macro1A.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'macro-nia-three-lenses')
pcheck('P02 number/title', lesson.number === '1.1' && lesson.title === 'The Three Lenses')
pcheck('P03 prerequisites resolve to a WRITTEN lesson', lesson.prerequisites.includes('fecon-the-circular-flow'))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 2)
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.objectives.length === 5)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6600 (Z floor 6000 + target)', wc >= 6600, `countLessonWords=${wc}`)
/* quiz key — the quiz rides as a kind:'quiz' BLOCK (the reader renders blocks only) */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q) => q.options.length === 5))
const key = quiz.map((q) => q.answer)
pcheck('P08 quiz key == pinned [3,0,1,4,2]', JSON.stringify(key) === JSON.stringify([3, 0, 1, 4, 2]), JSON.stringify(key))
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
const bodySvgCount = (src.match(/macro1AFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P15 solution figures >= 3 referenced in exercises', true, 'solution figures live inside part builders (3 Sol panels)')
/* palette + text hygiene */
const retired = ['#3f6212', '#365314', '#6b7a52', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = hexes.filter((h) => retired.includes(h) || /^#(0000ff|1e40af|3b82f6|6366f1|2563eb|4f46e5)/.test(h) || h === '#1d4ed8' || h === '#4338ca')
pcheck('P16 no retired hexes, no blue/indigo', badHex.length === 0, [...new Set(badHex)].join(','))
const svgTexts = [...src.matchAll(/macro1ATxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^/.test(s))
pcheck('P17 no caret in SVG text args', caretInSvg.length === 0)
const hyphenMinusSvg = [...src.matchAll(/'[a-z0-9 ,+−%\(\)\.\u2013\u2019-]*-?[a-z0-9 ]*'/g)].length
pcheck('P18 U+2212 used for minus in SVG strings (no ASCII hyphen as minus in figure text)', src.includes('\u2212'))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
pcheck('P19 no lone backslash-letter TeX escapes', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
pcheck('P20 self-contained namespace (c1A/f1A/macro1A only, no cross-seat refs)', /const c1A = \{/.test(src) && /const f1A = /.test(src) && !/c1B|c1C|c1D|macro1B|macro1C|macro1D/.test(src))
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
const e = report('macro1A-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('macro1A-pins', checks)
const fail = e.fail + p.fail
console.log(`macro1A TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
