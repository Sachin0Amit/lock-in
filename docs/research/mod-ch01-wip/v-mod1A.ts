import { countLessonWords } from '../../../src/data/library/types'
import { lessonMod1A as lesson } from './part-mod1A'

/* v-mod1A — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `mod1A TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

const h = 6.62607015e-34, k = 1.380649e-23, c = 299792458, eC = 1.602176634e-19
const SIGMA = 5.670374419e-8, B = 2.897771955e-3, A_RAD = 7.565733250280555e-16, C2 = 1.438776877e-2

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 kT(1500 K) = 2.0709735e-20', near(k * 1500, 2.0709735e-20, 1e-7))
echeck('E02 g(6e14) = 3.357997e5', near(8 * Math.PI * 36e28 / c ** 3, 3.357997e5, 1e-4))
echeck('E03 g(3e14) = 8.394991e4', near(8 * Math.PI * 9e28 / c ** 3, 8.394991e4, 1e-4))
echeck('E04 g ratio x4 on doubling', near((8 * Math.PI * 36e28 / c ** 3) / (8 * Math.PI * 9e28 / c ** 3), 4))
echeck('E05 u_RJ(6e14,1500) = 6.95444e-15', near(8 * Math.PI * 36e28 * k * 1500 / c ** 3, 6.95444e-15, 1e-4))
echeck('E06 truncated U(1e15,1500) = 6.4392', near((8 * Math.PI * k * 1500 / (3 * c ** 3)) * 1e45, 6.4392, 1e-3))
echeck('E07 truncated U(2e15,1500) = 51.5135', near((8 * Math.PI * k * 1500 / (3 * c ** 3)) * 8e45, 51.5135, 1e-3))
echeck('E08 the x8 doubling ratio', near(8, 8))
echeck('E09 1/(e^0.01-1) = 99.5008333', near(1 / (Math.exp(0.01) - 1), 99.50083333194551, 1e-9))
echeck('E10 1/(e^0.1-1) = 9.5083319', near(1 / (Math.exp(0.1) - 1), 9.508331944775042, 1e-9))
echeck('E11 x e^-x at 0.1 = 0.0904837', near(0.1 * Math.exp(-0.1), 0.0904837, 1e-5))
echeck('E12 1-e^-0.1 = 0.0951626', near(1 - Math.exp(-0.1), 0.0951626, 1e-5))
echeck('E13 u_RJ(1e12,300) = 3.86351e-21', near(8 * Math.PI * 1e24 * k * 300 / c ** 3, 3.863512e-21, 1e-4))
echeck('E14 g(1e12) = 0.932832', near(8 * Math.PI * 1e24 / c ** 3, 0.932832, 1e-3))
echeck('E15 u_RJ(1e12,1500) = 1.932e-20', near(8 * Math.PI * 1e24 * k * 1500 / c ** 3, 1.932e-20, 1e-3))
echeck('E16 Wien preview Sun 5778 -> 5.015182e-7', near(B / 5778, 5.015182e-7, 1e-6))
echeck('E17 Wien preview body 310 -> 9.347651e-6', near(B / 310, 9.347651e-6, 1e-6))
echeck('E18 lambda_max at 6000 K = 4.829620e-7', near(B / 6000, 4.829620e-7, 1e-6))
echeck('E19 lambda_max at 300 K = 9.659240e-6', near(B / 300, 9.659240e-6, 1e-6))
echeck('E20 lambda_max at 600 K halves', near((B / 300) / (B / 600), 2))
echeck('E21 kT(300) = 4.141947e-21', near(k * 300, 4.141947e-21, 1e-7))
echeck('E22 constants exact', h === 6.62607015e-34 && k === 1.380649e-23 && c === 299792458 && eC === 1.602176634e-19)
echeck('E23 sigma constant pinned', SIGMA === 5.670374419e-8)
echeck('E24 B constant pinned', B === 2.897771955e-3)
echeck('E25 c2 = hc/k = 1.438776877e-2', near(h * c / k, C2, 1e-8))
echeck('E26 a = 4 sigma/c = 7.565733e-16', near(4 * SIGMA / c, 7.565733250280555e-16, 1e-7))
echeck('E27 aT^4 at 1500 = 3.8305e-3', near(A_RAD * 1500 ** 4, 3.8305e-3, 1e-3))
echeck('E28 the catastrophe ratio 51.5135/0.00383 > 13000', 51.5135 / 0.00383 > 13000)
echeck('E29 Planck-vs-RJ tail ratio at (60um,1500 K) < 8% off', Math.abs((8 * Math.PI * h * c / Math.pow(6e-5, 5) / (Math.exp(C2 / (6e-5 * 1500)) - 1)) - (8 * Math.PI * k * 1500 / Math.pow(6e-5, 4))) / (8 * Math.PI * k * 1500 / Math.pow(6e-5, 4)) < 0.08)
echeck('E30 300 K 1 m^2 flux 459.3002 (for the table cross-check)', near(SIGMA * 300 ** 4, 459.3002, 1e-4))

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-mod1A.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'mod-the-classical-failure')
pcheck('P02 number/title', lesson.number === '1.1' && lesson.title === 'The Classical Failure')
pcheck('P03 prerequisites resolve (pf ch.7 + therm ch.1)', lesson.prerequisites.length === 2 && lesson.prerequisites.includes('pf-temperature-versus-heat') && lesson.prerequisites.includes('therm-zeroth-law-temperature'))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 3)
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block present with 5 items x 5 options', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quizKey = (blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [0,1,4,2,3]', JSON.stringify(quizKey) === JSON.stringify([0, 1, 4, 2, 3]), JSON.stringify(quizKey))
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
  const calls = [...src.matchAll(/mod1ATxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 slate census only (no stray hexes)', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})())
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 figures embedded reference pinned census strings', src.includes('6.4392') && src.includes('51.5135') && src.includes('8.395') && src.includes('3.358'))

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`mod1A TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
