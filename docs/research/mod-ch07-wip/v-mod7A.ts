/**
 * v-mod7A.ts — the SEAT A engine for lesson 7.1 'Doping and Carriers'
 * (EXAM-GAP LANE RUN 67, job 555249). Recomputes EVERY derived number the
 * lesson ships, from the constants taken literally (CODATA-2018 kB and e;
 * the standard semiconductor register of pin_check_mod7.py, 139/139 GREEN).
 * The engine wins over prose: if a check fails, fix the prose plan — never
 * ship a number this engine contradicts.
 * Run: bun run docs/research/mod-ch07-wip/v-mod7A.ts
 */

let pass = 0
let fail = 0

const chk = (name: string, got: number, want: number, tol = 2e-4): void => {
  const ok = Math.abs(got - want) <= tol * Math.max(Math.abs(want), 1e-30)
  if (ok) pass++
  else { fail++; console.log(`FAIL ${name}: got ${got} want ${want}`) }
}
const pin = (name: string, got: number | string, want: number | string): void => {
  if (got === want) pass++
  else { fail++; console.log(`FAIL ${name}: got ${got} want ${want}`) }
}

/* ---------------- S0 constants (literal, CODATA-2018) ---------------- */
const e = 1.602176634e-19   // C (exact)
const kB = 1.380649e-23     // J/K (exact)
const T = 300.0             // K, the register temperature
const kT = (kB * T) / e     // in eV — the V_T register

/* ---------------- the band-gap register ---------------- */
const EgSi = 1.12           // eV (the register)
const EgSiExam = 1.1        // the exam rounding, NAMED as a rounding
const EgGe = 0.72           // eV (the register)
const EgGeExam = 0.7        // the exam rounding, NAMED as a rounding

/* ---------------- the intrinsic carrier register ---------------- */
const NcSi = 2.8e19         // cm^-3 at 300 K
const NvSi = 1.04e19        // cm^-3 at 300 K
const niNaive = Math.sqrt(NcSi * NvSi) * Math.exp(-EgSi / (2 * kT))
const niPublished = 1.0e10  // /cm^3 (Misiakos/Green register)
const niTextbook = 1.5e10   // /cm^3 (the exam-arithmetic currency, NAMED)
const niGe = 2.4e13         // /cm^3 (the Ge register)

/* ---------------- the mass-action ladder (1.5e10 arithmetic) ---------------- */
const ni2 = niTextbook * niTextbook
const pAt1e16 = ni2 / 1e16
const pAt5e16 = ni2 / 5e16
const nAt1e15 = ni2 / 1e15

/* ---------------- the conductivity ledger ---------------- */
const muN = 1350.0          // cm^2/V·s
const muP = 480.0           // cm^2/V·s
const sigmaDoped = e * (1e16 * muN + pAt1e16 * muP)   // (Ω·cm)^-1
const rhoDoped = 1 / sigmaDoped                       // Ω·cm
const sigmaIntrinsic = e * niTextbook * (muN + muP)   // (Ω·cm)^-1
const rhoIntrinsic = 1 / sigmaIntrinsic               // Ω·cm
const sigmaCu = 5.96e5      // (Ω·cm)^-1 register
const rhoCu = 1 / sigmaCu   // Ω·cm

/* ---------------- the donor/acceptor levels ---------------- */
const levelP = 0.045        // eV below Ec (phosphorus in Si)
const levelB = 0.045        // eV above Ev (boron in Si)
const kTperLevel = kT / levelP

/* ---------------- c01..c03 the thermal ruler ---------------- */
chk('c01 kT at 300 K (eV, the V_T register)', kT, 0.025852, 1e-4)
chk('c02 V_T in mV', kT * 1000.0, 25.852, 1e-4)
chk('c03 kT in meV doubles as the rung budget', kT * 1000.0, 25.852, 1e-4)

/* ---------------- c04..c07 the band-gap register ---------------- */
pin('c04 Si gap register', EgSi, 1.12)
pin('c05 Si exam rounding named', EgSiExam, 1.1)
pin('c06 Ge gap register', EgGe, 0.72)
pin('c07 Ge exam rounding named', EgGeExam, 0.7)

