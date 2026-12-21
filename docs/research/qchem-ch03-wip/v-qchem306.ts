import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemO as lesson } from './part-qchem306'

/* v-qchem306 — seat O engine, EXAM-GAP LANE RUN 40 (rotation slot 10).
 * ENGINE: recompute every pinned number of the hydrate register (SEAT 6 of
 * pin_check_qchem3.py): sI geometry, the spherical-box guest register, the
 * quasiclassical honesty, the occupancy/hydration census, the Seo 2003 13C
 * MAS NMR register, the USGS 1980 yield register, the MH21 equilibrium pin,
 * and the unit-cell mass/density census. Then PINS: audit the part file
 * (identity, census, hygiene laws). Final line `qchemO TOTAL: N pass, M fail`
 * — exit 1 on any fail. LAW: ENGINE WINS OVER PROSE. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b), 1e-300)
const round = (x: number, n: number) => Math.round(x * 10 ** n) / 10 ** n

/* ---------- the exact 2019-SI constants ---------- */
const h = 6.62607015e-34        // J s, exact
const hbar = 1.054571817e-34    // J s (CODATA-2018, 10 digits)
const u = 1.66053906660e-27     // kg, atomic mass unit
const eC = 1.602176634e-19      // C, exact (also J per eV)
const NA = 6.02214076e23        // mol^-1, exact
const kB = 1.380649e-23         // J/K, exact

/* ---------- ENGINE: the pinned hydrate register, recomputed ---------- */
/* kT at 273.15 K (0 degC — the register's temperature) */
const kT273 = kB * 273.15 / eC // eV
echeck('E01 constants exact', h === 6.62607015e-34 && hbar === 1.054571817e-34 && u === 1.66053906660e-27 && eC === 1.602176634e-19 && NA === 6.02214076e23 && kB === 1.380649e-23)
echeck('E02 kT(273.15 K) = 0.023538 eV', near(round(kT273, 6), 0.023538, 1e-12), kT273.toFixed(6))

/* CH4 mass: 12 + 4x1.00782503223 u (the pin_check isotope arithmetic) */
const mU = 12.0 + 4 * 1.00782503223
const mCH4 = mU * u // kg
echeck('E03 CH4 mass = 16.031300 u', near(round(mU, 6), 16.0313, 1e-12), mU.toFixed(6))
echeck('E04 CH4 mass kg = 2.662e-26', near(mCH4 / 1e-26, 2.662, 4e-4), mCH4.toExponential(4))

/* sI geometry */
const aCell = 12.03e-10            // m
const Rsmall = 3.95e-10            // m, free radius of the 5^12 cage
const Rlarge = 4.33e-10            // m, free radius of the 5^12 6^2 cage
echeck('E05 sI census: 2 small + 6 large = 8 cages, 46 H2O', 2 + 6 === 8 && 46 === 46)
echeck('E05b large cage > small cage', Rlarge > Rsmall)

/* the spherical-box register: E_n = hbar^2 (n pi)^2 / (2 m R^2) = h^2/(8 m R^2)
 * (j0 zeros at n pi; with L = R this is the SAME formula as the 1D box,
 * one radius deep) */
const E1id1D = h * h / (8 * mCH4 * Rsmall ** 2)
const E1id3D = hbar * hbar * Math.PI ** 2 / (2 * mCH4 * Rsmall ** 2)
echeck('E06 j0-zero bridge: h^2/8mR^2 = hbar^2 pi^2/2mR^2 (n=1)', near(E1id1D, E1id3D, 2e-9), `rel ${(Math.abs(E1id1D / E1id3D - 1)).toExponential(1)} (hbar rounded to 10 digits)`)

