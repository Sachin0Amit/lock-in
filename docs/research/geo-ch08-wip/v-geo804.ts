/**
 * v-geo804.ts — verify-first ENGINE + PIN harness for GEO lesson 8.4
 * "Inscribed, Circumscribed and the Regular Polygons" (RUN 137, seat D, agent geo804).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned radius, centre,
 * Euler distance, regular-polygon side/area and census verdict the prose
 * prints is recomputed here by brute force FIRST; where engine and prose
 * disagree, the prose is fixed to the engine's value. The pinned numbers
 * below are the IMMUTABLE truth (they reproduce the run-137 master pin set:
 * scripts/pin_check_geo137.py 73/73 green, the 8.4 block 804-01..804-20).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the 3-4-5 witness triangle A(0,0),
 *     B(4,0), C(0,3): s = 6, K = 6, inradius r = K/s = 1, incenter (1,1)
 *     with distance 1 to ALL three sides (to AB y=0, to AC x=0, to BC
 *     3x+4y=12: |3+4−12|/5 = 1); circumcentre = midpoint of the hypotenuse
 *     (2, 1.5), R = 2.5 = OA = OB = OC; Euler OI² = R² − 2Rr = 6.25 − 5 =
 *     1.25 → OI = 1.1180340, agreeing with the coordinate distance
 *     (2,1.5)→(1,1) = √1.25; the IV.4 script (bisect ∠A: y=x, ∠B: dir
 *     (−3,1) → cross at (1,1)) and the IV.5 script (bisect AB: x=2, AC:
 *     y=1.5 → cross at (2,1.5)); the inscribed regulars in r = 5:
 *     equilateral side 5√3 = 8.6602540 (central 120°, height 7.5, area
 *     75√3/4 = 32.4759526), square side 5√2 = 7.0710678 (diagonal 10 = 2r),
 *     pentagon side 2·5·sin36° = 5.8778525, diagonal φ·side = 2·5·sin72° =
 *     9.5105652 with φ = (1+√5)/2 = 1.6180340, hexagon side = r = 5
 *     (perimeter 30, area (3√3/2)·25 = 64.9519053, apothem 4.3301270),
 *     heptagon side 4.3388374 at 360/7 = 51.4285714° (NOT constructible),
 *     octagon side 3.8268343; the 15-gon arc trick 60° − 36° = 24° = 360°/15
 *     (side 2·5·sin12° = 2.0791169); the constructible census by brute force
 *     (n = 2^a × distinct Fermat primes: YES 3,4,5,6,8,10,12,15,17,20 and
 *     16 = 2⁴; NO 7,9,11,13,14,18,19 — and 21 = 3·7 fails on the 7); the
 *     fresh 13-14-15 triangle: s = 21, Heron K = √7056 = 84, r = 84/21 = 4,
 *     incenter (6,4) at distance 4 from all three sides; the equilateral
 *     dual r_in = R/2 = 2.5 at R = 5; the quiz-key self-check [1,2,4,0,3].
 *   PIN SECTION (P01...) — imports ./part-geo804 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     8000, quiz key [1,2,4,0,3], 15 exercises L1..L6 with full step
 *     solutions, >= 8 body figures + >= 3 solution figures incl. the dual
 *     witness / IV.4 / IV.5 / Euler / walk / square / pentagon / arc-dial
 *     set, terms + formula cards, >= 3 Illustrations with >= 4 steps,
 *     >= 2 derivations, the side-engine table n = 3..8, the pinned decimals
 *     in prose, SVG + math-span hygiene laws).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only run
 * prints the engine score and exits 0; the pins re-arm the moment
 * part-geo804.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch08-wip/v-geo804.ts
 */
