import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat302.ts — verify-first ENGINE + PIN harness for STATISTICS lesson 3.2
 * "Mean Deviation" (EXAM-GAP LANE RUN 10, agent stat302).
 *
 * DISCIPLINE: the engine wins over the spec. Every sum, fraction, deviation
 * column, c-scan value, minimality verdict, grouped ladder entry and exercise
 * answer the prose prints is recomputed here FIRST, against the ground truth
 * of pin_check_stat301.py (202/202 GREEN); where engine and prose disagree,
 * the prose is fixed to the engine's value and the catch is flagged in the
 * report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: the ungrouped
 *     frame D1 = [3, 4, 7, 8, 10, 12, 16] (n = 7, sum 60, mean 60/7, median 8,
 *     signed deviations sum 0, the |x − 60/7| column 39/7..52/7, Σ = 172/7,
 *     MD about mean 172/49 ≈ 3.5102, MD about median 24/7 = 168/49 MINIMAL,
 *     the c-scan MD(7) = MD(9) = 25/7, MD(8.5) = 3.5, the full integer scan
 *     4..13 with the V bottoming at 8, the slope/count witness, and the crown
 *     contrast Σ(x − 60/7)² = 6062/49 ≈ 123.71 < Σ(x − 8)² = 126 while the
 *     V prefers 8); the grouped frame D6 (f = [5,7,10,11,7], N = 40, mean 37,
 *     median 38, mode 42, the three |x − a| columns and f·|x − a| sums
 *     428/432/448 over 40 = 10.7/10.8/11.2, the honest ladder, the identity
 *     Σf(x − 37) = 0); the 3.3 bridge shares (5/22 ≈ 22.7% of Σ|x − 6| vs
 *     25/70 ≈ 35.7% of Σ(x − 6)²); every exercise answer Ex1..Ex15; and the
 *     quiz-key self-check [4,2,3,1,0] with whole-book distinctness.
 *   PIN SECTION (P01...) — dynamically imports ./part-stat302 and audits the
 *     lesson object per spec: identity fields exact, word floor 6000, quiz
 *     key [4,2,3,1,0] with 5 items x 5 options, 15 exercises census
 *     2/3/3/3/2/2 with steps-array solutions and answers, >= 4 body +
 *     >= 3 solution figures, >= 8 terms + >= 3 formula cards, >= 3 examples
 *     >= 4 steps, >= 2 derivations, callout tones definition+exam+warn+
 *     insight all present, and all hygiene scans (KaTeX escape law, SVG
 *     plain-text + minus + palette laws, no words field).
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
const sum = (a: number[]): number => a.reduce((s, v) => s + v, 0)
const sumBy = <T,>(a: T[], f: (v: T, i: number) => number): number => a.reduce((s, v, i) => s + f(v, i), 0)

/* ================================================================== */
/* ENGINE SECTION 1 — the ungrouped frame D1 and its two rulers        */
/* ================================================================== */
const D1 = [3, 4, 7, 8, 10, 12, 16]
check('E01 D1 already sorted, n = 7', eqArr([...D1].sort((a, b) => a - b), D1) && D1.length === 7, `n = ${D1.length}`)
const S1 = sum(D1)
check('E02 D1 sum = 60', S1 === 60, `sum = ${S1}`)
check('E03 D1 mean = 60/7 exactly (integer witness 7 x mean = 60; 8 < 60/7 < 9)',
  7 * S1 === 420 && 56 < 60 && 60 < 63, `60/7 = ${f4(60 / 7)}`)
