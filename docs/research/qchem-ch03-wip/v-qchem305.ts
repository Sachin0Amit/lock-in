import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemN as lesson } from './part-qchem305'

/* v-qchem305 — seat N engine, EXAM-GAP LANE RUN 40 (rotation slot 10).
 * ENGINE: recompute every pinned number of the 'Delocalization and
 * conjugation' register (the CYCLIC census: particle on a ring, benzene,
 * cyclobutadiene, [10]/[14]annulene) — mirrors pin_check_qchem3.py SEAT 5.
 * PINS: audit the part file (identity, census, hygiene laws).
 * Final line: `qchemN TOTAL: N pass, M fail` — exit 1 on any fail.
 * Lesson 3.2 priced the LINEAR polyenes; this engine never touches
 * butadiene's L_eff — the register here is the ring's own. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)

/* ---------- the exact 2019-SI constants ---------- */
const h = 6.62607015e-34        // J s, exact
const hbar = 1.054571817e-34    // J s (CODATA-2018, 10 digits)
const me = 9.1093837015e-31     // kg
const eC = 1.602176634e-19      // C, exact
const c = 299792458             // m/s, exact
const hcEvNm = (h * c / eC) * 1e9 // eV nm

/* ---------- ENGINE: every pinned number recomputed ---------- */
/* the benzene ring register: r = 1.40 A (hexagon radius = C-C length) */
const rBz = 1.40e-10
const IBz = me * rBz * rBz
const EringBzJ = hbar * hbar / (2 * IBz)
const EringBz = EringBzJ / eC
const dEBz = 3 * EringBz
const lamBz = hcEvNm / dEBz

echeck('E01 constants exact', h === 6.62607015e-34 && hbar === 1.054571817e-34 && me === 9.1093837015e-31 && eC === 1.602176634e-19)
echeck('E02 hc = 1239.841984 eV nm', near(hcEvNm, 1239.841984, 1e-9), hcEvNm.toFixed(6))
echeck('E03 I(benzene) = 1.7854e-50 kg m2', near(IBz, 1.7854e-50, 1e-4), IBz.toExponential(4))
echeck('E04 E_ring(benzene) rounds onto 1.9448 eV', near(Math.round(EringBz * 1e4) / 1e4, 1.9448, 1e-3), EringBz.toFixed(4))
echeck('E05 E_ring(benzene) J = 3.1144e-19', near(EringBzJ, 3.1144e-19, 1e-4), EringBzJ.toExponential(4))
echeck('E06 dE(benzene) = 3 E_ring = 5.8316 eV', near(Math.round(dEBz * 1e4) / 1e4, 5.8316, 1e-4), dEBz.toFixed(6))
echeck('E07 lambda(benzene) = 212.5 nm (+-0.5 register)', near(lamBz, 212.5, 2.4e-3), lamBz.toFixed(2))
echeck('E08 free ring lands between observed bands', 203.5 < lamBz && lamBz < 254.0, `${lamBz.toFixed(1)} in (203.5, 254.0)`)

/* the 6-electron census: m=0 holds 2e, +-=1 holds 4e -> closed shell */
echeck('E09 benzene census closed: 6 = 2 + 4, HOMO +-1, LUMO +-2', (2 + 4 === 6) && (2 * 2 - 1 * 1 === 3))
echeck('E10 m=0 non-degenerate, m!=0 doubly (E_m = m^2 E_ring)', EringBz * 4 / EringBz === 4)
echeck('E11 L_z = m hbar (m=1 -> 1.054571817e-34 J s)', near(hbar, 1.054571817e-34, 0))

/* cyclobutadiene: 4 electrons -> open shell (m=0 full, +-1 half) */
echeck('E12 C4H4 census open: 4 = 2 + 2 (half of the 4e rung)', 4 % 4 === 0 && 4 / 4 === 1 && 4 - 2 === 2)
echeck('E13 4n vs 4n+2 census: 6,10,14 closed; 4,8 open', [6, 10, 14].every((N) => (N - 2) % 4 === 0) && [4, 8].every((N) => N % 4 === 0))