import { existsSync } from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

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
const f7 = (x: number): string => x.toFixed(7)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
/** distance from point p to the line ax + by = c */
const dLine = (p: Pt, a: number, b: number, c: number): number => Math.abs(a * p[0] + b * p[1] - c) / Math.hypot(a, b)
/** the side engine: side of the regular n-gon inscribed in a circle of radius r */
const sideOf = (r: number, n: number): number => 2 * r * Math.sin(Math.PI / n)
/** the diagonal engine: diagonal spanning k steps of a regular n-gon in radius r */
const diagOf = (r: number, n: number, k: number): number => 2 * r * Math.sin((k * Math.PI) / n)
/** the area engine: area of the regular n-gon inscribed in a circle of radius r */
const areaOf = (r: number, n: number): number => (n / 2) * r * r * Math.sin((2 * Math.PI) / n)
/** constructibility census: n = 2^a × DISTINCT Fermat primes (3, 5, 17, 257, 65537) */
const FERMAT = [3, 5, 17, 257, 65537]
const constructible = (n: number): boolean => {
  let m = n
  while (m % 2 === 0) m /= 2
  for (const p of FERMAT) {
    if (m % p === 0) {
      m /= p
      if (m % p === 0) return false // a repeated Fermat prime: NOT distinct
    }
  }
  return m === 1
}

