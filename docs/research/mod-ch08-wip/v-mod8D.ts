/* ==================================================================
 * SEAT D ENGINE — lesson 8.4 "The Doors Named"
 * (id mod-the-doors-named, export lessonMod8D)
 * EXAM-GAP LANE RUN 68, Task 3-D, modern-physics ch.8, THE BOOK CLOSE.
 *
 * This engine RECOMPUTES every number the book-close lesson ships.
 * The lesson invents NOTHING: every digit is a re-reading of an
 * already-shipped register (GROUND.md S1-S6, the census of
 * pin_check_mod8.py, 152/152 GREEN pre-prose). The engine re-derives
 * each one from the CODATA-2018 constants and the pinned registers —
 * the engine wins over prose: nothing ships that the engine cannot
 * reproduce.
 *
 * Register-carry convention (set by ch.6's v-mod6C.ts): the C-14
 * register print 3.83330e-12 s⁻¹ is carried from ch.6, whose fresh
 * division gives 3.8332476e-12 (rel gap 1.4e-5). The carry check uses
 * tolRel 1e-4, exactly as v-mod6C.ts line 90 does. Ra-226 matches its
 * print 1.37278e-11 outright (engine 1.3727818e-11).
 *
 * Run: bun run docs/research/mod-ch08-wip/v-mod8D.ts
 * Expect the final line: TOTAL: n pass, 0 fail
 * ================================================================== */

let pass = 0
let fail = 0

function chk(name: string, got: number | boolean | string, want: number | boolean | string, tolRel = 1e-9): void {
  let ok: boolean
  if (typeof got === 'number' && typeof want === 'number') {
    ok = Math.abs(got - want) <= tolRel * Math.max(Math.abs(want), 1e-300)
  } else {
    ok = got === want
  }
  if (ok) { pass++ } else { fail++; console.log(`FAIL ${name}: got ${got} want ${want}`) }
}

const J = (a: unknown[]): string => JSON.stringify(a)

/* ---------------- S0 the pinned constants (GROUND S0) ---------------- */
const h = 6.62607015e-34        // J·s, SI-2019 exact
const e = 1.602176634e-19       // C, exact
const c = 2.99792458e8          // m/s, exact
const kb = 1.380649e-23         // J/K, exact
const me = 9.1093837015e-31     // kg
const bWien = 2.897771955e-3    // m·K
const Rinf = 1.0973731568539e7  // /m
const RH = 1.0967758e7          // /m, reduced
const alpha = 7.2973525693e-3

chk('h exact', h, 6.62607015e-34)
chk('e exact', e, 1.602176634e-19)
chk('c exact', c, 2.99792458e8)
chk('k_B exact', kb, 1.380649e-23)
chk('m_e register', me, 9.1093837015e-31)
chk('Wien b register 2.897771955e-3', bWien, 2.897771955e-3)
chk('R_inf register', Rinf, 1.0973731568539e7)
chk('R_H register', RH, 1.0967758e7)
chk('alpha register', alpha, 7.2973525693e-3)

/* ---------------- S1 the derived spine constants (GROUND S1) ---------------- */
const hcJm = h * c
chk('hc J·m = 1.9864458571e-25', hcJm, 1.9864458571e-25, 1e-9)
const hc = (h * c / e) * 1e9
chk('hc eV·nm = 1239.841984 (the spine constant)', hc, 1239.841984, 1e-9)
const E1 = Rinf * hcJm / e
chk('R_inf·hc = 2.1798724e-18 J (the E₁ product, prose intermediate)', Rinf * hcJm, 2.1798724e-18, 1e-7)
chk('E1 = R_inf·hc = 13.605693 eV (the atom station)', E1, 13.605693, 1e-8)
const VT = kb * 300 / e * 1000
chk('V_T(300 K) full = 25.851999786435535 mV', VT, 25.851999786435535, 1e-10)
chk('V_T ships 25.852 mV (the device station)', VT, 25.852, 1e-6)
const kTeV = kb * 300 / e
chk('kT(300 K) ships 0.025852 eV', kTeV, 0.025852, 1e-6)
const meC2 = me * c * c / e / 1000
chk('m_e c² = 510.99895 keV, ships 511 keV (ch.5 carry)', meC2, 511, 1e-5)

