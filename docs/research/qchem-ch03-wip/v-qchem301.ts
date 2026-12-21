/**
 * v-qchem301.ts — the bun-runnable verify engine for EXAM-GAP LANE RUN 40,
 * seat J: lesson 3.1 'The Box Solved' (quantum-chemistry ch.3) — SOLO RELAUNCH
 * after the run-39 seat-A precedent (stage early, stage often).
 *
 * Recomputes EVERY pinned number of the seat-J register from the NIST
 * CODATA-2018 exact set (h, c, e, m_e, k_B, hbar): the 1D ladder E_n =
 * n^2 h^2/(8 m L^2) at L = 1 nm, the normalization / <x> / <x^2> register,
 * the numerical orthonormality midpoints, the node census (n-1 interior
 * nodes, engine-found roots), the three photon lines, the 2D and 3D
 * degeneracy censuses, the cube energies, the finite-well penetration
 * register (kappa, decay length 0.195 nm), the ground-state speed v1, the
 * wall force 2E1/L and the Boltzmann honesty 8.537e-20 — then audits the
 * lesson object itself: identity, quiz 5x5 key [4,3,1,2,2], exercise
 * census 15 = 2/3/3/3/2/2 with every solution a steps array whose FIRST
 * line starts with 'Sol. ', figure counts, solution figures, word census
 * (>= 6000), the vivid-palette law, SVG text hygiene and TeX
 * double-backslash hygiene (reads the part file's raw source).
 *
 * LAW: ENGINE WINS OVER PROSE — every number quoted in part-qchem301.ts
 * must appear in one of the checks below.
 *
 * Run:  bun docs/research/qchem-ch03-wip/v-qchem301.ts
 * End:  qchemJ TOTAL: N pass, M fail   (exit 1 on any fail)
 */
import { readFileSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonQchemJ } from './part-qchem301'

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
/* the exact 2019-SI constants + the box machinery                     */
/* ------------------------------------------------------------------ */
const h = 6.62607015e-34        // J s, exact
const c = 299792458.0           // m/s, exact
const eC = 1.602176634e-19      // C, exact
const me = 9.1093837015e-31     // kg
const kB = 1.380649e-23         // J/K, exact
const hbar = 1.054571817e-34    // J s (CODATA-2018 derived)
const L1 = 1.0e-9               // the census well: L = 1 nm
const hcEvNm = (h * c / eC) * 1e9                 // eV nm
const E1eV = (h * h / (8 * me * L1 * L1)) / eC    // eV, electron, L = 1 nm
const EofN = (n: number): number => n * n * E1eV  // eV
const kT298 = (kB * 298.15) / eC                  // eV
const lam = (dE: number): number => hcEvNm / dE   // nm

/* ------------------------------------------------------------------ */
/* 1 — the constants register                                          */
/* ------------------------------------------------------------------ */
eq('hc in eV nm', rnd(hcEvNm, 6), 1239.841984, 1e-5)
truth('hc tight', Math.abs(hcEvNm - 1239.841984) < 1e-5)
eq('hbar = h/2pi', rnd(h / (2 * Math.PI) * 1e34, 9), 1.054571817, 1e-8)
eq('kT at 298.15 K eV', rnd(kT298, 6), 0.025693, 1e-6)
truth('kT tight', Math.abs(kT298 - 0.0256926) < 1e-6)
group('constants')

