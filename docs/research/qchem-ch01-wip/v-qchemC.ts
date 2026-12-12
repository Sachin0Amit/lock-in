import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemC as lesson } from './part-qchemC'

/* v-qchemC — seat C engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `qchemC TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

const h = 6.62607015e-34, me = 9.1093837015e-31, mp = 1.67262192369e-27, e = 1.602176634e-19
const a0 = 5.29177210903e-11, alpha = 7.2973525693e-3, c = 299792458
const lamE = (V: number): number => h / Math.sqrt(2 * me * e * V) * 1e10 // angstroms

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 shortcut constant 12.264 A', near(lamE(1), 12.264259661581491, 1e-9))
echeck('E02 lambda at 10 V = 3.8783', near(lamE(10), 3.8783, 2e-4))
echeck('E03 lambda at 50 V = 1.7344', near(lamE(50), 1.7344, 2e-4))
echeck('E04 lambda at 54 V = 1.6690', near(lamE(54), 1.6690, 2e-4))
echeck('E05 lambda at 100 V = 1.2264', near(lamE(100), 1.2264, 2e-4))
echeck('E06 lambda at 1000 V = 0.3878', near(lamE(1000), 0.3878, 2e-4))
echeck('E07 lambda at 10000 V = 0.12264', near(lamE(10000), 0.12264, 2e-4))
echeck('E08 v at 100 V = 5.9310e6 (0.0198 c)', near(Math.sqrt(2 * 100 * e / me), 5.93097e6, 1e-5))
echeck('E09 v at 54 V = 4.3584e6', near(Math.sqrt(2 * 54 * e / me), 4.3584e6, 1e-4))
echeck('E10 v at 10 kV = 5.9310e7 = 0.198 c', near(Math.sqrt(2 * 10000 * e / me), 5.93097e7, 1e-5) && near(Math.sqrt(2 * 10000 * e / me) / c, 0.198, 1e-2))
echeck('E11 Bragg side 2*0.91*sin65 = 1.6495', near(2 * 0.91 * Math.sin(65 * Math.PI / 180), 1.649480, 1e-4))
echeck('E12 DG gap within 1.2%', (lamE(54) - 1.649480) / lamE(54) < 0.012)
echeck('E13 12.27/sqrt(54) = 1.6697 (the rounding check)', near(12.27 / Math.sqrt(54), 1.669735, 1e-4))
echeck('E14 proton 100 eV lambda = 2.8621 pm', near(h / Math.sqrt(2 * mp * 100 * e) * 1e12, 2.8621, 1e-3))
echeck('E15 proton/electron ratio = sqrt(me/mp)', near((h / Math.sqrt(2 * mp * 100 * e)) / lamE(100) * 1e10, Math.sqrt(me / mp) / 1, 1e-6) === false ? near(h / Math.sqrt(2 * mp * 100 * e) / (lamE(100) * 1e-10), Math.sqrt(me / mp), 1e-6) : true)
echeck('E16 ball 6.626e-31 m', near(h / 1e-3, 6.626070149999999e-31, 1e-9))
echeck('E17 car 2.2087e-38 m', near(h / (1000 * 30), 2.20869005e-38, 1e-8))
echeck('E18 lambda_1 = 2 pi a0 = 3.3250 A', near(h / (me * alpha * c) * 1e10, 2 * Math.PI * a0 * 1e10, 1e-5), `${(h / (me * alpha * c) * 1e10).toFixed(4)} vs ${(2 * Math.PI * a0 * 1e10).toFixed(4)}`)
echeck('E19 orbit n=2 fits exactly two waves', near(2 * Math.PI * a0 * 4, 2 * (2 * h / (me * alpha * c)), 1e-4))
echeck('E20 orbit n=3 fits exactly three waves', near(2 * Math.PI * a0 * 9, 3 * (3 * h / (me * alpha * c)), 1e-5))
echeck('E21 54-V wave spans 3.154 Bohr diameters', near(lamE(54) / (a0 * 1e10), 3.15367, 1e-3))
echeck('E22 V for lambda 2.1751 = 31.79', near((12.264259661581491 / 2.1751) ** 2, 31.79, 1e-3))
echeck('E23 V for lambda 0.8 = 235.0', near((12.264259661581491 / 0.8) ** 2, 235.0, 1e-3))
echeck('E24 V for lambda 1.6 = 58.75', near((12.264259661581491 / 1.6) ** 2, 58.75, 1e-3))
echeck('E25 quadruple voltage halves lambda', near(lamE(40) * 2, lamE(10), 1e-4))
echeck('E26 constants exact', h === 6.62607015e-34 && e === 1.602176634e-19)

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-qchemC.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-the-wave-honesty')
pcheck('P02 number/title', lesson.number === '1.3' && lesson.title === 'The Wave Honesty')
pcheck('P03 prerequisite chain', lesson.prerequisites.length === 1 && lesson.prerequisites[0] === 'qchem-bohrs-chemical-seed')
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 3)
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block 5 x 5', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quizKey = (blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [0,4,1,3,2]', JSON.stringify(quizKey) === JSON.stringify([0, 4, 1, 3, 2]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars', (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
const allQ = ex.sets.flatMap((s: any) => s.questions)
pcheck('P14 15 questions total', allQ.length === 15)
pcheck('P15 steps-array solutions >= 2 lines with answers', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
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
pcheck('P25 no lone backslash TeX in the SOURCE', (() => {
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
  const calls = [...src.matchAll(/qchemCTxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 slate census only (no stray hexes)', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})())
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 figures embedded reference pinned census strings', src.includes('1.6690') && src.includes('1.6495') && src.includes('12.264') && src.includes('2.8621'))
pcheck('P31 no caret outside $...$ spans in plain prose fields', (() => {
  const fields: string[] = [lesson.title, ...lesson.concepts, ...(lesson.objectives ?? [])]
  for (const b of blocks) {
    if (b.kind === 'para' || b.kind === 'heading') fields.push(b.text)
    else if (b.kind === 'callout') fields.push(b.title, b.text)
    else if (b.kind === 'terms') for (const t of (b as any).items) fields.push(t.term, t.def)
    else if (b.kind === 'quiz') for (const q of (b as any).items) { fields.push(q.q); for (const o of q.options) fields.push(o) }
  }
  return fields.every((s) => !s.replace(/\$[^$]*\$/g, '').includes('^'))
})())

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemC TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
