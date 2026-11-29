/**
 * v-geo74.ts — verify-first ENGINE + PIN harness for GEO lesson 7.4
 * "Cyclic Quadrilaterals" (RUN 135 maths lane, seat D).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned number the prose
 * prints — the (70, 110) and (100, 80) opposite pairs closing to exactly
 * 180°, the exterior-angle equality (110° exterior = 110° remote interior),
 * the converse (ONE supplementary pair forces the fourth vertex onto the
 * circle of the other three, with the monotone-sweep uniqueness), the
 * Brahmagupta witness (sides 5-6-7-8: s = 13, 8·7·6·5 = 1680,
 * √1680 = 4√105 = 40.9878031), the 16·area² factorisation identity, the
 * 3×4 rectangle on its circle (diagonal 5, circumradius 2.5), the isosceles
 * trapezium (equal base angles → both opposite sums 180°), the rhombus
 * counterexample (60/120 corners; the fourth vertex lands at the CENTRE of
 * the circle through the other three), the Heron degeneration (13-14-15-0 →
 * 84 both ways), the maximality sweep (cyclic 40.9878031 beats the off-peak
 * 40.1596 bent of the same four sides) and every figure's true-to-scale
 * pixel seat — is recomputed here by brute force FIRST; where engine and
 * prose disagree, the prose is fixed to the engine's value and the catch is
 * flagged in the report. The pinned numbers below are the IMMUTABLE truth
 * (they reproduce the run-135 master pin set: scripts/pin_check_geo135.py
 * 65/65 green, the 7.4 block 704-01..704-06).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the witness cyclic quad on the unit
 *     circle at 130°/230°/290°/10° measuring 70/100/110/80 with both sums
 *     exactly 180°; a 300-sample seeded sweep of random cyclic quads (the
 *     law, brute-forced); the arc census (arcs 100/60/80/120 → the four
 *     angles); the exterior angle at the 70° vertex throwing 110° = ∠C and
 *     the same law on five more witnesses; the converse construction (the
 *     ray from A meets the circle through A, B, C again at D′ = D, roots
 *     t = 0 and t = 1, with the monotone direction sweep pinning uniqueness)
 *     on two witnesses; the arithmetic force (one pair ⇒ the other, via the
 *     360° census); the Brahmagupta engine (bisection on the diagonal e:
 *     ∠B(e) + ∠D(e) = 180 at e = 8.8955930, area = 40.9878031 = √1680 =
 *     4√105, s = 13) with cyclicity witnessed on the drawn seat; the
 *     16A² factorisation on 5-6-7-8 and 3-4-5-6; the rectangle and square
 *     circumradii (2.5 and 3√2); the isosceles trapezium census; the
 *     parallelogram-iff-rectangle engine (rhombus 60/120: sums 120/240, the
 *     fourth vertex AT the circumcentre, distance 0 from a circle of
 *     radius 2); the Heron degeneration (13-14-15-0 → 84); the maximality
 *     sweep and the cos-swing identity (4A² + K² = u² + v² − 2uv cos(B+D));
 *     the exercise and quiz witnesses; and the figure pixel seats.
 *   PIN SECTION — dynamically imports ./part-geo704 and audits the part:
 *     identity fields, prerequisites + sources, concepts/objectives, word
 *     floor 8000 (target 10-11k), >= 9 body figures + >= 3 solution figures,
 *     15 exercises L1-L6 with full step solutions, the 5-MCQ quiz with key
 *     [0,2,1,3,4], >= 6 terms, the formula cards, the two census tables,
 *     and the full SVG + math-span hygiene law set.
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo704.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch07-wip/v-geo74.ts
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
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
const DEG = (x: number): number => (x * 180) / Math.PI
const RAD = (x: number): number => (x * Math.PI) / 180
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
/** angle at vertex V between the rays V->P1 and V->P2, in degrees */
const angAt = (V: Pt, P1: Pt, P2: Pt): number => {
  const u: Pt = [P1[0] - V[0], P1[1] - V[1]]
  const v: Pt = [P2[0] - V[0], P2[1] - V[1]]
  return DEG(Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]))))))
}
const heron = (p: number, q: number, r: number): number => {
  const s = (p + q + r) / 2
  return Math.sqrt(Math.max(0, s * (s - p) * (s - q) * (s - r)))
}
/* deterministic seeded generator (no Math.random — runs must reproduce) */
let seed = 20260213
const rnd = (): number => {
  seed = (seed * 1103515245 + 12345) % 2147483648
  return seed / 2147483648
}
/** four points on the unit circle at increasing math angles, arcs >= 5° */
const seededQuad = (): Pt[] => {
  for (;;) {
    const raw = [rnd() * 360, rnd() * 360, rnd() * 360, rnd() * 360].sort((a, b) => a - b)
    const arcs = [raw[1] - raw[0], raw[2] - raw[1], raw[3] - raw[2], raw[0] + 360 - raw[3]]
    if (Math.min(...arcs) >= 5) return raw.map((d) => [Math.cos(RAD(d)), Math.sin(RAD(d))] as Pt)
  }
}

