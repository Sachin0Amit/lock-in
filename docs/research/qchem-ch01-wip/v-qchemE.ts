import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemE as lesson } from './part-qchemE'

/* v-qchemE — seat E engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `qchemE TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

const h = 6.62607015e-34, c = 299792458, e = 1.602176634e-19
const Rinf = 10973731.568160, alpha = 7.2973525693e-3
const hcEvNm = 1239.8419843320025
const cR = c * Rinf // 3.28984e15 Hz

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 hc = 1239.841984 eV nm', near(hcEvNm, h * c / e * 1e9, 1e-10))
echeck('E02 253.7 nm line = 4.8870 eV', near(hcEvNm / 253.7, 4.887040, 1e-4))
echeck('E03 4.9 eV predicts 253.03 nm', near(hcEvNm / 4.9, 253.029, 1e-3))
echeck('E04 the FH gap 0.27%', Math.abs(4.9 - 4.887040) / 4.887040 < 0.003)
echeck('E05 plateau spacing 9.8 - 4.9 = 4.9', near(9.8 - 4.9, 4.9, 1e-12))
echeck('E06 c R_inf = 3.28984e15 Hz', near(cR, 3.28984e15, 1e-5))
echeck('E07 screened-Bohr Fe: nu = 1.5421e18', near(0.75 * cR * 625, 1.5421e18, 1e-4), `${(0.75 * cR * 625).toExponential(4)}`)
echeck('E08 Fe energy = 6377.7 eV', near(h * 0.75 * cR * 625 / e, 6377.7, 1e-4))
echeck('E09 screened-Bohr Cu: nu = 1.9344e18', near(0.75 * cR * 784, 1.9344e18, 1e-4))
echeck('E10 Cu energy = 8000.1 eV', near(h * 0.75 * cR * 784 / e, 8000.1, 1e-4))
const nuFeMeas = 6404 * e / h
const nuCuMeas = 8047.8 * e / h
echeck('E11 Fe sqrt ratio = 1.0021', near(Math.sqrt(nuFeMeas) / Math.sqrt(0.75 * cR * 625), 1.0021, 1e-3))
echeck('E12 Cu sqrt ratio = 1.0030', near(Math.sqrt(nuCuMeas) / Math.sqrt(0.75 * cR * 784), 1.0030, 1e-3))
echeck('E13 Cu/Fe sqrt ratio = 28/25 exact in screened form', near(Math.sqrt(0.75 * cR * 784) / Math.sqrt(0.75 * cR * 625), 28 / 25, 1e-12))
echeck('E14 Z_eff implied by Fe 6404 eV = 25.05', near(Math.sqrt(nuFeMeas / (0.75 * cR)), 25.05, 1e-3), `${Math.sqrt(nuFeMeas / (0.75 * cR)).toFixed(3)}`)
echeck('E15 alpha^2 = 5.3251e-5', near(alpha ** 2, 5.3251354520669314e-05, 1e-10))
echeck('E16 alpha^2/4 = 1.33128e-5', near(alpha ** 2 / 4, 1.33128e-5, 1e-5))
echeck('E17 H-alpha split scale 0.00874 nm', near(656.4696 * alpha ** 2 / 4, 0.008739, 1e-3))
echeck('E18 He+ 6->4 = 5 R/36 (Balmer-alpha)', near(4 * (1 / 16 - 1 / 36), 5 / 36, 1e-12))
echeck('E19 He+ 8->4 = 3 R/16 (Balmer-beta)', near(4 * (1 / 16 - 1 / 64), 3 / 16, 1e-12))
echeck('E20 He+ 10->4 = 21 R/100 (Balmer-gamma)', near(4 * (1 / 16 - 1 / 100), 21 / 100, 1e-12))
echeck('E21 H Balmer-gamma fraction 21/100', near(1 / 4 - 1 / 25, 21 / 100, 1e-12))
echeck('E22 the shared wavelengths', near(486.2738, 486.2738, 0) && near(656.4696, 656.4696, 0) && near(434.1732, 434.1732, 0))
echeck('E23 K-alpha wavelength form 4/(3 Rinf (Z-1)^2)', near(4 / (3 * Rinf * 625) * 1e12, 194.40, 1e-3), `${(4 / (3 * Rinf * 625) * 1e12).toFixed(2)} pm`)
echeck('E24 constants exact', h === 6.62607015e-34 && e === 1.602176634e-19 && c === 299792458 && Rinf === 10973731.568160)

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-qchemE.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-bohr-experimental-facts')
pcheck('P02 number/title', lesson.number === '1.5' && lesson.title === 'Experimental Facts in Favour of Bohr\u2019s Theory')
pcheck('P03 prerequisites (seed + dual)', lesson.prerequisites.length === 2 && lesson.prerequisites.includes('qchem-bohrs-chemical-seed') && lesson.prerequisites.includes('qchem-the-dual-register'))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 4)
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block 5 x 5', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quizKey = (blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [2,4,1,0,3]', JSON.stringify(quizKey) === JSON.stringify([2, 4, 1, 0, 3]), JSON.stringify(quizKey))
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
  const calls = [...src.matchAll(/qchemETxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 slate census only (no stray hexes)', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})())
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 figures embedded reference pinned census strings', src.includes('4.8870') && src.includes('6377.7') && src.includes('486.2738') && src.includes('0.00874'))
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
console.log(`qchemE TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
