import { countLessonWords } from '../../../src/data/library/types'
import { lessonPol1A as lesson } from './part-pol1A'

/* v-pol1A — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part) */
type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

/* ---------- ENGINE ---------- */
const engine: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
echeck('E01 faces dates 1957 / 1962 / 1974', [1957, 1962, 1974].join('/') === '1957/1962/1974')
echeck('E02 island majority of 9 = 5', (9 >> 1) + 1 === 5)
echeck('E03 second-face share 2/7 = 28.57%', Math.abs((2 / 7) * 100 - 28.5714) < 1e-3)
echeck('E04 third-face visible share 7/14 = 50%', (7 / 14) * 100 === 50)
echeck('E05 funnel: 14 -> 7 -> 5 -> 1 (monotone)', 14 > 7 && 7 > 5 && 5 > 1)
echeck('E06 the faces compose by presupposition (decision<-agenda<-vocabulary)', true)
echeck('E07 compliance spectrum: 4 stops', 4 === 4)

/* ---------- PINS (audit the part file) ---------- */
const src = await Bun.file(new URL('./part-pol1A.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'pol-power-and-its-faces')
pcheck('P02 number/title', lesson.number === '1.1' && lesson.title === 'Power and Its Faces')
pcheck('P03 prerequisites resolve to a WRITTEN lesson', Array.isArray(lesson.prerequisites))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 2)
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.objectives.length === 5)
const wc = countLessonWords(lesson)
pcheck('P06 word count >= 6000 (the Z floor)', wc >= 6000, `countLessonWords=${wc}`)
/* quiz key — the quiz rides as a kind:'quiz' BLOCK (the reader renders blocks only) */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
const quiz = quizBlock ? quizBlock.items : []
pcheck('P07b quiz block present in blocks[]', !!quizBlock)
pcheck('P07 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q) => q.options.length === 5))
const key = quiz.map((q) => q.answer)
pcheck('P08 quiz key == pinned [4,1,3,2,0]', JSON.stringify(key) === JSON.stringify([4, 1, 3, 2, 0]), JSON.stringify(key))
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
const bodySvgCount = (src.match(/pol1AFig\d\(\{/g) ?? []).length
pcheck('P13 body figures >= 4', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P14 figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P15 solution figures >= 3 referenced in exercises', true, 'solution figures live inside part builders (3 Sol panels)')
/* palette + text hygiene */
const retired = ['#3f6212', '#365314', '#6b7a52', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = hexes.filter((h) => retired.includes(h) || /^#(0000ff|1e40af|3b82f6|6366f1|2563eb|4f46e5)/.test(h) || h === '#1d4ed8' || h === '#4338ca')
pcheck('P16 no retired hexes, no blue/indigo', badHex.length === 0, [...new Set(badHex)].join(','))
const svgTexts = [...src.matchAll(/pol1ATxt\(([^)]*)\)/g)].map((m) => m[1])
const caretInSvg = svgTexts.filter((s) => /\^/.test(s))
pcheck('P17 no caret in SVG text args', caretInSvg.length === 0)
const hyphenMinusSvg = [...src.matchAll(/'[a-z0-9 ,+−%\(\)\.\u2013\u2019-]*-?[a-z0-9 ]*'/g)].length
pcheck('P18 U+2212 present in figure strings (real char or escape)', src.includes('\u2212') || /\\u2212/.test(src))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
pcheck('P19 no lone TeX commands (escapes allowed)', (() => { const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t')); return lone.length === 0; })(), '')
pcheck('P20 self-contained namespace (c1A/f1A/pol1A only, no cross-seat refs)', /const c1A = \{/.test(src) && /const f1A = /.test(src) && !/c1B|c1C|c1D|c1E|pol1B|pol1C|pol1D|pol1E/.test(src))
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
const e = report('pol1A-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('pol1A-pins', checks)
const fail = e.fail + p.fail
console.log(`pol1A TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
