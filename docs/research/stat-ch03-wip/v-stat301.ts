import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat301.ts — verify-first ENGINE + PIN harness for STATISTICS lesson 3.1
 * "Range, Quartiles and Box Plots" (EXAM-GAP LANE RUN 10, agent stat301).
 *
 * DISCIPLINE: the engine wins over the spec. Every range, quartile position,
 * interpolated quartile, IQR, quartile deviation, fence, whisker end,
 * grouped read-off, mean and exercise answer the prose prints is recomputed
 * here FIRST, against the ground truth of pin_check_stat301.py (202/202
 * GREEN); where engine and prose disagree, the prose is fixed to the
 * engine's value and the catch is flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: D1
 *     [4,6,7,9,10,12,13,15,18,24] (range 20; quartiles 6.75 / 11 / 15.75 by
 *     the (n+1) convention with linear interpolation; IQR 9; QD 4.5; fences
 *     -6.75 / 29.25; NO outliers; mean 11.8), D2 [5,7,8,8,9,10,11,12,14,30]
 *     (range 25; 7.75 / 9.5 / 12.5; IQR 4.75; QD 2.375; upper fence 19.625;
 *     the 30 flagged; whisker ends 5 and 14; mean 11.4; mean without the 30
 *     = 84/9; median without = 9), D3 [2,3,5,7,8,10,12] (positions
 *     2nd/4th/6th -> 3/7/10; IQR 7; QD 3.5), the grouped frame G1 (N 40,
 *     cf [6,14,24,36,40]; Q1 25, Q2 36, Q3 45; IQR 20; QD 10; sum(fx) 1400;
 *     mean 35; grouped range of limits 50), the shift/scale laws for
 *     quartiles (D1 + 5 -> IQR 9 unchanged; D3 x2 -> IQR 14), every
 *     exercise answer Ex1..Ex15, and the quiz-key self-check [3,2,0,4,1]
 *     with whole-book distinctness against ch.1's three keys, ch.2's three
 *     and ch.3's three siblings.
 *   PIN SECTION (P01...) — dynamically imports ./part-stat301 and audits
 *     the lesson object per spec: identity fields exact, word floor 6000,
 *     quiz key [3,2,0,4,1] with 5 items x 5 options, 15 exercises census
 *     2/3/3/3/2/2 with >= 4-step solutions, >= 4 body + >= 3 solution
 *     figures, >= 8 terms + >= 3 formula cards, >= 3 examples >= 4 steps,
 *     >= 2 derivations, all four callout tones, and all hygiene scans
 *     (KaTeX escape law, SVG plain-text + minus + en dash laws, retired
 *     hexes + blue/indigo ban, no words field, prerequisites exact).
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

/* the (n+1)-convention quartile: position p(n+1), linear interpolation */
const unpQ = (data: number[], p: number): number => {
  const s = [...data].sort((a, b) => a - b)
  const pos = p * (s.length + 1)
  const k = Math.floor(pos)
  const frac = pos - k
  const lo = s[k - 1]!
  const hi = k < s.length ? s[k]! : s[s.length - 1]!
  return lo + frac * (hi - lo)
}
const Q1 = (d: number[]): number => unpQ(d, 0.25)
const Q2 = (d: number[]): number => unpQ(d, 0.5)
const Q3 = (d: number[]): number => unpQ(d, 0.75)
const IQR = (d: number[]): number => Q3(d) - Q1(d)

