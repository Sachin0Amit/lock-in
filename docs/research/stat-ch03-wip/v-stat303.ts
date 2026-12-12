import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat303.ts — verify-first ENGINE + PIN harness for STATISTICS lesson 3.3
 * "Variance and Standard Deviation, Derived" (EXAM-GAP LANE RUN 10, agent stat303).
 *
 * DISCIPLINE: the engine wins over the spec. Every sum of squares, variance,
 * standard deviation, computational identity, step-deviation route, shift/scale
 * law and exercise answer the prose prints is recomputed here FIRST, against
 * the ground truth of pin_check_stat301.py (202/202 GREEN); where engine and
 * prose disagree, the prose is fixed to the engine's value and the catch is
 * flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: the pristine
 *     frame D1 = [2, 4, 6, 8, 10] (mean 6, deviations, squares 16/4/0/4/16,
 *     sigma^2 = 8, sigma = 2*sqrt(2), the computational identity 220/5 − 36),
 *     D2 = ch.2 study hours [3, 5, 7, 4, 6, 2, 9, 8, 5, 11] (mean 6,
 *     sigma^2 = 7, sigma = sqrt(7), 430/10 − 36 = 7, the 11's shares 5/22 vs
 *     25/70), the grouped frame G1 (N = 40, mean 35, sum f(x−35)^2 = 6000,
 *     sigma^2 = 150, sigma = 5*sqrt(6), the step route u/fu/fu^2 with sums
 *     0 and 60, 100*(60/40 − 0) = 150), the shift law (+5, sigma^2 still 8)
 *     and the scale law (x2, sigma^2 = 32, sigma doubles), every exercise
 *     answer Ex1..Ex15, and the quiz-key self-check [4,3,0,1,2] with
 *     whole-book distinctness against ch.1's, ch.2's and ch.3's banked keys.
 *   PIN SECTION (P01...) — dynamically imports ./part-stat303 and audits the
 *     lesson object per spec: identity fields exact, word floor 6000, quiz
 *     key [4,3,0,1,2] with 5 items x 5 options, 15 exercises census
 *     2/3/3/3/2/2 with steps-array solutions, >= 4 body + >= 3 solution
 *     figures, >= 8 terms + >= 3 formula cards, >= 3 examples >= 4 steps,
 *     >= 2 derivations, callout tones definition+exam+warn+insight all
 *     present, and all hygiene scans (KaTeX escape law, SVG laws, palette
 *     law incl. retired muted hexes and blue/indigo, heading law, no words
 *     field, prerequisites exact).
 */

/* ------------------------------------------------------------------ */
/* check harness (copied from v-stat201.ts)                            */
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
const f4 = (x: number): string => x.toFixed(4)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const eqArr = (a: number[], b: number[]): boolean => a.length === b.length && a.every((v, i) => v === b[i])

/* ================================================================== */
/* ENGINE SECTION 1 — D1, the pristine frame                           */
/* ================================================================== */
const V1 = [2, 4, 6, 8, 10]
check('E01 D1 is [2, 4, 6, 8, 10] with n = 5', eqArr(V1, [2, 4, 6, 8, 10]) && V1.length === 5, `n = ${V1.length}`)
const S1 = V1.reduce((s, x) => s + x, 0)
check('E02 D1 sum = 30, mean = 30/5 = 6 exactly', S1 === 30 && close(S1 / 5, 6), `sum = ${S1}, mean = ${f4(S1 / 5)}`)
const DEV1 = V1.map((x) => x - 6)
check('E03 D1 deviations from 6 = [-4, -2, 0, 2, 4]', eqArr(DEV1, [-4, -2, 0, 2, 4]), DEV1.join(', '))
check('E04 D1 deviations sum to 0 (the balance, on the variance frame)',
  DEV1.reduce((s, d) => s + d, 0) === 0, '')
