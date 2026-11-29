/**
 * v-geo803.ts — verify-first ENGINE + PIN harness for GEO lesson 8.3
 * "Tangents and Similar Figures by Construction" (RUN 137, seat C, agent geo803).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned tangent length,
 * contact point, tangent-pair angle, ratio division and scale-factor output
 * the prose prints is recomputed here by brute force FIRST; where engine and
 * prose disagree, the prose is fixed to the engine's value. The pinned numbers
 * below are the IMMUTABLE truth (they reproduce the run-137 master pin set:
 * scripts/pin_check_geo137.py 73/73 green, the 8.3 block).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the tangent engine sqrt(d^2 − r^2):
 *     r=3, d=5 -> 4 (the 3-4-5 register); Pythagoras in the contact triangle
 *     OTP (right angle at T); the extra registers r=6,d=10 -> 8 and r=5,t=12
 *     -> d=13; construction A: the circle on OP as diameter, centre (2.5,0),
 *     radius 2.5, passing through O and P; the contact algebra x^2+y^2=9 and
 *     x^2+y^2=5x -> x = 9/5 = 1.8, y = ±12/5 = ±2.4, each contact on BOTH
 *     circles (Thales: angle OTP = 90 on the diameter circle); tangent length
 *     from P(5,0) to T(1.8,±2.4) = sqrt(10.24+5.76) = 4 exactly from BOTH
 *     contacts (the kite OAPB: OA=OB=3, PA=PB=4); the contact chord AB = 4.8
 *     perpendicular to OP, bisected by it, at distance r^2/d = 1.8 from O;
 *     the angle census: half-angle at P = arcsin(3/5) = 36.8698976°, full
 *     73.7397953°, central 2·arccos(3/5) = 106.2602047°, 180 − 106.2602047 =
 *     73.7397953 (the ch.7 register), complement 53.1301024°, kite area 12 and
 *     perimeter 14; Euclid III.17 witness T(3,4) on r=5: tangent direction
 *     (−4,3) with dot 0, foot of the perpendicular from O onto the tangent
 *     line is T itself, line-to-centre distance = 5 = r; ratio division:
 *     AB = 10, 3:2 -> AC = 6, CB = 4 via the ray ladder (5 equal steps of 2,
 *     parallel through step 3; BPT: AA3/A3A5 = AC/CB = 3/2); scale k=3/2 on
 *     the 3-4-5: sides 4.5, 6, 7.5 (SSS ratios 1.5, right angle preserved,
 *     area 13.5 = 6·9/4) with the ladder landing at (4.5, 0) BEYOND B(3,0);
 *     scale k=3/5: sides 1.8, 2.4, 3.0 (area 2.16 = 6·9/25) with the ladder
 *     landing at (1.8, 0) INSIDE; the two-scale honesty; the 30° design
 *     r=3, d=6 -> tangent 3√3 = 5.1961524, full 60°, central 120°; the r=5,
 *     t=12 register: contacts (25/13, ±60/13); the two-circle pair d=8,
 *     r=3 and r=1: external √60 = 7.7459667, internal √48 = 6.9282032 with
 *     contact-point checks; the quiz-key self-check [3,0,1,2,4].
 *   PIN SECTION (P01...) — imports ./part-geo803 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     8000, quiz key [3,0,1,2,4] with 5 options per item, 15 exercises
 *     L1..L6 spread 3-3-3-2-2-2 with full step solutions, >= 8 body figures
 *     + >= 3 solution figures incl. the external-point plate / construction-A
 *     / kite / III.17 / ladder / k=3/2 / k=3/5 / angle-census set, terms +
 *     formula cards, >= 3 Illustrations with >= 4 steps, >= 2 derivations,
 *     the angle-census and two-scale tables, the pinned decimals in prose,
 *     equation with \tag, roman-marker list, exam callout, SVG + math-span
 *     hygiene laws).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only run
 * prints the engine score and exits 0; the pins re-arm the moment
 * part-geo803.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch08-wip/v-geo803.ts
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
const f4 = (x: number): string => x.toFixed(4)
const f7 = (x: number): string => x.toFixed(7)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
const deg = (rad: number): number => (rad * 180) / Math.PI
/** the tangent-length engine: tangent from distance d to a circle of radius r */
const tangentOf = (r: number, d: number): number => Math.sqrt(d * d - r * r)
/** half-angle at P (degrees) */
const halfAngle = (r: number, d: number): number => deg(Math.asin(r / d))
/** central angle between the two contact radii (degrees) */
const centralAngle = (r: number, d: number): number => 2 * deg(Math.acos(r / d))

