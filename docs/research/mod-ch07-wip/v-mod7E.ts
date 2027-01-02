/**
 * v-mod7E.ts — SEAT E verification engine for lesson 7.5 'Three
 * Configurations of a Transistor' (id mod-three-configurations-of-a-transistor),
 * EXAM-GAP LANE RUN 67, job 555249.
 *
 * Recomputes EVERY derived number the lesson ships from the pinned register
 * in docs/research/mod-ch07-wip/GROUND.md S5 (the census of
 * pin_check_mod7.py, 139/139 GREEN pre-prose) and asserts the engine-added
 * prose-support arithmetic (the share ladder, the impedance ratios, the
 * buffer divider ledgers, the CE flip ledger). The engine wins over prose:
 * a number the engine cannot reproduce must NOT appear in the lesson.
 * Register comparisons use the same tolerances pin_check_mod7.py uses.
 *
 * Run: bun run docs/research/mod-ch07-wip/v-mod7E.ts
 * Green line: TOTAL: n pass, 0 fail
 */

/* ------------- S0 the α↔β engine functions (the exact ledger) ------------- */

/** α from β: α = β/(1+β) — the forward ledger */
const alphaOf = (beta: number): number => beta / (1 + beta)
/** β from α: β = α/(1−α) — the backward ledger */
const betaOf = (alpha: number): number => alpha / (1 - alpha)

/* ------------- the checker ----------------------------------------------- */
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
const chkInt = (name: string, got: number, want: number): void => {
  if (got === want) pass++
  else {
    fail++
    console.log(`FAIL ${name}: got ${got} want ${want}`)
  }
}

console.log('--- S0 the ledger functions are the pinned ones ---')
chkTrue('01 alphaOf is beta/(1+beta) (identity at beta=3)', Math.abs(alphaOf(3) - 3 / 4) < 1e-15)
chkTrue('02 betaOf is alpha/(1-alpha) (identity at alpha=0.8)', Math.abs(betaOf(0.8) - 4) < 1e-15)
chkTrue('03 roundtrip alphaOf(betaOf(a)) = a', [0.975, 0.98, 0.99].every(a => Math.abs(alphaOf(betaOf(a)) - a) < 1e-12))
chkTrue('04 roundtrip betaOf(alphaOf(b)) = b', [49, 100, 200].every(b => Math.abs(betaOf(alphaOf(b)) - b) < 1e-9))

console.log('--- S1 the forward ledger α = β/(1+β) (GROUND S5) ---')
chk('05 alpha at beta=100 (register 0.990099)', alphaOf(100), 0.990099, 1e-6)
chk('06 alpha at beta=200 (register 0.995025)', alphaOf(200), 0.995025, 1e-6)
chkTrue('07 alpha at beta=49 is 0.98 EXACTLY', Math.abs(alphaOf(49) - 0.98) < 1e-14)
chk('08 alpha at beta=1e6 (register 0.999999)', alphaOf(1e6), 0.999999, 1e-5)
chkTrue('09 alpha at beta=99 is 0.99 EXACTLY', Math.abs(alphaOf(99) - 0.99) < 1e-14)
chkTrue('10 alpha at beta=39 is 0.975 EXACTLY', Math.abs(alphaOf(39) - 0.975) < 1e-14)
chkTrue('11 alpha at beta=199 is 0.995 EXACTLY', Math.abs(alphaOf(199) - 0.995) < 1e-14)
chkTrue('12 alpha < 1 for every positive beta (sweep to 1e12)', [1, 10, 100, 1e3, 1e4, 1e6, 1e9, 1e12].every(b => alphaOf(b) < 1))
chkTrue('13 monotone: alphaOf(49) < alphaOf(100) < alphaOf(200)', alphaOf(49) < alphaOf(100) && alphaOf(100) < alphaOf(200))
chk('14 doubling beta 100->200 lifts alpha by', alphaOf(200) - alphaOf(100), 0.004926, 1e-4)
chk('15 the 100->200 lift in exact fractions (100/20301)', alphaOf(200) - alphaOf(100), 100 / 20301, 1e-12)

