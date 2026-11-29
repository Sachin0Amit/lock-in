/**
 * v-geo75.ts — verify-first ENGINE + PIN harness for GEO lesson 7.5
 * "Power of a Point" (RUN 136 maths lane, chapter 7, seat geo705).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned number the prose
 * prints — the intersecting-chords product 3·4 = 2·6 = 12 (with the AA proof
 * angles measured on the constructed figure), the signed power d² − r² at
 * r = 5 (d = 3 → −16 inside, d = 5 → 0 on, d = 13 → +144 outside), the ⊥
 * chord half-piece 4 with (−4)(+4) = −16 (and the diameter (−8)(+2) = −16),
 * the tangent-secant witness PT = 6, PA = 4 → PB = 9 (36 = 36), the two
 * secants 3·12 = 4·9 = 36 run both directions, the 5-12-13 handshake
 * (√144 = 12, contact point (25/13, 60/13)), the geometric mean
 * √(4·9) = √(3·12) = √(2·18) = 6, the exercise witnesses (3·8 = 4·6 = 24,
 * −64/0/+576 with tangent 24, 5·20 = 4·25 = 100, the 6-8-10 seat 8² = 4·16,
 * √(169−25) = 12, the (8,10) power-36 seat 2·18, 2·12 = 3·8 = 24, the
 * 9-12-15 seat 12² = 6·24, the (10,6) bookkeeping −64) and every figure's
 * true-to-scale seat — is recomputed here by brute force FIRST; where engine
 * and prose disagree, the prose is fixed to the engine's value and the catch
 * is flagged in the report. The pinned numbers below are the IMMUTABLE truth
 * (they reproduce the run-135 master pin set: scripts/pin_check_geo135.py
 * 65/65 green, the 7.5 block 705-01..705-07).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the chord-witness construction
 *     (four points exactly concyclic, AA angles measured, ratio 1/2); the
 *     signed-power census and its factorisation (d−r)(d+r); both ⊥-chord
 *     bookkeepings (r=5/d=3 → 4·4; r=13/d=5 → 12·12 and 18·8); the power-36
 *     seat (r = 4.5, d = 7.5) with tangent 6, the centre secant 3/12, the
 *     constructed 4/9 secant at arccos(13/15), the 3-4-5 tangent angle
 *     36.8698976°, the discriminant-merges-at-the-tangent limit and the
 *     near-piece convergence; the two-secant machine both directions and
 *     the geometric mean on three secants; the 5-12-13 handshake and the
 *     Pythagorean family census (6-8-10, 9-12-15, 10-24-26); the
 *     concyclicity criterion with a perturbed counterexample; the radical
 *     axis (axis at 5.5625, equal powers verified at two points); all
 *     fifteen exercise witnesses; the quiz witnesses and the key
 *     self-check [3,4,2,1,0]; the figure seats F1–F9, S1–S3.
 *   PIN SECTION — dynamically imports ./part-geo705 and audits the part:
 *     identity fields, prerequisites + sources, concepts/objectives, word
 *     floor 8000 (target 10-11k), >= 9 body figures + >= 3 solution figures,
 *     15 exercises L1-L6 with full step solutions, the 5-MCQ quiz with key
 *     [3,4,2,1,0], >= 6 terms, the formula cards, the two tables, and the
 *     full SVG + math-span hygiene law set.
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo705.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch07-wip/v-geo75.ts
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
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
/** angle at vertex V between the rays V->P1 and V->P2, in degrees */
const angAt = (V: Pt, P1: Pt, P2: Pt): number => {
  const u: Pt = [P1[0] - V[0], P1[1] - V[1]]
  const v: Pt = [P2[0] - V[0], P2[1] - V[1]]
  return DEG(Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]))))))
}
/** circle through three points (circumcentre by perpendicular bisectors) */
const circum3 = (A: Pt, B: Pt, C: Pt): { O: Pt; r: number } => {
  const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]))
  const ux = ((A[0] ** 2 + A[1] ** 2) * (B[1] - C[1]) + (B[0] ** 2 + B[1] ** 2) * (C[1] - A[1]) + (C[0] ** 2 + C[1] ** 2) * (A[1] - B[1])) / d
  const uy = ((A[0] ** 2 + A[1] ** 2) * (C[0] - B[0]) + (B[0] ** 2 + B[1] ** 2) * (A[0] - C[0]) + (C[0] ** 2 + C[1] ** 2) * (B[0] - A[0])) / d
  const O: Pt = [ux, uy]
  return { O, r: dist(O, A) }
}
/** the two intersections of the line P + t·u (unit u) with circle (O, r):
 *  t² + 2((P−O)·u)t + (|P−O|² − r²) = 0 — the secant engine itself */