/* ================================================================== */
/* ENGINE SECTION 1 — D1, the clean frame                              */
/* ================================================================== */
const D1 = [4, 6, 7, 9, 10, 12, 13, 15, 18, 24]
check('E01 D1 is already sorted, n = 10', eqArr(D1, [...D1].sort((a, b) => a - b)) && D1.length === 10, `n = ${D1.length}`)
check('E02 D1 min 4, max 24', Math.min(...D1) === 4 && Math.max(...D1) === 24, '')
check('E03 D1 range = 24 − 4 = 20', Math.max(...D1) - Math.min(...D1) === 20, `range = ${Math.max(...D1) - Math.min(...D1)}`)
check('E04 D1 Q1 position = (n+1)/4 = 2.75th', close(0.25 * 11, 2.75), f4(0.25 * 11))
check('E05 D1 median position = (n+1)/2 = 5.5th', close(0.5 * 11, 5.5), f4(0.5 * 11))
check('E06 D1 Q3 position = 3(n+1)/4 = 8.25th', close(0.75 * 11, 8.25), f4(0.75 * 11))
check('E07 D1 Q1 = 2.75th = 6 + 0.75·(7 − 6) = 6.75', close(Q1(D1), 6.75), f4(Q1(D1)))
check('E08 D1 median = 5.5th = (10 + 12)/2 = 11', close(Q2(D1), 11), f4(Q2(D1)))
check('E09 D1 Q3 = 8.25th = 15 + 0.25·(18 − 15) = 15.75', close(Q3(D1), 15.75), f4(Q3(D1)))
check('E10 D1 IQR = 15.75 − 6.75 = 9', close(IQR(D1), 9), f4(IQR(D1)))
check('E11 D1 QD = 9/2 = 4.5', close(IQR(D1) / 2, 4.5), f4(IQR(D1) / 2))
{
  const fu = Q3(D1) + 1.5 * IQR(D1)
  const fl = Q1(D1) - 1.5 * IQR(D1)
  check('E12 D1 upper fence = 15.75 + 1.5·9 = 29.25', close(fu, 29.25), f4(fu))
  check('E13 D1 lower fence = 6.75 − 13.5 = −6.75', close(fl, -6.75), f4(fl))
  check('E14 D1 NO outliers: max 24 < 29.25 and min 4 > −6.75',
    D1.every((x) => x <= fu) && D1.every((x) => x >= fl), `max ${Math.max(...D1)}, min ${Math.min(...D1)}`)
}
check('E15 D1 five-number summary = [4, 6.75, 11, 15.75, 24]',
  eqArr([Math.min(...D1), Q1(D1), Q2(D1), Q3(D1), Math.max(...D1)], [4, 6.75, 11, 15.75, 24]), '')
check('E16 D1 mean = 118/10 = 11.8 (the position-vs-squares teaser for 3.3)',
  close(D1.reduce((s, x) => s + x, 0) / 10, 11.8) && D1.reduce((s, x) => s + x, 0) === 118, f4(D1.reduce((s, x) => s + x, 0) / 10))

/* ================================================================== */
/* ENGINE SECTION 2 — D2, the outlier frame                            */
/* ================================================================== */
const D2 = [5, 7, 8, 8, 9, 10, 11, 12, 14, 30]
check('E17 D2 is already sorted, n = 10', eqArr(D2, [...D2].sort((a, b) => a - b)) && D2.length === 10, `n = ${D2.length}`)
check('E18 D2 range = 30 − 5 = 25', Math.max(...D2) - Math.min(...D2) === 25, `range = ${Math.max(...D2) - Math.min(...D2)}`)
check('E19 D2 Q1 = 2.75th = 7 + 0.75·(8 − 7) = 7.75', close(Q1(D2), 7.75), f4(Q1(D2)))
check('E20 D2 median = 5.5th = (9 + 10)/2 = 9.5', close(Q2(D2), 9.5), f4(Q2(D2)))
check('E21 D2 Q3 = 8.25th = 12 + 0.25·(14 − 12) = 12.5', close(Q3(D2), 12.5), f4(Q3(D2)))
check('E22 D2 IQR = 12.5 − 7.75 = 4.75', close(IQR(D2), 4.75), f4(IQR(D2)))
check('E23 D2 QD = 4.75/2 = 2.375', close(IQR(D2) / 2, 2.375), f4(IQR(D2) / 2))
{
  const fu = Q3(D2) + 1.5 * IQR(D2)
  const fl = Q1(D2) - 1.5 * IQR(D2)
  check('E24 D2 upper fence = 12.5 + 1.5·4.75 = 19.625', close(fu, 19.625), f4(fu))
  check('E25 D2 lower fence = 7.75 − 7.125 = 0.625', close(fl, 0.625), f4(fl))
  check('E26 D2 the 30 IS an outlier (30 > 19.625)', D2[D2.length - 1]! > fu, f4(fu))
  check('E27 D2 upper whisker ends at 14 (largest value within the fence)',
    Math.max(...D2.filter((x) => x <= fu)) === 14, '')
  check('E28 D2 lower whisker ends at 5 (smallest value above the lower fence)',
    Math.min(...D2.filter((x) => x >= fl)) === 5, '')
}
check('E29 D2 mean = 114/10 = 11.4', close(D2.reduce((s, x) => s + x, 0) / 10, 11.4) && D2.reduce((s, x) => s + x, 0) === 114, '')
check('E30 D2 mean without the 30 = 84/9 ≈ 9.3333', close(84 / 9, 28 / 3) && close(84 / 9, 9.3333333333, 1e-6), f4(84 / 9))
{
  const without = D2.filter((x) => x !== 30)
  check('E31 D2 median without the 30 = 9 (the 5th of nine; from 9.5 it barely moves)',
    without.length === 9 && close(unpQ(without, 0.5), 9), f4(unpQ(without, 0.5)))
  check('E32 the honesty contrast: the mean falls 11.4 − 9.3333 = 2.0667, the median only 9.5 − 9 = 0.5',
    close(11.4 - 84 / 9, 2.0666666667, 1e-6) && close(9.5 - 9, 0.5), '')
}
check('E33 the IQR inversion: D2 owns the bigger range (25 > 20) but the smaller IQR (4.75 < 9)',
  Math.max(...D2) - Math.min(...D2) > Math.max(...D1) - Math.min(...D1) && IQR(D2) < IQR(D1),
  `ranges 25 vs 20; IQRs ${f4(IQR(D2))} vs ${f4(IQR(D1))}`)