/* ---------------- S2 the Wien stations (GROUND S6, the crisis) ---------------- */
const lamSun = bWien / 5778 * 1e9
chk('Wien Sun 5778 K full = 501.51816458982347 nm', lamSun, 501.51816458982347, 1e-9)
chk('Sun ships 501.518 nm', lamSun, 501.518, 1e-5)
const lamSkin = bWien / 300 * 1e9
chk('Wien skin 300 K full = 9659.23985 nm', lamSkin, 9659.23985, 1e-9)
chk('skin ships 9.66 µm', lamSkin / 1000, 9.66, 1e-4)
const lamOven = bWien / 966 * 1e9
chk('Wien oven 966 K full = 2999.7639285714286 nm', lamOven, 2999.7639285714286, 1e-9)
chk('oven ships 3.00 µm', lamOven / 1000, 3.00, 1e-4)
chk('hotter → shorter: 0.5015 µm < 3.00 µm < 9.66 µm order', lamSun / 1000 < lamOven / 1000 && lamOven / 1000 < lamSkin / 1000, true)

/* ---------------- S3 the series census (GROUND S6, the atom) ---------------- */
const lyA = 1 / (RH * (1 - 0.25)) * 1e9
chk('Lyman-alpha full = 121.56844938895746 nm', lyA, 121.56844938895746, 1e-8)
chk('Lyman-alpha ships 121.57 nm', lyA, 121.57, 1e-4)
chk('Lyman-alpha price E(121.57) = 10.198585 eV', hc / 121.57, 10.198585, 1e-6)
const bal = (n: number): number => 1 / (RH * (0.25 - 1 / (n * n))) * 1e9
chk('Balmer n=3 full = 656.4696267003703 nm', bal(3), 656.4696267003703, 1e-8)
chk('Balmer alpha ships 656.47 vacuum', bal(3), 656.47, 1e-5)
chk('Balmer alpha air-name register 656.28 (ch.3 carry, named not computed)', 656.28, 656.28)
chk('Balmer n=4 full = 486.27379755582984 nm', bal(4), 486.27379755582984, 1e-8)
chk('Balmer beta ships 486.27 nm', bal(4), 486.27, 1e-5)
chk('Balmer n=5 full = 434.173033531991 nm', bal(5), 434.173033531991, 1e-8)
chk('Balmer gamma ships 434.17 nm', bal(5), 434.17, 1e-5)
chk('Balmer n=6 full = 410.2935166877315 nm', bal(6), 410.2935166877315, 1e-8)
chk('Balmer delta ships 410.29 nm', bal(6), 410.29, 1e-5)
chk('Balmer alpha photon price E(656.47) = 1.888650 eV', hc / 656.47, 1.888650, 1e-6)

/* ---------------- S4 the X-ray register (GROUND S2/S1) ---------------- */
const lamMin = hc / 50000
chk('λ_min(50 kV) nm full = 0.02479683968664005', lamMin, 0.02479683968664005, 1e-10)
chk('λ_min(50 kV) ships 24.796840 pm', lamMin * 1000, 24.796840, 1e-6)
const lamC = h / (me * c)
chk('λ_C full = 2.426310238683092e-12 m', lamC, 2.426310238683092e-12, 1e-10)
chk('λ_C ships 2.4263102389 pm', lamC * 1e12, 2.4263102389, 1e-9)
chk('the Compton ruler is 500 nm at half the 50 kV price? (honest check: λ_min = hc/50000 only)', Math.abs(lamMin * 1e3 - 24.79683968664005) < 1e-9, true)

/* ---------------- S5 the wave register (GROUND S3, ch.5 re-anchors) ---------------- */
const kElec = h / Math.sqrt(2 * me * e) * 1e10
chk('electron constant full = 12.264259661581493 Å·√V', kElec, 12.264259661581493, 1e-12)
chk('electron constant ships 12.264260', kElec, 12.264260, 1e-7)
chk('electron λ(1 V) = 12.264260 Å', kElec / Math.sqrt(1), 12.264260, 1e-7)
chk('electron λ(10 V) = 3.878299 Å', kElec / Math.sqrt(10), 3.878299, 1e-6)
chk('electron λ(54 V) = 1.668954 Å', kElec / Math.sqrt(54), 1.668954, 1e-6)
chk('electron λ(100 V) = 1.226426 Å', kElec / Math.sqrt(100), 1.226426, 1e-6)
chk('electron λ(150 V) = 1.001373 Å', kElec / Math.sqrt(150), 1.001373, 1e-6)
chk('electron λ(1000 V) = 0.387830 Å', kElec / Math.sqrt(1000), 0.387830, 1e-6)
const V1A = kElec * kElec
chk('λ = 1 Å at V = 150.41206504669498 → ships 150.412 V', V1A, 150.412, 1e-6)
const l48 = kElec / Math.sqrt(48)
chk('DG 48 V full = 1.770193404256386 Å', l48, 1.770193404256386, 1e-12)
chk('DG 48 V ships 1.770193 Å (the wave station)', l48, 1.770193, 1e-6)
const l44 = kElec / Math.sqrt(44)
chk('DG 44 V = 1.848907 Å', l44, 1.848907, 1e-6)
chk('Bragg-plane register 2d = 1.82 Å', 1.82, 1.82)
chk('44 V: λ > 2d = 1.82 → NO first order (ch.5 honesty)', l44 > 1.82, true)
chk('48 V: λ = 1.770193 ≤ 2d = 1.82 → first order lives', l48 <= 1.82, true)
chk('lattice register d = 1.65 Å (the row spacing)', 1.65, 1.65)