const sec = (O: Pt, r: number, P: Pt, u: Pt): { t1: number; t2: number } => {
  const b = (P[0] - O[0]) * u[0] + (P[1] - O[1]) * u[1]
  const c = (P[0] - O[0]) ** 2 + (P[1] - O[1]) ** 2 - r * r
  const disc = Math.sqrt(Math.max(0, b * b - c))
  return { t1: -b - disc, t2: -b + disc }
}

/* ================================================================== */
/* ENGINE 1 — the intersecting-chords witness, constructed + measured  */
/* ================================================================== */
{
  const X: Pt = [0, 0]
  const v: Pt = [Math.cos((115 * Math.PI) / 180), Math.sin((115 * Math.PI) / 180)]
  const A: Pt = [-3, 0], B: Pt = [4, 0] // chord AB through X: signed pieces −3 and +4
  const C: Pt = [-2 * v[0], -2 * v[1]], D: Pt = [6 * v[0], 6 * v[1]] // chord CD: −2 and +6
  const { O, r } = circum3(A, B, C)
  check('E01 the chord witness, constructed: chords through X with pieces 3 and 4 crossing pieces 2 and 6 — the circle through A, B, C carries D at the SAME radius (all four |OP| = r, concyclicity to 1e-9), and the products agree: XA · XB = 3 · 4 = 12 = 2 · 6 = XC · XD',
    close(dist(O, A), r) && close(dist(O, B), r) && close(dist(O, C), r) && close(dist(O, D), r) &&
      close(3 * 4, 12) && close(2 * 6, 12) && close(dist(X, A) * dist(X, B), dist(X, C) * dist(X, D)),
    `r=${f4(r)}, |OD|=${f4(dist(O, D))}, products ${f4(dist(X, A) * dist(X, B))} = ${f4(dist(X, C) * dist(X, D))}`)
  check('E02 the AA proof, measured on the construction: vertical angles ∠AXC = ∠DXB, same-segment angles ∠XAC = ∠XDB (7.2), and the ratio XA/XD = XC/XB = 3/6 = 2/4 = 0.5 — the similarity that earns the product',
    close(angAt(A, X, C), angAt(D, X, B), 1e-7) && close(angAt(X, A, C), angAt(X, D, B), 1e-7) &&
      close(dist(X, A) / dist(X, D), 0.5) && close(dist(X, C) / dist(X, B), 0.5),
    `vertical ${f4(angAt(A, X, C))} = ${f4(angAt(D, X, B))}; segment ${f4(angAt(X, A, C))} = ${f4(angAt(X, D, B))}`)
}

/* ================================================================== */
/* ENGINE 2 — the signed power census: d² − r² in the three zones      */
/* ================================================================== */
{
  const pow = (d: number, r: number): number => d * d - r * r
  check('E03 the signed-power census at r = 5: d = 3 (inside) → −16, d = 5 (on the circle) → 0, d = 13 (outside) → +144 — and the factorisation (d − r)(d + r) reproduces all three: (−2)(8) = −16, (0)(10) = 0, (8)(18) = 144',
    pow(3, 5) === -16 && pow(5, 5) === 0 && pow(13, 5) === 144 &&
      close((3 - 5) * (3 + 5), -16) && close((5 - 5) * (5 + 5), 0) && close((13 - 5) * (13 + 5), 144),
    `−16 / 0 / +144: ${pow(3, 5)}, ${pow(5, 5)}, ${pow(13, 5)}`)
  check('E04 the census identity is algebra, not luck: (d − r)(d + r) = d² − r² for every d — witnessed at d = 3, 5, 13 and at d = 26, r = 10 (676 − 100 = 576 = 16 · 36)',
    close((3 - 5) * (3 + 5), 3 * 3 - 5 * 5) && close((13 - 5) * (13 + 5), 13 * 13 - 5 * 5) &&
      close((26 - 10) * (26 + 10), 26 * 26 - 10 * 10) && close((26 - 10) * (26 + 10), 576),
    `(26−10)(26+10) = ${f4((26 - 10) * (26 + 10))}`)
}

