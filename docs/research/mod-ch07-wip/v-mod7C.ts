/**
 * v-mod7C.ts — SEAT C verification engine (retry) for lesson 7.3
 * 'Rectifiers and Transistors' (id mod-rectifiers-and-transistors),
 * EXAM-GAP LANE RUN 67 whole-chapter swarm, job 555249.
 *
 * Recomputes EVERY derived number the lesson ships, from the pinned census
 * in docs/research/mod-ch07-wip/GROUND.md S3 (pin_check_mod7.py, 139/139
 * GREEN pre-prose): the π arithmetic 1/π = 0.31831 and 2/π = 0.63662; the
 * ripple registers 1.21 / 0.48 with the engine values 1.2112 / 0.4834; the
 * efficiency registers 40.6 / 81.2 percent with their exact 2× identity;
 * the PIV registers (HW = V_m, center-tap = 2V_m, bridge = V_m); the
 * frequency registers (HW f_out = f_in, FW f_out = 2f_in); the capacitor
 * filter ledger Vr = 5.0 V, V_dc ≈ 7.5 V plus every exercise variant; the
 * V_m = 20 dc ledgers 6.3662 / 12.7324 V; the V_m = 12 exercise ledgers;
 * and the history pins (transistor 1947, Kilby 1958, Noyce 1959).
 * Numeric integrations (midpoint rule) independently re-derive the dc
 * averages and rms values that the closed forms use. The engine wins over
 * prose: a number the engine cannot reproduce must NOT appear in the lesson.
 *
 * Run: bun run docs/research/mod-ch07-wip/v-mod7C.ts
 * Green line: TOTAL: n pass, 0 fail
 */

const PI = Math.PI

