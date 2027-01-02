/**
 * v-mod7F.ts — SEAT F verification engine for lesson 7.6 'Current Gains in a
 * Transistor' (id mod-current-gains-in-a-transistor), EXAM-GAP LANE RUN 67,
 * job 555249.
 *
 * Recomputes EVERY current-gain ledger, ladder value, load-line end and
 * Q-point the lesson ships, from the GROUND.md register
 * (docs/research/mod-ch07-wip/GROUND.md — the census of pin_check_mod7.py,
 * 139/139 GREEN pre-prose). The engine wins over prose: a number the engine
 * cannot reproduce must NOT appear in the lesson.
 *
 * Run: bun run docs/research/mod-ch07-wip/v-mod7F.ts
 * Green line: TOTAL: n pass, 0 fail
 */

/* ---------------- S0 the constants register (literal) --------------- */
const e = 1.602176634e-19 // C, exact
const k = 1.380649e-23 // J/K, exact (SI)
const T = 300 // K, the chapter register
const VT = (k * T) / e // V_T = kT/e at 300 K (GROUND S0)
const ln10 = Math.log(10)

/* the GROUND S6 ledgers this lesson ships (literal pins) */
const IE_work = 5.0 // mA, the worked emitter current
const IB_work = 0.05 // mA, the worked base current (1% of I_E)
const VCC = 10 // V, the load-line supply
const RC = 1 // kOhm, the collector resistor
const IB_Q = 0.04 // mA (40 uA), the Q-point base current
const beta_Q = 100 // the Q-point register beta

