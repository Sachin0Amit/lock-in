import { countLessonWords } from '../../../src/data/library/types'
import { lessonMod1C as lesson } from './part-mod1C'

/* v-mod1C — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `mod1C TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

const h = 6.62607015e-34, k = 1.380649e-23, c = 299792458, eC = 1.602176634e-19
const SIGMA = 5.670374419e-8, B = 2.897771955e-3, A_RAD = 7.565733250280555e-16, C2 = 1.438776877e-2

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 sigma from constants = 5.670374419e-8', near(2 * Math.PI ** 5 * k ** 4 / (15 * h ** 3 * c ** 2), 5.670374419e-8, 1e-8))
echeck('E02 flux(300) = 459.3002', near(5.670374419e-8 * 300 ** 4, 459.3002, 1e-5))
echeck('E03 flux(400) = 1451.615', near(5.670374419e-8 * 400 ** 4, 1451.615, 1e-5))
echeck('E04 flux(600) = 7348.803', near(5.670374419e-8 * 600 ** 4, 7348.803, 1e-5))
echeck('E05 flux(1450) = 2.50659e5', near(5.670374419e-8 * 1450 ** 4, 2.50659e5, 1e-5))
echeck('E06 flux(5778) = 6.32007e7', near(5.670374419e-8 * 5778 ** 4, 6.32007e7, 1e-5))
echeck('E07 doubling ratio = 16', near(5.670374419e-8 * 600 ** 4 / (5.670374419e-8 * 300 ** 4), 16))
echeck('E08 400/300 ratio = 3.16049', near(400 ** 4 / 300 ** 4, 3.16049, 1e-4))
echeck('E09 600/400 ratio = 5.0625', near(600 ** 4 / 400 ** 4, 5.0625))
echeck('E10 x_lambda solves 5(1-e^-x)=x at 4.965114231730742 (bisection)', (() => {
  let lo = 1, hi = 20
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; (5 * (1 - Math.exp(-mid)) - mid) * (5 * (1 - Math.exp(-lo)) - lo) <= 0 ? hi = mid : lo = mid }
  return near((lo + hi) / 2, 4.965114231730742, 1e-9)
})())
echeck('E11 x_nu solves 3(1-e^-x)=x at 2.8214393721220787', (() => {
  let lo = 0.5, hi = 20
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; (3 * (1 - Math.exp(-mid)) - mid) * (3 * (1 - Math.exp(-lo)) - lo) <= 0 ? hi = mid : lo = mid }
  return near((lo + hi) / 2, 2.8214393721220787, 1e-9)
})())
echeck('E12 b = hc/(k x_lambda) = 2.897771955e-3', near(h * c / (k * 4.965114231730742), 2.897771955e-3, 1e-8))
echeck('E13 lambda_max census: Sun 5.015182e-7', near(2.897771955e-3 / 5778, 5.015182e-7, 1e-6))
echeck('E14 lambda_max: Sirius 2.91526e-7', near(2.897771955e-3 / 9940, 2.91526e-7, 1e-5))
echeck('E15 lambda_max: filament 1.073250e-6', near(2.897771955e-3 / 2700, 1.073249e-6, 1e-6))
echeck('E16 lambda_max: furnace 1.998463e-6', near(2.897771955e-3 / 1450, 1.998463e-6, 1e-6))
echeck('E17 lambda_max: skin 9.347651e-6', near(2.897771955e-3 / 310, 9.347651e-6, 1e-6))
echeck('E18 lambda_max: room 9.659240e-6', near(2.897771955e-3 / 300, 9.659240e-6, 1e-6))
echeck('E19 lambda_max: CMB 1.063215e-3', near(2.897771955e-3 / 2.72548, 1.063215e-3, 1e-6))
echeck('E20 nu_max(5778) = 3.39684e14', near(2.8214393721220787 * k * 5778 / h, 3.39684e14, 1e-5))
echeck('E21 c/nu_max = 8.82562e-7', near(c / (2.8214393721220787 * k * 5778 / h), 8.82562e-7, 1e-3))
echeck('E22 T_eff(1361, 0.306) = 254.031', near((1361 * 0.694 / (4 * 5.670374419e-8)) ** 0.25, 254.031, 1e-4))
echeck('E23 T_eff no albedo = 278.321', near((1361 / (4 * 5.670374419e-8)) ** 0.25, 278.321, 1e-4))
echeck('E24 pi R^2 = 1.27513e14', near(Math.PI * (6.371e6) ** 2, 1.27513e14, 1e-4))
echeck('E25 pi R^2 S = 1.73545e17', near(Math.PI * (6.371e6) ** 2 * 1361, 1.73545e17, 1e-4))
echeck('E26 absorbed = 1.20445e17', near(0.694 * Math.PI * (6.371e6) ** 2 * 1361, 1.20445e17, 1e-4))
echeck('E27 a = 4 sigma/c = 7.565733e-16', near(4 * 5.670374419e-8 / c, 7.565733250280555e-16, 1e-7))
echeck('E28 u_total(5778) = 0.843259', near(7.565733250280555e-16 * 5778 ** 4, 0.843259, 1e-5))
echeck('E29 p = u/3 = 0.281086', near(7.565733250280555e-16 * 5778 ** 4 / 3, 0.281086, 1e-5))
echeck('E30 E_photon(501.5 nm) = 2.472178 eV', near(h * c / (2.897771955e-3 / 5778) / eC, 2.472178, 1e-5))
echeck('E31 Bose integral x^3/(e^x-1) = pi^4/15 numerically', (() => {
  let s = 0
  for (let i = 1; i <= 200; i++) s += 6 / (i * i * i * i)
  return near(s, Math.PI ** 4 / 15, 1e-6)
})())
echeck('E32 CMB energy density ~4.17e-14', near(7.565733250280555e-16 * 2.72548 ** 4, 4.1748e-14, 1e-3))
echeck('E33 p/atm ratio 2.774e-6', near(0.281086 / 101325, 2.774e-6, 1e-3))
echeck('E34 x at CMB peak = 4.9651', near((h * c / k) / (1.063215e-3 * 2.72548), 4.965114231730742, 1e-3))

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-mod1C.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'mod-the-radiation-laws')
pcheck('P02 number/title', lesson.number === '1.3' && lesson.title === 'The Radiation Laws')
pcheck('P03 prerequisite chain', lesson.prerequisites.length === 1 && lesson.prerequisites[0] === 'mod-plancks-postulate')
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 3)
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block present with 5 items x 5 options', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quizKey = (blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [2,3,1,0,4]', JSON.stringify(quizKey) === JSON.stringify([2, 3, 1, 0, 4]), JSON.stringify(quizKey))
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
  const calls = [...src.matchAll(/mod1CTxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 slate census only (no stray hexes)', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})())
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 figures embedded reference pinned census strings', src.includes('459.30') && src.includes('7348.8') && src.includes('254.031') && src.includes('4.965114231730742'))

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`mod1C TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
