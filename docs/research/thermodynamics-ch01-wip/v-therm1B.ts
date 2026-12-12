import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm1B as lesson } from './part-therm1B'

/* v-therm1B — seat B engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `therm1B TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ---------- ENGINE: every pinned number recomputed ---------- */
/* scale conversions */
echeck('E01 25 C = 298.15 K', near(25 + 273.15, 298.15))
echeck('E02 300 K = 26.85 C', near(300 - 273.15, 26.85))
echeck('E03 -40 C = 233.15 K', near(-40 + 273.15, 233.15))
echeck('E04 37 C = 98.6 F', near(37 * 1.8 + 32, 98.6))
echeck('E05 100 C = 212 F', near(100 * 1.8 + 32, 212))
echeck('E06 212 F = 671.67 R', near(212 + 459.67, 671.67))
echeck('E07 0 K = -273.15 C', near(0 - 273.15, -273.15))
echeck('E08 0 K = -459.67 F', near(-273.15 * 1.8 + 32, -459.67))
echeck('E09 the crossover: -0.8T = 32 -> T = -40; verified by formula', near(32 / -0.8, -40) && near(-40 * 1.8 + 32, -40))
echeck('E10 the triple point: 273.16 K = 0.01 C (exact, old kelvin anchor)', near(273.16 - 273.15, 0.01))
echeck('E11 R = k*N_A = 8.31446 J/(mol K)', near(1.380649e-23 * 6.02214076e23, 8.31446261815324, 1e-6))
/* expansion census */
echeck('E12 Al rod: 23e-6 * 2.000 * 50 = 2.30 mm', near(23e-6 * 2.0 * 50 * 1000, 2.3))
echeck('E13 relative growth = alpha*dT = 0.115%', near(23e-6 * 50 * 100, 0.115))
echeck('E14 steel rail 40 K: 12e-6 * 20 * 40 = 9.60 mm', near(12e-6 * 20 * 40 * 1000, 9.6))
echeck('E15 steel rail 50 K: 12e-6 * 20 * 50 = 12.0 mm (the exam-corner comparison)', near(12e-6 * 20 * 50 * 1000, 12.0))
echeck('E16 brass vs steel: 20e-6 > 12e-6 (the strip bends toward steel)', 20e-6 > 12e-6)
echeck('E17 beta = 3*alpha; Al beta = 69e-6', near(3 * 23e-6, 69e-6))
echeck('E18 Al sphere: 69e-6 * 1.000 * 50 = 3.45 mL', near(69e-6 * 1.0 * 50 * 1000, 3.45))
echeck('E19 mercury flask: 1.8e-4 * 100 * 50 = 0.90 cm^3', near(1.8e-4 * 100 * 50, 0.9))
echeck('E20 glass flask: 3*9e-6 * 100 * 50 = 0.135 cm^3', near(3 * 9e-6 * 100 * 50, 0.135))
echeck('E21 the differential share: (0.90-0.135)/0.90 = 85%', near((0.9 - 0.135) / 0.9, 0.85))
echeck('E22 ice floats: 917 < 999.84', 917 < 999.84)
echeck('E23 ice is ~8.3% lighter than 0 C water', near((999.84 - 917) / 999.84, 0.0828, 1e-3))
echeck('E24 a 25 K difference = 45 F of difference (no +32 on differences)', near(25 * 1.8, 45))
echeck('E25 25 C = 77 F (a temperature, not a difference)', near(25 * 1.8 + 32, 77))
echeck('E26 area law: 2*12e-6*1*40 = 960 mm^2', near(2 * 12e-6 * 1.0 * 40 * 1e6, 960))
echeck('E27 the wrong-order slip: 98.6/1.8 - 32 = 22.78 (plausible, wrong)', near(98.6 / 1.8 - 32, 22.7778, 1e-3))
echeck('E28 iceberg submerged: 917/1025 = 0.8946', near(917 / 1025, 0.8946, 1e-3))

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-therm1B.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'therm-zeroth-law-temperature')
pcheck('P02 number/title', lesson.number === '1.2' && lesson.title === 'The Zeroth Law and Temperature')
pcheck('P03 prerequisite chains to 1.1', lesson.prerequisites.length === 1 && lesson.prerequisites[0] === 'therm-systems-boundaries-properties')
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 2)
pcheck('P05 concepts 5-8, objectives 5', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P06 word floor >= 6000', wc >= 6000, `countLessonWords=${wc}`)
pcheck('P07 no words field (honest counts)', !('words' in lesson))
/* quiz as a kind-quiz BLOCK, key pinned */
const quizBlock: any = lesson.blocks.find((b: any) => b.kind === 'quiz')
pcheck('P08 quiz is a kind-quiz BLOCK', !!quizBlock)
const quiz = quizBlock ? quizBlock.items : []
pcheck('P09 quiz 5 items x 5 options', quiz.length === 5 && quiz.every((q: any) => q.options.length === 5))
const key = quiz.map((q: any) => q.answer)
pcheck('P10 quiz key == pinned [3,4,0,1,2]', JSON.stringify(key) === JSON.stringify([3, 4, 0, 1, 2]), JSON.stringify(key))
pcheck('P11 quiz explains >= 40 chars', quiz.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
/* exercises census */
const exBlock: any = lesson.blocks.find((b: any) => b.kind === 'exercises')
const ex = exBlock ? exBlock.sets.flatMap((s: any) => s.questions) : []
pcheck('P12 exercises block present, 15 questions', !!exBlock && ex.length === 15)
pcheck('P13 every question answers + steps-array >= 2 lines', ex.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const lv: Record<string, number> = {}
if (exBlock) for (const s of exBlock.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P14 census L1..L6 = 2/3/3/3/2/2', JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0)) === JSON.stringify([2, 3, 3, 3, 2, 2]), JSON.stringify(lv))
/* figures */
const bodyFigs = lesson.blocks.filter((b: any) => b.kind === 'figure').length
const bodySvgCount = (src.match(/therm1BFig\d\(\)/g) ?? []).length
const solFigs = ex.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P15 body figures >= 4 (blocks)', bodyFigs >= 4, `blocks=${bodyFigs}`)
pcheck('P16 body figure builders >= 4 in source', bodySvgCount >= 4, `builders=${bodySvgCount}`)
pcheck('P17 solution figures >= 3 questions', solFigs >= 3, `questions-with-figs=${solFigs}`)
/* hygiene: palette, escapes, minus, caret, namespace */
const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const allowed = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const badHex = [...new Set(hexes.filter((h) => !allowed.has(h)))]
pcheck('P18 palette: only the 11 slate hexes', badHex.length === 0, badHex.join(','))
const loneBackslash = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
pcheck('P19 no lone backslash TeX escapes', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
pcheck('P20 U+2212 present in figure strings', src.includes('\u2212'))
const caretInSvg = [...src.matchAll(/therm1BTxt\(([^)]*)\)/g)].map((m) => m[1]).filter((s) => /\^/.test(s))
pcheck('P21 no caret in SVG text args', caretInSvg.length === 0)
pcheck('P22 self-contained namespace (c1B/f1B/therm1B only)', /const c1B = \{/.test(src) && /const f1B = /.test(src) && !/c1A|c1C|therm1A|therm1C/.test(src))
pcheck('P23 terms block >= 8 pairs', (lesson.blocks.find((b: any) => b.kind === 'terms') as any)?.items.length >= 8)
pcheck('P24 >= 1 derivation, >= 4 callouts with an exam corner', lesson.blocks.filter((b: any) => b.kind === 'derivation').length >= 1 && lesson.blocks.filter((b: any) => b.kind === 'callout').length >= 4 && lesson.blocks.some((b: any) => b.kind === 'callout' && b.tone === 'exam'))
pcheck('P25 formula cards >= 4', lesson.blocks.filter((b: any) => b.kind === 'formula').length >= 4)

/* ---------- report ---------- */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('therm1B-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm1B-pins', checks)
const fail = e.fail + p.fail
console.log(`therm1B TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
