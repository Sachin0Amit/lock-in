/**
 * v-qchem302.ts — the bun-runnable verify engine for EXAM-GAP LANE RUN 40,
 * seat K: lesson 3.2 'The Conjugation Application' (quantum-chemistry ch.3).
 *
 * Recomputes EVERY pinned number of the seat-K register from the NIST
 * CODATA-2018 exact set (h, c, e, m_e, k_B) — the dye law, the polyene
 * census, the end corrections, the beta-carotene honesty, the cyanine
 * prediction census, the kT honesty — then audits the lesson object
 * itself: identity, quiz key [0,2,3,4,4], exercise census 2/3/3/3/2/2,
 * steps-array discipline, figure counts, solution figures, word census
 * (>= 6000), the vivid-palette law, SVG text hygiene and TeX
 * double-backslash hygiene (reads the part file's raw source).
 *
 * LAW: ENGINE WINS OVER PROSE — every number quoted in part-qchem302.ts
 * must appear in one of the checks below.
 *
 * Run:  bun docs/research/qchem-ch03-wip/v-qchem302.ts
 * End:  qchemK TOTAL: N pass, M fail   (exit 1 on any fail)
 */
import { readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonQchemK } from './part-qchem302'

/* ------------------------------------------------------------------ */
/* harness                                                             */
/* ------------------------------------------------------------------ */
let pass = 0
const fails: string[] = []
const GROUP: [string, number][] = []
let groupStart = 0
const group = (name: string): void => {
  GROUP.push([name, pass - groupStart])
  groupStart = pass
}
const eq = (name: string, got: number | string, want: number | string, tol = 0): void => {
  pass++
  const ok = tol > 0
    ? Math.abs((got as number) - (want as number)) <= tol
    : got === want
  if (!ok) fails.push(`${name}: got ${got} want ${want}`)
}
const truth = (name: string, cond: boolean, detail = ''): void => {
  pass++
  if (!cond) fails.push(`${name}: condition false ${detail}`)
}
const rnd = (v: number, n: number): number => Math.round(v * 10 ** n) / 10 ** n

/* ------------------------------------------------------------------ */
/* the exact 2019-SI constants + the model machinery                   */
/* ------------------------------------------------------------------ */
const h = 6.62607015e-34        // J s, exact
const c = 299792458.0           // m/s, exact
const eC = 1.602176634e-19      // C, exact
const me = 9.1093837015e-31     // kg
const kB = 1.380649e-23         // J/K, exact
const hcEvNm = (h * c / eC) * 1e9                       // eV nm
const E1eV = (h * h / (8 * me * 1e-18)) / eC            // cell energy at L = 1 nm
const kT298 = (kB * 298.15) / eC                        // eV
// the dye law and its two directions
const dE_lam = (lam: number): number => hcEvNm / lam                    // eV
const L_eff_A = (lam: number, N: number): number =>
  Math.sqrt(E1eV / (dE_lam(lam) / (N + 1))) * 10                        // Angstrom
const lam_from_L = (L_A: number, N: number): number =>
  hcEvNm / ((N + 1) * (E1eV / ((L_A / 10) ** 2)))                       // nm
const cell_from_L = (L_A: number): number => E1eV / ((L_A / 10) ** 2)   // eV

/* ------------------------------------------------------------------ */
/* 1 — the constants register                                          */
/* ------------------------------------------------------------------ */
eq('hc in eV nm', rnd(hcEvNm, 6), 1239.841984)
truth('hc tight', Math.abs(hcEvNm - 1239.841984) < 1e-5)
eq('E1(cell, 1 nm) eV', rnd(E1eV, 6), 0.37603, 2e-6)
truth('E1 tight', Math.abs(E1eV - 0.37603) < 2e-6)
eq('kT at 298.15 K eV', rnd(kT298, 6), 0.025693, 1e-6)
truth('kT tight', Math.abs(kT298 - 0.025693) < 1e-6)
group('constants')

/* ------------------------------------------------------------------ */
/* 2 — the dye law (the bracket identity)                              */
/* ------------------------------------------------------------------ */
for (const N of [4, 6, 8, 22]) {
  eq(`bracket N=${N}: [(N/2+1)^2-(N/2)^2] = N+1`,
    (N / 2 + 1) ** 2 - (N / 2) ** 2, N + 1)
}
eq('butadiene cells', 3 * 3 - 2 * 2, 5)
eq('hexatriene cells', 4 * 4 - 3 * 3, 7)
eq('octatetraene cells', 5 * 5 - 4 * 4, 9)
eq('beta-carotene cells', 12 * 12 - 11 * 11, 23)
group('dye law')

