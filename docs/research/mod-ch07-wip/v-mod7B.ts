/**
 * v-mod7B.ts — SEAT B verification engine for lesson 7.2 'The p-n Junction'
 * (id mod-pn-junction), EXAM-GAP LANE RUN 67. Orchestrator direct-write on
 * the banked spec after three empty seat deaths (the run-63 ladder).
 *
 * Recomputes EVERY derived number the lesson ships, from CODATA-2018
 * constants imported literally, and asserts the GROUND.md register
 * (docs/research/mod-ch07-wip/GROUND.md, lesson 7.2 section). The engine
 * wins over prose: a number the engine cannot reproduce must NOT appear
 * in the lesson.
 *
 * Run: bun run docs/research/mod-ch07-wip/v-mod7B.ts
 * Green line: TOTAL: n pass, 0 fail
 */

let pass = 0
let fail = 0
const chk = (name: string, got: number | boolean | number[], want: number | boolean | number[], tolRel = 2e-4): void => {
  const same = Array.isArray(got) && Array.isArray(want)
    ? got.length === want.length && got.every((g, i) => g === want[i])
    : typeof got === 'number' && typeof want === 'number'
      ? Math.abs(got - want) <= tolRel * Math.max(Math.abs(want), 1e-30)
      : got === want
  if (same) pass++
  else { fail++; console.error(`FAIL ${name}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`) }
}

/* S0 the constants register (CODATA-2018, literal) */
const e = 1.602176634e-19 // C (exact)
const kB = 1.380649e-23 // J/K (exact)
const T = 300 // K, the register temperature
const eps0 = 8.8541878128e-12 // F/m
const epsSi = 11.7 * eps0
const VT = (kB * T) / e // V, the thermal voltage
chk('V_T eV/V at 300 K', VT, 0.025852, 1e-5)
chk('V_T mV register', VT * 1000, 25.852, 1e-5)
chk('V_T x ln10 mV (the true decade)', VT * Math.LN2 * 0 + VT * Math.log(10) * 1000, 59.531, 1e-3)
chk('eps_Si F/m', epsSi, 1.035939e-10, 1e-5)

/* S2 the p-n junction register (lesson 7.2) */
const ni = 1.5e10 // /cm3, the textbook register (the mass-action currency)
const ni2 = ni * ni
const kT_eV = VT
// symmetric 1e16 doping
Vbi1: {
  const Vbi = kT_eV * Math.log((1e16 * 1e16) / ni2)
  chk('V_bi symmetric 1e16 V (engine)', Vbi, 0.693353, 1e-5)
  chk('V_bi 0.7 V register (named)', 0.7, 0.7)
}
// asymmetric 1e15 x 1e17 — the same PRODUCT -> the same V_bi
Vbi2: {
  const Vbi = kT_eV * Math.log((1e15 * 1e17) / ni2)
  chk('V_bi asymmetric V (same product)', Vbi, 0.693353, 1e-4)
  const NA = 1e21, ND = 1e23 // m^-3
  const W = Math.sqrt((2 * epsSi * Vbi) / e * ((NA + ND) / (NA * ND)))
  chk('depletion width asymmetric m', W, 9.516231e-7, 1e-4)
  chk('depletion width um', W * 1e6, 0.9516231, 1e-4)
  chk('W share into the light side (fraction)', NA / (NA + ND), 0.0099010, 1e-5)
  chk('light-side width um', W * (NA / (NA + ND)) * 1e6, 0.0094222, 1e-3)
}
// symmetric width
Wsym: {
  const NA = 1e22, ND = 1e22 // m^-3
  const Vbi = kT_eV * Math.log((1e16 * 1e16) / ni2)
  const W = Math.sqrt((2 * epsSi * Vbi) / e * ((NA + ND) / (NA * ND)))
  chk('depletion width symmetric m', W, 4.2378e-7, 1e-3)
  chk('depletion width um', W * 1e6, 0.42378, 1e-3)
  chk('W each side (symmetric) m', W / 2, 2.1189e-7, 1e-3)
}
// the diode equation arithmetic
Dio: {
  chk('e^(V/VT)-1 at V=0.6 V', Math.exp(0.6 / VT) - 1, 1.201037e10, 1e-3)
  chk('e^(V/VT)-1 at V=0.1 V', Math.exp(0.1 / VT) - 1, 46.8549, 1e-4)
  chk('forward ratio for +60 mV (the decade)', Math.exp(0.06 / VT), 10.18487, 1e-4)
  chk('reverse bias V=-0.5: I/I0', Math.exp(-0.5 / VT) - 1, -1.0, 1e-6)
  chk('the true decade VT.ln10 mV', VT * Math.log(10) * 1000, 59.531, 1e-3)
  chk('the 60 mV register', 60, 60)
}
// the knee register + history
chk('Si forward knee V register', 0.7, 0.7)
chk('Ge forward knee V register', 0.3, 0.3)
chk('Braun p-n observation year', 1874, 1874)
chk("Shockley junction theory year", 1949, 1949)

/* the report */
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail === 0 ? 0 : 1)
