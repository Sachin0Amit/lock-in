import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-stat103.ts — verify-first ENGINE + PIN harness for STAT lesson 1.3
 * "Reading Shape before Numbers" (EXAM-GAP LANE RUN 1, agent stat103).
 *
 * DISCIPLINE: the engine wins over the spec. Every mean, median, deviation
 * list, stack count, ratio and figure coordinate the prose prints is
 * recomputed here FIRST, against the ground truth of
 * pin_check_stat101.py (84/84 GREEN); where engine and prose disagree, the
 * prose is fixed to the engine's value and the catch is flagged.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — recomputes EVERY pin in TypeScript:
 *     SYMM (n 18, sum 990, mean 55, median 55, deviations mirrored exactly);
 *     INCOME (n 20, sum 2297, mean 114.85, median 32.5, mean > median, the
 *     ratio ≈ 3.5, the 13-value low crowd all distinct, the top three values
 *     carrying more than half the total); LEFTSKEW (mean 6.4 < median 7);
 *     BASE (mean 10, median 10) and WITH (mean 19, median UNMOVED at 10 —
 *     the 5th and 6th values stay 10, 10); the outlier mean-shift bound
 *     (100 − 10)/10 = 9 exactly and its general form (n·x̄ + v)/(n + 1);
 *     A_SHAPE and B_SHAPE (both mean 50 and median 50; A's deviations
 *     mirrored; B's two clusters with an empty valley around 50); the
 *     28-score bimodality (6 and 7 each six times, mean = median = 6.5);
 *     the 40-heights histogram (f = [3,6,11,12,6,2], peak class 165–169 at
 *     f 12, the roughly-symmetric pair check); the five shape profiles
 *     (mirror / peak / tail / two-maxima / flat properties + knot counts);
 *     the dot-strip stack censuses and the pixel maps the figure builders
 *     use; the quiz-key self-check [0,2,1,3,2].
 *   PIN SECTION (P01...) — imports ./part-stat103 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     6000, quiz key [0,2,1,3,2], 15 exercises census 2/3/3/3/2/2 with full
 *     steps-array solutions, >= 4 body + >= 3 solution figures, >= 8 terms +
 *     >= 3 formula cards, >= 3 Illustrations with >= 4 steps, >= 2
 *     derivations, SVG laws incl. the vivid palette, U+2212 minus, aria
 *     labels, viewBox clip, label-label collision AND the >= 20 px
 *     label-to-stroke clearance, the KATEX ESCAPE LAW source scan, the
 *     retired-hex ban, the witness census table).
 *
 * Run: cd /home/z/my-project && bun run docs/research/stat-ch01-wip/v-stat103.ts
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
const f2s = (x: number): string => x.toFixed(2)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const mean = (xs: number[]): number => xs.reduce((a, b) => a + b, 0) / xs.length
const median = (xs: number[]): number => {
  const s = [...xs].sort((a, b) => a - b)
  const n = s.length
  return n % 2 === 1 ? s[(n - 1) / 2]! : (s[n / 2 - 1]! + s[n / 2]!) / 2
}
const freqMap = (xs: number[]): Map<number, number> => {
  const m = new Map<number, number>()
  for (const x of xs) m.set(x, (m.get(x) ?? 0) + 1)
  return m
}

/* ================================================================== */
/* ENGINE SECTION 1 — SYMM, the symmetric exemplar                      */
/* ================================================================== */
const SYMM = [41, 44, 46, 48, 49, 50, 52, 53, 54, 56, 57, 58, 60, 61, 62, 64, 66, 69]
check('E01 SYMM n = 18, the pinned list verbatim', SYMM.length === 18 && SYMM[0] === 41 && SYMM[8] === 54 && SYMM[17] === 69, `n=${SYMM.length}`)
check('E02 SYMM sum = 990', SYMM.reduce((a, b) => a + b, 0) === 990, String(SYMM.reduce((a, b) => a + b, 0)))
check('E03 SYMM mean = 990/18 = 55 exactly', mean(SYMM) === 55, f2s(mean(SYMM)))
check('E04 SYMM median = (54 + 56)/2 = 55', median(SYMM) === 55, f2s(median(SYMM)))
{
  const devs = SYMM.map((x) => x - 55).sort((a, b) => a - b)
  const want = [-14, -11, -9, -7, -6, -5, -3, -2, -1, 1, 2, 3, 5, 6, 7, 9, 11, 14]
  check('E05 SYMM deviations from 55 mirror exactly (the pinned 18 deviations)', JSON.stringify(devs) === JSON.stringify(want), devs.join(','))
  check('E06 SYMM paired deviations sum to zero (dev[i] + dev[n−1−i] = 0 for every i)', devs.every((d, i) => d + devs[devs.length - 1 - i]! === 0), 'all 9 pairs cancel')
  check('E07 SYMM deviation sum = 0, so 55 is the balance point', devs.reduce((a, b) => a + b, 0) === 0, '0')
}

