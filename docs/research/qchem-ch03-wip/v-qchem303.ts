import { countLessonWords } from '../../../src/data/library/types'
import { lessonQchemL as lesson } from './part-qchem303'

/* v-qchem303 — seat L engine (EXAM-GAP LANE RUN 40, rotation slot 10):
 * ENGINE (recompute EVERY pinned HCl/DCl register number) + PINS (audit the part).
 * final line: `qchemL TOTAL: N pass, M fail` — exit 1 on any fail.
 *
 * Register: HCl/DCl only (ch.2 already told CO — never re-priced here).
 * Constants: NIST CODATA-2018, the 2019-SI exact set. Where the seat spec
 * pins a display string whose full-precision arithmetic differs in the last
 * digit (k, A0, theta_vib, E_0, D_e-model cm-1, D0, D_e), the spec's string
 * is quoted in prose and pinned here at the master pin_check_qchem3.py
 * tolerance — the tolerance is declared, never silent. */
type Chk = { name: string; ok: boolean; detail?: string }
const engine: Chk[] = []
const checks: Chk[] = []
const echeck = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })
const near = (a: number, b: number, tol: number): boolean => Math.abs(a - b) <= tol

/* ---------- the exact 2019-SI constants ---------- */
const h = 6.62607015e-34        // J s, exact
const hbar = 1.054571817e-34    // J s (CODATA-2018 derived, 10 digits)
const c = 299792458             // m/s, exact
const e = 1.602176634e-19       // C, exact
const u = 1.66053906660e-27     // kg
const NA = 6.02214076e23        // mol^-1, exact
const kB = 1.380649e-23         // J/K, exact

/* ================= ENGINE: every pinned number recomputed ================= */

/* constants */
echeck('E01 hbar = h/2pi = 1.054571817e-34', near(h / (2 * Math.PI), hbar, 5e-42))
echeck('E02 hc/kB = 1.43877 cm K', near(h * c / kB * 100, 1.43877, 2e-5))
echeck('E03 kT(300 K) = 0.025852 eV', near(kB * 300 / e, 0.025852, 1e-6))
echeck('E04 kT(300) = 208.51 cm^-1', near(300 / (h * c / kB * 100), 208.51, 0.05))

/* the reduced-mass arithmetic (H35Cl) */
const H1 = 1.00782503223, Cl35 = 34.968852682
const mu_HCl_u = H1 * Cl35 / (H1 + Cl35)
const mu_HCl = mu_HCl_u * u
echeck('E05 mu(HCl) = 0.979593 u', near(mu_HCl_u, 0.979593, 2e-6))
echeck('E05b mu(HCl) 5dp census = 0.97959', near(mu_HCl_u, 0.97959, 1e-5))
echeck('E06 mu(HCl) = 1.62665e-27 kg', near(mu_HCl, 1.62665e-27, 1e-31))
echeck('E07 mu closer to H than Cl', Math.abs(mu_HCl_u - 1.00782503223) < Math.abs(mu_HCl_u - Cl35))

/* the harmonic oscillator register (omega~e = 2990.955 cm^-1, Herzberg/CCCBDB) */
const nute = 2990.955
const hw_eV = h * c * nute * 100 / e
echeck('E08 hbar-omega = 0.370831 eV', near(hw_eV, 0.370831, 2e-6))
echeck('E08b hbar-omega 5dp census = 0.37083', near(hw_eV, 0.37083, 1e-5))
echeck('E09 ZPE = 0.185416 eV', near(0.5 * hw_eV, 0.185416, 2e-6))
echeck('E09b ZPE 5dp census = 0.18542', near(0.5 * hw_eV, 0.18542, 1e-5))
echeck('E10 ZPE = 17.89 kJ/mol', near(0.5 * h * c * nute * 100 * NA / 1000, 17.89, 0.05))
echeck('E11 E(v=1) = 0.556247 eV', near(1.5 * hw_eV, 0.556247, 2e-6))
echeck('E12 E(v=2) = 0.927078 eV', near(2.5 * hw_eV, 0.927078, 2e-6))
echeck('E13 ladder spacing uniform', near(1.5 * hw_eV - 0.5 * hw_eV, hw_eV, 1e-12) && near(2.5 * hw_eV - 1.5 * hw_eV, hw_eV, 1e-12))
echeck('E14 vibrational quantum = 35.8 kJ/mol', near(hw_eV * 96.485, 35.8, 0.05))
echeck('E15 ZPE vs kT(300) ratio > 7', 0.185416 / 0.025852 > 7)