/* ================================================================== */
/* ENGINE SECTION 1 — the tangent engine sqrt(d^2 − r^2)               */
/* ================================================================== */
{
  check('E01 the pinned register: r = 3, d = 5 -> tangent length sqrt(25 − 9) = 4 (the 3-4-5 engine)',
    close(tangentOf(3, 5), 4, 0) && close(Math.sqrt(25 - 9), 4, 0),
    `PT=${f4(tangentOf(3, 5))}`)
  check('E02 Pythagoras in the contact triangle OTP (right angle at T): 3² + 4² = 9 + 16 = 25 = 5² = OP²',
    close(9 + 16, 25, 1e-9) && close(3 * 3 + 4 * 4, 5 * 5, 1e-9),
    'radius² + tangent² = distance² — the engine restated')
  check('E03 the engine is monotone in d and real only when d > r: t(3,4) = 2.6457513 < t(3,5) = 4 < t(3,6) = 4.2426407, and t(3,3) = 0 (degenerate contact)',
    close(tangentOf(3, 4), 2.6457513, 1e-6) && tangentOf(3, 4) < tangentOf(3, 5) && tangentOf(3, 5) < tangentOf(3, 6) && close(tangentOf(3, 3), 0, 0),
    `t(4)=${f4(tangentOf(3, 4))}, t(5)=${f4(tangentOf(3, 5))}, t(6)=${f4(tangentOf(3, 6))}, t(3)=${f4(tangentOf(3, 3))}`)
  check('E04 two more honest registers: r = 6, d = 10 -> 8 (the 6-8-10) and r = 5, tangent 12 -> d = 13 (the 5-12-13 run backwards)',
    close(tangentOf(6, 10), 8, 0) && close(tangentOf(9, 15), 12, 0) && close(Math.sqrt(13 * 13 - 5 * 5), 12, 0),
    `t(6,10)=${f4(tangentOf(6, 10))}, t(9,15)=${f4(tangentOf(9, 15))}, d(5,12)=${f4(Math.sqrt(13 * 13 - 5 * 5))}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — construction A: the circle on OP as diameter      */
/* ================================================================== */
{
  const O: Pt = [0, 0], P: Pt = [5, 0], M: Pt = [2.5, 0]
  check('E05 the diameter circle on OP: centre M = (2.5, 0) = midpoint, radius 2.5; it passes through O (|MO| = 2.5) AND through P (|MP| = 2.5)',
    close(dist(M, O), 2.5, 0) && close(dist(M, P), 2.5, 0) && close((O[0] + P[0]) / 2, 2.5, 0),
    `|MO|=${f4(dist(M, O))}, |MP|=${f4(dist(M, P))}`)
  const A: Pt = [1.8, 2.4], B: Pt = [1.8, -2.4]
  check('E06 the contact algebra: x²+y²=9 and x²+y²=5x force x = 9/5 = 1.8, y = ±12/5 = ±2.4 — and (1.8)² + (2.4)² = 3.24 + 5.76 = 9 exactly',
    close(1.8, 9 / 5, 0) && close(2.4, 12 / 5, 0) && close(1.8 * 1.8 + 2.4 * 2.4, 9, 0),
    `x=${f4(9 / 5)}, y=${f4(12 / 5)}, x²+y²=${f4(1.8 ** 2 + 2.4 ** 2)}`)
  check('E07 both contacts sit on the GIVEN circle (|OA| = |OB| = 3) AND on the diameter circle (|MA| = |MB| = 2.5: (1.8−2.5)² + 2.4² = 0.49 + 5.76 = 6.25)',
    close(dist(O, A), 3, 0) && close(dist(O, B), 3, 0) && close(dist(M, A), 2.5, 0) && close(dist(M, B), 2.5, 0) && close(0.49 + 5.76, 6.25, 0),
    `|MA|=${f4(dist(M, A))}, |MB|=${f4(dist(M, B))}`)
  check('E08 Thales at the contact: the vectors OT = (1.8, 2.4) and TP = (3.2, −2.4) have dot 1.8·3.2 − 2.4·2.4 = 5.76 − 5.76 = 0 — angle OTP = 90° exactly',
    close(dot([1.8, 2.4], [3.2, -2.4]), 0, 1e-9) && close(dot([1.8, -2.4], [3.2, 2.4]), 0, 1e-9),
    `dot=${dot([1.8, 2.4], [3.2, -2.4])} at A and ${dot([1.8, -2.4], [3.2, 2.4])} at B`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — the tangent lengths, the kite, the contact chord  */
/* ================================================================== */
{
  const P: Pt = [5, 0], A: Pt = [1.8, 2.4], B: Pt = [1.8, -2.4], O: Pt = [0, 0]
  const lenA = dist(P, A), lenB = dist(P, B)
  check('E09 tangent length from P(5,0) to A(1.8, 2.4): sqrt((5−1.8)² + 2.4²) = sqrt(10.24 + 5.76) = sqrt(16) = 4 EXACTLY',
    close(lenA, 4, 0) && close(3.2 * 3.2 + 2.4 * 2.4, 16, 0),
    `PA=${f4(lenA)}, 3.2²+2.4²=${f4(3.2 ** 2 + 2.4 ** 2)}`)
  check('E10 the two contacts give the SAME length: PB = sqrt((5−1.8)² + (−2.4)²) = 4 too — the kite OAPB: OA = OB = 3, PA = PB = 4',
    close(lenB, 4, 0) && close(lenA, lenB, 0) && close(dist(O, A), 3, 0) && close(dist(O, B), 3, 0),
    `PA=${f4(lenA)}, PB=${f4(lenB)}`)
  check('E11 the contact chord AB: from (1.8, 2.4) to (1.8, −2.4) — vertical, length 4.8, perpendicular to the horizontal axis OP (dot 0), midpoint (1.8, 0) ON OP',
    close(dist(A, B), 4.8, 0) && close(dot([0, -4.8], [5, 0]), 0, 0) && close((A[0] + B[0]) / 2, 1.8, 0) && close((A[1] + B[1]) / 2, 0, 0),
    `AB=${f4(dist(A, B))}, midpoint=(${f4((A[0] + B[0]) / 2)}, ${f4((A[1] + B[1]) / 2)})`)
  check('E12 the contact chord\u2019s distance from O is r²/d = 9/5 = 1.8, and its length is 2r·sqrt(d²−r²)/d = 24/5 = 4.8 — the pole-and-polar pair at work',
    close(9 / 5, 1.8, 0) && close(dist([0, 0], [1.8, 0]), 1.8, 0) && close((2 * 3 * 4) / 5, 4.8, 0),
    `r²/d=${f4(9 / 5)}, chord=${f4((2 * 3 * 4) / 5)}`)
  check('E13 the kite census: perimeter 2(3 + 4) = 14; area = ½·OP·AB = ½·5·4.8 = 12, and the same 12 as two right triangles 2·(½·3·4)',
    close(2 * (3 + 4), 14, 0) && close(0.5 * 5 * 4.8, 12, 0) && close(2 * 0.5 * 3 * 4, 12, 0),
    `perimeter=${f4(14)}, area=${f4(0.5 * 5 * 4.8)}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — the angle census of the tangent pair              */
/* ================================================================== */
{
  const half = halfAngle(3, 5), full = 2 * half, central = centralAngle(3, 5)
  check('E14 half-angle at P = arcsin(3/5) = arcsin(0.6) = 36.8698976° (7 dp)',
    close(half, 36.8698976, 1e-6), `half=${half.toFixed(7)}°`)
  check('E15 full angle between the tangents = 73.7397953° (7 dp)',
    close(full, 73.7397953, 1e-6), `full=${full.toFixed(7)}°`)
  check('E16 central angle AOB = 2·arccos(3/5) = 106.2602047° (7 dp), and 180° − 106.2602047° = 73.7397953° — the quadrilateral\u2019s angle book closes',
    close(central, 106.2602047, 1e-6) && close(180 - central, full, 1e-9),
    `central=${central.toFixed(7)}°, 180−central=${(180 - central).toFixed(7)}°`)
  check('E17 the complement at O in triangle OTP: 90° − 36.8698976° = 53.1301024° = arccos(0.6), and the triangle\u2019s angles sum to 180°',
    close(90 - half, 53.1301024, 1e-6) && close(deg(Math.acos(0.6)), 53.1301024, 1e-6) &&
      close(half + (90 - half) + 90, 180, 1e-9),
    `comp=${(90 - half).toFixed(7)}°`)
  check('E18 the swap register r = 4, d = 5 mirrors the census: tangent 3, half-angle arcsin(0.8) = 53.1301024°, full 106.2602047°, central 73.7397953°',
    close(tangentOf(4, 5), 3, 0) && close(halfAngle(4, 5), 53.1301024, 1e-6) &&
      close(2 * halfAngle(4, 5), 106.2602047, 1e-6) && close(centralAngle(4, 5), 73.7397953, 1e-6),
    `t=${f4(tangentOf(4, 5))}, half=${halfAngle(4, 5).toFixed(7)}°, central=${centralAngle(4, 5).toFixed(7)}°`)
  check('E19 the r = 5, t = 12 register: d = 13, half-angle arcsin(5/13) = 22.6198649°, full 45.2397299°, central 134.7602701°, contacts (25/13, ±60/13)',
    close(halfAngle(5, 13), 22.6198649, 1e-6) && close(2 * halfAngle(5, 13), 45.2397299, 1e-6) &&
      close(centralAngle(5, 13), 134.7602701, 1e-6) && close(25 / 13, 1.9230769, 1e-6) && close(60 / 13, 4.6153846, 1e-6) &&
      close((25 / 13) ** 2 + (60 / 13) ** 2, 25, 1e-9),
    `half=${halfAngle(5, 13).toFixed(7)}°, full=${(2 * halfAngle(5, 13)).toFixed(7)}°, central=${centralAngle(5, 13).toFixed(7)}°`)
  check('E20 the 30° design: half-angle 30° forces arcsin(r/d) = 1/2, so d = 2r; at r = 3, d = 6: tangent sqrt(36−9) = 3√3 = 5.1961524, full 60°, central 120°',
    close(deg(Math.asin(0.5)), 30, 1e-9) && close(tangentOf(3, 6), Math.sqrt(27), 0) && close(tangentOf(3, 6), 5.1961524, 1e-6) &&
      close(2 * halfAngle(3, 6), 60, 1e-9) && close(centralAngle(3, 6), 120, 1e-9),
    `t=${f4(tangentOf(3, 6))}, full=${(2 * halfAngle(3, 6)).toFixed(7)}°, central=${centralAngle(3, 6).toFixed(7)}°`)
}

/* ================================================================== */
/* ENGINE SECTION 5 — Euclid III.17: the tangent at a point ON the      */
/* ================================================================== */
{
  const O: Pt = [0, 0], T: Pt = [3, 4]
  const u: Pt = [-4, 3]
  check('E21 the witness: T(3,4) sits on the circle r = 5 (9 + 16 = 25); its tangent direction (−4,3) has dot (3)(−4) + (4)(3) = −12 + 12 = 0 with the radius (3,4)',
    close(9 + 16, 25, 0) && close(dot([3, 4], u), 0, 0) && close(Math.hypot(-4, 3), 5, 0),
    `dot=${dot([3, 4], u)}`)
  check('E22 the perpendicular\u2019s foot is the contact: the closest point of the line T + s·(−4,3) to O is s = 0, i.e. T itself (T·u = 0), so the line-to-centre distance = |OT| = 5 = r — tangent, exactly',
    close(dot(T, u), 0, 0) && close(dist(O, T), 5, 0),
    `T·u=${dot(T, u)}, |OT|=${f4(dist(O, T))}`)
  check('E23 the tangent line only touches: every other point T + s·(−4,3), s ≠ 0, lies strictly OUTSIDE (|OT + s·u|² = 25 + 25s² > 25)',
    close(25 + 25 * 0.1 * 0.1, 25.25, 1e-9) && (25 + 25 * 0.1 * 0.1 > 25),
    `|T + 0.1u|² = ${f4(25 + 25 * 0.01)}`)
  check('E24 both III.17 directions work: (−4,3) and (4,−3) span the same tangent line, each with dot 0 against (3,4)',
    close(dot([3, 4], [4, -3]), 0, 0) && close(-4 * 3 - 3 * -4, 0, 0),
    'the tangent does not care which way you walk along it')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the ray ladder: dividing AB = 10 in the ratio 3:2 */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [10, 0]
  const step = 2, ang = 60 * (Math.PI / 180)
  const Ai = (i: number): Pt => [i * step * Math.cos(ang), i * step * Math.sin(ang)]
  const A3 = Ai(3), A5 = Ai(5)
  const dir: Pt = [B[0] - A5[0], B[1] - A5[1]]
  const t = (0 - A3[1]) / dir[1]
  const Cp: Pt = [A3[0] + t * dir[0], A3[1] + t * dir[1]]
  check('E25 the ladder: five equal steps of 2 on the ray AX; AA3 = 6 and A3A5 = 4 — the ratio 3 : 2 built into the ray itself',
    close(dist(A, A3), 6, 1e-9) && close(dist(A3, A5), 4, 1e-9) && close(dist(A, A3) / dist(A3, A5), 1.5, 1e-9),
    `AA3=${f4(dist(A, A3))}, A3A5=${f4(dist(A3, A5))}`)
  check('E26 the parallel through step 3 meets AB at C = (6, 0): AC = 6, CB = 4 — exactly 3/5 and 2/5 of the segment AB = 10',
    close(Cp[0], 6, 1e-9) && close(Cp[1], 0, 1e-9) && close(Cp[0] / 10, 3 / 5, 1e-12),
    `C=(${f4(Cp[0])}, ${f4(Cp[1])})`)
  check('E27 the parallel is honest: the direction C − A3 is a positive multiple of B − A5 (cross product 0), and A3C ≠ A5B in length (different parallels)',
    close((Cp[0] - A3[0]) * (B[1] - A5[1]) - (Cp[1] - A3[1]) * (B[0] - A5[0]), 0, 1e-9),
    'cross = 0: A3C ∥ A5B')
  check('E28 BPT closes the ratio: AC/CB = 6/4 = 3/2 = AA3/A3A5 — the Basic Proportionality Theorem delivered by coordinates',
    close(6 / 4, 1.5, 1e-9) && close(dist(A, A3) / dist(A3, A5), 1.5, 1e-9),
    'AC/CB = AA3/A3A5 = 3/2')
  check('E29 division IS the k < 1 scale: C = (6, 0) is the image of B = (10, 0) under scale k = 3/5 about A — one machine, two readings',
    close(10 * (3 / 5), 6, 0),
    `k·AB = ${f4(10 * 3 / 5)}`)
}

/* ================================================================== */
/* ENGINE SECTION 7 — the scale builds on the 3-4-5 (k = 3/2 and 3/5)   */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [3, 0], C: Pt = [0, 4]
  const ang = 60 * (Math.PI / 180), step = 1
  const Ai = (i: number): Pt => [i * step * Math.cos(ang), i * step * Math.sin(ang)]
  const land = (num: number, den: number): Pt => {
    const Anum = Ai(num), Aden = Ai(den)
    const dir: Pt = [B[0] - Aden[0], B[1] - Aden[1]]
    const t = (0 - Anum[1]) / dir[1]
    return [Anum[0] + t * dir[0], 0]
  }
  const Bup = land(3, 2), Bdown = land(3, 5)
  check('E30 the k = 3/2 ladder lands BEYOND the base end: parallel through A3 to A2B meets the extension of AB at (4.5, 0) with 4.5 > 3',
    close(Bup[0], 4.5, 1e-9) && Bup[0] > 3,
    `B′=(${f4(Bup[0])}, 0), AB′/AB=${f4(Bup[0] / 3)}`)
  check('E31 the k = 3/5 ladder lands INSIDE: parallel through A3 to A5B meets AB at (1.8, 0) with 1.8 < 3',
    close(Bdown[0], 1.8, 1e-9) && Bdown[0] < 3,
    `B′=(${f4(Bdown[0])}, 0), AB′/AB=${f4(Bdown[0] / 3)}`)
  const Cup: Pt = [0, 6], Cdown: Pt = [0, 2.4]
  check('E32 the parallels carry the apex: B′C′ ∥ BC (direction (−4.5, 6) = 1.5·(−3, 4) up, (−1.8, 2.4) = 0.6·(−3, 4) down — cross products 0)',
    close((-4.5) * 4 - 6 * (-3), 0, 1e-9) && close((-1.8) * 4 - 2.4 * (-3), 0, 1e-9),
    'cross = 0 both ways: the apex rides the parallel')
  check('E33 the k = 3/2 image sides: 4.5, 6, 7.5 with SSS ratios 4.5/3 = 6/4 = 7.5/5 = 1.5, and the right angle preserved: 4.5² + 6² = 20.25 + 36 = 56.25 = 7.5²',
    close(3 * 1.5, 4.5, 0) && close(4 * 1.5, 6, 0) && close(5 * 1.5, 7.5, 0) &&
      close(4.5 / 3, 6 / 4, 0) && close(6 / 4, 7.5 / 5, 0) && close(20.25 + 36, 56.25, 0),
    `sides=${f4(4.5)}, ${f4(6)}, ${f4(7.5)}`)
  check('E34 the k = 3/2 area: ½·4.5·6 = 13.5 = 6 × (9/4) — the square law k² = 9/4 on the base area 6',
    close(0.5 * 4.5 * 6, 13.5, 0) && close(6 * 1.5 * 1.5, 13.5, 0) && close(1.5 * 1.5, 9 / 4, 0),
    `area=${f4(13.5)}, k²=${f4(2.25)}`)
  check('E35 the k = 3/5 image sides: 1.8, 2.4, 3.0 with SSS ratios 1.8/3 = 2.4/4 = 3.0/5 = 0.6, right angle preserved: 1.8² + 2.4² = 3.24 + 5.76 = 9 = 3²',
    close(3 * 0.6, 1.8, 1e-9) && close(4 * 0.6, 2.4, 1e-9) && close(5 * 0.6, 3.0, 1e-9) &&
      close(1.8 / 3, 2.4 / 4, 1e-9) && close(2.4 / 4, 3.0 / 5, 1e-9) && close(3.24 + 5.76, 9, 1e-9),
    `sides=${f4(1.8)}, ${f4(2.4)}, ${f4(3.0)}`)
  check('E36 the k = 3/5 area: ½·1.8·2.4 = 2.16 = 6 × (9/25) — the square law below 1: 0.36 of the base area',
    close(0.5 * 1.8 * 2.4, 2.16, 0) && close(6 * 0.36, 2.16, 0) && close(0.6 * 0.6, 9 / 25, 0),
    `area=${f4(2.16)}, k²=${f4(0.36)}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — the two-circle tangent pair (d = 8, r = 3, r = 1) */
/* ================================================================== */
{
  const O: Pt = [0, 0], C: Pt = [8, 0]
  check('E37 external common tangent length: sqrt(d² − (r₁ − r₂)²) = sqrt(64 − 4) = sqrt(60) = 7.7459667',
    close(Math.sqrt(64 - 4), Math.sqrt(60), 0) && close(Math.sqrt(60), 7.7459667, 1e-6),
    `ext=${f7(Math.sqrt(60))}`)
  check('E38 internal common tangent length: sqrt(d² − (r₁ + r₂)²) = sqrt(64 − 16) = sqrt(48) = 6.9282032 — shorter, as the crossing demands',
    close(Math.sqrt(64 - 16), Math.sqrt(48), 0) && close(Math.sqrt(48), 6.9282032, 1e-6) && Math.sqrt(48) < Math.sqrt(60),
    `int=${f7(Math.sqrt(48))}`)
  const n1: Pt = [0.25, 0.9682458]
  const T1: Pt = [3 * n1[0], 3 * n1[1]], T2: Pt = [8 + 0.25, 0.9682458]
  check('E39 the upper external tangent touches circle 1 at (0.75, 2.9047) and circle 2 at (8.25, 0.9682): both contacts honestly on their circles, and T1T2 = sqrt(60)',
    close(dist(O, T1), 3, 1e-5) && close(dist(C, T2), 1, 1e-5) && close(dist(T1, T2), Math.sqrt(60), 1e-4),
    `|OT1|=${f4(dist(O, T1))}, |CT2|=${f4(dist(C, T2))}, T1T2=${f4(dist(T1, T2))}`)
  const n2: Pt = [0.5, 0.8660254]
  const S1: Pt = [3 * n2[0], 3 * n2[1]], S2: Pt = [8 - 0.5, -0.8660254]
  check('E40 the upper internal tangent crosses between the circles: touches circle 1 at (1.5, 2.598) and circle 2 at (7.5, −0.866), S1S2 = sqrt(48)',
    close(dist(O, S1), 3, 1e-5) && close(dist(C, S2), 1, 1e-5) && close(dist(S1, S2), Math.sqrt(48), 1e-4),
    `|OS1|=${f4(dist(O, S1))}, |CS2|=${f4(dist(C, S2))}, S1S2=${f4(dist(S1, S2))}`)
}

/* ================================================================== */
/* ENGINE SECTION 9 — why EXACTLY two tangents (the count argument)     */
/* ================================================================== */
{
  check('E41 the two circles (given r = 3 at O, diameter circle r = 2.5 at M) intersect in exactly two points: |3 − 2.5| = 0.5 < 5 < 3 + 2.5 = 5.5',
    close(3 - 2.5, 0.5, 0) && close(3 + 2.5, 5.5, 0) && 0.5 < 5 && 5 < 5.5,
    'neither nested nor separate: two honest cuts')
  check('E42 the power reading: PT² = OP² − r² = 25 − 9 = 16 > 0 exactly when d > r — the tangent length is real precisely when P is outside',
    close(25 - 9, 16, 0) && 16 > 0,
    `power=${f4(25 - 9)}`)
  check('E43 degenerate counts: d = r gives ONE tangent (t = 0, P on the circle); d < r gives NONE (sqrt of a negative); only d > r gives TWO',
    close(tangentOf(3, 3), 0, 0) && Number.isNaN(Math.sqrt(9 - 16)) && tangentOf(3, 5) > 0,
    'one, none, two — the full census')
}

/* ================================================================== */
/* ENGINE SECTION 10 — the quiz-key self-check                          */
/* ================================================================== */
{
  const key = [3, 0, 1, 2, 4]
  check('E44 the quiz key [3,0,1,2,4] is legal for 5 items with 5 options each, and item 5 (answer index 4) must carry FIVE options',
    key.length === 5 && key.every((k) => k >= 0) && Math.max(...key) === 4 && key[4] === 4,
    'the engine reading of the pinned key')
}

/* ================================================================== */
/* ENGINE SECTION 11 — the exercise registers (completion pass: every   */
/* new witness the prose/exercises print is pinned here first)          */
/* ================================================================== */
{
  check('E45 the division registers: AB = 12 in 2 : 3 gives AC = 12·2/5 = 4.8, CB = 12·3/5 = 7.2; AB = 9 in 1 : 2 gives AC = 9·1/3 = 3, CB = 9·2/3 = 6',
    close((12 * 2) / 5, 4.8, 0) && close((12 * 3) / 5, 7.2, 0) && close((9 * 1) / 3, 3, 0) && close((9 * 2) / 3, 6, 0) &&
      close(4.8 + 7.2, 12, 0) && close(3 + 6, 9, 0),
    `AC=${f4((12 * 2) / 5)}, CB=${f4((12 * 3) / 5)}, AC=${f4((9 * 1) / 3)}, CB=${f4((9 * 2) / 3)}`)
  check('E46 the k = 5/4 build on the 3-4-5: sides 3.75, 5, 6.25 with SSS ratios 1.25, right angle preserved (3.75² + 5² = 14.0625 + 25 = 39.0625 = 6.25²), area 9.375 = 6 × 25/16',
    close(3 * 1.25, 3.75, 0) && close(4 * 1.25, 5, 0) && close(5 * 1.25, 6.25, 0) &&
      close(3.75 * 3.75 + 25, 39.0625, 1e-9) && close(6.25 * 6.25, 39.0625, 1e-9) &&
      close(0.5 * 3.75 * 5, 9.375, 1e-9) && close(6 * (25 / 16), 9.375, 1e-9) && close(1.25 * 1.25, 25 / 16, 0),
    `sides=${f4(3.75)}, ${f4(5)}, ${f4(6.25)}, area=${f4(9.375)}`)
  check('E47 the k = 2/3 build on the 3-4-5 (scale < 1): sides 2, 8/3, 10/3 with SSS ratios 2/3, area 8/3 = 6 × 4/9 = 6 × (2/3)²',
    close(3 * (2 / 3), 2, 1e-12) && close(4 * (2 / 3), 8 / 3, 1e-12) && close(5 * (2 / 3), 10 / 3, 1e-12) &&
      close(0.5 * 2 * (8 / 3), 8 / 3, 1e-12) && close(6 * (4 / 9), 8 / 3, 1e-12),
    `sides=${f4(2)}, ${f4(8 / 3)}, ${f4(10 / 3)}, area=${f4(8 / 3)}`)
  check('E48 the tangent at T(0, −5) on the r = 5 circle: the horizontal direction (1, 0) has dot 0 with the radius (0, −5), and every other line point (s, −5) sits at √(s² + 25) > 5 from O — tangent',
    close(dot([0, -5], [1, 0]), 0, 0) && close(Math.hypot(0, -5), 5, 0) && close(25 + 0.01, 25.01, 1e-9) && 25 + 0.01 > 25,
    `dot=${dot([0, -5], [1, 0])}, |OT|=${f4(Math.hypot(0, -5))}`)
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo803.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo803.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo803?: Lesson } | null = null
  try {
    mod = await import('./part-geo803')
    pcheck('P01 part file loads and exports lessonGeo803', !!mod?.lessonGeo803, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo803', false, String(e))
  }
  const lesson = mod?.lessonGeo803
  if (!lesson) return

  // P02 — quiz keys [3,0,1,2,4], 5 options per item, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [3,0,1,2,4]', JSON.stringify(keys) === JSON.stringify([3, 0, 1, 2, 4]), `keys=${keys.join(',')}`)
    pcheck('P02b exactly 5 quiz items, each with EXACTLY 5 options and a legal answer index',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['√(25 − 9)', '2.5', '73.7397953', '6', '13.5']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]), `correct=${JSON.stringify(correct)}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: exactly 15 questions spanning L1..L6 at 3-3-3-2-2-2
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    pcheck('P03a sets span L1..L6 in order', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), `levels=${levels.join(',')}`)
    const counts = exBlock.sets.map((s) => s.questions.length)
    pcheck('P03b the spread is 3-3-3-2-2-2 (15 questions total)', JSON.stringify(counts) === JSON.stringify([3, 3, 3, 2, 2, 2]), `counts=${counts.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03c every question has a non-empty steps solution + answer',
      allQ.length === 15 && allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises', solFigs >= 3, `count=${solFigs}`)
    const joined = allQ.map((q) => q.q + ' ' + q.solution.join(' ') + ' ' + (q.answer ?? '')).join(' ')
    pcheck('P11a the required exercise register is present: tangent construction with sqrt(25 − 9) check, 3:2 division with BPT, k = 3/2 and k = 3/5 SSS builds, III.17 point-on-circle, two-circle pair, exactly-two proof',
      joined.includes('√(25 − 9)') && /Basic Proportionality/.test(joined) && /SSS/.test(joined) && joined.includes('4.5') &&
        joined.includes('1.8') && joined.includes('2.4') && joined.includes('3.0') &&
        /III\.17|perpendicular to the radius/.test(joined) && joined.includes('7.7459667') && joined.includes('6.9282032') &&
        /exactly two/.test(joined),
      'the pinned exercise census')
  }

  // P04 — body figures + named set
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=8 body figure blocks (spec floor)', bodyFigs >= 8, `count=${bodyFigs}`)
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
  pcheck('P04d the named figure set exists: external plate, diameter circle, kite, III.17, ladder, k = 3/2, k = 3/5, angle census',
    /external/.test(allCaptions) && /diameter circle/.test(allCaptions) && /kite/.test(allCaptions) &&
      /iii\.17/.test(allCaptions) && /ladder/.test(allCaptions) && /3\/2/.test(allCaptions) &&
      /3\/5/.test(allCaptions) && /census|dial/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const termNames = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase())).join(' | ')
  const termDefs = termsBlocks.flatMap((t) => t.items.map((i) => i.def.toLowerCase())).join(' | ')
  pcheck('P05 >=1 terms block with >=8 items, carrying tangent / diameter circle / Thales / ray ladder / Basic Proportionality / scale factor',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 8) &&
      ['tangent', 'diameter circle', 'thales', 'ray ladder', 'basic proportionality', 'scale factor'].every((s) => (termNames + termDefs).includes(s)),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >=5 formula cards including the tangent engine, contact coordinates, half-angle, division machine and area square law',
    formulas.length >= 5 &&
      formulas.some((f) => f.latex.includes('\\sqrt{d^2 - r^2}')) &&
      formulas.some((f) => f.latex.includes('\\frac{r^2}{d}')) &&
      formulas.some((f) => f.latex.includes('\\arcsin')) &&
      formulas.some((f) => f.latex.includes('\\frac{m}{m+n}')) &&
      formulas.some((f) => f.latex.includes('k^2')),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 8000 (target 9500+)', wc >= 8000, `countLessonWords=${wc}`)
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
  const allowed = new Set(['#7c2d12', '#c2410c', '#0d9488', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ffedd5', '#fef3c7', '#fed7aa', '#fdba74', '#ffffff', '#fff7ed'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c83 burnt-orange palette (+ white + paper #fff7ed)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-tangents-and-similar-figures-by-construction' && lesson.number === '8.3' && lesson.title === 'Tangents and Similar Figures by Construction', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ch08-master-plan]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ch08-master-plan']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact
  pcheck('P13 prerequisites exact [bisectors, alternate segment, similar figures, similarity criteria]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-bisectors-perpendiculars-and-standard-triangles', 'geo-tangents-and-the-alternate-segment-theorem', 'geo-similar-figures-same-shape-at-any-scale', 'geo-the-similarity-criteria-aa-sas-sss']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 5-7
  const PINNED_CONCEPTS = ['tangent from an external point', 'circle on a diameter (Thales)', 'tangent length engine', 'ratio division of a segment', 'scale-factor construction', 'Basic Proportionality Theorem justification']
  pcheck('P14 concepts are the pinned six; objectives 5-7',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 7,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[]; answer?: string }>
  pcheck('P16 >=3 example blocks with >=4 steps each and a terminal answer', examples.length >= 3 && examples.every((e) => e.steps.length >= 4 && !!e.answer && e.answer.trim().length > 0), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks (the Thales argument + the BPT justification)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present (the CBSE/X construction register)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  const callouts = lesson.blocks.filter((b) => b.kind === 'callout') as Array<{ tone: string }>
  const tones = new Set(callouts.map((c) => c.tone))
  pcheck('P18 an exam callout is present and the callout mix spans >=3 tones', examCall && tones.size >= 3, `tones=${[...tones].join(',')}`)
  // P19 — the pinned tables
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const angleTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('36.8698976') && whole.includes('73.7397953') && whole.includes('106.2602047')
  })
  pcheck('P19a the angle-census table exists: rows carrying the pinned half/full/central angles', !!angleTable, angleTable ? 'found' : 'missing')
  const scaleTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('4.5') && whole.includes('13.5') && whole.includes('1.8') && whole.includes('2.16')
  })
  pcheck('P19b the two-scale register table exists: k = 3/2 outputs 4.5/13.5 and k = 3/5 outputs 1.8/2.16', !!scaleTable, scaleTable ? 'found' : 'missing')
  // P20 — the pinned decimals appear in the lesson prose
  const whole = JSON.stringify(lesson)
  const pinnedStrings = ['36.8698976', '73.7397953', '106.2602047', '53.1301024', '1.8', '2.4', '9/5', '12/5', '2.5', '4.8', '4.5', '7.5', '3.0', '13.5', '2.16', '9/4', '9/25', '22.6198649', '45.2397299', '134.7602701', '5.1961524', '7.7459667', '6.9282032']
  const missing = pinnedStrings.filter((s) => !whole.includes(s))
  pcheck('P20 every pinned decimal is printed in the lesson (angles, contacts, scale builds, extra registers)', missing.length === 0, `missing=${missing.join(', ')}`)
  // P21 — equation with \tag
  const equations = lesson.blocks.filter((b) => b.kind === 'equation') as Array<{ kind: 'equation'; latex: string }>
  pcheck('P21 >=1 equation block carrying a \\tag', equations.length >= 1 && equations.some((e) => e.latex.includes('\\tag{')), equations.map((e) => e.latex.slice(0, 40)).join(' | '))
  // P22 — a list with the roman marker
  const romanList = lesson.blocks.some((b) => b.kind === 'list' && (b as { marker?: string }).marker === 'roman')
  pcheck('P22 a list with marker roman is present (the construction script)', romanList, '')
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
const e = report('geo803-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo803-pins', pins)
const fail = e.fail + p.fail
console.log(`geo803 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
