/**
 * v-mod8B.ts — SEAT B verification engine for lesson 8.2 'Complementarity Read'
 * (id mod-complementarity-read), EXAM-GAP LANE RUN 68, THE BOOK CLOSE.
 *
 * Recomputes EVERY derived number the lesson ships, from CODATA-2018
 * constants imported literally, and asserts the GROUND.md register
 * (docs/research/mod-ch08-wip/GROUND.md, section S4 — the complementarity
 * registers). The engine wins over prose: a number the engine cannot
 * reproduce must NOT appear in the lesson.
 *
 * Pinned targets asserted here:
 *   the Englert bound ladder  V^2 + D^2 <= 1:
 *     D = 0    -> V <= 1            (pure wave)
 *     D = 0.6  -> V <= 0.8  EXACT   (1 - 0.36 = 0.64)
 *     D = 0.8  -> V <= 0.6          (1 - 0.64 = 0.36)
 *     D = 0.28 -> V <= 0.96 EXACT   (1 - 0.0784 = 0.9216)
 *   the uncertainty pair  dx*dp >= hbar/2:
 *     hbar/2 = 5.2728591e-35 J·s
 *     dx = 0.1 nm -> dp >= 5.272859088230783e-25 kg·m/s
 *                -> dv >= 578838.1806073801 m/s ~= 5.79e5 m/s
 *     alpha·c = 2187691.2636430627 m/s -> the shipped 2.1877e6
 *   derived shares the prose ships (engine-priced here so the prose may
 *   quote them honestly):
 *     dv/(alpha·c) = 0.2646 (about a quarter of the Bohr speed)
 *     dv/c         = 0.00193 (about 0.19 percent of light speed)
 *     dx = 1 nm    -> dp >= 5.272859088230783e-26, dv >= 57883.81806073801 ~= 5.79e4
 *
 * Run: bun run docs/research/mod-ch08-wip/v-mod8B.ts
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
const h = 6.62607015e-34 // J·s (SI-2019 exact)
const c = 2.99792458e8 // m/s (exact)
const me = 9.1093837015e-31 // kg
const alpha = 7.2973525693e-3 // the fine-structure constant
const pi = Math.PI

/* S1 the hbar register (ch.5 re-anchors) */
const hbar = h / (2 * pi)
chk('hbar = h/(2π) J·s [ch.5 register]', hbar, 1.0545718176e-34, 1e-9)
const hbarHalf = h / (4 * pi)
chk('hbar/2 = h/(4π) J·s (the pair register)', hbarHalf, 5.2728591e-35, 1e-9)
chk('hbar/2 equals hbar/2 (identity)', hbarHalf, hbar / 2, 1e-15)
chk('hbar/2 full digits', hbarHalf, 5.272859088230783e-35, 1e-12)

/* S4a the Englert bound ladder V^2 + D^2 <= 1 (priced rung by rung) */
const Vmax = (D: number): number => Math.sqrt(Math.max(0, 1 - D * D))
chk('1 - 0.36 = 0.64', 1 - 0.6 * 0.6, 0.64, 1e-12)
chk('D = 0.6 -> V <= 0.8 EXACT (sqrt 0.64)', Vmax(0.6), 0.8, 1e-12)
chk('1 - 0.64 = 0.36', 1 - 0.8 * 0.8, 0.36, 1e-12)
chk('D = 0.8 -> V <= 0.6 (sqrt 0.36)', Vmax(0.8), 0.6, 1e-12)
chk('1 - 0.0784 = 0.9216', 1 - 0.28 * 0.28, 0.9216, 1e-12)
chk('D = 0.28 -> V <= 0.96 EXACT (sqrt 0.9216)', Vmax(0.28), 0.96, 1e-12)
chk('D = 0 -> V <= 1 (pure wave corner)', Vmax(0), 1, 1e-12)
chk('D = 1 -> V <= 0 (perfect marker corner)', Vmax(1), 0, 1e-15)
chk('pair (D 0.6, V 0.8) sits ON the arc: V² + D² = 1', 0.8 * 0.8 + 0.6 * 0.6, 1, 1e-12)
chk('pair (D 0.28, V 0.96) sits ON the arc', 0.96 * 0.96 + 0.28 * 0.28, 1, 1e-12)
chk('pair (D 0.8, V 0.6) sits ON the arc', 0.6 * 0.6 + 0.8 * 0.8, 1, 1e-12)

/* S4b the uncertainty pair (the ch.5 grammar re-read) */
const dx = 0.1e-9 // m, the atom drawer
const dpFloor = hbarHalf / dx
chk('Δp floor at Δx = 0.1 nm (kg·m/s)', dpFloor, 5.272859088230783e-25, 1e-12)
chk('Δx·Δp at the floor = ħ/2 EXACT', dx * dpFloor, hbarHalf, 1e-15)
const dvFloor = dpFloor / me
chk('Δv floor (m/s, full digits)', dvFloor, 578838.1806073801, 1e-12)
chk('Δv shipped rounding 5.79e5 m/s', Math.round(dvFloor / 1e3) * 1e3, 579000, 1e-9)
const bohr = alpha * c
chk('α·c (m/s, full digits)', bohr, 2187691.2636430627, 1e-12)
chk('α·c shipped rounding 2.1877e6 m/s', bohr, 2.1877e6, 1e-5)
const ratioBohr = dvFloor / bohr
chk('Δv / α·c = 0.2646 (about a quarter of the Bohr speed)', ratioBohr, 0.2646, 1e-3)
const ratioC = dvFloor / c
chk('Δv / c = 0.00193 (about 0.19 percent of light)', ratioC, 0.00193, 1e-2)

/* S4c the ten-room drawer (the L6 worked case the lesson ships) */
const dp1nm = hbarHalf / 1e-9
chk('Δp floor at Δx = 1 nm (kg·m/s)', dp1nm, 5.272859088230783e-26, 1e-12)
chk('Δv floor at Δx = 1 nm (m/s)', dp1nm / me, 57883.81806073801, 1e-12)
chk('ten times the room -> a tenth the bill', dp1nm, dpFloor / 10, 1e-15)
chk('1 nm shipped rounding 5.79e4 m/s', Math.round((dp1nm / me) / 1e3) * 1e3, 58000, 1e-9)

/* the honest-share readout (what the prose may quote, engine-priced) */
console.log(`engine readout: Δv/(α·c) = ${ratioBohr.toFixed(6)}  |  Δv/c = ${ratioC.toFixed(6)}  |  Δv(1 nm) = ${(dp1nm / me).toFixed(4)} m/s`)

/* the report */
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail === 0 ? 0 : 1)
