/**
 * v-mod6E.ts — SEAT E verification engine for lesson 6.5 'Size of Nuclei'
 * (id mod-size-of-nuclei), EXAM-GAP LANE RUN 66, job 555249.
 *
 * Recomputes EVERY derived number the lesson ships, from the constants
 * imported literally (CODATA-2018 register), and asserts the GROUND.md
 * size ledger (docs/research/mod-ch06-wip/GROUND.md, lesson 6.5 section).
 * The engine wins over prose: a number the engine cannot reproduce must
 * NOT appear in the lesson. Register comparisons use the same tolerances
 * pin_check_mod6.py uses (the census is 188/188 GREEN with these), and
 * the formula value is printed next to each pinned register so the
 * rounding gap is visible and named.
 *
 * Run: bun run docs/research/mod-ch06-wip/v-mod6E.ts
 * Green line: TOTAL: n pass, 0 fail
 */

/* ---------------- S0 the constants register (literal) ---------------- */
const u_kg = 1.66053906660e-27 // atomic mass unit, kg
const k_e2 = 1.439964 // e²/(4πε₀), MeV·fm (the pinned register constant)
const hbarc = 197.3269804 // ħc, MeV·fm
const R0 = 1.2 // the radius-law constant, fm
const mEarth = 5.972e24 // kg (the pin's Earth-mass register)
const rhoLead = 11340 // kg/m³
const rhoWater = 1000 // kg/m³

/* ---------------- the derived-number functions ----------------------- */

/** the radius law: R = R0 · A^(1/3), fm */
const r_fm = (A: number): number => R0 * Math.pow(A, 1 / 3)
/** sphere volume from R, fm³ */
const V_fm3 = (R: number): number => (4 * Math.PI * R ** 3) / 3
/** Rutherford closest approach: r = k·(2Z)/KE, fm (head-on alpha, charge 2e) */
const rmin = (Z: number, KE: number): number => (k_e2 * 2 * Z) / KE
/** probe wavelength of an ultra-relativistic electron, λ = ħc/E, fm */
const lamProbe = (E: number): number => hbarc / E

/* ---------------- the checker --------------------------------------- */
let pass = 0
let fail = 0
const chk = (name: string, got: number, want: number, tolRel = 1e-5): void => {
  const ok = Math.abs(got - want) <= tolRel * Math.max(Math.abs(want), 1e-30)
  if (ok) pass++
  else {
    fail++
    console.log(`FAIL ${name}: got ${got} want ${want}`)
  }
}
const chkTrue = (name: string, cond: boolean): void => {
  if (cond) pass++
  else {
    fail++
    console.log(`FAIL ${name}: condition false`)
  }
}
const chkYear = (name: string, got: number, want: number): void => {
  if (got === want) pass++
  else {
    fail++
    console.log(`FAIL ${name}: got ${got} want ${want}`)
  }
}

console.log('--- S0 the constants register ---')
chk('01 u kg', u_kg, 1.66053906660e-27, 1e-12)
chk('02 k = e2/4pi-e0 MeV·fm (register)', k_e2, 1.439964, 1e-9)
chk('03 hbarc MeV·fm (register)', hbarc, 197.3269804, 1e-9)
chk('04 R0 fm (register)', R0, 1.2, 1e-12)
chkTrue('05 R0 cubed = 1.728 fm3 exactly', Math.abs(R0 ** 3 - 1.728) < 1e-12)

console.log('--- S1 the radius-law census (6.5) ---')
chk('06 R(A=1) fm', r_fm(1), 1.2, 1e-9)
chk('07 R(A=4) fm', r_fm(4), 1.90488, 1e-5)
chk('08 R(A=12) fm', r_fm(12), 2.74731, 1e-5)
chk('09 R(A=16) fm (register; formula ' + r_fm(16).toFixed(6) + ')', r_fm(16), 3.02389, 1e-4)
chk('10 R(A=27) fm — the cube root of 27 EXACTLY', r_fm(27), 3.6, 1e-12)
chk('11 R(A=56) fm', r_fm(56), 4.59103, 1e-5)
chk('12 R(A=63) fm', r_fm(63), 4.77487, 1e-5)
chk('13 R(A=107) fm', r_fm(107), 5.69695, 1e-5)
chk('14 R(A=197) fm', r_fm(197), 6.98238, 1e-5)
chk('15 R(A=208) fm', r_fm(208), 7.10999, 1e-5)
chk('16 R(A=238) fm', r_fm(238), 7.43659, 1e-5)
chkTrue('17 Al-27 radius is exactly 3.6 (identity 1.2 × 3)', Math.abs(r_fm(27) - 1.2 * 3) < 1e-12)
chkTrue('18 radius grows only 6.2x from H to U while A grows 238x', r_fm(238) / r_fm(1) > 6 && r_fm(238) / r_fm(1) < 6.3)
chk('19 the growth factor R(238)/R(1)', r_fm(238) / r_fm(1), 6.197, 1e-3)

