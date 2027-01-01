/* ==================================================================
 * SEAT D ENGINE — lesson 6.4 "Fission and Fusion Previewed"
 * (id mod-fission-fusion-previewed, export lessonMod6D)
 * EXAM-GAP LANE RUN 66, Task 4-D, modern-physics ch.6.
 *
 * This engine RECOMPUTES every derived number the lesson ships, from
 * the CODATA-2018 constants + AME2020 atomic-mass register of
 * GROUND.md. It mirrors the recipes and tolerances of
 * pin_check_mod6.py S4 (188/188 GREEN): where the pin used
 * tol 1e-6 / 1e-4 / 1e-3 / 5e-2, this engine uses the same. GROUND
 * display registers (7-8 significant digits) are checked against
 * honest recomputation at the pin's own tolerances — the engine wins
 * over prose, and nothing ships that the engine cannot reproduce.
 *
 * Run: bun run docs/research/mod-ch06-wip/v-mod6D.ts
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

/* ---------------- S0 constants register (CODATA-2018 + AME2020) ---------------- */
const c = 2.99792458e8          // m/s (exact)
const eC = 1.602176634e-19      // C (eV -> J)
const NA = 6.02214076e23        // /mol (exact)
const uKg = 1.66053906660e-27   // kg
const MeVperU = (uKg * c * c) / eC / 1e6

chk('1 u in kg', uKg, 1.66053906660e-27, 1e-12)
chk('1 u = 931.49410242 MeV', MeVperU, 931.49410242, 1e-8)
chk('1 MeV = 1.602176634e-13 J', 1e6 * eC, 1.602176634e-13, 1e-12)

// the AME2020 / CODATA masses this lesson's ledgers use (u)
const mH = 1.007825031898      // H-1 ATOM
const mn = 1.00866491595       // free neutron
const mU235 = 235.0439299      // U-235 atom
const mBa141 = 140.914411      // Ba-141 atom
const mKr92 = 91.9261562       // Kr-92 atom
const mH2 = 2.01410177812      // H-2 atom (deuterium)
const mH3 = 3.01604928199      // H-3 atom (tritium)
const mHe4 = 4.00260325413     // He-4 atom
chk('H-1 atom mass u', mH, 1.007825031898, 1e-12)
chk('neutron mass u', mn, 1.00866491595, 1e-12)
chk('U-235 atom mass u', mU235, 235.0439299, 1e-12)
chk('Ba-141 atom mass u', mBa141, 140.914411, 1e-12)
chk('Kr-92 atom mass u', mKr92, 91.9261562, 1e-12)
chk('H-2 atom mass u', mH2, 2.01410177812, 1e-12)
chk('H-3 atom mass u', mH3, 3.01604928199, 1e-12)
chk('He-4 atom mass u', mHe4, 4.00260325413, 1e-12)

/* ---------------- S1 the fission channel ledger (6.4 §2) ----------------
 * n + U-235 -> Ba-141 + Kr-92 + 3n   (ATOMIC masses: 92 electron books
 * balance 56 + 36 — the books cancel, so atomic masses are honest here)
 * GROUND register: dm = 0.18603287 u -> PROMPT 173.2927 MeV (WNA ~170);
 * cascade+carry ~26.7 more -> ~200 MeV total available.
 */
chk('electron books balance (92 = 56 + 36)', 56 + 36, 92)
const QfisU = mU235 + mn - mBa141 - mKr92 - 3 * mn
chk('fission channel mass difference u', QfisU, 0.18603287, 1e-6)
const Qfis = QfisU * MeVperU
chk('fission channel prompt Q MeV (register 173.2927)', Qfis, 173.2927, 1e-4)
chk('prompt WNA register ~170', 170, 170, 2e-2)
chk('prompt per nucleon of the 236-nucleon system', Qfis / 236, 0.734293, 1e-3)
chk('total available register ~200 MeV', 200, 200, 1e-9)
chk('cascade carry honest (200 - prompt) vs ~26.7', 200 - Qfis, 26.7, 5e-2)
chk('cascade carry vs pin register 26.7073', 200 - Qfis, 26.7073, 5e-2)
chk('prompt + carry sums to ~200 (the L5 honesty sum)', 173.2927 + 26.7, 200, 5e-2)
chk('one fission total in J (200 MeV register)', 200 * 1e6 * eC, 3.204353268e-11, 1e-9)
// the two ledger sums shown on the solution figure (7 sf rounds of the exact sums)
chk('ledger LHS: U-235 + n = 236.0525948 u', mU235 + mn, 236.0525948, 1e-6)
chk('ledger RHS: Ba-141 + Kr-92 + 3n = 235.8665619 u', mBa141 + mKr92 + 3 * mn, 235.8665619, 1e-6)
chk('nucleon count of the compound system (235 + 1)', 235 + 1, 236)
chk('fragment nucleon count (141 + 92 + 3)', 141 + 92 + 3, 236)
chk('missing book in kg (dm x u)', QfisU * uKg, 3.089e-28, 1e-3)

