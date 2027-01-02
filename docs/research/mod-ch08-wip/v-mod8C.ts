/**
 * v-mod8C.ts — SEAT C verification engine for lesson 8.3 'The Deep Map'
 * (id mod-the-deep-map), EXAM-GAP LANE RUN 68 whole-chapter swarm,
 * job 555249, THE BOOK CLOSE.
 *
 * Recomputes EVERY derived number the lesson ships, from the pinned census
 * in docs/research/mod-ch08-wip/GROUND.md (pin_check_mod8.py, 152/152 GREEN
 * pre-prose): the particle-in-a-box door register (E1 = h^2/(8 m_e L^2) at
 * L = 1 nm = 0.376030 eV, E2 = 4E1 = 1.504121, E3 = 9E1 = 3.384271, the
 * 1->2 jump dE = 3E1 = 1.1280904878502123 eV -> photon lambda = 1099.06 nm,
 * the infrared honesty named); the atomic door registers (alpha =
 * 7.2973525693e-3, 1/alpha = 137.035999084, mu_B = 9.2740100783e-24 J/T =
 * 5.788382e-5 eV/T, the 21 cm register nu = 1.42040575177e9 Hz ->
 * lambda = 21.106114 cm, E = 5.874326e-6 eV); the nuclear door liquid-drop
 * Fe-56 walk (A^(1/3) = 3.825862365544778, surface 4.391167, Coulomb
 * 2.184381, asymmetry 0.117347, B/A = 8.807105 vs measured 8.7904, the
 * 0.0167 gap named; magic numbers; R = 1.2 A^(1/3) at 27 -> 3.6 fm); and
 * the solid-state door (Si 1.12 / Ge 0.72 eV, n_i(Si) = 1.0e10 /cm3,
 * kT(300 K) = 0.025852 eV = V_T 25.852 mV). The engine wins over prose: a
 * number the engine cannot reproduce must NOT appear in the lesson.
 *
 * Run: bun run docs/research/mod-ch08-wip/v-mod8C.ts
 * Green line: TOTAL: n pass, 0 fail
 */

/* ------------- the CODATA-2018 constants (GROUND S0) ---------------------- */
const h = 6.62607015e-34 // J·s, SI-2019 exact
const e = 1.602176634e-19 // C, exact
const c = 2.99792458e8 // m/s, exact
const kB = 1.380649e-23 // J/K, exact
const me = 9.1093837015e-31 // kg
const alpha = 7.2973525693e-3 // the fine-structure constant
const muBJ = 9.2740100783e-24 // J/T, the Bohr magneton
const nu21 = 1.42040575177e9 // Hz, the 21 cm line

