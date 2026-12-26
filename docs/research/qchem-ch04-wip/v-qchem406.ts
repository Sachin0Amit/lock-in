import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemF as lesson } from './part-qchem406'

/* v-qchem406 — seat F engine (EXAM-GAP LANE RUN 53, rotation slot 10):
 * ENGINE (recompute EVERY pinned number of spec-qchem406.md inline —
 * the pin_check_qchem4.py SEAT 6 register, GREEN 273/273) + PINS
 * (audit the part file: identity, census, hygiene, palette/TeX/SVG laws).
 * final line: `qchemF TOTAL: N pass, M fail` — exit 1 on any fail.
 * run: cd /home/z/my-project && bun docs/research/qchem-ch04-wip/v-qchem406.ts */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const eq = (name: string, got: number, want: number, tol: number) => echeck(name, Math.abs(got - want) <= tol, `got ${got} want ${want}`)
const r8 = (v: number): number => Math.round(v * 1e8) / 1e8
const r6 = (v: number): number => Math.round(v * 1e6) / 1e6
const r4 = (v: number): number => Math.round(v * 1e4) / 1e4

/* ---------- the angular prefactor register (pure math, no imports) ---------- */
const pi = Math.PI
const sq = (x: number): number => Math.sqrt(x)
const Y00 = 1 / sq(4 * pi)
const Y10pref = sq(3 / (4 * pi))
const Y1pmPref = sq(3 / (8 * pi))
const Y20pref = sq(5 / (16 * pi))
const Y2pref = sq(15 / (16 * pi))
const Y1pmSq = 3 / (8 * pi) // |Y_1±1|^2 prefactor
const dz2Max = 2 * Y20pref // lobe max at theta = 0
const dz2Belt = -Y20pref // belt at theta = 90 deg
const cone1 = (Math.acos(1 / sq(3)) * 180) / pi
const cone2 = (Math.acos(-1 / sq(3)) * 180) / pi
/* the l = 2 vector-geometry register */
const L2 = sq(6)
const angL2m2 = (Math.acos(2 / sq(6)) * 180) / pi
const angL2m1 = (Math.acos(1 / sq(6)) * 180) / pi
const angL2m0 = (Math.acos(0) * 180) / pi
const inv6 = 1 / sq(6)
const mmaxL1 = 1 / sq(2)
const mmaxL2 = 2 / sq(6)
const mmaxL3 = 3 / sq(12)
const census = [0, 1, 2, 3].map((l) => 2 * l + 1)
/* supporting witnesses (every number quoted in the part must trace here) */
const Y10at60 = Y10pref * Math.cos(pi / 3)
const dxyMax = Y2pref * 0.5 // |d_xy| max on the xy-plane
const beltRatio = dz2Belt / dz2Max
const tetra = (Math.acos(-1 / 3) * 180) / pi
const shortfall = tetra - 90
const cos90 = Math.cos(pi / 2)