/* force constant + classical amplitude of v = 0 */
const omega = 2 * Math.PI * c * nute * 100
const k_HCl = mu_HCl * omega * omega
echeck('E16 k = 517.0 N/m (spec pin, tol = master band)', near(k_HCl, 517.0, 1.0), `exact=${k_HCl.toFixed(4)}`)
echeck('E17 k inside master band [515.9, 518.9]', k_HCl >= 515.9 && k_HCl <= 518.9, `exact=${k_HCl.toFixed(4)}`)
const A0_pm = Math.sqrt(hbar / (mu_HCl * omega)) * 1e12
echeck('E18 A(v=0) = 10.72 pm (spec pin, tol 0.05)', near(A0_pm, 10.72, 0.05), `exact=${A0_pm.toFixed(4)}`)
echeck('E19 A(v=0) inside master tol of 10.72 +/- 0.1', near(A0_pm, 10.72, 0.1))
echeck('E20 r0 = 127.46 pm', near(1.2746e-10 * 1e12, 127.46, 1e-9))
echeck('E21 A/r0 = 8.4% of the bond', near(A0_pm / (1.2746e-10 * 1e12), 0.084, 0.001))

/* the anharmonic Morse register (omega~e xe~ = 52.82 cm^-1) */
const wexe = 52.82
const Ev = (v: number): number => (v + 0.5) * nute - (v + 0.5) * (v + 0.5) * wexe
echeck('E22 Morse E_0 = 1482.28 cm^-1 (spec pin, tol 0.05)', near(Ev(0), 1482.28, 0.05), `exact=${Ev(0).toFixed(4)}`)
echeck('E23 Morse E_1 = 4367.59 cm^-1 (spec pin, tol 0.05)', near(Ev(1), 4367.59, 0.05), `exact=${Ev(1).toFixed(4)}`)
echeck('E24 0->1 fundamental = 2885.31 cm^-1', near(Ev(1) - Ev(0), 2885.31, 0.05))
echeck('E25 fundamental BELOW hbar-omega (the honesty)', Ev(1) - Ev(0) < nute)
echeck('E26 shortfall = 2 omega~xe = 105.64 cm^-1', near(nute - (Ev(1) - Ev(0)), 2 * wexe, 1e-9))
echeck('E27 gap 1->2 = 2779.7', near(Ev(2) - Ev(1), 2779.7, 0.06))
echeck('E28 gap 2->3 = 2674.0', near(Ev(3) - Ev(2), 2674.0, 0.06))
echeck('E29 gap 3->4 = 2568.4', near(Ev(4) - Ev(3), 2568.4, 0.06))
echeck('E30 gap 4->5 = 2462.8', near(Ev(5) - Ev(4), 2462.8, 0.06))
echeck('E31 gap 5->6 = 2357.1', near(Ev(6) - Ev(5), 2357.1, 0.06))
echeck('E32 every gap contracts by 105.64', [1, 2, 3, 4, 5].every((v) => near((Ev(v) - Ev(v - 1)) - (Ev(v + 1) - Ev(v)), 105.64, 1e-9)))
const De_model_cm = nute * nute / (4 * wexe)
echeck('E33 D_e(model) = 42350 cm^-1 (spec pin, tol = master 10)', near(De_model_cm, 42350, 10), `exact=${De_model_cm.toFixed(2)}`)
echeck('E34 D_e(model) = 5.250 eV', near(De_model_cm / 8065.544, 5.250, 0.01))
const vPeak = Array.from({ length: 60 }, (_, v) => v).reduce((best, v) => (Ev(v) > Ev(best) ? v : best), 0)
echeck('E35 Morse census peaks at v = 28', vPeak === 28, `got=${vPeak}`)
echeck('E36 last affordable rung E_28 = 42339 cm^-1', near(Ev(28), 42339, 2))
echeck('E37 E_28 = 5.249 eV', near(Ev(28) / 8065.544, 5.249, 0.002))
echeck('E38 E_28 just under the model ceiling', Ev(28) < De_model_cm)
const qstar = nute / (2 * wexe)
echeck('E39 q* = nu~e/2nu~xe = 28.31', near(qstar, 28.31, 0.01))
const D0_eV = 427.8 * 1000 / (NA * e)
echeck('E40 D0 = 4.433 eV (spec pin, tol = master 0.002)', near(D0_eV, 4.433, 0.002), `exact=${D0_eV.toFixed(6)}`)
const De_actual = D0_eV + 0.5 * hw_eV
echeck('E41 D_e = D0 + ZPE = 4.618 eV (spec pin, tol = master 0.002)', near(De_actual, 4.618, 0.002), `exact=${De_actual.toFixed(6)}`)
echeck('E42 Morse overprices by ~0.63 eV', near(5.250 - 4.618, 0.632, 0.005) && near(De_model_cm / 8065.544 - De_actual, 0.63, 0.01))
echeck('E43 overprice ~61 kJ/mol', near((De_model_cm / 8065.544 - De_actual) * 96.485, 61, 0.5))
echeck('E44 D0 = 427.8 kJ/mol round-trip', near(D0_eV * 96.485, 427.8, 0.1))