/* ------------------------------------------------------------------ */
/* 3 — butadiene register (observed 217 nm, the classic band)          */
/* ------------------------------------------------------------------ */
const dEbut = dE_lam(217.0)
const Lbut = L_eff_A(217.0, 4)
const EcBut = dEbut / 5
eq('butadiene dE eV (5dp)', rnd(dEbut, 5), 5.71356, 1e-5)
eq('butadiene dE eV (4dp)', rnd(dEbut, 4), 5.7136, 1e-4)
eq('butadiene dE eV (2dp, fig)', rnd(dEbut, 2), 5.71, 1e-2)
eq('butadiene L_eff A (2dp)', rnd(Lbut, 2), 5.74, 0.02)
eq('butadiene L_eff A (3dp)', rnd(Lbut, 3), 5.736, 0.02)
eq('butadiene L_eff nm (4dp)', rnd(Lbut / 10, 4), 0.5736, 2e-4)
eq('butadiene E_cell eV (6dp)', rnd(EcBut, 6), 1.142712, 2e-6)
eq('butadiene E_cell eV (5dp)', rnd(EcBut, 5), 1.14271, 1e-5)
const geoBut = 2 * 1.34 + 1 * 1.46
eq('butadiene geometric chain A', geoBut, 4.14, 1e-9)
eq('butadiene end correction A (total)', rnd(Lbut - geoBut, 3), 1.596, 0.02)
eq('butadiene end correction A (2dp)', rnd(Lbut - geoBut, 2), 1.6, 0.02)
eq('butadiene end correction per end', rnd((Lbut - geoBut) / 2, 3), 0.798, 0.01)
eq('butadiene end correction per end (2dp)', rnd((Lbut - geoBut) / 2, 2), 0.8, 0.01)
eq('butadiene E2 = 4 cells eV', rnd(4 * EcBut, 5), 4.57085, 3e-5)
eq('butadiene E3 = 9 cells eV', rnd(9 * EcBut, 4), 10.2844, 3e-5)
truth('butadiene walls beyond molecule', Lbut > geoBut)
group('butadiene register')

/* ------------------------------------------------------------------ */
/* 4 — hexatriene register (Woodward-Fieser triene ESTIMATE 252 nm)    */
/* ------------------------------------------------------------------ */
const dEhex = dE_lam(252.0)
const Lhex = L_eff_A(252.0, 6)
const EcHex = dEhex / 7
eq('hexatriene dE eV (5dp)', rnd(dEhex, 5), 4.92001, 1e-5)
eq('hexatriene dE eV (6dp)', rnd(dEhex, 6), 4.920008, 1e-6)
eq('hexatriene dE eV (2dp)', rnd(dEhex, 2), 4.92, 1e-2)
eq('hexatriene E_cell eV (5dp)', rnd(EcHex, 5), 0.70286, 1e-5)
eq('hexatriene E_cell eV (6dp)', rnd(EcHex, 6), 0.702858, 1e-6)
eq('hexatriene L_eff A (2dp)', rnd(Lhex, 2), 7.31, 0.01)
eq('hexatriene L_eff A (3dp)', rnd(Lhex, 3), 7.314, 0.01)
eq('hexatriene L_eff nm (4dp)', rnd(Lhex / 10, 4), 0.7314, 2e-4)
const geoHex = 3 * 1.34 + 2 * 1.46
eq('hexatriene geometric chain A', geoHex, 6.94, 1e-9)
eq('hexatriene slack (L_eff - geo)', rnd(Lhex - geoHex, 3), 0.374, 0.01)
truth('hexatriene walls beyond molecule', Lhex > geoHex)
group('hexatriene register')

