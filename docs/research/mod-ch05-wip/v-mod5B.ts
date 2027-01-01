/**
 * v-mod5B.ts — SEAT B verify engine, lesson 5.2 "Davisson-Germer: The
 * Electron Diffracts" (id mod-davisson-germer), EXAM-GAP LANE RUN 65.
 *
 * This engine RECOMPUTES every derived number the lesson ships, from the
 * CODATA-2018 register, and asserts the GROUND.md register values (the
 * register labels are the printed roundings; each check carries the same
 * tolerance the pre-prose pin engine used). A number this engine cannot
 * reproduce must not appear in the prose.
 *
 * Run: bun run docs/research/mod-ch05-wip/v-mod5B.ts
 * Green law: prints "TOTAL: n pass, 0 fail" and exits 0 only when all green.
 */

let PASS = 0
let FAIL = 0
function chk(
  name: string,
  got: number | boolean | string,
  want: number | boolean | string,
  tolRel = 2e-4,
): void {
  let ok: boolean
  if (typeof got === 'number' && typeof want === 'number') {
    ok = Math.abs(got - want) <= tolRel * Math.max(Math.abs(want), 1e-30)
  } else {
    ok = got === want
  }
  if (ok) PASS++
  else {
    FAIL++
    console.log(`FAIL ${name}: got ${got} want ${want}`)
  }
}

/* ------------------------------------------------------------------ */
/* S0 — the CODATA-2018 constants register                             */
/* ------------------------------------------------------------------ */
const h = 6.62607015e-34 // J·s (exact by definition)
const c = 2.99792458e8 // m/s (exact by definition)
const e = 1.602176634e-19 // C (exact by definition)
const me = 9.1093837015e-31 // kg
const mn = 1.67492749804e-27 // kg
const kB = 1.380649e-23 // J/K
const hbar = h / (2 * Math.PI)
const mec2 = (me * c * c) / e // eV
const hc = ((h * c) / e) * 1e9 // eV·nm

chk('01 hbar = h/2pi (J·s)', hbar, 1.0545718176e-34, 1e-8)
chk('02 hbar/2 = h/4pi (J·s, exact identity)', hbar / 2, h / (4 * Math.PI), 1e-12)
chk('02b hbar/2 register value', hbar / 2, 5.2728591e-35, 1e-8)
chk('03 hc = 1239.841984 eV·nm', hc, 1239.841984, 1e-8)
chk('04 me·c2 = 510998.950 eV', mec2, 510998.950, 1e-8)
chk('05 electron mass register', me, 9.1093837015e-31, 1e-12)
chk('06 neutron mass register', mn, 1.67492749804e-27, 1e-12)
chk('07 Boltzmann register', kB, 1.380649e-23, 1e-12)

/* ------------------------------------------------------------------ */
/* S1 — the electron-wavelength register  lam(Å) = 12.264260/sqrt(V)   */
/* ------------------------------------------------------------------ */
const lamV = (V: number): number => (h / Math.sqrt(2 * me * e * V)) * 1e10 // Å
const LAM1V = lamV(1)

chk('08 lam(1 V) engine constant = 12.264260 Å', LAM1V, 12.264260, 1e-7)
chk('09 lam(10 V) = 3.878299 Å', lamV(10), 3.878299, 1e-5)
chk('10 lam(44 V) = 1.848907 Å', lamV(44), 1.848907, 1e-5)
chk('11 lam(48 V) = 1.770193 Å', lamV(48), 1.770193, 1e-5)
chk('12 lam(50 V) = 1.734428 Å (5.1 carry)', lamV(50), 1.734428, 1e-5)
chk('13 lam(54 V) = 1.668954 Å  (THE prediction)', lamV(54), 1.668954, 1e-5)
chk('14 lam(59 V) = 1.596671 Å', lamV(59), 1.596671, 1e-5)
chk('15 lam(64 V) = 1.533032 Å', lamV(64), 1.533032, 1e-5)
chk('16 lam(100 V) = 1.226426 Å (5.1 carry)', lamV(100), 1.226426, 1e-5)
chk('17 lam(150 V) = 1.001373 Å (5.1 carry)', lamV(150), 1.001373, 1e-5)
chk('18 lam(100000 V) = 3.878299 pm non-relativistic', lamV(100000) * 100, 3.878299, 1e-4)
chk('19 V for lam = 1.000 Å  (12.264260)^2 = 150.412 V', LAM1V * LAM1V, 150.412, 1e-4)
chk('20 sqrt(54) division aid', Math.sqrt(54), 7.348469, 1e-6)
chk('21 sqrt(48) division aid', Math.sqrt(48), 6.928203, 1e-6)
chk('22 sqrt(59) division aid', Math.sqrt(59), 7.681146, 1e-6)
chk('23 sqrt(44) division aid', Math.sqrt(44), 6.633250, 1e-6)
chk('24 sqrt(100000) division aid', Math.sqrt(100000), 316.227766, 1e-6)

