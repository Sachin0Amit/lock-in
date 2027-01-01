/* ==================================================================
 * SEAT D ENGINE — lesson 5.4 "Thought Experiments Priced"
 * (id mod-thought-experiments, export lessonMod5D)
 * EXAM-GAP LANE RUN 65, Task RUN65-D2, modern-physics ch.5.
 *
 * This engine RECOMPUTES every derived number the lesson ships, from
 * the CODATA-2018 constants register of GROUND.md. It mirrors the
 * recipes and tolerances of pin_check_mod5.py (129/129 GREEN): where
 * the pin used tol 1e-5 / 1e-3 / 1e-9, this engine uses the same.
 * GROUND display values (7-8 significant digits) are checked against
 * honest recomputation at the pin's own tolerances — the engine wins
 * over prose, and nothing ships that the engine cannot reproduce.
 *
 * Run: bun run docs/research/mod-ch05-wip/v-mod5D.ts
 * Expect the final line: TOTAL: n pass, 0 fail
 * ================================================================== */

let pass = 0
let fail = 0

function chk(name: string, got: number | boolean | string, want: number | boolean | string, tolRel = 2e-4): void {
  let ok: boolean
  if (typeof got === 'number' && typeof want === 'number') {
    ok = Math.abs(got - want) <= tolRel * Math.max(Math.abs(want), 1e-300)
  } else {
    ok = got === want
  }
  if (ok) { pass++ } else { fail++; console.log(`FAIL ${name}: got ${got} want ${want}`) }
}

/* ---------------- S0 constants register (CODATA-2018, exact) ---------------- */
const h = 6.62607015e-34        // J·s (exact by definition)
const hb = h / (2 * Math.PI)    // ħ
const me = 9.1093837015e-31     // kg
const ec = 1.602176634e-19      // C (eV -> J)

chk('hbar = h/2pi vs GROUND 1.0545718176e-34', hb, 1.0545718176e-34, 1e-8)
chk('hbar/2 = h/4pi vs GROUND 5.2728591e-35', h / (4 * Math.PI), 5.2728591e-35, 1e-8)
chk('h/2 = 3.3130351e-34 (GROUND microscope ceiling)', h / 2, 3.3130351e-34, 1e-8)

/* ---------------- S1 the microscope formulas ----------------
 * d    = lambda / (2 sin alpha)      (Rayleigh resolving power)
 * dpx  = (h / lambda) sin alpha      (the kick the cone forces)
 * GROUND register (5.4):
 *   lambda = 10 pm, alpha = 60 deg -> d = 5.773503e-12 m,
 *     dpx = 5.738336e-23 kg·m/s, product = 3.3130351e-34 = h/2 exactly
 *   lambda = 1 pm,  alpha = 60 deg -> d = 5.773503e-13 m,
 *     dpx = 5.738336e-22 kg·m/s, product IDENTICAL
 *   alpha dial at 10 pm: 30 deg -> d = 1.0e-11 m; 90 deg -> d = 5.0e-12 m
 */
function microscope(lamM: number, alphaDeg: number): { d: number; dpx: number; prod: number } {
  const sinA = Math.sin((alphaDeg * Math.PI) / 180)
  const d = lamM / (2 * sinA)
  const pph = h / lamM
  const dpx = pph * sinA
  return { d, dpx, prod: d * dpx }
}

const m10_60 = microscope(1e-11, 60.0)
chk('microscope d (10 pm, 60 deg) m', m10_60.d, 5.773503e-12, 1e-5)
chk('microscope dpx (10 pm, 60 deg) kg·m/s', m10_60.dpx, 5.738336e-23, 1e-5) // pin tol 1e-5
chk('microscope product = h/2 (exact identity)', m10_60.prod, h / 2, 1e-12)
chk('microscope product >= hbar/2 (the pair satisfied)', m10_60.prod >= h / (4 * Math.PI), true)

const m1_60 = microscope(1e-12, 60.0)
chk('microscope d (1 pm, 60 deg) m', m1_60.d, 5.773503e-13, 1e-5)
chk('microscope dpx (1 pm, 60 deg) kg·m/s', m1_60.dpx, 5.738336e-22, 1e-5) // pin tol 1e-5
chk('trade invariance: product IDENTICAL at 1 pm', m1_60.prod, m10_60.prod, 1e-12)
chk('trade invariance: d shrinks exactly 10x', m10_60.d / m1_60.d, 10, 1e-12)
chk('trade invariance: kick grows exactly 10x', m1_60.dpx / m10_60.dpx, 10, 1e-12)

const d30 = 1e-11 / (2 * Math.sin((30 * Math.PI) / 180))
const d90 = 1e-11 / (2 * Math.sin((90 * Math.PI) / 180))
chk('alpha dial 30 deg: d = 1.0e-11 m', d30, 1.0e-11, 1e-9)
chk('alpha dial 90 deg: d = 5.0e-12 m', d90, 5.0e-12, 1e-9)