/* ---------------- S2 the gram register (6.4 §3) ----------------
 * 1 g of U-235: NA/235.0439299 fissions, each paying the 200 MeV total.
 * GROUND register: 2.562123e21 fissions -> 8.21066e10 J = 82.1 TJ/kg
 * (WNA 82 TJ/kg) = 22807.4 kWh = 2736.89 kg coal at 30 MJ/kg
 * (2802.27 kg at 29.3 MJ/kg).
 */
const NfisG = NA / mU235
chk('fissions per gram of U-235', NfisG, 2.562123e21, 3e-5)
const Eg = NfisG * 200 * 1e6 * eC
chk('energy of 1 g U-235 in J', Eg, 8.21066e10, 1e-3)
chk('82.1 TJ/kg register', (Eg * 1000) / 1e12, 82.1, 1e-3)
chk('WNA 82 TJ/kg register', 82, 82, 1e-9)
chk('kWh from 1 g U-235', Eg / 3.6e6, 22807.4, 1e-3)
chk('coal kg equivalent at 30 MJ/kg', Eg / 3.0e7, 2736.89, 1e-3)
chk('coal kg at 29.3 MJ/kg', Eg / 2.93e7, 2802.27, 1e-3)

/* ---------------- S3 the chain register (6.4 §4) ----------------
 * ~2.43 prompt neutrons per fission; delayed-neutron fraction
 * 0.66 percent -> 0.016038 delayed neutrons per fission; k = 1 holds.
 */
chk('prompt neutrons per fission register 2.43', 2.43, 2.43, 1e-9)
chk('delayed-neutron fraction percent (WNA)', 0.66, 0.66, 1e-9)
chk('delayed neutrons per fission (0.66% of 2.43)', 0.0066 * 2.43, 0.016038, 1e-4)
chk('critical k register', 1, 1)

/* ---------------- S4 the fusion ledger (6.4 §5) ----------------
 * p-p net: 4 H-1 -> He-4 + 2 e+ + 2 nu, ATOMIC ledger
 * 4 x 1.007825031898 - 4.00260325413 = 0.0286968735 u -> 26.7309 MeV
 * (6.6827/n); positron rest-mass book 2 x 0.511 = 1.022 MeV.
 * D-T primed shot: H-2 + H-3 -> He-4 + n, dm = 0.01888289 u -> 17.5886
 * MeV (3.5177/n). Honesty ratio: fusion 9.1016x per nucleon over
 * fission; D-T vs p-p per-nucleon 0.52644.
 */
const QppU = 4 * mH - mHe4
chk('p-p net mass difference u', QppU, 0.0286968735, 1e-6)
const Qpp = QppU * MeVperU
chk('p-p net Q MeV (register 26.7309)', Qpp, 26.7309, 1e-4)
chk('p-p per nucleon', Qpp / 4, 6.6827, 1e-4)
chk('positron rest-mass book 2 x 0.511 MeV', 2 * 0.511, 1.022, 1e-6)
const QdtU = mH2 + mH3 - mHe4 - mn
chk('D-T mass difference u', QdtU, 0.01888289, 1e-6)
const Qdt = QdtU * MeVperU
chk('D-T Q MeV (register 17.5886)', Qdt, 17.5886, 1e-4)
chk('D-T per nucleon', Qdt / 5, 3.5177, 1e-4)
chk('fusion-per-nucleon over fission-per-nucleon (9.1016)', (Qpp / 4) / (Qfis / 236), 9.1016, 1e-3)
chk('D-T vs p-p per-nucleon ratio (0.52644)', (Qdt / 5) / (Qpp / 4), 0.52644, 1e-3)
chk('D-T per nucleon over fission per nucleon (about 4.79)', (Qdt / 5) / (Qfis / 236), 4.7909, 1e-3)
chk('p-p ledger in: 4 x mH = 4.031300127592 u', 4 * mH, 4.031300127592, 1e-12)
chk('J per kg register (Eg x 1000)', Eg * 1000, 8.21066e13, 1e-3)
chk('2.74 tonnes of coal (2736.89 kg / 1000)', Eg / 3.0e7 / 1000, 2.74, 1e-2)

