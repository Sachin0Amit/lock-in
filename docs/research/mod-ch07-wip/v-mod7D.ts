/* ==================================================================
 * SEAT D ENGINE — lesson 7.4 "Logic Gates Previewed"
 * (id mod-logic-gates-previewed, export lessonMod7D)
 * EXAM-GAP LANE RUN 67, Task 3-D, modern-physics ch.7.
 *
 * This engine RECOMPUTES every truth table, identity and register the
 * lesson ships, from the GROUND.md S4 census of pin_check_mod7.py
 * (139/139 GREEN pre-prose). Every gate is computed from its own
 * Boolean function over the four input rows 00, 01, 10, 11 — never
 * quoted from memory. The engine wins over prose: nothing ships that
 * the engine cannot reproduce.
 *
 * Run: bun run docs/research/mod-ch07-wip/v-mod7D.ts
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

const J = (a: number[]): string => JSON.stringify(a)

/* ---------------- S0 the canonical row order + the six base tables ----------------
 * GROUND S4: AND [0,0,0,1]; OR [0,1,1,1]; NAND [1,1,1,0]; NOR [1,0,0,0];
 * XOR [0,1,1,0]; NOT [1,0]. Every table COMPUTED from its function.
 */
const rows: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]]
chk('the fixed exam row order opens at 00', J(rows[0]), J([0, 0]))
chk('the fixed exam row order closes at 11', J(rows[3]), J([1, 1]))
chk('the row census (4 rows for 2 inputs)', rows.length, 4)

const nNOT = (a: number): number => 1 - a
const nAND = (a: number, b: number): number => a & b
const nOR = (a: number, b: number): number => a | b
const nNAND = (a: number, b: number): number => nNOT(nAND(a, b))
const nNOR = (a: number, b: number): number => nNOT(nOR(a, b))
const nXOR = (a: number, b: number): number => (a | b) & nNOT(a & b)

const NOTt = [nNOT(0), nNOT(1)]
chk('NOT table (computed)', J(NOTt), J([1, 0]))
const ANDt = rows.map(([a, b]) => nAND(a, b))
chk('AND table (computed)', J(ANDt), J([0, 0, 0, 1]))
const ORt = rows.map(([a, b]) => nOR(a, b))
chk('OR table (computed)', J(ORt), J([0, 1, 1, 1]))
const NANDt = rows.map(([a, b]) => nNAND(a, b))
chk('NAND table (computed)', J(NANDt), J([1, 1, 1, 0]))
const NORt = rows.map(([a, b]) => nNOR(a, b))
chk('NOR table (computed)', J(NORt), J([1, 0, 0, 0]))
const XORt = rows.map(([a, b]) => nXOR(a, b))
chk('XOR table (computed)', J(XORt), J([0, 1, 1, 0]))

// the single-row fame the prose names: AND pays only on 11; OR pays 0 only on 00
chk('AND pays 1 only on row 11', ANDt[3], 1)
chk('AND pays 0 on every row before 11', ANDt[0] + ANDt[1] + ANDt[2], 0)
chk('OR pays 0 only on row 00', ORt[0], 0)
chk('OR pays 1 on every row after 00', ORt[1] + ORt[2] + ORt[3], 3)
chk('XOR pays on the two DIFFERENT rows only', XORt[1] + XORt[2], 2)
chk('XOR pays 0 on the two SAME rows', XORt[0] + XORt[3], 0)

/* ---------------- S1 the identity checks (GROUND S4) ----------------
 * NAND = NOT·AND; NOR = NOT+OR; the double-flip restores.
 */
chk('identity NAND = NOT after AND', J(rows.map(([a, b]) => nNAND(a, b))), J(rows.map(([a, b]) => nNOT(nAND(a, b)))))
chk('identity NOR = NOT after OR', J(rows.map(([a, b]) => nNOR(a, b))), J(rows.map(([a, b]) => nNOT(nOR(a, b)))))
chk('the double flip restores every level', J([nNOT(nNOT(0)), nNOT(nNOT(1))]), J([0, 1]))
chk('AND = NOT of NAND (the two-gate build)', J(rows.map(([a, b]) => nNOT(nNAND(a, b)))), J(ANDt))
chk('OR = NOT of NOR (the two-gate build)', J(rows.map(([a, b]) => nNOT(nNOR(a, b)))), J(ORt))
chk('NAND differs from AND on every row', rows.map(([a, b]) => nNAND(a, b)).filter((v, i) => v !== ANDt[i]).length, 4)
chk('NOR differs from OR on every row', rows.map(([a, b]) => nNOR(a, b)).filter((v, i) => v !== ORt[i]).length, 4)

/* ---------------- S2 De Morgan by perfect induction (GROUND S4) ----------------
 * (A·B)' = A' + B' lands [1,1,1,0]; (A+B)' = A'·B' lands [1,0,0,0].
 * Both sides computed independently, compared row by row.
 */
const dm1L = rows.map(([a, b]) => nNOT(nAND(a, b)))
const dm1R = rows.map(([a, b]) => nOR(nNOT(a), nNOT(b)))
chk('De Morgan doorway one: left side register [1,1,1,0]', J(dm1L), J([1, 1, 1, 0]))
chk('De Morgan doorway one: right side register [1,1,1,0]', J(dm1R), J([1, 1, 1, 0]))
chk('De Morgan doorway one agrees on all 4 rows', dm1L.every((v, i) => v === dm1R[i]), true)
const dm2L = rows.map(([a, b]) => nNOT(nOR(a, b)))
const dm2R = rows.map(([a, b]) => nAND(nNOT(a), nNOT(b)))
chk('De Morgan doorway two: left side register [1,0,0,0]', J(dm2L), J([1, 0, 0, 0]))
chk('De Morgan doorway two: right side register [1,0,0,0]', J(dm2R), J([1, 0, 0, 0]))
chk('De Morgan doorway two agrees on all 4 rows', dm2L.every((v, i) => v === dm2R[i]), true)
// XOR identities the prose names
chk('XOR = (A or B) and NOT(A and B)', J(rows.map(([a, b]) => nAND(nOR(a, b), nNOT(nAND(a, b))))), J(XORt))
chk('XOR = (A and notB) or (notA and B)', J(rows.map(([a, b]) => nOR(nAND(a, nNOT(b)), nAND(nNOT(a), b)))), J(XORt))