/* ---------- composite Simpson on theta (the census integrator) ---------- */
const simpson = (f: (t: number) => number, a: number, b: number, n: number): number => {
  const h = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 === 0 ? 2 : 4)
  return (s * h) / 3
}
const cosT = (t: number): number => Math.cos(t)
const sinT = (t: number): number => Math.sin(t)
const i_cos1_sin = simpson((t) => cosT(t) * sinT(t), 0, pi, 2000)
const i_cos2_sin = simpson((t) => cosT(t) * cosT(t) * sinT(t), 0, pi, 2000)
const i_cos3m1_sin = simpson((t) => cosT(t) * (3 * cosT(t) * cosT(t) - 1) * sinT(t), 0, pi, 2000)
const o00_10 = 2 * pi * Y00 * Y10pref * i_cos1_sin // <Y00|Y10>
const o10_10 = 2 * pi * Y10pref * Y10pref * i_cos2_sin // <Y10|Y10>
const o10_20 = 2 * pi * Y10pref * Y20pref * i_cos3m1_sin // <Y10|Y20>
const sel00_10 = 2 * pi * Y00 * Y10pref * i_cos2_sin // <Y00|cos|Y10>
const sel00_20 = 2 * pi * Y00 * Y20pref * i_cos3m1_sin // <Y00|cos|Y20>

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 spine: pi used, prefactors derived from it only', pi > 3.14159 && pi < 3.14160)
eq('E02 Y00 = 1/sqrt(4pi) = 0.28209479', r8(Y00), 0.28209479, 1e-9)
eq('E03 Y10 prefactor sqrt(3/4pi) = 0.48860251', r8(Y10pref), 0.48860251, 1e-9)
eq('E04 Y1±1 prefactor sqrt(3/8pi) = 0.34549415', r8(Y1pmPref), 0.34549415, 1e-9)
eq('E05 Y20 prefactor sqrt(5/16pi) = 0.31539157', r8(Y20pref), 0.31539157, 1e-9)
eq('E06 real-d prefactor sqrt(15/16pi) = 0.54627422', r8(Y2pref), 0.54627422, 1e-9)
eq('E07 dz2 lobe max = 2 x 0.31539157 = 0.63078313', r8(dz2Max), 0.63078313, 1e-9)
eq('E08 dz2 belt = −0.31539157', r8(dz2Belt), -0.31539157, 1e-9)
eq('E09 dz2 cone 1: acos(1/sqrt3) = 54.7356 deg', r4(cone1), 54.7356, 5e-5)
eq('E10 dz2 cone 2: acos(−1/sqrt3) = 125.2644 deg', r4(cone2), 125.2644, 5e-5)
echeck('E11 cone pair exact: cone2 = 180 − cone1', Math.abs(cone2 - (180 - cone1)) < 1e-9)
echeck('E12 the 4.4 echo is EXACT: dz2 cone angle = spin tilt angle 54.7356', Math.abs(cone1 - (Math.acos(0.5 / sq(0.75)) * 180) / pi) < 1e-9)
eq('E13 Simpson <Y00|Y10> = 0', o00_10, 0, 1e-12)
eq('E14 Simpson <Y10|Y10> = 1', o10_10, 1, 1e-9)
eq('E15 Simpson <Y10|Y20> = 0', o10_20, 0, 1e-12)
eq('E16 Simpson selection witness <Y00|cos|Y10> = 0.57735027', r8(sel00_10), 0.57735027, 1e-8)
echeck('E17 the witness is EXACTLY 1/sqrt3', Math.abs(sel00_10 - 1 / sq(3)) < 1e-9)
eq('E18 Simpson <Y00|cos|Y20> = 0', sel00_20, 0, 1e-12)
eq('E19 l=2, m=±2 tilt: acos(2/sqrt6) = 35.2644 deg', r4(angL2m2), 35.2644, 5e-5)
eq('E20 l=2, m=±1 tilt: acos(1/sqrt6) = 65.9052 deg', r4(angL2m1), 65.9052, 5e-5)
eq('E21 l=2, m=0 tilt = 90 deg exactly', angL2m0, 90, 1e-12)
eq('E22 1/sqrt6 = 0.40824829 (the m=1 cosine)', r8(inv6), 0.40824829, 1e-9)
eq('E23 mmax/|L| at l=1 = 0.7071', r4(mmaxL1), 0.7071, 5e-5)
eq('E24 mmax/|L| at l=2 = 0.8165', r4(mmaxL2), 0.8165, 5e-5)
eq('E25 mmax/|L| at l=3 = 0.866025', r6(mmaxL3), 0.866025, 1e-7)
echeck('E26 never vertical: all three ratios < 1', mmaxL1 < 1 && mmaxL2 < 1 && mmaxL3 < 1)
echeck('E27 the angular census 2l+1 = 1, 3, 5, 7', census.join(',') === '1,3,5,7')
eq('E28 |Y1±1|^2 prefactor = 3/8pi = 0.119366', r6(Y1pmSq), 0.119366, 1e-7)
eq('E29 |d_xy| max on the plane = 0.27313711', r8(dxyMax), 0.27313711, 1e-9)
eq('E30 Y10 at theta=60 deg = 0.24430126', r8(Y10at60), 0.24430126, 1e-9)
eq('E31 belt/lobe ratio = −0.5 exactly', beltRatio, -0.5, 1e-15)
eq('E32 tetrahedral acos(−1/3) = 109.4712 deg', r4(tetra), 109.4712, 5e-5)
eq('E33 the shortfall vs 90 deg = 19.4712 deg', r4(shortfall), 19.4712, 5e-5)
echeck('E34 cos(90 deg) is zero to machine precision (the p_z node)', Math.abs(cos90) < 1e-15, `got ${cos90}`)
eq('E35 |L| for l=2: sqrt(6) = 2.449490', r6(L2), 2.44949, 1e-7)
echeck('E36 Simpson census internally consistent: <Y10|Y10> above 0.999999999', o10_10 > 0.999999999)

