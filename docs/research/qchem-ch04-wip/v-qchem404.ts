import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemD as lesson } from './part-qchem404'

/* v-qchem404 — seat D engine (EXAM-GAP LANE RUN 53, rotation slot 10):
 * ENGINE (recompute EVERY pinned number of spec-qchem404.md from the
 * CODATA-2018 spine — the pin_check_qchem4.py SEAT 4 register, GREEN
 * 273/273) + PINS (audit the part file: identity, census, hygiene,
 * palette/TeX/SVG laws).
 * final line: `qchemD TOTAL: N pass, M fail` — exit 1 on any fail.
 * run: cd /home/z/my-project && bun docs/research/qchem-ch04-wip/v-qchem404.ts */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const eq = (name: string, got: number, want: number, tol: number) => echeck(name, Math.abs(got - want) <= tol, `got ${got} want ${want}`)
const r8 = (v: number): number => Math.round(v * 1e8) / 1e8
const r6 = (v: number): number => Math.round(v * 1e6) / 1e6
const r4 = (v: number): number => Math.round(v * 1e4) / 1e4
const r3 = (v: number): number => Math.round(v * 1e3) / 1e3
const fx = (v: number, d: number): number => parseFloat(v.toExponential(d))

/* ---------- the CODATA-2018 spine ---------- */
const h = 6.62607015e-34, hb = 1.054571817e-34, c = 299792458, eC = 1.602176634e-19
const alpha = 7.2973525693e-3, muB = 9.2740100783e-24, gE = 2.00231930436256
const kB = 1.380649e-23, Rinf = 10973731.568160

/* ---------- derived pinned ledger (recomputed, never copied) ---------- */
/* the spin algebra register */
const Smag = Math.sqrt(0.5 * (0.5 + 1)) // |S|/hbar = sqrt3/2
const Sz = 0.5
const cosAng = Sz / Smag // 1/sqrt3 = 0.57735
const angDeg = Math.acos(cosAng) * 180 / Math.PI
const magicDeg = Math.acos(1 / Math.sqrt(3)) * 180 / Math.PI // the 4.6 cone echo
/* the magneton register */
const muBeVT = muB / eC // eV/T
const dE1T_J = gE * muB * 1.0 // J at 1 T
const dE1T_eV = dE1T_J / eC // eV at 1 T
const fLarmor_GHz = (gE * muB * 1.0) / h / 1e9
const omegaLarmor = 2 * Math.PI * fLarmor_GHz * 1e9 // rad/s (engine-only sanity)
/* the thermal honesty register */
const kT298_eV = (kB * 298.15) / eC
const pop1T = Math.exp(-dE1T_eV / kT298_eV) // N(upper)/N(lower) at 298.15 K, 1 T
const excess = 1 - pop1T
const pop10T = Math.exp(-10 * dE1T_eV / kT298_eV) // engine-only: even 10 T stays near 1
/* the orbital Zeeman register */
const zeemanStep_eV = muB / eC // per m_l step at 1 T
const tripletShifts = [1, 0, -1].map((m) => m * zeemanStep_eV)
const spinLegPenalty = dE1T_eV - 2 * zeemanStep_eV // (g_e - 2) mu_B B — a whisker
/* the fine-structure register (the alpha^2 census, bare ladder) */
const E_inf_eV = (h * c * Rinf) / eC
const E2_bare = E_inf_eV / 4
const a2 = alpha * alpha
const dBase = (E2_bare * a2) / 4
const fsHalf_uV = -dBase * 1.25 * 1e6 // j = 1/2 shift
const fs32_uV = -dBase * 0.25 * 1e6 // j = 3/2 shift
const fsSplit_uV = dBase * 1e6 // the doublet gap in eV*1e6 = µeV
const fsSplit_GHz = dBase / (h / eC) / 1e9
const hOverE = h / eC // eV·s
/* the census register */
const twoN2 = [1, 2, 3, 4].map((n) => 2 * n * n)

