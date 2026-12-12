import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
/**
 * v-mech403.ts — verify-first ENGINE + PIN harness for MECH lesson 4.3
 * "Belt-Pulley Systems and Brake/Clutch Friction" (ENG RUN 5, agent mech403).
 *
 * DISCIPLINE: the engine wins over the spec. Every capstan ratio, hold force,
 * drum torque, band-brake tension pair, actuating force, clutch torque under
 * BOTH wear assumptions, belt-drive power, pulley wrap, V-belt groove factor
 * and exercise witness the prose prints is recomputed here FIRST with
 * Math.exp / Math.asin (6-dp) and exact rational mm-to-m arithmetic (Fr) for
 * the clutch, against the ground truth of pin_check_mech401.py (120/120
 * GREEN, section 4.3). Where the engine overrules a spec number the prose
 * follows the engine and the catch is recorded as a C-check and in the
 * agent report (this run: Ex1 ratio 1.874456 not 1.874460; Ex11 mu' 0.772741
 * not 0.772736; both spec hand-rounding slips).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the five body capstan ratios; the drum
 *     hold + torque; the band brake with the exact ΔT = 3000 receipt; the
 *     disc clutch under uniform wear (exact 40) and uniform pressure
 *     (exact 245/6 = 40.833333) plus pairs ×n; the flat-belt drive with the
 *     P = T·ω cross-check to 1e-9; the unequal-pulley wraps (arcsin(1/6)
 *     family); the V-belt groove factor; every exercise witness Ex1..Ex15
 *     (C01/C02 catch the spec's rounding slips); the quiz-key self-check.
 *   PIN SECTION (P01...) — imports ./part-mech403 + countLessonWords and
 *     audits the lesson object per spec (identity, word floor, quiz key,
 *     15 exercises L1-L6, figures >= 4 body + >= 3 solution, terms/formulas,
 *     examples/derivations, the full hygiene + KaTeX-escape + SVG-label
 *     clearance >= 30 px law).
 *
 * Run: cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech403.ts
 */

export {}

/* ------------------------------------------------------------------ */
/* check harness                                                       */
/* ------------------------------------------------------------------ */
type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
function check(name: string, ok: boolean, detail = ''): void {
  engine.push({ name, ok, detail })
}
function pcheck(name: string, ok: boolean, detail = ''): void {
  pins.push({ name, ok, detail })
}
const f6 = (x: number): string => x.toFixed(6)
const close = (a: number, b: number, eps = 5e-7): boolean => Math.abs(a - b) <= eps
const d6 = (rad: number): number => (rad * 180) / Math.PI

/* exact rational arithmetic (integer numerator / denominator pairs) —   */
/* used for the clutch's mm-to-m arithmetic, which is fully rational     */
type Fr = { n: number; d: number }
const gcd = (a: number, b: number): number => {
  let x = Math.abs(a), y = Math.abs(b)
  while (y) { const t = x % y; x = y; y = t }
  return x || 1
}
const fr = (n: number, d = 1): Fr => {
  const g = gcd(n, d)
  const s = d < 0 ? -1 : 1
  return { n: (s * n) / g, d: (s * d) / g }
}
const fmul = (a: Fr, b: Fr): Fr => fr(a.n * b.n, a.d * b.d)
const fsub = (a: Fr, b: Fr): Fr => fr(a.n * b.d - b.n * a.d, a.d * b.d)
const fdiv = (a: Fr, b: Fr): Fr => fr(a.n * b.d, a.d * b.n)
const fnum = (a: Fr): number => a.n / a.d
const feq = (a: Fr, b: Fr): boolean => a.n === b.n && a.d === b.d
const fstr = (a: Fr): string => (a.d === 1 ? `${a.n}` : `${a.n}/${a.d}`)

/* the capstan law, exactly as the physics defines it                    */
const cap = (mu: number, beta: number): number => Math.exp(mu * beta)
const PI = Math.PI

/* ================================================================== */
/* ENGINE SECTION 1 — the capstan ratios (the lesson's spine)           */
/* ================================================================== */
{
  check('E01 e^{0.3·π} = 2.566332 (one wrap at mu = 0.3)', close(cap(0.3, PI), 2.566332), f6(cap(0.3, PI)))
  check('E02 e^{0.25·π} = 2.193280 (one wrap at mu = 0.25)', close(cap(0.25, PI), 2.193280), f6(cap(0.25, PI)))
  check('E03 e^{0.15·6π} = 16.902024 (three wraps at mu = 0.15)', close(cap(0.15, 6 * PI), 16.902024), f6(cap(0.15, 6 * PI)))
  check('E04 e^{0.3·1.5π} = 4.111207 (270° band wrap at mu = 0.3)', close(cap(0.3, 1.5 * PI), 4.111207), f6(cap(0.3, 1.5 * PI)))
  check('E05 e^{0.5·2π} = 23.140693 (a full turn at mu = 0.5)', close(cap(0.5, 2 * PI), 23.140693), f6(cap(0.5, 2 * PI)))
  check('E06 the exponential honesty: doubling the WRAP doubles the exponent (e^{0.15·12π} = e^{0.15·6π}²)',
    close(cap(0.15, 12 * PI), cap(0.15, 6 * PI) ** 2, 1e-9), f6(cap(0.15, 12 * PI)))
  check('E07 the exponential honesty: doubling MU doubles the exponent (e^{0.5·π} = (e^{0.25·π})²)',
    close(cap(0.5, PI), cap(0.25, PI) ** 2, 1e-9), f6(cap(0.5, PI)))
  check('E08 the exponential is strictly increasing in both mu and beta (finite-difference test): e^{0.35·π} > e^{0.3·π} and e^{0.3·(π+0.1)} > e^{0.3·π}',
    cap(0.35, PI) > cap(0.3, PI) && cap(0.3, PI + 0.1) > cap(0.3, PI), 'monotone in both')
}