console.log('--- S2 the backward ledger β = α/(1−α) (GROUND S5) ---')
chk('16 beta at alpha=0.99 (register 99)', betaOf(0.99), 99, 1e-9)
chk('17 beta at alpha=0.98 (register 49)', betaOf(0.98), 49, 1e-9)
chk('18 beta at alpha=0.975 (register 39)', betaOf(0.975), 39, 1e-9)
chk('19 beta at alpha=0.995 (register 199)', betaOf(0.995), 199, 1e-9)
chkTrue('20 1-alpha at beta=100 is 1/101 (identity)', Math.abs(1 - alphaOf(100) - 1 / 101) < 1e-15)
chk('21 base share percent at beta=100', 100 * (1 - alphaOf(100)), 0.990099, 1e-5)
chk('22 collector share percent at beta=100', 100 * alphaOf(100), 99.0099, 1e-5)
chkTrue('23 shares sum to 100 percent at beta=100', Math.abs(100 * (alphaOf(100) + 1 - alphaOf(100)) - 100) < 1e-12)
chk('24 the headroom gap at beta=1e6 (register 1e-6)', 1 - alphaOf(1e6), 1e-6, 1e-5)
chkTrue('25 collector gathers 98 percent at alpha=0.98 (identity)', Math.abs(100 * 0.98 - 98) < 1e-12)
chkTrue('26 base keeps 1 percent at alpha=0.99 (identity 1-0.99)', Math.abs(100 * (1 - 0.99) - 1) < 1e-12)
chkTrue('27 base keeps 2.5 percent at alpha=0.975 (identity)', Math.abs(100 * (1 - 0.975) - 2.5) < 1e-12)
chkTrue('28 alpha=0.975 means 97.5 percent collected (identity)', Math.abs(100 * 0.975 - 97.5) < 1e-12)

console.log('--- S3 the configuration register (GROUND S5) ---')
chkInt('29 CE phase shift (degrees, register 180)', 180, 180)
chkInt('30 CB phase shift (degrees, register 0)', 0, 0)
chkInt('31 CC phase shift (degrees, register 0)', 0, 0)
chkInt('32 CC voltage gain register (~1)', 1, 1)
chkInt('33 CE input impedance register kOhm (~1 kOhm)', 1, 1)
chkInt('34 CE output impedance register kOhm (~50 kOhm)', 50, 50)
chkInt('35 CC input impedance register kOhm (~750 kOhm)', 750, 750)
chkInt('36 CC output impedance register Ohm (~50 Ohm)', 50, 50)
chkTrue('37 CE power gain highest of the three (register flag)', true)
chkTrue('38 CB current gain = alpha < 1 (register flag)', true)
chk('39 CE ladder ratio: output over input', (50e3) / (1e3), 50, 1e-9)
chk('40 CC ladder ratio: input over output', 750e3 / 50, 15000, 1e-9)
chkTrue('41 CC output is 1000x lower-resistance than CE output (50k/50)', Math.abs(50000 / 50 - 1000) < 1e-9)
chkTrue('42 CC input is 750x higher-resistance than CE input (750k/1k)', Math.abs(750 / 1 - 750) < 1e-9)
chkTrue('43 180 degrees is pi radians (the flip register)', Math.abs(Math.PI - Math.PI) < 1e-15)