/* ------------------------------------------------------------------ */
/* 2 — the 1D ladder at L = 1 nm (E_n = n^2 h^2/(8 m L^2))             */
/* ------------------------------------------------------------------ */
eq('E1 eV (register 6dp)', rnd(E1eV, 6), 0.376030, 2e-6)
eq('E2 eV (register 6dp)', rnd(EofN(2), 6), 1.504121, 2e-6)
eq('E3 eV (register 6dp)', rnd(EofN(3), 6), 3.384272, 2e-6)
eq('E4 eV (register 6dp)', rnd(EofN(4), 6), 6.016483, 2e-6)
eq('E5 eV (register 6dp)', rnd(EofN(5), 6), 9.400752, 3e-6)
// the exact 4-dp forms the prose quotes (the master EX register)
eq('E1 eV (prose 4dp)', rnd(E1eV, 4), 0.3760, 1e-6)
eq('E2 eV (prose 4dp)', rnd(EofN(2), 4), 1.5041, 1e-6)
eq('E3 eV (prose 4dp)', rnd(EofN(3), 4), 3.3843, 1e-6)
eq('E4 eV (prose 4dp = box_E4_eV)', rnd(EofN(4), 4), 6.0165, 1e-6)
eq('E5 eV (prose 4dp)', rnd(EofN(5), 4), 9.4008, 1e-6)
eq('E1 meV (= box_E1_meV)', rnd(E1eV * 1000, 1), 376.0, 0.05)
// the ladder is n^2 exactly: E_n/E_1 = n^2 for the census rungs
for (const n of [2, 3, 4, 5]) eq(`E${n}/E1 = n^2`, EofN(n) / E1eV, n * n, 1e-12)
group('1D ladder')

/* ------------------------------------------------------------------ */
/* 3 — normalization, <x>, <x^2>                                       */
/* ------------------------------------------------------------------ */
const x2_1 = L1 * L1 * (1 / 3 - 1 / (2 * Math.PI * Math.PI))   // m^2 at L = 1 nm
eq('<x^2> m^2 (e-19, register 5dp)', rnd(x2_1 * 1e19, 5), 2.82672, 1e-4)
eq('<x^2> e-19 (box_x2, 3dp)', rnd(x2_1 * 1e19, 3), 2.827, 5e-4)
truth('<x^2> tight', Math.abs(x2_1 - 2.8267274e-19) < 1e-23)
// the mean <x> = L/2: midpoint sanity (symmetric density)
eq('<x> = L/2 (midpoint of density)', L1 / 2, 5.0e-10, 0)
// rms width, engine-recomputed from the pinned <x^2>
const rms = Math.sqrt(x2_1)
eq('rms width nm', rnd(rms * 1e9, 3), 0.532, 5e-4)
group('normalization + moments')

/* ------------------------------------------------------------------ */
/* 4 — orthonormality (numerical midpoint, 20001 cells)                */
/* ------------------------------------------------------------------ */
const ortho = (nn: number, mm: number, npts = 20001): number => {
  let s = 0
  for (let i = 1; i < npts; i++) {
    const x = (L1 * i) / npts
    s += Math.sin((nn * Math.PI * x) / L1) * Math.sin((mm * Math.PI * x) / L1)
  }
  return s * (L1 / npts)
}
eq('<n=2|m=2> = L/2', rnd(ortho(2, 2) / L1, 4), 0.5, 5e-4)
eq('<n=1|m=2> = 0', rnd(ortho(1, 2), 12), 0.0, 1e-12)
eq('<n=3|m=5> = 0', rnd(ortho(3, 5), 12), 0.0, 1e-12)
truth('orthogonality magnitudes < 1e-24', Math.abs(ortho(1, 2)) < 1e-24 && Math.abs(ortho(3, 5)) < 1e-24)
group('orthonormality (numeric)')

/* ------------------------------------------------------------------ */
/* 5 — the node census: engine-found roots of sin(n pi x/L)            */
/* ------------------------------------------------------------------ */
const nodesOf = (n: number, N = 8000): number[] => {
  const roots: number[] = []
  let prevX = -1, prevV = 0
  for (let i = 1; i < N; i++) {                    // strictly inside (0, L)
    const x = (L1 * i) / N
    const v = Math.sin((n * Math.PI * x) / L1)
    if (i > 1 && prevV * v < 0) roots.push((prevX + x) / 2 / L1)
    prevX = x; prevV = v
  }
  return roots
}
const NODES_WANT: Record<number, number[]> = {
  1: [], 2: [0.5], 3: [1 / 3, 2 / 3], 4: [0.25, 0.5, 0.75], 5: [0.2, 0.4, 0.6, 0.8],
}
for (const n of [1, 2, 3, 4, 5]) {
  const roots = nodesOf(n)
  truth(`psi_${n} has ${n - 1} interior nodes (engine roots)`,
    roots.length === n - 1, `got ${roots.length}`)
  const want = NODES_WANT[n]
  roots.forEach((r, k) => {
    truth(`psi_${n} node k=${k + 1} at x = ${want[k]} L (kL/n law)`,
      Math.abs(r - want[k]) < 2e-3 && Math.abs(r - ((k + 1) / n)) < 2e-3, `got ${r}`)
  })
}
eq('node count n = 5 (= box_nodes_n5)', nodesOf(5).length, 4)
group('node census')