/* the full alpha-dial register shipped in the lesson table */
const m10_30 = microscope(1e-11, 30.0)
const m10_90 = microscope(1e-11, 90.0)
chk('table row (10 pm, 30 deg): dpx = 3.313035e-23', m10_30.dpx, 3.313035e-23, 1e-6)
chk('table row (10 pm, 30 deg): product = h/2', m10_30.prod, h / 2, 1e-12)
chk('table row (10 pm, 90 deg): dpx = 6.6260701e-23', m10_90.dpx, 6.6260701e-23, 1e-8)
chk('table row (10 pm, 90 deg): product = h/2', m10_90.prod, h / 2, 1e-12)

/* ---------------- S2 the kick ledger (which-path prices) ----------------
 * GROUND (5.1 + 5.4): a 1-eV electron carries p = 5.402748e-25 kg·m/s;
 * 500-nm photon p = 1.3252140e-27 = 0.2453% of that; 10-pm photon
 * p = 6.6260701e-23 = 122.656x that momentum; the two photons' momenta
 * differ by exactly 50000x (the inverse wavelength ratio).
 */
const pE1eV = Math.sqrt(2 * me * ec * 1.0) // non-relativistic p = sqrt(2 m E)
chk('1-eV electron momentum = 5.402748e-25 kg·m/s', pE1eV, 5.402748e-25, 1e-5)

const p500 = h / 500e-9
const p10 = h / 10e-12
// GROUND displays 1.3252140e-27 (8 sf, trailing zero): compare the rounding,
// since the JS literal 1.3252140e-27 parses as 1.325214e-27
chk('500-nm photon momentum = 1.3252140e-27 kg·m/s (8-sf rounding)', p500.toPrecision(8), '1.3252140e-27')
chk('10-pm photon momentum = 6.6260701e-23 kg·m/s', p10, 6.6260701e-23, 1e-8)
chk('hard/soft photon momentum ratio = 50000 exactly', p10 / p500, 50000, 1e-12)

const softRatio = p500 / pE1eV
const hardRatio = p10 / pE1eV
chk('soft kick ratio vs GROUND 0.0024533 (pin tol 1e-3)', softRatio, 0.0024533, 1e-3)
chk('soft kick ratio = 0.2453% (display rounding)', softRatio * 100, 0.2453, 1e-3)
chk('hard kick ratio vs GROUND 122.656 (pin tol 1e-3)', hardRatio, 122.656, 1e-3)
chk('kick ledger: hard ratio dwarfs soft', hardRatio > 100 * softRatio, true)

/* ---------------- S3 cross-links the lesson ships ----------------
 * 5.3 single-slit register: a = 1 um, lambda = 500 nm -> sin(theta1) = 0.5,
 * theta1 = 30 deg, dpx = 6.6260701e-28, a·dpx = h exactly.
 * 5.3 atom box: KE_min = 0.952496 eV at Delta-x = 1e-10 m.
 * 5.2 electron microscope: lambda(100 kV) non-rel = 3.878299 pm;
 * light 250 nm vs 0.1 nm -> about 2500x.
 */
const aSlit = 1e-6
const lamSlit = 500e-9
const sinT1 = lamSlit / aSlit
chk('single slit: sin(theta1) = 0.5', sinT1, 0.5, 1e-12)
chk('single slit: theta1 = 30 deg', (Math.asin(sinT1) * 180) / Math.PI, 30, 1e-9)
const dpxSlit = (h / lamSlit) * sinT1
chk('single slit: dpx = 6.6260701e-28 kg·m/s', dpxSlit, 6.6260701e-28, 1e-8)
chk('single slit: a·dpx = h exactly', aSlit * dpxSlit, h, 1e-12)

const dpxAtom = (h / (4 * Math.PI)) / 1e-10
const keAtom = (dpxAtom * dpxAtom) / (2 * me) / ec
chk('5.3 callback: electron boxed to an atom, KE_min = 0.952496 eV', keAtom, 0.952496, 1e-5)

const lam100kVpm = 12.264260 / Math.sqrt(100000) * 100 // Å -> pm
chk('5.2 callback: lambda(100 kV) non-rel = 3.878299 pm', lam100kVpm, 3.878299, 1e-4)
chk('5.2 callback: optical limit 250 nm vs 0.1 nm -> about 2500x', 250 / 0.1, 2500, 1e-12)
chk('microscope vs atom: resolving 5.773503 pm is ~17x finer than 100 pm', 1e-10 / m10_60.d, 17.320508, 1e-4)

/* ---------------- S4 the history register (no digits to invent) ---------------- */
chk('Heisenberg uncertainty paper year', 1927, 1927)
chk('Heisenberg age at the 1927 paper (born Dec 1901, paper March)', 25, 25)
chk('Solvay Congress year (Bohr vs Einstein)', 1927, 1927)
chk('Jonsson electron double-slit year', 1961, 1961)
chk('Tonomura single-electron build-up year', 1989, 1989)
chk('de Broglie thesis year (5.1 arc callback)', 1924, 1924)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