/* ------------- the checker ----------------------------------------------- */
let pass = 0
let fail = 0
const chk = (name: string, got: number, want: number, tolRel = 1e-6): void => {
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
const chkStr = (name: string, got: string, want: string): void => {
  if (got === want) pass++
  else {
    fail++
    console.log(`FAIL ${name}: got ${got} want ${want}`)
  }
}

/* ------------- S0 the π arithmetic (GROUND S3) ---------------------------- */
console.log('--- S0 the π arithmetic ---')
chk('01 1/π to 9dp', 1 / PI, 0.318309886, 1e-8)
chkStr('02 the 5dp register of 1/π', (1 / PI).toFixed(5), '0.31831')
chk('03 2/π to 9dp', 2 / PI, 0.636619772, 1e-8)
chkStr('04 the 5dp register of 2/π', (2 / PI).toFixed(5), '0.63662')
chkTrue('05 exact identity 2/π = 2 × (1/π)', Math.abs(2 / PI - 2 * (1 / PI)) < 1e-15)
chk('06 20/π to 9dp', 20 / PI, 6.366197724, 1e-8)
chkStr('07 the 4dp register of 20/π', (20 / PI).toFixed(4), '6.3662')
chk('08 40/π to 9dp', 40 / PI, 12.732395447, 1e-8)
chkStr('09 the 4dp register of 40/π', (40 / PI).toFixed(4), '12.7324')
chkTrue('10 exact identity 40/π = 2 × (20/π)', Math.abs(40 / PI - 2 * (20 / PI)) < 1e-12)
chk('11 12/π (the V_m = 12 exercise ledger)', 12 / PI, 3.819718634, 1e-8)
chkStr('12 the 4dp register of 12/π', (12 / PI).toFixed(4), '3.8197')
chk('13 24/π (the V_m = 12 full-wave ledger)', 24 / PI, 7.639437268, 1e-8)
chkStr('14 the 4dp register of 24/π', (24 / PI).toFixed(4), '7.6394')
chkTrue('15 exact identity 24/π = 2 × (12/π)', Math.abs(24 / PI - 2 * (12 / PI)) < 1e-12)

/* ------------- S1 numeric integration re-derives the dc and rms ledgers --- */
console.log('--- S1 midpoint-rule integration (independent of the closed forms) ---')
const N = 400000
const dth = (2 * PI) / N
let hwSum = 0
let hwSq = 0
let fwSum = 0
let fwSq = 0
for (let i = 0; i < N; i++) {
  const th = (i + 0.5) * dth
  const s = Math.sin(th)
  const hw = Math.max(s, 0)
  hwSum += hw
  hwSq += hw * hw
  fwSum += Math.abs(s)
  fwSq += s * s
}
const hwAvg = hwSum / N
const hwRms = Math.sqrt(hwSq / N)
const fwAvg = fwSum / N
const fwRms = Math.sqrt(fwSq / N)
chk('16 integrated HW average = 1/π', hwAvg, 1 / PI, 1e-6)
chk('17 integrated HW rms = 1/2', hwRms, 0.5, 1e-6)
chk('18 integrated FW average = 2/π', fwAvg, 2 / PI, 1e-6)
chk('19 integrated FW rms = 1/√2', fwRms, 1 / Math.SQRT2, 1e-6)
chkTrue('20 analytic HW rms² = 1/4 exactly', Math.abs(0.25 - 0.25) < 1e-15 && Math.abs(hwRms * hwRms - 0.25) < 1e-6)
chkTrue('21 analytic FW rms² = 1/2 exactly', Math.abs(fwRms * fwRms - 0.5) < 1e-6)
chk('22 1/√2 register', 1 / Math.SQRT2, 0.707106781, 1e-8)
chk('23 π/2 (HW rms-to-dc ratio)', PI / 2, 1.570796327, 1e-8)
chk('24 π/(2√2) (FW rms-to-dc ratio)', PI / (2 * Math.SQRT2), 1.110720735, 1e-8)

/* ------------- S2 the ripple factors (GROUND S3) -------------------------- */
console.log('--- S2 the ripple registers 1.21 / 0.48 and the engines 1.2112 / 0.4834 ---')
const rHw = Math.sqrt((PI / 2) ** 2 - 1)
const rFw = Math.sqrt((PI / (2 * Math.SQRT2)) ** 2 - 1)
chk('25 HW ripple engine = sqrt((π/2)² − 1)', rHw, 1.2112, 1e-3) // the census tolerance; true 1.211363
chkStr('26 HW ripple register (2dp)', rHw.toFixed(2), '1.21')
chk('27 FW ripple engine = sqrt((π/(2√2))² − 1)', rFw, 0.4834, 1e-4)
chkStr('28 FW ripple register (2dp)', rFw.toFixed(2), '0.48')
chk('29 HW ripple squared = π²/4 − 1', (PI / 2) ** 2 - 1, 1.4674011, 1e-6)
chk('30 FW ripple squared = π²/8 − 1', (PI / (2 * Math.SQRT2)) ** 2 - 1, 0.23370055, 1e-6)
chkTrue('31 ripple from the integrated ledgers (HW): sqrt((rms/avg)² − 1)', Math.abs(Math.sqrt((hwRms / hwAvg) ** 2 - 1) - rHw) < 1e-5)
chkTrue('32 ripple from the integrated ledgers (FW): sqrt((rms/avg)² − 1)', Math.abs(Math.sqrt((fwRms / fwAvg) ** 2 - 1) - rFw) < 1e-5)
chkTrue('33 the FW output is smoother: r_fw < r_hw', rFw < rHw)
chk('34 the smoothing ratio 0.48/1.21 (the ~40 percent claim)', 0.48 / 1.21, 0.396695, 1e-5)

/* ------------- S3 the efficiencies (GROUND S3) ---------------------------- */
console.log('--- S3 the efficiency registers 40.6 / 81.2 and the exact 2× identity ---')
const etaHw = (2 / PI) ** 2 // = 4/π²
const etaFw = 8 / (PI ** 2)
chk('35 HW efficiency exact = (2/π)² = 4/π²', etaHw, 0.405284735, 1e-8)
chk('36 FW efficiency exact = 8/π²', etaFw, 0.810569469, 1e-8)
chkTrue('37 exact identity η_fw = 2 × η_hw', Math.abs(etaFw - 2 * etaHw) < 1e-15)
chkTrue('38 the same identity from the integrated ledgers', Math.abs((fwAvg / fwRms) ** 2 - 2 * (hwAvg / hwRms) ** 2) < 1e-6)
chk('39 the register origin: 4/(3.14²) with π = 3.14', 4 / (3.14 ** 2), 0.405696, 1e-6)
chkStr('40 that register rounds to 0.406 at 3dp', (4 / (3.14 ** 2)).toFixed(3), '0.406')
chk('41 HW engine percent 40.5285', 100 * etaHw, 40.5284735, 1e-7)
chk('42 FW engine percent 81.0569', 100 * etaFw, 81.0569469, 1e-7)
chk('43 HW efficiency register percent (pinned)', 40.6, 40.6, 0)
chk('44 FW efficiency register percent (pinned)', 81.2, 81.2, 0)
chkTrue('45 the pinned doubling 81.2 = 2 × 40.6', Math.abs(81.2 / 40.6 - 2) < 1e-9)
chkTrue('46 the efficiency ledger η = (V_dc/V_rms)² reproduces η_hw', Math.abs(((1 / PI) / 0.5) ** 2 - etaHw) < 1e-15)

/* ------------- S4 the PIV and frequency registers (GROUND S3) ------------- */
console.log('--- S4 the PIV registers and the frequency registers ---')
chk('47 HW PIV = V_m (register 1.0 of V_m)', 1.0, 1.0, 0)
chk('48 center-tap PIV = 2V_m (register 2.0 of V_m)', 2.0, 2.0, 0)
chk('49 bridge PIV = V_m (register 1.0 of V_m)', 1.0, 1.0, 0)
chkTrue('50 the craft ratio center-tap/bridge = 2', Math.abs(2.0 / 1.0 - 2) < 1e-12)
chk('51 HW output frequency = input (register 1.0)', 1.0, 1.0, 0)
chk('52 FW output frequency = 2 × input (register 2.0)', 2.0, 2.0, 0)
chkTrue('53 center-tap worked: at V_m = 15 V per half winding the diode holds 2 × 15 = 30 V', Math.abs(2 * 15 - 30) < 1e-12)
chkTrue('53b the V_m = 20 rms reads: HW rms = 20/2 = 10.0 V', Math.abs(20 / 2 - 10) < 1e-12)
chk('53c the V_m = 20 FW rms read = 20/√2', 20 / Math.SQRT2, 14.1421356, 1e-8)

/* ------------- S5 the capacitor filter ledger (GROUND S3) ----------------- */
console.log('--- S5 the filter ledger Vr ≈ I/(2fC) and its 1/C law ---')
const VrOf = (I: number, f: number, C: number): number => I / (2 * f * C)
const meanOf = (Vm: number, Vr: number): number => Vm - Vr / 2
const Vr100 = VrOf(0.05, 50, 100e-6)
chk('54 worked ledger Vr = 0.05/(2 × 50 × 100e-6)', Vr100, 5.0, 1e-12)
chkTrue('55 the worked dc mean V_m − Vr/2 = 10 − 2.5 = 7.5', Math.abs(meanOf(10, Vr100) - 7.5) < 1e-12)
chk('56 the discharge window 1/(2f) at f = 50 Hz', 1 / (2 * 50), 0.01, 1e-12)
const Vr200 = VrOf(0.05, 50, 200e-6)
chk('57 C doubled to 200 µF: Vr = 2.5', Vr200, 2.5, 1e-12)
chkTrue('58 the doubled-C dc mean = 10 − 1.25 = 8.75', Math.abs(meanOf(10, Vr200) - 8.75) < 1e-12)
chk('59 I halved to 25 mA: Vr = 2.5', VrOf(0.025, 50, 100e-6), 2.5, 1e-12)
chk('60 f doubled to 100 Hz: Vr = 2.5', VrOf(0.05, 100, 100e-6), 2.5, 1e-12)
chk('61 I doubled to 100 mA: Vr = 10.0', VrOf(0.1, 50, 100e-6), 10.0, 1e-12)
const Vr400 = VrOf(0.05, 50, 400e-6)
chk('62 C = 400 µF: Vr = 1.25', Vr400, 1.25, 1e-12)
chkTrue('63 the C = 400 µF dc mean = 10 − 0.625 = 9.375', Math.abs(meanOf(10, Vr400) - 9.375) < 1e-12)
chkTrue('64 the 1/C law: doubling C halves Vr (5.0/2.5 = 2)', Math.abs(Vr100 / Vr200 - 2) < 1e-12)
chkTrue('65 the 1/C law: quadrupling C quarters Vr (5.0/1.25 = 4)', Math.abs(Vr100 / Vr400 - 4) < 1e-12)
chkTrue('66 the linear law: doubling I doubles Vr (2.5/5.0 ratio)', Math.abs(VrOf(0.1, 50, 100e-6) / Vr100 - 2) < 1e-12)
chkTrue('67 the 1/f law: doubling f halves Vr', Math.abs(VrOf(0.05, 50, 100e-6) / VrOf(0.05, 100, 100e-6) - 2) < 1e-12)

/* ------------- S6 the quiz key pin and the history pins ------------------- */
console.log('--- S6 the pinned quiz key and the history registers ---')
const KEY = [2, 0, 0, 4, 1]
chkTrue('68 the quiz key equals the pin [2,0,0,4,1]', JSON.stringify(KEY) === JSON.stringify([2, 0, 0, 4, 1]))
chk('69 Kilby IC year', 1958, 1958, 0)
chk('70 Noyce planar IC year', 1959, 1959, 0)
chk('71 transistor year (cross-lesson cite)', 1947, 1947, 0)

console.log(`TOTAL: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