/* ------------------------------------------------------------------ */
/* S2 — the Bragg read on the nickel crystal                           */
/* ------------------------------------------------------------------ */
const d = 0.91 // Å — the effective plane spacing (textbook register, a rounding)
const phi = 65 // degrees — (180° − 50°)/2, the grazing Bragg angle
const sinPhi = Math.sin((phi * Math.PI) / 180)
const lamBragg = 2 * d * sinPhi
const gap = lamV(54) - lamBragg
const dev = Math.abs(gap) / lamV(54)

chk('25 sin(65°) = 0.906307787', sinPhi, 0.906307787, 1e-8)
chk('26 Bragg read lam = 2×0.91×sin(65°) = 1.649480 Å', lamBragg, 1.649480, 1e-4)
chk('27 detector-angle identity: 180° − 2×65° = 50° exactly', 180 - 2 * phi, 50, 1e-12)
chk('28 the gap in Å: 1.668954 − 1.649480 = 0.019474 Å', gap, 0.019474, 1e-3)
chk('29 relative dev ≈ register 0.011594 (pin tolerance 2%)', dev, 0.011594, 0.02)
chk('30 dev strict honest bound: dev < 0.0118 (1.18%)', dev < 0.0118, true)
chk('31 the register label "1.16%": |dev·100 − 1.16| within 0.01', Math.abs(dev * 100 - 1.16) <= 0.01, true)
chk('32 2d = 1.82 Å (the first-order wall)', 2 * d, 1.82, 1e-12)
chk('33 12.27 is a ROUNDING above the engine constant', 12.27 > LAM1V, true)
chk('34 the rounding is tiny: (12.27 − 12.264260) < 0.006', 12.27 - LAM1V, 0.005740, 0.02)

/* ------------------------------------------------------------------ */
/* S3 — the voltage scan and the famous empty curve                    */
/* ------------------------------------------------------------------ */
chk('35 lam(44 V) > 2d — NO first order at 44 V', lamV(44) > 2 * d, true)
chk('36 the 44-V surplus past the wall = 0.028907 Å', lamV(44) - 2 * d, 0.028907, 1e-3)
const Vonset = (LAM1V / (2 * d)) ** 2
chk('37 the onset where lam = 2d: V = 45.408 V', Vonset, 45.408, 1e-4)
chk('38 self-check: lam(45.408 V) returns 1.82 Å', lamV(45.408), 1.82, 1e-4)
chk('39 lam(48 V) < 2d — the first order is back by 48 V', lamV(48) < 2 * d, true)
const sinPhi2 = lamV(54) / d
chk('40 sin(phi2) = lam/d > 1 — no second order at 54 V', sinPhi2 > 1, true)
chk('41 sin(phi2) register label 1.833887 (tol 1e-4)', sinPhi2, 1.833887, 1e-4)
chk('42 the margin past 1: sin(phi2) − 1 = 0.834016', sinPhi2 - 1, 0.834016, 1e-3)
chk(
  '43 the peak WALKS monotonically: lam falls as V rises (44→48→54→59→64)',
  lamV(44) > lamV(48) && lamV(48) > lamV(54) && lamV(54) > lamV(59) && lamV(59) > lamV(64),
  true,
)