/* ================================================================== */
/* ENGINE SECTION 2 — INCOME, the right-skew exemplar                  */
/* ================================================================== */
const INCOME = [12, 14, 15, 16, 18, 20, 22, 25, 28, 30, 35, 42, 50, 65, 85, 110, 150, 240, 420, 900]
check('E08 INCOME n = 20, ascending, the pinned list verbatim', INCOME.length === 20 && INCOME.every((x, i) => i === 0 || x >= INCOME[i - 1]!) && INCOME[0] === 12 && INCOME[19] === 900, `n=${INCOME.length}`)
check('E09 INCOME sum = 2297', INCOME.reduce((a, b) => a + b, 0) === 2297, String(INCOME.reduce((a, b) => a + b, 0)))
check('E10 INCOME mean = 2297/20 = 114.85', close(mean(INCOME), 114.85, 1e-12), f2s(mean(INCOME)))
check('E11 INCOME median = (30 + 35)/2 = 32.5 (the 10th and 11th of 20)', median(INCOME) === 32.5, f2s(median(INCOME)))
check('E12 right skew order: mean 114.85 > median 32.5', mean(INCOME) > median(INCOME), `${f2s(mean(INCOME))} > ${f2s(median(INCOME))}`)
check('E13 the pinned ratio 114.85/32.5 = 3.53 ≈ 3.5 (the mean is three and a half medians)', close(mean(INCOME) / median(INCOME), 3.5338, 1e-4) && Math.round((mean(INCOME) / median(INCOME)) * 10) / 10 === 3.5, f2s(mean(INCOME) / median(INCOME)))
{
  const low = INCOME.filter((x) => x <= 50)
  const high = INCOME.filter((x) => x > 50)
  check('E14 the low crowd: 13 of the 20 incomes sit at or below 50, all distinct (12,14,…,50)', low.length === 13 && new Set(low).size === 13, `${low.length} values`)
  check('E15 the tail: 7 incomes above 50 — 65, 85, 110, 150, 240, 420, 900', high.length === 7 && high[0] === 65 && high[6] === 900, high.join(','))
  const top3 = 240 + 420 + 900
  check('E16 the top three values (240, 420, 900) sum to 1560 > half the total (2297/2 = 1148.5)', top3 === 1560 && top3 > 2297 / 2, `${top3} > ${2297 / 2}`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — LEFTSKEW, the left-skew exemplar                 */
/* ================================================================== */
const LEFTSKEW = [1, 2, 3, 5, 6, 8, 9, 10, 10, 10]
check('E17 LEFTSKEW n = 10, sum = 64, mean = 6.4', LEFTSKEW.length === 10 && LEFTSKEW.reduce((a, b) => a + b, 0) === 64 && close(mean(LEFTSKEW), 6.4, 1e-12), f2s(mean(LEFTSKEW)))
check('E18 LEFTSKEW median = (6 + 8)/2 = 7', median(LEFTSKEW) === 7, f2s(median(LEFTSKEW)))
check('E19 left skew order: mean 6.4 < median 7 (the low tail drags the mean down)', mean(LEFTSKEW) < median(LEFTSKEW), `${f2s(mean(LEFTSKEW))} < ${f2s(median(LEFTSKEW))}`)
check('E20 LEFTSKEW the hump: three 10s at the top; the tail 1, 2, 3 runs left', freqMap(LEFTSKEW).get(10) === 3 && LEFTSKEW[0] === 1, '10 appears 3 times')

/* ================================================================== */
/* ENGINE SECTION 4 — BASE → WITH, the outlier experiment              */
/* ================================================================== */
const BASE = [8, 9, 9, 10, 10, 10, 11, 11, 12]
const WITH = [...BASE, 100]
check('E21 BASE n = 9, sum = 90, mean = 10, median = 10', BASE.length === 9 && BASE.reduce((a, b) => a + b, 0) === 90 && mean(BASE) === 10 && median(BASE) === 10, `mean ${mean(BASE)}, median ${median(BASE)}`)
check('E22 WITH n = 10, sum = 190, mean = 19', WITH.length === 10 && WITH.reduce((a, b) => a + b, 0) === 190 && mean(WITH) === 19, `mean ${mean(WITH)}`)
{
  const s = [...WITH].sort((a, b) => a - b)
  check('E23 WITH median STAYS 10 — the 5th and 6th of the sorted ten are still 10, 10', median(WITH) === 10 && s[4] === 10 && s[5] === 10, `s[4]=${s[4]}, s[5]=${s[5]}, median=${median(WITH)}`)
  check('E24 the outlier moves the mean 10 → 19 (+9, +90%) and the median 10 → 10 (0%)', mean(WITH) - mean(BASE) === 9 && median(WITH) === median(BASE), `Δmean = +9, Δmedian = 0`)
}
check('E25 the outlier mean-shift bound: (100 − 10)/10 = 9 exactly', (100 - 10) / 10 === 9, String((100 - 10) / 10))
check('E26 the bound in general: new mean = (n·x̄ + v)/(n + 1) = x̄ + (v − x̄)/(n + 1); here (9·10 + 100)/10 = 19 = 10 + 9', (9 * 10 + 100) / 10 === 19 && 10 + (100 - 10) / 10 === 19, '19 both ways')

/* ================================================================== */
/* ENGINE SECTION 5 — A_SHAPE vs B_SHAPE, one number cannot carry shape */
/* ================================================================== */
const A_SHAPE = [30, 35, 40, 45, 50, 50, 55, 60, 65, 70]
const B_SHAPE = [20, 25, 30, 30, 35, 65, 70, 70, 75, 80]
check('E27 A_SHAPE n = 10, sum = 500, mean = 50, median = 50', A_SHAPE.length === 10 && A_SHAPE.reduce((a, b) => a + b, 0) === 500 && mean(A_SHAPE) === 50 && median(A_SHAPE) === 50, `mean ${mean(A_SHAPE)}, median ${median(A_SHAPE)}`)
{
  const devs = A_SHAPE.map((x) => x - 50).sort((a, b) => a - b)
  check('E28 A_SHAPE deviations from 50 mirror exactly (−20,−15,−10,−5, 0, 0, +5,+10,+15,+20) — A is symmetric', JSON.stringify(devs) === JSON.stringify([-20, -15, -10, -5, 0, 0, 5, 10, 15, 20]), devs.join(','))
}
check('E29 B_SHAPE n = 10, sum = 500, mean = 50, median = (35 + 65)/2 = 50', B_SHAPE.length === 10 && B_SHAPE.reduce((a, b) => a + b, 0) === 500 && mean(B_SHAPE) === 50 && median(B_SHAPE) === 50, `mean ${mean(B_SHAPE)}, median ${median(B_SHAPE)}`)
{
  const lowB = B_SHAPE.filter((x) => x <= 35)
  const highB = B_SHAPE.filter((x) => x >= 65)
  check('E30 B_SHAPE two clusters: five values at 35 or below, five at 65 or above, NONE between 35 and 65 — an empty valley around 50', lowB.length === 5 && highB.length === 5 && B_SHAPE.every((x) => x <= 35 || x >= 65), '5 + 5, valley 40..60 empty')
  check('E31 B_SHAPE no value within 15 of the centre 50 (the valley 36–64 is empty), while A carries two values AT 50 — same centres, different shapes', B_SHAPE.every((x) => Math.abs(x - 50) >= 15) && freqMap(A_SHAPE).get(50) === 2, 'B gap ≥ 15; A has 50 twice')
  const fm = freqMap(B_SHAPE)
  check('E32 B_SHAPE dot-strip stacks: 30 twice and 70 twice, every other value once (8 distinct positions)', fm.get(30) === 2 && fm.get(70) === 2 && new Set(B_SHAPE).size === 8, 'stacks: 30→2, 70→2')
  check('E33 A_SHAPE dot-strip stacks: 9 distinct positions with the centre 50 stacked twice', new Set(A_SHAPE).size === 9 && freqMap(A_SHAPE).get(50) === 2, '9 positions, 50→2')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the 28 quiz scores + the 40 heights histogram    */
/* ================================================================== */
const SCORES = [2, 3, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10]
{
  const fm = freqMap(SCORES)
  check('E34 the 28 scores: 6 appears 6 times and 7 appears 6 times — a genuine two-peak tie', fm.get(6) === 6 && fm.get(7) === 6, `f(6)=${fm.get(6)}, f(7)=${fm.get(7)}`)
  check('E35 the 28 scores: no other value reaches 6 (the max frequency is the tie itself)', Math.max(...fm.values()) === 6 && [...fm.values()].filter((c) => c === 6).length === 2, 'max f = 6, exactly two values there')
  check('E36 the 28 scores: sum 182, mean = 182/28 = 6.5 and median = (6th pair 6, 7)/2 = 6.5 — the tie named', SCORES.reduce((a, b) => a + b, 0) === 182 && mean(SCORES) === 6.5 && median(SCORES) === 6.5, `mean ${mean(SCORES)} = median ${median(SCORES)}`)
}
const GROUPED_F = [3, 6, 11, 12, 6, 2]
check('E37 the 40 heights grouped: f = [3, 6, 11, 12, 6, 2] sums to 40', GROUPED_F.reduce((a, b) => a + b, 0) === 40 && JSON.stringify(GROUPED_F) === JSON.stringify([3, 6, 11, 12, 6, 2]), GROUPED_F.join(','))
check('E38 the peak class 165–169 carries f = 12 — the maximum, 12/40 = 30% of the data', Math.max(...GROUPED_F) === 12 && GROUPED_F.indexOf(12) === 3 && 12 / 40 === 0.3, 'class 4 of 6, 30%')
check('E39 the histogram is roughly symmetric: mirror pairs (3,2), (6,6), (11,12) each within 1', Math.abs(GROUPED_F[0]! - GROUPED_F[5]!) <= 1 && GROUPED_F[1]! === GROUPED_F[4]! && Math.abs(GROUPED_F[2]! - GROUPED_F[3]!) <= 1, '(3,2) (6,6) (11,12)')

/* ================================================================== */
/* ENGINE SECTION 7 — the five shape profiles (F1's pinned knots)      */
/* ================================================================== */
const PROF_SYMM: Array<[number, number]> = [[0, 0], [0.1, 14], [0.2, 34], [0.3, 56], [0.4, 76], [0.5, 88], [0.6, 76], [0.7, 56], [0.8, 34], [0.9, 14], [1, 0]]
const PROF_RIGHT: Array<[number, number]> = [[0, 0], [1 / 14, 34], [2 / 14, 61], [3 / 14, 79], [4 / 14, 88], [5 / 14, 90], [6 / 14, 81], [7 / 14, 68], [8 / 14, 54], [9 / 14, 41], [10 / 14, 30], [11 / 14, 21], [12 / 14, 13], [13 / 14, 7], [1, 0]]
const PROF_LEFT: Array<[number, number]> = PROF_RIGHT.map((p) => [1 - p[0], p[1]] as [number, number]).reverse()
const PROF_BIMODAL: Array<[number, number]> = [[0, 0], [1 / 12, 18], [2 / 12, 44], [3 / 12, 64], [4 / 12, 72], [5 / 12, 52], [0.5, 28], [7 / 12, 52], [8 / 12, 72], [9 / 12, 64], [10 / 12, 44], [11 / 12, 18], [1, 0]]
const PROF_UNIFORM: Array<[number, number]> = [[0, 0], [0, 56], [1, 56], [1, 0]]
check('E40 the symmetric profile: 11 knots, heights mirrored (h[i] = h[n−1−i]) and the peak 88 at the exact centre t = 0.5', PROF_SYMM.length === 11 && PROF_SYMM.every((p, i) => p[1] === PROF_SYMM[PROF_SYMM.length - 1 - i]![1]) && PROF_SYMM[5]![0] === 0.5 && PROF_SYMM[5]![1] === 88, 'peak 88 at t = 0.5')
{
  const hs = PROF_RIGHT.map((p) => p[1])
  const peakIdx = hs.indexOf(Math.max(...hs))
  const afterPeak = hs.slice(peakIdx)
  check('E41 the right-skew profile: 15 knots, peak 90 at t = 5/14 (the left third), strictly falling after the peak, tail ≤ 21 beyond t = 11/14 ≈ 0.79', PROF_RIGHT.length === 15 && peakIdx === 5 && afterPeak.every((h, i) => i === 0 || h < afterPeak[i - 1]!) && PROF_RIGHT.slice(11).every((p) => p[1] <= 21), `peak ${hs[peakIdx]} at index ${peakIdx}`)
  check('E42 the left-skew profile is the exact mirror of the right-skew profile (same heights, t → 1 − t)', PROF_LEFT.length === 15 && PROF_LEFT.every((p, i) => close(p[1], PROF_RIGHT[14 - i]![1])) && PROF_LEFT[9]![1] === 90, 'mirror verified')
}
{
  const hs = PROF_BIMODAL.map((p) => p[1])
  const maxima: number[] = []
  for (let i = 1; i < hs.length - 1; i++) if (hs[i]! >= hs[i - 1]! && hs[i]! >= hs[i + 1]!) maxima.push(i)
  check('E43 the bimodal profile: 13 knots, exactly two interior maxima (both 72) with the valley 28 between them, heights mirrored', PROF_BIMODAL.length === 13 && maxima.length === 2 && hs[maxima[0]!] === 72 && hs[maxima[1]!] === 72 && hs[6] === 28 && PROF_BIMODAL.every((p, i) => p[1] === PROF_BIMODAL[12 - i]![1]), `maxima at ${maxima.join(', ')}, valley 28`)
  check('E44 the uniform profile: 4 knots, a flat top at 56 — no peak, no tail', PROF_UNIFORM.length === 4 && PROF_UNIFORM[1]![1] === 56 && PROF_UNIFORM[2]![1] === 56, 'flat at 56')
}

/* ================================================================== */
/* ENGINE SECTION 8 — the figure pixel maps (the builders' formulas)   */
/* ================================================================== */
{
  // F2 — the mean-median position trio (axis x 90..570)
  const xSymm = (v: number): number => 90 + (v - 40) * 16 // scale 40..70
  const xInc = (v: number): number => 90 + (v / 900) * 480 // scale 0..900
  const xLs = (v: number): number => 90 + v * 48 // scale 0..10
  check('E45 F2 symmetric panel: mean = median = 55 lands at x = 330 (the panel centre)', xSymm(55) === 330, `x(55) = ${xSymm(55)}`)
  check('E46 F2 right-skew panel: median 32.5 → x = 107.33 and mean 114.85 → x = 151.25 — the mean mark sits 43.92 px RIGHT', close(xInc(32.5), 107.33, 0.01) && close(xInc(114.85), 151.25, 0.01) && close(xInc(114.85) - xInc(32.5), 43.92, 0.01), `${f2s(xInc(32.5))}, ${f2s(xInc(114.85))}`)
  check('E47 F2 left-skew panel: mean 6.4 → x = 397.20 and median 7 → x = 426 — the mean mark sits 28.8 px LEFT', close(xLs(6.4), 397.2, 0.01) && xLs(7) === 426 && close(xLs(7) - xLs(6.4), 28.8, 0.01), `${f2s(xLs(6.4))}, ${xLs(7)}`)
  // F4 — the A vs B twin strips (axis x 90..570, scale 10..90 at 6 px/unit)
  const xAB = (v: number): number => 90 + (v - 10) * 6
  check('E48 F4 both strips share one scale (10..90 at 6 px/unit) so the twin 50-marks land at the SAME x = 330 on both', xAB(50) === 330 && xAB(20) === 150 && xAB(80) === 510, `x(50) = ${xAB(50)}`)
  // F3 / S3 — the outlier strip (segment A: x 90..560 for values 6..40)
  const xW = (v: number): number => 90 + (v - 6) * (470 / 34)
  check('E49 F3/S3 the WITH strip: the pack 8..12 lands at x = 117.65..172.94, the median 10 at x = 145.29 and the dragged mean 19 at x = 269.71', close(xW(8), 117.65, 0.01) && close(xW(12), 172.94, 0.01) && close(xW(10), 145.29, 0.01) && close(xW(19), 269.71, 0.01), `${f2s(xW(10))}, ${f2s(xW(19))}`)
  // F5 — the heights histogram bars (heights = f × 9.5 px, tallest top at y = 74)
  const barPx = GROUPED_F.map((f) => f * 9.5)
  check('E50 F5 the histogram bars: pixel heights 28.5, 57, 104.5, 114, 57, 19 with the tallest (f = 12) topping at y = 74 and the axis at y = 188', JSON.stringify(barPx) === JSON.stringify([28.5, 57, 104.5, 114, 57, 19]) && 74 + 114 === 188, barPx.join(', '))
  // S1 — the INCOME strip (axis x 90..570, scale 0..120 at 4 px/unit)
  const xS1 = (v: number): number => 90 + v * 4
  check('E51 S1 the INCOME strip: the 13-value low crowd spans x = 138..290, the median 32.5 sits at x = 220 among the crowd and the mean 114.85 at x = 549.4 near the axis end', xS1(12) === 138 && xS1(50) === 290 && xS1(32.5) === 220 && close(xS1(114.85), 549.4, 0.01), `${xS1(32.5)}, ${f2s(xS1(114.85))}`)
  check('E52 S1 the tail dots 65, 85, 110 land on-scale at x = 350, 430, 530; 150, 240, 420, 900 run past the axis end (120)', xS1(65) === 350 && xS1(85) === 430 && xS1(110) === 530, '3 of 7 tail dots on-scale')
  // S2 — the LEFTSKEW strip (axis x 90..570, scale 0..10 at 48 px/unit)
  check('E53 S2 the LEFTSKEW strip: the three 10s stack at x = 570, the mean 6.4 at x = 397.2 and the median 7 at x = 426', xLs(10) === 570 && close(xLs(6.4), 397.2, 0.01) && xLs(7) === 426, `${f2s(xLs(6.4))}, ${xLs(7)}`)
}

/* ================================================================== */
/* ENGINE SECTION 9 — quiz-key self-check                              */
/* ================================================================== */
{
  const k = [0, 2, 1, 3, 2]
  check('E54 quiz key 1.3 pinned [0,2,1,3,2] (\'02132\')', JSON.stringify(k) === JSON.stringify([0, 2, 1, 3, 2]), k.join(''))
  check('E55 the key differs from every sibling ch.1 key (13021, 20313) and every ch.2-style key quoted in the plan', !['13021', '20313', '12031', '20312', '03120', '31023', '10231'].includes(k.join('')), k.join(''))
  check('E56 every quiz index is in range for 4-option items', k.every((i) => i >= 0 && i <= 3), 'in range')
}

/* ================================================================== */
/* ENGINE SECTION 10 — the exercise witnesses (Ex10, Ex15)             */
/* ================================================================== */
{
  // Ex10 — the two-histogram SAT-pattern item
  const P10 = [40, 45, 48, 52, 54, 56, 58, 62, 65, 70]
  const Q10 = [20, 30, 35, 40, 45, 55, 60, 65, 70, 130]
  check('E57 Ex10 P: sum 550, mean 55, median 55, deviations from 55 mirrored (±15, ±10, ±7, ±3, ±1) — symmetric', P10.reduce((a, b) => a + b, 0) === 550 && mean(P10) === 55 && median(P10) === 55 && P10.map((x) => x - 55).every((d, i) => d + P10[P10.length - 1 - i]! - 55 === 0), 'symmetric witness')
  check('E58 Ex10 Q: sum 550, mean 55, median 50 — nine values at 70 or below plus the straggler 130: right-skewed, mean ABOVE median', Q10.reduce((a, b) => a + b, 0) === 550 && mean(Q10) === 55 && median(Q10) === 50 && Math.max(...Q10) === 130 && mean(Q10) > median(Q10), `mean ${mean(Q10)}, median ${median(Q10)}`)
  // Ex15 — the three same-centre witnesses (mean 50, median 50, one mode each)
  const A15 = [30, 35, 40, 45, 50, 50, 55, 60, 65, 70]
  const B15 = [15, 25, 30, 30, 30, 70, 70, 75, 75, 80]
  const C15 = [30, 35, 40, 45, 50, 50, 52, 55, 60, 83]
  check('E59 Ex15 (a) the symmetric witness: sum 500, mean 50, median 50, single mode 50 (the only repeat), deviations mirrored', A15.reduce((a, b) => a + b, 0) === 500 && mean(A15) === 50 && median(A15) === 50 && freqMap(A15).get(50) === 2 && new Set(A15).size === 9, 'A_SHAPE itself')
  check('E60 Ex15 (b) the two-crowd witness: sum 500, mean 50, median (30+70)/2 = 50, single mode 30 (three times), five values ≤ 30 and five ≥ 70 with an empty valley', B15.reduce((a, b) => a + b, 0) === 500 && mean(B15) === 50 && median(B15) === 50 && freqMap(B15).get(30) === 3 && B15.filter((x) => x <= 30).length === 5 && B15.filter((x) => x >= 70).length === 5, 'two crowds, one mode')
  check('E61 Ex15 (c) the skewed witness: sum 500, mean 50, median 50, single mode 50, bulk left with the straggler 83 right — mean = median despite right skew (the law is a guide, not a theorem)', C15.reduce((a, b) => a + b, 0) === 500 && mean(C15) === 50 && median(C15) === 50 && freqMap(C15).get(50) === 2 && new Set(C15).size === 9 && C15[9] === 83 && !C15.map((x) => x - 50).every((d, i) => d + C15[C15.length - 1 - i]! - 50 === 0), 'right-skewed, centres equal')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  let mod: { lessonStat103?: Lesson } | null = null
  try {
    mod = await import('./part-stat103')
    pcheck('P01 part file loads and exports lessonStat103', !!mod?.lessonStat103, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonStat103', false, String(e))
  }
  const lesson = mod?.lessonStat103
  if (!lesson) return

  // P02 — identity fields exact per spec
  pcheck('P02 id/number/title exact', lesson.id === 'stat-reading-shape-before-numbers' && lesson.number === '1.3' && lesson.title === 'Reading Shape before Numbers', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  pcheck('P03 prerequisites exact [stat-frequency-distributions-and-their-graphs, fm-reading-graphs-critically]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['stat-frequency-distributions-and-their-graphs', 'fm-reading-graphs-critically']), JSON.stringify(lesson.prerequisites))
  pcheck('P04 sources exact [openstax-intro-statistics, ncert-11-statistics, hkedb-m1-curriculum, collegeboard-ap-statistics]', JSON.stringify(lesson.sources) === JSON.stringify(['openstax-intro-statistics', 'ncert-11-statistics', 'hkedb-m1-curriculum', 'collegeboard-ap-statistics']), JSON.stringify(lesson.sources))
  pcheck('P05 concepts 5-8 covering the pinned eight + objectives 4-6', (() => {
    const need = ['symmetric', 'right skew', 'left skew', 'modal', 'outlier', 'tail', 'median', 'shape']
    return lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && need.every((n) => lesson.concepts.some((c) => c.toLowerCase().includes(n))) && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6
  })(), `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  pcheck('P06 words field omitted (the registry computes the honest count)', !('words' in lesson), '')

  // P07 — quiz keys [0,2,1,3,2], 4 options each, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P07a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P07a quiz keys are [0,2,1,3,2]', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 3, 2]), `keys=${keys.join(',')}`)
    pcheck('P07b every quiz item has exactly 4 options', quizBlock.items.every((i) => i.options.length === 4), quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['right-skewed', 'right-skewed', 'median', 'plot', 'less']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P07c quiz item ${idx + 1}: the correct option carries the pinned token "${tokens[idx]}"`, correct.toLowerCase().includes(tokens[idx]!), `correct=${JSON.stringify(correct.slice(0, 60))}`)
      pcheck(`P07d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 120, i.explain.slice(0, 60))
    })
  }

  // P08 — exercises: exactly 15 questions, census 2/3/3/3/2/2, steps + answers
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P08a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    pcheck('P08a the sets are exactly L1..L6 in order', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), levels.join(','))
    const counts = exBlock.sets.map((s) => s.questions.length)
    pcheck('P08b the census is 2/3/3/3/2/2 (15 questions)', JSON.stringify(counts) === JSON.stringify([2, 3, 3, 3, 2, 2]) && counts.reduce((a, b) => a + b, 0) === 15, counts.join(','))
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P08c every question has a non-empty steps-array solution (>= 3 lines) + a terminal answer', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const q of allQ) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const toks = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = toks.length === 0 || toks.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 36)} | answer=${q.answer}`)
    }
    pcheck('P08d every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P08e >= 3 solution figures inside exercises (the INCOME skew panel, the LEFTSKEW dot strip, the WITH outlier strip)', solFigs >= 3, `count=${solFigs}`)
  }

  // P09 — figures: >= 4 body, >= 3 solution (exercise + example)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P09a >= 4 body figure blocks (the five-panel gallery, the mean-median trio, the outlier strips, the A-vs-B twins, the heights read)', bodyFigs >= 4, `count=${bodyFigs}`)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P09b >= 3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)

  // P10 — terms (>= 8) + formula cards (>= 3)
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P10 >= 8 terms across the terms blocks (the pinned vocabulary)', termsBlocks.reduce((n, t) => n + t.items.length, 0) >= 8, termsBlocks.map((t) => `${t.items.length} items`).join(','))
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P11 >= 3 formula cards incl. the symmetry signature, the skew law and the outlier mean-shift bound',
    formulas.length >= 3 && formulas.some((f) => /symmetry/i.test(f.name)) && formulas.some((f) => /skew/i.test(f.name)) && formulas.some((f) => /outlier|shift/i.test(f.name)),
    formulas.map((f) => f.name).join(' | '))

  // P12 — word count
  const wc = countLessonWords(lesson)
  pcheck('P12 word count >= 6000 (target 8000+)', wc >= 6000, `countLessonWords=${wc}`)

  // P13 — examples (>= 3, >= 4 steps) + derivations (>= 2) + exam callout
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P13 >= 3 example blocks (Illustrations) with >= 4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 26)} (${e.steps.length})`).join(' | '))
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; title: string; result: string; steps: Array<{ label: string }> }>
  pcheck('P14 >= 2 derivation blocks (the symmetry signature PROVED, the outlier mean-shift bound DERIVED), results with $...$, labels plain', derivs.length >= 2 && derivs.every((d) => d.result.includes('$') && d.steps.every((s) => !s.label.includes('$') && !s.label.includes('\\'))), `count=${derivs.length}`)
  pcheck('P15 an exam callout is present', lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam'), '')
  pcheck('P15b no control characters anywhere in the lesson (a lone \\t/\\b/\\v would have become a tab/backspace)', !/[\x00-\x08\x0b-\x1f]/.test(JSON.stringify(lesson)), '')

  // P16 — SVG law: collection, palette, minus, aria, clip, label clearance
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P16a >= 7 SVGs collected (>= 4 body + >= 3 solution)', svgs.length >= 7, `count=${svgs.length}`)
  pcheck('P16b every SVG root carries role=img + aria-label + viewBox', svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!))
  pcheck('P16c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P16d SVG text minus law: no hyphen-minus directly before a digit (U+2212 or en-dash only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#4d7c0f', '#1f5c4d', '#123f35']
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P16e every SVG hex is from the vivid palette — no blue/indigo, no retired muted hexes', badHex.length === 0 && !retired.some((r) => hexes.some((h) => h.toLowerCase() === r)), badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P16f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1]!)))
  pcheck('P16g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)

  // clip + label-label collision + the >= 20px label-to-stroke clearance
  const clipFails: string[] = []
  const hitFails: string[] = []
  const clearFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]!)
    const boxes: Array<{ t: string; l: number; r: number; top: number; bot: number }> = []
    for (const m of s.matchAll(/<text x="([0-9.-]+)" y="([0-9.-]+)" font-family="[^"]+" font-size="([0-9.]+)" fill="[^"]+" text-anchor="(start|middle|end)" font-weight="[^"]+">([^<]*)<\/text>/g)) {
      const x = parseFloat(m[1]!), y = parseFloat(m[2]!), fs = parseFloat(m[3]!), anch = m[4]!, t = m[5]!
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const r = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      boxes.push({ t, l, r, top: y - fs * 0.8, bot: y + fs * 0.25 })
      if (l < 7 || r > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
    for (let i = 0; i < boxes.length; i++) for (let k = i + 1; k < boxes.length; k++) {
      const a = boxes[i]!, b = boxes[k]!
      if (a.l - 2 < b.r + 2 && b.l - 2 < a.r + 2 && a.top - 2 < b.bot + 2 && b.top - 2 < a.bot + 2) hitFails.push(`"${a.t.slice(0, 18)}" × "${b.t.slice(0, 18)}"`)
    }
    // stroke segments: lines, polylines, polygons (incl. arrowheads), stroked rects
    const segs: Array<[number, number, number, number, number]> = []
    for (const m of s.matchAll(/<line x1="([0-9.-]+)" y1="([0-9.-]+)" x2="([0-9.-]+)" y2="([0-9.-]+)" stroke="[^"]+" stroke-width="([0-9.]+)"/g)) segs.push([parseFloat(m[1]!), parseFloat(m[2]!), parseFloat(m[3]!), parseFloat(m[4]!), parseFloat(m[5]!)])
    const pushPoly = (pts: Array<[number, number]>, sw: number, closed: boolean): void => {
      for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i]![0], pts[i]![1], pts[i + 1]![0], pts[i + 1]![1], sw])
      if (closed && pts.length > 2) segs.push([pts[pts.length - 1]![0], pts[pts.length - 1]![1], pts[0]![0], pts[0]![1], sw])
    }
    for (const m of s.matchAll(/<polyline points="([^"]+)"[^>]*stroke-width="([0-9.]+)"/g)) {
      const pts = m[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
      pushPoly(pts, parseFloat(m[2]!), false)
    }
    for (const m of s.matchAll(/<polygon points="([^"]+)"([^>]*)>/g)) {
      const pts = m[1]!.trim().split(/\s+/).map((p) => p.split(',').map(Number) as [number, number])
      const swm = /stroke-width="([0-9.]+)"/.exec(m[2]!)
      pushPoly(pts, swm ? parseFloat(swm[1]!) : 2, true)
    }
    for (const m of s.matchAll(/<rect x="([0-9.-]+)" y="([0-9.-]+)" width="([0-9.]+)" height="([0-9.]+)"([^>]*)>/g)) {
      const attrs = m[5]!
      if (!/stroke-width="([0-9.]+)"/.test(attrs)) continue
      const sw = parseFloat(/stroke-width="([0-9.]+)"/.exec(attrs)![1]!)
      const x = parseFloat(m[1]!), y = parseFloat(m[2]!), w = parseFloat(m[3]!), h = parseFloat(m[4]!)
      pushPoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], sw, true)
    }
    const dist = (px: number, py: number, b: { l: number; r: number; top: number; bot: number }): number => {
      const dx = Math.max(b.l - px, 0, px - b.r), dy = Math.max(b.top - py, 0, py - b.bot)
      return Math.hypot(dx, dy)
    }
    for (const b of boxes) {
      if (b.t.trim().length < 2) continue // single-glyph tick labels sit by their marks by design
      for (const [x1, y1, x2, y2, sw] of segs) {
        let best = Infinity
        for (let i = 0; i <= 24; i++) {
          const t = i / 24
          best = Math.min(best, dist(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, b))
        }
        const d = best - sw / 2
        if (d < 20) clearFails.push(`"${b.t.slice(0, 20)}" vs stroke (${f2s(x1)},${f2s(y1)})-(${f2s(x2)},${f2s(y2)}) d=${d.toFixed(1)}`)
      }
    }
  }
  pcheck('P16h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  pcheck('P16i label clearance 1: no two SVG label boxes collide', hitFails.length === 0, hitFails.slice(0, 6).join(' ; '))
  pcheck('P16j label clearance 2 (the >= 20 px law): every multi-char label box keeps >= 20 px from every line/polyline/polygon/rect stroke', clearFails.length === 0, clearFails.slice(0, 6).join(' ; '))

  // P17 — the F1 gallery polygons carry the pinned knot counts (11, 15, 15, 13, 4)
  {
    const f1 = (lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ kind: 'figure'; svg: string; caption: string }>).find((b) => /gallery|five shapes/i.test(b.caption) || b.svg.includes('aria-label="Five'))
    const counts = f1 ? [...f1.svg.matchAll(/<polygon points="([^"]+)"/g)].map((m) => m[1]!.trim().split(/\s+/).length) : []
    pcheck('P17 the five-panel gallery draws five polygons with the pinned knot counts 11, 15, 15, 13, 4 (computed coordinates, never freehand)', JSON.stringify(counts) === JSON.stringify([11, 15, 15, 13, 4]), counts.join(','))
  }

  // P18 — the witness census table carries the pinned magnitudes
  {
    const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
    const witness = tables.find((t) => t.rows.some((r) => r.join(' ').includes('114.85')))
    pcheck('P18 the witness census table exists with the pinned magnitudes (55, 114.85, 32.5, 6.4, 7, 19, 10, 50, 6.5)',
      !!witness && witness.rows.length >= 6 && ['55', '114.85', '32.5', '6.4', '19', '50', '6.5'].every((v) => witness.rows.flat().join(' ').includes(v)),
      witness ? `${witness.rows.length} rows` : 'missing')
  }

  // P19 — math-span laws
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
  pcheck('P19a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P19b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P19c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]!).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P19d headings are plain (no $, no backslash) and >= 6 sections', heads.length >= 6 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))

  // P20 — THE KATEX ESCAPE LAW on the part SOURCE (no lone backslash-letter outside \uXXXX)
  try {
    const src = await Bun.file(new URL('./part-stat103.ts', import.meta.url)).text()
    const lone = [...src.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
      .map((m) => m[0]!)
      .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
    pcheck('P20 KATEX ESCAPE LAW: no lone backslash-letter TeX command in the part source (every command double-backslashed; \\uXXXX excluded)', lone.length === 0, lone.slice(0, 8).join(' '))
    pcheck('P20b the part is self-contained (its own c11 palette + f11 font + stat1C helpers, no other-lesson references)', /const c11 = \{/.test(src) && /const f11 = /.test(src) && /stat1C/.test(src) && !/c31|mech3|part-mech|part-stat10[12]/.test(src), '')
  } catch (e) {
    pcheck('P20 KATEX ESCAPE LAW: the part source is readable', false, String(e))
  }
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
const e = report('stat103-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('stat103-pins', pins)
const fail = e.fail + p.fail
console.log(`stat103 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