/* the rigid rotor register (B~e = 10.5934 cm^-1) */
const B = 10.5934
const I_HCl = h / (8 * Math.PI * Math.PI * c * B * 100)
echeck('E45 I = 2.6425e-47 kg m^2', near(I_HCl * 1e47, 2.6425, 5e-5))
const r0_A = Math.sqrt(I_HCl / mu_HCl) * 1e10
echeck('E46 r0 = 1.2746 A (the round-trip)', near(r0_A, 1.2746, 2e-4), `exact=${r0_A.toFixed(6)}`)
echeck('E47 E_J = B~ J(J+1): J=1 -> 21.1868', near(B * 2, 21.1868, 2e-4))
echeck('E48 J=2 -> 63.5604', near(B * 6, 63.5604, 4e-4))
echeck('E49 J=3 -> 127.1208', near(B * 12, 127.1208, 6e-4))
echeck('E50 J=4 -> 211.868', near(B * 20, 211.868, 8e-4))
echeck('E51 J=5 -> 317.802', near(B * 30, 317.802, 1e-3))
echeck('E52 B~ recovered from pinned E_J3 = 127.1208/12', near(127.1208 / 12, 10.5934, 1e-9))
echeck('E53 E_3 = 0.0158 eV', near(B * 12 * 1.239841984e-4, 0.0158, 6e-5))
echeck('E54 line J->J+1 at 2B~(J+1): J=0 line = 21.1868', near(2 * B, 21.1868, 2e-4))
echeck('E55 J=1 line = 42.3736', near(4 * B, 42.3736, 4e-4))
echeck('E56 J=2 line = 63.5604', near(6 * B, 63.5604, 4e-4))
echeck('E57 J=3 line = 84.7472', near(8 * B, 84.7472, 6e-4))
echeck('E58 lam 0->1 = 472.0 um', near(1 / (2 * B) * 1e4, 472.0, 0.5))
echeck('E59 lam 1->2 = 236.0 um', near(1 / (4 * B) * 1e4, 236.0, 0.5))
echeck('E60 lam 2->3 = 157.3 um', near(1 / (6 * B) * 1e4, 157.3, 0.05))
echeck('E61 lam 3->4 = 118.0 um', near(1 / (8 * B) * 1e4, 118.0, 0.05))
echeck('E62 lam 4->5 = 94.4 um', near(1 / (10 * B) * 1e4, 94.4, 0.05))
echeck('E63 472.0 um line = 635 GHz', near(c / (1 / (2 * B) * 1e-2) / 1e9, 635, 1))
echeck('E64 236.0 um line = 1270 GHz', near(c / (1 / (4 * B) * 1e-2) / 1e9, 1270, 2))
echeck('E65 adjacent lines 2:1 in wavelength', near(472.0 / 236.0, 2, 1e-9))
echeck('E66 lines equally spaced in cm^-1 by 2B~', near(4 * B - 2 * B, 2 * B, 1e-9) && near(6 * B - 4 * B, 2 * B, 1e-9))
echeck('E67 B~(HCl) quoted in solutions = 10.5934', B === 10.5934)

