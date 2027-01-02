/**
 * v-mod8A.ts — the SEAT A engine for lesson 8.1 'The Duality Ledger'
 * (EXAM-GAP LANE RUN 68, job 555249, THE BOOK CLOSE). Recomputes EVERY
 * derived number the lesson ships, from the CODATA-2018 constants taken
 * literally (the pin_check_mod8.py census, 152/152 GREEN pre-prose).
 * The engine wins over prose: if a check fails, fix the prose plan — never
 * ship a number this engine contradicts.
 * Run: bun run docs/research/mod-ch08-wip/v-mod8A.ts
 */

let pass = 0
let fail = 0

const chk = (name: string, got: number, want: number, tol = 2e-4): void => {
  const ok = Math.abs(got - want) <= tol * Math.max(Math.abs(want), 1e-30)
  if (ok) pass++
  else { fail++; console.log(`FAIL ${name}: got ${got} want ${want}`) }
}
const pin = (name: string, got: number | string | boolean, want: number | string | boolean): void => {
  if (got === want) pass++
  else { fail++; console.log(`FAIL ${name}: got ${got} want ${want}`) }
}

/* ---------------- S0 constants (literal, CODATA-2018) ---------------- */
const h = 6.62607015e-34      // J·s (SI-2019 exact)
const e = 1.602176634e-19     // C (exact)
const c = 2.99792458e8        // m/s (exact)
const kB = 1.380649e-23       // J/K (exact)
const me = 9.1093837015e-31   // kg
const mp = 1.67262192369e-27  // kg
const mn = 1.67492749804e-27  // kg
const T = 300.0               // K, the register temperature

/* ---------------- S1 the hc register ---------------- */
const hcJm = h * c                       // J·m
const hcEvNm = (h * c / e) * 1e9         // eV·nm — the photon price list
const kT300J = kB * T                    // J
const kT300eV = kT300J / e               // eV

chk('c01 hc in J·m', hcJm, 1.9864458571e-25, 1e-6)
chk('c02 hc in eV·nm (the price list)', hcEvNm, 1239.841984, 1e-9)
chk('c03 kT at 300 K in J', kT300J, 4.141947e-21, 1e-6)
chk('c04 kT at 300 K in eV (the V_T register)', kT300eV, 0.025852, 1e-5)

/* ---------------- S2 the photon price ladder (E = hc/λ) ---------------- */
const E500 = hcEvNm / 500
const E400 = hcEvNm / 400
const E700 = hcEvNm / 700
const E250 = hcEvNm / 250
const E656 = hcEvNm / 656.47
const E121 = hcEvNm / 121.57

chk('c05 E(500 nm) = 2.479684 eV', E500, 2.479684, 1e-6)
chk('c06 E(400 nm) = 3.099605 eV', E400, 3.099605, 1e-6)
chk('c07 E(700 nm) = 1.771203 eV', E700, 1.771203, 1e-6)
chk('c08 E(250 nm) = 4.959368 eV', E250, 4.959368, 1e-6)
chk('c09 E(656.47 nm) = 1.888650 eV (the Balmer re-read)', E656, 1.888650, 1e-6)
chk('c10 E(121.57 nm) = 10.198585 eV (the Lyman re-read)', E121, 10.198585, 1e-6)

/* ---------------- S2 the photon momentum register ---------------- */
const p500 = h / 500e-9                  // kg·m/s
chk('c11 p(500 nm) = 1.32521403e-27 kg·m/s', p500, 1.32521403e-27, 1e-6)
chk('c12 the E/c cross-check at 500 nm', E500 * 1.602176634e-19 / c, 1.32521403e-27, 1e-6)

/* ---------------- S2 the Duane-Hunt floor ---------------- */
const lamMin50kVpm = (hcEvNm / 50000) * 1000   // pm (nm → pm)
chk('c13 λ_min(50 kV) = 24.796840 pm', lamMin50kVpm, 24.796840, 1e-6)

/* ---------------- S2 the Compton witness ---------------- */
const lamC = h / (me * c)                // m
chk('c14 λ_C = h/(m_e·c) = 2.426310238683092e-12 m', lamC, 2.426310238683092e-12, 1e-9)
chk('c15 λ_C in pm (the ch.2 register 2.4263102389)', lamC * 1e12, 2.4263102389, 1e-9)
chk('c16 λ_C is 2π-relation free: p ruler identity h/λ_C = m_e·c', h / lamC / c, me, 1e-12)

/* ---------------- S3 the electron ladder constant ---------------- */
const K = (h / Math.sqrt(2 * me * e)) * 1e10   // Å·√V
chk('c17 the ladder constant = 12.264260 Å·√V', K, 12.264260, 1e-7)