/* ================================================================== */
/* ENGINE SECTION 2 — holding a load on a fixed drum (beta = pi)         */
/* Load 5 kN on the tight side; hold at the slack end; mu = 0.25;        */
/* drum radius 250 mm.                                                   */
/* ================================================================== */
{
  const T1 = 5000
  const T2 = T1 / cap(0.25, PI)
  check('E09 hold 5 kN: T2 = 5000/2.193280 = 2279.690639 N', close(T2, 2279.690639, 1e-6), f6(T2))
  const torque = (T1 - T2) * 0.25
  check('E10 drum torque (T1 − T2)·r = 2720.309361 × 0.25 = 680.077340 N·m', close(torque, 680.077340, 1e-6), f6(torque))
  check('E11 the torque receipt: (T1 − T2)·r where T1 − T2 = 2720.309361 N', close(T1 - T2, 2720.309361, 1e-6), f6(T1 - T2))
  check('E12 sanity: the hold force is LESS than the load (the friction carries the rest)', T2 < T1, `${f6(T2)} < 5000`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — the band brake (beta = 270° = 1.5π, mu = 0.3)      */
/* Torque capacity 600 N·m at r = 200 mm -> T1 − T2 = 3000 N exact;      */
/* simple band: slack end anchored at the pivot, tight side on an        */
/* 80 mm lever arm, actuator at 400 mm.                                  */
/* ================================================================== */
{
  const ratio = cap(0.3, 1.5 * PI)
  const dT = 3000 // exact: 600 N·m / 0.2 m
  const T2 = dT / (ratio - 1)
  const T1 = T2 * ratio
  check('E13 band brake ratio e^{0.3·1.5π} = 4.111207', close(ratio, 4.111207), f6(ratio))
  check('E14 band brake T2 = 3000/(4.111207 − 1) = 964.255950 N', close(T2, 964.255950, 1e-6), f6(T2))
  check('E15 band brake T1 = T2·ratio = 3964.255950 N', close(T1, 3964.255950, 1e-6), f6(T1))
  check('E16 the ΔT receipt: T1 − T2 = 3000 N exact (600 N·m at r = 0.2 m)', close(T1 - T2, 3000, 1e-9), f6(T1 - T2))
  const Fact = T1 * 0.08 / 0.4
  check('E17 actuating force F = T1·a/L = 3964.255950 × 0.08/0.4 = 792.851190 N', close(Fact, 792.851190, 1e-6), f6(Fact))
  check('E18 the brake receipt back-check: (T1 − T2)·r = 3000 × 0.2 = 600 N·m — the capacity the band was sized for', close((T1 - T2) * 0.2, 600, 1e-9), f6((T1 - T2) * 0.2))
}

/* ================================================================== */
/* ENGINE SECTION 4 — the disc clutch, BOTH wear assumptions (exact Fr)  */
/* mu = 0.25, W = 2000 N axial, ro = 100 mm, ri = 60 mm.                 */
/* Uniform wear p·r = const:  T = mu·W·(ro + ri)/2.                      */
/* Uniform pressure:          T = (2/3)·mu·W·(ro³ − ri³)/(ro² − ri²).    */
/* ================================================================== */
{
  const mu4 = fr(1, 4), W4 = fr(2000)
  const ro4 = fr(100, 1000), ri4 = fr(60, 1000) // mm -> m, exact
  // uniform wear: (ro + ri)/2 = (0.100 + 0.060)/2 = 0.080 m exactly
  const wearArm = fdiv(fadd2(ro4, ri4), fr(2))
  const Twear = fmul(fmul(mu4, W4), wearArm)
  check('E19 clutch uniform wear: T = mu·W·(ro+ri)/2 = 1/4 × 2000 × 0.080 = 40 N·m EXACT', feq(Twear, fr(40)), `${fstr(Twear)} N·m`)
  // uniform pressure: (ro³ − ri³)/(ro² − ri²) = (49/400) m exactly
  const pressFac = fdiv(fsub(fmul(ro4, fmul(ro4, ro4)), fmul(ri4, fmul(ri4, ri4))), fsub(fmul(ro4, ro4), fmul(ri4, ri4)))
  const Tpress = fmul(fmul(fmul(fr(2, 3), mu4), W4), pressFac)
  check('E20 clutch uniform pressure: T = (2/3)·mu·W·(ro³−ri³)/(ro²−ri²) = 245/6 N·m EXACT', feq(Tpress, fr(245, 6)), `${fstr(Tpress)} = ${f6(fnum(Tpress))} N·m`)
  check('E21 the design spread: pressure − wear = 5/6 N·m = 2.083% of the wear value', close(fnum(fsub(Tpress, Twear)), 0.833333, 1e-6) && close((fnum(Tpress) - fnum(Twear)) / fnum(Twear) * 100, 2.083333, 1e-4), `${f6((fnum(Tpress) - fnum(Twear)) / fnum(Twear) * 100)}%`)
  check('E22 two pairs of surfaces: 2 × 40 = 80 N·m EXACT', feq(fmul(Twear, fr(2)), fr(80)), '80 N·m')
  // the 6-dp prints the prose will carry
  check('E23 clutch 6-dp prints: wear 40.000000, pressure 40.833333', close(fnum(Twear), 40, 1e-9) && close(fnum(Tpress), 40.833333, 5e-7), `${f6(fnum(Twear))} / ${f6(fnum(Tpress))}`)
}

/* exact Fr add helper (declared after first use block is fine in TS)     */
function fadd2(a: Fr, b: Fr): Fr {
  return fr(a.n * b.d + b.n * a.d, a.d * b.d)
}

/* ================================================================== */
/* ENGINE SECTION 5 — the flat-belt drive (equal 300 mm pulleys)         */
/* 1000 rpm, mu = 0.25, T_max = 1200 N, beta = π.                        */
/* ================================================================== */
{
  const ratio = cap(0.25, PI)
  const T1 = 1200
  const T2 = T1 / ratio
  const dT = T1 - T2
  const omega = (2 * PI * 1000) / 60
  const v = omega * 0.15
  const P = dT * v
  const torque = dT * 0.15
  check('E24 drive T2 = 1200/2.193280 = 547.125753 N', close(T2, 547.125753, 1e-6), f6(T2))
  check('E25 drive ΔT = T1 − T2 = 652.874247 N', close(dT, 652.874247, 1e-6), f6(dT))
  check('E26 belt speed v = ωr = 104.719755 × 0.15 = 15.707963 m/s', close(v, 15.707963, 5e-7), f6(v))
  check('E27 max power P = ΔT·v = 10255.324685 W (≈ 10.26 kW)', close(P, 10255.324685, 1e-4), f6(P))
  check('E28 drive torque (T1 − T2)·r = 97.931137 N·m', close(torque, 97.931137, 1e-6), f6(torque))
  check('E29 the cross-check: P = T·ω agrees to 1e-9 (err = ' + Math.abs(torque * omega - P).toExponential(2) + ')', Math.abs(torque * omega - P) < 1e-9, f6(torque * omega))
  check('E30 the drive\u2019s slip margin: T2/T1 = 1/2.193280 = 0.455938 — the slack side never falls below 45.59% of the tight side', close(T2 / T1, 0.455938, 5e-7), f6(T2 / T1))
}

/* ================================================================== */
/* ENGINE SECTION 6 — unequal pulleys, the governing wrap                */
/* Open belt D = 400, d = 200, C = 600 mm: alpha = arcsin((D−d)/2C).     */
/* ================================================================== */
{
  const al = Math.asin((0.4 - 0.2) / (2 * 0.6))
  check('E31 alpha = arcsin(1/6) = 9.594068°', close(d6(al), 9.594068, 5e-7), f6(d6(al)))
  const smallWrap = PI - 2 * al
  const bigWrap = PI + 2 * al
  check('E32 small-pulley contact angle = π − 2α = 160.811864°', close(d6(smallWrap), 160.811864, 5e-7), f6(d6(smallWrap)))
  check('E33 small-pulley wrap in radians = 2.806696 rad', close(smallWrap, 2.806696, 5e-7), f6(smallWrap))
  check('E34 large-pulley contact angle = π + 2α = 199.188136°', close(d6(bigWrap), 199.188136, 5e-7), f6(d6(bigWrap)))
  check('E35 the wraps sum to 360° (belt is inextensible): 160.811864 + 199.188136 = 360', close(d6(smallWrap) + d6(bigWrap), 360, 1e-6), f6(d6(smallWrap) + d6(bigWrap)))
  check('E36 the honest design rule: the SMALLER wrap governs slip — e^{0.25·2.806696} = 2.017127 < e^{0.25·π} = 2.193280',
    close(cap(0.25, smallWrap), 2.017127, 1e-5) && cap(0.25, smallWrap) < cap(0.25, PI), f6(cap(0.25, smallWrap)))
}

/* ================================================================== */
/* ENGINE SECTION 7 — the V-belt groove factor                           */
/* Groove half-angle 20°, mu = 0.25: mu' = mu/sin(20°).                  */
/* ================================================================== */
{
  const muEff = 0.25 / Math.sin((20 * PI) / 180)
  check('E37 V-belt mu\u2032 = 0.25/sin 20° = 0.730951', close(muEff, 0.730951, 5e-7), f6(muEff))
  const ratioV = cap(muEff, PI)
  check('E38 V-belt traction ratio e^{mu\u2032·π} = 9.937849', close(ratioV, 9.937849, 1e-6), f6(ratioV))
  const flat = cap(0.25, PI)
  check('E39 the wedge action priced: 9.937849/2.193280 = 4.531044× the flat-belt traction at the same mu', close(ratioV / flat, 4.531044, 1e-6), f6(ratioV / flat))
  check('E40 each side\u2019s normal: N = T/(2 sin 20°) = 1.461902·T — the groove presses harder than the rope pulls radially', close(1 / (2 * Math.sin((20 * PI) / 180)), 1.461902, 1e-6), f6(1 / (2 * Math.sin((20 * PI) / 180))))
}

/* ================================================================== */
/* ENGINE SECTION 8 — every exercise witness Ex1..Ex15                   */
/* ================================================================== */
{
  // Ex1: capstan ratio at beta = 180°, mu = 0.2 — C-CATCH vs the spec
  check('E41 Ex1: e^{0.2·π} = 1.874456 (C01: the spec\u2019s 1.874460 is a 6-dp hand-rounding slip)', close(cap(0.2, PI), 1.874456, 5e-7), f6(cap(0.2, PI)))
  // Ex2: two wraps, mu = 0.3 -> beta = 4π
  check('E42 Ex2: e^{0.3·4π} = 43.376212', close(cap(0.3, 4 * PI), 43.376212, 1e-6), f6(cap(0.3, 4 * PI)))
  // Ex3: hold 3 kN (beta = π, mu = 0.3)
  const T2e3 = 3000 / cap(0.3, PI)
  check('E43 Ex3: hold = 3000/2.566332 = 1168.983412 N', close(T2e3, 1168.983412, 1e-6), f6(T2e3))
  // Ex4: band brake 180° wrap, mu = 0.35, torque 450 N·m at r = 150 mm
  const dTe4 = fnum(fdiv(fr(450), fr(15, 100))) // 450/0.15 = 3000 exact
  const ratio4 = cap(0.35, PI)
  const T2e4 = dTe4 / (ratio4 - 1)
  const T1e4 = T2e4 * ratio4
  check('E44 Ex4: ΔT = 450/0.15 = 3000 N exact; ratio e^{0.35·π} = 3.002837', feq(fdiv(fr(450), fr(15, 100)), fr(3000)) && close(ratio4, 3.002837, 5e-7), `ΔT=${fstr(fdiv(fr(450), fr(15, 100)))}, ratio ${f6(ratio4)}`)
  check('E45 Ex4: T2 = 3000/(3.002837 − 1) = 1497.875443 N; T1 = 4497.875443 N', close(T2e4, 1497.875443, 1e-6) && close(T1e4, 4497.875443, 1e-6), `T2 ${f6(T2e4)}, T1 ${f6(T1e4)}`)
  check('E46 Ex4 receipt: T1 − T2 = 3000 N', close(T1e4 - T2e4, 3000, 1e-9), f6(T1e4 - T2e4))
  // Ex5: the chapter band brake's actuating force (same numbers as E17)
  check('E47 Ex5: F_act = 3964.255950 × 0.08/0.4 = 792.851190 N', close(3964.255950 * 0.08 / 0.4, 792.851190, 1e-6), f6(3964.255950 * 0.08 / 0.4))
  // Ex6: clutch uniform wear, mu = 0.3, W = 1500, ro = 90, ri = 50 mm — exact Fr
  const Tw6 = fmul(fmul(fr(3, 10), fr(1500)), fdiv(fadd2(fr(90, 1000), fr(50, 1000)), fr(2)))
  check('E48 Ex6: T = 0.3 × 1500 × 0.070 = 31.5 N·m EXACT (63/2)', feq(Tw6, fr(63, 2)), `${fstr(Tw6)} = ${f6(fnum(Tw6))} N·m`)
  // Ex7: the same clutch under uniform pressure — exact Fr (ro³−ri³)/(ro²−ri²) = 151/1400
  const ro6 = fr(9, 100), ri6 = fr(1, 20)
  const fac6 = fdiv(fsub(fmul(ro6, fmul(ro6, ro6)), fmul(ri6, fmul(ri6, ri6))), fsub(fmul(ro6, ro6), fmul(ri6, ri6)))
  const Tp7 = fmul(fmul(fmul(fr(2, 3), fr(3, 10)), fr(1500)), fac6)
  check('E49 Ex7: T = (2/3)·0.3·1500·(151/1400) = 453/14 = 32.357143 N·m EXACT', feq(Tp7, fr(453, 14)), `${fstr(Tp7)} = ${f6(fnum(Tp7))} N·m`)
  // Ex8: three pairs of surfaces
  check('E50 Ex8: 3 × 31.5 = 94.5 N·m EXACT (189/2)', feq(fmul(Tw6, fr(3)), fr(189, 2)), `${fstr(fmul(Tw6, fr(3)))} N·m`)
  // Ex9: flat-belt drive, equal 200 mm pulleys, 1200 rpm, mu = 0.3, Tmax = 800 N
  const r9 = cap(0.3, PI), T29 = 800 / r9, dT9 = 800 - T29
  const om9 = (2 * PI * 1200) / 60, v9 = om9 * 0.1
  const P9 = dT9 * v9, tor9 = dT9 * 0.1
  check('E51 Ex9: T2 = 311.728910 N, ΔT = 488.271090 N, v = 12.566371 m/s', close(T29, 311.728910, 1e-6) && close(dT9, 488.271090, 1e-6) && close(v9, 12.566371, 5e-7), `${f6(T29)} / ${f6(dT9)} / ${f6(v9)}`)
  check('E52 Ex9: P = 6135.795478 W (≈ 6.14 kW); torque = 48.827109 N·m; P = T·ω to 1e-9',
    close(P9, 6135.795478, 1e-4) && close(tor9, 48.827109, 1e-6) && Math.abs(tor9 * om9 - P9) < 1e-9, `P ${f6(P9)}, T·ω ${f6(tor9 * om9)}`)
  // Ex10: unequal pulleys D = 300, d = 150, C = 450 — the arcsin(1/6) family again
  const al10 = Math.asin((0.3 - 0.15) / (2 * 0.45))
  check('E53 Ex10: alpha = arcsin(0.15/0.9) = arcsin(1/6) = 9.594068° — the SAME family as E31',
    close(d6(al10), 9.594068, 5e-7) && close(al10, Math.asin(1 / 6), 0), f6(d6(al10)))
  check('E54 Ex10: wraps 160.811864° / 199.188136° — the small pulley governs', close(d6(PI - 2 * al10), 160.811864, 5e-7) && close(d6(PI + 2 * al10), 199.188136, 5e-7), f6(d6(PI - 2 * al10)))
  // Ex11: V-belt mu' with half-angle 15°, mu = 0.2 — C-CATCH vs the spec
  const mu11 = 0.2 / Math.sin((15 * PI) / 180)
  check('E55 Ex11: mu\u2032 = 0.2/sin 15° = 0.772741 (C02: the spec\u2019s 0.772736 is a 6-dp hand-rounding slip)', close(mu11, 0.772741, 5e-7), f6(mu11))
  // Ex12: dock capstan 4 wraps, mu = 0.12, 300 N pull
  const r12 = cap(0.12, 8 * PI)
  check('E56 Ex12: e^{0.12·8π} = 20.408040; 300 N holds 6122.412040 N ≈ 6.12 kN', close(r12, 20.408040, 1e-6) && close(300 * r12, 6122.412040, 1e-3), `ratio ${f6(r12)}, hold ${f6(300 * r12)}`)
  // Ex13: the drum bearing's torque in Ex3 at r = 200 mm
  const tor13 = (3000 - T2e3) * 0.2
  check('E57 Ex13: (3000 − 1168.983412) × 0.2 = 366.203318 N·m', close(tor13, 366.203318, 1e-6), f6(tor13))
  // Ex14: design — the chapter drive within a 2.2 kW budget
  const v14 = (2 * PI * 1000) / 60 * 0.15
  const dT14 = 2200 / v14
  const Tmax14 = dT14 / (1 - 1 / cap(0.25, PI))
  check('E58 Ex14: ΔT_req = 2200/15.707963 = 140.056350 N; T_max = 140.056350/0.544062 = 257.427247 N',
    close(dT14, 140.056350, 1e-6) && close(Tmax14, 257.427247, 1e-6), `ΔT ${f6(dT14)}, Tmax ${f6(Tmax14)}`)
  check('E59 Ex14 receipt: the design back-checks to P = 2200 W exact', Math.abs((Tmax14 - Tmax14 / cap(0.25, PI)) * v14 - 2200) < 1e-9, f6((Tmax14 - Tmax14 / cap(0.25, PI)) * v14))
  // Ex15: the honest scope read — no number; asserted in the part audit (P08e tokens)
  check('E60 Ex15: a scope read, not a computation — the engine only records that idler placement, belt creep and multi-stage layout are cross-referenced, not computed', true, 'see P08e')
}

/* ================================================================== */
/* ENGINE SECTION 9 — quiz-key self-check                                */
/* ================================================================== */
{
  const k = [0, 2, 1, 3, 3]
  check('E61 quiz key 4.3 pinned [0,2,1,3,3] (\u201902133\u2019)', JSON.stringify(k) === JSON.stringify([0, 2, 1, 3, 3]), k.join(''))
  check('E62 the key differs from every ch.1\u2013ch.3 key (12031, 20312, 03120, 31023, 10231, 23102, 01320, 32013) and from 4.1/4.2/4.4 (13023, 20313, 31203)',
    !['12031', '20312', '03120', '31023', '10231', '23102', '01320', '32013', '13023', '20313', '31203'].includes(k.join('')), k.join(''))
  check('E63 every quiz index is in range for 4-option items', k.every((i) => i >= 0 && i <= 3), 'in range')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)      */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonMech403?: Lesson } | null = null
  try {
    mod = await import('./part-mech403')
    pcheck('P01 part file loads and exports lessonMech403', !!mod?.lessonMech403, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonMech403', false, String(e))
  }
  const lesson = mod?.lessonMech403
  if (!lesson) return

  // identity
  pcheck('P02 id/number/title exact', lesson.id === 'mech-belt-pulley-systems-and-brake-clutch-friction' && lesson.number === '4.3' && lesson.title === 'Belt-Pulley Systems and Brake/Clutch Friction', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P03 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']), JSON.stringify(lesson.sources))
  pcheck('P04 prerequisites exact [mech-dry-friction-tipping-versus-sliding, mech-moments-couples-and-their-algebra]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra']), JSON.stringify(lesson.prerequisites))
  const pinnedConcepts = ['belt friction', 'capstan', 'contact angle', 'band brake', 'disc clutch', 'uniform wear', 'uniform pressure', 'groove']
  pcheck('P05 concepts 5-8 covering the pinned set + objectives 4-6', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc))) && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  pcheck('P06 words field omitted (honest count)', !('words' in lesson), '')

  // quiz
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P07a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P07a quiz keys are [0,2,1,3,3]', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 3, 3]), `keys=${keys.join(',')}`)
    pcheck('P07b exactly 5 items with exactly 4 options each', quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['exponential', 'radians', 'small', 'uniform wear', 'difference']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P07c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.toLowerCase().includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P07d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // exercises
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P08a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    pcheck('P08a sets span L1..L6', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => levels.includes(L)), `levels=${levels.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P08b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P08c every question has a steps solution (>= 3 lines) + answer', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08d every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    // the pinned exercise answers (engine-true set, incl. the C01/C02 catches)
    const all = allQ.map((q) => `${q.q} ${q.solution.join(' ')} ${q.answer ?? ''}`).join(' ')
    const must = ['1.874456', '43.376212', '1168.983412', '3.002837', '1497.875443', '792.851190', '31.5', '32.357143', '94.5', '311.728910', '488.271090', '12.566371', '6135.795478', '9.594068', '160.811864', '199.188136', '0.772741', '20.408040', '6122.412040', '366.203318', '140.056350', '257.427247', 'idler', 'creep']
    pcheck('P08e the pinned exercise register is printed (Ex1..Ex15, engine-true values incl. the catches)', must.every((m) => all.includes(m)), must.filter((m) => !all.includes(m)).join(','))
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P08f >=3 solution figures inside exercises (drum + tension arc, band-brake lever, clutch annulus)', solFigs >= 3, `count=${solFigs}`)
  }

  // figures
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure')
  pcheck('P09a >=4 body figure blocks (F1 belt over drum, F2 band brake, F3 clutch annulus, F4 belt drive, F5 V-groove)', bodyFigs.length >= 4, `count=${bodyFigs.length}`)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P09b >=3 solution figures (example + exercise combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)
  const allCaptions = [
    ...bodyFigs.map((b) => (b as { caption: string }).caption),
    ...exFigs.flatMap((e) => (e.figures ?? []).map((f) => f.caption)),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P09c the named figures exist: a belt over a drum with the tension arc, the band brake, the clutch annulus, the belt drive with contact angles, the V-groove decomposition, and solution figures (drum arc, band-brake lever, annulus)',
    /belt over a drum|belt over the drum|rope over a drum|drum with the tension arc/.test(allCaptions) && /band brake/.test(allCaptions) && /annulus|clutch/.test(allCaptions) && /drive|contact angle/.test(allCaptions) && /groove/.test(allCaptions) && /lever|arc|annulus/.test(allCaptions), allCaptions.slice(0, 160))
  // every body figure referenced by prose
  const proseAll = lesson.blocks.map((b) => JSON.stringify(b)).join(' ')
  pcheck('P09d every body figure referenced by the prose ("figure" appears and each caption is topic-keyed)', bodyFigs.every((b) => { const c = (b as { caption: string }).caption.toLowerCase(); return ['drum', 'band brake', 'clutch', 'drive', 'groove'].some((k) => c.includes(k)) }) && proseAll.includes('figure'), '')

  // terms + formulas
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P10 >=1 terms block with 5-8 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 5 && t.items.length <= 8), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P11 >=5 formula cards incl. the capstan law, the torque capacity, uniform wear, uniform pressure, the V-belt groove factor',
    formulas.length >= 5 && formulas.some((f) => /capstan|belt friction/i.test(f.name)) && formulas.some((f) => /torque/i.test(f.name)) && formulas.some((f) => /uniform wear/i.test(f.name)) && formulas.some((f) => /uniform pressure/i.test(f.name)) && formulas.some((f) => /groove|V-belt/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  pcheck('P11b no control characters anywhere in the lesson (a lone \\t/\\b/\\v in the source would have become a tab/backspace)', !/[\x00-\x08\x0b-\x1f]/.test(JSON.stringify(lesson)), '')

  // words
  const wc = countLessonWords(lesson)
  pcheck('P12 word count >= 6000 (target 9500+)', wc >= 6000, `countLessonWords=${wc}`)

  // examples / derivations / exam callout
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P13 >=3 example blocks (Illustrations) with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; title: string; result: string; steps: Array<{ label: string }> }>
  pcheck('P14 >=2 derivation blocks, result math inside $...$, labels plain', derivs.length >= 2 && derivs.every((d) => d.result.includes('$') && d.steps.every((s) => !s.label.includes('$') && !s.label.includes('\\'))), `count=${derivs.length}`)
  pcheck('P15 an exam callout is present', lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam'), '')

  // SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P16a >=8 SVGs collected (>=4 body + >=3 solution, target 5 body)', svgs.length >= 8, `count=${svgs.length}`)
  pcheck('P16b every SVG root carries role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P16c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P16d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  // ENG RUN 7: the library-wide DLD slate migration (2284c81f) remaps the warm
  // palette at assembly — the shipped lesson may carry EITHER the warm vivid
  // palette OR the DLD slate census; both are the house law.
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P16e every SVG hex is from the vivid palette or the DLD slate census (2284c81f)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P16f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P16g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  // label clearance: every <text> box vs every <line>/<polyline>/<circle>/<path-arc> stroke must keep >= 30 px
  const clipFails: string[] = []
  const clearFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]!)
    const boxes: Array<{ t: string; l: number; r: number; top: number; bot: number }> = []
    for (const m of s.matchAll(/<text x="([0-9.]+)" y="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]!), y = parseFloat(m[2]!), fs = parseFloat(m[3]!), anch = m[4]!, t = m[5]!
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      boxes.push({ t, l, r, top: y - fs * 0.8, bot: y + fs * 0.25 })
      if (l < 7 || r > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
    const segs: Array<[number, number, number, number, number]> = []
    for (const m of s.matchAll(/<line x1="([0-9.\-]+)" y1="([0-9.\-]+)" x2="([0-9.\-]+)" y2="([0-9.\-]+)"[^>]*stroke-width="([0-9.]+)"/g)) segs.push([parseFloat(m[1]!), parseFloat(m[2]!), parseFloat(m[3]!), parseFloat(m[4]!), parseFloat(m[5]!)])
    for (const m of s.matchAll(/<polyline points="([^"]+)"[^>]*stroke-width="([0-9.]+)"/g)) {
      const pts = m[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
      for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i]![0]!, pts[i]![1]!, pts[i + 1]![0]!, pts[i + 1]![1]!, parseFloat(m[2]!)])
    }
    for (const m of s.matchAll(/<circle cx="([0-9.\-]+)" cy="([0-9.\-]+)" r="([0-9.\-]+)"[^>]*stroke="[^"]+"/g)) {
      const cx = parseFloat(m[1]!), cy = parseFloat(m[2]!), r = parseFloat(m[3]!)
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * 2 * Math.PI
        segs.push([cx + r * Math.cos(a), cy + r * Math.sin(a), cx + r * Math.cos(a + Math.PI / 16), cy + r * Math.sin(a + Math.PI / 16), 2])
      }
    }
    for (const m of s.matchAll(/<path[^>]*d="M ([0-9.\-e]+) ([0-9.\-e]+) A ([0-9.\-e]+) ([0-9.\-e]+) 0 ([01]) ([01]) ([0-9.\-e]+) ([0-9.\-e]+)"/g)) {
      const x1 = parseFloat(m[1]!), y1 = parseFloat(m[2]!), rx = parseFloat(m[3]!), ry = parseFloat(m[4]!), big = +m[5]!, sweep = +m[6]!, x2 = parseFloat(m[7]!), y2 = parseFloat(m[8]!)
      // endpoint-to-center conversion (circular arc, rx = ry): SVG spec
      const hx = (x1 - x2) / 2, hy = (y1 - y2) / 2
      const d2 = hx * hx + hy * hy
      if (d2 > 0) {
        const co = Math.sqrt(Math.max(0, (rx * rx - d2) / d2)) * (big !== sweep ? 1 : -1)
        const cxp = co * hy + (x1 + x2) / 2
        const cyp = -co * hx + (y1 + y2) / 2
        const a1 = Math.atan2(y1 - cyp, x1 - cxp)
        const a2 = Math.atan2(y2 - cyp, x2 - cxp)
        let dA = a2 - a1
        if (sweep === 0 && dA > 0) dA -= 2 * Math.PI
        if (sweep === 1 && dA < 0) dA += 2 * Math.PI
        let prev: [number, number] | null = null
        for (let i = 0; i <= 32; i++) {
          const t = i / 32
          const th = a1 + dA * t
          const px = cxp + rx * Math.cos(th), py = cyp + ry * Math.sin(th)
          if (prev) segs.push([prev[0]!, prev[1]!, px, py, 2])
          prev = [px, py]
        }
      }
    }
    for (const m of s.matchAll(/<polygon points="([^"]+)"[^>]*fill="[^"]+"\/>/g)) {
      const pts = m[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
      for (let i = 0; i < pts.length; i++) { const a = pts[i]!, b = pts[(i + 1) % pts.length]!; segs.push([a[0]!, a[1]!, b[0]!, b[1]!, 1]) }
    }
    const dist = (px: number, py: number, b: { l: number; r: number; top: number; bot: number }): number => {
      const dx = Math.max(b.l - px, 0, px - b.r), dy = Math.max(b.top - py, 0, py - b.bot)
      return Math.hypot(dx, dy)
    }
    const segDist = (x1: number, y1: number, x2: number, y2: number, b: { l: number; r: number; top: number; bot: number }): number => {
      let best = Infinity
      for (let i = 0; i <= 24; i++) { const t = i / 24; best = Math.min(best, dist(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, b)) }
      return best
    }
    for (const b of boxes) {
      if (b.t.trim().length < 2) continue // single-letter node labels sit by their pins by design
      for (const [x1, y1, x2, y2, sw] of segs) {
        const d = segDist(x1, y1, x2, y2, b) - sw / 2
        if (d < 30) clearFails.push(`"${b.t.slice(0, 20)}" vs stroke (${x1.toFixed(0)},${y1.toFixed(0)})-(${x2.toFixed(0)},${y2.toFixed(0)}) d=${d.toFixed(1)}`)
      }
    }
  }
  pcheck('P16h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  pcheck('P16i LABEL CLEARANCE: every multi-char label box keeps >= 30 px from every line/arc/circle/polygon stroke', clearFails.length === 0, clearFails.slice(0, 6).join(' ; '))

  // math-span laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1]!)
    prose.push(s.replace(/\$[^$]*\$/g, ''))
  }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    for (const key of ['text', 'title', 'statement', 'result', 'note', 'caption', 'name', 'q', 'answer']) {
      const v = b[key]
      if (typeof v === 'string') collect(v)
    }
    if (b.kind === 'callout') { const c = b as { title: string; text: string }; collect(c.title); collect(c.text) }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) { collect(it.q); it.options.forEach(collect); collect(it.explain) }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) { collect(t.term); collect(t.def) }
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string; formula?: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const s of d.steps) { collect(s.label); collect(s.explanation); if (s.formula) mathSpans.push(s.formula) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') { const t = b as { head: string[]; rows: string[][]; caption?: string }; if (t.caption) collect(t.caption); t.head.forEach(collect); t.rows.flat().forEach(collect) }
    if (b.kind === 'formula') { const fo = b as { name: string; note?: string }; collect(fo.name); if (fo.note) collect(fo.note) }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P17a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P17b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P17c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P17d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // THE KATEX ESCAPE LAW on the SOURCE: no lone backslash-letter outside \uXXXX in TS string literals
  const src = await Bun.file(new URL('./part-mech403.ts', import.meta.url).pathname).text()
  const lone = [...src.matchAll(/(^|[^\\])\\([a-zA-Z])/g)].filter((m) => m[2] !== 'u')
  pcheck('P18 KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (every command double-backslashed)', lone.length === 0, `${lone.length} hits: ${lone.slice(0, 5).map((m) => m[0]).join(' | ')}`)
  pcheck('P19 part compiles standalone: no other-lesson helper references or part imports', !/mech4[ABD]|mech3[A-C]/.test(src) && !/part-mech40[124]/.test(src) && !/part-mech30/.test(src), '')
  pcheck('P20 the witness census table carries the pinned magnitudes (2.566332, 2279.690639, 680.077340, 3964.255950, 792.851190, 40.833333, 10255.324685, 160.811864, 0.730951, 8451.012086)', (() => { const t = (lesson.blocks.filter((b) => b.kind === 'table') as Array<{ rows: string[][] }>).find((t) => t.rows.some((r) => r.join(' ').includes('10255.324685'))); return !!t && t.rows.length >= 6 && ['2.566332', '2279.690639', '680.077340', '3964.255950', '792.851190', '40.833333', '10255.324685', '160.811864', '0.730951', '8451.012086'].every((s) => t.rows.flat().join(' ').includes(s)) })(), 'table')
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('mech403-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('mech403-pins', pins)
const fail = e.fail + p.fail
console.log(`mech403 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