/* temperatures + the population censuses */
const theta_rot = (h * c / kB * 100) * B
const theta_vib = (h * c / kB * 100) * nute
echeck('E68 theta_rot = 15.24 K', near(theta_rot, 15.24, 0.02))
echeck('E69 theta_vib = 4303.7 K (spec pin, tol = master 0.5)', near(theta_vib, 4303.7, 0.5), `exact=${theta_vib.toFixed(4)}`)
const pop = (J: number, T: number): number => (2 * J + 1) * Math.exp(-theta_rot * J * (J + 1) / T)
echeck('E70 J_max census at 300 K = 3', Array.from({ length: 12 }, (_, J) => J).reduce((best, J) => (pop(J, 300) > pop(best, 300) ? J : best), 0) === 3)
echeck('E71 J_max census at 100 K = 1', Array.from({ length: 12 }, (_, J) => J).reduce((best, J) => (pop(J, 100) > pop(best, 100) ? J : best), 0) === 1)
echeck('E72 pop(3, 300) = 3.805', near(pop(3, 300), 3.805, 0.002))
echeck('E73 pop(2, 300) = 3.686', near(pop(2, 300), 3.686, 0.002))
echeck('E74 pop(4, 300) = 3.258', near(pop(4, 300), 3.258, 0.002))
echeck('E75 pop(1, 300) = 2.710', near(pop(1, 300), 2.710, 0.002))
echeck('E76 pop(5, 300) = 2.396', near(pop(5, 300), 2.396, 0.002))
echeck('E77 pop(6, 300) = 1.539', near(pop(6, 300), 1.539, 0.002))
echeck('E78 pop(7, 300) = 0.872', near(pop(7, 300), 0.872, 0.002))
echeck('E79 pop(8, 300) = 0.438', near(pop(8, 300), 0.438, 0.002))
echeck('E80 pop(0, 300) = 1.000', near(pop(0, 300), 1.0, 1e-12))
echeck('E81 pop(1, 100) = 2.212 > pop(2, 100) = 2.004', near(pop(1, 100), 2.212, 0.002) && near(pop(2, 100), 2.004, 0.002))
echeck('E82 J=3 exponent theta_rot*12/300 = 0.610', near(theta_rot * 12 / 300, 0.610, 0.002))

/* the oscillator frozen at 300 K */
const boltz_v1 = Math.exp(-hw_eV / (kB * 300 / e))
echeck('E83 Boltzmann v>=1 at 300 K = 5.893e-07', boltz_v1.toExponential(3) === '5.893e-7', `got=${boltz_v1.toExponential(3)}`)
echeck('E84 exponent hbar-omega/kT = 14.3444', near(0.370831 / 0.025852, 14.3444, 1e-3))
echeck('E85 exp(-14.3444) = 5.893e-07', near(Math.exp(-14.3444), 5.893e-7, 5e-10))
echeck('E86 theta_rot/300 = 0.051, theta_rot/100 = 0.152', near(theta_rot / 300, 0.051, 0.001) && near(theta_rot / 100, 0.152, 0.001))