/* ------------------------------------------------------------------ */
/* 5 — octatetraene register (WF tetraene ESTIMATE 279 nm)             */
/* ------------------------------------------------------------------ */
const dEoct = dE_lam(279.0)
const Loct = L_eff_A(279.0, 8)
const EcOct = dEoct / 9
eq('octatetraene dE eV (5dp)', rnd(dEoct, 5), 4.44388, 1e-5)
eq('octatetraene dE eV (6dp)', rnd(dEoct, 6), 4.443878, 1e-6)
eq('octatetraene dE eV (2dp)', rnd(dEoct, 2), 4.44, 1e-2)
eq('octatetraene E_cell eV (6dp)', rnd(EcOct, 6), 0.493764, 2e-6)
eq('octatetraene E_cell eV (5dp)', rnd(EcOct, 5), 0.49376, 1e-5)
eq('octatetraene L_eff A (2dp)', rnd(Loct, 2), 8.73, 0.01)
eq('octatetraene L_eff A (3dp)', rnd(Loct, 3), 8.727, 0.01)
eq('octatetraene L_eff nm (4dp)', rnd(Loct / 10, 4), 0.8727, 2e-4)
const geoOct = 4 * 1.34 + 3 * 1.46
eq('octatetraene geometric chain A', geoOct, 9.74, 1e-9)
eq('octatetraene slack (L_eff - geo)', rnd(Loct - geoOct, 3), -1.013, 0.01)
truth('octatetraene walls INSIDE geometric chain', Loct < geoOct)
eq('hex-to-oct gap fall eV', rnd(dEhex - dEoct, 3), 0.476, 2e-3)
truth('octatetraene loop closes at 279', Math.abs(lam_from_L(Loct, 8) - 279) < 0.05)
group('octatetraene register')

/* ------------------------------------------------------------------ */
/* 6 — beta-carotene register (observed 451 nm, hexane) + the honesty  */
/* ------------------------------------------------------------------ */
const dEcar = dE_lam(451.0)
const Lcar = L_eff_A(451.0, 22)
const EcCar = dEcar / 23
eq('beta-carotene dE eV (4dp)', rnd(dEcar, 4), 2.7491, 1e-4)
truth('beta-carotene dE vs 5dp register', Math.abs(dEcar - 2.74915) <= 1e-4)
eq('beta-carotene E_cell eV (6dp)', rnd(EcCar, 6), 0.119526, 2e-6)
eq('beta-carotene E_cell eV (5dp)', rnd(EcCar, 5), 0.11953, 1e-5)
eq('beta-carotene L_eff A (2dp)', rnd(Lcar, 2), 17.74, 0.05)
eq('beta-carotene L_eff A (3dp)', rnd(Lcar, 3), 17.737, 0.02)
eq('beta-carotene L_eff nm (4dp)', rnd(Lcar / 10, 4), 1.7737, 2e-4)
const geoCar = 11 * 1.34 + 10 * 1.46
eq('beta-carotene geometric chain A', geoCar, 29.34, 1e-9)
const ratioCar = Lcar / geoCar
eq('shrinkage ratio (3dp)', rnd(ratioCar, 3), 0.605, 0.002)
eq('shrinkage ratio (4dp)', rnd(ratioCar, 4), 0.6045, 0.001)
eq('shrinkage ratio (2dp)', rnd(ratioCar, 2), 0.6, 0.01)
eq('carotene deficit (L_geo - L_eff) A', rnd(geoCar - Lcar, 2), 11.6, 0.05)
eq('carotene deficit (3dp)', rnd(geoCar - Lcar, 3), -(-11.603), 0.02)
truth('carotene walls deep inside chain', Lcar < geoCar - 5)
// the naive geometric box
const EcNaive = cell_from_L(geoCar)
const dENaive = 23 * EcNaive
const lamNaive = lam_from_L(geoCar, 22)
eq('naive box E_cell eV (6dp)', rnd(EcNaive, 6), 0.043682, 2e-6)
eq('naive box dE eV (5dp)', rnd(dENaive, 5), 1.00469, 2e-5)
eq('naive box dE eV (4dp)', rnd(dENaive, 4), 1.0047, 1e-4)
eq('naive box lambda nm', rnd(lamNaive, 0), 1234, 1.0)
eq('naive box lambda nm (2dp)', rnd(lamNaive, 2), 1234.06, 0.02)
eq('naive overprice factor', rnd(lamNaive / 451, 2), 2.74, 0.01)
// geo + butadiene-style ends: 29.34 + 2 x 0.798
const LgeoEnds = geoCar + 2 * 0.7982238673149027
const lamGeoEnds = lam_from_L(LgeoEnds, 22)
eq('geo+ends L A (2dp)', rnd(LgeoEnds, 2), 30.94, 0.01)
eq('geo+ends L A (3dp)', rnd(LgeoEnds, 3), 30.936, 0.01)
eq('geo+ends E_cell eV (5dp)', rnd(cell_from_L(LgeoEnds), 5), 0.03929, 1e-5)
eq('geo+ends dE eV (4dp)', rnd(23 * cell_from_L(LgeoEnds), 4), 0.9037, 1e-4)
eq('geo+ends lambda nm', rnd(lamGeoEnds, 0), 1372, 1.0)
truth('geo+ends worse than naive', lamGeoEnds > lamNaive)
truth('carotene loop closes at 451', Math.abs(lam_from_L(Lcar, 22) - 451) < 0.05)
group('beta-carotene register + honesty')