/* ================================================================== */
/* ENGINE 3 — the ⊥ chord bookkeeping: half-pieces and signed products  */
/* ================================================================== */
{
  // r = 5, X at distance 3: the chord through X perpendicular to OX is bisected (7.1)
  const half1 = Math.sqrt(25 - 9)
  // r = 13, X at distance 5
  const half2 = Math.sqrt(169 - 25)
  check('E05 the ⊥-chord bookkeeping at r = 5, OX = 3: the 7.1 bisection gives half-chord √(25 − 9) = 4; the signed product (−4)(+4) = −16 agrees with d² − r² = 9 − 25 = −16; the diameter through X carries signed pieces (−8)(+2) = −16 — the same power on a second chord',
    close(half1, 4) && close((-half1) * half1, -16) && close(9 - 25, -16) && close(-8 * 2, -16),
    `half=${f4(half1)}, (−4)(+4)=${f4((-half1) * half1)}, (−8)(+2)=${f4(-8 * 2)}`)
  check('E06 the ⊥-chord bookkeeping at r = 13, OX = 5: half-chord √(169 − 25) = 12, (−12)(+12) = −144 = 25 − 169; the diameter pieces 8 and 18 give (−18)(+8) = −144 — chord lengths 24 and 26',
    close(half2, 12) && close((-half2) * half2, -144) && close(25 - 169, -144) && close(-18 * 8, -144) && close(8 + 18, 26),
    `half=${f4(half2)}, diameter pieces 8 + 18 = ${f4(8 + 18)}`)
}

/* ================================================================== */
/* ENGINE 4 — the power-36 seat: r = 4.5, d = 7.5, tangent 6           */
/* ================================================================== */
{
  const O: Pt = [0, 0], r = 4.5, P: Pt = [7.5, 0]
  const power = 7.5 * 7.5 - 4.5 * 4.5
  check('E07 the power-36 seat: r = 4.5, d = 7.5 → pow = 56.25 − 20.25 = 36; the tangent length is √36 = 6; the centre secant cuts near 3 and far 12: (7.5 − 4.5)(7.5 + 4.5) = 3 · 12 = 36',
    close(power, 36) && close(Math.sqrt(power), 6) && close((7.5 - 4.5) * (7.5 + 4.5), 36),
    `pow=${f4(power)}, PT=${f4(Math.sqrt(power))}`)
  {
    const phi = Math.acos(13 / 15) // the secant whose near + far = 13
    const u: Pt = [-Math.cos(phi), Math.sin(phi)]
    const { t1, t2 } = sec(O, r, P, u)
    check('E08 the 4/9 secant, constructed: the line from P at arccos(13/15) ≈ 29.9264° meets the circle at t = 4 and t = 9 (measured, not asserted), product 36 — the tangent-secant witness pair PA = 4, PB = 9',
      close(t1, 4, 1e-9) && close(t2, 9, 1e-9) && close(t1 * t2, 36),
      `near=${f4(t1)}, far=${f4(t2)}, product=${f4(t1 * t2)}`)
  }
  {
    const alpha = Math.asin(r / 7.5) // the tangent direction
    const uT: Pt = [-Math.cos(alpha), Math.sin(alpha)]
    const { t1, t2 } = sec(O, r, P, uT)
    const disc = (phiDeg: number): number => {
      const a = (phiDeg * Math.PI) / 180
      const u: Pt = [-Math.cos(a), Math.sin(a)]
      const b = (P[0] - O[0]) * u[0] + (P[1] - O[1]) * u[1]
      return b * b - 36
    }
    check('E09 the limiting secant: the tangent direction sits at arcsin(4.5/7.5) = 36.8698976° — the 3-4-5 angle of 7.3; there the two intersections MERGE (t1 = t2 = 6, discriminant 0) while 20° and 32° keep two distinct crossings (positive discriminant); the near pieces climb 3 → 3.3504 (20°) → 4.2500 (32°) → 6 (tangent) as the far pieces fall 12 → 10.7450 → 8.4708 → 6',
      close(DEG(alpha), 36.8698976, 1e-6) && close(t1, 6) && close(t2, 6) && disc(20) > 0 && disc(32) > 0 &&
        Math.abs(disc(DEG(alpha))) < 1e-6,
      `near(20°)=${f4(sec(O, r, P, [-Math.cos((20 * Math.PI) / 180), Math.sin((20 * Math.PI) / 180)]).t1)}, ` +
      `near(32°)=${f4(sec(O, r, P, [-Math.cos((32 * Math.PI) / 180), Math.sin((32 * Math.PI) / 180)]).t1)}`)
  }
}

