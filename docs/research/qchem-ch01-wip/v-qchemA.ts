import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemA as lesson } from './part-qchemA'

/* v-qchemA — seat A engine: ENGINE (recompute every pinned number) + PINS (audit the part)
 * final line: `qchemA TOTAL: N pass, M fail` — exit 1 on any fail */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

const h = 6.62607015e-34, c = 299792458, e = 1.602176634e-19, R = 8.31446261815324
const hcEvNm = h * c / e * 1e9

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 hc = 1239.841984 eV nm', near(hcEvNm, 1239.8419843320025, 1e-10))
echeck('E02 threshold Cs 2.14 -> 579.37 nm', near(hcEvNm / 2.14, 579.37, 1e-3))
echeck('E03 threshold Zn 4.3 -> 288.34 nm', near(hcEvNm / 4.3, 288.34, 1e-3))
echeck('E04 threshold Pt 6.35 -> 195.25 nm', near(hcEvNm / 6.35, 195.25, 1e-3))
echeck('E05 2.50 eV on Cs: KE = 0.360 eV', near(2.50 - 2.14, 0.36, 1e-12))
echeck('E06 434.1719 nm photon = 2.855648 eV', near(hcEvNm / 434.1719, 2.855648, 1e-5))
echeck('E07 434.17 on Cs: KE = 0.715648 eV', near(hcEvNm / 434.1719 - 2.14, 0.715648, 1e-5))
echeck('E08 Balmer-alpha 1.889182 < 2.14 (no emission)', 1.889182 < 2.14)
echeck('E09 Balmer-beta KE on Cs = 0.40968', near(2.54968 - 2.14, 0.40968, 1e-6))
echeck('E10 Balmer-alpha short by 0.250818', near(2.14 - 1.889182, 0.250818, 1e-6))
echeck('E11 3R = 24.9434', near(3 * R, 24.943387854, 1e-7))
const x4 = 4.0, x1 = 1.0
const frac = (x: number): number => x * x * Math.exp(x) / Math.pow(Math.exp(x) - 1, 2)
echeck('E12 Einstein fraction x=4 = 0.30409', near(frac(4), 0.30409, 1e-5))
echeck('E13 Cv(T=thE/4) = 7.5850', near(frac(4) * 3 * R, 7.5850, 1e-3))
echeck('E14 Einstein fraction x=1 = 0.92067', near(frac(1), 0.92067, 1e-5))
echeck('E15 Cv(T=thE) = 22.9647', near(frac(1) * 3 * R, 22.9647, 1e-3))
echeck('E16 e^4 = 54.598150', near(Math.exp(4), 54.598150, 1e-6))
echeck('E17 (e^4-1)^2 = 2872.76', near(Math.pow(Math.exp(4) - 1, 2), 2872.76, 1e-4))
echeck('E18 high-T limit -> 1', near(frac(1e-4), 1, 1e-3))
echeck('E19 Balmer formula n=3 = 656.208', near(364.56 * 9 / 5, 656.208, 1e-4))
echeck('E20 Balmer formula n=4 = 486.08', near(364.56 * 16 / 12, 486.08, 1e-4))
echeck('E21 Balmer formula n=5 = 434.00', near(364.56 * 25 / 21, 434.0, 1e-4))
echeck('E19b fit vs catalog (n=3..6) all within 5e-4', [656.2852, 486.2737, 434.1719, 410.174].every((cat, k) => Math.abs(364.56 * [9 / 5, 16 / 12, 25 / 21, 36 / 32][k] - cat) / cat < 5e-4))
echeck('E19c 656.2852 nm photon = 1.889182 eV (air line)', near(hcEvNm / 656.2852, 1.889182, 1e-5))
echeck('E19d 486.2737 nm photon = 2.549679 eV (air line)', near(hcEvNm / 486.2737, 2.549679, 1e-5))
echeck('E22 Balmer n=6: 364.56*36/32 = 410.13', near(364.56 * 36 / 32, 410.13, 1e-4))
echeck('E23 500 nm photon = 2.4797 eV', near(hcEvNm / 500, 2.4797, 1e-4))
echeck('E24 500 nm on Cs: KE = 0.3397 eV', near(hcEvNm / 500 - 2.14, 0.3397, 1e-3))
echeck('E25 25/21 = 1.190476', near(25 / 21, 1.190476, 1e-6))
echeck('E26 h exact', h === 6.62607015e-34 && e === 1.602176634e-19 && c === 299792458)

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-qchemA.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-the-crisis-registers')
pcheck('P02 number/title', lesson.number === '1.1' && lesson.title === 'The Crisis Registers')
pcheck('P03 prerequisites (the two mod anchors)', lesson.prerequisites.length === 2 && lesson.prerequisites.includes('mod-the-classical-failure') && lesson.prerequisites.includes('mod-plancks-postulate'))
pcheck('P04 sources declared', (lesson.sources?.length ?? 0) >= 3)
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8)
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block present with 5 items x 5 options', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quizKey = (blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [1,3,2,0,4]', JSON.stringify(quizKey) === JSON.stringify([1, 3, 2, 0, 4]), JSON.stringify(quizKey))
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
  const calls = [...src.matchAll(/qchemATxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 slate census only (no stray hexes)', (() => {
  const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.every((hx) => slate.has(hx))
})())
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 figures embedded reference pinned census strings', src.includes('579.37') && src.includes('7.5850') && src.includes('434.1719') && src.includes('24.9434'))
pcheck('P31 no caret outside $...$ spans in plain prose fields (superscript notation law)', (() => {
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
console.log(`qchemA TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