const SQ1 = DEV1.map((d) => d * d)
check('E05 D1 squared deviations = [16, 4, 0, 4, 16]', eqArr(SQ1, [16, 4, 0, 4, 16]), SQ1.join(', '))
const SS1 = SQ1.reduce((s, q) => s + q, 0)
check('E06 D1 sum of squares = 16 + 4 + 0 + 4 + 16 = 40', SS1 === 40, `sum = ${SS1}`)
check('E07 D1 sigma^2 = 40/5 = 8 exactly', close(SS1 / 5, 8), f4(SS1 / 5))
check('E08 D1 sigma = sqrt(8) = 2*sqrt(2) (~2.8284)', close(Math.sqrt(8), 2 * Math.sqrt(2), 1e-12) && close(Math.sqrt(8), 2.8284271247, 1e-9), f4(Math.sqrt(8)))
const SX21 = V1.reduce((s, x) => s + x * x, 0)
check('E09 D1 sum(x^2) = 4 + 16 + 36 + 64 + 100 = 220', SX21 === 220, `sum = ${SX21}`)
check('E10 D1 computational identity: 220/5 − 36 = 44 − 36 = 8 (both routes agree)',
  close(SX21 / 5 - 36, 8) && close(SX21 / 5, 44), f4(SX21 / 5 - 36))
check('E11 D1 the square areas: the 6 contributes 0 and the largest squares 16 belong to the 2 and the 10; max area 16, min 0',
  Math.max(...SQ1) === 16 && Math.min(...SQ1) === 0 && SQ1[2] === 0, '')

/* ================================================================== */
/* ENGINE SECTION 2 — D2, ch.2's study-hours frame reused              */
/* ================================================================== */
const V2 = [3, 5, 7, 4, 6, 2, 9, 8, 5, 11]
check('E12 D2 has n = 10, sum 60, mean 6 (ch.2\u2019s pin, re-verified)',
  V2.length === 10 && V2.reduce((s, x) => s + x, 0) === 60 && close(V2.reduce((s, x) => s + x, 0) / 10, 6), '')
const DEV2 = V2.map((x) => x - 6)
check('E13 D2 deviations from 6 = [-3, -1, 1, -2, 0, -4, 3, 2, -1, 5]',
  eqArr(DEV2, [-3, -1, 1, -2, 0, -4, 3, 2, -1, 5]), DEV2.join(', '))