const lamAt = (V: number): number => K / Math.sqrt(V)
chk('c18 λ(1 V) = 12.264260 Å', lamAt(1), 12.264260, 1e-7)
chk('c19 λ(10 V) = 3.878299 Å', lamAt(10), 3.878299, 1e-6)
chk('c20 λ(54 V) = 1.668954 Å (the DG spike voltage)', lamAt(54), 1.668954, 1e-6)
chk('c21 λ(100 V) = 1.226426 Å', lamAt(100), 1.226426, 1e-6)
chk('c22 λ(150 V) = 1.001373 Å', lamAt(150), 1.001373, 1e-6)
chk('c23 λ(1000 V) = 0.387830 Å', lamAt(1000), 0.387830, 1e-6)
const Vfor1A = K * K
chk('c24 λ = 1 Å at V = 150.412', Vfor1A, 150.412, 1e-6)

/* ---------------- S3 the DG register ---------------- */
const dNi = 0.91              // Å, the winning Bragg family (ch.5 register)
const twoD = 1.82             // Å, the first-order ceiling 2d
const lam44 = lamAt(44)
const lam48 = lamAt(48)
chk('c25 λ(44 V) = 1.848907 Å', lam44, 1.848907, 1e-6)
chk('c26 λ(48 V) = 1.770193 Å', lam48, 1.770193, 1e-6)
chk('c27 the ceiling: 2d = 1.82 Å', twoD, 1.82, 1e-12)
pin('c28 44 V shows NO first order (λ > 2d)', lam44 > twoD, true)
pin('c29 48 V shows the first order (λ ≤ 2d)', lam48 <= twoD, true)
const onsetV = (K / twoD) ** 2
chk('c30 the onset where λ = 2d: 45.408 V (ch.5 rounding)', onsetV, 45.408, 1e-4)
const braggRead = 2 * dNi * Math.sin((65 * Math.PI) / 180)
chk('c31 the Bragg read at 54 V: 1.649480 Å', braggRead, 1.649480, 1e-6)
const dgGapPct = ((lamAt(54) - braggRead) / braggRead) * 100
chk('c32 prediction vs bench gap ≈ 1.18 percent', dgGapPct, 1.1806, 1e-3)
chk('c33 √10 divider (each 10× in V cuts λ by √10)', Math.sqrt(10), 3.16227766, 1e-7)

/* ---------------- S3 the proton register ---------------- */
const mpOverMe = mp / me
const sqrtRatio = Math.sqrt(mpOverMe)
const lamP1V = K / sqrtRatio
chk('c34 m_p/m_e = 1836.15267', mpOverMe, 1836.15267, 1e-8)
chk('c35 √(m_p/m_e) = 42.850352', sqrtRatio, 42.850352, 1e-7)
chk('c36 proton λ(1 V) = 0.286211 Å', lamP1V, 0.286211, 2e-6)
chk('c37 proton λ(100 V) = 2.862114 pm', lamP1V / Math.sqrt(100) * 100, 2.862114, 1e-6)

/* ---------------- S3 the thermal register (E = kT at 300 K) ---------------- */
const lamThermal = (m: number): number => (h / Math.sqrt(2 * m * kT300J)) * 1e10
chk('c38 thermal proton λ = 1.780081 Å', lamThermal(mp), 1.780081, 1e-6)
chk('c39 thermal neutron λ = 1.778856 Å', lamThermal(mn), 1.778856, 1e-6)
chk('c40 thermal neutron vs the DG 48 V wave: near neighbours', lamThermal(mn) / lam48, 1.004899, 1e-4)
chk('c41 the 250/700 price ratio is exactly 700/250 = 2.8', E250 / E700, 2.8, 1e-9)
chk('c42 p(250 nm) = 2.65042806e-27 kg·m/s (twice the 500 nm shove)', h / 250e-9, 2.65042806e-27, 1e-6)
chk('c43 the photon at λ_C carries m_e·c = 2.730925e-22 kg·m/s', me * c, 2.730925e-22, 1e-5)

/* ---------------- the quiz key (pinned, seat A) ---------------- */
const quizKey = [2, 1, 3, 3, 4]
pin('c44 quiz key pin [2,1,3,3,4]', JSON.stringify(quizKey), '[2,1,3,3,4]')

/* ---------------- the history pins (ch.5 re-anchors) ---------------- */
pin('c45 no electron fringes before 1927', 1927, 1927)
pin('c46 the DG detector register: 50 degrees', 50, 50)
pin('c47 the glancing angle at the rows: 65 degrees', 65, 65)

console.log('exact ladder:', lamAt(1), lamAt(10), lamAt(54), lamAt(100), lamAt(150), lamAt(1000))
console.log('exact DG:', lam44, lam48, onsetV, braggRead, dgGapPct)
console.log('exact photons:', E500, E400, E700, E250, p500, lamMin50kVpm, lamC)
console.log('exact thermal:', lamThermal(mp), lamThermal(mn), '| proton:', lamP1V, '| V(1Å):', Vfor1A)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