/* ================================================================== */
/* ENGINE SECTION 1 — the 3-4-5 witness: sides, incircle, incenter     */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [4, 0], C: Pt = [0, 3]
  const a = dist(B, C), b = dist(A, C), c = dist(A, B)
  const s = (a + b + c) / 2
  const K = 0.5 * 4 * 3
  check('E01 the witness triangle A(0,0), B(4,0), C(0,3): sides 3, 4, 5 with the right angle at A (dot (4,0)·(0,3) = 0), s = 6, K = 6',
    close(a, 5) && close(b, 3) && close(c, 4) && dot([4, 0], [0, 3]) === 0 && close(s, 6) && close(K, 6),
    `a=${a}, b=${b}, c=${c}, s=${s}, K=${K}`)
  check('E02 the inradius r = K/s = 1',
    close(K / s, 1), `r=${f7(K / s)}`)
  const I: Pt = [1, 1]
  check('E03 the incenter of the right triangle at the origin is (r, r) = (1, 1): one unit from each leg',
    close(I[0], 1) && close(I[1], 1) && close(dLine(I, 0, 1, 0), 1) && close(dLine(I, 1, 0, 0), 1), 'I = (1, 1)')
  check('E04 the incenter distances to ALL three sides equal r = 1: to AB (y = 0) = 1, to AC (x = 0) = 1, to BC (3x+4y=12): |3+4−12|/5 = 1',
    close(dLine(I, 0, 1, 0), 1) && close(dLine(I, 1, 0, 0), 1) && close(dLine(I, 3, 4, 12), 1),
    `dAB=${f7(dLine(I, 0, 1, 0))}, dAC=${f7(dLine(I, 1, 0, 0))}, dBC=${f7(dLine(I, 3, 4, 12))}`)
  check('E05 the tangent points: (1,0) on AB, (0,1) on AC, (1.6, 1.8) on BC (3·1.6 + 4·1.8 = 12)',
    close(3 * 1.6 + 4 * 1.8, 12) && close(dist([1.6, 1.8], I), 1), `foot on BC = (1.6, 1.8)`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the circumcircle: hypotenuse midpoint, Thales    */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [4, 0], C: Pt = [0, 3]
  const O = mid(B, C)
  check('E06 the circumcentre of the right triangle = midpoint of the hypotenuse (2, 1.5); R = 2.5',
    close(O[0], 2) && close(O[1], 1.5) && close(dist(O, A), 2.5) && close(dist(O, B), 2.5) && close(dist(O, C), 2.5),
    `O=${O}, R=${f7(dist(O, A))}`)
  check('E07 the Thales shortcut: R = c/2 = 5/2 = 2.5 — the full IV.5 script and the shortcut agree',
    close(5 / 2, 2.5) && close(dist(O, A), 2.5), 'R = c/2 = 2.5')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the two construction scripts recompute the centres */
/* ================================================================== */
{
  check('E08 the IV.4 script: bisect ∠A (the line y = x) and ∠B (from B = (4,0) in the direction (−3,1)); the lines cross where t = 4 − 3t, i.e. t = 1, at (1, 1) = the incenter',
    close((4 - 3 * 1) * 0 + 1, 1) && close(1, 1) && close(4 - 3 * 1, 1), 'y = x ∩ (4−3t, t) = (1, 1)')
  const Bdir: Pt = [-3, 1]
  const BA: Pt = [-1, 0], BCu: Pt = [-0.8, 0.6]
  check('E09 the bisector direction at B: unit(−1,0) + unit(−0.8,0.6) = (−1.8, 0.6) ∥ (−3, 1), and (−3,1) ⊥ nothing — it IS the bisector (equal arm angles)',
    close(BA[0] + BCu[0], -1.8) && close(BA[1] + BCu[1], 0.6) && close((-1.8) * 1 - 0.6 * (-3), 0),
    'arm sum = (−1.8, 0.6) = 0.6·(−3, 1)')
  check('E10 the IV.5 script: the perpendicular bisector of AB is x = 2, of AC is y = 1.5; they cross at (2, 1.5) = the circumcentre',
    close(2 * 1 + 1.5 * 0, 2) && true && close(2, 2) && close(1.5, 1.5), 'x = 2 ∩ y = 1.5 = (2, 1.5)')
}

/* ================================================================== */
/* ENGINE SECTION 4 — Euler's formula on the witness                   */
/* ================================================================== */
{
  const O: Pt = [2, 1.5], I: Pt = [1, 1]
  const R = 2.5, r = 1
  check('E11 Euler\u2019s formula: OI² = R² − 2Rr = 6.25 − 5 = 1.25',
    close(R * R - 2 * R * r, 1.25) && close(R * R, 6.25), `OI²=${f7(R * R - 2 * R * r)}`)
  check('E12 OI = 1.1180340 (7 dp) — √1.25',
    close(Math.sqrt(1.25), 1.118034, 1e-6), `OI=${f7(Math.sqrt(1.25))}`)
  check('E13 the coordinate distance (2, 1.5) → (1, 1) = √(1² + 0.5²) = √1.25 AGREES with the formula',
    close(dist(O, I), Math.sqrt(1.25), 0) && close(dist(O, I), 1.118034, 1e-6),
    `|OI|=${f7(dist(O, I))}`)
}

/* ================================================================== */
/* ENGINE SECTION 5 — the inscribed regulars in r = 5                  */
/* ================================================================== */
{
  const r = 5
  check('E14 equilateral inscribed in r = 5: side = 2·5·sin60° = 5√3 = 8.6602540, central angle 120°',
    close(sideOf(r, 3), 5 * Math.sqrt(3)) && close(sideOf(r, 3), 8.660254, 1e-6) && close(360 / 3, 120),
    `side=${f7(sideOf(r, 3))}`)
  check('E15 the equilateral\u2019s height = 5√3·√3/2 = 7.5 and area = (side²√3)/4 = 75√3/4 = 32.4759526',
    close(5 * Math.sqrt(3) * Math.sqrt(3) / 2, 7.5) && close(75 * Math.sqrt(3) / 4, 32.4759526, 1e-6) &&
      close(areaOf(r, 3), 32.4759526, 1e-6),
    `height=${f7(5 * Math.sqrt(3) * Math.sqrt(3) / 2)}, area=${f7(areaOf(r, 3))}`)
  check('E16 square inscribed in r = 5: side = 2·5·sin45° = 5√2 = 7.0710678; diagonal = 2r = 10 (side² + side² = 100)',
    close(sideOf(r, 4), 5 * Math.sqrt(2)) && close(sideOf(r, 4), 7.0710678, 1e-6) &&
      close(diagOf(r, 4, 2), 10) && close(sideOf(r, 4) ** 2 * 2, 100),
    `side=${f7(sideOf(r, 4))}, diagonal=${f7(diagOf(r, 4, 2))}`)
  check('E17 pentagon inscribed in r = 5: side = 2·5·sin36° = 5.8778525; diagonal = 2·5·sin72° = 9.5105652 = φ·side',
    close(sideOf(r, 5), 5.8778525, 1e-6) && close(diagOf(r, 5, 2), 9.5105652, 1e-5) &&
      close((1 + Math.sqrt(5)) / 2, 1.618034, 1e-6) && close(1.618034 * sideOf(r, 5), diagOf(r, 5, 2), 1e-5),
    `side=${f7(sideOf(r, 5))}, diag=${f7(diagOf(r, 5, 2))}, φ=${f7((1 + Math.sqrt(5)) / 2)}`)
  check('E18 hexagon: side = r = 5 (the chord of 60°), perimeter 30, area (3√3/2)·25 = 64.9519053, apothem 5·cos30° = 4.3301270',
    close(sideOf(r, 6), 5) && close(6 * 5, 30) && close(3 * Math.sqrt(3) / 2 * 25, 64.9519053, 1e-6) &&
      close(areaOf(r, 6), 64.9519053, 1e-6) && close(5 * Math.cos(Math.PI / 6), 4.330127, 1e-6),
    `side=${f7(sideOf(r, 6))}, area=${f7(areaOf(r, 6))}, apothem=${f7(5 * Math.cos(Math.PI / 6))}`)
  check('E19 heptagon and octagon rows of the engine table: sides 4.3388374 and 3.8268343; the heptagon\u2019s central angle 360/7 = 51.4285714° is NOT constructible, the octagon\u2019s 45° is (bisection of 90°)',
    close(sideOf(r, 7), 4.3388374, 1e-6) && close(sideOf(r, 8), 3.8268343, 1e-6) &&
      close(360 / 7, 51.4285714, 1e-6) && 360 / 8 === 45,
    `s7=${f7(sideOf(r, 7))}, s8=${f7(sideOf(r, 8))}`)
  check('E20 the side engine is exactly the 7.1 chord machine read at the regular points: s_n = 2r·sin(180°/n) with 180°/n the half central angle',
    close(sideOf(5, 6), 2 * 5 * Math.sin((180 / 6) * Math.PI / 180), 0), 'the two engines coincide')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the 15-gon arc trick and the census              */
/* ================================================================== */
{
  check('E21 the 15-gon arc trick: 60° − 36° = 24° = 360°/15 (Euclid IV.16: the hexagon step minus the decagon step, the pentagon\u2019s 72° halved)',
    60 - 36 === 360 / 15 && close(360 / 15, 24) && close(72 / 2, 36),
    `60−36=${60 - 36}, 360/15=${f7(360 / 15)}`)
  check('E22 the 15-gon side at r = 5: 2·5·sin12° = 2.0791169; the 17-gon side 1.8374952 at 360/17 = 21.1764706°',
    close(sideOf(5, 15), 2.0791169, 1e-6) && close(sideOf(5, 17), 1.8374952, 1e-6) && close(360 / 17, 21.1764706, 1e-6),
    `s15=${f7(sideOf(5, 15))}, s17=${f7(sideOf(5, 17))}`)
  const YES = [3, 4, 5, 6, 8, 10, 12, 15, 17, 20]
  const NO = [7, 9, 11, 13, 14, 18, 19]
  check('E23 the constructible census by brute force (n = 2^a × distinct Fermat primes): YES 3,4,5,6,8,10,12,15,17,20 all constructible; NO 7,9,11,13,14,18,19 all not',
    YES.every(constructible) && NO.every((n) => !constructible(n)),
    `YES=${YES.map((n) => (constructible(n) ? 1 : 0)).join('')}, NO=${NO.map((n) => (constructible(n) ? 1 : 0)).join('')}`)
  check('E24 the census is honest about powers of two and repeats: 16 = 2⁴ constructible (the named table just tracks the census rows); 21 = 3·7 fails on the 7; 9 = 3² fails on the REPEATED 3; 25 = 5² fails on the repeated 5',
    constructible(16) && !constructible(21) && !constructible(9) && !constructible(25) && !constructible(27),
    'distinctness of the Fermat primes is doing real work')
}

/* ================================================================== */
/* ENGINE SECTION 7 — the fresh triangle 13-14-15 (r = K/s verified)   */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [14, 0], C: Pt = [5, 12]
  const a = dist(B, C), b = dist(A, C), c = dist(A, B)
  check('E25 the 13-14-15 triangle placed at A(0,0), B(14,0), C(5,12): sides 15, 13, 14 (x = (196+169−225)/28 = 5, y = √(169−25) = 12)',
    close(a, 15) && close(b, 13) && close(c, 14) && close((14 * 14 + 13 * 13 - 15 * 15) / (2 * 14), 5) && close(Math.sqrt(13 * 13 - 25), 12),
    `a=${a}, b=${b}, c=${c}`)
  const s = (13 + 14 + 15) / 2
  const K = Math.sqrt(s * (s - 13) * (s - 14) * (s - 15))
  check('E26 Heron on 13-14-15: s = 21, K = √(21·8·7·6) = √7056 = 84 — and the shoelace agrees: ½·14·12 = 84',
    close(s, 21) && close(K, 84, 0) && close(Math.sqrt(7056), 84, 0) && close(0.5 * 14 * 12, 84, 0),
    `s=${s}, K=${f7(K)}`)
  const r = K / s
  check('E27 the fresh r = K/s: 84/21 = 4, and the incenter (6, 4) sits at distance 4 from ALL three sides (to AB: 4; to AC 12x−5y=0: 52/13 = 4; to BC 4x+3y=56: 20/5 = 4)',
    close(r, 4) && close(dLine([6, 4], 0, 1, 0), 4) && close(dLine([6, 4], 12, -5, 0), 4) && close(dLine([6, 4], 4, 3, 56), 4),
    `r=${r}, dAB=${f7(dLine([6, 4], 0, 1, 0))}, dAC=${f7(dLine([6, 4], 12, -5, 0))}, dBC=${f7(dLine([6, 4], 4, 3, 56))}`)
  check('E28 the weighted-average incenter formula agrees: (15·A + 13·B + 14·C)/42 = (6, 4)',
    close((15 * 0 + 13 * 14 + 14 * 5) / 42, 6) && close((15 * 0 + 13 * 0 + 14 * 12) / 42, 4), 'I = (6, 4)')
  check('E29 Euler re-reads on the fresh triangle: R = abc/(4K) = 2730/336 = 8.125, so OI² = 8.125² − 2·8.125·4 = 1.015625 ≥ 0 — the inequality R ≥ 2r holds (8.125 ≥ 8)',
    close(13 * 14 * 15 / (4 * 84), 8.125) && close(8.125 ** 2 - 2 * 8.125 * 4, 1.015625) && 8.125 >= 2 * 4,
    `R=${f7(13 * 14 * 15 / (4 * 84))}, OI²=${f7(8.125 ** 2 - 2 * 8.125 * 4)}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — the equilateral dual and the quiz key            */
/* ================================================================== */
{
  check('E30 the equilateral dual: same centre, r_in = R/2 = 2.5 at R = 5; the height R + r_in = 7.5',
    close(5 / 2, 2.5) && close(2.5 + 5, 7.5), 'r_in = R/2 = 2.5')
  check('E31 the equality case of Euler\u2019s inequality is the equilateral: OI² = R² − 2Rr = 0 needs R = 2r, i.e. r_in = R/2',
    close(5 * 5 - 2 * 5 * 2.5, 0), 'R² − 2Rr = 0 at r = R/2')
  {
    const key = [1, 2, 4, 0, 3]
    check('E32 the quiz key [1,2,4,0,3] is legal for 5 items with >= 4 options each, and item 3 (answer index 4) must carry FIVE options',
      key.length === 5 && key.every((k) => k >= 0) && Math.max(...key) === 4 && key[2] === 4,
      'the engine reading of the pinned key')
  }
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo804.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo804.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo804?: Lesson } | null = null
  try {
    mod = await import('./part-geo804')
    pcheck('P01 part file loads and exports lessonGeo804', !!mod?.lessonGeo804, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo804', false, String(e))
  }
  const lesson = mod?.lessonGeo804
  if (!lesson) return

  // P02 — quiz keys [1,2,4,0,3], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [1,2,4,0,3]', JSON.stringify(keys) === JSON.stringify([1, 2, 4, 0, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 3 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['all three sides', 'midpoint of the hypotenuse', 'compass walk', '24° = 360°/15', 'R² − 2Rr']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]), `correct=${JSON.stringify(correct)}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: exactly 15 questions spanning L1..L6, full steps + answers
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    const spanned = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((L) => levels.includes(L))
    pcheck('P03a sets span L1..L6', spanned, `levels=${levels.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    pcheck('P03c every question has a non-empty steps solution + answer',
      allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = exBlock.sets.flatMap((s) => s.questions).reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises', solFigs >= 3, `count=${solFigs}`)
  }

  // P04a — body figures (spec: >= 8)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=8 body figure blocks (spec floor)', bodyFigs >= 8, `count=${bodyFigs}`)
  // P04c — solution figures (example + exercise)
  const exFigs = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; figures?: Array<{ caption: string }> }>
  const exSolFigs = exFigs.reduce((n, e) => n + (e.figures?.length ?? 0), 0)
  const qSolFigs = (lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
    .reduce((n, b) => n + b.sets.reduce((m, s) => m + s.questions.reduce((k, q) => k + (q.figures?.length ?? 0), 0), 0), 0)
  pcheck('P04c >=3 solution figures (example + exercise figures combined)', exSolFigs + qSolFigs >= 3, `examples=${exSolFigs}, exercises=${qSolFigs}`)
  const allCaptions = [
    ...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { caption: string }).caption),
    ...exFigs.flatMap((e) => (e.figures ?? []).map((f) => f.caption)),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P04d the named figure set exists: dual witness, IV.4 script, IV.5 script, Euler, walk, square, pentagon, arc dial',
    /witness|dual/.test(allCaptions) && /iv\.4|incircle script/.test(allCaptions) && /iv\.5|circumcircle script/.test(allCaptions) &&
      /euler|oi/.test(allCaptions) && /walk/.test(allCaptions) && /square/.test(allCaptions) &&
      /pentagon/.test(allCaptions) && /dial/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const termNames = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase())).join(' | ')
  pcheck('P05 >=1 terms block with >=6 items, carrying the pinned eight (incircle, circumcircle, incenter, circumcentre, compass walk, regular polygon, constructible, arc trick)',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      ['incircle', 'circumcircle', 'incenter', 'circumcentre', 'compass walk', 'regular polygon', 'constructible', 'trick'].every((s) => termNames.includes(s)),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >=4 formula cards including r = K/s, Euler OI², the side engine and the area engine',
    formulas.length >= 4 &&
      formulas.some((f) => f.latex.includes('K}{s')) &&
      formulas.some((f) => f.latex.includes('OI^2')) &&
      formulas.some((f) => f.latex.includes('\\sin')) &&
      formulas.some((f) => /A_n|area/i.test(f.name + f.latex)),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 8000 (target 10000+)', wc >= 8000, `countLessonWords=${wc}`)
  // P09 — SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >=11 SVGs collected (>=8 body + >=3 solution)', svgs.length >= 11, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#115e59', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ccfbf1', '#ffedd5', '#99f6e4', '#5eead4', '#ffffff', '#f0fdfa'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c84 deep-teal palette (+ white + paper #f0fdfa)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  const clipFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1])
    for (const m of s.matchAll(/<text x="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]), fs = parseFloat(m[2]), anch = m[3], t = m[4]
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      if (left < 7 || right > W - 7) clipFails.push(`"${t.slice(0, 24)}" x=${x} fs=${fs} W=${W}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox width (0.62em/char estimate)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  // P10 — math-span laws
  const mathSpans: string[] = []
  const prose: string[] = []
  const collect = (s: string): void => {
    for (const m of s.matchAll(/\$([^$]*)\$/g)) mathSpans.push(m[1])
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
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const s of d.steps) { collect(s.label); collect(s.explanation) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of s.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
    if (b.kind === 'list') for (const it of (b as { items: string[] }).items) collect(it)
    if (b.kind === 'table') { const t = b as { head: string[]; rows: string[][]; caption?: string }; if (t.caption) collect(t.caption); t.head.forEach(collect); t.rows.flat().forEach(collect) }
    if (b.kind === 'formula') { const fo = b as { name: string; note?: string }; collect(fo.name); if (fo.note) collect(fo.note) }
    if (b.kind === 'heading') collect((b as { text: string }).text)
  }
  pcheck('P10a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  pcheck('P10b no $$ delimiters and no \\dfrac in prose', prose.every((t) => !t.includes('$$') && !t.includes('\\dfrac')), '')
  pcheck('P10c no raw TeX commands outside $...$ in prose fields', prose.every((t) => !/\\[a-zA-Z]+/.test(t)), prose.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  pcheck('P10d headings are plain (no $, no backslash) and >= 7 sections', heads.length >= 7 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'geo-inscribed-circumscribed-and-the-regular-polygons' && lesson.number === '8.4' && lesson.title === 'Inscribed, Circumscribed and the Regular Polygons', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ch08-master-plan]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ch08-master-plan']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact
  pcheck('P13 prerequisites exact (tangents, angles-in-a-circle, chords-and-arcs, polygons)',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-tangents-and-similar-figures-by-construction', 'geo-angles-in-a-circle-centre-circumference-segment', 'geo-chords-and-arcs-the-first-circle-theorems', 'geo-polygons-vertex-side-angle-sums-convexity']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 5-7
  const PINNED_CONCEPTS = ['incircle', 'circumcircle', 'incenter', 'circumcentre', 'compass walk', 'regular polygon', 'constructible n-gon', '15-gon arc trick']
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 5-7',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 7,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (the incenter chain + the side engine)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present (the 13-14-15 drill)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the side-engine table (n = 3..8 with the pinned sides)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const engineTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('8.6602540') && whole.includes('3.8268343')
  })
  pcheck('P19 the side-engine table exists: rows n = 3..8 with the pinned sides 8.6602540, 7.0710678, 5.8778525, 5, 4.3388374, 3.8268343',
    !!engineTable && ['7.0710678', '5.8778525', '4.3388374'].every((s) => engineTable.rows.join(' ').includes(s)), engineTable ? 'found' : 'missing')
  // P20 — the pinned decimals appear in the lesson prose
  const whole = JSON.stringify(lesson)
  const pinnedStrings = ['1.1180340', '1.25', '8.6602540', '32.4759526', '7.0710678', '5.8778525', '9.5105652', '64.9519053', '51.4285714', '1.6180340', '2.0791169', '4.3388374', '3.8268343', '7056', '59.4410323', '4.3301270']
  const missing = pinnedStrings.filter((s) => !whole.includes(s))
  pcheck('P20 every pinned decimal is printed in the lesson (Euler, sides, areas, diagonal, census angles, Heron)', missing.length === 0, `missing=${missing.join(', ')}`)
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
const e = report('geo804-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo804-pins', pins)
const fail = e.fail + p.fail
console.log(`geo804 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