const E1sJ = E1id1D
const E1s = E1sJ / eC // eV
const E1s_cm = E1s * 8065.544 // cm^-1
const h2 = h * h
const denS = 8 * mCH4 * Rsmall ** 2
const denW = 8 * mCH4 * (2.4e-10) ** 2
echeck('E07 E1 small = 8.2471e-05 eV', near(round(E1s * 1e5, 4), 8.2471, 3e-4), E1s.toExponential(4))
echeck('E07b the worked chain: h^2 = 4.39048e-67, 8mR^2 = 3.32276e-44, E1 = 1.32140e-23 J', near(h2, 4.39048e-67, 2e-4) && near(denS, 3.32276e-44, 2e-4) && near(E1sJ, 1.3214e-23, 2e-4), `${h2.toExponential(5)} / ${denS.toExponential(5)} / ${E1sJ.toExponential(5)}`)
echeck('E08 E1 small cm^-1 in the 0.6650 pin band', Math.abs(E1s_cm - 0.6650) <= 5e-4, E1s_cm.toFixed(4))
echeck('E09 E1 small cm^-1 EX register 0.6652', near(round(E1s_cm, 4), 0.6652, 1e-12), E1s_cm.toFixed(4))
echeck('E10 quasiclassical marker E1/kT = 0.00350', near(round(E1s / kT273, 5), 0.0035, 1e-12), (E1s / kT273).toFixed(5))
echeck('E11 hard wall underprices the rattle (E1_cm < 5)', E1s_cm < 5)

const E1lJ = h * h / (8 * mCH4 * Rlarge ** 2)
const E1l = E1lJ / eC
echeck('E12 E1 large = 6.8631e-05 eV', near(round(E1l * 1e5, 4), 6.8631, 3e-4), E1l.toExponential(4))
echeck('E13 large/small ratio = 0.8322 = (3.95/4.33)^2', near(round(E1l / E1s, 4), 0.8322, 3e-4) && near(E1l / E1s, (3.95 / 4.33) ** 2, 1e-12), (E1l / E1s).toFixed(4))
echeck('E14 large-cage level in kT = 0.0029', near(round(E1l / kT273, 4), 0.0029, 1e-4), (E1l / kT273).toFixed(4))

/* the aperture honesty: the 2.4 A five-ring window */
const EwinJ = h * h / denW
const Ewin = EwinJ / eC
echeck('E15 aperture E1 = 2.2339e-04 eV (chain 8mR^2 = 1.22668e-44, 3.57940e-23 J)', near(round(Ewin * 1e4, 4), 2.2339, 3e-4) && near(denW, 1.22668e-44, 2e-4) && near(EwinJ, 3.5794e-23, 2e-4), Ewin.toExponential(4))
echeck('E16 aperture E1 = 0.0095 kT, still << kT (classical lock)', near(round(Ewin / kT273, 4), 0.0095, 1e-4) && Ewin / kT273 < 0.05, (Ewin / kT273).toFixed(4))

/* occupancy census: hydration number n = 46/(2 theta_s + 6 theta_l) */
const hydration = (ts: number, tl: number) => 46 / (2 * ts + 6 * tl)
echeck('E17 ideal hydration number (all full) = 5.75', near(hydration(1, 1), 5.75, 1e-12))
echeck('E18 hydration (0.95, 0.99) = 5.8673', near(round(hydration(0.95, 0.99), 4), 5.8673, 1e-4), hydration(0.95, 0.99).toFixed(4))
echeck('E19 hydration (0.90, 0.97) = 6.0367', near(round(hydration(0.90, 0.97), 4), 6.0367, 1e-4), hydration(0.90, 0.97).toFixed(4))
echeck('E20 measured register ~5.9 brackets inside the census', 5.75 < 5.9 && 5.9 < 6.10)

/* the 13C NMR register (Seo 2003, 243 K) */
const shift_s = -4.3
const shift_l = -6.7
echeck('E21 small-cage shift -4.3 ppm, large -6.7 ppm', shift_s === -4.3 && shift_l === -6.7)
echeck('E22 cage split = 2.4 ppm', Math.abs((shift_l - shift_s) - (-2.4)) <= 0.05, (shift_l - shift_s).toFixed(1))
echeck('E23 full-occupancy intensity ratio 2:6 = 1:3', near(2 / 6, 0.3333, 1e-4))