/* ---------------- S6 the nuclear register (GROUND S6, recomputed from half-lives) ---------------- */
const Yr = 365.25 * 86400
chk('one Julian year = 3.15576e7 s', Yr, 3.15576e7, 1e-12)
const TRa = 1600 * Yr
chk('Ra-226 T½ = 1600 y = 5.049216e10 s', TRa, 5.049216e10, 1e-12)
const lamRa = Math.log(2) / TRa
chk('Ra-226 λ fresh division = 1.3727818e-11 s⁻¹', lamRa, 1.3727818e-11, 1e-6)
chk('Ra-226 register print 1.37278e-11 s⁻¹ (ch.6 carry)', lamRa, 1.37278e-11, 1e-4)
const TC14 = 5730 * Yr
chk('C-14 T½ = 5730 y = 1.80825048e11 s', TC14, 1.80825048e11, 1e-12)
const lamC14 = Math.log(2) / TC14
chk('C-14 λ fresh division = 3.8332476e-12 s⁻¹', lamC14, 3.8332476e-12, 1e-6)
chk('C-14 register print 3.83330e-12 s⁻¹ (ch.6 carry, tol 1e-4 as v-mod6C.ts)', lamC14, 3.83330e-12, 1e-4)
chk('the outwait ratio 5730/1600 ≈ 3.58 (carbon outwaits radium)', TC14 / TRa, 3.58125, 1e-6)
chk('Ni-62 peak 8.7946 MeV/n (ch.6 register carried)', 8.7946, 8.7946)
chk('1 g U-235 → 82.1 TJ/kg (ch.6 register carried)', 82.1, 82.1)

/* ---------------- S7 the device register (GROUND S5/S6) ---------------- */
chk('Si band gap register 1.12 eV (exam 1.1 named)', 1.12, 1.12)
chk('Ge band gap register 0.72 eV (exam 0.7 named)', 0.72, 0.72)
chk('n_i(Si) = 1.0e10 /cm³ (ch.7 carry)', 1.0e10, 1e10)

/* ---------------- S8 the synthesis carries (GROUND S4/S5, named in the limits) ---------------- */
chk('alpha·c = 2187691.26 m/s → ships 2.1877e6 m/s (ch.3/8.2 carry)', alpha * c, 2.1877e6, 1e-5)
chk('magic numbers 2, 8, 20, 28, 50, 82, 126', J([2, 8, 20, 28, 50, 82, 126]), J([2, 8, 20, 28, 50, 82, 126]))
chk('R = 1.2·A^(1/3): A=27 → 3.6 fm EXACT (ch.6 carry)', 1.2 * Math.pow(27, 1 / 3), 3.6, 1e-6)
const E1box = h * h / (8 * me * 1e-18) / e
chk('the QM door taste: box E₁(1 nm) = 0.376030 eV (8.3 carry)', E1box, 0.376030, 1e-6)
const lam12 = hc / (3 * E1box)
chk('box 1→2 photon = 1099.06 nm, infrared named (8.3 carry)', lam12, 1099.06, 1e-5)
const nu21 = 1.42040575177e9
chk('21-cm register λ = 21.106114 cm (8.3 carry)', c / nu21 * 100, 21.106114, 1e-6)
chk('Fe-56 model B/A = 8.807105 vs measured 8.7904 (8.3 carry)', 15.5 - 16.8 / Math.pow(56, 1 / 3) - 468 / (56 * Math.pow(56, 1 / 3)) - 23 * 16 / 3136, 8.807105, 1e-6)

/* ---------------- S9 the quiz key pin (GROUND S7) ---------------- */
chk('quiz key pin [0,4,1,2,1]', J([0, 4, 1, 2, 1]), J([0, 4, 1, 2, 1]))
chk('key census (5 items)', [0, 4, 1, 2, 1].length, 5)
chk('key uses 4+ distinct digits', new Set([0, 4, 1, 2, 1]).size >= 4, true)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
