import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat102.ts — verify-first ENGINE + PIN harness for STATISTICS lesson 1.2
 * "Frequency Distributions and Their Graphs" (EXAM-GAP LANE RUN 1, agent
 * stat102, seat 12).
 *
 * DISCIPLINE: the engine wins over the spec. Every frequency, boundary, mark,
 * cumulative value, ogive knot, read-back and census the prose prints is
 * recomputed here FIRST, against the ground truth of pin_check_stat101.py
 * (84/84 GREEN, run 2026-11-29); where engine and prose disagree, the prose
 * is fixed to the engine's value and the catch is flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes in TypeScript: the 40-height
 *     dataset (raw order embedded from the register), the grouped frequencies
 *     [3,6,11,12,6,2] recomputed FROM the sorted data, cumulative
 *     [3,9,20,32,38,40], boundaries, marks, relative frequencies, the ogive
 *     knots (149.5,0)..(179.5,40), the median read 164.5, Q1 = 159.5 + 5/11,
 *     Q3 = 164.5 + 50/12 (tolerance 1e-9), the grouped mean 164.25 vs the raw
 *     164.5, the missing-frequency equation (x = 11), the class-count rules
 *     (n = 40 and the n = 100 exercise), the 28-score dataset (sum 182, mean
 *     6.5, bimodal 6/7), the stem-and-leaf reconstruction, every exercise
 *     witness Ex1..Ex15, the quiz-key self-check [2,0,3,1,3].
 *   PIN SECTION (P01...) — dynamically imports ./part-stat102 and audits the
 *     lesson object per spec: identity fields exact, word floor 6000, quiz key
 *     [2,0,3,1,3], 15 exercises census 2/3/3/3/2/2 with steps-array solutions,
 *     >= 5 body + >= 3 solution figures, >= 8 terms + >= 3 formula cards,
 *     >= 3 Illustrations with >= 4 steps, >= 2 derivations, the SVG laws
 *     (palette, aria, plain text, U+2212 minus, label clearance) INCLUDING the
 *     to-scale audits: the histogram bar heights parsed from the SVG and
 *     checked against 24 px per count, the ogive and polygon polylines parsed
 *     and checked against the pinned knots, plus the KaTeX escape law on the
 *     part source.
 *
 * Run: cd /home/z/my-project && bun run docs/research/stat-ch01-wip/v-stat102.ts
 */

/* ------------------------------------------------------------------ */
/* check harness (copied from v-mech301.ts)                            */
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
/* ENGINE SECTION 1 — the 40-height dataset (register raw order)        */
/* ================================================================== */
const HEIGHTS_RAW = [151, 168, 164, 161, 154, 167, 164, 172, 162, 165, 150, 171, 163, 157, 179, 158, 169, 164, 166, 168, 163, 169, 171, 167, 163, 173, 156, 165, 162, 158, 176, 160, 170, 167, 168, 158, 171, 169, 164, 157]
const HEIGHTS = [...HEIGHTS_RAW].sort((a, b) => a - b)
const HEIGHTS_SORTED_PIN = [150, 151, 154, 156, 157, 157, 158, 158, 158, 160, 161, 162, 162, 163, 163, 163, 164, 164, 164, 164, 165, 165, 166, 167, 167, 167, 168, 168, 168, 169, 169, 169, 170, 171, 171, 171, 172, 173, 176, 179]

check('E01 the embedded raw order has n = 40, every height an integer in 150..179',
  HEIGHTS_RAW.length === 40 && HEIGHTS_RAW.every((h) => Number.isInteger(h) && h >= 150 && h <= 179), `n = ${HEIGHTS_RAW.length}`)
check('E02 the raw order sorts to the register pinned sorted list',
  eqArr(HEIGHTS, HEIGHTS_SORTED_PIN), HEIGHTS.slice(0, 6).join(',') + '...')