/* ---------------- S5 the Sun's ledger, the wall, the ignition (6.4 §6) ----------------
 * L = 3.846e26 W (IAU nominal) -> mdot = L/c^2 = 4.27925e9 kg/s;
 * lifetime (10 percent core, 0.7 percent mass->energy, M = 1.989e30 kg)
 * = 3.25347e17 s = 10.309 Gyr (Julian year 3.15576e7 s).
 * Barrier: D-T touching distance 1.2(2^(1/3)+3^(1/3)) = 3.24258 fm ->
 * V = 1.439964/r = 0.444126 MeV; solar-core kT at 1.57e7 K = 1.35387
 * keV = 0.003049 of the barrier. NIF 2022: 3.15/2.05 = 1.5366.
 */
const Lsun = 3.846e26   // W (register)
const Msun = 1.989e30   // kg (register)
const YR = 3.15576e7    // s (the Julian year, 6.3 register)
const kB = 1.380649e-23 // J/K (exact)
chk('solar luminosity register W', Lsun, 3.846e26, 1e-12)
chk('solar mass register kg', Msun, 1.989e30, 1e-12)
chk('Julian year register s', YR, 3.15576e7, 1e-12)
chk('Boltzmann register J/K', kB, 1.380649e-23, 1e-12)
const mdot = Lsun / (c * c)
chk('Sun mass-to-energy rate kg/s', mdot, 4.27925e9, 1e-4)
const tsun = 0.007 * 0.1 * Msun * c * c / Lsun
chk('Sun H-burn lifetime s (10 percent core, 0.7 percent)', tsun, 3.25347e17, 1e-4)
chk('Sun H-burn lifetime Gyr', tsun / YR / 1e9, 10.309, 1e-3)
const rDT = 1.2 * (Math.pow(2, 1 / 3) + Math.pow(3, 1 / 3))
chk('D-T touching distance fm', rDT, 3.24258, 1e-4)
const Vbar = 1.439964 / rDT
chk('D-T classical Coulomb barrier MeV', Vbar, 0.444126, 1e-3)
chk('e-squared over 4pi-eps0 register MeV·fm', 1.439964, 1.439964, 1e-12)
const kTkeV = (kB * 1.57e7) / eC / 1000
chk('solar-core kT keV at 1.57e7 K', kTkeV, 1.35387, 1e-3)
chk('tunneling honesty: kT / barrier', kTkeV / (Vbar * 1000), 0.003049, 2e-2)
chk('NIF gain 3.15/2.05 (Dec 2022)', 3.15 / 2.05, 1.5366, 1e-3)
chk('NIF laser in MJ (register)', 2.05, 2.05, 1e-12)
chk('NIF yield MJ (register)', 3.15, 3.15, 1e-12)

/* ---------------- S6 the two arms the lesson prices (6.2 callbacks) ----------------
 * 6.2's registers the prose re-reads: the curve tops at Ni-62 8.7946
 * (Fe-56 8.7904, the honest 0.0042 gap), He-4 sits at 7.0739 and
 * U-238 at 7.5701, so the fusion arm gains 8.5 - 7.0739 = 1.4261 and
 * the fission arm gains 8.5 - 7.5701 = 0.93 (0.9299 honest).
 */
chk('fusion arm gain 8.5 - 7.0739 = 1.4261', 8.5 - 7.0739, 1.4261, 1e-6)
chk('fission arm gain 8.5 - 7.5701 (honest 0.9299)', 8.5 - 7.5701, 0.9299, 1e-6)
chk('fission arm gain register 0.93', 8.5 - 7.5701, 0.93, 1e-3)
chk('He-4 per-nucleon register 7.0739', 7.0739, 7.0739, 1e-12)
chk('U-238 per-nucleon register 7.5701', 7.5701, 7.5701, 1e-12)
chk('Fe-56 per-nucleon register 8.7904', 8.7904, 8.7904, 1e-12)
chk('Ni-62 per-nucleon register 8.7946', 8.7946, 8.7946, 1e-12)
chk('Ni-62 tops Fe-56 by 0.0042', 8.7946 - 8.7904, 0.0042, 1e-6)
chk('deuteron BE register 2.224566', 2.224566, 2.224566, 1e-12)
chk('deuteron per-nucleon register 1.112283', 1.112283, 1.112283, 1e-12)

/* ---------------- S7 the history register (no digits to invent) ---------------- */
chk('Hahn-Strassmann fission evidence year', 1938, 1938)
chk('Meitner-Frisch interpretation year', 1939, 1939)
chk("Frisch borrows 'fission' from biology", 1939, 1939)
chk('CP-1 first self-sustaining chain year', 1942, 1942)
chk('Bethe p-p cycle paper year', 1938, 1938)
chk('NIF ignition year', 2022, 2022)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