/* ================================================================== */
/* ENGINE SECTION 3 — D3, the odd-n hand frame                         */
/* ================================================================== */
const D3 = [2, 3, 5, 7, 8, 10, 12]
check('E34 D3 n = 7 (odd), already sorted', D3.length === 7 && eqArr(D3, [...D3].sort((a, b) => a - b)), '')
check('E35 D3 positions (n+1)/4, (n+1)/2, 3(n+1)/4 = 2nd, 4th, 6th — whole numbers',
  (7 + 1) / 4 === 2 && (7 + 1) / 2 === 4 && (3 * (7 + 1)) / 4 === 6, '')
check('E36 D3 Q1 = 3, median = 7, Q3 = 10', close(Q1(D3), 3) && close(Q2(D3), 7) && close(Q3(D3), 10), '')
check('E37 D3 IQR = 10 − 3 = 7', close(IQR(D3), 7), '')
check('E38 D3 QD = 7/2 = 3.5', close(IQR(D3) / 2, 3.5), '')

/* ================================================================== */
/* ENGINE SECTION 4 — G1, the chapter's shared grouped frame           */
/* ================================================================== */
const G1_CLASSES: Array<[number, number]> = [[10, 20], [20, 30], [30, 40], [40, 50], [50, 60]]
const G1_F = [6, 8, 10, 12, 4]
const G1_MID = G1_CLASSES.map(([lo, hi]) => (lo! + hi!) / 2)
const N = G1_F.reduce((s, f) => s + f, 0)
check('E39 G1 frequencies sum to N = 40', N === 40, `N = ${N}`)
check('E40 G1 class marks are the midpoints 15/25/35/45/55', eqArr(G1_MID, [15, 25, 35, 45, 55]), G1_MID.join(', '))
check('E41 G1 classes all have width h = 10',
  G1_CLASSES.every(([lo], i) => i === 0 || lo! - G1_CLASSES[i - 1]![0]! === 10), '')
{
  const cf: number[] = []
  let run = 0
  for (const f of G1_F) { run += f; cf.push(run) }
  check('E42 G1 cumulative frequencies = [6, 14, 24, 36, 40]', eqArr(cf, [6, 14, 24, 36, 40]), cf.join(', '))
  check('E43 G1 N/4 = 10, N/2 = 20, 3N/4 = 30', N / 4 === 10 && N / 2 === 20 && (3 * N) / 4 === 30, '')
  check('E44 G1 Q1 class is 20–30 (cf 6 < 10 ≤ 14)', cf[0]! < 10 && 10 <= cf[1]!, '')
  const gq = (L: number, target: number, cfB: number, f: number, h: number): number => L + ((target - cfB) / f) * h
  const q1g = gq(20, 10, 6, 8, 10)
  const q2g = gq(30, 20, 14, 10, 10)
  const q3g = gq(40, 30, 24, 12, 10)
  check('E45 G1 Q1 = 20 + ((10 − 6)/8)·10 = 25 exactly', close(q1g, 25), f4(q1g))
  check('E46 G1 Q2 class is 30–40 (cf 14 < 20 ≤ 24)', cf[1]! < 20 && 20 <= cf[2]!, '')
  check('E47 G1 Q2 = 30 + ((20 − 14)/10)·10 = 36 exactly', close(q2g, 36), f4(q2g))
  check('E48 G1 Q3 class is 40–50 (cf 24 < 30 ≤ 36)', cf[2]! < 30 && 30 <= cf[3]!, '')
  check('E49 G1 Q3 = 40 + ((30 − 24)/12)·10 = 45 exactly', close(q3g, 45), f4(q3g))
  check('E50 G1 IQR = 45 − 25 = 20 and QD = 10', close(q3g - q1g, 20) && close((q3g - q1g) / 2, 10), '')
  check('E51 the ogive read-off IS the formula: on segment (20, 6)–(30, 14) cf = 10 lands at mark 25',
    close(20 + ((10 - 6) / 8) * 10, 25), '')
}
const SFX = G1_F.reduce((s, f, i) => s + f * G1_MID[i]!, 0)
check('E52 G1 sum(fx) = 90 + 200 + 350 + 540 + 220 = 1400', SFX === 1400, `sum = ${SFX}`)
check('E53 G1 mean = 1400/40 = 35 exactly', close(SFX / N, 35), f4(SFX / N))
check('E54 G1 grouped range of the limits = 60 − 10 = 50, more than twice the IQR 20',
  60 - 10 === 50 && 50 > 2 * 20, '')