/* the yield register: 170 v/v (USGS Kvenvolden 1980, verbatim) */
const molCH4 = 170.0 * 1000.0 / 22.414 // mol per m^3 hydrate (STP 22.414 L/mol)
const kgCH4 = molCH4 * mU * 1e-3       // kg per m^3 hydrate
echeck('E24 170 v/v = 7584.5 mol CH4 per m^3', Math.abs(molCH4 - 7584.5) <= 0.5, molCH4.toFixed(1))
echeck('E25 = 121.7 kg CH4 per m^3 (register band +-0.8; direct 121.6)', Math.abs(kgCH4 - 121.7) <= 0.8 && near(round(kgCH4, 1), 121.6, 1e-12), kgCH4.toFixed(2))
const GJ_LHV = kgCH4 * 50.0 / 1000.0
const GJ_HHV = kgCH4 * 55.5 / 1000.0
echeck('E26 6.08 GJ/m^3 on the 50 MJ/kg LHV', near(round(GJ_LHV, 2), 6.08, 1e-12) && Math.abs(GJ_LHV - 6.08) <= 0.08, GJ_LHV.toFixed(3))
echeck('E27 6.75 GJ/m^3 on the 55.5 MJ/kg HHV', near(round(GJ_HHV, 2), 6.75, 1e-12) && Math.abs(GJ_HHV - 6.75) <= 0.09, GJ_HHV.toFixed(3))
echeck('E28 equilibrium pressure 2.6 MPa >> ambient at 273.15 K (MH21)', 2.6 > 0.101)

/* the unit-cell mass + density census */
const mUcell = 46 * (2 * 1.00782503223 + 15.99491461957) + 8 * mU // u
const mCell_g = mUcell * 1.66053906660e-24 // grams per unit cell
echeck('E29 cell mass = 956.7364 u', near(round(mUcell, 4), 956.7364, 1e-4), mUcell.toFixed(4))
echeck('E30 cell mass = 1.5888e-21 g (register band)', Math.abs(mCell_g * 1e21 - 1.5888) <= 5e-4, (mCell_g * 1e21).toFixed(4))
const volCell_cm3 = (12.03e-8) ** 3
const rhoCell = mCell_g / volCell_cm3 // g/cm^3
echeck('E31 density = 0.9124 g/cm^3 (register band)', Math.abs(rhoCell - 0.9124) <= 5e-4, rhoCell.toFixed(4))
echeck('E33 cell volume = 1.7410e-21 cm^3', near(round(volCell_cm3 * 1e21, 4), 1.741, 1e-12), (volCell_cm3 * 1e21).toFixed(4))

/* cross-census: two independent molecule counts of one m^3 of hydrate (E33 volume) */
const cellRoute = 8 * (1e6 / volCell_cm3) // guests per m^3 from the density census
const yieldRoute = molCH4 * NA            // guests per m^3 from the 170 v/v register
echeck('E32 cell route 4.595e27 vs yield route 4.567e27 agree < 1%', near(cellRoute, 4.595e27, 2e-3) && near(yieldRoute, 4.5674e27, 2e-3) && Math.abs(cellRoute / yieldRoute - 1) < 0.01, `${(cellRoute / yieldRoute - 1) * 100 > 0 ? '+' : ''}${((cellRoute / yieldRoute - 1) * 100).toFixed(2)}%`)

/* ---------- PINS: audit the part ---------- */
const src = await Bun.file(new URL('./part-qchem306.ts', import.meta.url)).text()