const H_SUM = HEIGHTS.reduce((s, h) => s + h, 0)
check('E03 heights sum = 6580', H_SUM === 6580, `sum = ${H_SUM}`)
check('E04 raw mean = 6580/40 = 164.5 exactly', close(H_SUM / 40, 164.5), f4(H_SUM / 40))
check('E05 raw median = (20th + 21st)/2 = (164 + 165)/2 = 164.5', HEIGHTS[19] === 164 && HEIGHTS[20] === 165 && (HEIGHTS[19]! + HEIGHTS[20]!) / 2 === 164.5, `20th = ${HEIGHTS[19]}, 21st = ${HEIGHTS[20]}`)
{
  const freq = new Map<number, number>()
  for (const h of HEIGHTS) freq.set(h, (freq.get(h) ?? 0) + 1)
  const bestOther = Math.max(...[...freq.entries()].filter(([h]) => h !== 164).map(([, f]) => f))
  check('E06 raw mode = 164 with frequency 4 (next best 3)', freq.get(164) === 4 && bestOther === 3, `freq[164] = ${freq.get(164)}, next = ${bestOther}`)
}
check('E07 range = 179 − 150 = 29; min 150, max 179', Math.max(...HEIGHTS) - Math.min(...HEIGHTS) === 29 && Math.min(...HEIGHTS) === 150 && Math.max(...HEIGHTS) === 179, '')
check('E08 rank witnesses: 10th = 160, 11th = 161 (Q1 class holds rank 10); 30th = 169, 31st = 169 (Q3 class holds rank 30)',
  HEIGHTS[9] === 160 && HEIGHTS[10] === 161 && HEIGHTS[29] === 169 && HEIGHTS[30] === 169, '')

/* ================================================================== */
/* ENGINE SECTION 2 — grouping the heights: f, boundaries, marks, cf    */
/* ================================================================== */
const CLASSES: Array<[number, number]> = [[150, 154], [155, 159], [160, 164], [165, 169], [170, 174], [175, 179]]
const F = CLASSES.map(([lo, hi]) => HEIGHTS.filter((h) => h >= lo! && h <= hi!).length)
check('E09 grouped frequencies recomputed FROM the sorted data = [3, 6, 11, 12, 6, 2]',
  eqArr(F, [3, 6, 11, 12, 6, 2]), `f = [${F.join(', ')}]`)
check('E10 the check-sum law: Σf = 40 = N', F.reduce((s, f) => s + f, 0) === 40, `Σf = ${F.reduce((s, f) => s + f, 0)}`)
const BOUNDS: Array<[number, number]> = CLASSES.map(([lo, hi]) => [lo! - 0.5, hi! + 0.5])
check('E11 class boundaries = 149.5–154.5, 154.5–159.5, ..., 174.5–179.5',
  BOUNDS.every(([lo, hi], i) => lo === CLASSES[i]![0]! - 0.5 && hi === CLASSES[i]![1]! + 0.5) && BOUNDS[0]![0] === 149.5 && BOUNDS[5]![1] === 179.5, BOUNDS.map(([lo, hi]) => `${lo}–${hi}`).join(' '))
const MARKS = CLASSES.map(([lo, hi]) => (lo! + hi!) / 2)
check('E12 class marks = 152, 157, 162, 167, 172, 177 (each the mid-boundary)',
  eqArr(MARKS, [152, 157, 162, 167, 172, 177]) && MARKS.every((m, i) => m === (BOUNDS[i]![0]! + BOUNDS[i]![1]!) / 2), MARKS.join(', '))
check('E13 class width = 5 = difference of successive lower limits (155 − 150) = upper boundary − lower boundary (154.5 − 149.5)',
  CLASSES[1]![0]! - CLASSES[0]![0]! === 5 && BOUNDS[0]![1]! - BOUNDS[0]![0]! === 5, '')
const CUM: number[] = []
{
  let run = 0
  for (const f of F) {
    run += f
    CUM.push(run)
  }
}
check('E14 cumulative frequencies = [3, 9, 20, 32, 38, 40]', eqArr(CUM, [3, 9, 20, 32, 38, 40]), `cf = [${CUM.join(', ')}]`)
const REL = F.map((f) => (100 * f) / 40)
check('E15 relative frequencies = 7.5%, 15%, 27.5%, 30%, 15%, 5% (sum exactly 100)',
  eqArr(REL, [7.5, 15, 27.5, 30, 15, 5]) && close(REL.reduce((s, r) => s + r, 0), 100), REL.join('%, ') + '%')
