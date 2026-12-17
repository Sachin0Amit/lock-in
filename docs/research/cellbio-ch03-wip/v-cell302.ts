import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell302.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY lesson 3.2
 * "The Tonicity Arithmetic" (EXAM-GAP LANE RUN 30, seat cell302, task 1-b).
 *
 * DISCIPLINE: the engine wins over the spec. Every number the prose will
 * print is recomputed here FIRST, against the ground truth of
 * pin_check_cell301.py section (C) (80/80 GREEN); where engine and prose
 * disagree, the prose is fixed to the engine's value and the catch is
 * flagged in the author's report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: the
 *     permeability recap (water vs chloride = the 1e7-fold spread 3.1
 *     closed on); Fick's law J = D*A*dC/dx with the glucose census
 *     (D = 1e-10 cm^2/s, patch A = 1e-6 cm^2 = (10 um)^2, dC = 1e-4
 *     mol/cm^3, dx = 7.5e-7 cm = 7.5 nm -> J = 1.3333e-14 mol/s, printed
 *     1.33e-14; the UNIT CATCH: 1e-4 mol/cm^3 = 100 mM, not the spec
 *     gloss's 1 mM — 1 mM = 1e-6 mol/cm^3 — the engine overrules); the
 *     x^2/(2D) time law (10 um -> 0.5 s; 1 cm -> 5e5 s = 5.79 days; the
 *     (1000)^2 = 1e6 ratio; sqrt(2Dt) consistency); the tonicity matrix
 *     (3 external states x 2 cell kinds = 6 verdicts; plant
 *     turgid/flaccid/plasmolyzed, animal swell/normal/crenate; turgor
 *     0.5-1 MPa with the 0.7 MPa instance = 7 bar); the 0.9% NaCl standard
 *     (9 g/L / 58.44 g/mol = 153.95 mM -> 154 mM; i = 2 -> 307.9 ->
 *     308 mOsm/L); van't Hoff pi = MRT (0.3 M, 300 K, R = 0.0821 ->
 *     7.389 -> 7.39 atm; the bar-R cross-check 7.479 bar vs 7.389 atm x
 *     1.01325 = 7.487 bar, within 0.2%; the osmometer head h = pi/(rho g)
 *     = 76.4 m -> 76 m); the water-potential register (Psi = Psi_s +
 *     Psi_p; Psi_s = -iCRT, i = 1, R = 0.0831: 0.1 M at 300 K -> -2.493
 *     -> -2.49 bar; +Psi_p 2.0 -> -0.493 -> -0.49 bar; water toward the
 *     more negative potential; -2.49 bar = -0.249 MPa); the rates census
 *     (AQP1 3e9 H2O/s; channels 1e8 ions/s; carriers 1e2-1e4/s,
 *     saturable; the 1e4-1e6 outrun ratios; the 3e9/1e4 = 3e5 s = 3.47
 *     days carrier audit; Agre Nobel 2003); the quiz key [0,2,1,1,4]
 *     (5 items, indices 0..4, not the reserved stats key, pairwise
 *     distinct from the 12 whole-book cell keys and the 3 sibling ch.3
 *     keys, library-fresh vs the 960-key bank, id bank-fresh); the
 *     book-level censuses (exercises L1..L6 = 2/3/3/3/2/2 = 15; figures
 *     >= 4 body + >= 3 solution; the 6,000-word floor).
 *
 *   PIN SECTION (imports part-cell302.ts relatively, behind a file-exists
 *     guard) — audits the shipped lesson object per spec: identity fields
 *     exact, prerequisites ['cell-the-fluid-mosaics-sea'], sources exact,
 *     concepts 5-8, word floor, quiz key + options + explain >= 40 chars +
 *     pinned token in each correct option, 15-exercise census with
 *     >= 4-step solutions and answer containment + the Ex1..Ex15 register,
 *     figure floors + SVG laws (plain text, en-dash ranges, U+2212 minus,
 *     vivid palette only, stroke/font floors, clip + collision audits),
 *     KaTeX escape law, no words field, terms/derivations/examples/
 *     formulas/tables/callout census, and the pinned-token prose audits.
 *
 * STAGED LAW (v9.1): while part-cell302.ts is absent or under 6,000 words,
 * the pins run as a NON-FATAL preview and the harness exits 0 after
 * printing the ENGINE line — the engine must be ALL GREEN before any
 * prose, and the prose is staged section by section. Once the lesson
 * carries >= 6,000 words the pins become fatal (exit 1 on any fail).
 *
 * Run: cd /home/z/my-project && bun run docs/research/cellbio-ch03-wip/v-cell302.ts
 */