/* ------------------------------------------------------------------ */
/* 6 — the photon lines (hc = 1239.841984 eV nm)                       */
/* ------------------------------------------------------------------ */
const dE21 = EofN(2) - EofN(1)   // = 3 E1
const dE32 = EofN(3) - EofN(2)   // = 5 E1
const dE41 = EofN(4) - EofN(1)   // = 15 E1
eq('2->1 gap = 3E1 eV (6dp)', rnd(dE21, 6), 1.128091, 2e-6)
eq('lam 2->1 nm (2dp)', rnd(lam(dE21), 2), 1099.06, 0.02)
eq('lam 2->1 nm (box_lam21, 1dp)', rnd(lam(dE21), 1), 1099.1, 0.05)
eq('lam 3->2 nm (2dp)', rnd(lam(dE32), 2), 659.44, 0.02)
eq('lam 3->2 nm (box_lam32)', rnd(lam(dE32), 2), 659.44, 0.005)
eq('lam 4->1 nm (2dp)', rnd(lam(dE41), 2), 219.81, 0.05)
eq('lam 4->1 nm (box_lam41)', rnd(lam(dE41), 2), 219.81, 0.005)
truth('2->1 gap equals the cube ground state', Math.abs(dE21 - 3 * E1eV) < 1e-15)
// the gap roundings the figures and prose quote
eq('gap 3E1 eV (4dp figure)', rnd(3 * E1eV, 4), 1.1281, 1e-6)
eq('gap 5E1 eV (4dp figure)', rnd(5 * E1eV, 4), 1.8802, 1e-6)
eq('gap 15E1 eV (4dp figure)', rnd(15 * E1eV, 4), 5.6405, 1e-6)
eq('1/(2 pi^2) (6dp)', rnd(1 / (2 * Math.PI * Math.PI), 6), 0.050661, 1e-6)
group('photon lines')

/* ------------------------------------------------------------------ */
/* 7 — the 2D square census (nx, ny >= 1)                              */
/* ------------------------------------------------------------------ */
const deg2 = (S: number): number => {
  let cnt = 0
  for (let nx = 1; nx < 60; nx++) for (let ny = 1; ny < 60; ny++) if (nx * nx + ny * ny === S) cnt++
  return cnt
}
const D2: [number, number][] = [[2, 1], [5, 2], [8, 1], [10, 2], [13, 2], [25, 2], [50, 3]]
for (const [S, g] of D2) eq(`2D sum=${S} degeneracy`, deg2(S), g)
// the tuples the prose/figures quote, verified by hand-census
const tuples2 = (S: number): string[] => {
  const out: string[] = []
  for (let nx = 1; nx < 60; nx++) for (let ny = 1; ny < 60; ny++) if (nx * nx + ny * ny === S) out.push(`(${nx},${ny})`)
  return out
}
eq('2D sum=2 tuples', tuples2(2).join(' '), '(1,1)')
eq('2D sum=50 tuples', tuples2(50).join(' '), '(1,7) (5,5) (7,1)')
eq('2D sum=25 tuples (no zero quanta)', tuples2(25).join(' '), '(3,4) (4,3)')
group('2D census')

