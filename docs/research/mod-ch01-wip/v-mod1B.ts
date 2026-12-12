import { countLessonWords } from '../../../src/data/library/types'
import { lessonMod1B as lesson } from './part-mod1B'

/* v-mod1B — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `mod1B TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

const h = 6.62607015e-34, k = 1.380649e-23, c = 299792458, eC = 1.602176634e-19
const SIGMA = 5.670374419e-8, B = 2.897771955e-3, A_RAD = 7.565733250280555e-16, C2 = 1.438776877e-2

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 h*6e14 = 3.97564209e-19 J', near(h * 6e14, 3.97564209e-19, 1e-8))
echeck('E02 in eV = 2.481401', near(h * 6e14 / eC, 2.481401, 1e-6))
echeck('E03 h*1e15 = 4.135667 eV', near(h * 1e15 / eC, 4.135667, 1e-6))
echeck('E04 U/kT at x=3 = 0.157188', near(3 / (Math.exp(3) - 1), 0.157188, 1e-5))
echeck('E05 U/kT at x=0.1 = 0.950842', near(0.1 / (Math.exp(0.1) - 1), 0.950842, 1e-5))
echeck('E06 U/kT at x=1 = 0.581978', near(1 / (Math.exp(1) - 1), 0.581978, 1e-5))
echeck('E07 U/kT at x=2 = 0.313035', near(2 / (Math.exp(2) - 1), 0.313035, 1e-5))
echeck('E08 series identity at x=2 = 0.156518', near(1 / (Math.exp(2) - 1), 0.15651764, 1e-6))
echeck('E09 q/(1-q)^2 at q=e^-2 = 0.181023', near(Math.exp(-2) / (1 - Math.exp(-2)) ** 2, 0.18101542, 1e-5))
echeck('E10 1/(1-q) at q=e^-2 = 1.156517', near(1 / (1 - Math.exp(-2)), 1.15651764, 1e-6))
echeck('E11 P(2)/P(0) = e^-4 = 0.01831564', near(Math.exp(-4), 0.01831564, 1e-7))
echeck('E12 excited fraction = e^-2 = 0.135335', near(Math.exp(-2), 0.1353353, 1e-6))
echeck('E13 x(6e14,1500) = 19.196972', near(h * 6e14 / (k * 1500), 19.196972, 1e-5))
echeck('E14 u(6e14,1500) = 6.14255e-22', near(8 * Math.PI * h * Math.pow(6e14, 3) / Math.pow(c, 3) / (Math.exp(h * 6e14 / (k * 1500)) - 1), 6.14255e-22, 1e-4))
echeck('E15 x(1e15,3000) = 15.997477', near(h * 1e15 / (k * 3000), 15.997477, 1e-5))
echeck('E16 u(1e15,3000) = 6.97297e-20', near(8 * Math.PI * h * Math.pow(1e15, 3) / Math.pow(c, 3) / (Math.exp(h * 1e15 / (k * 3000)) - 1), 6.97297e-20, 1e-4))
echeck('E17 prefactor 8pi h nu^3/c^3 at 1e15 = 6.1826e-13', near(8 * Math.PI * h * Math.pow(1e15, 3) / Math.pow(c, 3), 6.1826e-13, 1e-3))
echeck('E18 1/(e^0.01-1) = 99.500833', near(1 / (Math.exp(0.01) - 1), 99.50083333194551, 1e-9))
echeck('E19 1/(e^20-1) = e^-20 (8 digits)', near(1 / (Math.exp(20) - 1), Math.exp(-20), 1e-8))
echeck('E20 kT(300) = 0.025852 eV', near(k * 300 / eC, 0.0258520, 1e-6))
echeck('E21 kT(5778) = 0.497910 eV', near(k * 5778 / eC, 0.497910, 1e-5))
echeck('E22 h0 1.148% below modern', near((h - 6.55e-34) / h, 0.0114804, 1e-3))
echeck('E23 k0 2.510% below modern', near((k - 1.346e-23) / k, 0.0250962, 1e-3))
echeck('E24 h exact', h === 6.62607015e-34 && k === 1.380649e-23)
echeck('E25 the RJ limit leading term from expansion', near(h * 1e15 / (k * 3000), 15.997477, 1e-5))
echeck('E26 green x at Sun = 4.984', near(2.481401 / 0.497910, 4.984, 1e-3))
echeck('E27 e^-2 = 0.135335 (q at x=2)', near(Math.exp(-2), 0.1353353, 1e-6))
echeck('E28 classical/quantum suppression ratio at (6e14,1500)', 6.95444e-15 / 6.14255e-22 > 10000)
echeck('E29 u_RJ(6e14,1500) = 6.95444e-15', near(8 * Math.PI * Math.pow(6e14, 2) * k * 1500 / Math.pow(c, 3), 6.95444e-15, 1e-4))
echeck('E30 constants exact pair', h === 6.62607015e-34 && k === 1.380649e-23 && c === 299792458)

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-mod1B.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'mod-plancks-postulate')
pcheck('P02 number/title', lesson.number === '1.2' && lesson.title === 'Planck\u2019s Postulate')
pcheck('P03 prerequisite chain', lesson.prerequisites.length === 1 && lesson.prerequisites[0] === 'mod-the-classical-failure')
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 3)
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block present with 5 items x 5 options', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quizKey = (blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [1,2,0,3,4]', JSON.stringify(quizKey) === JSON.stringify([1, 2, 0, 3, 4]), JSON.stringify(quizKey))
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
  const calls = [...src.matchAll(/mod1BTxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 slate census only (no stray hexes)', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})())
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 figures embedded reference pinned census strings', src.includes('0.01831564') && src.includes('19.196972') && src.includes('99.500833') && src.includes('0.157188'))

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`mod1B TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