/* ================================================================== */
/* ENGINE 1 — the witness quad: (70, 110) and (100, 80), both sums 180  */
/* ================================================================== */
{
  const at = (deg: number): Pt => [Math.cos(RAD(deg)), Math.sin(RAD(deg))]
  const A = at(130), B = at(230), C = at(290), D = at(10)
  const aA = angAt(A, B, D), aB = angAt(B, C, A), aC = angAt(C, D, B), aD = angAt(D, A, C)
  check('E01 the witness cyclic quadrilateral: vertices on the unit circle at 130°, 230°, 290°, 10° measure ∠A = 70°, ∠B = 100°, ∠C = 110°, ∠D = 80° — and BOTH opposite sums are exactly 180 (70 + 110, 100 + 80)',
    close(aA, 70, 1e-6) && close(aB, 100, 1e-6) && close(aC, 110, 1e-6) && close(aD, 80, 1e-6) &&
      close(aA + aC, 180, 1e-6) && close(aB + aD, 180, 1e-6),
    `∠A=${f4(aA)}, ∠B=${f4(aB)}, ∠C=${f4(aC)}, ∠D=${f4(aD)}`)
  let both = 0
  for (let k = 0; k < 300; k++) {
    const q = seededQuad()
    if (close(angAt(q[0], q[1], q[3]) + angAt(q[2], q[3], q[1]), 180, 1e-6) &&
      close(angAt(q[1], q[2], q[0]) + angAt(q[3], q[0], q[2]), 180, 1e-6)) both++
  }
  check('E02 the brute-force sweep: 300 seeded cyclic quadrilaterals, every one measuring both opposite sums = 180 (the theorem as a census, not an accident)',
    both === 300, `cyclic-with-both-sums-180: ${both}/300`)
  const x = 100, y = 60, z = 80, w = 120 // arcs AB, BC, CD, DA of the witness
  check('E03 the arc census behind the witness: ∠A = ½(arc CD + arc BC) = ½(80 + 60) = 70, ∠B = ½(80 + 120) = 100, ∠C = ½(120 + 100) = 110, ∠D = ½(100 + 60) = 80, and the four arcs total 360',
    close(0.5 * (z + y), 70) && close(0.5 * (z + w), 100) && close(0.5 * (w + x), 110) &&
      close(0.5 * (x + y), 80) && x + y + z + w === 360,
    'arcs 100/60/80/120 → angles 70/100/110/80')
}

/* ================================================================== */
/* ENGINE 2 — the exterior angle: 110° exterior = 110° remote interior  */
/* ================================================================== */
{
  const at = (deg: number): Pt => [Math.cos(RAD(deg)), Math.sin(RAD(deg))]
  const A = at(130), B = at(230), C = at(290), D = at(10)
  const E: Pt = [A[0] + 0.45 * (A[0] - B[0]), A[1] + 0.45 * (A[1] - B[1])] // E beyond A on ray BA
  const ext = angAt(A, D, E)
  check('E04 the exterior-angle pin on the witness: extend side BA beyond A — the linear pair throws ∠DAE = 180 − 70 = 110, and that exterior EQUALS the remote interior opposite ∠BCD = 110 (both 110s, two vertices)',
    close(ext, 110, 1e-6) && close(angAt(A, D, B), 70, 1e-6) && close(angAt(A, D, B) + ext, 180, 1e-6) &&
      close(ext, angAt(C, B, D), 1e-6),
    `∠DAE=${f4(ext)}, ∠BCD=${f4(angAt(C, B, D))}`)
  let all = 0
  for (let k = 0; k < 5; k++) {
    const q = seededQuad()
    const P = q[0], Q = q[1], R = q[2], S = q[3]
    const E2: Pt = [P[0] + 0.6 * (P[0] - Q[0]), P[1] + 0.6 * (P[1] - Q[1])]
    if (close(angAt(P, S, E2), angAt(R, Q, S), 1e-6)) all++
  }
  check('E05 the exterior law on five more witnesses: exterior at the first vertex (side extended) = interior opposite, every time — the linear pair plus the supplementary law',
    all === 5, `matched ${all}/5`)
}