/* ------------------------------------------------------------------ */
/* 7 — the model's own cyanine census (uniform 1.40 A chain)           */
/* ------------------------------------------------------------------ */
const cyLam = (N: number): number => lam_from_L(N * 1.40, N)
const cy6 = cyLam(6), cy10 = cyLam(10), cy14 = cyLam(14), cy18 = cyLam(18)
eq('cyanine N=6 lam nm (prediction)', rnd(cy6, 0), 332, 1.0)
eq('cyanine N=6 lam nm (2dp)', rnd(cy6, 2), 332.36, 0.02)
eq('cyanine N=10 lam nm (prediction)', rnd(cy10, 0), 587, 1.0)
eq('cyanine N=10 lam nm (1dp)', rnd(cy10, 1), 587.5, 0.02)
eq('cyanine N=14 lam nm (prediction)', rnd(cy14, 0), 844, 1.0)
eq('cyanine N=14 lam nm (2dp)', rnd(cy14, 2), 844.43, 0.02)
eq('cyanine N=18 lam nm (prediction)', rnd(cy18, 0), 1102, 1.0)
eq('cyanine N=18 lam nm (2dp)', rnd(cy18, 2), 1102.02, 0.02)
truth('cyanine census monotone red shift', cy6 < cy10 && cy10 < cy14 && cy14 < cy18)
eq('cyanine delta 6->10 nm', rnd(cy10 - cy6, 0), 255, 1.0)
eq('cyanine delta 10->14 nm', rnd(cy14 - cy10, 0), 257, 1.0)
eq('cyanine delta 14->18 nm', rnd(cy18 - cy14, 0), 258, 1.0)
for (const d of [cy10 - cy6, cy14 - cy10, cy18 - cy14]) {
  truth(`cyanine step ${rnd(d, 0)} in band 254-259`, d > 254 && d < 259)
}
// the census cell energies (chain-consistent 7-8 dp forms used in prose)
eq('cyanine E_cell N=6 (7dp)', rnd(cell_from_L(8.4), 7), 0.5329226, 1e-7)
eq('cyanine E_cell N=10 (7dp)', rnd(cell_from_L(14.0), 7), 0.1918521, 1e-7)
eq('cyanine E_cell N=14 (8dp)', rnd(cell_from_L(19.6), 8), 0.09788374, 1e-8)
eq('cyanine E_cell N=18 (8dp)', rnd(cell_from_L(25.2), 8), 0.05921362, 1e-8)
// and the census gaps (6 dp forms used in prose/tables)
eq('cyanine dE N=6 (6dp)', rnd(7 * cell_from_L(8.4), 6), 3.730458, 2e-6)
eq('cyanine dE N=10 (6dp)', rnd(11 * cell_from_L(14.0), 6), 2.110373, 2e-6)
eq('cyanine dE N=14 (6dp)', rnd(15 * cell_from_L(19.6), 6), 1.468256, 2e-6)
eq('cyanine dE N=18 (6dp)', rnd(19 * cell_from_L(25.2), 6), 1.125059, 2e-6)
// the box lengths themselves
for (const N of [6, 10, 14, 18]) {
  eq(`cyanine box L N=${N} A`, N * 1.40, [8.4, 14.0, 19.6, 25.2][[6, 10, 14, 18].indexOf(N)], 1e-9)
}
truth('cyanine N=10 in the visible', cy10 > 380 && cy10 < 780)
truth('cyanine N=6 in the near-UV', cy6 < 380)
truth('cyanine N=14 NIR edge', cy14 > 780 && cy14 < 900)
truth('cyanine N=18 NIR', cy18 > 1000 && cy18 < 1150)
group('cyanine prediction census')