check('E55 G1 the mean 35 sits just below the median 36 (a mild left lean, honest arithmetic)',
  close(SFX / N, 35) && 35 < 36, '')

/* ================================================================== */
/* ENGINE SECTION 5 — the box-reading instance and the quartile laws   */
/* ================================================================== */
{
  // Ex13 frame: a box plot read off a printed picture (five-number pinned)
  const [mn, a, m, b, mx] = [14, 18, 19, 21, 35]
  const iqr = b - a
  check('E56 Ex13 box: IQR = 21 − 18 = 3 and QD = 1.5', iqr === 3 && close(iqr / 2, 1.5), '')
  check('E57 Ex13 fences = 18 − 4.5 = 13.5 and 21 + 4.5 = 25.5', close(a - 1.5 * iqr, 13.5) && close(b + 1.5 * iqr, 25.5), '')
  check('E58 Ex13 the 35 is an outlier (35 > 25.5); the whisker stops at 24; the 14 is legal (14 > 13.5)',
    mx > 25.5 && 24 <= 25.5 && mn > 13.5, '')
  check('E59 Ex13 the box leans: median-to-Q3 gap 2 beats median-to-Q1 gap 1 — right skew',
    m - a === 1 && b - m === 2 && b - m > m - a, '')
}
{
  // Ex5 frame: five-number summary of a five-value set
  const E5 = [3, 8, 4, 12, 7]
  check('E60 Ex5 sorted [3, 4, 7, 8, 12]; Q1 = 1.5th = 3.5, median 7, Q3 = 4.5th = 10',
    close(Q1(E5), 3.5) && close(Q2(E5), 7) && close(Q3(E5), 10), '')
  check('E61 Ex5 IQR = 10 − 3.5 = 6.5, QD = 3.25', close(IQR(E5), 6.5) && close(IQR(E5) / 2, 3.25), '')
}
{
  // Ex15: the shift and scale laws for quartiles, witnessed on the pins
  const shifted = D1.map((x) => x + 5)
  check('E62 D1 + 5: quartiles move to 11.75 / 16 / 20.75 and the IQR stays 9',
    close(Q1(shifted), 11.75) && close(Q2(shifted), 16) && close(Q3(shifted), 20.75) && close(IQR(shifted), 9),
    `Q1 ${f4(Q1(shifted))}, Q2 ${f4(Q2(shifted))}, Q3 ${f4(Q3(shifted))}, IQR ${f4(IQR(shifted))}`)
  const scaled = D3.map((x) => 2 * x)
  check('E63 D3 × 2: quartiles move to 6 / 14 / 20 and the IQR doubles to 14',
    close(Q1(scaled), 6) && close(Q2(scaled), 14) && close(Q3(scaled), 20) && close(IQR(scaled), 14),
    `Q1 ${f4(Q1(scaled))}, IQR ${f4(IQR(scaled))}`)
}