/* the isotope register (DCl) */
const D1 = 2.01410177812
const mu_DCl_u = D1 * Cl35 / (D1 + Cl35)
const ratio_mu = mu_HCl_u / mu_DCl_u
echeck('E87 mu(DCl) = 1.90441 u', near(mu_DCl_u, 1.90441, 1e-5))
echeck('E88 mu ratio HCl/DCl = 0.51438', near(ratio_mu, 0.51438, 1e-5))
echeck('E89 mu(DCl)/mu(HCl) = 1.944', near(mu_DCl_u / mu_HCl_u, 1.944, 5e-4))
echeck('E90 sqrt-mu ratio = 0.717203', near(Math.sqrt(ratio_mu), 0.717203, 2e-6))
echeck('E91 B~(DCl) = B~(HCl) x mu-ratio = 5.4490', near(B * ratio_mu, 5.4490, 5e-4))
echeck('E92 omega~(DCl) = omega~(HCl) x sqrt-ratio = 2145.12', near(nute * Math.sqrt(ratio_mu), 2145.12, 0.5))
echeck('E93 2B~(DCl) = 10.898 cm^-1', near(2 * B * ratio_mu, 10.898, 5e-4))
echeck('E94 DCl J=0->1 line = 917.6 um', near(1 / (2 * B * ratio_mu) * 1e4, 917.6, 0.1))
echeck('E95 DCl J=1->2 line = 458.8 um', near(1 / (4 * B * ratio_mu) * 1e4, 458.8, 0.1))
echeck('E96 DCl J=2->3 line = 305.9 um', near(1 / (6 * B * ratio_mu) * 1e4, 305.9, 0.1))
echeck('E97 DCl J=3->4 line = 229.4 um', near(1 / (8 * B * ratio_mu) * 1e4, 229.4, 0.1))
echeck('E98 DCl/HCl line-wavelength ratio = mu ratio', near((1 / (2 * B * ratio_mu) * 1e4) / (1 / (2 * B) * 1e4), 1.944, 5e-4))
const I_DCl = h / (8 * Math.PI * Math.PI * c * B * ratio_mu * 100)
echeck('E99 r0(DCl) = r0(HCl) exactly in the rigid model (the shared bond length)', near(Math.sqrt(I_DCl / (mu_DCl_u * u)) * 1e10, r0_A, 1e-9))
echeck('E100 v=0 fraction = 99.99994 %', near((1 - 5.893e-7) * 100, 99.99994, 1e-4))
echeck('E101 omega = 5.634e14 rad/s', near(omega, 5.634e14, 1e11))
echeck('E102 ZPE / kT(300) = 7.17', near(0.185416 / 0.025852, 7.17, 0.01))
echeck('E104 Morse E_2 = 7147.26', near(Ev(2), 7147.26, 0.05))
echeck('E105 Morse E_3 = 9821.30', near(Ev(3), 9821.30, 0.05))
echeck('E106 Morse E_4 = 12389.69', near(Ev(4), 12389.69, 0.05))
echeck('E107 Morse E_5 = 14852.45', near(Ev(5), 14852.45, 0.05))
echeck('E108 one in 1.7 million at v>=1', near(1 / 5.893e-7, 1.7e6, 2e4))
echeck('E109 wrong-law distractor nu~ = 1538.5 (1/mu applied to nu~)', near(nute * ratio_mu, 1538.5, 0.1))