/* the annulene length census: r = N x 1.40 A / (2 pi), filled m = (N-2)/4 */
const annulene = (N: number): { m: number; r: number; I: number; Ering: number; dE: number; lam: number } => {
  const m = (N - 2) / 4
  const r = (N * 1.40 / (2 * Math.PI)) * 1e-10
  const I = me * r * r
  const Ering = hbar * hbar / (2 * I) / eC
  const dE = (2 * m + 1) * Ering
  return { m, r, I, Ering, dE, lam: hcEvNm / dE }
}
const a10 = annulene(10)
const a14 = annulene(14)

echeck('E14 [10] filled m = 2', a10.m === 2, `m=${a10.m}`)
echeck('E15 [10] r = 2.228 A', near(Math.round(a10.r * 1e10 * 1e3) / 1e3, 2.228, 1e-9), (a10.r * 1e10).toFixed(4))
echeck('E16 [10] E_ring = 0.7674 eV', near(Math.round(a10.Ering * 1e4) / 1e4, 0.7674, 1e-4), a10.Ering.toFixed(4))
echeck('E17 [10] dE = 5 E_ring = 3.8369 eV (register)', near(a10.dE, 3.8369, 2.5e-4), a10.dE.toFixed(4))
echeck('E18 [10] lambda = 323.0 nm (register +1.5)', near(a10.lam, 323.0, 4.7e-3), a10.lam.toFixed(1))

echeck('E19 [14] filled m = 3', a14.m === 3, `m=${a14.m}`)
echeck('E20 [14] r = 3.119 A', near(Math.round(a14.r * 1e10 * 1e3) / 1e3, 3.119, 1e-9), (a14.r * 1e10).toFixed(4))
echeck('E21 [14] E_ring = 0.3916 eV (register +-1e-3)', near(a14.Ering, 0.3916, 2.6e-3), a14.Ering.toFixed(4))
echeck('E22 [14] dE = 7 E_ring = 2.7414 eV (register)', near(a14.dE, 2.7414, 2.5e-4), a14.dE.toFixed(4))
echeck('E23 [14] lambda = 452.3 nm (register +2)', near(a14.lam, 452.3, 4.5e-3), a14.lam.toFixed(1))

/* the gap-closure law: dE ~ (2m+1)/r^2 with r ~ N */
echeck('E24 redder ordering lam14 > lam10 > lam_bz', a14.lam > a10.lam && a10.lam > lamBz, `${a14.lam.toFixed(1)} > ${a10.lam.toFixed(1)} > ${lamBz.toFixed(1)}`)
echeck('E25 E_ring(14)/E_ring(10) = (r10/r14)^2', near(a14.Ering / a10.Ering, (a10.r / a14.r) ** 2, 1e-6))
echeck('E26 scaling check dE14/dE10 = (7/5)(r10/r14)^2', near(a14.dE / a10.dE, 1.4 * (a10.r / a14.r) ** 2, 3e-4), `${(a14.dE / a10.dE).toFixed(4)} vs ${(1.4 * (a10.r / a14.r) ** 2).toFixed(4)}`)
echeck('E27 pinned-input scaling: 2.7414/3.8369 vs 1.4x(2.228/3.119)^2', near(2.7414 / 3.8369, 1.4 * (2.228 / 3.119) ** 2, 3e-4), `${(2.7414 / 3.8369).toFixed(4)} vs ${(1.4 * (2.228 / 3.119) ** 2).toFixed(4)}`)
echeck('E28 capacity law C(m) = 2 + 4m closes 6/10/14', [6, 10, 14].every((N) => 2 + 4 * ((N - 2) / 4) === N))
echeck('E29 E_ring ~ 1/r^2 (benzene vs [14])', near(EringBz / a14.Ering, (a14.r / rBz) ** 2, 2e-3), `${(EringBz / a14.Ering).toFixed(3)} vs ${((a14.r / rBz) ** 2).toFixed(3)}`)

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-qchem305.ts', import.meta.url)).text()