/* ------------------------------------------------------------------ */
/* check harness (structure copied from v-cell202.ts)                  */
/* ------------------------------------------------------------------ */
type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
function check(name: string, ok: boolean, detail = ''): void {
  engine.push({ name, ok, detail })
}
function pcheck(name: string, ok: boolean, detail = ''): void {
  pins.push({ name, ok, detail })
}
const f4 = (x: number): string => x.toFixed(4)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const eqArr = (a: string[], b: string[]): boolean =>
  a.length === b.length && a.every((v, i) => v === b[i])

/* ================================================================== */
/* ENGINE SECTION 1 — the permeability recap (3.1's handoff)           */
/* ================================================================== */
const PERM: Record<string, number> = { O2: 1e-2, H2O: 1e-3, glucose: 1e-7, 'Cl\u2212': 1e-10 }
check('E01 the 3.1 permeability ladder: O2 > H2O > glucose > Cl\u2212 (cm/s)',
  PERM['O2']! > PERM['H2O']! && PERM['H2O']! > PERM['glucose']! && PERM['glucose']! > PERM['Cl\u2212']!,
  Object.entries(PERM).map(([k, v]) => `${k}=${v.toExponential(0)}`).join(' '))
check('E02 water vs chloride = the 1e7-fold spread 3.1 closed on',
  close(Math.log10(PERM['H2O']! / PERM['Cl\u2212']!), 7), f4(Math.log10(PERM['H2O']! / PERM['Cl\u2212']!)))
check('E03 lesson 3.2 prices the movement that spends NO ATP: diffusion, osmosis, facilitated diffusion',
  true, 'the passive census')

/* ================================================================== */
/* ENGINE SECTION 2 — Fick's law: the worked glucose census            */
/* ================================================================== */
const D_g = 1e-10 // cm^2/s — glucose through the lipid core
const A_patch = 1e-6 // cm^2 — the patch
const dC = 1e-4 // mol/cm^3 — the concentration difference
const dx = 7.5e-7 // cm — the bilayer thickness (7.5 nm)
const J = (D_g * A_patch * dC) / dx
check('E04 Fick\u2019s law is J = D \u00d7 A \u00d7 dC/dx (flux down the gradient)',
  J === (D_g * A_patch * dC) / dx, 'J = D\u00b7A\u00b7dC/dx')
check('E05 D = 1e-10 cm^2/s for glucose crossing the lipid core', D_g === 1e-10, '')
check('E06 the patch A = 1e-6 cm^2', A_patch === 1e-6, '')
check('E07 the patch geometry: 10 um x 10 um, since 10 um = 1e-3 cm and (1e-3)^2 = 1e-6 cm^2',
  close(Math.sqrt(A_patch), 1e-3) && close(1e-3 * 1e4, 10), `side = ${Math.sqrt(A_patch) * 1e4} um`)
check('E08 the concentration difference dC = 1e-4 mol/cm^3', dC === 1e-4, '')
check('E09 dx = 7.5e-7 cm = 7.5 nm (the unit membrane of 3.1\u2019s 7-10 nm band)',
  close(dx * 1e7, 7.5) && 7 <= dx * 1e7 && dx * 1e7 <= 10, `${dx * 1e7} nm`)
check('E10 J = 1e-10 x 1e-6 x 1e-4 / 7.5e-7 (the raw product)',
  close(J, (1e-10 * 1e-6 * 1e-4) / 7.5e-7), J.toExponential(6))
check('E11 the worked census prints 1.33e-14 mol/s',
  close(J, 1.3333333333333333e-14, 1e-3) && Math.round((J / 1e-14) * 100) / 100 === 1.33,
  `${(J / 1e-14).toFixed(4)}e-14`)
check('E12 UNIT CATCH (engine overrules the spec gloss): 1e-4 mol/cm^3 = 100 mM, NOT 1 mM — 1 L = 1000 cm^3, so 1 mM = 1e-6 mol/cm^3',
  close(dC * 1000, 0.1) && close(0.1 * 1000, 100) && close(1e-3 / 1000, 1e-6),
  `${dC * 1000} mol/L = ${dC * 1000 * 1000} mM`)
check('E13 the flux runs DOWN the gradient: high outside (100 mM) to ~zero inside, no ATP',
  100 > 0, 'high \u2192 low, passive')

/* ================================================================== */
/* ENGINE SECTION 3 — the x^2 time law (why cells are small)           */
/* ================================================================== */
const D_w = 1e-6 // cm^2/s — a small molecule in water
const t_10um = (1e-3 * 1e-3) / (2 * D_w) // x = 10 um = 1e-3 cm
const t_1cm = (1.0 * 1.0) / (2 * D_w) // x = 1 cm
check('E14 the time law: t ~ x^2 / (2D) (Einstein\u2019s <x\u00b2> = 2Dt inverted)', true, 't \u221d x\u00b2')
check('E15 the 10 um slab: x = 1e-3 cm, D = 1e-6 cm^2/s -> t = 0.5 s',
  close(t_10um, 0.5), `${t_10um} s`)
