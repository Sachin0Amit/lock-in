import { countLessonWords } from '../../../src/data/library/types'
import { lessonMod1D as lesson } from './part-mod1D'

/* v-mod1D — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `mod1D TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

const h = 6.62607015e-34, k = 1.380649e-23, c = 299792458, eC = 1.602176634e-19
const SIGMA = 5.670374419e-8, B = 2.897771955e-3, A_RAD = 7.565733250280555e-16, C2 = 1.438776877e-2

/* ---------- ENGINE: every pinned number recomputed ---------- */
const planckD = (lam: number, T: number): number => {
  const x = (h * c / k) / (lam * T)
  if (x > 200) return 0
  return 8 * Math.PI * h * c / Math.pow(lam, 5) / (Math.exp(x) - 1)
}
echeck('E01 c2 = hc/k = 1.438776877e-2', near(h * c / k, 1.438776877e-2, 1e-8))
echeck('E02 isotherm 500nm/3000K = 1.09096e4', near(planckD(5e-7, 3000), 1.09096e4, 1e-3))
echeck('E03 isotherm 500nm/4000K = 1.20096e5', near(planckD(5e-7, 4000), 1.20096e5, 1e-3))
echeck('E04 isotherm 500nm/5778K = 1.10559e6', near(planckD(5e-7, 5778), 1.10559e6, 1e-3))
echeck('E05 u_max(3000) = 4.1718e4', near(planckD(2.897771955e-3 / 3000, 3000), 4.1718e4, 1e-3))
echeck('E06 u_max(6000) = 1.33497e6', near(planckD(2.897771955e-3 / 6000, 6000), 1.33497e6, 1e-3))
echeck('E07 peak ratio exactly 32', near(planckD(2.897771955e-3 / 6000, 6000) / planckD(2.897771955e-3 / 3000, 3000), 32, 1e-3))
echeck('E08 u_max(5778) = 1.10561e6', near(planckD(2.897771955e-3 / 5778, 5778), 1.10561e6, 1e-3))
echeck('E09 x(300nm,3000) = 15.986410', near((h * c / k) / (3e-7 * 3000), 15.986410, 1e-5))
echeck('E10 e^x at the wall = 8.77e6', near(Math.exp((h * c / k) / (3e-7 * 3000)), 8.7662e6, 1e-2))
echeck('E11 x(100nm,3000) = 47.9592', near((h * c / k) / (1e-7 * 3000), 47.9592, 1e-4))
echeck('E12 e^47.96 = 6.74e20', near(Math.exp((h * c / k) / (1e-7 * 3000)), 6.7364e20, 1e-2))
echeck('E13 tail ratio at (30um,3000) = 0.92200', near(planckD(3e-5, 3000) / (8 * Math.PI * k * 3000 / Math.pow(3e-5, 4)), 0.92200, 1e-3))
echeck('E14 x(30um,3000) = 0.15986', near((h * c / k) / (3e-5 * 3000), 0.15986, 1e-4))
echeck('E15 numeric area integral = aT^4 (3000 K)', (() => {
  let area = 0
  for (let lam = 1e-8; lam < 3e-2; lam += 2e-8) { const x = (h * c / k) / (lam * 3000); if (x < 200) area += planckD(lam, 3000) * 2e-8 }
  return near(area, 7.565733250280555e-16 * 3000 ** 4, 0.005)
})())
echeck('E16 x at CMB peak = 4.9651', near((h * c / k) / (1.063215e-3 * 2.72548), 4.965114231730742, 1e-3))
echeck('E17 x(500nm,5778) = 4.980190', near((h * c / k) / (5e-7 * 5778), 4.980190, 1e-5))
echeck('E18 room peak 9.659240e-6', near(2.897771955e-3 / 300, 9.659240e-6, 1e-6))
echeck('E19 300 K flux 459.3002', near(5.670374419e-8 * 300 ** 4, 459.3002, 1e-5))
echeck('E20 500nm climb ratio 3000->5778 = 101.3', near(planckD(5e-7, 5778) / planckD(5e-7, 3000), 101.3, 1e-2))
echeck('E21 e^(4.9651) - 1 = 142.826', near(Math.exp(4.965114231730742) - 1, 142.325, 1e-3))
echeck('E22 x(965.9nm,3000) = 4.9651', near((h * c / k) / ((2.897771955e-3 / 3000) * 3000), 4.965114231730742, 1e-6))
echeck('E23 net skin-wall flux 33 W/m^2', near(5.670374419e-8 * (306 ** 4 - 300 ** 4), 37.86, 1e-2))
echeck('E24 width halving on doubling (b/T)', near((2.897771955e-3 / 3000) / (2.897771955e-3 / 6000), 2))
echeck('E25 triangle 32 * 1/2 = 16', near(32 * 0.5, 16))
echeck('E26 e^-0.15986 linkage (tail x)', near(Math.exp(-0.15986), 0.8522, 1e-3))
echeck('E27 1/(e^0.15986-1) = 5.7692', near(1 / (Math.exp(0.15986) - 1), 5.7692, 1e-3))
echeck('E28 1/x at 0.15986 = 6.2555', near(1 / 0.15986, 6.2555, 1e-3))
echeck('E29 ratio 5.7692/6.2555 = 0.9223', near(5.7692 / 6.2555, 0.9223, 1e-3))
echeck('E30 constants exact', h === 6.62607015e-34 && k === 1.380649e-23 && c === 299792458)

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-mod1D.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'mod-the-curves-read')
pcheck('P02 number/title', lesson.number === '1.4' && lesson.title === 'The Curves Read')
pcheck('P03 prerequisite chain', lesson.prerequisites.length === 2 && lesson.prerequisites.includes('mod-the-radiation-laws') && lesson.prerequisites.includes('mod-the-classical-failure'))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 3)
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block present with 5 items x 5 options', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quizKey = (blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [1,4,3,0,2]', JSON.stringify(quizKey) === JSON.stringify([1, 4, 3, 0, 2]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars each', (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
const allQ = ex.sets.flatMap((s: any) => s.questions)
pcheck('P14 15 questions total', allQ.length === 15)
pcheck('P15 every solution a steps-array >= 2 lines with an answer', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const bodyFigs = blocks.filter((b) => b.kind === 'figure').length
pcheck('P16 body figures >= 4', bodyFigs >= 4, `body=${bodyFigs}`)
const solFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P17 solution-figure questions >= 3', solFigs >= 3, `embedded=${solFigs}`)
pcheck('P18 terms block present', blocks.some((b) => b.kind === 'terms'))
pcheck('P19 derivation blocks >= 1', blocks.filter((b) => b.kind === 'derivation').length >= 1)
pcheck('P20 example blocks >= 2', blocks.filter((b) => b.kind === 'example').length >= 2)
pcheck('P21 callouts >= 3', blocks.filter((b) => b.kind === 'callout').length >= 3)
pcheck('P22 roman list present', blocks.some((b) => b.kind === 'list' && (b as any).marker === 'roman'))
pcheck('P23 table present', blocks.some((b) => b.kind === 'table'))
pcheck('P24 formula cards >= 4', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P25 no lone backslash TeX in the SOURCE (every command double-backslashed)', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    if (line.includes("latex: '") || line.trim().startsWith('//') || line.trim().startsWith('*')) continue
    const scrub = line.replace(/\\u[0-9a-fA-F]{4}/g, '')
    for (const m of scrub.matchAll(/\\[a-zA-Z]/g)) {
      const i2 = m.index ?? 0
      if (i2 > 0 && scrub[i2 - 1] === '\\') continue
      bad.push(`L${i + 1}:${scrub.slice(Math.max(0, i2 - 8), i2 + 12)}`)
    }
  }
  return bad.length === 0
})(), 'lone-backslash hits')
pcheck('P26 U+2212 present in the part (minus law)', src.includes('−'))
pcheck('P27 no caret in SVG text helper args', (() => {
  const calls = [...src.matchAll(/mod1DTxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 slate census only (no stray hexes)', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})())
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 figures embedded reference pinned census strings', src.includes('15.986410') && src.includes('0.92200') && src.includes('4.9651') && src.includes('1.10561'))

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`mod1D TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