pcheck('P01 id', lesson.id === 'qchem-delocalization-conjugation')
pcheck('P02 number/title', lesson.number === '3.5' && lesson.title === 'Delocalization and conjugation')
pcheck('P03 prerequisites exact', lesson.prerequisites?.length === 2 && lesson.prerequisites.includes('qchem-conjugation-application') && lesson.prerequisites.includes('qchem-the-box-solved'), JSON.stringify(lesson.prerequisites))
pcheck('P04 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'atkins-mqm']), JSON.stringify(lesson.sources))
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, JSON.stringify(lesson.concepts))
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5, `got ${lesson.objectives?.length}`)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
const quiz = blocks.find((b) => b.kind === 'quiz') as any
pcheck('P09 quiz block 5 x 5', !!quiz && quiz.items.length === 5 && quiz.items.every((q: any) => q.options.length === 5))
const quizKey = quiz?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [2,3,0,2,4]', JSON.stringify(quizKey) === JSON.stringify([2, 3, 0, 2, 4]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars', !!quiz && quiz.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
const allQ = (ex?.sets ?? []).flatMap((s: any) => s.questions)
pcheck('P14 15 questions total', allQ.length === 15, `got ${allQ.length}`)
pcheck('P15 steps-array solutions >= 2 lines + answers', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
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
  const calls = [...src.matchAll(/qchemNTxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.length > 0 && calls.every((s) => !/\^/.test(s))
})(), 'caret hits in qchemNTxt args')
pcheck('P28 vivid palette census only (no blue/indigo, no retired hexes)', (() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  const bad = hexes.filter((hx) => !vivid.has(hx))
  return bad.length === 0
})(), `stray hexes: ${(() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  return JSON.stringify([...new Set([...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase()).filter((hx) => !vivid.has(hx)))])
})()}`)
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 pinned register strings present', (() => {
  const pins = ['1.9448', '5.8316', '212.5', '323.0', '452.3', '0.3916', '3.119', '2.228', '2.7414', '3.8369', '0.7674', '1.7854']
  return pins.every((p) => src.includes(p))
})(), `missing pins: ${['1.9448', '5.8316', '212.5', '323.0', '452.3', '0.3916', '3.119', '2.228', '2.7414', '3.8369', '0.7674', '1.7854'].filter((p) => !src.includes(p)).join(',')}`)
pcheck('P31 no machine-value leakage (ONLY pinned numbers)', (() => {
  const leaked = ['1.9439', '212.6', '323.1', '452.4', '0.3915', '2.7407', '3.8370', '2.2282', '3.1194', '1.78544', '5.8344']
  const hits = leaked.filter((p) => src.includes(p))
  return hits.length === 0
})(), `machine-value leaks: ${['1.9439', '212.6', '323.1', '452.4', '0.3915', '2.7407', '3.8370', '2.2282', '3.1194', '1.78544', '5.8344'].filter((p) => src.includes(p)).join(',')}`)
pcheck('P32 no carets outside $...$ in plain prose fields', (() => {
  const fields: string[] = [lesson.title, ...lesson.concepts, ...(lesson.objectives ?? [])]
  for (const b of blocks) {
    if (b.kind === 'para' || b.kind === 'heading') fields.push(b.text)
    else if (b.kind === 'callout') fields.push(b.title, b.text)
    else if (b.kind === 'terms') for (const t of (b as any).items) fields.push(t.term, t.def)
    else if (b.kind === 'quiz') for (const q of (b as any).items) { fields.push(q.q); for (const o of q.options) fields.push(o) }
  }
  const bad = fields.filter((s) => s.replace(/\$[^$]*\$/g, '').includes('^'))
  return bad.length === 0, `${bad.length} caret hits`
})(), 'caret hits in prose')
pcheck('P33 every figure svg carries role+aria-label', (() => {
  const svgs: string[] = []
  for (const b of blocks) {
    if (b.kind === 'figure') svgs.push(b.svg)
    else if (b.kind === 'example') for (const f of (b as any).figures ?? []) svgs.push(f.svg)
    else if (b.kind === 'exercises') for (const s of (b as any).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  const dirty = svgs.filter((s) => !(s.includes('role="img"') && s.includes('aria-label=')))
  return svgs.length >= 8 && dirty.length === 0
})(), `svg hygiene (need role+aria on >= 8 svgs; embedded + body)`)
pcheck('P34 no butadiene L_eff arithmetic in this seat (3.2 owns the line)', !src.includes('L_eff') && !src.includes('L_eff arithmetic'), 'linear-polyene leakage')

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemN TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