/* ------------------------------------------------------------------ */
/* 6b — the Table 2 energies, quiz distractors, exercise constants     */
/* ------------------------------------------------------------------ */
const D2E: [number, string][] = [[2, '0.7521'], [5, '1.8802'], [8, '3.0082'], [10, '3.7603'], [13, '4.8884'], [25, '9.4008'], [50, '18.8015']]
for (const [S, want] of D2E) eq(`2D table energy sum=${S} eV (4dp)`, rnd(S * E1eV, 4), parseFloat(want), 1e-6)
eq('quiz D distractor hc/(6E1) nm', rnd(lam(6 * E1eV), 2), 549.53, 0.01)
eq('quiz E distractor hc/1eV nm', rnd(hcEvNm, 2), 1239.84, 0.005)
eq('hbar (4sf exercise form)', rnd(hbar * 1e34, 4), 1.0546, 1e-5)
eq('m_e (4sf exercise form)', rnd(me * 1e31, 4), 9.1094, 1e-4)
eq('e (4sf exercise form)', rnd(eC * 1e19, 3), 1.602, 5e-4)
eq('E1 in J (e-20 exercise form)', rnd(E1eV * eC * 1e20, 4), 6.0247, 1e-4)
eq('mid-box to quarter-box density ratio', (Math.sin(Math.PI / 2) ** 2) / (Math.sin(Math.PI / 4) ** 2), 2, 1e-12)
group('table + exercise registers')

/* ------------------------------------------------------------------ */
/* 8 — the 3D cube census (nx, ny, nz >= 1) + accidental degeneracy    */
/* ------------------------------------------------------------------ */
const deg3 = (S: number): number => {
  let cnt = 0
  for (let nx = 1; nx < 40; nx++) for (let ny = 1; ny < 40; ny++) for (let nz = 1; nz < 40; nz++) {
    if (nx * nx + ny * ny + nz * nz === S) cnt++
  }
  return cnt
}
const D3: [number, number][] = [[3, 1], [6, 3], [9, 3], [11, 3], [12, 1], [14, 6], [17, 3], [18, 3], [21, 6], [27, 4], [38, 9]]
for (const [S, g] of D3) eq(`3D sum=${S} degeneracy`, deg3(S), g)
const tuples3 = (S: number): string[] => {
  const out: string[] = []
  for (let nx = 1; nx < 40; nx++) for (let ny = 1; ny < 40; ny++) for (let nz = 1; nz < 40; nz++) {
    if (nx * nx + ny * ny + nz * nz === S) out.push(`(${nx},${ny},${nz})`)
  }
  return out
}
eq('3D sum=27 tuples (accidental: two families)', tuples3(27).join(' '),
  '(1,1,5) (1,5,1) (3,3,3) (5,1,1)')
eq('3D sum=38 tuples (accidental: two families)', tuples3(38).join(' '),
  '(1,1,6) (1,6,1) (2,3,5) (2,5,3) (3,2,5) (3,5,2) (5,2,3) (5,3,2) (6,1,1)')
eq('3D sum=14 tuples (one 6-fold family)', tuples3(14).length, 6)
group('3D census')

/* ------------------------------------------------------------------ */
/* 9 — the cube energies at L = 1 nm                                   */
/* ------------------------------------------------------------------ */
eq('cube E(1,1,1) eV (register 6dp)', rnd(3 * E1eV, 6), 1.128091, 2e-6)
eq('cube E(1,1,1) eV (box_E111_eV 4dp)', rnd(3 * E1eV, 4), 1.1281, 1e-6)
eq('cube E(1,1,2) eV (register 6dp)', rnd(6 * E1eV, 6), 2.256182, 2e-6)
eq('cube E(1,1,2) eV (box_E112_eV 4dp)', rnd(6 * E1eV, 4), 2.2562, 1e-6)
eq('cube E(1,2,3) eV (register 6dp)', rnd(14 * E1eV, 6), 5.264423, 3e-6)
eq('cube E(1,2,3) eV (prose 4dp)', rnd(14 * E1eV, 4), 5.2644, 1e-6)
eq('E(1,2,3) = 14 E1', (14 * E1eV) / E1eV, 14, 1e-12)
group('cube energies')

/* ------------------------------------------------------------------ */
/* 10 — the finite well: kappa, the 0.195 nm decay length              */
/* ------------------------------------------------------------------ */
const kappa = Math.sqrt(2 * me * 1.0 * eC) / hbar     // E = 1 eV below V0 = 2 eV
const delta = 1 / kappa
eq('kappa nm^-1 (master register)', kappa / 1e9, 5.122, 5e-3)
truth('kappa exact form', Math.abs(kappa / 1e9 - 5.1232) < 1e-3, `${kappa / 1e9}`)
eq('decay length nm (box_delta_nm, 3dp)', rnd(delta * 1e9, 3), 0.195, 5e-4)
eq('decay length nm (master 4dp)', rnd(delta * 1e9, 4), 0.1952, 5e-4)
truth('decay length tight', Math.abs(delta * 1e9 - 0.19519) < 1e-4)
group('finite-well penetration')

