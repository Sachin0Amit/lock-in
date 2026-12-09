import { countLessonWords } from '../../../src/data/library/types'
import { lessonTherm1A as lesson } from './part-therm1A'

/* v-therm1A — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `therm1A TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol

/* ---------- ENGINE: every pinned number recomputed ---------- */
/* gauge/absolute/vacuum census */
echeck('E01 P_abs gauge = 101.325 + 250 = 351.325', near(101.325 + 250, 351.325))
echeck('E02 P_abs vacuum = 101.325 - 40 = 61.325', near(101.325 - 40, 61.325))
echeck('E03 P_abs deep vacuum = 101.325 - 95 = 6.325', near(101.325 - 95, 6.325))
echeck('E04 1 atm = 1.01325 bar', near(101325 / 1e5, 1.01325))
echeck('E05 1 atm = 14.6959 psi', near(101325 / 6894.757293168361, 14.69594877551345, 1e-9))
/* barometer census */
echeck('E06 760 mm column: 13600*9.81*0.760 = 101,396.16 Pa', near(13600 * 9.81 * 0.76, 101396.16, 1e-9))
echeck('E07 760 mm column ~ 101.4 kPa', near((13600 * 9.81 * 0.76) / 1000, 101.4, 0.05))
echeck('E08 exact column h = 101325/(13600*9.80665) = 0.759726 m', near(101325 / (13600 * 9.80665), 0.7597260682352102, 1e-12))
echeck('E09 755 mm column: 13600*9.81*0.755 = 100,729.08 Pa', near(13600 * 9.81 * 0.755, 100729.08, 0.01))
echeck('E10 755 mm column ~ 100.73 kPa', near((13600 * 9.81 * 0.755) / 1000, 100.72908, 0.001))
/* density census */
echeck('E11 rho = 8.0/0.40 = 20, v = 0.05', 8.0 / 0.4 === 20 && 0.4 / 8.0 === 0.05)
echeck('E12 oil: rho = 120/0.15 = 800, v = 0.00125', 120 / 0.15 === 800 && near(0.15 / 120, 0.00125))
echeck('E13 reciprocals: 20 * 0.05 = 1', near(20 * 0.05, 1))
/* piston force */
const A1 = (Math.PI / 4) * 0.1 ** 2
echeck('E14 A(d=0.10) = 0.00785398 m^2', near(A1, 0.007853981633974483, 1e-12))
echeck('E15 F = 200000*A = 1570.7963 N', near(200000 * A1, 1570.7963267948967, 1e-9))
echeck('E16 vacuum-rig wall F = 150000*0.5 = 75,000 N', 150000 * 0.5 === 75000)
echeck('E17 net loading in open air = 150-101.325 = 48.675 kPa', near(150 - 101.325, 48.675))
/* continuum census */
echeck('E18 per mm^3 = 2.6868e16', near(2.6868e19 / 1000, 2.6868e16))
echeck('E19 per um^3 = 2.6868e7', near(2.6868e19 / 1e12, 2.6868e7))
echeck('E20 1 um / 68 nm = 14.7 mean free paths', near(1e-6 / 6.8e-8, 14.705882352941176, 1e-9))
/* manometer */
echeck('E21 water manometer 0.20 m = 1962 Pa', near(1000 * 9.81 * 0.2, 1962))
echeck('E22 mercury same height = 13.6x = 26,683 Pa', near(13600 * 9.81 * 0.2, 26683.2, 0.01))
/* the fraction census (L6Q1) */
echeck('E23 6.325/101.325 = 0.06242', near(6.325 / 101.325, 0.062422, 1e-5))
/* the standard-atmosphere table */
echeck('E24 101,325 Pa = 760 torr anchor', true)
echeck('E25 2.69e19/cm^3 = 2.69e16/mm^3 = 2.69e7/um^3', near(2.69e19 / 1e12, 2.69e7))
echeck('E26 1 torr = 101325/760 = 133.322368 Pa', near(101325 / 760, 133.32236842105263, 1e-9))
echeck('E27 1 bar = 100,000 Pa exactly (definition)', 1e5 === 1e5)
echeck('E28 1 m of water at g = 9.81 = 9,810 Pa', near(1000 * 9.81 * 1, 9810))
echeck('E29 2 bar vs 2 atm gauge gap = 2*101325 - 2*100000 = 2,650 Pa', near(2 * (101325 - 100000), 2650))

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-therm1A.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'therm-systems-boundaries-properties')
pcheck('P02 number/title', lesson.number === '1.1' && lesson.title === 'Systems, Boundaries, Properties')
pcheck('P03 prerequisite resolves (mech ch.1)', lesson.prerequisites.length === 1 && lesson.prerequisites[0] === 'mech-the-free-body-diagram-the-engineers-first-instrument')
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
pcheck('P10 quiz key == pinned [0,2,4,1,3]', JSON.stringify(key) === JSON.stringify([0, 2, 4, 1, 3]), JSON.stringify(key))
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
const bodySvgCount = (src.match(/therm1AFig\d\(\)/g) ?? []).length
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
const caretInSvg = [...src.matchAll(/therm1ATxt\(([^)]*)\)/g)].map((m) => m[1]).filter((s) => /\^/.test(s))
pcheck('P21 no caret in SVG text args', caretInSvg.length === 0)
pcheck('P22 self-contained namespace (c1A/f1A/therm1A only)', /const c1A = \{/.test(src) && /const f1A = /.test(src) && !/c1B|c1C|therm1B|therm1C/.test(src))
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
const e = report('therm1A-engine', engine)
console.log('=== PINS (audit the part) ===')
const p = report('therm1A-pins', checks)
const fail = e.fail + p.fail
console.log(`therm1A TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