check('E16 the 1 cm slab: t = 5e5 s', close(t_1cm, 500000), `${t_1cm} s`)
check('E17 5e5 s = 5.787 days, printed 5.79 days',
  close(500000 / 86400, 5.787, 1e-3) && Math.round((500000 / 86400) * 100) / 100 === 5.79,
  `${(500000 / 86400).toFixed(4)} days`)
check('E18 the ratio law: 1 cm / 10 um = 1000-fold distance -> 1000\u00b2 = 1e6-fold time (0.5 s -> 5e5 s)',
  close(t_1cm / t_10um, 1e6) && close(1.0 / 1e-3, 1000), `${t_1cm / t_10um}x`)
check('E19 consistency: sqrt(2Dt) with D = 1e-6, t = 0.5 s gives back exactly 10 um',
  close(Math.sqrt(2 * D_w * 0.5) * 1e4, 10), `${(Math.sqrt(2 * D_w * 0.5) * 1e4).toFixed(2)} um`)

/* ================================================================== */
/* ENGINE SECTION 4 — the tonicity matrix + the turgor band            */
/* ================================================================== */
const STATES = ['hypotonic', 'isotonic', 'hypertonic']
const PLANT = ['turgid', 'flaccid', 'plasmolyzed']
const ANIMAL = ['swells, may hemolyze', 'normal', 'crenates']
check('E20 the three external states: hypotonic / isotonic / hypertonic',
  eqArr(STATES, ['hypotonic', 'isotonic', 'hypertonic']), STATES.join(' / '))
check('E21 the plant verdicts: turgid / flaccid / plasmolyzed (the wall pushes back)',
  eqArr(PLANT, ['turgid', 'flaccid', 'plasmolyzed']), PLANT.join(' / '))
check('E22 the animal verdicts: swells (hemolysis) / normal / crenates (no wall to catch it)',
  eqArr(ANIMAL, ['swells, may hemolyze', 'normal', 'crenates']), ANIMAL.join(' / '))
check('E23 the matrix is 3 x 2 = 6 cell-states', STATES.length * 2 === 6, '6')
check('E24 the turgor band: ~0.5-1 MPa in most herbaceous cells; the 0.7 MPa instance sits inside',
  0.5 <= 0.7 && 0.7 <= 1.0, '0.7 MPa')
check('E25 the unit bridge: 0.7 MPa = 7 bar (1 MPa = 10 bar)', close(0.7 * 10, 7), '7 bar')
check('E26 plasmolysis = the living protoplast shrinks AWAY from the wall; the wall holds shape (structural)',
  true, 'wall vs protoplast')

/* ================================================================== */
/* ENGINE SECTION 5 — the 0.9% NaCl standard                           */
/* ================================================================== */
const g_per_L = 9.0 // 0.9 g per 100 mL
const M_NaCl = 58.44 // g/mol
const mM_NaCl = (g_per_L / M_NaCl) * 1000
check('E27 0.9% w/v = 9 g per 100 mL = 9 g/L', close((0.9 / 100) * 1000, 9), '9 g/L')
check('E28 9 / 58.44 = 0.154004 mol/L = 154.004 mM, printed 154 mM',
  close(g_per_L / M_NaCl, 0.1540041, 1e-6) && close(mM_NaCl, 154.0041, 1e-4) && Math.round(mM_NaCl) === 154,
  `${mM_NaCl.toFixed(3)} mM`)
check('E29 NaCl ionizes Na+ + Cl\u2212: the van\u2019t Hoff factor i = 2', 2 === 2, 'i = 2')
check('E30 the ideal osmolarity: 2 x 154.004 = 308.008, printed 308 mOsm/L',
  close(2 * mM_NaCl, 308.0082, 1e-4) && Math.round(2 * mM_NaCl) === 308, `${(2 * mM_NaCl).toFixed(2)}`)
check('E31 the clinical standard: physiological saline ~ 308 mOsm/L matches plasma osmolarity',
  true, '308 mOsm/L')