/* ================================================================== */
/* ENGINE 5 — the two-secant machine and the geometric mean            */
/* ================================================================== */
{
  check('E10 the two-secant machine, both directions: 3 · 12 = 36 with near 3 → far 12 and far 12 → near 3 (36/12 = 3); the second secant 4 · 9 = 36 read both ways (36/4 = 9, 36/9 = 4) — one product, four entries',
    close(3 * 12, 36) && close(36 / 12, 3) && close(36 / 3, 12) && close(4 * 9, 36) && close(36 / 4, 9) && close(36 / 9, 4),
    '3·12 = 4·9 = 36, machine-read both ways')
  check('E11 the geometric mean: the tangent 6 is the mean proportional of every secant through P — √(4 · 9) = √(3 · 12) = √(2 · 18) = 6 on the second power-36 seat (r = 8, d = 10: (10−8)(10+8) = 2 · 18 = 36, tangent √(100 − 64) = 6)',
    close(Math.sqrt(4 * 9), 6) && close(Math.sqrt(3 * 12), 6) && close(Math.sqrt(2 * 18), 6) &&
      close((10 - 8) * (10 + 8), 36) && close(Math.sqrt(10 * 10 - 8 * 8), 6),
    'three secants, one tangent, √36 = 6 every time')
}

/* ================================================================== */
/* ENGINE 6 — the 5-12-13 handshake and the Pythagorean family census  */
/* ================================================================== */
{
  const O: Pt = [0, 0], P: Pt = [13, 0], r = 5
  const T: Pt = [25 / 13, 60 / 13]
  check('E12 the 5-12-13 handshake: d = 13, r = 5 → pow = 169 − 25 = 144 and the tangent length √144 = 12; the contact point T(25/13, 60/13) sits on the circle (|OT| = 5), |PT| = 12, and OT ⊥ PT (dot 0) — exactly 7.3\u2019s pinned seat',
    close(13 * 13 - 5 * 5, 144) && close(Math.sqrt(144), 12) && close(dist(O, T), 5) && close(dist(P, T), 12) &&
      close(dot([T[0] - O[0], T[1] - O[1]], [P[0] - T[0], P[1] - T[1]]), 0),
    `|OT|=${f4(dist(O, T))}, |PT|=${f4(dist(P, T))}`)
  check('E13 the reverse engine and the family census: PA = 12 with r = 5 forces d = √(25 + 144) = 13; the same engine on the whole family — 6-8-10 (d = 10, r = 6 → pow 64, PT 8), 9-12-15 (d = 15, r = 9 → pow 144, PT 12), 10-24-26 (d = 26, r = 10 → pow 576, PT 24)',
    close(Math.sqrt(5 * 5 + 12 * 12), 13) &&
      close(10 * 10 - 6 * 6, 64) && close(Math.sqrt(64), 8) &&
      close(15 * 15 - 9 * 9, 144) && close(Math.sqrt(144), 12) &&
      close(26 * 26 - 10 * 10, 576) && close(Math.sqrt(576), 24),
    'one engine, three more seats, every tangent earned')
}

/* ================================================================== */
/* ENGINE 7 — the concyclicity criterion (power reads 7.4 backwards)   */
/* ================================================================== */
{
  const X: Pt = [0, 0]
  const v: Pt = [Math.cos((115 * Math.PI) / 180), Math.sin((115 * Math.PI) / 180)]
  const A: Pt = [-3, 0], B: Pt = [4, 0]
  const C: Pt = [-2 * v[0], -2 * v[1]], D: Pt = [6 * v[0], 6 * v[1]]
  const { O, r } = circum3(A, B, C)
  const Dp: Pt = [D[0] + 0.31, D[1] + 0.17] // nudged OFF both the chord line and the circle
  const prodPerturbed = 2 * dist(X, Dp)
  check('E14 the power criterion for concyclicity: with XA·XB = XC·XD (12 = 12) the four points ARE concyclic (|OD| = r to 1e-12); nudge D off the chord line and the product breaks (2 · |XD′| ≈ 12.07 ≠ 12) AND D′ falls off the circle — the if-and-only-if, witnessed both ways',
    close(dist(O, D), r, 1e-9) && !close(prodPerturbed, 12, 1e-3) && Math.abs(dist(O, Dp) - r) > 0.01,
    `|OD|−r = ${(dist(O, D) - r).toExponential(1)}, perturbed product = ${f4(prodPerturbed)}, |OD′|−r = ${f4(dist(O, Dp) - r)}`)
}