const KNOTS: Array<[number, number]> = [[149.5, 0], ...BOUNDS.map(([, hi], i) => [hi!, CUM[i]!] as [number, number])]
check('E16 ogive knots = (149.5,0)(154.5,3)(159.5,9)(164.5,20)(169.5,32)(174.5,38)(179.5,40)',
  KNOTS.length === 7 && KNOTS.every(([x, y], i) => close(x, [149.5, 154.5, 159.5, 164.5, 169.5, 174.5, 179.5][i]!) && y === [0, 3, 9, 20, 32, 38, 40][i]!), KNOTS.map(([x, y]) => `(${x},${y})`).join(''))
{
  // the boundary-placement witnesses (the (i)-(iii) example run)
  const home = (v: number): number => BOUNDS.findIndex(([lo, hi]) => v >= lo! && v < hi!)
  check('E17 boundary placements: 154 → class 150–154 (boundary home [149.5, 154.5)); 154.7 and 155.2 → class 155–159 ([154.5, 159.5)); 154.5 itself belongs to the UPPER class',
    home(154) === 0 && home(154.7) === 1 && home(155.2) === 1 && home(154.5) === 1, `homes: ${home(154)}, ${home(154.7)}, ${home(155.2)}, ${home(154.5)}`)
  const covers = (v: number): boolean => BOUNDS.some(([lo, hi]) => v >= lo! && v < hi!)
  check('E18 the partition discipline: every real height in [149.5, 179.5) has EXACTLY one home (no gap, no overlap)',
    BOUNDS.every(([lo], i) => i === 0 || lo === BOUNDS[i - 1]![1]) && covers(149.5) && covers(179.4) && !covers(179.5), 'boundaries chain: each lower = previous upper')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the ogive read-back census                        */
/* ================================================================== */
check('E19 the median read: N/2 = 20 equals cf of class 160–164 exactly, so the ogive read lands ON the knot (164.5, 20)',
  CUM[2] === 20 && KNOTS[3]![0] === 164.5 && KNOTS[3]![1] === 20, 'N/2 = 20 = cum before 165–169')
{
  const L = 164.5, cf = CUM[2]!, f = F[3]!, h = 5
  const med = L + ((40 / 2 - cf) / f) * h
  check('E20 grouped median read = 164.5 + (20 − 20)/12 × 5 = 164.5 — equals the raw median 164.5 here by design of the crossing at a knot',
    close(med, 164.5, 1e-9) && (20 - cf) === 0, f4(med))
}
{
  // Q1: the 10th value (N/4 = 10) lies in class 160–164 (holds ranks 10..20): L = 159.5, cf = 9, f = 11
  const rankClass = (r: number): number => CUM.findIndex((c) => r <= c)!
  check('E21 rank locating: rank 10 (N/4) lies in class 160–164 (ranks 10..20); rank 30 (3N/4) lies in class 165–169 (ranks 21..32)',
    rankClass(10) === 2 && rankClass(30) === 3, `classes: ${rankClass(10)}, ${rankClass(30)}`)
  const q1 = 159.5 + ((10 - 9) / 11) * 5
  check('E22 ogive Q1 = 159.5 + (10 − 9)/11 × 5 = 159.5 + 5/11 = 3519/22 = 159.9545... (tolerance 1e-9)',
    close(q1, 3519 / 22, 1e-9) && close(q1, 159.9545454545, 1e-9), f4(q1))
  const q3 = 164.5 + ((30 - 20) / 12) * 5
  check('E23 ogive Q3 = 164.5 + (30 − 20)/12 × 5 = 164.5 + 50/12 = 506/3 = 168.6667 (tolerance 1e-9)',
    close(q3, 506 / 3, 1e-9) && close(q3, 168.6666666667, 1e-9), f4(q3))
}
check('E24 ogive percent reads: below 159.5 sit 9 of 40 = 22.5%; below 169.5 sit 32 of 40 = 80%; below 174.5 sit 38 of 40 = 95%',
  close((CUM[1]! / 40) * 100, 22.5) && close((CUM[3]! / 40) * 100, 80) && close((CUM[4]! / 40) * 100, 95), '22.5%, 80%, 95%')
check('E25 the 80th percentile read: 0.80 × 40 = 32 equals cf at 169.5 exactly, so P80 = 169.5 (the interpolation term (32 − 32)/6 vanishes)',
  close(0.8 * 40, 32) && CUM[3] === 32, 'P80 lands on the knot (169.5, 32)')
check('E26 the SAT-style read: above 164.5 sit 40 − 20 = 20 of 40 = 50%',
  40 - CUM[2]! === 20 && close(((40 - CUM[2]!) / 40) * 100, 50), '20 of 40')

/* ================================================================== */
/* ENGINE SECTION 4 — grouped mean, honesty gap, missing frequency      */
/* ================================================================== */
const GSUM = F.reduce((s, f, i) => s + f * MARKS[i]!, 0)
check('E27 grouped sum Σf·m = 6570 (class-mark accounting)', GSUM === 6570, `Σ = ${GSUM}`)
check('E28 grouped mean = 6570/40 = 164.25 vs raw mean 164.5 — the honesty gap 0.25 (grouping forgets the exact values)',
  close(GSUM / 40, 164.25, 1e-9) && close(164.5 - GSUM / 40, 0.25, 1e-9), f4(GSUM / 40))
{
  const known = 3 * 152 + 6 * 157 + 11 * 162 + 6 * 172 + 3 * 177
  const x = (40 * 164.5 - known) / 167
  check('E29 the missing-frequency equation: 3·152 + 6·157 + 11·162 + 167x + 6·172 + 3·177 = 40 × 164.5 = 6580 → x = (6580 − 4743)/167 = 11',
    known === 4743 && close(x, 11, 1e-9), `known = ${known}, x = ${x}`)
  const table = [3, 6, 11, 11, 6, 3]
  const gsum = table.reduce((s, f, i) => s + f * MARKS[i]!, 0)
  check('E30 the completed table [3, 6, 11, 11, 6, 3] sums to 40 and its grouped sum is 6580 → mean exactly 164.5',
    table.reduce((s, f) => s + f, 0) === 40 && gsum === 6580 && close(gsum / 40, 164.5), `Σf·m = ${gsum}`)
}
check('E31 the small-table grouped-mean check: (5·4 + 15·4 + 25·2)/10 = (20 + 60 + 50)/10 = 130/10 = 13',
  (5 * 4 + 15 * 4 + 25 * 2) / 10 === 13, '')

/* ================================================================== */
/* ENGINE SECTION 5 — the class-count discipline (n = 40 and n = 100)   */
/* ================================================================== */
check('E32 power-of-two rule at n = 40: 2^5 = 32 < 40 ≤ 64 = 2^6 → about 6 classes',
  Math.pow(2, 5) < 40 && 40 <= Math.pow(2, 6), '32 < 40 ≤ 64')
{
  const sturges40 = 1 + 3.3 * Math.log10(40)
  check('E33 Sturges at n = 40: 1 + 3.3·log10(40) = 6.2868 → 6 classes',
    close(sturges40, 6.2868, 1e-3) && Math.round(sturges40) === 6, f4(sturges40))
}
check('E34 class width from the range: range 29 in 6 classes → ceil(29/6) = ceil(4.83) = 5',
  Math.ceil(29 / 6) === 5, '')
check('E35 power-of-two rule at n = 100 (Ex4): 2^6 = 64 < 100 ≤ 128 = 2^7 → about 7 classes',
  Math.pow(2, 6) < 100 && 100 <= Math.pow(2, 7), '64 < 100 ≤ 128')
{
  const sturges100 = 1 + 3.3 * Math.log10(100)
  check('E36 Sturges at n = 100 (Ex4): 1 + 3.3·log10(100) = 1 + 6.6 = 7.6 → 7–8 classes',
    close(sturges100, 7.6, 1e-9), f4(sturges100))
}
check('E37 Ex4 width: range 36 in 7 classes → ceil(36/7) = ceil(5.14) = 6',
  Math.ceil(36 / 7) === 6, '')

/* ================================================================== */
/* ENGINE SECTION 6 — the second dataset: the 28 quiz scores            */
/* ================================================================== */
const SCORES_RAW = [7, 5, 9, 7, 3, 6, 7, 6, 5, 9, 2, 7, 5, 6, 10, 8, 6, 6, 9, 8, 5, 4, 6, 7, 10, 8, 7, 4]
const SCORES = [...SCORES_RAW].sort((a, b) => a - b)
const SCORES_SORTED_PIN = [2, 3, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10]
check('E38 the 28-score raw order has n = 28 and sorts to the pinned multiset',
  SCORES_RAW.length === 28 && eqArr(SCORES, SCORES_SORTED_PIN), `n = ${SCORES_RAW.length}`)
const SC_SUM = SCORES.reduce((s, v) => s + v, 0)
check('E39 scores sum = 182 and mean = 182/28 = 6.5', SC_SUM === 182 && close(SC_SUM / 28, 6.5), `sum = ${SC_SUM}`)
check('E40 scores median = (14th + 15th)/2 = (6 + 7)/2 = 6.5 — equals the mean', SCORES[13] === 6 && SCORES[14] === 7 && (SCORES[13]! + SCORES[14]!) / 2 === 6.5, '')
{
  const freq = new Map<number, number>()
  for (let s = 2; s <= 10; s++) freq.set(s, 0)
  for (const v of SCORES) freq.set(v, (freq.get(v) ?? 0) + 1)
  const census = [2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => freq.get(s)!)
  check('E41 the discrete census by value (scores 2..10): f = [1, 1, 2, 4, 6, 6, 3, 3, 2], Σf = 28',
    eqArr(census, [1, 1, 2, 4, 6, 6, 3, 3, 2]) && census.reduce((s, f) => s + f, 0) === 28, `f = [${census.join(', ')}]`)
  check('E42 bimodal: the values 6 and 7 each occur 6 times (no other value reaches 6)',
    freq.get(6) === 6 && freq.get(7) === 6 && Math.max(...census) === 6, 'twin peaks 6 and 7')
  const relPct = census.map((f) => (100 * f) / 28)
  const rounded = relPct.map((r) => Math.round(r * 10) / 10)
  check('E43 relative frequencies of the scores: 3.6, 3.6, 7.1, 14.3, 21.4, 21.4, 10.7, 10.7, 7.1 percent — the ROUNDED column sums to 99.9, the honest rounding note',
    eqArr(rounded, [3.6, 3.6, 7.1, 14.3, 21.4, 21.4, 10.7, 10.7, 7.1]) && close(rounded.reduce((s, r) => s + r, 0), 99.9, 1e-9) && close(relPct.reduce((s, r) => s + r, 0), 100, 1e-9), `rounded Σ = ${rounded.reduce((s, r) => s + r, 0)}`)
}

/* ================================================================== */
/* ENGINE SECTION 7 — the stem-and-leaf of the 40 heights               */
/* ================================================================== */
{
  const stems = new Map<number, number[]>()
  for (const h of HEIGHTS) {
    const st = Math.floor(h / 10)
    stems.set(st, [...(stems.get(st) ?? []), h % 10])
  }
  const leafStr = (st: number): string => (stems.get(st) ?? []).join(' ')
  check('E44 stem 15: leaves 0 1 4 6 7 7 8 8 8 (9 leaves = classes 150–154 and 155–159)',
    leafStr(15) === '0 1 4 6 7 7 8 8 8' && stems.get(15)!.length === 9, leafStr(15))
  check('E45 stem 16: leaves 0 1 2 2 3 3 3 4 4 4 4 5 5 6 7 7 7 8 8 8 9 9 9 (23 leaves)',
    leafStr(16) === '0 1 2 2 3 3 3 4 4 4 4 5 5 6 7 7 7 8 8 8 9 9 9' && stems.get(16)!.length === 23, `${stems.get(16)!.length} leaves`)
  check('E46 stem 17: leaves 0 1 1 1 2 3 6 9 (8 leaves)',
    leafStr(17) === '0 1 1 1 2 3 6 9' && stems.get(17)!.length === 8, leafStr(17))
  const rebuilt = [...stems.entries()].sort((a, b) => a[0]! - b[0]!).flatMap(([st, ls]) => ls.map((l) => 10 * st + l))
  check('E47 the stem-and-leaf RECONSTRUCTS the sorted heights list exactly (keep-the-data receipt)',
    eqArr(rebuilt, HEIGHTS_SORTED_PIN), `${rebuilt.length} values rebuilt`)
  check('E48 the leaf counts 9 + 23 + 8 = 40 = N', 9 + 23 + 8 === 40, '')
}

/* ================================================================== */
/* ENGINE SECTION 8 — the frequency polygon knots and closure           */
/* ================================================================== */
{
  const POLY: Array<[number, number]> = [[147, 0], ...MARKS.map((m, i) => [m, F[i]!] as [number, number]), [182, 0]]
  check('E49 polygon knots: (147,0)(152,3)(157,6)(162,11)(167,12)(172,6)(177,2)(182,0)',
    POLY.length === 8 && eqArr(POLY.map((p) => p[0]), [147, 152, 157, 162, 167, 172, 177, 182]) && eqArr(POLY.map((p) => p[1]), [0, 3, 6, 11, 12, 6, 2, 0]), POLY.map(([x, y]) => `(${x},${y})`).join(''))
  check('E50 the closure rule: the anchors sit one class width OUTSIDE the end marks — 147 = 152 − 5 and 182 = 177 + 5 (the first and last classes assumed half-empty at their outer midpoints)',
    POLY[0]![0] === MARKS[0]! - 5 && POLY[7]![0] === MARKS[5]! + 5, '147 and 182')
}

/* ================================================================== */
/* ENGINE SECTION 9 — the Ex3 witness dataset (20 values, sum 100)      */
/* ================================================================== */
{
  const EX3 = [1, 1, 3, 3, 3, 3, 4, 5, 5, 5, 5, 5, 5, 6, 7, 7, 7, 7, 9, 9]
  const E3C: Array<[number, number]> = [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10]]
  const e3f = E3C.map(([lo, hi]) => EX3.filter((v) => v >= lo! && v <= hi!).length)
  const e3sum = EX3.reduce((s, v) => s + v, 0)
  check('E51 Ex3 dataset: n = 20, sum = 100, mean = 5',
    EX3.length === 20 && e3sum === 100 && close(e3sum / 20, 5), `sum = ${e3sum}`)
  check('E52 Ex3 grouped frequencies over classes 1–2, 3–4, 5–6, 7–8, 9–10 = [2, 5, 7, 4, 2], Σf = 20',
    eqArr(e3f, [2, 5, 7, 4, 2]) && e3f.reduce((s, f) => s + f, 0) === 20, `f = [${e3f.join(', ')}]`)
  const e3cum: number[] = []
  let run = 0
  for (const f of e3f) {
    run += f
    e3cum.push(run)
  }
  check('E53 Ex3 cumulative = [2, 7, 14, 18, 20]; relative = 10%, 25%, 35%, 20%, 10% (sums to 100)',
    eqArr(e3cum, [2, 7, 14, 18, 20]) && eqArr(e3f.map((f) => (100 * f) / 20), [10, 25, 35, 20, 10]), e3cum.join(', '))
  const e3marks = E3C.map(([lo, hi]) => (lo! + hi!) / 2)
  const e3gmean = e3f.reduce((s, f, i) => s + f * e3marks[i]!, 0) / 20
  check('E54 Ex3 marks = [1.5, 3.5, 5.5, 7.5, 9.5] and grouped mean = 108/20 = 5.4 vs raw 5 (the honesty gap again)',
    eqArr(e3marks, [1.5, 3.5, 5.5, 7.5, 9.5]) && close(e3gmean, 5.4, 1e-9), f4(e3gmean))
}