check('E04 D1 median = 8 (4th of 7 sorted)', D1[3] === 8, `D1[3] = ${D1[3]}`)
{
  // signed deviations about the mean, cleared to integers: 7x − 60
  const signed7 = D1.map((x) => 7 * x - 60)
  check('E05 D1 signed deviations about 60/7 = [−39, −32, −11, −4, 10, 24, 52]/7 and sum to 0 (the identity re-witnessed)',
    eqArr(signed7, [-39, -32, -11, -4, 10, 24, 52]) && sum(signed7) === 0, `sum(7x − 60) = ${sum(signed7)}`)
  // the absolute-distance column (integers over 7)
  const abs7 = signed7.map((d) => Math.abs(d))
  check('E06 D1 |x − 60/7| column = [39/7, 32/7, 11/7, 4/7, 10/7, 24/7, 52/7]',
    eqArr(abs7, [39, 32, 11, 4, 10, 24, 52]), abs7.join(', '))
  check('E07 D1 Σ|x − 60/7| = 172/7', sum(abs7) === 172, `Σ = ${sum(abs7)}/7`)
  check('E08 D1 MD about the mean = 172/49 ≈ 3.5102', close(172 / 49, 3.5102, 5e-5), `172/49 = ${f4(172 / 49)}`)
}
{
  // the median anchor
  const md8 = sumBy(D1, (x) => Math.abs(x - 8))
  check('E09 D1 Σ|x − 8| = 24 (5+4+1+0+2+4+8) and MD about the median = 24/7 = 168/49 ≈ 3.4286',
    md8 === 24 && close(24 / 7, 168 / 49) && close(24 / 7, 3.4286, 5e-5), `24/7 = ${f4(24 / 7)}`)
  check('E10 the minimality verdict on D1: MD(median) 168/49 < MD(mean) 172/49',
    168 < 172, '168/49 < 172/49')
  const md7 = sumBy(D1, (x) => Math.abs(x - 7))
  const md9 = sumBy(D1, (x) => Math.abs(x - 9))
  check('E11 the c-scan witnesses: MD(7) = MD(9) = 25/7 ≈ 3.5714 (the V is kink-symmetric about 8)',
    md7 === 25 && md9 === 25 && close(25 / 7, 3.5714, 5e-5), `25/7 = ${f4(25 / 7)}`)
  const md85 = sumBy(D1, (x) => Math.abs(x - 8.5))
  check('E12 MD(8.5) = 24.5/7 = 49/14 = 3.5 exactly (between the pins)',
    md85 === 24.5 && close(24.5 / 7, 49 / 14) && close(24.5 / 7, 3.5), `49/14 = ${f4(49 / 14)}`)
}
{
  // the full integer c-scan 4..13 — the V bottoms at the median 8
  const scan = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((c) => sumBy(D1, (x) => Math.abs(x - c)))
  check('E13 the integer c-scan Σ|x − c| for c = 4..13 = [34, 31, 28, 25, 24, 25, 26, 29, 32, 37]',
    eqArr(scan, [34, 31, 28, 25, 24, 25, 26, 29, 32, 37]), scan.join(', '))
  const mins = scan.map((s, i) => (s === Math.min(...scan) ? 4 + i : -1)).filter((c) => c >= 0)
  check('E14 the scan minimum is unique and sits at c = 8, the median (MD = 24/7, strictly below all neighbours)',
    mins.length === 1 && mins[0] === 8 && scan[4] === 24 && scan[3] === 25 && scan[5] === 25, `min anchors = ${mins.join(', ')}`)
  // the count/slope argument witnessed in numbers
  const below = D1.filter((x) => x < 8).length
  const at = D1.filter((x) => x === 8).length
  const above = D1.filter((x) => x > 8).length
  check('E15 the count argument at c = 8: 3 points below + 1 at the anchor vs 3 above; a step ε right costs (3+1)ε − 3ε = +ε and a step left costs the same — 8 is the strict minimum',
    below === 3 && at === 1 && above === 3 && (below + at) * 1 - above === 1, `below ${below}, at ${at}, above ${above}`)
  const below78 = D1.filter((x) => x < 7.5).length
  const above78 = D1.filter((x) => x > 7.5).length
  const below95 = D1.filter((x) => x < 9.5).length
  const above95 = D1.filter((x) => x > 9.5).length
  check('E16 the slope witness: on (7, 8) the slope is 3 − 4 = −1 (still falling), on (8.5, 9.5) it is 4 − 3 = +1 (rising) — the kink at 8 is where the counts balance',
    below78 === 3 && above78 === 4 && below95 === 4 && above95 === 3, 'slopes −1 then +1')
}
{
  // the crown contrast: the V prefers the median, the square prefers the mean
  const sq8 = sumBy(D1, (x) => (x - 8) * (x - 8))
  const sqMean = sumBy(D1, (x) => {
    const d = 7 * x - 60
    return d * d
  }) / 49
  check('E17 Σ(x − 8)² = 126 (25+16+1+0+4+16+64)', sq8 === 126, `Σ = ${sq8}`)
  check('E18 Σ(x − 60/7)² = 6062/49 ≈ 123.7143 (1521+1024+121+16+100+576+2704 = 6062 over 49)',
    sumBy(D1, (x) => (7 * x - 60) * (7 * x - 60)) === 6062 && close(6062 / 49, 123.7143, 5e-5), `6062/49 = ${f4(6062 / 49)}`)
  check('E19 the crown contrast: the V crown 8 (24 < 172 over 7) while the square crown 60/7 (6062/49 ≈ 123.71 < 126) — different rulers crown different centres',
    24 < 172 && 6062 / 49 < 126, `${f4(6062 / 49)} < 126 and 24 < 172`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the grouped frame D6 (the ch.2 table reused)     */
/* ================================================================== */
const D6_CLASSES = ['10-20', '20-30', '30-40', '40-50', '50-60']
const F6 = [5, 7, 10, 11, 7]
const MID6 = [15, 25, 35, 45, 55]
const N6 = sum(F6)
check('E20 D6 frequencies sum to N = 40', N6 === 40, `N = ${N6}`)
check('E21 D6 class marks are the midpoints 15, 25, 35, 45, 55 of the equal-width classes',
  eqArr(MID6, D6_CLASSES.map((c) => c.split('-').map(Number)).map(([lo, hi]) => (lo! + hi!) / 2)), MID6.join(', '))
const SFX6 = sumBy(F6, (f, i) => f * MID6[i]!)
check('E22 D6 sum(fx) = 1480 and mean = 37 exactly (ch.2\u2019s pin)',
  SFX6 === 1480 && 1480 / 40 === 37, `mean = ${f4(SFX6 / N6)}`)
check('E23 D6 median = 38 and mode = 42 carried from ch.2 (median: L + ((N/2 − cf)/f)·h = 30 + ((20 − 12)/10)·10; mode: 40 + ((11 − 10)/(22 − 10 − 7))·10 in the modal class 40–50)',
  30 + ((20 - 12) / 10) * 10 === 38 && 40 + ((11 - 10) / (2 * 11 - 10 - 7)) * 10 === 42, '38 and 42 pinned')
{
  const gid = sumBy(F6, (f, i) => f * (MID6[i]! - 37))
  check('E24 D6 identity at the mean: Σf(x − 37) = −110 − 84 − 20 + 88 + 126 = 0 exactly',
    gid === 0 && 5 * -22 + 7 * -12 + 10 * -2 + 11 * 8 + 7 * 18 === 0, `Σf(x − 37) = ${gid}`)
  // MD about the mean 37
  const am = MID6.map((m) => Math.abs(m - 37))
  const fm = sumBy(am, (v, i) => v * F6[i]!)
  check('E25 D6 |x − 37| = [22, 12, 2, 8, 18] and f·|x − 37| = [110, 84, 20, 88, 126], Σ = 428',
    eqArr(am, [22, 12, 2, 8, 18]) && eqArr(F6.map((f, i) => f * am[i]!), [110, 84, 20, 88, 126]) && fm === 428, `Σ = ${fm}`)
  check('E26 D6 MD about the mean = 428/40 = 10.7 exactly', 428 / 40 === 10.7, `${f4(428 / 40)}`)
  // MD about the median 38
  const amed = MID6.map((m) => Math.abs(m - 38))
  const fmed = sumBy(amed, (v, i) => v * F6[i]!)
  check('E27 D6 |x − 38| = [23, 13, 3, 7, 17] and f·|x − 38| = [115, 91, 30, 77, 119], Σ = 432',
    eqArr(amed, [23, 13, 3, 7, 17]) && eqArr(F6.map((f, i) => f * amed[i]!), [115, 91, 30, 77, 119]) && fmed === 432, `Σ = ${fmed}`)
  check('E28 D6 MD about the median = 432/40 = 10.8 exactly', 432 / 40 === 10.8, `${f4(432 / 40)}`)
  // MD about the mode 42
  const amod = MID6.map((m) => Math.abs(m - 42))
  const fmod = sumBy(amod, (v, i) => v * F6[i]!)
  check('E29 D6 |x − 42| = [27, 17, 7, 3, 13] and f·|x − 42| = [135, 119, 70, 33, 91], Σ = 448',
    eqArr(amod, [27, 17, 7, 3, 13]) && eqArr(F6.map((f, i) => f * amod[i]!), [135, 119, 70, 33, 91]) && fmod === 448, `Σ = ${fmod}`)
  check('E30 D6 MD about the mode = 448/40 = 11.2 exactly', 448 / 40 === 11.2, `${f4(448 / 40)}`)
  check('E31 the honest ladder: 10.7 < 10.8 < 11.2 — the computed median route EXCEEDS the mean route (class-mark smoothing shifts the computed minimizer; the warn)',
    10.7 < 10.8 && 10.8 < 11.2, '10.7 < 10.8 < 11.2')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the bridge shares (why squares win the calculus) */
/* ================================================================== */
{
  const V2 = [3, 5, 7, 4, 6, 2, 9, 8, 5, 11]
  const devs = V2.map((x) => x - 6)
  const absd = devs.map((d) => Math.abs(d))
  const sq = devs.map((d) => d * d)
  check('E32 the ch.2 study-hours frame: Σ|x − 6| = 22', sum(absd) === 22, `Σ = ${sum(absd)}`)
  check('E33 the 11 carries 5/22 ≈ 22.727% of Σ|x − 6|', close((5 / 22) * 100, 22.7273, 5e-5), f4((5 / 22) * 100))
  check('E34 Σ(x − 6)² = 70', sum(sq) === 70, `Σ = ${sum(sq)}`)
  check('E35 the 11 carries 25/70 ≈ 35.714% of Σ(x − 6)²', close((25 / 70) * 100, 35.7143, 5e-5), f4((25 / 70) * 100))
  check('E36 the square weight grows faster: 35.714% > 22.727% (25/70 > 5/22 = 350/1540 vs 1100/1540)',
    25 / 70 > 5 / 22, '25/70 > 5/22')
}

/* ================================================================== */
/* ENGINE SECTION 3b — the relative measure (coefficient of MD)        */
/* ================================================================== */
{
  check('E58 the coefficient of mean deviation on D6 about the mean: 10.7/37 ≈ 0.2892 (a pure number, unit-free)',
    close(10.7 / 37, 0.2892, 5e-5), f4(10.7 / 37))
  check('E59 the coefficient on D1 about the mean: (172/49) ÷ (60/7) = 301/735 ≈ 0.4095',
    close((172 / 49) / (60 / 7), 301 / 735) && close(301 / 735, 0.4095, 5e-5), f4(301 / 735))
  check('E60 the coefficients compare spread across units: D1 is relatively wilder than D6 (0.4095 > 0.2892)',
    301 / 735 > 10.7 / 37, '0.4095 > 0.2892')
}

/* ================================================================== */
/* ENGINE SECTION 4 — the exercise register, Ex1..Ex15 recomputed      */
/* ================================================================== */
{
  // Ex1 (L1): MD of [2, 4, 6, 8] about the mean
  const e1 = [2, 4, 6, 8]
  const e1m = sum(e1) / 4
  check('E37 Ex1 mean of [2, 4, 6, 8] = 5 and Σ|x − 5| = 8, MD = 8/4 = 2',
    e1m === 5 && sumBy(e1, (x) => Math.abs(x - 5)) === 8, 'MD = 2')
  // Ex2 (L1): MD of [10, 20, 30, 40, 50] about the mean
  const e2 = [10, 20, 30, 40, 50]
  check('E38 Ex2 mean = 30, Σ|x − 30| = 60, MD = 60/5 = 12',
    sum(e2) / 5 === 30 && sumBy(e2, (x) => Math.abs(x - 30)) === 60, 'MD = 12')
  // Ex3 (L2): MD of [2, 3, 5, 7, 8] about mean and median (they coincide)
  const e3 = [2, 3, 5, 7, 8]
  check('E39 Ex3 mean = median = 5; Σ|x − 5| = 10; MD = 2 by both anchors (symmetric data)',
    sum(e3) / 5 === 5 && e3[2] === 5 && sumBy(e3, (x) => Math.abs(x - 5)) === 10, 'MD = 2')
  // Ex4 (L2): [3, 5, 9, 10, 13] — median anchor beats mean anchor
  const e4 = [3, 5, 9, 10, 13]
  check('E40 Ex4 median 9: Σ|x − 9| = 15, MD = 3; mean 8: Σ|x − 8| = 16, MD = 3.2; the median anchors tighter',
    e4[2] === 9 && sumBy(e4, (x) => Math.abs(x - 9)) === 15 && sum(e4) / 5 === 8 && sumBy(e4, (x) => Math.abs(x - 8)) === 16, '3 < 3.2')
  // Ex5 (L2): [1, 2, 3, 4, 5] — identity + MD
  const e5 = [1, 2, 3, 4, 5]
  check('E41 Ex5 signed deviations about 3 = [−2, −1, 0, 1, 2] sum to 0; MD = 6/5 = 1.2',
    eqArr(e5.map((x) => x - 3), [-2, -1, 0, 1, 2]) && sumBy(e5, (x) => Math.abs(x - 3)) === 6, 'MD = 1.2')
  // Ex6 (L3): the D1 mean-anchor recompute (pinned in E05–E08)
  check('E42 Ex6 the D1 column re-verified: |7x − 60| = [39, 32, 11, 4, 10, 24, 52], Σ = 172/7, MD = 172/49 ≈ 3.5102',
    sumBy(D1, (x) => Math.abs(7 * x - 60)) === 172 && close(172 / 49, 3.5102, 5e-5), '172/49 ≈ 3.5102')
  // Ex7 (L3): the three-anchor scan MD(6), MD(8), MD(10) on D1
  check('E43 Ex7 MD(6) = 28/7 = 4, MD(8) = 24/7 ≈ 3.4286, MD(10) = 26/7 ≈ 3.7143; the minimum of the three sits at the median 8',
    sumBy(D1, (x) => Math.abs(x - 6)) === 28 && sumBy(D1, (x) => Math.abs(x - 8)) === 24 && sumBy(D1, (x) => Math.abs(x - 10)) === 26, '24 < 26 < 28')
  // Ex8 (L3): the mini grouped table 0-10 (4), 10-20 (6), 20-30 (10)
  const e8f = [4, 6, 10]
  const e8m = [5, 15, 25]
  const e8n = sum(e8f)
  const e8mean = sumBy(e8f, (f, i) => f * e8m[i]!) / e8n
  const e8abs = e8m.map((m) => Math.abs(m - 18))
  check('E44 Ex8 mini table n = 20, Σfx = 360, mean 18; |x − 18| = [13, 3, 7]; f·|x − 18| = [52, 18, 70], Σ = 140; MD = 140/20 = 7',
    e8n === 20 && sumBy(e8f, (f, i) => f * e8m[i]!) === 360 && e8mean === 18 && eqArr(e8abs, [13, 3, 7]) && sumBy(e8f, (f, i) => f * e8abs[i]!) === 140, 'MD = 7')
  // Ex9 (L4): D6 MD about the mean (pinned in E25/E26)
  check('E45 Ex9 the D6 mean route re-verified: Σf|x − 37| = 428, MD = 10.7', close(428 / 40, 10.7), '10.7')
  // Ex10 (L4): D6 MD about the median + the honest-ladder verdict (pinned in E27/E28/E31)
  check('E46 Ex10 the D6 median route re-verified: Σf|x − 38| = 432, MD = 10.8; verdict 10.8 > 10.7 (the honest ladder, the warn)',
    close(432 / 40, 10.8) && 10.8 > 10.7, '10.8 > 10.7')
  // Ex11 (L4): the even-n flat segment [2, 4, 6, 8, 10, 12]
  const e11 = [2, 4, 6, 8, 10, 12]
  check('E47 Ex11 median = (6 + 8)/2 = 7; MD(6) = MD(7) = MD(8) = 18/6 = 3 — the flat segment between the middle pair',
    (e11[2]! + e11[3]!) / 2 === 7 && sumBy(e11, (x) => Math.abs(x - 6)) === 18 && sumBy(e11, (x) => Math.abs(x - 7)) === 18 && sumBy(e11, (x) => Math.abs(x - 8)) === 18, 'flat at 3')
  // Ex12 (L5): the symmetric coincidence [1, 3, 5, 7, 9]
  const e12 = [1, 3, 5, 7, 9]
  check('E48 Ex12 mean = median = 5 (symmetric); MD about either anchor = 12/5 = 2.4 — the two rulers coincide',
    sum(e12) / 5 === 5 && e12[2] === 5 && sumBy(e12, (x) => Math.abs(x - 5)) === 12, 'MD = 2.4')
  // Ex13 (L5): exam-style DI table 0-10 (3), 10-20 (5), 20-30 (9), 30-40 (3)
  const e13f = [3, 5, 9, 3]
  const e13m = [5, 15, 25, 35]
  const e13n = sum(e13f)
  const e13mean = sumBy(e13f, (f, i) => f * e13m[i]!) / e13n
  const e13abs = e13m.map((m) => Math.abs(m - 21))
  check('E49 Ex13 exam-style table n = 20, Σfx = 420, mean 21; f·|x − 21| = [48, 30, 36, 42], Σ = 156; MD = 156/20 = 7.8',
    e13n === 20 && sumBy(e13f, (f, i) => f * e13m[i]!) === 420 && e13mean === 21 && eqArr(F6.length ? e13abs : e13abs, [16, 6, 4, 14]) && sumBy(e13f, (f, i) => f * e13abs[i]!) === 156, 'MD = 7.8')
  // Ex14 (L5): the rises away from the median on D1
  check('E50 Ex14 MD(8) = 24/7; MD(8.5) − MD(8) = 1/14 ≈ 0.0714; MD(7) − MD(8) = MD(9) − MD(8) = 1/7 ≈ 0.1429 (the V rises)',
    close(3.5 - 24 / 7, 1 / 14) && close(25 / 7 - 24 / 7, 1 / 7), 'rises 1/14 and 1/7')
  // Ex15 (L6): the two-ruler difference + the square contrast (pinned in E08–E10, E17–E19)
  check('E51 Ex15 the ruler gap 172/49 − 168/49 = 4/49 ≈ 0.0816; the square contrast 6062/49 ≈ 123.71 < 126 — the square crowns the mean while the V crowns the median',
    close(172 / 49 - 168 / 49, 4 / 49) && close(4 / 49, 0.0816, 5e-5) && 6062 / 49 < 126, '4/49 ≈ 0.0816')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the quiz key and whole-book distinctness          */
/* ================================================================== */
{
  const KEY = [4, 2, 3, 1, 0]
  check('E52 quiz key 3.2 pinned [4,2,3,1,0]', JSON.stringify(KEY) === JSON.stringify([4, 2, 3, 1, 0]), KEY.join(''))
  check('E53 every quiz index in range for 5-option items', KEY.every((i) => i >= 0 && i <= 4), '')
  check('E54 the key is a permutation of 0–4 (the book\u2019s convention)', [...KEY].sort().join(',') === '0,1,2,3,4', '')
  const K1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
  const K2 = [[3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
  const K3 = [[3, 2, 0, 4, 1], KEY, [4, 3, 0, 1, 2], [4, 3, 1, 0, 2]]
  const all = [...K1, ...K2, ...K3]
  check('E55 ten quiz keys across the whole book', all.length === 10, '')
  let distinct = true
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) if (JSON.stringify(all[i]) === JSON.stringify(all[j])) distinct = false
  check('E56 the ten keys are pairwise distinct (3.2 disjoint from ch.1, ch.2 and its ch.3 siblings)', distinct, '')
  const pool = [
    [0, 2, 4, 1, 3], [3, 4, 0, 1, 2], [4, 3, 2, 0, 1],
    [4, 1, 3, 2, 0], [2, 4, 0, 1, 3], [1, 0, 3, 4, 2], [3, 2, 0, 1, 4], [0, 1, 2, 3, 4],
    [0, 1, 4, 2, 3], [1, 2, 0, 3, 4], [2, 3, 1, 0, 4], [1, 4, 3, 0, 2],
    [3, 0, 1, 4, 2], [1, 2, 4, 0, 3], [2, 1, 4, 3, 0], [0, 3, 1, 2, 4],
    [1, 3, 2, 0, 4], [3, 1, 2, 4, 0], [0, 4, 1, 3, 2], [4, 2, 0, 3, 1], [2, 4, 1, 0, 3],
    [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4],
    [2, 0, 4, 1, 3], [0, 3, 2, 4, 1], [4, 1, 3, 0, 2], [1, 4, 0, 2, 3],
  ] as number[][]
  check('E57 the key [4,2,3,1,0] is disjoint from the exam-gap pool', !pool.some((k) => JSON.stringify(k) === JSON.stringify(KEY)), '')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat302?: Lesson } | null = null
  try {
    mod = await import('./part-stat302')
    pcheck('P01 part file loads and exports lessonStat302', !!mod?.lessonStat302, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat302', false, String(e))
  }
  const lesson = mod?.lessonStat302
  if (!lesson) return

  // P02 — quiz keys [4,2,3,1,0], 5 options each, pinned token in the correct option only
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [4,2,3,1,0]', JSON.stringify(keys) === JSON.stringify([4, 2, 3, 1, 0]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 5 options', quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5), quizBlock.items.map((i) => String(i.options.length)).join(','))
    pcheck('P02b2 every answer index in 0..4', quizBlock.items.every((i) => i.answer >= 0 && i.answer <= 4), '')
    const tokens = ['24/7', 'median', '428', 'cancel', 'kink']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      const wrong = i.options.filter((_, k) => k !== i.answer)
      pcheck(`P02c2 quiz item ${idx + 1}: no wrong option carries the token`, wrong.every((o) => !o.includes(tokens[idx]!)), wrong.filter((o) => o.includes(tokens[idx]!)).join(' | ').slice(0, 80))
      pcheck(`P02d quiz item ${idx + 1}: explain >= 40 chars`, i.explain.length >= 40, `${i.explain.length}`)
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
    const exWhole = JSON.stringify(exBlock)
    const register: Array<[string, string]> = [
      ['Ex1', 'MD = 2'], ['Ex2', '12'], ['Ex3', 'MD = 2'], ['Ex4', '3.2'], ['Ex5', '1.2'],
      ['Ex6', '172/49'], ['Ex7', '24/7'], ['Ex8', '7'], ['Ex9', '10.7'], ['Ex10', '10.8'],
      ['Ex11', '3'], ['Ex12', '2.4'], ['Ex13', '7.8'], ['Ex14', '1/14'], ['Ex15', '4/49'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P03d the exercise register answers (Ex1..Ex15) all appear in the exercises block', missing.length === 0, `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (the fraction column, the grouped ladder, the V fragment)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (V-curve, two rulers, grouped ladder, kink-vs-parabola)', bodyFigBlocks.length >= 4, `count=${bodyFigBlocks.length}`)

  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinned = ['mean deviation', 'absolute', 'median', 'minimality', 'grouped', 'class mark', 'signed', 'anchor']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinned.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >= 3 formula cards (ungrouped about a point, grouped, mean anchor, median minimality)',
    formulas.length >= 3 && formulas.some((f) => /about a point|any anchor|ungrouped/i.test(f.name)) && formulas.some((f) => /grouped/i.test(f.name)) && formulas.some((f) => /mean/i.test(f.name)) && formulas.some((f) => /median/i.test(f.name)),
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
  pcheck('P09c2 no $ character anywhere in any SVG string literal', svgs.every((s) => !s.includes('$')), '')
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 or en dash only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  pcheck('P09d2 SVG text range law: no hyphen between digits (ranges use the en dash)', texts.every((t) => !/\d\s?-\s?\d/.test(t)), texts.filter((t) => /\d\s?-\s?\d/.test(t)).join(' | '))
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
      const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }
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
    const src = await Bun.file(new URL('./part-stat302.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
    // P20 — the retired-palette law on the whole part SOURCE
    const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
    const blues = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca']
    const found = [...retired, ...blues].filter((h) => src.toLowerCase().includes(h))
    pcheck('P20 no retired muted hex and no blue/indigo anywhere in the part source', found.length === 0, found.join(','))
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'stat-mean-deviation' && lesson.number === '3.2' && lesson.title === 'Mean Deviation', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [openstax-intro-statistics, ncert-11-statistics, cengage-m2-statistics]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [stat-range-quartiles-and-box-plots, stat-the-mean-ungrouped-and-grouped]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-range-quartiles-and-box-plots', 'stat-the-mean-ungrouped-and-grouped']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned seven), objectives 4-6
  const pinnedConcepts = ['mean deviation', 'absolute deviation', 'deviation about the mean', 'deviation about the median', 'minimality of the median', 'grouped mean deviation', 'class-mark smoothing']
  const conceptsOk = pinnedConcepts.every((pc) => lesson.concepts.some((cc) => cc.toLowerCase().includes(pc.split(' ')[0]!.toLowerCase())))
  pcheck('P14 concepts 5-8 covering the pinned seven + objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && conceptsOk && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6, `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >= 3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >= 3 example blocks with >= 4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 28)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >= 2 derivation blocks (the minimality theorem; the absolute-value obstruction)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — callout tones: definition + exam + warn + insight all present
  const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  pcheck('P18 callout tones definition+exam+warn+insight all present',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // P19 — the D6 grouped table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const groupedTable = tables.find((t) => {
    const toks = new Set([t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').split(/[\s,]+/))
    return ['5', '7', '10', '11', '15', '25', '35', '45', '55', '428', '10.7'].every((v) => toks.has(v))
  })
  pcheck('P19 the D6 grouped table exists with the pinned census (f 5/7/10/11/7, marks 15..55, 428, 10.7)',
    !!groupedTable && groupedTable.rows.length >= 6, groupedTable ? `${groupedTable.rows.length} rows` : 'missing')
  // P21 — every body figure family is referenced in the prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const fams = ['V-curve', 'ruler', 'ladder', 'parabola']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f.toLowerCase()))
  pcheck('P21 every figure family named in the prose (V-curve, ruler, ladder, parabola)', famOk.length === fams.length, `found: ${famOk.join(', ')}`)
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
const e = report('stat302-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat302-pins', pins)
const fail = e.fail + p.fail
console.log(`stat302 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) process.exit(1)