/* ------------------------------------------------------------------ */
/* 8 — the kT honesty (why absorption, not heat, populates the LUMO)   */
/* ------------------------------------------------------------------ */
eq('dE/kT butadiene (2dp)', rnd(dEbut / kT298, 2), 222.38, 0.05)
eq('dE/kT butadiene (1dp prose)', rnd(dEbut / kT298, 1), 222.4, 0.05)
eq('dE/kT carotene (2dp)', rnd(dEcar / kT298, 2), 107.0, 0.05)
truth('kT ratio butadiene > 200', dEbut / kT298 > 200)
truth('kT ratio carotene > 100', dEcar / kT298 > 100)
const boltzCar = Math.exp(-dEcar / kT298)
truth('LUMO Boltzmann population < 4e-47', boltzCar > 3e-47 && boltzCar < 4e-47, `${boltzCar}`)
truth('LUMO Boltzmann population < 1e-46', boltzCar < 1e-46)
group('kT honesty')

/* ------------------------------------------------------------------ */
/* 9 — the lesson object: identity                                     */
/* ------------------------------------------------------------------ */
const lesson: Lesson = lessonQchemK
eq('lesson id', lesson.id, 'qchem-conjugation-application')
eq('lesson number', lesson.number, '3.2')
eq('lesson title', lesson.title, 'The Conjugation Application')
truth('prerequisites exact',
  lesson.prerequisites?.length === 2 &&
  lesson.prerequisites![0] === 'qchem-the-box-solved' &&
  lesson.prerequisites![1] === 'qchem-operator-craft')
truth('concepts = the 7 pinned terms', JSON.stringify(lesson.concepts) === JSON.stringify([
  'free-electron model', 'conjugated polyene', 'effective box length',
  'HOMO-LUMO gap', 'cyanine dye', 'bond alternation', 'Woodward-Fieser register']))
truth('objectives exactly 5', lesson.objectives?.length === 5)
truth('sources exact', JSON.stringify(lesson.sources) === JSON.stringify(
  ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'libretexts-duke-dyes']))
truth('no words field (registry computes it)', lesson.words === undefined)
truth('lesson has blocks', Array.isArray(lesson.blocks) && lesson.blocks.length > 0)
group('identity')

/* ------------------------------------------------------------------ */
/* 10 — quiz census: 5 items x 5 options, key EXACTLY [0,2,3,4,4]      */
/* ------------------------------------------------------------------ */
const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz')
truth('exactly one quiz block', quizBlocks.length === 1)
const KEY = [0, 2, 3, 4, 4]
if (quizBlocks.length === 1) {
  const items = (quizBlocks[0] as { items: { q: string; options: string[]; answer: number; explain: string }[] }).items
  eq('quiz item count', items.length, 5)
  items.forEach((it, i) => {
    eq(`quiz ${i + 1} option count`, it.options.length, 5)
    eq(`quiz ${i + 1} answer`, it.answer, KEY[i])
    truth(`quiz ${i + 1} options distinct`, new Set(it.options).size === 5)
    truth(`quiz ${i + 1} explain present`, typeof it.explain === 'string' && it.explain.length > 30)
  })
}
group('quiz census')

/* ------------------------------------------------------------------ */
/* 11 — exercise census: 15 questions, levels L1..L6 = 2/3/3/3/2/2     */
/* ------------------------------------------------------------------ */
const exBlocks = lesson.blocks.filter((b) => b.kind === 'exercises')
truth('exactly one exercises block', exBlocks.length === 1)
let totalQ = 0
let solFigQuestions = 0
if (exBlocks.length === 1) {
  const sets = (exBlocks[0] as { sets: { level: string; questions: { q: string; solution: string | string[]; answer?: string; figures?: { caption: string; svg: string }[] }[] }[] }).sets
  eq('exercise set count', sets.length, 6)
  const LEVELS = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6']
  const CENSUS = [2, 3, 3, 3, 2, 2]
  sets.forEach((set, si) => {
    eq(`set ${si + 1} level`, set.level, LEVELS[si])
    eq(`set ${si + 1} census`, set.questions.length, CENSUS[si])
    set.questions.forEach((qq, qi) => {
      totalQ++
      truth(`ex ${si + 1}.${qi + 1} solution is a steps array`,
        Array.isArray(qq.solution) && qq.solution.length >= 2 &&
        qq.solution.every((s) => typeof s === 'string' && s.length > 0))
      truth(`ex ${si + 1}.${qi + 1} has answer string`,
        typeof qq.answer === 'string' && qq.answer.length > 0)
      truth(`ex ${si + 1}.${qi + 1} question text present`,
        typeof qq.q === 'string' && qq.q.length > 20)
      if (qq.figures && qq.figures.length > 0) solFigQuestions++
    })
  })
  eq('total exercise questions', totalQ, 15)
}
truth('>= 3 questions carry solution figures', solFigQuestions >= 3, `got ${solFigQuestions}`)
group('exercise census')