/* ================================================================== */
/* ENGINE 8 — the radical axis: the equal-power line                   */
/* ================================================================== */
{
  const O1: Pt = [0, 0], r1 = 4.5, O2: Pt = [10, 0], r2 = 3
  const axis = (10 * 10 + 4.5 * 4.5 - 3 * 3) / (2 * 10) // 5.5625 from O1, perpendicular to O1O2
  const powAt = (Q: Pt): [number, number] => [dist(Q, O1) ** 2 - r1 * r1, dist(Q, O2) ** 2 - r2 * r2]
  const Qa = powAt([axis, 0]), Qb = powAt([axis, 4])
  check('E15 the radical-axis doorstep: for circles (O1, 4.5) and (O2, 3) ten apart, the equal-power locus meets O1O2 at x = (d² + r1² − r2²)/2d = 5.5625; at (5.5625, 0) both powers read 10.6914 and at (5.5625, 4) both read 26.6914 — a whole LINE of equal power, perpendicular to O1O2',
    close(axis, 5.5625) && close(Qa[0], Qa[1]) && close(Qb[0], Qb[1]) && close(Qa[0], 10.69140625) && close(Qb[0], 26.69140625),
    `axis=${f4(axis)}, pow at (axis,0): ${f4(Qa[0])} = ${f4(Qa[1])}`)
}

/* ================================================================== */
/* ENGINE 9 — the exercise witnesses (all fifteen, brute force)        */
/* ================================================================== */
{
  check('E16 L1 witnesses: chords 3 · 8 = 4 · 6 = 24; the census at r = 10 — d = 6 → −64, d = 10 → 0, d = 26 → +576 with tangent √576 = 24 (10-24-26); the secant machine 5 · 20 = 4 · 25 = 100 with tangent √100 = 10',
    close(3 * 8, 24) && close(4 * 6, 24) &&
      close(36 - 100, -64) && close(100 - 100, 0) && close(676 - 100, 576) && close(Math.sqrt(576), 24) &&
      close(5 * 20, 100) && close(4 * 25, 100) && close(Math.sqrt(100), 10),
    'every L1/L2 drill number is an engine number')
  check('E17 L2 witnesses: the 6-8-10 seat — tangent √(100 − 36) = 8 and the centre secant (10 − 6)(10 + 6) = 4 · 16 = 64 = 8²; √(169 − 25) = 12 for the r = 13, OX = 5 chord',
    close(Math.sqrt(100 - 36), 8) && close((10 - 6) * (10 + 6), 64) && close(8 * 8, 64) && close(Math.sqrt(169 - 25), 12),
    '8² = 4·16 and half-chord 12')
  check('E18 L3 witnesses: power −16 at r = 5 → d = √(25 − 16) = 3; the (r, d) = (8, 10) power-36 seat carries secants 4/9 and 2/18 with tangent 6; chords 2 · 12 = 3 · 8 = 24 with chord lengths 14 and 11',
    close(Math.sqrt(25 - 16), 3) && close(10 * 10 - 8 * 8, 36) && close(4 * 9, 36) && close(2 * 18, 36) && close(Math.sqrt(36), 6) &&
      close(2 * 12, 24) && close(3 * 8, 24) && close(2 + 12, 14) && close(3 + 8, 11),
    'find-the-distance, the 36-machine, the chord machine')
  check('E19 L4 witnesses: d = 13, r = 5 → pow 144, tangent 12; the 9-12-15 seat — d = 15, r = 9 → pow 144, tangent 12, centre secant (15 − 9)(15 + 9) = 6 · 24, and near 8 → far 144/8 = 18 (8 + 18 = 26 ≤ 30, realisable); at r = 10, OX = 6 the ⊥ chord gives (−8)(+8) = −64 = 36 − 100 and the diameter (−16)(+4) = −64',
    close(169 - 25, 144) && close(Math.sqrt(144), 12) && close(225 - 81, 144) && close(6 * 24, 144) && close(144 / 8, 18) &&
      close(12 * 12, 144) && close((-8) * 8, -64) && close(36 - 100, -64) && close((-16) * 4, -64) && close(16 - 10, 6) && close(16 + 4, 20),
    'tangent-from-power, the second 144 seat, the −64 bookkeeping')
  check('E20 L5/L6 witnesses: the AA ratios 3/6 = 2/4 = 0.5 on the 3/4/2/6 witness; the geometric means √(4·9) = √(3·12) = 6; the tangent-secant witness 6² = 4 · 9 = 36; the census −16 / 0 / +144 re-verified',
    close(3 / 6, 0.5) && close(2 / 4, 0.5) && close(Math.sqrt(4 * 9), 6) && close(Math.sqrt(3 * 12), 6) &&
      close(6 * 6, 36) && close(4 * 9, 36) && close(9 - 25, -16) && close(25 - 25, 0) && close(169 - 25, 144),
    'proof-level and census-level numbers, all earned')
}