/* ================= PINS: audit the part ================= */
const src = await Bun.file(new URL('./part-qchem303.ts', import.meta.url)).text()
pcheck('P01 id', lesson.id === 'qchem-oscillator-and-rotor')
pcheck('P02 number 3.3 / title', lesson.number === '3.3' && lesson.title === 'The Oscillator-and-Rotor')
pcheck('P03 prerequisites exact', lesson.prerequisites.length === 2 && lesson.prerequisites[0] === 'qchem-the-box-solved' && lesson.prerequisites[1] === 'qchem-uncertainty-applied')
pcheck('P04 sources exact 5', JSON.stringify(lesson.sources) === JSON.stringify(['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'hcl-spectroscopic-register', 'herzberg-handbook']))
pcheck('P05 concepts 5-8 with the register terms', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && lesson.concepts.includes('harmonic oscillator') && lesson.concepts.includes('Hermite polynomials') && lesson.concepts.includes('zero-point energy') && lesson.concepts.includes('Morse potential') && lesson.concepts.includes('anharmonicity') && lesson.concepts.includes('rigid rotor') && lesson.concepts.includes('rotational constant') && lesson.concepts.includes('isotope shift'))
pcheck('P06 objectives exactly 5', (lesson.objectives?.length ?? 0) === 5)
const wc = countLessonWords(lesson)
pcheck('P07 word floor >= 6000', wc >= 6000, `counted=${wc}`)
pcheck('P08 no words field (honest counts)', !('words' in lesson))
const blocks = lesson.blocks
const quizBlock: any = blocks.find((b) => b.kind === 'quiz')
const exBlock: any = blocks.find((b) => b.kind === 'exercises')
pcheck('P09 quiz block 5 items x 5 options', !!quizBlock && quizBlock.items.length === 5 && quizBlock.items.every((q: any) => q.options.length === 5))
const quizKey = quizBlock ? quizBlock.items.map((q: any) => q.answer) : []
pcheck('P10 quiz key pinned [1,1,4,4,0]', JSON.stringify(quizKey) === JSON.stringify([1, 1, 4, 4, 0]), JSON.stringify(quizKey))
pcheck('P11 quiz explains > 40 chars each', !!quizBlock && quizBlock.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
const ex = exBlock
pcheck('P12 exercises block present', !!ex)
const lv: Record<string, number> = {}
if (ex) for (const s of ex.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
pcheck('P13 census L1..L6 = 2/3/3/3/2/2', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
const allQ: any[] = ex ? ex.sets.flatMap((s: any) => s.questions) : []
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
pcheck('P22 table present (the E_v census)', blocks.some((b) => b.kind === 'table'))
pcheck('P23 formula cards >= 4', blocks.filter((b) => b.kind === 'formula').length >= 4)
pcheck('P24 headings match the content plan', ['The Harmonic Craft', 'HCl on the Parabola', 'The Morse Honesty', 'The Rigid Rotor', 'Hot Rotor, Frozen Spring', 'The Isotope Split'].every((ht) => blocks.some((b) => b.kind === 'heading' && b.text === ht)))
pcheck('P25 no lone backslash TeX anywhere in the SOURCE (every command double-backslashed)', (() => {
  const bad: string[] = []
  for (const [i, line] of src.split('\n').entries()) {
    if (line.trim().startsWith('//') || line.trim().startsWith('*') || line.trim().startsWith('/*')) continue
    const scrub = line.replace(/\\u[0-9a-fA-F]{4}/g, '')
    for (const m of scrub.matchAll(/\\[a-zA-Z]/g)) {
      const i2 = m.index ?? 0
      if (i2 > 0 && scrub[i2 - 1] === '\\') continue
      bad.push(`L${i + 1}:${scrub.slice(Math.max(0, i2 - 8), i2 + 12)}`)
    }
  }
  return bad.length === 0
})(), 'lone-backslash hits')
pcheck('P26 U+2212 present in the part (minus law)', src.includes('\u2212'))
pcheck('P27 no caret in SVG text helper args', (() => {
  const calls = [...src.matchAll(/qchemLTxt\(([^)]*)\)/g)].map((m) => m[1])
  return calls.every((s) => !/\^/.test(s))
})())
pcheck('P28 vivid palette census only (no stray, no blue/indigo, no retired hexes)', (() => {
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  return hexes.length > 0 && hexes.every((hx) => vivid.has(hx))
})(), [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0]).filter((hx) => !['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'].includes(hx.toLowerCase())).join(','))
pcheck('P29 Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))
pcheck('P30 pinned register strings present in the part', ['0.97959', '0.370831', '0.185416', '517.0', '10.72', '2885.31', '5.250', '4.618', '15.24', '4303.7', '5.893', '1.2746', '2.6425', '472.0', '236.0', '5.4490', '2145.12', '127.1208'].every((s) => src.includes(s)))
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
pcheck('P32 no backslash in any SVG string', (() => {
  const svgs: string[] = []
  for (const b of blocks) { if (b.kind === 'figure') svgs.push(b.svg) }
  for (const q of allQ) for (const f of (q.figures ?? [])) svgs.push(f.svg)
  return svgs.length > 0 && svgs.every((s) => !s.includes('\\') && !s.includes('^'))
})())

/* ---------- report ---------- */
const ep = engine.filter((x) => x.ok).length
const pp = checks.filter((x) => x.ok).length
for (const x of [...engine, ...checks]) if (!x.ok) console.log(`  FAIL ${x.name} — ${x.detail ?? ''}`)
console.log(`qchemL TOTAL: ${ep + pp} pass, ${engine.length + checks.length - ep - pp} fail`)
if (ep + pp !== engine.length + checks.length) process.exit(1)