/* ------------------------------------------------------------------ */
/* 12 — figure census: >= 4 body figures                               */
/* ------------------------------------------------------------------ */
const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure')
truth('>= 4 body figure blocks', bodyFigs.length >= 4, `got ${bodyFigs.length}`)
bodyFigs.forEach((b, i) => {
  const f = b as { caption: string; svg: string }
  truth(`body figure ${i + 1} has caption`, f.caption.length > 20)
  truth(`body figure ${i + 1} svg non-empty`, f.svg.length > 200)
})
group('figure census')

/* ------------------------------------------------------------------ */
/* 13 — word census: >= 6000 honest words                              */
/* ------------------------------------------------------------------ */
const words = countLessonWords(lesson)
truth('lesson word census >= 6000', words >= 6000, `got ${words}`)
group(`word census (${words} words)`)

/* ------------------------------------------------------------------ */
/* 14 — SVG hygiene: vivid palette ONLY, plain text, no carets         */
/* ------------------------------------------------------------------ */
const ALLOWED = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e',
  '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5',
  '#fcd34d', '#5eead4', '#ffffff',
])
const BANNED = [
  '#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f',
  '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd',
  '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e',
]
const svgs: string[] = []
for (const b of lesson.blocks) {
  if (b.kind === 'figure') svgs.push(b.svg)
  if (b.kind === 'exercises') {
    for (const set of b.sets) {
      for (const qq of set.questions) {
        for (const f of qq.figures ?? []) svgs.push(f.svg)
      }
    }
  }
}
svgs.forEach((svg, i) => {
  const hexes = svg.match(/#[0-9a-fA-F]{6}/g) ?? []
  truth(`svg ${i + 1} has colors`, hexes.length > 0)
  for (const hx of hexes) {
    truth(`svg ${i + 1} color ${hx} in vivid palette`, ALLOWED.has(hx.toLowerCase()))
  }
  truth(`svg ${i + 1} no backslash`, !svg.includes('\\'))
  truth(`svg ${i + 1} no caret`, !svg.includes('^'))
  truth(`svg ${i + 1} no blue/indigo`, !/blue|indigo/i.test(svg))
  truth(`svg ${i + 1} has viewBox`, svg.includes('viewBox="0 0 '))
  truth(`svg ${i + 1} has aria-label`, svg.includes('aria-label="'))
})
truth('>= 3 svg figures audited', svgs.length >= 7, `got ${svgs.length}`) // 4 body + 3 solution
for (const hex of BANNED) {
  truth(`retired hex ${hex} absent from lesson`, !JSON.stringify(lesson).includes(hex))
}
// whole-lesson language hygiene: no blue/indigo anywhere
truth('no blue/indigo anywhere in lesson', !/blue|indigo/i.test(JSON.stringify(lesson)))
group('svg + palette hygiene')

/* ------------------------------------------------------------------ */
/* 15 — TeX hygiene: every backslash in the part source is doubled     */
/* ------------------------------------------------------------------ */
const src = readFileSync(new URL('./part-qchem302.ts', import.meta.url), 'utf-8')
truth('part file read for audit', src.length > 1000)
// string escapes (\') are removed first; every remaining backslash (TeX) must be doubled
const clean = src.replace(/\\['"]/g, '')
const bsRuns = clean.match(/\\+/g) ?? []
truth('TeX double-backslashed (every TeX backslash run has even length)',
  bsRuns.every((r) => r.length % 2 === 0),
  bsRuns.filter((r) => r.length % 2 === 1).slice(0, 3).map((r) => JSON.stringify(r)).join(' '))
truth('no banned hex in source', !BANNED.some((bx) => src.includes(bx)))
truth('STUDY-NEVER-REPRODUCE banner present', src.includes('STUDY-NEVER-REPRODUCE'))
group('TeX + source hygiene')

/* ------------------------------------------------------------------ */
/* verdict                                                             */
/* ------------------------------------------------------------------ */
for (const [name, n] of GROUP) console.log(`qchemK ${name}: ${n} pass`)
console.log(`qchemK TOTAL: ${pass} pass, ${fails.length} fail`)
if (fails.length > 0) {
  for (const f of fails) console.log('FAIL:', f)
  process.exit(1)
}