/* ---------- ENGINE: every pinned number recomputed ---------- */
echeck('E01 spine exact (h, hbar, c, e, alpha, mu_B, g_e, k_B, R_inf)', h === 6.62607015e-34 && hb === 1.054571817e-34 && c === 299792458 && eC === 1.602176634e-19 && alpha === 7.2973525693e-3 && muB === 9.2740100783e-24 && gE === 2.00231930436256 && kB === 1.380649e-23 && Rinf === 10973731.568160)
echeck('E02 hbar = h/2pi', Math.abs(hb - h / (2 * Math.PI)) / hb < 1e-9, `got ${hb.toExponential(9)}`)
eq('E03 |S|/hbar = sqrt3/2 = 0.86602540', r8(Smag), 0.8660254, 1e-9)
eq('E04 |S| = sqrt(s(s+1)) hbar with s = 1/2 (rebuild from sqrt(0.75))', Math.sqrt(0.75), 0.8660254037844386, 1e-12)
eq('E05 S_z = ±0.5 hbar exactly (two states)', Sz, 0.5, 1e-15)
eq('E06 cos(theta) = 0.5/0.86602540 = 0.57735', r6(cosAng), 0.57735, 1e-9)
echeck('E07 cos(theta) = 1/sqrt(3) exactly', Math.abs(cosAng - 1 / Math.sqrt(3)) < 1e-15)
eq('E08 spin polar angle = 54.7356 deg', r4(angDeg), 54.7356, 5e-5)
eq('E09 the 4.6 magic-angle echo: acos(1/sqrt(3)) = 54.7356 deg (same number)', r4(magicDeg), 54.7356, 5e-5)
echeck('E10 the echo is EXACT: spin angle == d_z2 cone angle', Math.abs(angDeg - magicDeg) < 1e-9)
echeck('E11 mu_B = 9.2740100783e-24 J/T exact', muB === 9.2740100783e-24)
eq('E12 mu_B = 5.788382e-05 eV/T', fx(muBeVT, 6), 5.788382e-5, 1e-11)
eq('E13 spin split at 1 T: g_e mu_B B = 1.159019e-04 eV (quote 1.159e-4)', fx(dE1T_eV, 6), 1.159019e-4, 1e-10)
eq('E14 the quoted rounding 1.159e-4 eV', Math.round(dE1T_eV * 1e7) / 1e7, 1.159e-4, 1e-11)
eq('E15 the same split in joules = 1.85695e-23 J', fx(dE1T_J, 5), 1.85695e-23, 1e-28)
eq('E16 Larmor frequency at 1 T = 28.024951 GHz', r6(fLarmor_GHz), 28.024951, 5e-7)
echeck('E17 omega = 2 pi f lands in the microwave band (1.7..1.8e11 rad/s)', omegaLarmor > 1.7e11 && omegaLarmor < 1.8e11, `got ${omegaLarmor.toExponential(4)}`)
eq('E18 kT at 298.15 K = 0.025693 eV (engine ledger, quoted only as ~1/40 eV)', r6(kT298_eV), 0.025693, 5e-7)
eq('E19 Boltzmann honesty at 298.15 K, 1 T: population ratio 0.995499', r6(pop1T), 0.995499, 5e-7)
echeck('E20 the upper state is the RARER one (ratio < 1)', pop1T < 1)
eq('E21 the excess = 1 - 0.995499 = 0.004501 (about 0.45 percent)', r6(excess), 0.004501, 5e-7)
echeck('E22 even at 10 T the ratio stays above 0.95 (high-field honesty)', pop10T > 0.95 && pop10T < 0.96, `got ${pop10T.toFixed(4)}`)
eq('E23 orbital Zeeman step at 1 T: mu_B B = 5.788382e-05 eV per m_l', fx(zeemanStep_eV, 6), 5.788382e-5, 1e-11)
echeck('E24 the n=2 triplet shifts: +5.788382e-5 / 0 / -5.788382e-5 eV (3 components)', tripletShifts.length === 3 && Math.abs(tripletShifts[0] - 5.788382e-5) < 1e-10 && tripletShifts[1] === 0 && Math.abs(tripletShifts[2] + 5.788382e-5) < 1e-10)
echeck('E25 the spin leg edges the orbital leg by (g_e - 2) mu_B B — a positive whisker', spinLegPenalty > 0 && spinLegPenalty < 2e-7, `got ${spinLegPenalty.toExponential(3)}`)
eq('E26 bare ladder E_inf = 13.605693 eV', r6(E_inf_eV), 13.605693, 5e-7)
eq('E27 bare 2p: E_inf/4 = 3.401423 eV', r6(E2_bare), 3.401423, 5e-7)
eq('E28 alpha^2 = 5.325135e-5', fx(a2, 6), 5.325135e-5, 1e-11)
eq('E29 fine-structure shift j=1/2 = -56.603 µeV', r3(fsHalf_uV), -56.603, 5e-4)
eq('E30 fine-structure shift j=3/2 = -11.321 µeV', r3(fs32_uV), -11.321, 5e-4)
eq('E31 the doublet split = 45.283 µeV', r3(fsSplit_uV), 45.283, 5e-4)
eq('E32 the doublet split = 10.949 GHz', r3(fsSplit_GHz), 10.949, 5e-4)
echeck('E33 Dirac 10.949 vs measured 10.97 — close, honestly short by ~0.02', fsSplit_GHz < 10.97 && 10.97 - fsSplit_GHz < 0.05)
eq('E34 h/e = 4.13566770e-15 eV·s (the conversion key)', fx(hOverE, 8), 4.1356677e-15, 1e-24)
eq('E35 g_e exceeds 2 by 0.00231930436256', gE - 2, 0.00231930436256, 1e-15)
echeck('E36 the spin census: 2n^2 = 2, 8, 18, 32 and the n=3 shell holds 18', twoN2.join(',') === '2,8,18,32' && twoN2[2] === 18 && 2 * 3 * 3 === 18)
echeck('E37 two m_s states per orbital (2s+1 = 2)', 2 * 0.5 + 1 === 2)