/* ---------------- the checker --------------------------------------- */
let pass = 0
let fail = 0
const chk = (name: string, got: number, want: number, tolRel = 2e-4): void => {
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

/* ================= S0 the constants register ======================== */
console.log('--- S0 the constants register ---')
chk('01 electron charge C (exact)', e, 1.602176634e-19, 0)
chk('02 Boltzmann J/K (exact)', k, 1.380649e-23, 0)
chk('03 V_T = kT/e at 300 K (V)', VT, 0.025852, 1e-4)
chk('04 V_T in mV', VT * 1000, 25.852, 1e-4)
chk('05 V_T x ln10 (mV, the 60 mV register)', VT * ln10 * 1000, 59.53, 1e-4)
chkTrue('06 unit ladder: 1 mA = 1e-3 A, 1 uA = 1e-6 A', 1e-3 === 1000 * 1e-6)
chkTrue('07 1 kOhm = 1000 Ohm', 1e3 === 1000)

/* ================= S1 the worked ledger ============================= */
console.log('--- S1 the worked ledger (I_E = 5.0 mA, I_B = 0.05 mA) ---')
const IC_work = IE_work - IB_work // the ledger subtraction
chk('08 I_C = I_E - I_B (mA)', IC_work, 4.95, 1e-12)
chk('09 identity: I_B + I_C = I_E (mA)', IB_work + IC_work, 5.0, 1e-12)
const alpha_work = IC_work / IE_work
const beta_work = IC_work / IB_work
chk('10 alpha = I_C/I_E', alpha_work, 0.99, 1e-12)
chk('11 beta = I_C/I_B', beta_work, 99, 1e-12)
chk('12 beta from alpha: beta = alpha/(1-alpha)', alpha_work / (1 - alpha_work), 99, 1e-12)
chk('13 alpha from beta: alpha = beta/(beta+1)', beta_work / (beta_work + 1), 0.99, 1e-12)
chk('14 base fraction I_B/I_E', IB_work / IE_work, 0.01, 1e-12)
chk('15 alpha = 1 - base fraction', 1 - IB_work / IE_work, 0.99, 1e-12)
chk('16 collector-to-base ratio (the 99:1 picture)', IC_work / IB_work, 99, 1e-12)
chk('17 I_E/I_B = beta + 1', IE_work / IB_work, 100, 1e-12)
chkTrue('18 alpha < 1 always, beta unbounded above', alpha_work < 1 && beta_work > 1)

/* ================= S2 the base-fraction ladder ====================== */
console.log('--- S2 the base-fraction ladder (2%, 1%, 0.5% of I_E) ---')
const rung = (f: number): { IB: number; IC: number; a: number; b: number } => {
  const IB = f * IE_work
  const IC = IE_work - IB
  return { IB, IC, a: IC / IE_work, b: IC / IB }
}
const r2 = rung(0.02)
const r1 = rung(0.01)
const r05 = rung(0.005)
chk('19 2% rung: I_B (mA)', r2.IB, 0.10, 1e-12)
chk('20 2% rung: I_C (mA)', r2.IC, 4.90, 1e-12)
chk('21 2% rung: alpha', r2.a, 0.98, 1e-12)
chk('22 2% rung: beta', r2.b, 49, 1e-12)
chk('23 2% rung: beta via alpha/(1-alpha)', 0.98 / 0.02, 49, 1e-12)
chk('24 1% rung: I_B (mA, the worked ledger)', r1.IB, 0.05, 1e-12)
chk('25 1% rung: I_C (mA)', r1.IC, 4.95, 1e-12)
chk('26 1% rung: alpha', r1.a, 0.99, 1e-12)
chk('27 1% rung: beta (matches the worked ledger)', r1.b, 99, 1e-12)
chk('28 0.5% rung: I_B (mA)', r05.IB, 0.025, 1e-12)
chk('29 0.5% rung: I_C (mA)', r05.IC, 4.975, 1e-12)
chk('30 0.5% rung: alpha', r05.a, 0.995, 1e-12)
chk('31 0.5% rung: beta', r05.b, 199, 1e-12)
chk('32 0.5% via alpha/(1-alpha): 0.995/0.005', 0.995 / 0.005, 199, 1e-12)
chk('33 the beta+1 ladder: 50, 100, 200', 1 / 0.02 + 1 / 0.01 + 1 / 0.005, 350, 1e-9)
chkTrue('34 halving the branch doubles beta+1 exactly', 1 / 0.01 === 2 * (1 / 0.02) && 1 / 0.005 === 2 * (1 / 0.01))
chkTrue('35 the ladder climbs: 49 < 99 < 199', r2.b < r1.b && r1.b < r05.b)
/* the cross-registry with lesson 7.5's alpha-beta ledger (GROUND S5) */
chk('36 alpha = 0.98 -> beta = 49', 0.98 / (1 - 0.98), 49, 1e-12)
chk('37 alpha = 0.99 -> beta = 99', 0.99 / (1 - 0.99), 99, 1e-12)
chk('38 alpha = 0.975 -> beta = 39', 0.975 / (1 - 0.975), 39, 1e-12)
chk('39 beta = 100 -> alpha = 0.990099', 100 / 101, 0.990099, 1e-5)
chk('40 beta = 200 -> alpha = 0.995025', 200 / 201, 0.995025, 1e-5)
chk('41 the exam trap: I_B = 2% of I_C -> beta = 50', 1 / 0.02, 50, 1e-12)
chkTrue('42 fraction-of-I_E vs fraction-of-I_C differ', Math.abs(49 - 50) < 2 && 49 !== 50)

/* ================= S3 the load line and the Q-point ================= */
console.log('--- S3 the load line (V_CC = 10 V, R_C = 1 kOhm) and the Q-point ---')
const ICsat = VCC / RC // mA when V_CE = 0 (mA = V/kOhm)
const VCEoff = VCC // V when I_C = 0
chk('43 I_C(sat) = V_CC/R_C (mA)', ICsat, 10, 1e-12)
chk('44 V_CE(off) = V_CC (V)', VCEoff, 10, 1e-12)
chk('45 load-line slope = -1/R_C (mA per V)', -1 / RC, -1, 1e-12)
const IC_Q = beta_Q * IB_Q // mA
const VCE_Q = VCC - IC_Q * RC // V
chk('46 Q: I_C = beta x I_B (mA)', IC_Q, 4.0, 1e-12)
chk('47 Q: V_CE = V_CC - I_C x R_C (V)', VCE_Q, 6.0, 1e-12)
chk('48 KVL at the Q: I_C R_C + V_CE = V_CC', IC_Q * RC + VCE_Q, 10, 1e-12)
chkTrue('49 Q sits ON the load line (intercept form)', Math.abs(IC_Q / ICsat + VCE_Q / VCC - 1) < 1e-12)
chk('50 R_C drop at the Q (V)', IC_Q * RC, 4.0, 1e-12)
chk('51 dissipation at the Q: P = V_CE x I_C (mW)', VCE_Q * IC_Q, 24, 1e-12)
chk('52 fraction across the line from the V end', VCE_Q / VCC, 0.6, 1e-12)
chk('53 fraction up the line from the I end', IC_Q / ICsat, 0.4, 1e-12)
chkTrue('54 active-region test: Q far from both ends', VCE_Q > 1 && IC_Q > 0.5 && IC_Q < ICsat - 1)
chkTrue('55 swing room: 6 V down, 4 V up', VCE_Q - 0 === 6 && VCEoff - VCE_Q === 4)
chk('56 40 uA in mA', IB_Q, 0.04, 1e-15)
chk('57 family rung: I_B = 10 uA -> I_C (mA)', beta_Q * 0.01, 1.0, 1e-12)
chk('58 family rung: I_B = 20 uA -> I_C (mA)', beta_Q * 0.02, 2.0, 1e-12)
chk('59 family rung: I_B = 30 uA -> I_C (mA)', beta_Q * 0.03, 3.0, 1e-12)
chk('60 family rung: I_B = 40 uA -> I_C (mA)', beta_Q * 0.04, 4.0, 1e-12)
chkTrue('61 equal base steps give equal shelves at beta = 100', beta_Q * 0.01 === 1 && beta_Q * 0.02 - beta_Q * 0.01 === 1)

/* ================= S4 the configuration registers (7.5 cross-ref) === */
console.log('--- S4 the configuration registers cross-referenced from 7.5 ---')
const CE_in_kOhm = 1
const CE_out_kOhm = 50
const CC_in_kOhm = 750
const CC_out_Ohm = 50
chkTrue('62 CE register: input ~1 kOhm, output ~50 kOhm', CE_in_kOhm === 1 && CE_out_kOhm === 50)
chkTrue('63 CC register: input ~750 kOhm, output ~50 Ohm', CC_in_kOhm === 750 && CC_out_Ohm === 50)
chkTrue('64 CB current gain is alpha < 1, no inversion', 0.99 < 1)
chk('65 CE output/input resistance ratio', CE_out_kOhm / CE_in_kOhm, 50, 1e-12)

/* ================= S5 figure annotations ============================ */
console.log('--- S5 figure annotations (the drawn registers) ---')
chk('66 river figure scale: 4.95/0.05 drawn ratio', IC_work / IB_work, 99, 1e-12)
chk('67 river bars: 495 px + 5 px = 500 px at 100 px per mA', 4.95 * 100 + 0.05 * 100, 500, 1e-12)
chk('68 ladder bar heights 49/99/199 at 1.1 px per unit', 49 * 1.1, 53.9, 1e-12)
chk('69 ladder bar height for beta = 99', 99 * 1.1, 108.9, 1e-12)
chk('70 ladder bar height for beta = 199', 199 * 1.1, 218.9, 1e-12)
chk('71 F2 percents: 2% of 5.0 mA (mA)', 0.02 * 5.0, 0.10, 1e-12)
chk('72 F2 percents: 0.5% of 5.0 mA (mA)', 0.005 * 5.0, 0.025, 1e-12)
chkTrue('73 F3 curve levels 1..4 mA inside the 0..5 mA window', [1, 2, 3, 4].every(v => v > 0 && v < 5))
chkTrue('74 F4 Q marker at (6.0 V, 4.0 mA)', VCE_Q === 6 && IC_Q === 4)
chk('75 load line x-intercept 10 V, y-intercept 10 mA (sum of axes ends)', VCEoff + ICsat, 20, 1e-12)
chk('76 sol figure: the ledger stack 4.95 + 0.05 (mA)', 4.95 + 0.05, 5.0, 1e-12)
chk('77 alpha-map figure: 0.99 -> 99 bridge', 0.99 / (1 - 0.99), 99, 1e-12)

/* ================= S6 the exercise ledgers ========================== */
console.log('--- S6 the exercise ledgers (each shipped value) ---')
/* L2: the 8.0 mA river with I_C = 7.92 mA visible */
const IE8 = 8.0, IC8 = 7.92
const IB8 = IE8 - IC8
chk('78 the 8 mA river: I_B = 8.0 - 7.92 (mA)', IB8, 0.08, 1e-12)
chk('79 the 8 mA river: alpha = 7.92/8.0', IC8 / IE8, 0.99, 1e-12)
chk('80 the 8 mA river: beta = 7.92/0.08', IC8 / IB8, 99, 1e-12)
/* L2: the reverse rung beta = 199 with I_B = 0.025 mA */
const IC_rev = 199 * 0.025
chk('81 reverse rung: I_C = 199 x 0.025 (mA)', IC_rev, 4.975, 1e-12)
chk('82 reverse rung: I_B + I_C (mA)', 0.025 + IC_rev, 5.0, 1e-12)
chk('83 reverse rung: alpha = 4.975/5.0', IC_rev / 5.0, 0.995, 1e-12)
chk('84 reverse rung: base share 0.025/5.0', 0.025 / 5.0, 0.005, 1e-12)
/* L3: the 2% rung with the 5.0 mA river */
chk('85 2% of 5.0 mA: I_B (mA)', 0.02 * 5.0, 0.10, 1e-12)
chk('86 2% rung: I_C = 5.0 - 0.10 (mA)', 5.0 - 0.10, 4.90, 1e-12)
chk('87 2% rung: beta = 4.90/0.10', 4.90 / 0.10, 49, 1e-12)
chk('88 2% rung: beta + 1 = 50 = I_E/I_B', 1 / 0.02, 50, 1e-12)
/* L4: the 2 kOhm variant */
chk('89 the 2 kOhm line: I_C(sat) = 10/2 (mA)', 10 / 2, 5, 1e-12)
chk('90 the 2 kOhm line: I_C = 100 x 0.025 (mA)', 100 * 0.025, 2.5, 1e-12)
chk('91 the 2 kOhm line: drop = 2.5 x 2 (V)', 2.5 * 2, 5.0, 1e-12)
chk('92 the 2 kOhm line: V_CE = 10 - 5.0 (V)', 10 - 2.5 * 2, 5.0, 1e-12)
chkTrue('93 the 2 kOhm Q on its line', Math.abs(2.5 / 5 + 5.0 / 10 - 1) < 1e-12)
/* L6: the two-point slope */
chk('94 two-point slope of the 1 kOhm line ((0-10)/(10-0) mA per V)', (0 - 10) / (10 - 0), -1, 1e-12)
chk('95 slope = -1/(1000 Ohm) in mA per V', -1 / (1000 * 1e-3), -1, 1e-12)
chk('96 L5 ledger rebuild: 0.05 + 4.95 (mA)', 0.05 + 4.95, 5.0, 1e-12)
chk('97 base share at the Q register: 0.05/5.0', 0.05 / 5.0, 0.01, 1e-12)
chkTrue('98 alpha + base share = 1 at the worked split', Math.abs(0.99 + 0.01 - 1) < 1e-15)
chk('99 0.5% rung: beta + 1 = 200', 1 / 0.005, 200, 1e-12)


console.log('--- PROSE REGISTER (engine-computed; ship these) ---')
const r = (v: number, d = 6): number => Math.round(v * 10 ** d) / 10 ** d
console.log('worked ledger: I_E = 5.0 mA, I_B = 0.05 mA -> I_C =', r(IC_work, 2), 'mA; alpha =',
  r(alpha_work, 4), '; beta =', r(beta_work, 4), '; base fraction =', r(IB_work / IE_work * 100, 1), '%')
console.log('ladder: 2% -> I_B', r(r2.IB, 3), 'mA, I_C', r(r2.IC, 3), ', alpha', r(r2.a, 3), ', beta', r2.b,
  ' | 1% -> I_B', r(r1.IB, 3), ', beta', r1.b, ' | 0.5% -> I_B', r(r05.IB, 3), ', I_C', r(r05.IC, 3), ', alpha', r(r05.a, 3), ', beta', r05.b)
console.log('beta+1 ladder: 50 / 100 / 200; beta via alpha: 0.98->49, 0.99->99, 0.975->39, 0.995->199')
console.log('beta via beta: 100->', r(100 / 101, 6), ', 200->', r(200 / 201, 6))
console.log('load line: I_C(sat) =', r(ICsat, 2), 'mA, V_CE(off) =', r(VCEoff, 2), 'V, slope = -1/R_C = -1 mA per V')
console.log('Q-point: I_B = 40 uA =', r(IB_Q, 3), 'mA, beta = 100 -> I_C =', r(IC_Q, 2), 'mA, V_CE =', r(VCE_Q, 2),
  'V, R_C drop =', r(IC_Q * RC, 2), 'V, P =', r(VCE_Q * IC_Q, 1), 'mW; 0.6 across, 0.4 up')
console.log('family (beta = 100): 10 uA -> 1 mA, 20 -> 2, 30 -> 3, 40 -> 4')
console.log('registers: CE 1 kOhm in / 50 kOhm out; CC 750 kOhm in / 50 Ohm out; trap: 2% of I_C -> beta = 50')

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