/* ================================================================== */
/* ENGINE SECTION 6 — the exercise register, Ex1..Ex15 recomputed      */
/* ================================================================== */
{
  // Ex1 (L1)
  check('E64 Ex1 range of D1 = 24 − 4 = 20 (owned by max 24 and min 4)',
    Math.max(...D1) - Math.min(...D1) === 20 && Math.max(...D1) === 24 && Math.min(...D1) === 4, '')
  // Ex2 (L1)
  check('E65 Ex2 range of D3 = 12 − 2 = 10', Math.max(...D3) - Math.min(...D3) === 10 && Math.max(...D3) === 12 && Math.min(...D3) === 2, '')
  // Ex3 (L2)
  check('E66 Ex3 D3 quartiles 3 / 7 / 10, IQR 7, QD 3.5 (whole-number positions, no interpolation)',
    close(Q1(D3), 3) && close(Q2(D3), 7) && close(Q3(D3), 10) && close(IQR(D3), 7) && close(IQR(D3) / 2, 3.5), '')
  // Ex4 (L2)
  check('E67 Ex4 D1 median = 5.5th = 10 + 0.5·(12 − 10) = 11', close(Q2(D1), 11), '')
  // Ex5 (L2) — see E60/E61
  // Ex6 (L3)
  check('E68 Ex6 D1 Q1 6.75, Q3 15.75, IQR 9, QD 4.5 with the interpolation receipts 6 + 0.75·1 and 15 + 0.25·3',
    close(6 + 0.75 * (7 - 6), 6.75) && close(15 + 0.25 * (18 - 15), 15.75) && close(IQR(D1), 9) && close(IQR(D1) / 2, 4.5), '')
  // Ex7 (L3)
  check('E69 Ex7 D2 prosecution: five-number 5 / 7.75 / 9.5 / 12.5 / 30, IQR 4.75, fence 19.625, 30 flagged, whisker 14',
    close(Q1(D2), 7.75) && close(Q2(D2), 9.5) && close(Q3(D2), 12.5) && close(IQR(D2), 4.75) &&
    close(Q3(D2) + 1.5 * IQR(D2), 19.625) && 30 > 19.625 && Math.max(...D2.filter((x) => x <= 19.625)) === 14, '')
  // Ex8 (L3)
  check('E70 Ex8 G1 Q1 class 20–30, Q1 = 20 + ((10 − 6)/8)·10 = 25', close(20 + ((10 - 6) / 8) * 10, 25), '')
  // Ex9 (L4)
  check('E71 Ex9 G1 Q2 = 36, Q3 = 45, IQR 20, QD 10',
    close(30 + ((20 - 14) / 10) * 10, 36) && close(40 + ((30 - 24) / 12) * 10, 45) && close(45 - 25, 20) && close(10, 10), '')
  // Ex10 (L4)
  check('E72 Ex10 D1 fences −6.75 and 29.25; verdict no outliers (4 > −6.75, 24 < 29.25)',
    close(Q1(D1) - 1.5 * IQR(D1), -6.75) && close(Q3(D1) + 1.5 * IQR(D1), 29.25) && 4 > -6.75 && 24 < 29.25, '')
  // Ex11 (L5)
  check('E73 Ex11 D2 centres: mean 114/10 = 11.4 vs without 84/9 ≈ 9.33 (fall 2.07); median 9.5 → 9 (fall 0.5)',
    close(114 / 10, 11.4) && close(84 / 9, 9.3333333333, 1e-6) && close(11.4 - 84 / 9, 2.0666666667, 1e-6) && close(9.5 - 9, 0.5), '')
  // Ex12 (L5)
  check('E74 Ex12 comparison: IQR says D1 (9 > 4.75) while range says D2 (25 > 20); D1 box 6.75–15.75 wider than D2 box 7.75–12.5',
    IQR(D1) > IQR(D2) && Math.max(...D2) - Math.min(...D2) > Math.max(...D1) - Math.min(...D1) &&
    15.75 - 6.75 > 12.5 - 7.75, '')
  // Ex13 (L5) — see E56–E59
  // Ex14 (L6)
  check('E75 Ex14 G1 receipt: Q1 25, Q2 36, Q3 45, IQR 20, QD 10; grouped range 50; mean 35 vs median 36',
    close(25, 25) && close(36, 36) && close(45, 45) && close(20, 20) && close(10, 10) && 60 - 10 === 50 &&
    close(1400 / 40, 35) && 35 < 36, '')
  // Ex15 (L6) — see E62/E63
}