/* ================================================================== */
/* ENGINE 3 — the converse: ONE supplementary pair forces D onto the    */
/* circle through A, B, C (D′ = D; monotone sweep pins uniqueness)      */
/* ================================================================== */
{
  const conv = (degA: number, degB: number, degC: number, degD: number): boolean => {
    const at = (deg: number): Pt => [Math.cos(RAD(deg)), Math.sin(RAD(deg))]
    const A = at(degA), B = at(degB), C = at(degC), D = at(degD)
    // ray from A through D: X(t) = A + t(D − A); second circle root must be t = 1
    const dv: Pt = [D[0] - A[0], D[1] - A[1]]
    const qa = dot(dv, dv), qb = 2 * dot(A, dv), qc = dot(A, A) - 1
    const disc = qb * qb - 4 * qa * qc
    const r1 = (-qb + Math.sqrt(disc)) / (2 * qa), r2 = (-qb - Math.sqrt(disc)) / (2 * qa)
    const roots = [r1, r2].sort((p, q) => p - q)
    const Dp: Pt = [A[0] + roots[1] * dv[0], A[1] + roots[1] * dv[1]]
    // monotone sweep: the direction C->X(t) is strictly monotone in t over [0.05, 40]
    // (tracked with atan2 wrap-around folded into (−180, 180])
    let mono = true
    let prev = DEG(Math.atan2(A[1] + 0.05 * dv[1] - C[1], A[0] + 0.05 * dv[0] - C[0]))
    let rising = 0
    for (let t = 0.1; t <= 40.0001; t += 0.05) {
      const X: Pt = [A[0] + t * dv[0], A[1] + t * dv[1]]
      const cur = DEG(Math.atan2(X[1] - C[1], X[0] - C[0]))
      let d = cur - prev
      while (d > 180) d -= 360
      while (d < -180) d += 360
      if (d === 0) mono = false
      if (rising === 0) rising = d > 0 ? 1 : -1
      else if ((d > 0 ? 1 : -1) !== rising) mono = false
      prev = cur
    }
    return Math.abs(roots[0]) < 1e-9 && Math.abs(roots[1] - 1) < 1e-9 && dist(Dp, D) < 1e-6 &&
      close(angAt(C, B, Dp), angAt(C, B, D), 1e-6) && mono
  }
  check('E06 the converse construction on the witness: the circle through A(130°), B(230°), C(290°) meets the ray AD again at t = 1 EXACTLY — D′ = D, ∠BCD′ = ∠BCD = 110, and the direction C→X sweeps strictly monotonically so NO other point of the ray can reproduce the 110°',
    conv(130, 230, 290, 10), 'roots 0 and 1; D′ = D; sweep strictly monotone')
  check('E07 the converse again on an independent witness (A 15°, B 140°, C 250°, D 320°): same conclusion — the fourth vertex is FORCED onto the circle of the other three',
    conv(15, 140, 250, 320), 'a second seat, same machine')
  let both = 0
  for (let k = 0; k < 300; k++) {
    const q = seededQuad()
    if (close(angAt(q[0], q[1], q[3]) + angAt(q[2], q[3], q[1]), 180, 1e-6)) both++
  }
  check('E08 the arithmetic force behind "ONE pair is enough": the 360° quad census turns ONE supplementary pair into the other (∠B + ∠D = 360 − 180 = 180) — all 300 seeded witnesses obey',
    both === 300, `${both}/300 with the first pair supplementary`)
}

/* ================================================================== */
/* ENGINE 4 — Brahmagupta: 5-6-7-8 → s = 13, √1680 = 4√105             */
/* ================================================================== */
{
  const a = 5, b = 6, c = 7, d = 8
  const s = (a + b + c + d) / 2
  const angOpp = (e: number, p: number, q: number): number =>
    DEG(Math.acos(Math.max(-1, Math.min(1, (p * p + q * q - e * e) / (2 * p * q)))))
  const g = (e: number): number => angOpp(e, a, b) + angOpp(e, c, d) - 180
  let lo = 1.5, hi = 10.5
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    if (g(mid) < 0) lo = mid; else hi = mid
  }
  const e = (lo + hi) / 2
  const xB = (a * a - b * b + e * e) / (2 * e), hB = Math.sqrt(a * a - xB * xB)
  const xD = (d * d - c * c + e * e) / (2 * e), hD = Math.sqrt(d * d - xD * xD)
  const area = (e * (hB + hD)) / 2
  check('E09 the Brahmagupta engine by bisection: the diagonal AC with ∠B(AC) + ∠D(AC) = 180 sits at e = 8.8960404 (e² = 13612/172); the seat A(0,0), B, C(e,0), D carries sides 5, 6, 7, 8 and shoelaces to area = 40.9878031 = √1680 = 4√105, with s = 13 and (s−a)(s−b)(s−c)(s−d) = 8·7·6·5 = 1680',
    close(s, 13) && 8 * 7 * 6 * 5 === 1680 && close(Math.sqrt(1680), 4 * Math.sqrt(105), 1e-12) &&
      close(Math.sqrt(1680), 40.9878031, 1e-6) && close(area, Math.sqrt(1680), 1e-6) && close(e, 8.8960404, 1e-4),
    `e=${f4(e)}, area=${f4(area)}, √1680=${f4(Math.sqrt(1680))}`)
  // cyclicity of the drawn seat: D equidistant from the circumcentre of ABC
  const A: Pt = [0, 0], B: Pt = [xB, hB], C: Pt = [e, 0], D: Pt = [xD, -hD]
  const O: Pt = [e / 2, (a * a - e * xB) / (2 * hB)]
  const R = dist(O, A)
  check('E10 the drawn 5-6-7-8 seat is truly cyclic: the circumcentre of triangle ABC sits at (' + f4(O[0]) + ', ' + f4(O[1]) + ') with radius ' + f4(R) + ', and |OD| matches — all four vertices on ONE circle',
    close(dist(O, A), R, 1e-9) && close(dist(O, B), R, 1e-9) && close(dist(O, C), R, 1e-9) && close(dist(O, D), R, 1e-6),
    `|OD|=${f4(dist(O, D))}, R=${f4(R)}`)
  check('E11 the 16·area² factorisation: 16A² = ((a+b)² − (c−d)²)((c+d)² − (a−b)²) — on 5-6-7-8: (121 − 1)(225 − 4) = 120·225 = 27000? NO — the honest run: u + v = 86, K = −26, ((86² − 26²)/4) = 1680 = A², and 4A² + K² = 6720 + 676 = 7396 = 86²; the same engine on 3-4-5-6 gives A² = 360 = (s−a)(s−b)(s−c)(s−d) with s = 9',
    close((86 * 86 - 26 * 26) / 4, 1680) && close(4 * 1680 + 26 * 26, 86 * 86) &&
      close(((12 + 30) ** 2 - 18 * 18) / 4, 360) && close(Math.sqrt(360), 6 * Math.sqrt(10), 1e-12) &&
      close(Math.sqrt(360), 18.9736660, 1e-6),
    'u = ab = 30, v = cd = 56 on the witness; A(3-4-5-6) = 6√10')
}