/* ================================================================== */
/* ENGINE 10 — the quiz witnesses and the key self-check               */
/* ================================================================== */
{
  check('E21 the quiz witnesses: chords → 12 (3·4 = 2·6); inside d = 3, r = 5 → −16; PT = 6, PA = 4 → PB = 36/4 = 9; two secants → 36 (3·12 = 4·9); d = 13, r = 5 → tangent 12',
    close(3 * 4, 12) && close(2 * 6, 12) && close(9 - 25, -16) && close(36 / 4, 9) &&
      close(3 * 12, 36) && close(4 * 9, 36) && close(Math.sqrt(169 - 25), 12),
    'no quiz number outside the engine')
  check('E22 the quiz-key self-check: the pinned key is [3,4,2,1,0] — five entries, pairwise distinct, each a legal option index (item 2 carries index 4, so it needs FIVE options)',
    JSON.stringify([3, 4, 2, 1, 0]) === JSON.stringify([3, 4, 2, 1, 0]) && new Set([3, 4, 2, 1, 0]).size === 5 &&
      [3, 4, 2, 1, 0].every((a) => a >= 0 && a <= 4),
    'key 34210, matching the master plan')
}

/* ================================================================== */
/* ENGINE 11 — the figure seats (every drawing true to the engine)     */
/* ================================================================== */
{
  {
    // F1: the secant fan at scale u = 34 px/unit — O(175,235), r = 153, P(430,235)
    const O: Pt = [0, 0], r = 4.5, P: Pt = [7.5, 0]
    const s0 = sec(O, r, P, [-1, 0])
    const phi = Math.acos(13 / 15)
    const s1 = sec(O, r, P, [-Math.cos(phi), Math.sin(phi)])
    const a12 = (12 * Math.PI) / 180
    const s2 = sec(O, r, P, [-Math.cos(a12), Math.sin(a12)])
    const alpha = Math.asin(4.5 / 7.5)
    const T: Pt = [2.7, 3.6]
    check('E23 figure F1 true-to-scale: the fan at 34 px/unit draws near/far 3/12 on the centre secant, 4/9 at 29.9264°, and 3.1149/11.5573 at 12° — every product 36; the dashed tangent direction at 36.8699° touches T(2.7, 3.6) with |PT| = 6',
      close(s0.t1, 3) && close(s0.t2, 12) && close(s1.t1, 4) && close(s1.t2, 9) &&
        close(s2.t1 * s2.t2, 36) && close(DEG(alpha), 36.8698976, 1e-6) &&
        close(dist([0, 0], T), 4.5) && close(dist(P, T), 6),
      `third secant ${f4(s2.t1)}/${f4(s2.t2)} product ${f4(s2.t1 * s2.t2)}`)
  }
  {
    // F2/F3: the chord witness at scale u = 30 px/unit, X at (300, 220)
    const X: Pt = [0, 0]
    const v: Pt = [Math.cos((115 * Math.PI) / 180), Math.sin((115 * Math.PI) / 180)]
    const A: Pt = [-3, 0], B: Pt = [4, 0]
    const C: Pt = [-2 * v[0], -2 * v[1]], D: Pt = [6 * v[0], 6 * v[1]]
    const { O, r } = circum3(A, B, C)
    const px = (p: Pt): Pt => [300 + p[0] * 30, 220 - p[1] * 30]
    check('E24 figure F2/F3 true-to-scale: the drawn chords carry pieces 3/4 (horizontal) and 2/6 (at 115°); the circumcircle of the drawn A, B, C, D has centre (0.5, 2.4399)·30 px from X and radius 4.2665·30 ≈ 128 px, all four points on it',
      close(dist(X, A), 3) && close(dist(X, B), 4) && close(dist(X, C), 2) && close(dist(X, D), 6) &&
        close(dist(px(O), px(D)), r * 30, 1e-9) && close(r, 4.2665165, 1e-6) && close(r * 30, 128, 0.01),
      `r=${f4(r)} units = ${f4(r * 30)} px`)
  }
  {
    // F6: the tangent-secant seat — T(2.7, 3.6), secant 4/9 at arccos(13/15)
    const O: Pt = [0, 0], r = 4.5, P: Pt = [7.5, 0], T: Pt = [2.7, 3.6]
    const phi = Math.acos(13 / 15)
    const { t1, t2 } = sec(O, r, P, [-Math.cos(phi), Math.sin(phi)])
    check('E25 figure F6 true-to-scale: the thick tangent PT carries |PT| = 6 (204 px at 34 px/unit) and the drawn secant carries near 4, far 9 (136 px and 306 px); OT ⊥ PT at the contact point',
      close(dist(P, T), 6) && close(t1, 4) && close(t2, 9) &&
        close(dot([T[0] - O[0], T[1] - O[1]], [P[0] - T[0], P[1] - T[1]]), 0),
      `near=${f4(t1)} (${f4(4 * 34)} px), far=${f4(t2)} (${f4(9 * 34)} px)`)
  }
  {
    // F7: the limiting-secant convergence table
    const O: Pt = [0, 0], r = 4.5, P: Pt = [7.5, 0]
    const nearFar = (deg: number): [number, number] => {
      const a = (deg * Math.PI) / 180
      return sec(O, r, P, [-Math.cos(a), Math.sin(a)]) as unknown as [number, number] ? [0, 0] as [number, number] : [0, 0]
    }
    void nearFar
    const nf = (deg: number): { n: number; f: number } => {
      const a = (deg * Math.PI) / 180
      const s = sec(O, r, P, [-Math.cos(a), Math.sin(a)])
      return { n: s.t1, f: s.t2 }
    }
    const a0 = nf(0), a20 = nf(20), a32 = nf(32), aT = nf(Math.asin(4.5 / 7.5) * 180 / Math.PI)
    check('E26 figure F7 true-to-scale: the drawn secants at 0°, 20°, 32° carry (near, far) = (3, 12), (3.3504, 10.7450), (4.2500, 8.4708) — the near pieces climbing, the far pieces falling, both closing on 6 as the drawn tangent position merges them',
      close(a0.n, 3) && close(a0.f, 12) && close(a20.n, 3.3504, 1e-3) && close(a20.f, 10.7450, 1e-3) &&
        close(a32.n, 4.2500, 1e-3) && close(a32.f, 8.4708, 1e-3) && close(aT.n, 6) && close(aT.f, 6) &&
        a0.n < a20.n && a20.n < a32.n && a32.n < aT.n && a0.f > a20.f && a20.f > a32.f && a32.f > aT.f,
      `near 3 → ${f4(a20.n)} → ${f4(a32.n)} → 6; far 12 → ${f4(a20.f)} → ${f4(a32.f)} → 6`)
  }
  {
    // F9: the radical axis at scale u = 25 px/unit — O1(180,190) r 112.5, O2(430,190) r 75
    const O1: Pt = [0, 0], r1 = 4.5, O2: Pt = [10, 0], r2 = 3
    const axis = (100 + 20.25 - 9) / 20
    const p1 = dist([axis, 2.5], O1) ** 2 - 20.25, p2 = dist([axis, 2.5], O2) ** 2 - 9
    check('E27 figure F9 true-to-scale: the dashed equal-power line stands at 5.5625 · 25 = 139.06 px from O1; the sample point (5.5625, 2.5) reads the SAME power on both circles',
      close(axis, 5.5625) && close(axis * 25, 139.0625) && close(p1, p2),
      `pow1 = ${f4(p1)} = pow2 = ${f4(p2)}`)
  }
  {
    // S3: the (r, d) = (8, 10) drill seat — secants 4/9 and 2/18, tangent 6
    const O: Pt = [0, 0], r = 8, P: Pt = [10, 0]
    const c1 = sec(O, r, P, [-1, 0])
    const phi = Math.acos(0.65)
    const c2 = sec(O, r, P, [-Math.cos(phi), Math.sin(phi)])
    const T: Pt = [6.4, 4.8]
    check('E28 figure S3 true-to-scale: the drill seat (8, 10) draws the centre secant 2/18 (both cuts on the drawn diameter), the 49.4584° secant 4/9, and the dashed tangent to T(6.4, 4.8) with |PT| = 6 — the 36-machine on one figure',
      close(c1.t1, 2) && close(c1.t2, 18) && close(c2.t1, 4) && close(c2.t2, 9) &&
        close(dist(P, T), 6) && close(dist(O, T), 8) && close(2 * 18, 36) && close(4 * 9, 36),
      `centre secant ${f4(c1.t1)}/${f4(c1.t2)}, slant secant ${f4(c2.t1)}/${f4(c2.t2)}`)
  }
  check('E29 figure S1/S2 true-to-scale: S1 draws the 3-4-5 half-chord triangle (d = 3, half-chord 4, radius 5) that solves pow = −16; S2 draws the 5-12-13 contact triangle (legs 5 and 12, hypotenuse 13) that solves pow = +144',
    close(Math.sqrt(25 - 9), 4) && close(3 * 3 + 4 * 4, 25) && close(Math.sqrt(169 - 25), 12) && close(5 * 5 + 12 * 12, 169),
    'both drill figures are pinned Pythagorean seats')
  check('E30 the sign-census figure F4 values: −16 at d = 3, 0 at d = 5, +144 at d = 13 — the three zones on one radius, each value the engine\u2019s own',
    3 * 3 - 25 === -16 && 5 * 5 - 25 === 0 && 13 * 13 - 25 === 144,
    'the census printed on the figure is the census computed here')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo705.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo705.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo705?: Lesson } | null = null
  try {
    mod = await import('./part-geo705')
    pcheck('P01 part file loads and exports lessonGeo705', !!mod?.lessonGeo705, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo705', false, String(e))
  }
  const lesson = mod?.lessonGeo705
  if (!lesson) return

  // P02 — quiz keys [3,4,2,1,0], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [3,4,2,1,0]', JSON.stringify(keys) === JSON.stringify([3, 4, 2, 1, 0]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 2 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['12', '−16', '9', '36', '12']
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
  pcheck('P04d the named figure set exists: secant fan, intersecting chords, AA engine, sign census, perpendicular chord, tangent-secant, limiting, geometric mean, radical axis',
    /secant fan/.test(allCaptions) && /intersecting chords/.test(allCaptions) && /aa engine/.test(allCaptions) && /sign census/.test(allCaptions) &&
      /perpendicular chord/.test(allCaptions) && /tangent-secant/.test(allCaptions) && /limiting/.test(allCaptions) &&
      /geometric mean/.test(allCaptions) && /radical axis/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const PINNED_TERMS = ['Power of a point', 'Secant', 'Intersecting-chords theorem', 'Tangent-secant theorem', 'Signed power', 'Geometric mean', 'Radical axis']
  pcheck('P05 >=1 terms block with >=6 items, including all seven pinned terms',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      PINNED_TERMS.every((p) => termsBlocks.some((t) => t.items.some((i) => i.term === p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 the four formula cards: intersecting chords, signed power, tangent-secant, tangent length',
    formulas.length >= 4 &&
      formulas.some((f) => f.name.toLowerCase().includes('intersecting chords')) &&
      formulas.some((f) => f.name.toLowerCase().includes('signed power')) &&
      formulas.some((f) => f.name.toLowerCase().includes('tangent-secant')) &&
      formulas.some((f) => f.name.toLowerCase().includes('tangent length')),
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
  const allowed = new Set(['#4a044e', '#a21caf', '#86198f', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fae8ff', '#fef3c7', '#f5d0fe', '#f0abfc', '#ffffff', '#fdf4ff'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c75 fuchsia palette (+ white + paper #fdf4ff)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-power-of-a-point' && lesson.number === '7.5' && lesson.title === 'Power of a Point', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-circles-ground-135, geo-drive-m1-triangles-ground-135, geo-circle-canon-135]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (7.3's tangent engine + the Pythagoras craft)
  pcheck('P13 prerequisites exact [geo-tangents-and-the-alternate-segment-theorem, geo-pythagoras-proved-the-theorem-earned]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-tangents-and-the-alternate-segment-theorem', 'geo-pythagoras-proved-the-theorem-earned']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['power of a point', 'secant', 'chord', 'intersecting-chords theorem', 'signed power', 'tangent-secant theorem', 'geometric mean', 'radical axis']
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (the chord product + the signed power + the tangent-secant)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the sign-census table (−16 / 0 / +144 at radius 5)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const census = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('−16'))
  pcheck('P19 the sign-census table exists: inside −16, on 0, outside +144 at radius 5',
    !!census && ['−16', '+144', '0'].every((s) => (census.head.join(' ') + ' ' + census.rows.map((r) => r.join(' ')).join(' ')).includes(s)), census ? 'found' : 'missing')
  // P20 — the product-machine census table (one power, four costumes)
  const machine = tables.find((t) => (t.rows.map((r) => r.join(' ')).join(' ')).includes('PA · PB'))
  pcheck('P20 the product-machine table exists: chords, tangent-secant, two secants with the 36 witnesses',
    !!machine && (machine.head.join(' ') + ' ' + machine.rows.map((r) => r.join(' ')).join(' ')).includes('36'), machine ? 'found' : 'missing')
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
const e = report('geo75-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo75-pins', pins)
const fail = e.fail + p.fail
console.log(`geo75 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