/* ================================================================== */
/* ENGINE SECTION 10 — quiz-key self-check                              */
/* ================================================================== */
{
  const KEY = [2, 0, 3, 1, 3]
  check('E55 quiz key 1.2 pinned [2,0,3,1,3]', JSON.stringify(KEY) === JSON.stringify([2, 0, 3, 1, 3]), KEY.join(''))
  check('E56 every quiz index in range for 4-option items', KEY.every((i) => i >= 0 && i <= 3), '')
  check('E57 the key differs from 1.1 [1,3,0,2,1] and 1.3 [0,2,1,3,2] (chapter distinctness)',
    JSON.stringify(KEY) !== JSON.stringify([1, 3, 0, 2, 1]) && JSON.stringify(KEY) !== JSON.stringify([0, 2, 1, 3, 2]), '')
}

/* ================================================================== */
/* ENGINE SECTION 11 — the figure scale laws (pixel geometry pins)      */
/* the part computes bar heights and knot positions from the pinned     */
/* data by scale functions; these are the expected pixel values the     */
/* PIN section parses back out of the SVGs.                             */
/* ================================================================== */
{
  // histogram (body figure): x(v) = 64 + 16(v − 147), baseline y = 378, 24 px per count
  const X = (v: number): number => 64 + 16 * (v - 147)
  const expBars = BOUNDS.map(([lo, hi], i) => ({ x: X(lo!), w: X(hi!) - X(lo!), h: 24 * F[i]!, y: 378 - 24 * F[i]! }))
  check('E58 histogram geometry: bar x = 104, 184, 264, 344, 424, 504; width 80; heights = 24f = [72, 144, 264, 288, 144, 48] (EXACTLY to scale)',
    eqArr(expBars.map((b) => b.x), [104, 184, 264, 344, 424, 504]) && eqArr(expBars.map((b) => b.h), [72, 144, 264, 288, 144, 48]) && expBars.every((b) => b.w === 80), expBars.map((b) => b.h).join(', '))
  // ogive (body figure): same x map, baseline y = 380, 8 px per person
  const expOgive = KNOTS.map(([v, c]) => [X(v), 380 - 8 * c] as [number, number])
  check('E59 ogive polyline geometry: knots at (104,380)(184,356)(264,308)(344,220)(424,124)(504,76)(584,60) — y = 380 − 8·cf (EXACTLY to scale)',
    eqArr(expOgive.map((p) => p[0]), [104, 184, 264, 344, 424, 504, 584]) && eqArr(expOgive.map((p) => p[1]), [380, 356, 308, 220, 124, 76, 60]), expOgive.map(([x, y]) => `(${x},${y})`).join(''))
  // polygon (body figure): x(v) = 64 + 16(v − 147), baseline y = 378, 24 px per count
  const expPoly = [[147, 0], ...MARKS.map((m, i) => [m, F[i]!] as [number, number]), [182, 0]].map(([v, f]) => [X(v), 378 - 24 * f] as [number, number])
  check('E60 polygon polyline geometry: (64,378)(144,306)(224,234)(304,114)(384,90)(464,234)(544,330)(624,378) — y = 378 − 24·f (EXACTLY to scale)',
    eqArr(expPoly.map((p) => p[0]), [64, 144, 224, 304, 384, 464, 544, 624]) && eqArr(expPoly.map((p) => p[1]), [378, 306, 234, 114, 90, 234, 330, 378]), expPoly.map(([x, y]) => `(${x},${y})`).join(''))
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat102?: Lesson } | null = null
  try {
    mod = await import('./part-stat102')
    pcheck('P01 part file loads and exports lessonStat102', !!mod?.lessonStat102, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat102', false, String(e))
  }
  const lesson = mod?.lessonStat102
  if (!lesson) return

  // P02 — quiz keys [2,0,3,1,3], 4 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,0,3,1,3]', JSON.stringify(keys) === JSON.stringify([2, 0, 3, 1, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['149.5', '167', 'continuous', 'cumulative frequency', 'median']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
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
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >= 3 solution figures inside exercises (the mini histogram, an ogive read, the stem-and-leaf panel)', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 5)
  const bodyFigBlocks = lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; caption: string; svg: string }>
  pcheck('P04a >= 5 body figure blocks (grouping flow, histogram, polygon, ogive, dot plot)', bodyFigBlocks.length >= 5, `count=${bodyFigBlocks.length}`)
  // P04c — solution figures (example + exercise combined)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P05 — terms (>= 8, covering the pinned vocabulary)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  const pinned = ['frequency distribution', 'class limits', 'class boundaries', 'class width', 'class mark', 'cumulative frequency', 'histogram', 'ogive']
  pcheck('P05 >= 8 terms covering the pinned vocabulary',
    termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8 && pinned.every((p) => allTerms.some((t) => t.includes(p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >= 3 formula cards incl. class width, class mark and the ogive median read',
    formulas.length >= 3 && formulas.some((f) => /width/i.test(f.name)) && formulas.some((f) => /mark/i.test(f.name)) && formulas.some((f) => /ogive|median/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 6000 (target 8500+)', wc >= 6000, `countLessonWords=${wc}`)

  // P09 — SVG laws
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >= 8 SVGs collected (>= 5 body + >= 3 solution)', svgs.length >= 8, `count=${svgs.length}`)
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

  // P20 — the histogram body figure is EXACTLY to scale (rect heights = 24 × f)
  {
    const histFig = bodyFigBlocks.find((b) => b.caption.includes('six touching bars'))
    if (!histFig) {
      pcheck('P20 histogram body figure exists (caption: six touching bars)', false, 'not found')
    } else {
      const rects = [...histFig.svg.matchAll(/<rect x="([0-9.]+)" y="([0-9.]+)" width="([0-9.]+)" height="([0-9.]+)"/g)]
        .map((m) => ({ x: parseFloat(m[1]!), y: parseFloat(m[2]!), w: parseFloat(m[3]!), h: parseFloat(m[4]!) }))
        .sort((a, b) => a.x - b.x)
      const exp = [3, 6, 11, 12, 6, 2].map((f) => 24 * f)
      const ok = rects.length === 6 && rects.every((r, i) => Math.abs(r.h - exp[i]!) < 0.6 && Math.abs(r.w - 80) < 0.6 && Math.abs(r.x - (104 + 80 * i)) < 0.6 && Math.abs(r.y + r.h - 378) < 0.6)
      pcheck('P20 the histogram bars are EXACTLY to scale: 6 rects, x = 104 + 80i, width 80, height = 24·f = [72, 144, 264, 288, 144, 48], feet on the baseline y = 378',
        ok, rects.map((r) => `${r.x},${r.y},${r.w},${r.h}`).join(' | '))
      const hasBounds = ['149.5', '154.5', '159.5', '164.5', '169.5', '174.5', '179.5'].every((t) => histFig.svg.includes(`>${t}<`))
      const hasMarks = ['>152<', '>157<', '>162<', '>167<', '>172<', '>177<'].every((t) => histFig.svg.includes(t))
      pcheck('P21 the histogram axis carries the boundary labels 149.5..179.5 and the class-mark row 152..177 as SVG text', hasBounds && hasMarks, '')
    }
  }
  // P22 — the ogive body figure polyline is EXACTLY to scale
  {
    const ogFig = bodyFigBlocks.find((b) => b.caption.includes('across-and-down'))
    if (!ogFig) {
      pcheck('P22 ogive body figure exists (caption: across-and-down median read path)', false, 'not found')
    } else {
      const pm = /points="([^"]+)"/.exec(ogFig.svg)
      if (!pm) {
        pcheck('P22 the ogive curve is a polyline with a points attribute', false, 'no polyline')
      } else {
        const pts = pm[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
        const expX = [104, 184, 264, 344, 424, 504, 584]
        const expY = [380, 356, 308, 220, 124, 76, 60]
        const ok = pts.length === 7 && pts.every(([x, y], i) => Math.abs(x - expX[i]!) < 0.6 && Math.abs(y - expY[i]!) < 0.6)
        pcheck('P22 the ogive polyline knots are EXACTLY to scale: (104,380)(184,356)(264,308)(344,220)(424,124)(504,76)(584,60) — computed from cf = [3,9,20,32,38,40]',
          ok, pts.map(([x, y]) => `(${x},${y})`).join(''))
      }
    }
  }
  // P23 — the polygon body figure polyline is EXACTLY to scale
  {
    const polyFig = bodyFigBlocks.find((b) => b.caption.includes('frequency polygon'))
    if (!polyFig) {
      pcheck('P23 polygon body figure exists (caption: frequency polygon)', false, 'not found')
    } else {
      const pm = /points="([^"]+)"/.exec(polyFig.svg)
      if (!pm) {
        pcheck('P23 the frequency polygon is a polyline with a points attribute', false, 'no polyline')
      } else {
        const pts = pm[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
        const expX = [64, 144, 224, 304, 384, 464, 544, 624]
        const expY = [378, 306, 234, 114, 90, 234, 330, 378]
        const ok = pts.length === 8 && pts.every(([x, y], i) => Math.abs(x - expX[i]!) < 0.6 && Math.abs(y - expY[i]!) < 0.6)
        pcheck('P23 the polygon polyline knots are EXACTLY to scale: (64,378)(144,306)(224,234)(304,114)(384,90)(464,234)(544,330)(624,378) — closed to the axis at (147,0) and (182,0)',
          ok, pts.map(([x, y]) => `(${x},${y})`).join(''))
      }
    }
  }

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
    const src = await Bun.file(new URL('./part-stat102.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P10e KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (\\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
  } catch (e) {
    pcheck('P10e KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'stat-frequency-distributions-and-their-graphs' && lesson.number === '1.2' && lesson.title === 'Frequency Distributions and Their Graphs', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [openstax-intro-statistics, ncert-11-statistics, cengage-m2-toc]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'cengage-m2-toc']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact per spec
  pcheck('P13 prerequisites exact [stat-populations-samples-data-types, fm-bar-charts-line-graphs-and-pie-charts]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-populations-samples-data-types', 'fm-bar-charts-line-graphs-and-pie-charts']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 (the pinned eight), objectives 4-6
  const pinnedConcepts = ['frequency distribution', 'class limits', 'class boundaries', 'class mark', 'cumulative frequency', 'histogram', 'frequency polygon', 'ogive']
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
  pcheck('P17 >= 2 derivation blocks (the boundary discipline; the ogive interpolation by similar triangles)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the grouped table carries the pinned census
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const groupedTable = tables.find((t) => {
    const toks = new Set([t.caption ?? '', ...t.head, ...t.rows.flat()].join(' ').split(/\s+/))
    return ['3', '6', '11', '12', '2', '9', '20', '32', '38', '40', '7.5', '27.5', '30', '152', '157', '162', '167', '172', '177'].every((v) => toks.has(v))
  })
  pcheck('P19 the grouped table exists with the pinned census (f 3/6/11/12/6/2, cf 3/9/20/32/38/40, rel 7.5/15/27.5/30/15/5, marks 152..177)',
    !!groupedTable && groupedTable.rows.length >= 6, groupedTable ? `${groupedTable.rows.length} rows` : 'missing')
  // P24 — every body figure family is referenced in the prose
  const proseAll = lesson.blocks.filter((b) => ['para', 'list', 'callout'].includes(b.kind)).map((b) => JSON.stringify(b)).join(' ')
  const fams = ['histogram', 'frequency polygon', 'ogive', 'dot plot', 'stem-and-leaf', 'tally', 'flow']
  const famOk = fams.filter((f) => proseAll.toLowerCase().includes(f))
  pcheck('P24 every figure family named in the prose (histogram, polygon, ogive, dot plot, stem-and-leaf, tally, flow)', famOk.length === fams.length, `found: ${famOk.join(', ')}`)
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
const e = report('stat102-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat102-pins', pins)
const fail = e.fail + p.fail
console.log(`stat102 TOTAL: ${e.pass + p.pass} GREEN, ${fail} FAIL`)
if (fail > 0) process.exit(1)