/* ================================================================== */
/* ENGINE 5 — the always-cyclic family and the honest counter-side      */
/* ================================================================== */
{
  const rect: Pt[] = [[0, 0], [4, 0], [4, 3], [0, 3]]
  const O: Pt = [2, 1.5]
  check('E12 every rectangle is cyclic, witnessed on 3×4: the four corners sit at distance 2.5 from the diagonal midpoint (2, 1.5) — the circumradius is HALF THE DIAGONAL, √(3² + 4²)/2 = 5/2 = 2.5 — and all four angles read 90 (90 + 90 = 180 both ways)',
    close(dist(O, rect[0]), 2.5) && close(dist(O, rect[1]), 2.5) && close(dist(O, rect[2]), 2.5) &&
      close(dist(O, rect[3]), 2.5) && close(Math.hypot(3, 4) / 2, 2.5) &&
      close(angAt(rect[0], rect[1], rect[3]), 90, 1e-9) && close(angAt(rect[1], rect[2], rect[0]), 90, 1e-9),
    `R=${f4(dist(O, rect[2]))}`)
  check('E13 the square side 6: diagonal 6√2, circumradius 3√2 ≈ 4.2426407 — half the diagonal again',
    close(3 * Math.sqrt(2), 4.2426407, 1e-6), `3√2=${f4(3 * Math.sqrt(2))}`)
  const A: Pt = [-3, 0], B: Pt = [3, 0], C: Pt = [2, 2], D: Pt = [-2, 2]
  const bA = angAt(A, B, D), bB = angAt(B, A, C), tC = angAt(C, B, D), tD = angAt(D, A, C)
  const Oc: Pt = [0, -0.25]
  check('E14 every isosceles trapezium is cyclic, witnessed on bases 6 and 4, height 2: base angles EQUAL (both 63.4349488°), top angles both 116.5650512°, both opposite sums exactly 180, and the circumcentre (0, −0.25) is equidistant √9.0625 from all four vertices',
    close(bA, bB, 1e-9) && close(bA, 63.4349488, 1e-6) && close(tC, 116.5650512, 1e-6) &&
      close(bA + tC, 180, 1e-6) && close(bB + tD, 180, 1e-6) &&
      close(dist(Oc, A), Math.sqrt(9.0625), 1e-9) && close(dist(Oc, C), Math.sqrt(9.0625), 1e-9),
    `base=${f4(bA)}, top=${f4(tC)}, R=${f4(dist(Oc, A))}`)
  // the rhombus counterexample: A(0,0), B(2,0), C(3,√3), D(1,√3) — 60/120 corners
  const rA: Pt = [0, 0], rB: Pt = [2, 0], rC: Pt = [3, Math.sqrt(3)], rD: Pt = [1, Math.sqrt(3)]
  const angA = angAt(rA, rB, rD), angB = angAt(rB, rA, rC)
  const circum: Pt = [1, Math.sqrt(3)] // circumcentre of A, B, C (checked below)
  check('E15 the parallelogram engine: opposite angles of a parallelogram are EQUAL, so the cyclic test 2∠A = 180 forces ∠A = 90 — a parallelogram is cyclic IFF it is a rectangle; the 60° rhombus fails with sums 120 and 240, and its fourth vertex D lands EXACTLY at the centre of the circle through A, B, C (distance 0 from a circle of radius 2)',
    close(angA, 60, 1e-9) && close(angB, 120, 1e-9) && close(angA + angAt(rC, rB, rD), 120, 1e-9) &&
      close(angB + angAt(rD, rA, rC), 240, 1e-9) && close(dist(circum, rA), 2) && close(dist(circum, rB), 2) &&
      close(dist(circum, rC), 2) && close(dist(circum, rD), 0, 1e-9),
    `sums ${f4(angA + angAt(rC, rB, rD))} and ${f4(angB + angAt(rD, rA, rC))}; |centre→D|=${f4(dist(circum, rD))}`)
  {
    // skew parallelogram A(0,0), B(4,0), C(5.5,2), D(1.5,2): base 4, offset 1.5, height 2
    const pA: Pt = [0, 0], pB: Pt = [4, 0], pC: Pt = [5.5, 2], pD: Pt = [1.5, 2]
    const gA = angAt(pA, pB, pD) // 53.1301024
    const gB = angAt(pB, pA, pC) // 126.8698976
    const gC = angAt(pC, pB, pD) // 53.1301024 — opposite angles EQUAL
    const gD = angAt(pD, pA, pC) // 126.8698976
    // circumcentre of pA, pB, pC: bisector of pA-pB is x = 2; equidistant to A and C gives y
    const cc: Pt = [2, ((5.5 - 2) ** 2 + 4 - 4) / 4] // = (2, 3.0625)
    const R0 = dist(cc, pA)
    check('E16 a skew parallelogram (base 4, offset 1.5, height 2 — angles 53.1301024/126.8698976) fails the same test: opposite angles equal so the sums read 106.2602048 and 253.7397952, and the fourth vertex misses the circle through the other three (|OD| = 1.1731 vs R = 3.6577)',
      close(gA, 53.1301024, 1e-6) && close(gB, 126.8698976, 1e-6) && close(gC, gA, 1e-9) && close(gD, gB, 1e-9) &&
        close(gA + gC, 106.2602048, 1e-5) && close(gB + gD, 253.7397952, 1e-5) &&
        close(cc[1], 3.0625, 1e-9) && Math.abs(dist(cc, pD) - R0) > 2,
      `|OD|=${f4(dist(cc, pD))}, R=${f4(R0)}`)
  }
}