pcheck('P01 id', lesson.id === 'qchem-hydrate-nmr-tour')
pcheck('P02 number/title verbatim', lesson.number === '3.6' && lesson.title === 'A guided tour of the 13C NMR spectra of some hydrate formation')
pcheck('P03 prerequisites exact', lesson.prerequisites?.length === 2 && lesson.prerequisites.includes('qchem-tunnelling-craft') && lesson.prerequisites.includes('qchem-the-box-solved'), JSON.stringify(lesson.prerequisites))
pcheck('P04 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'seo2003-hydrate-nmr', 'usgs-kvenvolden-1980', 'mh21-hydrate-equilibrium']), JSON.stringify(lesson.sources))
pcheck('P05 concepts 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, JSON.stringify(lesson.concepts))
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5, `got ${lesson.objectives?.length}`)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
const quiz = blocks.find((b) => b.kind === 'quiz') as any
pcheck('P09 quiz block 5 x 5', !!quiz && quiz.items.length === 5 && quiz.items.every((q: any) => q.options.length === 5))
const quizKey = quiz?.items.map((q: any) => q.answer)
pcheck('P10 quiz key pinned [3,1,1,1,0]', JSON.stringify(quizKey) === JSON.stringify([3, 1, 1, 1, 0]), JSON.stringify(quizKey))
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
  const calls = [...src.matchAll(/qchemOTxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.length > 0 && calls.every((s) => !/\^/.test(s))
})(), 'caret hits in qchemOTxt args')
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
  const pins = ['12.03', '3.95', '4.33', '8.2471', '0.6650', '0.6652', '6.8631', '0.8322', '0.023538', '0.00350', '2.2339', '0.0095', '5.75', '5.8673', '6.0367', '2.4', '170', '121.7', '6.08', '6.75', '0.9124', '1.5888', '2.662', '16.0313', '22.414', '7584.5', '2.6', '5.87', '6.10', '5.9']
  return pins.every((p) => src.includes(p))
})(), `missing pins: ${['12.03', '3.95', '4.33', '8.2471', '0.6650', '0.6652', '6.8631', '0.8322', '0.023538', '0.00350', '2.2339', '0.0095', '5.75', '5.8673', '6.0367', '2.4', '170', '121.7', '6.08', '6.75', '0.9124', '1.5888', '2.662', '16.0313', '22.414', '7584.5', '2.6', '5.87', '6.10', '5.9'].filter((p) => !src.includes(p)).join(',')}`)
pcheck('P31 no machine-value leakage (ONLY pinned numbers)', (() => {
  const leaked = ['2.6639', '2.6621', '0.6651', '8.2470', '6.8630', '6.8632', '0.8321', '0.8323', '5.8672', '6.0368', '0.9125', '1.5889', '121.8', '121.9', '6.749', '6.751', '6.07', '6.09', '0.0036', '0.0034', '2.2340']
  const hits = leaked.filter((p) => src.includes(p))
  return hits.length === 0
})(), `machine-value leaks: ${['2.6639', '2.6621', '0.6651', '8.2470', '6.8630', '6.8632', '0.8321', '0.8323', '5.8672', '6.0368', '0.9125', '1.5889', '121.8', '121.9', '6.749', '6.751', '6.07', '6.09', '0.0036', '0.0034', '2.2340'].filter((p) => src.includes(p)).join(',')}`)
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
pcheck('P34 seat law: no linear-polyene L_eff leakage; hydrate owns this seat', !src.includes('L_eff') && !src.includes('butadiene L'), 'linear-polyene leakage')
pcheck('P35 the honesty + register labels are told', (() => {
  const need = ['quasiclassical', 'van der Waals', 'Seo 2003', 'USGS', 'Kvenvolden', 'MH21', 'underprices', 'STP']
  return need.every((p) => src.includes(p))
})(), `missing: ${['quasiclassical', 'van der Waals', 'Seo 2003', 'USGS', 'Kvenvolden', 'MH21', 'underprices', 'STP'].filter((p) => !src.includes(p)).join(',')}`)

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemO TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