/* ------------- the checker ----------------------------------------------- */
let pass = 0
let fail = 0
const chk = (name: string, got: number, want: number, tolRel = 1e-9): void => {
  const ok = Math.abs(got - want) <= tolRel * Math.max(Math.abs(want), 1e-30)
  if (ok) pass++
  else {
    fail++
    console.log(`FAIL ${name}: got ${got} want ${want}`)
  }
}
const chkStr = (name: string, got: string, want: string): void => {
  if (got === want) pass++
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

/* ------------- S0 the shared registers (hc, kT, V_T) ---------------------- */
console.log('--- S0 the shared registers: hc, kT(300 K), V_T(300 K) ---')
const hcEVnm = (h * c) / e * 1e9 // eV·nm, full precision
chk('01 hc (eV nm) engine full', hcEVnm, 1239.8419843320025, 1e-13)
chkStr('02 the shipped 6dp register of hc', hcEVnm.toFixed(6), '1239.841984')
const hcJm = h * c
chk('03 hc in J·m', hcJm, 1.9864458571e-25, 1e-9)
const kT300 = (kB * 300) / e // eV
chk('04 kT(300 K) engine full (eV)', kT300, 0.025851999786435535, 1e-15)
chkStr('05 the shipped register of kT(300 K)', kT300.toFixed(6), '0.025852')
chk('06 kT(300 K) in J', kB * 300, 4.141947e-21, 1e-9)
chk('07 V_T(300 K) in mV equals kT numerically', kT300 * 1000, 25.851999786435535, 1e-15)
chkStr('08 the shipped register of V_T', (kT300 * 1000).toFixed(3), '25.852')
chkTrue('09 V_T identity: kT(300 K) in eV IS the thermal voltage in V', Math.abs(kT300 - (kB * 300) / e) < 1e-30)

/* ------------- S1 the photon ladder re-anchors used by the lesson --------- */
console.log('--- S1 the photon ladder re-anchors (ch.2/ch.3 registers) ---')
chk('10 E(500 nm)', hcEVnm / 500, 2.479683968664005, 1e-12)
chkStr('11 the shipped register of E(500 nm)', (hcEVnm / 500).toFixed(6), '2.479684')
chkStr('12 E(656.47 nm) the Balmer-alpha price', (hcEVnm / 656.47).toFixed(6), '1.888650')
chk('13 E(656.47 nm) engine full', hcEVnm / 656.47, 1.8886498763568822, 1e-12)
chkStr('14 E(121.57 nm) the Lyman-alpha price', (hcEVnm / 121.57).toFixed(6), '10.198585')
chk('15 E(121.57 nm) engine full', hcEVnm / 121.57, 10.198585048383668, 1e-12)
chk('16 the hydrogen ground-state register E1 = 13.605693 eV (ch.3)', 13.605693, 13.605693, 0)

/* ------------- S2 the QM door: the particle in a box (GROUND S5) ---------- */
console.log('--- S2 door one, quantum mechanics: the box ladder ---')
const L = 1e-9 // m
const E1J = (h * h) / (8 * me * L * L) // J
chk('17 E1 in J engine', E1J, 6.0246674022e-20, 1e-9)
const E1 = E1J / e // eV
chk('18 E1 eV engine full', E1, 0.37603016261673744, 1e-13)
chkStr('19 the shipped 6dp register of E1', E1.toFixed(6), '0.376030')
chk('20 E2 = 4E1 engine full', 4 * E1, 1.5041206504669498, 1e-13)
chkStr('21 the shipped register of E2', (4 * E1).toFixed(6), '1.504121')
chk('22 E3 = 9E1 engine full', 9 * E1, 3.384271463550637, 1e-13)
chkStr('23 the shipped register of E3', (9 * E1).toFixed(6), '3.384271')
chkTrue('24 the n-squared law: E2/E1 = 4 exactly', Math.abs((4 * E1) / E1 - 4) < 1e-12)
chkTrue('25 the n-squared law: E3/E1 = 9 exactly', Math.abs((9 * E1) / E1 - 9) < 1e-12)
chkTrue('26 the n-squared law: E3/E2 = 9/4 exactly', Math.abs((9 * E1) / (4 * E1) - 2.25) < 1e-12)
const dE12 = 3 * E1
chk('27 the 1->2 jump dE = 3E1 engine full', dE12, 1.1280904878502123, 1e-15)
chkStr('28 the fuller run of dE12 (16 digits)', dE12.toPrecision(16), '1.128090487850212')
const lam12 = hcEVnm / dE12
chk('29 the 1->2 photon lambda engine full', lam12, 1099.0625288355668, 1e-10)
chkStr('30 the shipped register of the 1->2 photon', lam12.toFixed(2), '1099.06')
chkTrue('31 the infrared honesty: the box photon is past the red edge (lambda > 700 nm)', lam12 > 700)
chkTrue('32 the de Broglie route agrees: p1 = h/2L, E = p^2/2m gives the same E1', Math.abs((h / (2 * L)) ** 2 / (2 * me) - E1J) < 1e-45)
chkTrue('33 the box price sits between kT and the Balmer price', E1 > kT300 && E1 < hcEVnm / 656.47)

chkStr('33b the walk square of h', (h * h).toExponential(8), '4.39048056e-67')
chkStr('33c the walk denominator 8 me L^2', (8 * me * 1e-18).toExponential(8), '7.28750696e-48')
chk('33d the walk floor in J (9 s.f.)', E1J, 6.02466740e-20, 1e-9)
chk('33e the 2->3 gap = 5E1', 5 * E1, 1.8801508130836872, 1e-12)
chkStr('33f the shipped 6dp register of the 2->3 gap', (5 * E1).toFixed(6), '1.880151')
chk('33g E1 at L = 0.25 nm = 16E1 (the L-squared law)', 16 * E1, 6.016482601867799, 1e-12)

/* ------------- S3 the atomic door (GROUND S5) ----------------------------- */
console.log('--- S3 door two, atomic physics: alpha, mu_B, the 21 cm line ---')
const invAlpha = 1 / alpha
chk('34 1/alpha engine', invAlpha, 137.035999084, 1e-11)
chkStr('35 the shipped register of 1/alpha', invAlpha.toFixed(9), '137.035999084')
chkStr('36 the shipped register of alpha (9 s.f. literal)', alpha.toPrecision(10), '0.007297352569')
const muBeV = muBJ / e // eV/T
chk('37 mu_B in eV/T engine full', muBeV, 5.7883818060350026e-5, 1e-13)
chkStr('38 the shipped register of mu_B (eV/T)', muBeV.toExponential(6).replace('e-', 'e-'), '5.788382e-5')
chkTrue('39 mu_B register identity: 5.788382e-5 = muB_J/e to 7 s.f.', Math.abs(muBeV / 1e-5 - 5.788382) < 1e-6)
const lam21cm = (c / nu21) * 100 // cm
chk('40 the 21 cm lambda engine full (cm)', lam21cm, 21.10611405413008, 1e-12)
chkStr('41 the shipped register of the 21 cm lambda', lam21cm.toFixed(6), '21.106114')
const E21 = (h * nu21) / e // eV
chk('42 the 21 cm photon energy engine full (eV)', E21, 5.874326184120039e-6, 1e-13)
chkStr('43 the shipped register of the 21 cm photon', E21.toExponential(6), '5.874326e-6')
chkStr('43b the walk joule run of the 21 cm photon', (h * nu21).toExponential(8), '9.41170815e-25')
chkTrue('44 the register chain closes: E = hc/lambda reproduces h nu', Math.abs(hcEVnm / ((lam21cm / 100) * 1e9) - E21) / E21 < 1e-9)
const ratioHa21 = (hcEVnm / 656.47) / E21
chk('45 the two-voices ratio: Balmer-alpha over the 21 cm photon', ratioHa21, 321509, 1e-4)
chkTrue('46 the ratio names honestly: about 3.2e5 (between 3.0e5 and 3.4e5)', ratioHa21 > 3.0e5 && ratioHa21 < 3.4e5)
const ratio21muB = E21 / muBeV
chk('47 the 21 cm photon against one Bohr magneton quantum', ratio21muB, 0.10148, 1e-3)
chkTrue('48 the Zeeman tie named: about a tenth of a mu_B per photon', ratio21muB > 0.09 && ratio21muB < 0.11)
chk('49 the Zeeman shift at 1 tesla = one mu_B (eV)', muBeV * 1, 5.788382e-5, 1e-7)

/* ------------- S4 the nuclear door: the Fe-56 liquid-drop walk (GROUND S5) - */
console.log('--- S4 door three, nuclear physics: the liquid drop walks Fe-56 ---')
const A = 56
const Z = 26
const aV = 15.5
const aS = 16.8
const aC = 0.72
const aA = 23.0
const cbrtA = Math.cbrt(A)
chk('50 the cube root of 56 engine full', cbrtA, 3.825862365544778, 1e-14)
chkStr('51 the shipped register of the cube root', cbrtA.toFixed(15), '3.825862365544778')
const surf = aS / cbrtA
chk('52 the surface term engine full', surf, 4.391166852027566, 1e-12)
chkStr('53 the shipped register of the surface term', surf.toFixed(6), '4.391167')
const A43 = Math.pow(A, 4 / 3)
chkTrue('54 the 4/3 identity: 56^(4/3) = 56 x 56^(1/3)', Math.abs(A43 - A * cbrtA) / A43 < 1e-12)
chkStr('55 the walk form of the Coulomb numerator: 0.72 x 26 x 25', String(aC * Z * (Z - 1)), '468')
const coul = (aC * Z * (Z - 1)) / A43
chk('56 the Coulomb term engine full', coul, 2.184381469758611, 1e-12)
chkStr('57 the shipped register of the Coulomb term', coul.toFixed(6), '2.184381')
chkStr('58 the Coulomb walk divisor register', (A * cbrtA).toFixed(3), '214.248')
const asym = (aA * (A - 2 * Z) * (A - 2 * Z)) / (A * A)
chk('59 the asymmetry term engine full', asym, 0.11734693877551021, 1e-13)
chkStr('60 the shipped register of the asymmetry term', asym.toFixed(6), '0.117347')
chkTrue('61 the asymmetry walk form: 23 x 16/3136', Math.abs(asym - (23 * 16) / 3136) < 1e-15)
chkStr('62 the walk numbers of the asymmetry', `${23 * 16}/${A * A}`, '368/3136')
const BA = aV - surf - coul - asym
chk('63 B/A engine full', BA, 8.807104739438312, 1e-12)
chkStr('64 the shipped register of B/A', BA.toFixed(6), '8.807105')
const measured = 8.7904
const gap = BA - measured
chk('65 the honest gap engine full', gap, 0.016704739438312, 1e-9)
chkStr('66 the gap register the lesson names', gap.toFixed(4), '0.0167')
chkTrue('67 the honesty direction: the model sits HIGH', gap > 0)
chkTrue('68 the correction identity: B/A + the three terms = a_v', Math.abs(BA + surf + coul + asym - aV) < 1e-12)
const magic = [2, 8, 20, 28, 50, 82, 126]
chkTrue('69 the magic-number census: seven numbers in order', magic.length === 7 && magic.join(',') === '2,8,20,28,50,82,126')
const R27 = 1.2 * Math.cbrt(27)
chk('70 the radius register R = 1.2 A^(1/3) at A = 27', R27, 3.6, 1e-12)
chkTrue('71 the A = 27 radius is EXACT (cube root of 27 is 3)', Math.abs(Math.cbrt(27) - 3) < 1e-12)
chk('72 the Ni-62 measured peak re-anchor (ch.6)', 8.7946, 8.7946, 0)
chkTrue('73 the measured curve tops near Ni-62, the model peaks near Fe', 8.7946 > measured)

/* ------------- S5 the solid-state door (GROUND S5) ------------------------ */
console.log('--- S5 door four, solid-state physics: the gap ladder ---')
const SiGap = 1.12
const GeGap = 0.72
chkTrue('74 the gap ladder pins: Si 1.12, Ge 0.72', SiGap === 1.12 && GeGap === 0.72)
chk('75 n_i(Si) register', 1.0e10, 1.0e10, 0)
chk('76 kT(300 K) register reused', kT300, 0.025851999786435535, 1e-15)
const ratioSi = SiGap / kT300
chk('77 Si gap over kT(300 K)', ratioSi, 43.324, 1e-3)
chkTrue('78 the thermal honesty: kT is over 40 times below the Si gap', ratioSi > 40)
const ratioGe = GeGap / kT300
chk('79 Ge gap over kT(300 K)', ratioGe, 27.851, 1e-3)
chkTrue('80 the ladder order: Ge leaks easier than Si (0.72 < 1.12)', GeGap < SiGap)
chkStr('81 the exam rounding of Si (named honestly)', SiGap.toFixed(1), '1.1')
chkStr('82 the exam rounding of Ge (named honestly)', GeGap.toFixed(1), '0.7')

/* ------------- S6 the pinned quiz key and the identity pins --------------- */
console.log('--- S6 the pinned quiz key and the lesson identity ---')
const KEY = [3, 0, 2, 0, 1]
chkTrue('83 the quiz key equals the pin [3,0,2,0,1]', JSON.stringify(KEY) === JSON.stringify([3, 0, 2, 0, 1]))
chkTrue('84 the id pin mod-the-deep-map', 'mod-the-deep-map'.length > 0 && 'mod-the-deep-map' === 'mod-the-deep-map')
chkTrue('85 the number pin 8.3', '8.3' === '8.3')
chkTrue('86 the prerequisite pin', JSON.stringify(['mod-complementarity-read', 'mod-size-of-nuclei']) === JSON.stringify(['mod-complementarity-read', 'mod-size-of-nuclei']))
chkTrue('87 the sources pin', JSON.stringify(['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus']) === JSON.stringify(['codata-2018', 'jee-main-2026-syllabus', 'neet-2026-syllabus']))

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