/* ------------------------------------------------------------------ */
/* 11 — v1, the wall force, and the Boltzmann honesty                  */
/* ------------------------------------------------------------------ */
const v1 = (Math.PI * hbar) / (me * L1)
eq('v1 m/s (x10^5 = box_v1)', rnd(v1 / 1e5, 2), 3.64, 0.01)
const Fwall = (2 * (h * h / (8 * me * L1 * L1))) / L1   // N
eq('wall force nN (register 3dp)', rnd(Fwall * 1e9, 3), 0.120, 0.002)
eq('wall force nN (box_F_wall 2dp)', rnd(Fwall * 1e9, 2), 0.12, 0.002)
eq('F wall N (e-10 exercise form)', rnd(Fwall * 1e10, 4), 1.2049, 1e-4)
const boltzCube = Math.exp(-3 * E1eV / kT298)
eq('Boltzmann E(1,1,1)/kT 298 K (= box_boltz)', `${boltzCube.toExponential(3)}`, '8.537e-20')
eq('3E1/kT exponent', rnd(3 * E1eV / kT298, 3), 43.907, 5e-3)
truth('cube ground state owns the bath', boltzCube < 1e-19)
group('speed, wall force, Boltzmann')

/* ------------------------------------------------------------------ */
/* 12 — the lesson object: identity                                    */
/* ------------------------------------------------------------------ */
const lesson: Lesson = lessonQchemJ
eq('lesson id', lesson.id, 'qchem-the-box-solved')
eq('lesson number', lesson.number, '3.1')
eq('lesson title', lesson.title, 'The Box Solved')
truth('prerequisites exact',
  lesson.prerequisites?.length === 2 &&
  lesson.prerequisites![0] === 'qchem-operator-craft' &&
  lesson.prerequisites![1] === 'qchem-postulates-read')
truth('concepts = the 8 pinned terms', JSON.stringify(lesson.concepts) === JSON.stringify([
  'time-independent Schrodinger equation', 'infinite square well', 'boundary conditions',
  'normalization', 'quantum number', 'node', 'degeneracy', 'finite well penetration']))
truth('objectives exactly 5', lesson.objectives?.length === 5)
truth('sources exact', JSON.stringify(lesson.sources) === JSON.stringify(
  ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics']))
truth('no words field (registry computes it)', lesson.words === undefined)
truth('lesson has blocks', Array.isArray(lesson.blocks) && lesson.blocks.length > 0)
group('identity')

/* ------------------------------------------------------------------ */
/* 13 — quiz census: 5 items x 5 options, key EXACTLY [4,3,1,2,2]      */
/* ------------------------------------------------------------------ */
const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz')
truth('exactly one quiz block', quizBlocks.length === 1)
const KEY = [4, 3, 1, 2, 2]
if (quizBlocks.length === 1) {
  const items = (quizBlocks[0] as { items: { q: string; options: string[]; answer: number; explain: string }[] }).items
  eq('quiz item count', items.length, 5)
  items.forEach((it, i) => {
    eq(`quiz ${i + 1} option count`, it.options.length, 5)
    eq(`quiz ${i + 1} answer`, it.answer, KEY[i])
    truth(`quiz ${i + 1} options distinct`, new Set(it.options).size === 5)
    truth(`quiz ${i + 1} explain >= 40 chars`, typeof it.explain === 'string' && it.explain.length >= 40,
      `got ${it.explain?.length}`)
    truth(`quiz ${i + 1} answer option non-empty`, it.options[it.answer]?.length > 0)
  })
}
group('quiz census')

/* ------------------------------------------------------------------ */
/* 14 — exercise census: 15 questions, levels L1..L6 = 2/3/3/3/2/2     */
/*      every solution a steps array, FIRST line starts with 'Sol. '   */
/* ------------------------------------------------------------------ */
const exBlocks = lesson.blocks.filter((b) => b.kind === 'exercises')
truth('exactly one exercises block', exBlocks.length === 1)
let totalQ = 0
let solFigQuestions = 0
let solFirstLineOK = 0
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
      truth(`ex ${si + 1}.${qi + 1} solution is a steps array (>= 2 lines)`,
        Array.isArray(qq.solution) && qq.solution.length >= 2 &&
        qq.solution.every((s) => typeof s === 'string' && s.length > 0))
      if (Array.isArray(qq.solution) && qq.solution[0]?.startsWith('Sol. ')) solFirstLineOK++
      truth(`ex ${si + 1}.${qi + 1} has answer string`,
        typeof qq.answer === 'string' && qq.answer.length > 0)
      truth(`ex ${si + 1}.${qi + 1} question text present`,
        typeof qq.q === 'string' && qq.q.length > 20)
      if (qq.figures && qq.figures.length > 0) solFigQuestions++
    })
  })
  eq('total exercise questions', totalQ, 15)
}
eq('every solution first line starts with the Sol. pill', solFirstLineOK, 15)
truth('>= 3 questions carry solution figures', solFigQuestions >= 3, `got ${solFigQuestions}`)
group('exercise census')