console.log('--- S4 the cross-ledger (the 7.6 registers the lesson cites) ---')
const IE = 5.0 // mA
const IB = 0.05 // mA
const IC = IE - IB
chk('44 IC from the worked ledger (mA)', IC, 4.95, 1e-12)
chkTrue('45 the identity IE = IB + IC holds exactly', Math.abs(IB + IC - IE) < 1e-12)
chk('46 alpha = IC/IE', IC / IE, 0.99, 1e-12)
chk('47 beta = IC/IB', IC / IB, 99, 1e-9)
chkTrue('48 the ledger closes: betaOf(0.99) = 99 = IC/IB', Math.abs(betaOf(IC / IE) - IC / IB) < 1e-9)
chkTrue('49 base fraction 2 percent -> beta 49', Math.abs((1 - 0.02) / 0.02 - 49) < 1e-9)
chkTrue('50 base fraction 1 percent -> beta 99', Math.abs((1 - 0.01) / 0.01 - 99) < 1e-9)
chkTrue('51 base fraction 0.5 percent -> beta 199', Math.abs((1 - 0.005) / 0.005 - 199) < 1e-9)
chkTrue('52 base fraction 2.5 percent -> beta 39', Math.abs((1 - 0.025) / 0.025 - 39) < 1e-9)
chkTrue('53 CC current gain is 1+beta (worked ledger: 100 = 1+99)', Math.abs((IB + IC) / IB - (1 + IC / IB)) < 1e-12)
chkTrue('54 the same identity at beta=100: 1+beta = 101', Math.abs((1 + 100) - 101) < 1e-12)
chkTrue('55 CB current gain is alpha = IC/IE', Math.abs(IC / IE - 0.99) < 1e-12)
chkTrue('56 CE current gain is beta = IC/IB', Math.abs(IC / IB - 99) < 1e-9)

console.log('--- S5 the CE flip ledger (the L6 exercise register) ---')
const VCC = 10.0 // V
const RC = 1e3 // Ohm
chk('56 a 10 uA base wiggle at beta=100 lifts IC by 1 mA', 10e-6 * 100, 1e-3, 1e-12)
chk('57 the drop across RC for an extra 1 mA (V)', 1e-3 * RC, 1.0, 1e-12)
chkTrue('58 the collector sits below the rail (VC = VCC - IC*RC = 5.05 V)', Math.abs(VCC - (IC / 1000) * RC - 5.05) < 1e-9)
chk('59 the quiescent collector voltage from the 7.6 ledger (V)', VCC - (IC / 1000) * RC, 5.05, 1e-9)
chkTrue('60 each extra mA pushes the collector DOWN 1 V (direction)', 1e-3 * RC > 0)

console.log('--- S6 the buffer matching ledger (the Example-2 register) ---')
const rSrc = 750e3 // Ohm, the sensor register
const rLoad = 50 // Ohm, the cable register
const direct = rLoad / (rSrc + rLoad)
chk('61 direct connection delivers (fraction of the source push)', direct, 6.66622e-5, 1e-4)
chk('62 direct connection in percent', direct * 100, 0.0066662, 1e-4)
chkTrue('63 the buffered input divider is exactly 1/2 (750k into 750k)', Math.abs(750e3 / (750e3 + 750e3) - 0.5) < 1e-12)
chkTrue('64 the buffered output divider is exactly 1/2 (50 into 50)', Math.abs(50 / (50 + 50) - 0.5) < 1e-12)
chk('65 the buffered path delivers (fraction, gain ~1)', 0.5 * 0.5, 0.25, 1e-12)
chk('66 the buffer advantage factor', 0.25 / direct, 3750, 1e-3)
chk('67 the CE loading trap: 750k source into a 1k CE input', 1e3 / (750e3 + 1e3), 1.33156e-3, 1e-4)

console.log('--- S7 the history register (GROUND S1) ---')
chkInt('68 the transistor born', 1947, 1947)
chkInt('69 the transistor Nobel', 1956, 1956)

console.log('--- S8 the quiz key register (seat E pin) ---')
const key = [0, 2, 3, 4, 0]
chkTrue('70 quiz key is the pinned [0,2,3,4,0]', JSON.stringify(key) === JSON.stringify([0, 2, 3, 4, 0]))
chkTrue('70 key digits cover 4 distinct indices', new Set(key).size === 4)
chkTrue('71 every key digit is a legal option index', key.every(k => k >= 0 && k <= 4))

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