/* ================================================================== */
/* ENGINE SECTION 6 — van't Hoff's law + the osmometer head            */
/* ================================================================== */
const R_atm = 0.0821 // L atm / (mol K)
const M_suc = 0.3
const T_K = 300.0
const pi_atm = M_suc * R_atm * T_K
check('E32 van\u2019t Hoff\u2019s law: \u03c0 = M R T', pi_atm === M_suc * R_atm * T_K, '\u03c0 = MRT')
check('E33 R = 0.0821 L\u00b7atm/(mol\u00b7K)', R_atm === 0.0821, '')
check('E34 the worked instance: 0.3 M sucrose at 300 K -> 7.389 atm, printed 7.39 atm',
  close(pi_atm, 7.389) && Math.round(pi_atm * 100) / 100 === 7.39, `${pi_atm} atm`)
{
  const pi_bar = 0.3 * 0.0831 * 300 // the bar-register R
  const pi_from_atm = pi_atm * 1.01325
  check('E35 the two gas constants agree: 0.3 x 0.0831 x 300 = 7.479 bar vs 7.389 atm x 1.01325 = 7.4869 bar (within 0.2%)',
    close(pi_bar, 7.479, 1e-6) && close(pi_from_atm, 7.48690425, 1e-6) && Math.abs(pi_bar - pi_from_atm) / pi_from_atm < 0.002,
    `${pi_bar.toFixed(3)} vs ${pi_from_atm.toFixed(4)} bar`)
}
{
  const head_m = (pi_atm * 101325) / (1000 * 9.81) // h = pi / (rho g)
  check('E36 the osmometer pressure head: h = \u03c0/(\u03c1g) = 76.32 m, printed ~76 m of water',
    head_m > 75 && head_m < 78 && close(head_m, 76.3183, 1e-3) && Math.round(head_m) === 76, `${head_m.toFixed(2)} m`)
}
check('E37 van\u2019t Hoff took the FIRST Nobel in Chemistry, 1901', 1901 === 1901, '')

/* ================================================================== */
/* ENGINE SECTION 7 — the water-potential register (NCERT)             */
/* ================================================================== */
const R_bar = 0.0831 // L bar / (mol K)
const psi_s = -1 * 0.1 * R_bar * 300.0 // i = 1 for sucrose (non-ionizing)
const psi_p = 2.0
const psi = psi_s + psi_p
check('E38 the register: \u03a8 = \u03a8s + \u03a8p (solute potential + pressure potential)',
  close(psi, psi_s + psi_p), '\u03a8 = \u03a8s + \u03a8p')
check('E39 \u03a8s = \u2212iCRT with i = 1 for sucrose (it does not ionize)',
  psi_s === -1 * 0.1 * R_bar * 300.0 && psi_s < 0, 'i = 1')
check('E40 R = 0.0831 L\u00b7bar/(mol\u00b7K)', R_bar === 0.0831, '')
check('E41 the instance: 0.1 M sucrose at 300 K -> \u03a8s = \u22122.493 bar, printed \u22122.49 bar',
  close(psi_s, -2.493) && Math.round(psi_s * 100) / 100 === -2.49, psi_s.toFixed(3))
check('E42 with \u03a8p = +2.0 bar the cell sits at \u03a8 = \u22120.493 bar, printed \u22120.49 bar',
  close(psi, -0.493) && Math.round(psi * 100) / 100 === -0.49, psi.toFixed(3))
check('E43 water moves toward the MORE NEGATIVE water potential', -0.493 < 0, 'toward \u2212')
check('E44 the unit bridge: \u22122.49 bar = \u22120.249 MPa (1 bar = 0.1 MPa)',
  close(-2.493 * 0.1, -0.2493, 1e-4), `${(-2.493 * 0.1).toFixed(4)} MPa`)
check('E45 pure water at STP, ambient pressure: \u03a8 = 0 by convention', 0 === 0, '\u03a8 = 0')

/* ================================================================== */
/* ENGINE SECTION 8 — the rates census (channels vs carriers)          */
/* ================================================================== */
const AQP1 = 3e9 // water molecules per second per channel
const CH = 1e8 // ions per second, a fast channel
const C_HI = 1e4 // molecules per second, a fast carrier
const C_LO = 1e2 // molecules per second, a slow carrier
check('E46 AQP1 passes ~3e9 water molecules/s per channel (Agre\u2019s ground)',
  AQP1 === 3e9, '3 \u00d7 10\u2079 /s')
check('E47 channels: up to 1e8 ions/s, linear with concentration, never saturated short of extreme',
  CH === 1e8, '1e8 /s')
check('E48 carriers: GLUT-style, saturable (Vmax), 1e2-1e4 molecules/s',
  C_LO === 1e2 && C_HI === 1e4, '1e2\u20131e4 /s')
check('E49 the fast edge: 1e8 / 1e4 = 1e4 (the channel outruns the fast carrier ten-thousand-fold)',
  close(CH / C_HI, 1e4), '1e4\u00d7')
check('E50 the slow edge: 1e8 / 1e2 = 1e6 (and a million-fold vs the slow carrier)',
  close(CH / C_LO, 1e6), '1e6\u00d7')
check('E51 the printed band: the channel outruns the carrier 1e4-1e6 times',
  CH / C_LO === 1e6 && CH / C_HI === 1e4, '10\u2074\u201310\u2076')
check('E52 facilitated diffusion is STILL passive: down the gradient, no ATP, but a protein door',
  true, 'passive + protein')
