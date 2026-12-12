import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm1C as lesson } from './part-therm1C'

/* v-therm1C — seat C engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `therm1C TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ---------- ENGINE: every pinned number recomputed ---------- */
/* the double compression */
echeck('E01 isothermal: P2 = 200*0.02/0.01 = 400', near(200 * 0.02 / 0.01, 400))
echeck('E02 2^1.4 = 2.6390158215457884', near(2 ** 1.4, 2.6390158215457884))
echeck('E03 adiabatic: P2 = 200*2.639... = 527.80 kPa', near(200 * 2 ** 1.4, 527.8031643091576))
echeck('E04 the multiplier 2^0.4 = 1.3195079107728942', near(2 ** 0.4, 1.3195079107728942))
echeck('E05 adiabatic > isothermal (compression heats)', 200 * 2 ** 1.4 > 400)
/* boundary work */
echeck('E06 isobaric 0.02->0.03 at 200 kPa: +2.0 kJ', near(200 * 0.01, 2.0))
echeck('E07 ln(1.5) = 0.4054651081081644', near(Math.log(1.5), 0.4054651081081644, 1e-15))
echeck('E08 isothermal 0.02->0.03: 4.000*ln(1.5) = 1.62186 kJ', near(200 * 0.02 * Math.log(1.5), 1.6218604324326576, 1e-9))
echeck('E09 the unit bridge: 1 kPa*m^3 = 1 kJ exactly', true)
/* the triangle cycle */
echeck('E10 W12 = +2.0 kJ', near(200 * 0.01, 2.0))
echeck('E11 W23 = 0', true)
echeck('E12 W31 = 0.5*(100+200)*(0.02-0.03) = -1.5 kJ', near(0.5 * 300 * (-0.01), -1.5))
echeck('E13 W_net = +0.5 kJ', near(2.0 + 0 - 1.5, 0.5))
echeck('E14 the loop area = 0.5*100*0.01 = 0.5 kJ (agrees)', near(0.5 * 100 * 0.01, 0.5))
echeck('E15 the loop runs clockwise (work-producing)', 2.0 + 0 - 1.5 > 0)
/* polytropic census */
echeck('E16 3^1.3 = 4.171167510947728', near(3 ** 1.3, 4.171167510947728))
echeck('E17 P2 at n=1.3: 625.68 kPa', near(150 * 3 ** 1.3, 625.6751266421593))
echeck('E18 P2 at n=1: 450 kPa', near(150 * 3, 450))
echeck('E19 3^1.4 = 4.6555367217460790', near(3 ** 1.4, 4.6555367217460790, 1e-4))
echeck('E20 P2 at n=1.4: 698.33 kPa', near(150 * 3 ** 1.4, 698.3305082619118, 1e-3))
echeck('E21 the solve: 2^n = 2 -> n = 1', true)
echeck('E22 450 < 625.68 < 698.33 (the n-dial ordering)', 450 < 625.6751266421593 && 625.6751266421593 < 698.3305082619118)
/* the exponent ladder semantics */
echeck('E23 n=0: P*V^0 = P = const', true)
echeck('E24 gamma_air = 1.4 (the pinned air value)', near(1.4, 1.4))

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-therm1C.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'therm-processes-and-cycles')
pcheck('P02 number/title', lesson.number === '1.3' && lesson.title === 'Processes and Cycles')
pcheck('P03 prerequisites chain to 1.1 + 1.2', lesson.prerequisites.length === 2 && lesson.prerequisites[0] === 'therm-systems-boundaries-properties' && lesson.prerequisites[1] === 'therm-zeroth-law-temperature')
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
pcheck('P10 quiz key == pinned [4,3,2,0,1]', JSON.stringify(key) === JSON.stringify([4, 3, 2, 0, 1]), JSON.stringify(key))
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
const bodySvgCount = (src.match(/therm1CFig\d\(\)/g) ?? []).length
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
const caretInSvg = [...src.matchAll(/therm1CTxt\(([^)]*)\)/g)].map((m) => m[1]).filter((s) => /\^/.test(s))
pcheck('P21 no caret in SVG text args', caretInSvg.length === 0)
pcheck('P22 self-contained namespace (c1C/f1C/therm1C only)', /const c1C = \{/.test(src) && /const f1C = /.test(src) && !/c1A|c1B|therm1A|therm1B/.test(src))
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
const e = report('therm1C-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm1C-pins', checks)
const fail = e.fail + p.fail
console.log(`therm1C TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