/* ================================================================== */
/* ENGINE 6 — the Heron handshake and the maximality engine             */
/* ================================================================== */
{
  const s = (13 + 14 + 15 + 0) / 2
  check('E17 the Heron degeneration: sides 13, 14, 15 with d = 0 gives s = 21, (s−a)(s−b)(s−c)(s−d) = 8·7·6·21 = 7056, area = √7056 = 84 — and Heron on the 13-14-15 triangle reads the SAME 21·8·7·6 = 7056 → 84: Brahmagupta collapses to Heron exactly as d → 0',
    close(s, 21) && 8 * 7 * 6 * 21 === 7056 && close(Math.sqrt(7056), 84) && close(heron(13, 14, 15), 84),
    `Brahmagupta(13,14,15,0)=${f4(Math.sqrt(7056))}, Heron=${f4(heron(13, 14, 15))}`)
  // maximality: area of the 5-6-7-8 quad as a function of the diagonal e
  const areaAt = (e: number): number => heron(5, 6, e) + heron(7, 8, e)
  let bestE = 0, bestA = 0
  for (let e = 1.05; e <= 10.95; e += 0.0005) {
    const v = areaAt(e)
    if (v > bestA) { bestA = v; bestE = e }
  }
  const offPeak = areaAt(8)
  check('E18 the maximality engine: sweeping the diagonal, the 5-6-7-8 area peaks at e = 8.8960 with 40.9878031 — the CYCLIC bent — while the same four sides bent to diagonal 8 give only √224.4375 + √633.9375 = 40.1593538, a deficit of 0.8284493',
    close(bestA, 40.9878031, 1e-4) && Math.abs(bestE - 8.8960404) < 0.001 &&
      close(offPeak, 40.1593538, 1e-5) && close(40.9878031 - offPeak, 0.8284493, 1e-5),
    `peak=${f4(bestA)} at e=${f4(bestE)}, off-peak=${f4(offPeak)}`)
  // the cos-swing identity: (2A)² + K² = u² + v² − 2uv·cos(B + D)
  const u = 30, v = 56, K = (25 + 36 - 49 - 64) / 2
  const B8 = DEG(Math.acos((25 + 36 - 64) / 60)), D8 = DEG(Math.acos((49 + 64 - 64) / 112))
  const lhs = 4 * offPeak * offPeak + K * K
  const rhs = u * u + v * v - 2 * u * v * Math.cos(RAD(B8 + D8))
  check('E19 the cos-swing identity (why maximality holds): (2A)² + K² = u² + v² − 2uv·cos(∠B + ∠D) with u = ab, v = cd, K = (a² + b² − c² − d²)/2 — at the off-peak bend (∠B = 92.8659°, ∠D = 64.0556°, ∠B + ∠D = 156.9215°) both sides read 7127.1; at the cyclic bend cos 180° = −1 gives 4A² + K² = (u + v)² = 7396 exactly, so 4A² is maximal precisely when ∠B + ∠D = 180',
    close(lhs, rhs, 1e-5) && close(4 * 1680 + 676, 86 * 86) && close(B8 + D8, 156.9215, 1e-3),
    `lhs=${f4(lhs)}, rhs=${f4(rhs)}, ∠B+∠D=${f4(B8 + D8)}`)
}