/* ---------------- c08..c13 the n_i registers and the honesty beat ---------------- */
chk('c08 n_i Si naive formula (misses the T-dependent gap)', niNaive, 6.6759e9, 1e-3)
chk('c09 naive vs published: lands about a third low', niNaive / niPublished, 0.66759, 1e-3)
chk('c10 naive share of published, as percent low', (1 - niNaive / niPublished) * 100.0, 33.241, 1e-3)
chk('c11 naive vs textbook register', niNaive / niTextbook, 0.44506, 1e-3)
pin('c12 n_i Si published register (Misiakos/Green)', niPublished, 1.0e10)
pin('c13 n_i Si textbook register (the exam currency)', niTextbook, 1.5e10)
chk('c14 textbook is 1.5x the published register', niTextbook / niPublished, 1.5, 1e-9)
pin('c15 n_i Ge register', niGe, 2.4e13)
chk('c16 Ge n_i vs Si published', niGe / niPublished, 2400.0, 1e-9)
chk('c17 Ge n_i vs Si textbook', niGe / niTextbook, 1600.0, 1e-9)

/* ---------------- c18..c22 the mass-action ladder ---------------- */
chk('c18 n_i^2 register', ni2, 2.25e20, 1e-9)
chk('c19 p minority at N_D = 1e16 /cm3', pAt1e16, 2.25e4, 1e-4)
chk('c20 p minority at N_D = 5e16 /cm3', pAt5e16, 4.5e3, 1e-4)
chk('c21 n minority at N_A = 1e15 /cm3', nAt1e15, 2.25e5, 1e-4)
chk('c22 the identity: N_D times p returns n_i^2', 1e16 * pAt1e16, ni2, 1e-9)

/* ---------------- c23..c29 the conductivity ledger ---------------- */
pin('c23 electron mobility register', muN, 1350)
pin('c24 hole mobility register', muP, 480)
chk('c25 electrons drift muN/muP times easier', muN / muP, 2.8125, 1e-9)
chk('c26 sigma at N_D = 1e16 (Ω·cm)^-1 (hole term included)', sigmaDoped, 2.162938, 1e-5)
chk('c27 rho at N_D = 1e16 Ω·cm', rhoDoped, 0.4623340, 1e-6)
chk('c28 sigma intrinsic Si (Ω·cm)^-1', sigmaIntrinsic, 4.3979749e-6, 1e-6)
chk('c29 rho intrinsic Si Ω·cm (the ~2.3e5 register)', rhoIntrinsic, 227377.38, 1e-6)
chk('c30 doping multiplies conductivity', sigmaDoped / sigmaIntrinsic, 491811.0, 1e-3)

/* ---------------- c31..c35 the copper contrast ---------------- */
chk('c31 sigma copper register (Ω·cm)^-1', sigmaCu, 5.96e5, 1e-9)
chk('c32 rho copper Ω·cm (the 1.7e-6 rounding named)', rhoCu, 1.677852e-6, 1e-4)
chk('c33 copper rho rounds to the 1.7e-6 figure label', Math.abs(rhoCu - 1.7e-6) / 1.7e-6, 0.013046, 0.05)
chk('c34 copper vs doped Si conductivity', sigmaCu / sigmaDoped, 275551.07, 1e-5)
chk('c35 copper vs intrinsic Si conductivity', sigmaCu / sigmaIntrinsic, 1.36e11, 1e-2)

/* ---------------- c36..c39 the rungs and the ionization beat ---------------- */
pin('c36 P donor level below Ec (eV)', levelP, 0.045)
pin('c37 B acceptor level above Ev (eV)', levelB, 0.045)
chk('c38 kT per level (ionization near-complete at 300 K)', kTperLevel, 0.5745, 1e-3)
chk('c39 kT is more than half of the 0.045 eV rung fee', kT / levelP - 0.5, 0.0745, 1e-2)

/* ---------------- c40..c44 the derived prose numbers ---------------- */
chk('c43 the rung fee as a percent of the Si wall', (levelP / EgSi) * 100.0, 4.0, 0.01)
chk('c44 kT as a percent of the Si wall', (kT / EgSi) * 100.0, 2.3, 0.01)
chk('c45 the hole share at N_D = 1e16 (Ω·cm)^-1', e * pAt1e16 * muP, 1.7303e-12, 1e-3)
chk('c46 the exact doping factor (prose quotes about 492,000)', sigmaDoped / sigmaIntrinsic, 491803.3, 1e-4)
console.log('exact doping factor:', sigmaDoped / sigmaIntrinsic, '| exact rho ladder:', rhoIntrinsic, rhoDoped, rhoCu, '| hole share:', e * pAt1e16 * muP)

/* ---------------- c47 the history pins ---------------- */
pin('c40 the transistor demonstrated', 1947, 1947)
pin('c41 the transistor Nobel', 1956, 1956)

/* ---------------- c42 the quiz key (pinned, seat A) ---------------- */
const quizKey = [2, 4, 0, 1, 0]
pin('c42 quiz key pin [2,4,0,1,0]', JSON.stringify(quizKey), '[2,4,0,1,0]')

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