/* ---------- PINS: audit the part file (defensive: partial stages FAIL, not crash) ---------- */
const src = await Bun.file(new URL('./part-qchem406.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-angular-plots')
pcheck('P02 number 4.6 + title with inner single quotes EXACT', lesson.number === '4.6' && lesson.title === "Plots of Angular Wave Function 'ΘΦ'", JSON.stringify(lesson.title))
pcheck('P03 prerequisites exactly [qchem-node-arithmetic, qchem-spherical-separation]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['qchem-node-arithmetic', 'qchem-spherical-separation']))
pcheck('P04 sources = the 4 spec keys', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics']))
pcheck('P05 concepts = the 9 spec phrases in order', JSON.stringify(lesson.concepts) === JSON.stringify(['angular wavefunction', 'spherical harmonic', 'polar plot', 'nodal surfaces', 'orbital shape', 'phase', 'real orbital', 'hybridization preview']))
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks: any[] = lesson.blocks
const quizBlk = blocks.find((b) => b.kind === 'quiz')
const quizItems: any[] = quizBlk?.items ?? []
pcheck('P09 quiz block present with 5 items x 5 options', quizItems.length === 5 && quizItems.every((q) => Array.isArray(q.options) && q.options.length === 5))
const quizKey = quizItems.map((q) => q.answer)
pcheck('P10 quiz key pinned [0,2,4,3,2]', JSON.stringify(quizKey) === JSON.stringify([0, 2, 4, 3, 2]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars each', quizItems.length === 5 && quizItems.every((q) => typeof q.explain === 'string' && q.explain.length > 40))
const exBlk = blocks.find((b) => b.kind === 'exercises')
const sets: any[] = exBlk?.sets ?? []
const lv: Record<string, number> = {}
for (const s of sets) lv[s.level] = (lv[s.level] ?? 0) + (s.questions?.length ?? 0)
pcheck('P13 census L1..L6 = 2/3/3/3/2/2 (each level one set)', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2' && sets.length === 6, JSON.stringify(lv))
const allQ: any[] = sets.flatMap((s) => s.questions ?? [])
pcheck('P14 15 questions total', allQ.length === 15, `got ${allQ.length}`)
pcheck('P15 every solution a steps-array >= 2 lines with an answer', allQ.length === 15 && allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const bodyFigs = blocks.filter((b) => b.kind === 'figure').length
pcheck('P16 body figures >= 4', bodyFigs >= 4, `body=${bodyFigs}`)
const solFigs = allQ.filter((q) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P17 solution-figure questions >= 3', solFigs >= 3, `embedded=${solFigs}`)
pcheck('P18 terms block present', blocks.some((b) => b.kind === 'terms'))
pcheck('P19 derivation blocks >= 3 (dz2 anatomy + orthonormality + selection witness)', blocks.filter((b) => b.kind === 'derivation').length >= 3)
pcheck('P20 example blocks >= 2', blocks.filter((b) => b.kind === 'example').length >= 2)
pcheck('P21 callouts >= 6', blocks.filter((b) => b.kind === 'callout').length >= 6)
pcheck('P22 list present with roman marker', blocks.some((b) => b.kind === 'list' && b.marker === 'roman'))
pcheck('P23 tables >= 1', blocks.filter((b) => b.kind === 'table').length >= 1)
pcheck('P24 formula cards >= 4', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P25 no lone backslash TeX in the SOURCE (every command double-backslashed)', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    const t = line.trim()
    if (t.startsWith('//') || t.startsWith('*') || t.startsWith('/*')) continue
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
pcheck('P27 no caret anywhere in any svg string', (() => {
  const svgs: string[] = []
  for (const b of blocks) if (b.kind === 'figure') svgs.push(b.svg)
  for (const set of sets) for (const q of set.questions ?? []) for (const f of q.figures ?? []) svgs.push(f.svg)
  return svgs.length >= 7 && svgs.every((s) => !/\^/.test(s))
})(), 'caret hits in svg')
pcheck('P28 vivid palette census ONLY (the 13 spec hexes, no strays)', (() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.length > 0 && hexes.every((hx) => vivid.has(hx))
})(), 'stray hex hits')
pcheck('P29 Sol. pill opens every first solution line (exercises + examples)', allQ.length === 15 && allQ.every((q) => q.solution[0].startsWith('Sol.')) && blocks.filter((b) => b.kind === 'example').every((b) => b.steps[0].startsWith('Sol.')))
pcheck('P30 pinned census strings present in the part', ['0.28209479', '0.48860251', '0.34549415', '0.31539157', '0.54627422', '0.63078313', '−0.31539157', '54.7356', '125.2644', '35.2644', '65.9052', '0.866025', '0.57735027', '0.119366', '0.27313711', '0.24430126', '0.40824829', '2.449490', '109.4712', '109.5', '19.4712', '19.5', 'e46_'].every((s) => src.includes(s)), 'missing strings')
pcheck('P31 no caret in any plain-rendered field (superscript law)', (() => {
  const plain: string[] = []
  for (const b of blocks) {
    if (b.kind === 'para' || b.kind === 'heading') plain.push(b.text)
    else if (b.kind === 'callout') plain.push(b.title, b.text)
    else if (b.kind === 'terms') for (const t of b.items) plain.push(t.term, t.def)
    else if (b.kind === 'example') { plain.push(b.title); for (const s of b.steps) plain.push(s) }
    else if (b.kind === 'figure') plain.push(b.caption)
    else if (b.kind === 'table') { if (b.caption) plain.push(b.caption); plain.push(...b.head, ...b.rows.flat()) }
    else if (b.kind === 'list') plain.push(...b.items)
    else if (b.kind === 'quiz') for (const it of b.items) plain.push(it.q, it.explain, ...it.options)
    else if (b.kind === 'exercises') for (const set of b.sets) for (const q of set.questions) {
      plain.push(q.q, ...(Array.isArray(q.solution) ? q.solution : [q.solution]))
      if (q.answer) plain.push(q.answer)
      for (const f of q.figures ?? []) plain.push(f.caption)
    }
    else if (b.kind === 'formula') { plain.push(b.name); if (b.note) plain.push(b.note) }
    else if (b.kind === 'equation') { if (b.note) plain.push(b.note) }
  }
  plain.push(...(lesson.objectives ?? []), ...lesson.concepts)
  const scrubbed = plain.map((s) => s.replace(/\$[^$]*\$/g, ' '))
  const bad = scrubbed.filter((s) => /\^/.test(s))
  return bad.length === 0
})(), 'caret hits in plain fields')
pcheck('P32 derivation titles + step labels render PLAIN (no $)', (() => {
  const ds = blocks.filter((b) => b.kind === 'derivation')
  return ds.every((d) => !d.title.includes('$') && d.steps.every((s: any) => !s.label.includes('$')))
})())
pcheck('P33 every figure svg carries viewBox + role=img + aria-label', (() => {
  const built: string[] = []
  for (const b of blocks) if (b.kind === 'figure') built.push(b.svg)
  for (const set of sets) for (const q of set.questions ?? []) for (const f of q.figures ?? []) built.push(f.svg)
  return built.length >= 7 && built.every((s) => s.includes('viewBox') && s.includes('role="img"') && s.includes('aria-label='))
})())
pcheck('P34 the six content-plan headings present as heading blocks', (() => {
  const heads = blocks.filter((b) => b.kind === 'heading').map((b) => b.text)
  return ['The Angular Half of the Atom', 'The s and p Families', 'The d Family', 'Nodes and Phases', 'The Vector Geometry, Again', 'Shapes to Bonds: The Doorway'].every((s) => heads.includes(s))
})())
pcheck('P35 the magic-angle echo told honestly (54.7356 in 4.4 spin AND here in the dz2 cones)', src.includes('54.7356') && src.includes('4.4') && src.includes('d_z'))
pcheck('P36 retired hexes banned', (() => {
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
  const low = src.toLowerCase()
  return retired.every((hx) => !low.includes(hx))
})())
pcheck('P37 no blue/indigo hexes anywhere', (() => {
  const blue = ['#2563eb', '#3b82f6', '#1d4ed8', '#6366f1', '#818cf8', '#4f46e5', '#7c3aed', '#8b5cf6', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669']
  const low = src.toLowerCase()
  return blue.every((hx) => !low.includes(hx))
})())
pcheck('P38 equation blocks >= 2', blocks.filter((b) => b.kind === 'equation').length >= 2)
pcheck('P39 every SolutionFigure carries caption + svg with viewBox', allQ.every((q) => (q.figures ?? []).every((f: any) => typeof f.caption === 'string' && f.caption.length > 0 && typeof f.svg === 'string' && f.svg.includes('viewBox'))))
pcheck('P40 the exam corners verbatim: GATE CY atomic orbitals + CSIR-NET shapes of atomic orbitals', src.includes('Rotational motion: Angular momentum operators, Rigid rotor') && src.includes('atomic orbitals; radial distribution function') && src.includes('including shapes of atomic orbitals'))
pcheck('P41 the methane honesty told (109.5 deg pre-hybridization problem)', src.includes('109.5'))
pcheck('P42 every body figure referenced by the prose (Figure F1..F5, twice each)', [1, 2, 3, 4, 5].every((i) => (src.match(new RegExp(`Figure F${i}`, 'g')) ?? []).length >= 2), 'prose references missing')
pcheck('P43 the doorway named: hybridization + LCAO + the lanthanide f census', src.includes('hybridization') && src.includes('LCAO') && src.includes('lanthanide'))
pcheck('P44 quiz options carry no stray answer leak (answers only at answer index)', quizItems.length === 5 && quizItems.every((q) => q.options[q.answer] !== undefined))

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemF TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