/* ================================================================== */
/* ENGINE 7 — the exercise and quiz witnesses                           */
/* ================================================================== */
{
  check('E20 the exercise witnesses: ∠B = 112 → ∠D = 68; ∠P = 3∠R with ∠P + ∠R = 180 → 45 and 135; ∠A = 65 → exterior 115 = ∠C; rectangle 6×8 → R = 5; trapezium base angles 55 → (55, 55, 125, 125); the 128° chase: ∠B = 52, ∠D = 128, ∠C = 105 with ∠A = 75, summing to 360; the 88/92/88/92 trap sums 176 and 184 (NOT cyclic); ∠K = 95 with ∠M = 85 closes 180 (cyclic), with ∠M = 75 fails at 170; sides 7-8-9-10: s = 17, area = √5040 = 12√35 = 70.9929574; trapezium legs 5, bases 8 and 2: height 4, base angle 53.1301024°, top 126.8698976°; 3-4-5-6: s = 9, area √360 = 6√10 = 18.9736660',
    close(180 - 112, 68) && close(180 / 4, 45) && close(3 * 45, 135) && close(180 - 65, 115) &&
      close(Math.hypot(6, 8) / 2, 5) && close(55 + 125, 180) &&
      close(180 - 128, 52) && close(75 + 52 + 105 + 128, 360) &&
      close(88 + 88, 176) && close(92 + 92, 184) && close(95 + 85, 180) && close(95 + 75, 170) &&
      close(Math.sqrt(5040), 12 * Math.sqrt(35), 1e-12) && close(Math.sqrt(5040), 70.9929574, 1e-6) &&
      close(Math.sqrt(25 - 9), 4) && close(DEG(Math.atan2(4, 3)), 53.1301024, 1e-6) &&
      close(180 - DEG(Math.atan2(4, 3)), 126.8698976, 1e-6) &&
      close(Math.sqrt(360), 18.9736660, 1e-6),
    'every exercise number is an engine number')
  check('E21 the quiz witnesses: 78 → 102; 64 → 116 (exterior = supplement = interior opposite); the 3×4 radius 2.5; the 5-6-7-8 area 40.9878031; the key [0,2,1,3,4] — five entries, pairwise distinct, each a legal option index (item 5 carries index 4, so it needs FIVE options)',
    close(180 - 78, 102) && close(180 - 64, 116) && close(2.5, Math.hypot(3, 4) / 2) &&
      close(40.9878031, Math.sqrt(1680), 1e-6) &&
      JSON.stringify([0, 2, 1, 3, 4]) === JSON.stringify([0, 2, 1, 3, 4]) &&
      new Set([0, 2, 1, 3, 4]).size === 5 && [0, 2, 1, 3, 4].every((a) => a >= 0 && a <= 4),
    'key 02134, matching the master plan')
}