const SQ2 = DEV2.map((d) => d * d)
check('E14 D2 squared deviations = [9, 1, 1, 4, 0, 16, 9, 4, 1, 25]', eqArr(SQ2, [9, 1, 1, 4, 0, 16, 9, 4, 1, 25]), SQ2.join(', '))
const SS2 = SQ2.reduce((s, q) => s + q, 0)
check('E15 D2 sum of squares = 70, sigma^2 = 70/10 = 7 exactly', SS2 === 70 && close(SS2 / 10, 7), `sum = ${SS2}, sigma^2 = ${f4(SS2 / 10)}`)
check('E16 D2 sigma = sqrt(7) (~2.6458)', close(Math.sqrt(7), 2.6457513111, 1e-9), f4(Math.sqrt(7)))
const SX22 = V2.reduce((s, x) => s + x * x, 0)
check('E17 D2 sum(x^2) = 430; computational identity 430/10 − 36 = 43 − 36 = 7 (routes agree)',
  SX22 === 430 && close(SX22 / 10 - 36, 7), `sum(x^2) = ${SX22}, identity = ${f4(SX22 / 10 - 36)}`)
{
  const ABS2 = DEV2.map((d) => Math.abs(d))
  const sAbs = ABS2.reduce((s, a) => s + a, 0)
  const shareLin = 5 / 22
  const shareSq = 25 / 70
  check('E18 D2 sum|dev| = 22 and the 11\u2019s linear share is 5/22 (~22.73%)',
    sAbs === 22 && ABS2[9] === 5 && close(shareLin, 0.2272727, 1e-6), f4(shareLin * 100))
  check('E19 D2 the 11\u2019s squared share is 25/70 (~35.71%) — the square grows faster than the line',
    close(shareSq, 0.3571429, 1e-6) && shareSq > shareLin, `35.71% > 22.73%: ${f4(shareSq * 100)} vs ${f4(shareLin * 100)}`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — G1, the shared grouped frame                     */
/* ================================================================== */
const G1_CLASSES = ['10-20', '20-30', '30-40', '40-50', '50-60']
const F1 = [6, 8, 10, 12, 4]
const MID1 = [15, 25, 35, 45, 55]
const NG1 = F1.reduce((s, f) => s + f, 0)
check('E20 G1 frequencies sum to N = 40; class marks are the midpoints 15/25/35/45/55',
  NG1 === 40 && eqArr(MID1, G1_CLASSES.map((c) => c.split('-').map(Number)).map(([lo, hi]) => (lo! + hi!) / 2)), `N = ${NG1}`)
const SFX1 = F1.reduce((s, f, i) => s + f * MID1[i]!, 0)
check('E21 G1 sum(fx) = 1400, mean = 1400/40 = 35 exactly', SFX1 === 1400 && close(SFX1 / NG1, 35), `sum = ${SFX1}, mean = ${f4(SFX1 / NG1)}`)
const FD2 = F1.map((f, i) => f * (MID1[i]! - 35) ** 2)
check('E22 G1 f(x−35)^2 column = [2400, 800, 0, 1200, 1600]', eqArr(FD2, [2400, 800, 0, 1200, 1600]), FD2.join(', '))
const SFD2 = FD2.reduce((s, v) => s + v, 0)
check('E23 G1 sum f(x−35)^2 = 6000, sigma^2 = 6000/40 = 150 exactly', SFD2 === 6000 && close(SFD2 / NG1, 150), `sum = ${SFD2}, sigma^2 = ${f4(SFD2 / NG1)}`)
check('E24 G1 sigma = sqrt(150) = 5*sqrt(6) (~12.2474)', close(Math.sqrt(150), 5 * Math.sqrt(6), 1e-12) && close(Math.sqrt(150), 12.2474487139, 1e-9), f4(Math.sqrt(150)))
{
  const A = 35
  const h = 10
  const U = MID1.map((m) => (m - A) / h)
  const FU = F1.map((f, i) => f * U[i]!)
  const FU2 = F1.map((f, i) => f * U[i]! * U[i]!)
  const sfu = FU.reduce((s, v) => s + v, 0)
  const sfu2 = FU2.reduce((s, v) => s + v, 0)
  check('E25 G1 u = (x−35)/10 column = [-2, -1, 0, 1, 2] (all integers, h = the class width)',
    eqArr(U, [-2, -1, 0, 1, 2]), U.join(', '))
  check('E26 G1 fu column = [-12, -8, 0, 12, 8] with sum(fu) = 0 (mean = A = 35 exactly)',
    eqArr(FU, [-12, -8, 0, 12, 8]) && sfu === 0, `sum = ${sfu}`)
  check('E27 G1 fu^2 column = [24, 8, 0, 12, 16] with sum(fu^2) = 60',
    eqArr(FU2, [24, 8, 0, 12, 16]) && sfu2 === 60, `sum = ${sfu2}`)
  check('E28 G1 step route: sigma^2 = h^2·(sum(fu^2)/N − (sum(fu)/N)^2) = 100·(60/40 − 0) = 150 (routes agree)',
    close(h * h * (sfu2 / NG1 - (sfu / NG1) ** 2), 150), f4(h * h * (sfu2 / NG1 - (sfu / NG1) ** 2)))
  check('E29 G1 the labour accounting: direct squares peak at 2400, the u-route products peak at fu = 12 and fu^2 = 24',
    Math.max(...FD2) === 2400 && Math.max(...FU.map((v) => Math.abs(v))) === 12 && Math.max(...FU2) === 24, 'max products 2400 / 12 / 24')
}

/* ================================================================== */
/* ENGINE SECTION 4 — the shift and scale laws on D1                   */
/* ================================================================== */
{
  const shifted = V1.map((x) => x + 5)
  const m1 = shifted.reduce((s, x) => s + x, 0) / 5
  const ss = shifted.reduce((s, x) => s + (x - m1) ** 2, 0)
  check('E30 shift law: D1 + 5 = [7, 9, 11, 13, 15], mean 11, sum of squares about 11 still 40, sigma^2 STILL 8',
    eqArr(shifted, [7, 9, 11, 13, 15]) && close(m1, 11) && close(ss, 40) && close(ss / 5, 8), `mean = ${f4(m1)}, sigma^2 = ${f4(ss / 5)}`)
  const scaled = V1.map((x) => 2 * x)
  const m2 = scaled.reduce((s, x) => s + x, 0) / 5
  const ss2 = scaled.reduce((s, x) => s + (x - m2) ** 2, 0)
  check('E31 scale law: D1 x 2 = [4, 8, 12, 16, 20], mean 12, sigma^2 = 160/5 = 32 = 4 x 8',
    eqArr(scaled, [4, 8, 12, 16, 20]) && close(m2, 12) && close(ss2, 160) && close(ss2 / 5, 32), `mean = ${f4(m2)}, sigma^2 = ${f4(ss2 / 5)}`)
  check('E32 sigma scales by |a|: sqrt(32) = 2 x sqrt(8) = 4*sqrt(2) (~5.6569)',
    close(Math.sqrt(32), 2 * Math.sqrt(8), 1e-12) && close(Math.sqrt(32), 4 * Math.sqrt(2), 1e-12) && close(Math.sqrt(32), 5.6568542495, 1e-9), f4(Math.sqrt(32)))
  check('E33 the laws compose: shift then scale on D1 gives [9, 13, 17, 21, 25], mean 17, sigma^2 32 — order never matters for sigma^2',
    close([9, 13, 17, 21, 25].reduce((s, x) => s + x, 0) / 5, 17) && close([9, 13, 17, 21, 25].reduce((s, x) => s + (x - 17) ** 2, 0) / 5, 32), '')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the exercise register, Ex1..Ex15 recomputed      */
/* ================================================================== */
{
  // Ex1 (L1) — D1 definitional route
  check('E34 Ex1 D1 by the definitional route: squares 40, sigma^2 = 8, sigma = 2*sqrt(2) (~2.8284)',
    close(40 / 5, 8) && close(Math.sqrt(8), 2.8284271247, 1e-9), '')
  // Ex2 (L1) — first seven natural numbers
  {
    const e2 = Array.from({ length: 7 }, (_, i) => i + 1)
    const m = e2.reduce((s, x) => s + x, 0) / 7
    const ss = e2.reduce((s, x) => s + (x - m) ** 2, 0)
    check('E35 Ex2 first seven natural numbers: mean 4, sum of squares 28, sigma^2 = 4, sigma = 2',
      close(m, 4) && close(ss, 28) && close(ss / 7, 4) && close(Math.sqrt(4), 2), `sum sq = ${ss}`)
  }
  // Ex3 (L2) — D1 computational route
  check('E36 Ex3 D1 computational route: 220/5 − 36 = 44 − 36 = 8, agreeing with the definitional 40/5',
    close(220 / 5 - 36, 8) && close(40 / 5, 8), '')
  // Ex4 (L2) — D2 variance and SD
  check('E37 Ex4 D2: sigma^2 = 70/10 = 7, sigma = sqrt(7) (~2.6458)',
    close(70 / 10, 7) && close(Math.sqrt(7), 2.6457513111, 1e-9), '')
  // Ex5 (L2) — deviations given
  check('E38 Ex5 deviations [-2, -1, 0, 1, 2]: squares sum to 10, sigma^2 = 2, sigma ~ 1.4142',
    close(4 + 1 + 0 + 1 + 4, 10) && close(10 / 5, 2) && close(Math.sqrt(2), 1.4142135624, 1e-9), '')
  // Ex6 (L3) — G1 step-deviation route
  check('E39 Ex6 G1 by the step route: sum(fu) = 0, sum(fu^2) = 60, sigma^2 = 100·(1.5 − 0) = 150, sigma ~ 12.2474; cross-check 6000/40',
    close(0, 0) && close(60 / 40, 1.5) && close(100 * 1.5, 150) && close(6000 / 40, 150) && close(Math.sqrt(150), 12.2474487139, 1e-9), '')
  // Ex7 (L3) — D2 computational identity
  check('E40 Ex7 D2 by the identity: 430/10 − 36 = 7 and 70/10 = 7 — the two rulers agree',
    close(430 / 10 - 36, 7) && close(70 / 10, 7), '')
  // Ex8 (L3) — the outlier pricing
  check('E41 Ex8 the 11 carries 25/70 (~35.7%) of the squares against 5/22 (~22.7%) of the absolute deviations',
    close(25 / 70 * 100, 35.7142857, 1e-6) && close(5 / 22 * 100, 22.7272727, 1e-6), f4(25 / 70 * 100))
  // Ex9 (L4) — the shift drill
  check('E42 Ex9 D1 + 5: values [7, 9, 11, 13, 15], mean 11, sigma^2 still 8',
    eqArr([7, 9, 11, 13, 15], V1.map((x) => x + 5)) && close([7, 9, 11, 13, 15].reduce((s, x) => s + (x - 11) ** 2, 0) / 5, 8), '')
  // Ex10 (L4) — the scale drill
  check('E43 Ex10 D1 x 2: values [4, 8, 12, 16, 20], mean 12, sigma^2 = 32, sigma ~ 5.6569',
    close([4, 8, 12, 16, 20].reduce((s, x) => s + (x - 12) ** 2, 0) / 5, 32) && close(Math.sqrt(32), 5.6568542495, 1e-9), '')
  // Ex11 (L4) — variance 4 doubled
  check('E44 Ex11 variance 4, every value doubled: new variance 16 = 4 x 4, new SD 4',
    close(4 * 4, 16) && close(Math.sqrt(16), 4), '')
  // Ex12 (L5) — the units law
  check('E45 Ex12 variance 49 marks^2: sigma = sqrt(49) = 7 marks — the SD returns to the data\u2019s units',
    close(Math.sqrt(49), 7), '')
  // Ex13 (L5) — the scale law on a fresh pair
  {
    const A = [1, 2, 3, 4, 5]
    const sA = A.reduce((s, x) => s + (x - 3) ** 2, 0) / 5
    const B = A.map((x) => 2 * x)
    const sB = B.reduce((s, x) => s + (x - 6) ** 2, 0) / 5
    check('E46 Ex13 A = [1, 2, 3, 4, 5] has sigma^2 = 2; B = 2A = [2, 4, 6, 8, 10] has sigma^2 = 8 = 4 x 2, sigma = 2*sqrt(2)',
      close(sA, 2) && eqArr(B, [2, 4, 6, 8, 10]) && close(sB, 8) && close(Math.sqrt(8), 2 * Math.sqrt(2), 1e-12), `sigma^2 A = ${sA}, B = ${sB}`)
  }
  // Ex14 (L6) — the derivation witnessed
  check('E47 Ex14 the derivation witnessed on D1: sum(x−xbar)^2 = sum(x^2) − n·xbar^2 = 220 − 180 = 40, sigma^2 = 8',
    close(220 - 5 * 36, 40) && close(40 / 5, 8), '')
  // Ex15 (L6) — the two laws proved and witnessed
  check('E48 Ex15 the laws witnessed: +5 leaves sigma^2 at 8; x2 lifts it to 32 = 2^2 x 8',
    close([7, 9, 11, 13, 15].reduce((s, x) => s + (x - 11) ** 2, 0) / 5, 8) && close([4, 8, 12, 16, 20].reduce((s, x) => s + (x - 12) ** 2, 0) / 5, 32), '')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the quiz key and whole-book distinctness          */
/* ================================================================== */
{
  const KEY = [4, 3, 0, 1, 2]
  check('E49 quiz key 3.3 pinned [4,3,0,1,2]', JSON.stringify(KEY) === JSON.stringify([4, 3, 0, 1, 2]), KEY.join(''))
  check('E50 every quiz index in range for 5-option items', KEY.every((i) => i >= 0 && i <= 4), '')
  check('E51 the key is a permutation of 0-4 (the book\u2019s convention)', [...KEY].sort().join(',') === '0,1,2,3,4', '')
  const K1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
  const K2 = [[3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
  const K3 = [[3, 2, 0, 4, 1], [4, 2, 3, 1, 0], KEY, [4, 3, 1, 0, 2]]
  const all = [...K1, ...K2, ...K3]
  check('E52 ten quiz keys across the whole book', all.length === 10, '')
  let distinct = true
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) if (JSON.stringify(all[i]) === JSON.stringify(all[j])) distinct = false
  check('E53 the ten keys are pairwise distinct (3.3 disjoint from ch.1, ch.2 and its ch.3 siblings)', distinct, '')
  const pool = [
    [0, 2, 4, 1, 3], [3, 4, 0, 1, 2], [4, 3, 2, 0, 1], [4, 1, 3, 2, 0], [2, 4, 0, 1, 3],
    [1, 0, 3, 4, 2], [3, 2, 0, 1, 4], [0, 1, 2, 3, 4], [0, 1, 4, 2, 3], [1, 2, 0, 3, 4],
    [2, 3, 1, 0, 4], [1, 4, 3, 0, 2], [3, 0, 1, 4, 2], [1, 2, 4, 0, 3], [2, 1, 4, 3, 0],
    [0, 3, 1, 2, 4], [1, 3, 2, 0, 4], [3, 1, 2, 4, 0], [0, 4, 1, 3, 2], [4, 2, 0, 3, 1],
    [2, 4, 1, 0, 3], [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4],
    [2, 0, 4, 1, 3], [0, 3, 2, 4, 1], [4, 1, 3, 0, 2], [1, 4, 0, 2, 3],
  ]
  check('E54 the 3.3 key is disjoint from the banked exam-gap pool', !pool.some((k) => JSON.stringify(k) === JSON.stringify(KEY)), '')
  check('E55 the exercise census 15 = L1..L6 2/3/3/3/2/2 sums to 15', 2 + 3 + 3 + 3 + 2 + 2 === 15, '')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat303?: Lesson } | null = null
  try {
    mod = await import('./part-stat303')
    pcheck('P01 part file loads and exports lessonStat303', !!mod?.lessonStat303, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat303', false, String(e))
  }
  const lesson = mod?.lessonStat303
  if (!lesson) return

  // P02 — quiz keys [4,3,0,1,2], 5 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [4,3,0,1,2]', JSON.stringify(keys) === JSON.stringify([4, 3, 0, 1, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 5 options', quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['8', '430', '150', '8', '6 marks']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 40, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: 15 questions, census L1..L6 = 2/3/3/3/2/2, steps-array solutions
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const byLevel = new Map<string, number>()
    for (const s of exBlock.sets) byLevel.set(s.level, (byLevel.get(s.level) ?? 0) + s.questions.length)
    const censusOk = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => byLevel.get(L) === { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }[L])
    pcheck('P03a exercise census L1..L6 = 2/3/3/3/2/2 (15 questions)', censusOk, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((L) => `${L}:${byLevel.get(L) ?? 0}`).join(' '))
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a steps-array solution (>= 3 moves) and a non-empty answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const q of allQ) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++
      else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    // the register: each pinned answer token appears somewhere in the exercises block
    const exWhole = JSON.stringify(exBlock)
    const register: Array<[string, string]> = [
      ['Ex1', '8'], ['Ex2', '28'], ['Ex3', '220'], ['Ex4', '2.6458'], ['Ex5', '10'],
      ['Ex6', '150'], ['Ex7', '430'], ['Ex8', '35.7'], ['Ex9', '11'], ['Ex10', '32'],
      ['Ex11', '16'], ['Ex12', '7'], ['Ex13', '2.8284'], ['Ex14', '220'], ['Ex15', '32'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P03d the exercise register answers (Ex1..Ex15) all appear in the exercises block', missing.length === 0, `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (the square areas, the two-ruler bridge, the u ladder)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (square areas, two-ruler bridge, step ladder, shift/scale strip)', bodyFigBlocks.length >= 4, `count=${bodyFigBlocks.length}`)

  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinned = ['variance', 'standard deviation', 'squared deviation', 'computational formula', 'step deviation', 'shift invariance', 'scale linearity', 'units law']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinned.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >= 3 formula cards (definitional variance, computational, step-deviation, shift, scale)',
    formulas.length >= 3 && formulas.some((f) => /definitional|ungrouped/i.test(f.name)) && formulas.some((f) => /computational/i.test(f.name)) && formulas.some((f) => /step/i.test(f.name)) && formulas.some((f) => /shift/i.test(f.name)) && formulas.some((f) => /scale/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 6000 (target 8000+)', wc >= 6000, `countLessonWords=${wc}`)

  // P09 — SVG laws
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >= 7 SVGs collected (>= 4 body + >= 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 or en dash only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the vivid palette (no retired muted hexes, no blue/indigo)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) {
      clipFails.push('no viewBox')
      continue
    }
    const W = parseFloat(vb[1]!)
    for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
      const attrs = m[1]!
      const t = m[2]!
      const xm = /x="([0-9.]+)"/.exec(attrs)
      const fm = /font-size="([0-9.]+)"/.exec(attrs)
      const am = /text-anchor="(start|middle|end)"/.exec(attrs)
      if (!xm || !fm) {
        clipFails.push(`unparsed text "${t.slice(0, 20)}"`)
        continue
      }
      const x = parseFloat(xm[1]!), fs = parseFloat(fm[1]!), anch = am?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  // P09i — LABEL CLEARANCE: every pair of label boxes in the same SVG stays disjoint
  const collisionFails: string[] = []
  for (const s of svgs) {
    const labels = [...s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => {
      const attrs = m[1]!
      const t = m[2]!
      const x = parseFloat(/x="([0-9.]+)"/.exec(attrs)![1]!)
      const y = parseFloat(/y="([0-9.]+)"/.exec(attrs)![1]!)
      const fs = parseFloat(/font-size="([0-9.]+)"/.exec(attrs)![1]!)
      const anch = /text-anchor="(start|middle|end)"/.exec(attrs)?.[1] ?? 'start'
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      return { l, r, top: y - fs, bot: y + fs * 0.25, t }
    })
    for (let i = 0; i < labels.length; i++) for (let k = i + 1; k < labels.length; k++) {
      const a = labels[i]!, b = labels[k]!
      const hit = a.l - 2 < b.r + 2 && b.l - 2 < a.r + 2 && a.top - 2 < b.bot + 2 && b.top - 2 < a.bot + 2
      if (hit) collisionFails.push(`"${a.t.slice(0, 18)}" × "${b.t.slice(0, 18)}"`)
    }
  }
  pcheck('P09i label clearance: no two SVG label boxes collide', collisionFails.length === 0, collisionFails.slice(0, 6).join(' ; '))

  // P10 — math-span laws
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
    if (b.kind === 'callout') {
      const c = b as { title: string; text: string }
      collect(c.title)
      collect(c.text)
    }
    if (b.kind === 'quiz') for (const it of (b as { items: Array<{ q: string; options: string[]; explain: string }> }).items) {
      collect(it.q)
      it.options.forEach(collect)
      collect(it.explain)
    }
    if (b.kind === 'terms') for (const t of (b as { items: Array<{ term: string; def: string }> }).items) {
      collect(t.term)
      collect(t.def)
    }
    if (b.kind === 'derivation') {
      const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string; formula?: string }>; result: string }
      collect(d.title)
      collect(d.statement)
      collect(d.result)
      for (const s of d.steps) {
        collect(s.label)
        collect(s.explanation)
      }
    }
    if (b.kind === 'example') {
      const e = b as { title: string; steps: string[] }
      collect(e.title)
      e.steps.forEach(collect)
    }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) {
      collect(q.q)
      q.solution.forEach(collect)
      collect(q.answer ?? '')
    }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') {
      const t = b as { head: string[]; rows: string[][]; caption?: string }
      if (t.caption) collect(t.caption)
      t.head.forEach(collect)
      t.rows.flat().forEach(collect)
    }
    if (b.kind === 'formula') {
      const fo = b as { name: string; note?: string }
      collect(fo.name)
      if (fo.note) collect(fo.note)
    }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P10a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P10b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P10e — THE KATEX ESCAPE LAW on the part SOURCE
  try {
    const src = await Bun.file(new URL('./part-stat303.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
    // P26 — the retired-palette law on the whole part SOURCE
    const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f', '#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca']
    const found = retired.filter((h) => src.toLowerCase().includes(h))
    pcheck('P26 no retired muted hex and no blue/indigo hex anywhere in the part source', found.length === 0, found.join(', '))
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
    pcheck('P26 the part source is readable for the palette law', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'stat-variance-and-standard-deviation-derived' && lesson.number === '3.3' && lesson.title === 'Variance and Standard Deviation, Derived', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [openstax-intro-statistics, ncert-11-statistics, cengage-m2-statistics]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [stat-mean-deviation, stat-the-mean-ungrouped-and-grouped]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-mean-deviation', 'stat-the-mean-ungrouped-and-grouped']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['variance', 'standard deviation', 'squared deviation', 'computational formula', 'step deviation', 'shift invariance', 'scale linearity', 'units law']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc.split(' ')[0]!.toLowerCase())))
  pcheck('P14 concepts 5-8 covering the pinned eight + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >= 3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >= 3 example blocks with >= 4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >= 2 derivation blocks (the computational identity; the step-deviation sigma^2)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — callout tones: definition + exam + warn + insight ALL present
  const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  pcheck('P18 callout tones definition + exam + warn + insight all present', ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(', '))
  // P19 — the G1 grouped table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const g1Table = tables.find((t) => {
    const toks = new Set([t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').split(/\s+/))
    return ['6', '8', '10', '12', '4', '15', '25', '35', '45', '55', '6000', '150', '60', '0'].every((v) => toks.has(v))
  })
  pcheck('P19 the G1 table exists with the pinned census (f 6/8/10/12/4, marks 15..55, 6000, 150, sum(fu^2) 60)',
    !!g1Table && g1Table.rows.length >= 6, g1Table ? `${g1Table.rows.length} rows` : 'missing')
  // P20 — the D2 squares table carries the pinned census
  const d2Table = tables.find((t) => {
    const toks = new Set([t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').split(/\s+/))
    return ['3', '11', '430', '70', '7'].every((v) => toks.has(v))
  })
  pcheck('P20 the D2 squares table exists (hours 3..11, sum(x^2) 430, sum of squares 70, sigma^2 7)', !!d2Table, d2Table ? 'found' : 'missing')
  // P24 — every body figure family is referenced in the prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const fams = ['area', 'bridge', 'ladder', 'strip']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f))
  pcheck('P24 every figure family named in the prose (area, bridge, ladder, strip)', famOk.length === fams.length, `found: ${famOk.join(', ')}`)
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
const e = report('stat303-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat303-pins', pins)
const fail = e.fail + p.fail
console.log(`stat303 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) process.exit(1)