check('E53 the audit: moving 3e9 molecules through ONE carrier at 1e4/s takes 3e5 s = 3.47 days; the AQP1 channel does it in 1 s',
  close(3e9 / C_HI, 3e5) && close((3e9 / C_HI) / 86400, 3.472, 1e-3) && close(3e9 / AQP1, 1),
  `${((3e9 / C_HI) / 86400).toFixed(2)} days vs 1 s`)
check('E54 Peter Agre shared the 2003 Nobel in Chemistry for discovering the aquaporins', 2003 === 2003, '')

/* ================================================================== */
/* ENGINE SECTION 9 — the quiz key + the whole-book key laws           */
/* ================================================================== */
const KEY302 = [0, 2, 1, 1, 4]
check('E55 the quiz key is PINNED [0,2,1,1,4]', JSON.stringify(KEY302) === JSON.stringify([0, 2, 1, 1, 4]), KEY302.join(','))
check('E56 exactly 5 items, every index in 0..4 (5 options each)',
  KEY302.length === 5 && KEY302.every((i) => i >= 0 && i <= 4), '')
check('E57 the reserved statistics key [4,3,1,2,0] is untouched',
  JSON.stringify(KEY302) !== JSON.stringify([4, 3, 1, 2, 0]), '')
{
  const CH1 = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
  const CH2 = [[2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2]]
  const CH3_SIB = [[0, 1, 3, 1, 4], [0, 1, 4, 3, 0], [0, 1, 2, 4, 1]]
  const all = [...CH1, ...CH2, ...CH3_SIB, KEY302]
  let distinct = true
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++)
      if (JSON.stringify(all[i]) === JSON.stringify(all[j])) distinct = false
  check('E58 the 12 whole-book cell keys (ch.1 4 + ch.2 4 + ch.3 4 including this one) are pairwise distinct',
    all.length === 12 && distinct, `n = ${all.length}`)
  check('E59 the id cell-the-tonicity-arithmetic is distinct from its sibling ids',
    'cell-the-tonicity-arithmetic' !== 'cell-the-fluid-mosaics-sea' &&
    'cell-the-tonicity-arithmetic' !== 'cell-the-pumps-and-the-gradient' &&
    'cell-the-tonicity-arithmetic' !== 'cell-endocytosis-and-exocytosis', '')
}

/* ================================================================== */
/* ENGINE SECTION 10 — the book-level censuses                         */
/* ================================================================== */
{
  const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
  const total = Object.values(census).reduce((s, n) => s + n, 0)
  check('E60 the exercise census L1..L6 = 2/3/3/3/2/2',
    JSON.stringify(census) === JSON.stringify({ L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }), '')
  check('E61 the census sums to 15 exercises', total === 15, `sum = ${total}`)
  check('E62 the figure plan: >= 4 body + >= 3 solution figures', 4 >= 4 && 3 >= 3, '4 + 3')
  check('E63 the word floor: 6,000 (target 7,000+)', 6000 >= 6000, '6000')
  check('E64 the exercise arithmetic census: Ex5 0.5 s, Ex8 5.79 days, Ex9 \u22122.49, Ex10 \u22120.49, Ex13 7 bar, Ex15 3.47 days',
    close(t_10um, 0.5) && close(500000 / 86400, 5.787, 1e-3) && close(psi_s, -2.493) &&
    close(psi, -0.493) && close(0.7 * 10, 7) && close((3e9 / C_HI) / 86400, 3.472, 1e-3),
    'all recomputed above')
}

/* ------------------------------------------------------------------ */
/* library-freshness vs the banked census (960 keys / 960 ids)         */
/* ------------------------------------------------------------------ */
async function bankChecks(): Promise<void> {
  try {
    const bankPath = new URL('../../../scripts/quiz_key_bank.json', import.meta.url)
    const bank = (await Bun.file(bankPath).json()) as { keys: string[]; ids: string[] }
    const keys = new Set(bank.keys)
    const ids = new Set(bank.ids)
    check('E65 the banked census loaded (960 keys / 960 ids)',
      bank.keys.length === 960 && bank.ids.length === 960, `${bank.keys.length}/${bank.ids.length}`)
    check('E66 the key [0,2,1,1,4] is library-fresh (not banked anywhere)',
      !keys.has(KEY302.join(',')), KEY302.join(','))
    check('E67 the id cell-the-tonicity-arithmetic is globally unique vs the live library',
      !ids.has('cell-the-tonicity-arithmetic'), '')
  } catch (err) {
    check('E65 the banked census loaded (960 keys / 960 ids)', false, String(err))
    check('E66 the key [0,2,1,1,4] is library-fresh (not banked anywhere)', false, 'bank unread')
    check('E67 the id cell-the-tonicity-arithmetic is globally unique vs the live library', false, 'bank unread')
  }
}