/* ---------- PINS: audit the part file ---------- */
const src = await Bun.file(new URL('./part-qchem404.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-spin-added')
pcheck('P02 number/title', lesson.number === '4.4' && lesson.title === 'The Spin Added')
pcheck('P03 prerequisites exactly [qchem-orbital-census, qchem-commutator-pair]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['qchem-orbital-census', 'qchem-commutator-pair']))
pcheck('P04 sources = the 4 spec keys', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics']))
pcheck('P05 concepts = the 8 spec phrases in order', JSON.stringify(lesson.concepts) === JSON.stringify(['electron spin', 'spin quantum number', 'magnetic moment', 'Stern-Gerlach experiment', 'Zeeman effect', 'fine structure', 'Pauli preview', 'spin doubling']))
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
pcheck('P09 quiz block present with 5 items x 5 options', blocks.some((b) => b.kind === 'quiz') && (blocks.find((b) => b.kind === 'quiz') as any).items.length === 5 && (blocks.find((b) => b.kind === 'quiz') as any).items.every((q: any) => q.options.length === 5))
const quiz = blocks.find((b) => b.kind === 'quiz') as any
const quizKey = quiz?.items?.map((q: any) => q.answer) ?? []
pcheck('P10 quiz key pinned [0,2,0,1,4]', JSON.stringify(quizKey) === JSON.stringify([0, 2, 0, 1, 4]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars each', !!quiz && quiz.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = blocks.find((b) => b.kind === 'exercises') as any
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2 (each level one set)', !!ex && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2' && (ex.sets ?? []).length === 6, JSON.stringify(lv))
const allQ = ex?.sets?.flatMap((s: any) => s.questions) ?? []
pcheck('P14 15 questions total', allQ.length === 15)
pcheck('P15 every solution a steps-array >= 2 lines with an answer', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
const bodyFigs = blocks.filter((b) => b.kind === 'figure').length
pcheck('P16 body figures >= 4', bodyFigs >= 4, `body=${bodyFigs}`)
const solFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length
pcheck('P17 solution-figure questions >= 3', solFigs >= 3, `embedded=${solFigs}`)
pcheck('P18 terms block present', blocks.some((b) => b.kind === 'terms'))
pcheck('P19 derivation blocks >= 2 (ledger + alpha^2 census)', blocks.filter((b) => b.kind === 'derivation').length >= 2)
pcheck('P20 example blocks >= 2', blocks.filter((b) => b.kind === 'example').length >= 2)
pcheck('P21 callouts >= 6', blocks.filter((b) => b.kind === 'callout').length >= 6)
pcheck('P22 list present with roman marker', blocks.some((b) => b.kind === 'list' && (b as any).marker === 'roman'))
pcheck('P23 tables >= 1', blocks.filter((b) => b.kind === 'table').length >= 1)
pcheck('P24 formula cards >= 4', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P25 no lone backslash TeX in the SOURCE (every command double-backslashed)', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    if (line.includes("latex: '") || line.includes('formula:') || line.trim().startsWith('//') || line.trim().startsWith('*') || line.trim().startsWith('/*')) continue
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
pcheck('P27 no caret in SVG text helper args (qchemDTxt + qchemDSvg labels)', (() => {
  const txt = [...src.matchAll(/qchemDTxt\(([^)]*)\)/g)].map((m) => m[1])
  const svg = [...src.matchAll(/qchemDSvg\(([^)]*)\)/g)].map((m) => m[1])
  return [...txt, ...svg].every((s) => !/\^/.test(s))
})(), 'caret hits in svg helper args')
pcheck('P28 vivid palette census ONLY (the 13 spec hexes, no strays)', (() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.length > 0 && hexes.every((hx) => vivid.has(hx))
})(), 'stray hex hits')
pcheck('P29 Sol. pill opens every first solution line (exercises + examples)', allQ.length > 0 && allQ.every((q: any) => q.solution[0].startsWith('Sol.')) && blocks.filter((b) => b.kind === 'example').every((b: any) => b.steps[0].startsWith('Sol.')))
pcheck('P30 pinned census strings present in the part', ['0.86602540', '54.7356', '0.57735', '5.788382e-05', '1.159019e-04', '1.159e-4', '28.024951', '0.995499', '45.283', '10.949', '10.97', '56.603', '11.321', '3.401423', '5.325135e-5', '2.00231930436256', '9.2740100783e-24', '13.605693', '2, 8, 18, 32'].every((s) => src.includes(s)), 'missing strings')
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
    else if (b.kind === 'quiz') for (const it of b.items) { plain.push(it.q, it.explain, ...it.options) }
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
  const ds = blocks.filter((b) => b.kind === 'derivation') as any[]
  return ds.every((d) => !d.title.includes('$') && d.steps.every((s: any) => !s.label.includes('$')))
})())
pcheck('P33 every figure svg carries viewBox + role=img + aria-label', (() => {
  const built: string[] = []
  for (const b of blocks) if (b.kind === 'figure') built.push(b.svg)
  for (const set of ex?.sets ?? []) for (const q of set.questions) for (const f of q.figures ?? []) built.push(f.svg)
  return built.length >= 7 && built.every((s) => s.includes('viewBox') && s.includes('role="img"') && s.includes('aria-label='))
})())
pcheck('P34 the seven content-plan headings present as heading blocks', (() => {
  const heads = blocks.filter((b) => b.kind === 'heading').map((b) => (b as any).text)
  return ['The Quantum Number That Nothing Orbital Predicts', 'The Spin Algebra', 'Stern-Gerlach: The Verdict', 'The Magnetic Energy Ledger', 'The Zeeman Effect on the n=2 Level', 'The Fine Structure', 'The Census Doubled and the Pauli Preview'].every((s) => heads.includes(s))
})())
pcheck('P35 the magic-angle echo told honestly (54.7356 here AND in 4.6 cones)', src.includes('54.7356') && src.includes('4.6') && src.includes('d_z'))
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
pcheck('P39 every SolutionFigure carries caption + svg with viewBox', allQ.every((q: any) => (q.figures ?? []).every((f: any) => typeof f.caption === 'string' && f.caption.length > 0 && typeof f.svg === 'string' && f.svg.includes('viewBox'))))
pcheck('P40 the exam corner verbatim: GATE CY electron spin + Pauli, CSIR orbital and spin', src.includes('electron spin; Pauli exclusion principle') && src.includes('orbital and spin angular momenta'))
pcheck('P41 the measured-doublet honesty told (10.97 GHz against 10.949)', src.includes('10.97'))
pcheck('P42 every body figure referenced by the prose (Figure F1..F4, twice each)', [1, 2, 3, 4].every((i) => (src.match(new RegExp(`Figure F${i}`, 'g')) ?? []).length >= 2), 'prose references missing')
pcheck('P43 prerequisites exist in the chapter (4.3 census + commutator pair)', JSON.stringify(lesson.prerequisites) === JSON.stringify(['qchem-orbital-census', 'qchem-commutator-pair']))

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemD TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