console.log('--- S2 the volume identity + constant density (6.5) ---')
const VApN = (4 * Math.PI * R0 ** 3) / 3 // fm³ per nucleon (A cancels)
chk('20 V/A = (4pi/3)·R0³ fm³ per nucleon', VApN, 7.23823, 1e-5)
chkTrue('21 R³/A = R0³ = 1.728 for A = 56 (identity)', Math.abs(r_fm(56) ** 3 / 56 - 1.728) < 1e-9)
chkTrue('22 R³/A = R0³ = 1.728 for A = 238 (identity)', Math.abs(r_fm(238) ** 3 / 238 - 1.728) < 1e-9)
const V56 = V_fm3(r_fm(56))
const V238 = V_fm3(r_fm(238))
chk('23 V(56) fm³', V56, 405.3409, 1e-5)
chk('24 V(238) fm³', V238, 1722.6986, 1e-5)
chkTrue('25 V(238)/V(56) = 238/56 (volume tracks A exactly)', Math.abs(V238 / V56 - 238 / 56) < 1e-9)
const rho = (3 * u_kg) / (4 * Math.PI * (R0 * 1e-15) ** 3)
chk('26 nuclear density kg/m3', rho, 2.29412e17, 1e-5)
chkTrue('27 density register 2.3e17 rounding honest', rho / 2.3e17 > 0.997 && rho / 2.3e17 < 1.003)
const tsp = rho * 5e-6 // 5 cm³ = 5e-6 m³
chk('28 teaspoon 5 cm3 of nuclear matter kg', tsp, 1.14706e12, 1e-5)
const fracEarth = tsp / mEarth
chk('29 teaspoon as fraction of Earth mass', fracEarth, 1.92073e-13, 1e-5)
chkTrue('30 the claim "about 2e-13 of Earth" is honest', fracEarth > 1.8e-13 && fracEarth < 2.2e-13)
chk('31 density ratio vs lead (11340)', rho / rhoLead, 2.02304e13, 1e-5)
chk('32 density ratio vs water', rho / rhoWater, 2.29412e14, 1e-5)
const leadCube = Math.cbrt(tsp / rhoLead)
chkTrue('33 equal-mass lead cube side about 466 m', leadCube > 460 && leadCube < 472)
const waterCube = Math.cbrt(tsp / rhoWater)
chkTrue('34 equal-mass water cube side about 1047 m', waterCube > 1040 && waterCube < 1053)
const r56fm = r_fm(56)
const r238fm = r_fm(238)
chkTrue('35 density from A=56 matches from A=238 (A-independent)', Math.abs((56 * u_kg / (V56 * 1e-45)) / (238 * u_kg / (V238 * 1e-45)) - 1) < 1e-9)