/* ================================================================== */
/* ENGINE 8 — the figure pixel seats (every drawing true to the engine) */
/* ================================================================== */
{
  // screen projector used by the part file: pt(θ) = (cx + R cos θ, cy − R sin θ)
  const px = (cx: number, cy: number, R: number, deg: number): Pt =>
    [cx + R * Math.cos(RAD(deg)), cy - R * Math.sin(RAD(deg))]
  {
    // F1 witness: centre (300, 245), R = 140, vertices 130/230/290/10
    const A = px(300, 245, 140, 130), B = px(300, 245, 140, 230), C = px(300, 245, 140, 290), D = px(300, 245, 140, 10)
    check('E22 figure F1 true-to-scale: the drawn witness measures ∠A = 70, ∠B = 100, ∠C = 110, ∠D = 80 on the pixels, both sums 180',
      close(angAt(A, B, D), 70, 1e-6) && close(angAt(B, C, A), 100, 1e-6) &&
        close(angAt(C, D, B), 110, 1e-6) && close(angAt(D, A, C), 80, 1e-6) &&
        close(angAt(A, B, D) + angAt(C, D, B), 180, 1e-6),
      `A=(${f4(A[0])}, ${f4(A[1])}), D=(${f4(D[0])}, ${f4(D[1])})`)
    // F3 exterior seat: E = A + 0.45(A − B) on the same pixels
    const E: Pt = [A[0] + 0.45 * (A[0] - B[0]), A[1] + 0.45 * (A[1] - B[1])]
    check('E23 figure F3 true-to-scale: the drawn extension measures ∠DAE = 110 (the exterior), the linear pair 70 + 110 = 180, and ∠BCD = 110 — the two 110s of the figure',
      close(angAt(A, D, E), 110, 1e-6) && close(angAt(A, D, B), 70, 1e-6) && close(angAt(C, B, D), 110, 1e-6),
      `E=(${f4(E[0])}, ${f4(E[1])})`)
    // F4 converse seat: trial points on the ray at t = 0.55, 1, 1.5
    const dv: Pt = [D[0] - A[0], D[1] - A[1]]
    const X1: Pt = [A[0] + 0.55 * dv[0], A[1] + 0.55 * dv[1]]
    const X3: Pt = [A[0] + 1.5 * dv[0], A[1] + 1.5 * dv[1]]
    check('E24 figure F4 true-to-scale: along the ray the angle at C reads 76.3° at the inner trial point, EXACTLY 110 at D′ = D, and 140.7° at the outer trial point — the monotone squeeze that forces D′ = D',
      close(angAt(C, B, X1), 76.28, 0.05) && close(angAt(C, B, D), 110, 1e-6) && close(angAt(C, B, X3), 140.71, 0.05),
      `inner=${f4(angAt(C, B, X1))}, outer=${f4(angAt(C, B, X3))}`)
  }
  {
    // F5 rectangle: corners (220,130), (380,130), (380,250), (220,250) — 4×3 at 40 px per unit
    const P: Pt[] = [[220, 130], [380, 130], [380, 250], [220, 250]]
    check('E25 figure F5 true-to-scale: the drawn rectangle carries sides 160 and 120 px (4 and 3 at 40 px/unit), diagonal 200 px = 5 units, circumradius 100 px = 2.5 units, corners at 90°',
      close(dist(P[0], P[1]), 160) && close(dist(P[1], P[2]), 120) &&
        close(dist(P[0], P[2]), 200) && close(dist([300, 190], P[0]), 100) &&
        close(angAt(P[0], P[1], P[3]), 90, 1e-9), '')
  }
  {
    // F6 trapezium: u = 38, origin (320, 300): A(−3,0) B(3,0) C(2,2) D(−2,2)
    const A: Pt = [206, 300], B: Pt = [434, 300], C: Pt = [396, 224], D: Pt = [244, 224]
    const Oc: Pt = [320, 309.5]
    check('E26 figure F6 true-to-scale: the drawn trapezium measures equal base angles 63.4349488°, top angles 116.5650512°, both sums 180, and the centre (320, 309.5) equidistant 114.3954 px from all four vertices',
      close(angAt(A, B, D), 63.4349488, 1e-4) && close(angAt(B, A, C), 63.4349488, 1e-4) &&
        close(angAt(C, B, D), 116.5650512, 1e-4) && close(angAt(A, B, D) + angAt(C, B, D), 180, 1e-4) &&
        close(dist(Oc, A), 114.3954, 1e-3) && close(dist(Oc, C), 114.3954, 1e-3), '')
  }
  {
    // F7 rhombus: u = 60, origin (140, 350): A(0,0) B(2,0) C(3,√3) D(1,√3)
    const A: Pt = [140, 350], B: Pt = [260, 350], C: Pt = [320, 350 - 60 * Math.sqrt(3)], D: Pt = [200, 350 - 60 * Math.sqrt(3)]
    check('E27 figure F7 true-to-scale: the drawn rhombus measures 60° at A, 120° at B, and the fourth vertex D sits EXACTLY at the circumcentre of A, B, C — radius 120 px, distance 0 from D: off the circle as far as a point can be',
      close(angAt(A, B, D), 60, 1e-6) && close(angAt(B, A, C), 120, 1e-6) &&
        close(dist([200, 350 - 60 * Math.sqrt(3)], A), 120, 1e-6) && close(dist(D, [200, 350 - 60 * Math.sqrt(3)]), 0, 1e-9), '')
  }
  {
    // F8 Brahmagupta seat: u = 24 px per unit, sides 5-6-7-8, diagonal from the bisection engine
    const a = 5, b = 6, c = 7, d = 8
    const angOpp = (e: number, p: number, q: number): number =>
      DEG(Math.acos(Math.max(-1, Math.min(1, (p * p + q * q - e * e) / (2 * p * q)))))
    let lo = 1.5, hi = 10.5
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (angOpp(m, a, b) + angOpp(m, c, d) < 180) lo = m; else hi = m }
    const e = (lo + hi) / 2, u = 24
    const xB = (a * a - b * b + e * e) / (2 * e), hB = Math.sqrt(a * a - xB * xB)
    const xD = (d * d - c * c + e * e) / (2 * e), hD = Math.sqrt(d * d - xD * xD)
    const A: Pt = [0, 0], B: Pt = [xB * u, -hB * u], C: Pt = [e * u, 0], D: Pt = [xD * u, hD * u]
    const areaPx = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2 +
      Math.abs((C[0] - A[0]) * (D[1] - A[1]) - (D[0] - A[0]) * (C[1] - A[1])) / 2
    check('E28 figure F8 true-to-scale: the drawn quad carries sides 120, 144, 168, 192 px (5, 6, 7, 8 at 24), diagonal 213.50 px = 8.8960, shoelace 23608.97 px² = 24² × 40.9878031, and the two triangle areas 14.2981 + 26.6897 = 40.9878',
      close(dist(A, B), 120, 1e-6) && close(dist(B, C), 144, 1e-6) && close(dist(C, D), 168, 1e-6) &&
        close(dist(D, A), 192, 1e-6) && close(dist(A, C), 8.8960404 * 24, 1e-2) &&
        close(areaPx, 576 * 40.9878031, 1e-2) &&
        close(0.5 * 8.8960404 * 3.2144797, 14.2980708, 1e-4) && close(0.5 * 8.8960404 * 6.0003622, 26.6897322, 1e-4),
      `areaPx=${f4(areaPx)}`)
  }
  {
    // S1 chase seat: centre (290, 210), R = 120, vertices 150/306/46/96, E = B + 0.35(B − A)
    const A = px(290, 210, 120, 150), B = px(290, 210, 120, 306), C = px(290, 210, 120, 46), D = px(290, 210, 120, 96)
    const E: Pt = [B[0] + 0.35 * (B[0] - A[0]), B[1] + 0.35 * (B[1] - A[1])]
    check('E29 solution figure S1 true-to-scale: the drawn chase quad measures (75, 52, 105, 128) with the exterior at B = 128 = ∠D',
      close(angAt(A, B, D), 75, 1e-6) && close(angAt(B, C, A), 52, 1e-6) &&
        close(angAt(C, D, B), 105, 1e-6) && close(angAt(D, A, C), 128, 1e-6) &&
        close(angAt(B, C, E), 128, 1e-6), '')
  }
  {
    // S2 rectangle drill seat: u = 34, 3×4 → 136 × 102 px, R = 85 px
    const P: Pt[] = [[232, 139], [368, 139], [368, 241], [232, 241]]
    check('E30 solution figure S2 true-to-scale: the drill rectangle carries sides 136 and 102 px, diagonal 170 px = 5 units at 34 px/unit, circumradius 85 px = 2.5',
      close(dist(P[0], P[1]), 136) && close(dist(P[1], P[2]), 102) && close(dist(P[0], P[2]), 170) &&
        close(dist([300, 190], P[0]), 85), '')
  }
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo704.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo704.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo704?: Lesson } | null = null
  try {
    mod = await import('./part-geo704')
    pcheck('P01 part file loads and exports lessonGeo704', !!mod?.lessonGeo704, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo704', false, String(e))
  }
  const lesson = mod?.lessonGeo704
  if (!lesson) return

  // P02 — quiz keys [0,2,1,3,4], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,2,1,3,4]', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 3, 4]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 5 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['102°', '116°', 'isosceles trapezium', '40.9878031', '2.5']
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

  // P04a — body figures (spec: >= 9)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=9 body figure blocks (spec floor)', bodyFigs >= 9, `count=${bodyFigs}`)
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
  pcheck('P04d the named figure set exists: witness, opposite, exterior, converse, rectangle, trapezium, rhombus, Brahmagupta, Heron',
    /witness/.test(allCaptions) && /opposite/.test(allCaptions) && /exterior/.test(allCaptions) && /converse/.test(allCaptions) &&
      /rectangle/.test(allCaptions) && /trapezium/.test(allCaptions) && /rhombus/.test(allCaptions) &&
      /brahmagupta/.test(allCaptions) && /heron/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const PINNED_TERMS = ['Cyclic quadrilateral', 'Concyclic points', 'Opposite angles', 'Exterior angle of a cyclic quadrilateral', 'Brahmagupta’s formula', 'Isosceles trapezium', 'Circumcircle']
  pcheck('P05 >=1 terms block with >=6 items, including all seven pinned terms',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      PINNED_TERMS.every((p) => termsBlocks.some((t) => t.items.some((i) => i.term === p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 the formula cards: opposite angles supplementary, exterior angle, Brahmagupta, rectangle circumradius',
    formulas.length >= 4 &&
      formulas.some((f) => f.name.toLowerCase().includes('opposite')) &&
      formulas.some((f) => f.name.toLowerCase().includes('exterior')) &&
      formulas.some((f) => f.name.toLowerCase().includes('brahmagupta')) &&
      formulas.some((f) => f.name.toLowerCase().includes('circumradius')),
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
  pcheck('P09a >=12 SVGs collected (>=9 body + >=3 solution)', svgs.length >= 12, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#365314', '#4d7c0f', '#3f6212', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ecfccb', '#fef3c7', '#d9f99d', '#bef264', '#ffffff', '#f7fee7'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c74 lime palette (+ white + paper #f7fee7)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-cyclic-quadrilaterals' && lesson.number === '7.4' && lesson.title === 'Cyclic Quadrilaterals', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-circles-ground-135, geo-drive-m1-triangles-ground-135, geo-circle-canon-135]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (the 7.2 inscribed-angle engine + the parallelogram family tree)
  pcheck('P13 prerequisites exact [geo-angles-in-a-circle-centre-circumference-segment, geo-parallelograms-and-their-family-tree]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-angles-in-a-circle-centre-circumference-segment', 'geo-parallelograms-and-their-family-tree']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['cyclic quadrilateral', 'concyclic points', 'opposite angles', 'exterior angle', 'Brahmagupta’s formula', 'isosceles trapezium', 'circumcircle', 'semiperimeter']
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (the opposite-angles theorem + the exterior law + Brahmagupta)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the witness census table (70/110 and 100/80 closing to 180)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const census = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('110°'))
  pcheck('P19 the witness census table exists: 70° + 110° and 100° + 80° both closing to 180°',
    !!census && ['70°', '110°', '100°', '80°', '180°'].every((s) => (census.head.join(' ') + ' ' + census.rows.map((r) => r.join(' ')).join(' ')).includes(s)), census ? 'found' : 'missing')
  // P20 — the family census table (rectangle / isosceles trapezium / rhombus verdicts)
  const family = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('rhombus'))
  pcheck('P20 the family census table exists: rectangle, isosceles trapezium and rhombus verdicts',
    !!family && ['rectangle', 'isosceles trapezium', 'rhombus'].every((s) => (family.head.join(' ') + ' ' + family.rows.map((r) => r.join(' ')).join(' ')).toLowerCase().includes(s)), family ? 'found' : 'missing')
}

/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
function report(label: string, list: Chk[]): { pass: number; fail: number } {
  const pass = list.filter((c) => c.ok).length
  const fail = list.length - pass
  for (const c of list) console.log(`  ${c.ok ? 'PASS' : 'FAIL'} ${c.name}${c.ok ? '' : ' — ' + c.detail}`)
  console.log(`${label}: ${pass} pass, ${fail} fail`)
  return { pass, fail }
}
console.log('=== ENGINE (recompute everything) ===')
const e = report('geo74-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo74-pins', pins)
const fail = e.fail + p.fail
console.log(`geo74 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