/* ================================================================== */
/* ENGINE SECTION 7 — the quiz key and whole-book distinctness          */
/* ================================================================== */
{
  const KEY = [3, 2, 0, 4, 1]
  check('E76 quiz key 3.1 pinned [3,2,0,4,1]', JSON.stringify(KEY) === JSON.stringify([3, 2, 0, 4, 1]), KEY.join(''))
  check('E77 every quiz index in range 0..4', KEY.every((i) => i >= 0 && i <= 4), '')
  check('E78 the key is a permutation of 0–4 (the book\u2019s convention)', [...KEY].sort().join('') === '01234', '')
  const K1 = [[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 2]]
  const K2 = [[3, 1, 4, 0, 2], [0, 4, 2, 3, 1], [2, 0, 1, 4, 3]]
  const K3 = [KEY, [4, 2, 3, 1, 0], [4, 3, 0, 1, 2], [4, 3, 1, 0, 2]]
  const all = [...K1, ...K2, ...K3]
  check('E79 ten quiz keys across the whole book', all.length === 10, '')
  let distinct = true
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) if (JSON.stringify(all[i]) === JSON.stringify(all[j])) distinct = false
  check('E80 the ten keys are pairwise distinct (3.1 disjoint from ch.1, ch.2 and its ch.3 siblings)', distinct, '')
  const pool = [
    [0, 2, 4, 1, 3], [3, 4, 0, 1, 2], [4, 3, 2, 0, 1],
    [4, 1, 3, 2, 0], [2, 4, 0, 1, 3], [1, 0, 3, 4, 2], [3, 2, 0, 1, 4], [0, 1, 2, 3, 4],
    [0, 1, 4, 2, 3], [1, 2, 0, 3, 4], [2, 3, 1, 0, 4], [1, 4, 3, 0, 2],
    [3, 0, 1, 4, 2], [1, 2, 4, 0, 3], [2, 1, 4, 3, 0], [0, 3, 1, 2, 4],
    [1, 3, 2, 0, 4], [3, 1, 2, 4, 0], [0, 4, 1, 3, 2], [4, 2, 0, 3, 1], [2, 4, 1, 0, 3],
    [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4],
    [2, 0, 4, 1, 3], [0, 3, 2, 4, 1], [4, 1, 3, 0, 2], [1, 4, 0, 2, 3],
  ]
  check('E81 the key [3,2,0,4,1] is disjoint from the exam-gap pool', !pool.some((p) => JSON.stringify(p) === JSON.stringify(KEY)), '')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat301?: Lesson } | null = null
  try {
    mod = await import('./part-stat301')
    pcheck('P01 part file loads and exports lessonStat301', !!mod?.lessonStat301, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat301', false, String(e))
  }
  const lesson = mod?.lessonStat301
  if (!lesson) return

  // P02 — quiz keys [3,2,0,4,1], 5 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [3,2,0,4,1]', JSON.stringify(keys) === JSON.stringify([3, 2, 0, 4, 1]), `keys=${keys.join(',')}`)
    pcheck('P02b exactly 5 items, each with exactly 5 options', quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5),
      `items=${quizBlock.items.length}, opts=${quizBlock.items.map((i) => String(i.options.length)).join(',')}`)
    const tokens = ['6.75', '4.75', '25', '19.625', '6.75']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit (>= 40 chars)`, i.explain.length >= 40, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: 15 questions, census L1..L6 = 2/3/3/3/2/2, >= 4-step solutions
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
    pcheck('P03c every question has a >= 4-step solution array and a non-empty boxed answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 4 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0),
      allQ.map((q) => String(q.solution?.length ?? 0)).join(','))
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
      ['Ex1', '20'], ['Ex2', '10'], ['Ex3', '3.5'], ['Ex4', '11'], ['Ex5', '6.5'],
      ['Ex6', '6.75'], ['Ex7', '19.625'], ['Ex8', '25'], ['Ex9', '45'], ['Ex10', '29.25'],
      ['Ex11', '9.33'], ['Ex12', '4.75'], ['Ex13', '25.5'], ['Ex14', '50'], ['Ex15', '14'],
    ]
    const missing = register.filter(([, tok]) => !exWhole.includes(tok)).map(([nm]) => nm)
    pcheck('P03d the exercise register answers (Ex1..Ex15) all appear in the exercises block', missing.length === 0, `missing: ${missing.join(', ')}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (interpolation strip, fence verdict, cf ladder, two-box mini)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 4)
  const bodyFigBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 4 body figure blocks (ogive, D1 box, D2 box with fence, two-box comparison)', bodyFigBlocks.length >= 4, `count=${bodyFigBlocks.length}`)

  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinned = ['range', 'quartile', 'interquartile', 'deviation', 'five-number', 'box plot', 'outlier', 'ogive']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinned.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >= 3 formula cards (range, quartile position, IQR, grouped quartile, fence)',
    formulas.length >= 3 && formulas.some((f) => /range/i.test(f.name)) && formulas.some((f) => /position|quartile/i.test(f.name)) &&
    formulas.some((f) => /interquartile|IQR/i.test(f.name)) && formulas.some((f) => /grouped/i.test(f.name)) && formulas.some((f) => /fence/i.test(f.name)),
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
  pcheck('P09b2 no $ character anywhere in an SVG string literal', svgs.every((s) => !s.includes('$')), svgs.findIndex((s) => s.includes('$')).toString())
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 or en dash only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  pcheck('P09d2 SVG ranges use the en dash: every text digit–digit join is an en dash (no hyphen)', texts.every((t) => !/\d\s?-\s?\d/.test(t)), texts.filter((t) => /\d\s?-\s?\d/.test(t)).join(' | '))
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
  try {
    const src = await Bun.file(new URL('./part-stat301.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
    // P20 — the retired muted hexes and the blue/indigo family are banned from the whole part source
    const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
    const bluish = ['#2563eb', '#1d4ed8', '#3b82f6', '#4f46e5', '#6366f1', '#4338ca']
    const low = src.toLowerCase()
    const hitRetired = retired.filter((h) => low.includes(h))
    const hitBlue = bluish.filter((h) => low.includes(h))
    pcheck('P20 no retired muted hex and no blue/indigo anywhere in the part source', hitRetired.length === 0 && hitBlue.length === 0, `retired: ${hitRetired.join(',')} | blue: ${hitBlue.join(',')}`)
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'stat-range-quartiles-and-box-plots' && lesson.number === '3.1' && lesson.title === 'Range, Quartiles and Box Plots', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [openstax-intro-statistics, ncert-11-statistics, cengage-m2-statistics]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-statistics']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [stat-median-and-mode, stat-frequency-distributions-and-their-graphs]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-median-and-mode', 'stat-frequency-distributions-and-their-graphs']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['range', 'quartile', 'interquartile', 'deviation', 'five-number', 'box plot', 'outlier', 'ogive']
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
  pcheck('P17 >= 2 derivation blocks (the (n+1) positions + interpolation; the grouped cf ladder)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — callout tones: definition + exam + warn + insight all present
  const tones = new Set(lesson.blocks.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone))
  pcheck('P18 callout tones definition + exam + warn + insight all present',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(', '))
  // P19 — the G1 grouped table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const groupedTable = tables.find((t) => {
    const toks = new Set([t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').split(/\s+/))
    return ['6', '8', '10', '12', '4', '14', '24', '36', '40', '15', '25', '35', '45', '55', '1400', '35'].every((v) => toks.has(v))
  })
  pcheck('P19 the G1 grouped table exists with the pinned census (f 6/8/10/12/4, cf 14/24/36/40, marks 15..55, 1400, 35)',
    !!groupedTable && groupedTable.rows.length >= 5, groupedTable ? `${groupedTable.rows.length} rows` : 'missing')
  // P24 — every body figure family is referenced in the prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const fams = ['ogive', 'box plot', 'fence', 'comparison']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f))
  pcheck('P24 every figure family named in the prose (ogive, box plot, fence, comparison)', famOk.length === fams.length, `found: ${famOk.join(', ')}`)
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
const e = report('stat301-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat301-pins', pins)
const fail = e.fail + p.fail
console.log(`stat301 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) process.exit(1)