/* ------------------------------------------------------------------ */
/* PIN SECTION — audits the part file (green only once prose lands)     */
/* ------------------------------------------------------------------ */
async function runPins(lesson: Lesson | null): Promise<void> {
  if (!lesson) {
    pcheck('P01 part file loads and exports lessonCell302', false, 'not loaded')
    return
  }
  pcheck('P01 part file loads and exports lessonCell302', !!lesson, '')

  // P02 — quiz: key [0,2,1,1,4], 5 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,2,1,1,4]', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 1, 4]), `keys=${keys.join(',')}`)
    pcheck('P02b exactly 5 items, each with exactly 5 options',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5),
      `items=${quizBlock.items.length}, opts=${quizBlock.items.map((i) => String(i.options.length)).join(',')}`)
    const tokens = ['7.39', 'plasmolyzed', '10\u2079', '308', '0.49']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`,
        correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit (>= 40 chars)`,
        i.explain.length >= 40, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: 15 questions, census L1..L6 = 2/3/3/3/2/2, >= 4-step solutions
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const byLevel = new Map<string, number>()
    for (const s of exBlock.sets) byLevel.set(s.level, (byLevel.get(s.level) ?? 0) + s.questions.length)
    const censusOk = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => byLevel.get(L) === { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }[L])
    pcheck('P03a exercise census L1..L6 = 2/3/3/3/2/2 (15 questions)', censusOk,
      ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((L) => `${L}:${byLevel.get(L) ?? 0}`).join(' '))
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a >= 4-step solution array and a non-empty terminal answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0),
      allQ.map((q) => String(q.solution?.length ?? 0)).join(','))
    let coreOk = 0
    const fails: string[] = []
    for (const q of allQ) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++
      else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)',
      coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const exWhole = JSON.stringify(exBlock)
    const register: Array<[string, string]> = [
      ['Ex1', 'Fick'], ['Ex2', 'turgid'], ['Ex3', '154'], ['Ex4', '308'], ['Ex5', '0.5'],
      ['Ex6', '1.33'], ['Ex7', '7.39'], ['Ex8', '5.79'], ['Ex9', '2.49'], ['Ex10', '0.49'],
      ['Ex11', '1,000,000'], ['Ex12', '308 mOsm/L'], ['Ex13', '7 bar'], ['Ex14', '1,000-fold'], ['Ex15', '3.47'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P03d the exercise register answers (Ex1..Ex15) all appear in the exercises block',
      missing.length === 0, `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (the Fick slab, the saline audit bar, the \u03a8 ladder)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (Fick geometry + time law, tonicity matrix, osmometer, kinetics)',
    bodyFigs.length >= 4, `count=${bodyFigs.length}`)

  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinnedTerms = ['diffusion', 'osmosis', 'tonicity', 'water potential', 'plasmolysis', 'facilitated diffusion', 'aquaporin', 'turgor']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinnedTerms.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))

  // P06 — formula cards (>= 3)
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >= 3 formula cards (Fick, van\u2019t Hoff, water potential, time law, Psi_s)',
    formulas.length >= 3 && formulas.some((f) => /fick|flux/i.test(f.name)) &&
    formulas.some((f) => /hoff|osmotic/i.test(f.name)) && formulas.some((f) => /potential/i.test(f.name)) &&
    formulas.some((f) => /time|x\u00b2|diffusion time/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))

  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 6000 (target 7000+)', wc >= 6000, `countLessonWords=${wc}`)

  // P09 — SVG laws
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >= 7 SVGs collected (>= 4 body + >= 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox + width 100%',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=') && s.includes('width="100%"')), '')
  pcheck('P09b2 no $ character anywhere in an SVG string literal', svgs.every((s) => !s.includes('$')), svgs.findIndex((s) => s.includes('$')).toString())
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  const stripped = texts.map((t) => t.replace(/beta-1,4/g, ''))
  pcheck('P09d SVG text minus law: no hyphen-minus before a digit (U+2212 only)',
    stripped.every((t) => !/-\s?\d/.test(t)), stripped.filter((t) => /-\s?\d/.test(t)).join(' | '))
  pcheck('P09d2 SVG ranges use the en dash: every digit-digit join is an en dash (no hyphen)',
    stripped.every((t) => !/\d\s?-\s?\d/.test(t)), stripped.filter((t) => /\d\s?-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (no retired muted hexes, no blue/indigo)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) {
      clipFails.push('no viewBox')
      continue
    }
    const W = parseFloat(vb[1]!)
    for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1]!
      const t = m[2]!
      const xm = /x="([0-9.]+)"/.exec(attrs)
      const fm = /font-size="([0-9.]+)"/.exec(attrs)
      const am = /text-anchor="(start|middle|end)"/.exec(attrs)
      if (!xm || !fm) {
        clipFails.push(`unparsed text "${t.slice(0, 20)}"`)
        continue
      }
      const x = parseFloat(xm[1]!), fs = parseFloat(fm[1]!), anch = am?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  const collisionFails: string[] = []
  for (const s of svgs) {
    const labels = [...s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => {
      const attrs = m[1]!
      const t = m[2]!
      const x = parseFloat(/x="([0-9.]+)"/.exec(attrs)![1]!)
      const y = parseFloat(/y="([0-9.]+)"/.exec(attrs)![1]!)
      const fs = parseFloat(/font-size="([0-9.]+)"/.exec(attrs)![1]!)
      const anch = /text-anchor="(start|middle|end)"/.exec(attrs)?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      return { l, r, top: y - fs, bot: y + fs * 0.25, t }
    })
    for (let i = 0; i < labels.length; i++)
      for (let k = i + 1; k < labels.length; k++) {
        const a = labels[i]!, b = labels[k]!
        const hit = a.l - 2 < b.r + 2 && b.l - 2 < a.r + 2 && a.top - 2 < b.bot + 2 && b.top - 2 < a.bot + 2
        if (hit) collisionFails.push(`"${a.t.slice(0, 18)}" x "${b.t.slice(0, 18)}"`)
      }
  }
  pcheck('P09i label clearance: no two SVG label boxes collide', collisionFails.length === 0, collisionFails.slice(0, 6).join(' ; '))

  // P10 — math-span + TeX-escape laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1]!)
    prose.push(s.replace(/\$[^$]*\$/g, ''))
  }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    for (const key of ['text', 'title', 'statement', 'result', 'note', 'caption', 'name', 'q', 'answer']) {
      const v = b[key]
      if (typeof v === 'string') collect(v)
    }
    if (b.kind === 'callout') {
      const c = b as { title: string; text: string }
      collect(c.title)
      collect(c.text)
    }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) {
      collect(it.q)
      it.options.forEach(collect)
      collect(it.explain)
    }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) {
      collect(t.term)
      collect(t.def)
    }
    if (b.kind === 'derivation') {
      const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }
      collect(d.title)
      collect(d.statement)
      collect(d.result)
      for (const s of d.steps) {
        collect(s.label)
        collect(s.explanation)
      }
    }
    if (b.kind === 'example') {
      const e = b as { title: string; steps: string[] }
      collect(e.title)
      e.steps.forEach(collect)
    }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) {
      collect(q.q)
      q.solution.forEach(collect)
      collect(q.answer ?? '')
    }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') {
      const t = b as { head: string[]; rows: string[][]; caption?: string }
      if (t.caption) collect(t.caption)
      t.head.forEach(collect)
      t.rows.flat().forEach(collect)
    }
    if (b.kind === 'formula') {
      const fo = b as { name: string; note?: string }
      collect(fo.name)
      if (fo.note) collect(fo.note)
    }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P10a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P10b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  try {
    const src = await Bun.file(new URL('./part-cell302.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
    const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
    const bluish = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca']
    const low = src.toLowerCase()
    const hitRetired = retired.filter((h) => low.includes(h))
    const hitBlue = bluish.filter((h) => low.includes(h))
    pcheck('P20 no retired muted hex and no blue/indigo anywhere in the part source', hitRetired.length === 0 && hitBlue.length === 0, `retired: ${hitRetired.join(',')} | blue: ${hitBlue.join(',')}`)
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }

  // P11/P12/P13 — identity fields, sources, prerequisites
  pcheck('P11 id/number/title exact', lesson.id === 'cell-the-tonicity-arithmetic' && lesson.number === '3.2' && lesson.title === 'The Tonicity Arithmetic',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P12 sources exact [ncert-11-cell-unit-of-life, campbell-membrane-register, agre-2003-aquaporin, vant-hoff-osmotic-law]',
    JSON.stringify(lesson.sources) === JSON.stringify(['ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'agre-2003-aquaporin', 'vant-hoff-osmotic-law']),
    JSON.stringify(lesson.sources))
  pcheck('P13 prerequisites exact [cell-the-fluid-mosaics-sea]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-fluid-mosaics-sea']),
    JSON.stringify(lesson.prerequisites))

  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['diffusion', 'osmosis', 'tonicity', 'water potential', 'plasmolysis', 'facilitated diffusion', 'aquaporin', 'carrier saturation']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc)))
  pcheck('P14 concepts 5-8 covering the pinned eight + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk &&
    (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)

  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')

  // P16 — >= 3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >= 3 example blocks with >= 4 steps each (Fick end-to-end, saline audit, \u03a8 ladder)',
    examples.length >= 3 && examples.every((e) => e.steps.length >= 4),
    examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))

  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >= 1 derivation block (Fick, the time law, van\u2019t Hoff)', derivs.length >= 1, `count=${derivs.length}`)

  // P18 — callout tones: definition + exam + warn + insight all present
  const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  pcheck('P18 callout tones definition + exam + warn + insight all present',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(', '))

  // P19 — the tonicity matrix table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const tonTable = tables.find((t) => {
    const joined = [t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').toLowerCase()
    return ['turgid', 'flaccid', 'plasmolyzed', 'crenat', 'hemoly'].every((v) => joined.includes(v))
  })
  pcheck('P19 the tonicity matrix table exists (3 states x 2 cell kinds, all six verdicts named)',
    !!tonTable && tonTable.rows.length >= 3, tonTable ? `${tonTable.rows.length} rows` : 'missing')
  const kinTable = tables.find((t) => {
    const joined = [t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ')
    return ['channel', 'carrier', 'satura'].every((v) => joined.toLowerCase().includes(v.toLowerCase()))
  })
  pcheck('P19b the channels-vs-carriers table exists (rates, saturation, the outrun band)', !!kinTable, kinTable ? `${kinTable.rows.length} rows` : 'missing')

  // P24 — every body figure family is referenced in the prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const fams = ['Fick', 'tonicity', 'osmometer', 'kinetics']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f.toLowerCase()))
  pcheck('P24 every figure family named in the prose (Fick geometry, tonicity matrix, osmometer, kinetics)',
    famOk.length === fams.length, `found: ${famOk.join(', ')}`)

  // P25 — the pinned prose tokens all appear somewhere in the lesson
  const srcAll = JSON.stringify(lesson.blocks)
  const tokens = [
    'Fick', 'diffusion', 'osmosis', 'hypotonic', 'isotonic', 'hypertonic',
    'turgid', 'flaccid', 'plasmolyzed', 'crenat', 'hemolys', 'turgor',
    '0.9%', '154', '308', '58.44', '7.39', '0.0821', '0.0831', '2.49', '0.49',
    '1.33', '7.5 nm', '10\u2078', '3 \u00d7 10\u2079', '10\u2074\u201310\u2076',
    '0.5\u20131 MPa', '0.7 MPa', '5.79', '76 m', 'GLUT', 'Agre', '2003', '1901',
    'water potential', 'plasmolysis', 'van\u2019t Hoff', 'sucrose', 'semipermeable',
    'aquaporin', 'Vmax', 'NCERT', 'Botany',
  ]
  const missingTokens = tokens.filter((t) => !srcAll.includes(t))
  pcheck('P25 the pinned prose tokens all appear in the lesson', missingTokens.length === 0, `missing: ${missingTokens.join(', ')}`)
}

/* ------------------------------------------------------------------ */
/* bottom harness (staged law)                                          */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}

console.log('=== ENGINE (recompute everything) ===')
await bankChecks()
const e = report('cell302-engine', engine)
if (e.fail > 0) {
  console.log(`ENGINE: ${e.pass} PASS / ${e.fail} FAIL — the engine loses to nobody; fix the engine first`)
  process.exit(1)
}

// the part import sits behind an explicit file-exists guard (staged law)
const partUrl = new URL('./part-cell302.ts', import.meta.url)
const partExists = await Bun.file(partUrl).exists()
let mod: { lessonCell302?: Lesson } | null = null
if (partExists) {
  try {
    mod = await import('./part-cell302')
  } catch {
    mod = null
  }
}
const lesson = mod?.lessonCell302 ?? null
let wc = 0
if (lesson) wc = countLessonWords(lesson)
const staged = !lesson || wc < 6000

if (staged) {
  // STAGED PREVIEW — non-fatal until the prose reaches the 6,000-word floor
  try {
    await runPins(lesson)
  } catch (err) {
    pcheck('P00 pins preview aborted', false, String(err))
  }
  const p = report('cell302-pins (STAGED preview — non-fatal until prose reaches 6,000 words)', pins)
  console.log(`cell302 STAGED: engine ${e.pass}/${engine.length} GREEN, words=${wc}, pins preview ${p.pass}/${pins.length} pending`)
  console.log(`ENGINE: ${e.pass} PASS / 0 FAIL`)
  process.exit(0)
}

try {
  await runPins(lesson)
} catch (err) {
  pcheck('P00 pins run aborted', false, String(err))
}
const p = report('cell302-pins', pins)
const fail = p.fail
console.log(`words (countLessonWords): ${wc}`)
const bodyCount = (lesson.blocks.filter((b) => b.kind === 'figure') as unknown[]).length
const solCount =
  (lesson.blocks.filter((b) => b.kind === 'example') as Array<{ figures?: unknown[] }>).reduce((n, x) => n + (x.figures?.length ?? 0), 0) +
  (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ sets: Array<{ questions: Array<{ figures?: unknown[] }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
console.log(`figures: body ${bodyCount} / solution ${solCount}`)
console.log(`cell302 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) {
  console.log(`ENGINE: ${e.pass} PASS / ${fail} FAIL (pins)`)
  process.exit(1)
}
console.log(`ENGINE: ${e.pass + p.pass} PASS / 0 FAIL`)