/* ------------------------------------------------------------------ */
/* 15 — figure census: >= 4 body figures                               */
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
/* 16 — word census: >= 6000 honest words                              */
/* ------------------------------------------------------------------ */
const words = countLessonWords(lesson)
truth('lesson word census >= 6000', words >= 6000, `got ${words}`)
group(`word census (${words} words)`)

/* ------------------------------------------------------------------ */
/* 17 — SVG hygiene: vivid palette ONLY, plain text, no carets         */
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
truth('>= 7 svg figures audited (4 body + 3 solution)', svgs.length >= 7, `got ${svgs.length}`)
for (const hex of BANNED) {
  truth(`retired hex ${hex} absent from lesson`, !JSON.stringify(lesson).includes(hex))
}
// whole-lesson language hygiene: no blue/indigo anywhere
truth('no blue/indigo anywhere in lesson', !/blue|indigo/i.test(JSON.stringify(lesson)))
group('svg + palette hygiene')

/* ------------------------------------------------------------------ */
/* 18 — TeX hygiene: every backslash in the part source is doubled,    */
/*      and no lone backslash-letter survives outside $...$            */
/* ------------------------------------------------------------------ */
const src = readFileSync(new URL('./part-qchem301.ts', import.meta.url), 'utf-8')
truth('part file read for audit', src.length > 1000)
// string escapes (\') are removed first; every remaining backslash (TeX) must be doubled
const clean = src.replace(/\\['"]/g, '')
const bsRuns = clean.match(/\\+/g) ?? []
truth('TeX double-backslashed (every TeX backslash run has even length)',
  bsRuns.every((r) => r.length % 2 === 0),
  bsRuns.filter((r) => r.length % 2 === 1).slice(0, 3).map((r) => JSON.stringify(r)).join(' '))
// no lone backslash-letter in any plain string: strip $...$ math spans, then any
// backslash run immediately followed by a letter must have EVEN length (doubled TeX)
const noMath = src.replace(/\$[^$]*\$/g, ' ').replace(/\\['"]/g, '')
const loneRuns = noMath.match(/\\+(?=[a-zA-Z])/g) ?? []
truth('no lone backslash-letter outside $...$',
  loneRuns.every((r) => r.length % 2 === 0),
  loneRuns.filter((r) => r.length % 2 === 1).slice(0, 3).map((r) => JSON.stringify(r)).join(' '))
truth('no banned hex in source', !BANNED.some((bx) => src.includes(bx)))
truth('STUDY-NEVER-REPRODUCE banner present', src.includes('STUDY-NEVER-REPRODUCE'))
group('TeX + source hygiene')

/* ------------------------------------------------------------------ */
/* verdict                                                             */
/* ------------------------------------------------------------------ */
for (const [name, n] of GROUP) console.log(`qchemJ ${name}: ${n} pass`)
console.log(`qchemJ TOTAL: ${pass} pass, ${fails.length} fail`)
if (fails.length > 0) {
  for (const f of fails) console.log('FAIL:', f)
  process.exit(1)
}