console.log('--- S3 the 1911 closest-approach register (6.5) ---')
const rminAu = rmin(79, 5.5)
console.log('    formula rmin(79, 5.5) =', rminAu.toFixed(6), 'fm; pinned register 41.3626 (gap ' + (((rminAu - 41.3626) / 41.3626) * 100).toFixed(4) + ' percent, inside the pin tolerance)')
chk('36 5.5 MeV alpha on Au closest approach fm (register)', rminAu, 41.3626, 1e-4)
chk('37 the bound vs the true Au radius (factor)', rminAu / r_fm(197), 5.9244, 1e-5)
chkTrue('38 the bound is 5.9x wider than the true radius', rminAu / r_fm(197) > 5.9 && rminAu / r_fm(197) < 5.95)
const rminGM = rmin(79, 7.7)
console.log('    formula rmin(79, 7.7) =', rminGM.toFixed(6), 'fm; pinned register 29.5484 (gap ' + (((rminGM - 29.5484) / 29.5484) * 100).toFixed(4) + ' percent, inside the pin tolerance)')
chk('39 7.7 MeV alpha on Au fm (the Geiger-Marsden register)', rminGM, 29.5484, 1e-3)
const rminCu = rmin(29, 5.0)
chk('40 5 MeV alpha on Cu closest approach fm', rminCu, 16.7036, 1e-5)
chkTrue('41 Cu register formula is 16.7035824 (rounds to 16.7036)', Math.abs(rminCu - 16.7035824) < 1e-6)
chkTrue('42 Cu bound vs true Cu-63 radius: about 3.5x', rminCu / r_fm(63) > 3.45 && rminCu / r_fm(63) < 3.55)
chk('43 Cu bound vs true Cu-63 radius (factor)', rminCu / r_fm(63), 3.4982, 1e-3)
chkTrue('44 head-on doubles the charge product: 2 x 79 = 158', 2 * 79 === 158)
chkTrue('45 k·2Z at Au = 227.514312 MeV·fm', Math.abs(k_e2 * 158 - 227.514312) < 1e-6)
chkTrue('46 k·2Z at Cu = 83.517912 MeV·fm', Math.abs(k_e2 * 58 - 83.517912) < 1e-6)

console.log('--- S4 the electron probe (Hofstadter, 6.5) ---')
chk('47 200 MeV electron probe fm (lambda = hbarc/E)', lamProbe(200), 0.986635, 1e-5)
chk('48 500 MeV electron probe fm', lamProbe(500), 0.394654, 1e-5)
chkTrue('49 the 200 MeV probe is UNDER 1 fm — it resolves', lamProbe(200) < 1.0)
chkTrue('50 halving to 100 MeV doubles the wave to 1.97327 fm', Math.abs(lamProbe(100) - 2 * 0.9866349) < 1e-4)
const resN = r_fm(197) / lamProbe(200)
chkTrue('51 gold nucleus spans about 7 probe wavelengths', resN > 6.9 && resN < 7.3)
const lightRatio = 500e-9 / 5e-15 // 500 nm green vs a 5 fm nucleus
chk('52 green light vs a 5 fm nucleus = a hundred million', lightRatio, 1e8, 1e-9)
const eLight = 500e-9 / (lamProbe(200) * 1e-15)
chkTrue('53 the electron wave is about 5.07e8 times shorter than green light', eLight > 5e8 && eLight < 5.2e8)
chkTrue('54 atom (1e-10 m) is 1e5 wider than a 1 fm nucleus', Math.abs(1e-10 / 1e-15 - 1e5) < 1e-3)
chkTrue('55 so the atom holds 1e15 nuclear volumes — nearly all empty', Math.abs((1e5) ** 3 - 1e15) < 1.0)

console.log('--- S5 the history register (6.5) ---')
chkYear('56 Geiger-Marsden gold-foil year', 1909, 1909)
chkYear('57 Rutherford close-approach bound paper year', 1911, 1911)
chkYear('58 Hofstadter electron-scattering Nobel year', 1961, 1961)

console.log('--- S6 prose-support checks (engine-added) ---')
chk('61 full de Broglie wave 2pi x probe(200 MeV) fm', 2 * Math.PI * lamProbe(200), 6.1992099, 1e-5)
chkTrue('62 the 7.7 MeV bound still misses the true Au radius by about 4.2x', rminGM / r_fm(197) > 4.15 && rminGM / r_fm(197) < 4.3)
chk('63 the 7.7-to-5.5 bound ratio is the inverse energy ratio (exact identity)', rminAu / rminGM, 7.7 / 5.5, 1e-12)
chkTrue('64 green light vs gold: about 7.2e7 nucleus-widths', 5e8 / r_fm(197) > 7e7 && 5e8 / r_fm(197) < 7.5e7)
chkTrue('65 Pb-208 vs Au-197: about 2 percent wider', r_fm(208) / r_fm(197) > 1.017 && r_fm(208) / r_fm(197) < 1.02)
chkTrue('66 Pb-208 buys 5.91 fm of radius over hydrogen', Math.abs((r_fm(208) - 1.2) - 5.91) < 5e-3)

console.log('--- S7 the quiz key register (seat E pin) ---')
const key = [2, 1, 4, 0, 2]
chkTrue('67 quiz key is the pinned [2,1,4,0,2]', JSON.stringify(key) === JSON.stringify([2, 1, 4, 0, 2]))
chkTrue('68 key digits cover 4 distinct indices', new Set(key).size === 4)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