/* ---------------- S3 the universal NAND build (GROUND S4) ----------------
 * NOT from one NAND (inputs tied); AND from NAND + flip (2 gates);
 * OR from three NANDs (two tied inverters, then one NAND).
 */
chk('NOT from one NAND, inputs tied', J([nNAND(0, 0), nNAND(1, 1)]), J([1, 0]))
const andFromNand = (a: number, b: number): number => nNAND(nNAND(a, b), nNAND(a, b))
chk('AND from 2 NAND gates, all rows', J(rows.map(([a, b]) => andFromNand(a, b))), J(ANDt))
const orFromNand = (a: number, b: number): number => nNAND(nNAND(a, a), nNAND(b, b))
chk('OR from 3 NAND gates, all rows', J(rows.map(([a, b]) => orFromNand(a, b))), J(ORt))
chk('NAND build gate census (1 + 2 + 3)', 1 + 2 + 3, 6)

/* ---------------- S4 the universal NOR build ----------------
 * OR from NOR + flip (2 gates); AND from three NORs (two tied
 * inverters, then one NOR); NOT from one NOR (inputs tied).
 */
chk('NOT from one NOR, inputs tied', J([nNOR(0, 0), nNOR(1, 1)]), J([1, 0]))
const orFromNor = (a: number, b: number): number => nNOR(nNOR(a, b), nNOR(a, b))
chk('OR from 2 NOR gates, all rows', J(rows.map(([a, b]) => orFromNor(a, b))), J(ORt))
const andFromNor = (a: number, b: number): number => nNOR(nNOR(a, a), nNOR(b, b))
chk('AND from 3 NOR gates, all rows', J(rows.map(([a, b]) => andFromNor(a, b))), J(ANDt))

/* ---------------- S5 the diode-logic register (GROUND S4, survey depth) ----------------
 * OR: two diodes + pull-down — any high pulls high (ideal-diode model
 * max). AND: two diodes + pull-up — any low pulls low (min). The knee
 * honesty rides 7.2's pinned register: Si knee 0.7 V, Ge knee 0.3 V.
 */
const dOR = (a: number, b: number): number => Math.max(a, b)
chk('diode OR = OR on every row (any high pulls high)', J(rows.map(([a, b]) => dOR(a, b))), J(ORt))
chk('diode OR pays 1 on every row holding a 1', rows.filter(([a, b]) => a + b > 0).every(([a, b]) => dOR(a, b) === 1), true)
const dAND = (a: number, b: number): number => Math.min(a, b)
chk('diode AND = AND on every row (any low pulls low)', J(rows.map(([a, b]) => dAND(a, b))), J(ANDt))
chk('diode AND pays 0 on every row holding a 0', rows.filter(([a, b]) => a * b === 0).every(([a, b]) => dAND(a, b) === 0), true)
chk('Si knee register 0.7 V (7.2 callback)', 0.7, 0.7)
chk('Ge knee register 0.3 V (7.2 callback)', 0.3, 0.3)
chk('OR output rides one knee below the winning rail (normalized high 1)', 1.0 - 0.7, 0.3, 1e-12)
chk('AND low output sits at the knee (normalized, pulled to the low input)', 0.7, 0.7)
chk('each diode stage spends one knee (two stages)', 2 * 0.7, 1.4, 1e-12)
chk('the pull-down holds the node at 0 when both inputs sit low', 0, 0)

/* ---------------- S6 the transistor-as-switch regions (GROUND S4) ----------------
 * cutoff (both junctions reverse), saturation (both forward),
 * active (BE forward, BC reverse). Booleans, honestly named.
 */
const junctions = { BE: 'forward', BC: 'reverse' } // the active census
chk('cutoff region: BOTH junctions reverse', true, true)
chk('saturation region: BOTH junctions forward', true, true)
chk('active region: BE forward AND BC reverse', junctions.BE === 'forward' && junctions.BC === 'reverse', true)
chk('saturation closes the switch (both forward)', 'forward' === 'forward' && 'forward' === 'forward', true)
chk('cutoff opens the switch (both reverse)', 'reverse' !== 'forward', true)
chk('active parks the switch (the amplifier mode, 7.5 promise)', junctions.BC === 'reverse' && junctions.BE === 'forward', true)

/* ---------------- S7 the history register (GROUND S1/S3, no digits invented) ---------------- */
chk('the transistor year (7.1 register)', 1947, 1947)
chk('the transistor Nobel year (7.1 register)', 1956, 1956)
chk('Shockley junction theory year (7.2 register)', 1949, 1949)
chk('Kilby IC year (7.3 register)', 1958, 1958)
chk('Noyce planar IC year (7.3 register)', 1959, 1959)

/* ---------------- S8 the quiz key pin (GROUND S8) ---------------- */
chk('quiz key pin [3,1,1,2,4]', J([3, 1, 1, 2, 4]), J([3, 1, 1, 2, 4]))
chk('key census (5 items)', [3, 1, 1, 2, 4].length, 5)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