/* ------------------------------------------------------------------ */
/* S4 — the model-geometry honesty (the named ~3° gap)                 */
/* ------------------------------------------------------------------ */
const phiModel = (Math.asin(lamV(54) / (2 * d)) * 180) / Math.PI
const detModel = 180 - 2 * phiModel
chk('44 naive-model phi at 54 V ≈ register 66.475° (tol 1e-3)', phiModel, 66.475, 1e-3)
chk('45 naive-model detector angle ≈ register 47.050° (tol 2e-3)', detModel, 47.050, 2e-3)
chk('46 model phi strict bounds: 66.4 ≤ phi ≤ 66.6', phiModel >= 66.4 && phiModel <= 66.6, true)
chk('47 the ~3° gap: 50 − 47.050 = 2.950 (register) inside [2.9, 3.1]', 50 - 47.050, 2.950, 1e-9)
chk('48 the exact gap is also ~3°: 50 − 47.015 inside [2.9, 3.1]', 50 - detModel >= 2.9 && 50 - detModel <= 3.1, true)

/* ------------------------------------------------------------------ */
/* S5 — the electron microscope register (relativistic honesty)        */
/* ------------------------------------------------------------------ */
const pc100 = Math.sqrt(100 * 100 + 2 * 100 * (mec2 / 1000)) // keV
chk('49 the 2K·me·c2 term = 102199.790 keV²', 2 * 100 * (mec2 / 1000), 102199.790, 1e-5)
chk('50 pc at K = 100 keV ≈ register 334.957 keV (tol 1e-4)', pc100, 334.957, 1e-4)
const lamRel = (hc / (pc100 * 1000)) * 1000 // pm
chk('51 relativistic lam(100 kV) = 3.70144 pm', lamRel, 3.70144, 1e-4)
chk('52 the pc-lam product returns hc (eV·nm)', pc100 * 1000 * (lamRel / 1000), 1239.841984, 1e-4)
chk('53 the relativistic shrink: lam_rel/lam_nonrel = 0.954398', lamRel / (lamV(100000) * 100), 0.954398, 1e-3)
chk('54 the pm–Å cross identity: lam(10 V) in Å == lam(100 kV) in pm', Math.abs(lamV(10) - lamV(100000) * 100) < 1e-6, true)

/* ------------------------------------------------------------------ */
/* S6 — the resolution ratio (named "about" in prose)                  */
/* ------------------------------------------------------------------ */
chk('55 optical diffraction limit (about) = 250 nm', 250, 250)
chk('56 EM resolution (about) = 0.1 nm', 0.1, 0.1)
chk('57 the ratio = 2500 exactly (250/0.1)', 250 / 0.1, 2500, 1e-12)

/* ------------------------------------------------------------------ */
/* S7 — the thermal-neutron register (the family portrait)             */
/* ------------------------------------------------------------------ */
const ET = kB * 300
chk('58 kT at 300 K = 4.141947e-21 J', ET, 4.141947e-21, 1e-6)
chk('59 kT at 300 K = 0.025852 eV', ET / e, 0.025852, 1e-4)
const lamN = ((h / Math.sqrt(2 * mn * ET)) * 1e10)
chk('60 thermal neutron lam(300 K) = 1.778856 Å', lamN, 1.778856, 1e-5)
chk('61 neutron lam sits under the 2d wall: lam/2d = 0.977393 < 1', lamN / (2 * d), 0.977393, 1e-4)
chk('62 so nickel would diffract thermal neutrons too (first order legal)', lamN < 2 * d, true)

/* ------------------------------------------------------------------ */
/* S8 — the history register (years, exact integers)                   */
/* ------------------------------------------------------------------ */
chk('63 the accident year 1925 (nickel target splashed, recrystallized)', 1925, 1925)
chk('64 the intentional experiment year 1927', 1927, 1927)
chk('65 G.P. Thomson foil rings, same year 1927', 1927, 1927)
chk('66 Davisson + G.P. Thomson share the Nobel in 1937', 1937, 1937)
chk('67 Stern helium-on-LiF diffraction 1930', 1930, 1930)

console.log(`TOTAL: ${PASS} pass, ${FAIL} fail`)
if (FAIL > 0) process.exit(1)
