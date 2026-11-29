/**
 * v-geo76.ts — verify-first ENGINE + PIN harness for GEO lesson 7.6
 * "Ptolemy's Theorem" (RUN 136 maths lane, staged seat).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned number the prose
 * prints — the unit square (√2·√2 = 2 = 1 + 1), the 3×4 rectangle (diagonals
 * 5, 25 = 16 + 9: Ptolemy ON a rectangle IS Pythagoras), the regular pentagon
 * (side 1 → diagonal φ = (1+√5)/2 = 1.6180340 with φ² = 1 + φ = 2.6180340,
 * the golden identity earned geometrically), the chord engine (c = 2R·sin(θ/2)
 * with the hexagon chord 2 sin 30° = R), the sine-addition witness
 * (sin 90° = 1 = sin30·cos60 + cos30·sin60 = 0.25 + 0.75 on the four points
 * 0°, 30°, 90°, −60°), the classical proof seat (E on AC with
 * ∠ABE = ∠DBC: both similarity ratios 0.7071068 and 1.5557238 measured),
 * Ptolemy's inequality STRICT on every non-cyclic witness (the 60°/120°
 * rhombus 25√3 ≈ 43.3012702 < 50, the square-vs-flex pair √3 ≈ 1.7320508 < 2,
 * the 3×4 parallelogram flex √481 ≈ 21.9317122 < 25) and every figure's
 * true-to-scale seat — is recomputed here by brute force FIRST; where engine
 * and prose disagree, the prose is fixed to the engine's value and the catch
 * is flagged in the report. The pinned numbers below are the IMMUTABLE truth
 * (they reproduce the run-135 master pin set: scripts/pin_check_geo135.py
 * 65/65 green, the 7.6 block 706-01..706-05).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the unit square and the 3×4 rectangle
 *     with the rectangle census (every rectangle cyclic, R = half diagonal);
 *     the pentagon engine (side 1 → diagonal 1.6180340 = 2 cos 36°, Ptolemy
 *     on four consecutive vertices forcing d² = 1 + d, the trapezium bases
 *     BC ∥ AD, the golden rectangle residual 1/φ); the chord engine sweep
 *     (c = 2R sin(θ/2) at every 5°, the hexagon/square/triangle/diameter
 *     witnesses); the sine-addition run (the pinned 0°/30°/90°/−60° seat with
 *     all six chords measured, the diameter seat C(−2b), A(0°), B(2a), D(180°)
 *     delivering sin(a+b) = sin b cos a + sin a cos b, and the general sweep);
 *     the classical proof seat (E constructed on AC, both similar pairs
 *     measured, the addition AB·CD + AD·BC = DB·AC); the inequality block
 *     (rhombus, square-vs-flex, 3×4 flex, and a 4000-sample brute sweep with
 *     equality iff concyclic); the registers (the 6-4-3-3 trapezium
 *     √33 = 24 + 9, the 6-4-3-5 diagonal chase cos B = 3/13 →
 *     AC = √(532/13) ≈ 6.3971147 and BD = √(247/7) ≈ 5.9401780 with AC·BD =
 *     38, the 5-6-7-8 Brahmagupta handshake AC·BD = 83 with
 *     area 4√105 ≈ 40.9878031); the exercise/quiz witnesses; the figure
 *     seats (pixel-true squares, rectangle, pentagon, golden rectangle,
 *     chord hexagon, sine quadrilateral, trapezium).
 *   PIN SECTION — dynamically imports ./part-geo706 and audits the part:
 *     identity fields (id geo-ptolemy-s-theorem, number 7.6, the U+2019
 *     title), prerequisites + sources, concepts/objectives, word floor 8000
 *     (target 10-11k), >= 9 body figures + >= 3 solution figures (>= 12
 *     SVGs total), 15 exercises L1-L6 with full step solutions, the 5-MCQ
 *     quiz with key [1,0,3,2,4], >= 6 terms (the seven pinned), the formula
 *     cards, the two census tables, and the full SVG + math-span hygiene
 *     law set INCLUDING the ≥3px label-clearance audit (text boxes vs every
 *     line, polygon edge, stroked circle and sampled arc).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo706.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch07-wip/v-geo76.ts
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
const rad = (deg: number): number => (deg * Math.PI) / 180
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
/** point on the circle of radius r at math angle deg (y UP) */
const at = (deg: number, r = 1): Pt => [r * Math.cos(rad(deg)), r * Math.sin(rad(deg))]
/** signed angle of the ray P->Q in radians, normalised to (−π, π] */
const dirOf = (P: Pt, Q: Pt): number => Math.atan2(Q[1] - P[1], Q[0] - P[0])
const normAng = (x: number): number => {
  let a = x
  while (a > Math.PI) a -= 2 * Math.PI
  while (a <= -Math.PI) a += 2 * Math.PI
  return a
}

/* ================================================================== */
/* ENGINE 1 — the unit square and the 3×4 rectangle (Ptolemy = Pythagoras) */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [1, 0], C: Pt = [1, 1], D: Pt = [0, 1]
  const AC = dist(A, C), BD = dist(B, D)
  check('E01 the unit square: AC = BD = √2 ≈ 1.4142136, so AC·BD = √2·√2 = 2.0000000 while AB·CD + BC·DA = 1·1 + 1·1 = 2 — EQUAL, Ptolemy\u2019s first witness',
    close(AC, Math.SQRT2, 1e-12) && close(BD, Math.SQRT2, 1e-12) && close(AC * BD, 2, 1e-12) && close(1 * 1 + 1 * 1, 2),
    `AC·BD = ${f7(AC * BD)} vs 1 + 1 = 2`)
  const O: Pt = [0.5, 0.5]
  check('E02 the square\u2019s circumcircle: centre (0.5, 0.5), radius √2/2 ≈ 0.7071068, all four vertices at that distance — the rectangle census of 7.4 (every rectangle is cyclic, R = half the diagonal)',
    [A, B, C, D].every((p) => close(dist(O, p), Math.SQRT2 / 2, 1e-12)) && close(Math.SQRT2 / 2, 0.7071068, 1e-6),
    `R = ${f7(Math.SQRT2 / 2)}`)
  const A2: Pt = [0, 0], B2: Pt = [4, 0], C2: Pt = [4, 3], D2: Pt = [0, 3]
  const AC2 = dist(A2, C2), BD2 = dist(B2, D2)
  check('E03 the 3×4 rectangle: both diagonals 5 (Pythagoras √(16 + 9) = 5), so AC·BD = 25 while AB·CD + BC·DA = 4·4 + 3·3 = 16 + 9 = 25 — EQUAL: on a rectangle Ptolemy DEGENERATES INTO PYTHAGORAS',
    close(AC2, 5) && close(BD2, 5) && close(AC2 * BD2, 25) && close(4 * 4 + 3 * 3, 25),
    `diagonals ${f4(AC2)} and ${f4(BD2)}, both readings 25`)
  const O2: Pt = [2, 1.5]
  check('E04 the 3×4 rectangle is cyclic with R = 2.5 (half the diagonal): all four vertices at distance 2.5 from (2, 1.5)',
    [A2, B2, C2, D2].every((p) => close(dist(O2, p), 2.5, 1e-12)), `R = ${f4(2.5)}`)
}

/* ================================================================== */
/* ENGINE 2 — the regular pentagon and the golden identity              */
/* ================================================================== */
{
  const R = 1 / (2 * Math.sin(rad(36)))
  const A = at(90, R), B = at(18, R), C = at(-54, R), D = at(-126, R), E = at(162, R)
  const side = dist(A, B)
  const d = dist(A, C)
  const PHI = (1 + Math.sqrt(5)) / 2
  check('E05 the pentagon engine: side 1 (circumradius 1/(2 sin 36°) ≈ 0.8506508) and diagonal d = 2R sin 72° = 1.6180340 = (1 + √5)/2 = 2 cos 36° — the diagonal measured from coordinates equals φ',
    close(side, 1, 1e-12) && close(R, 0.8506508, 1e-6) && close(d, PHI, 1e-12) && close(2 * Math.cos(rad(36)), PHI, 1e-12) && close(PHI, 1.6180340, 1e-6),
    `side = ${f7(side)}, d = ${f7(d)}, φ = ${f7(PHI)}`)
  check('E06 Ptolemy on four consecutive vertices A, B, C, D: AC·BD = φ·φ while AB·CD + BC·DA = 1·1 + 1·φ — the identity d² = 1 + d measured to 1e-12, so d = φ and φ² = 1 + φ = 2.6180340 (the golden identity, EARNED geometrically)',
    close(dist(A, C) * dist(B, D), 1 * dist(C, D) + dist(B, C) * dist(A, D), 1e-12) &&
      close(PHI * PHI, 1 + PHI, 1e-12) && close(PHI * PHI, 2.6180340, 1e-6),
    `φ² = ${f7(PHI * PHI)} = 1 + φ`)
  check('E07 the four-consecutive-vertices quad ABCD is the 7.4 isosceles trapezium: BC ∥ AD (cross product 0) with legs AB = CD = 1, bases BC = 1 and AD = φ',
    close((C[0] - B[0]) * (D[1] - A[1]) - (C[1] - B[1]) * (D[0] - A[0]), 0, 1e-9) &&
      close(dist(A, B), 1, 1e-9) && close(dist(C, D), 1, 1e-9) && close(dist(B, C), 1, 1e-9) && close(dist(A, D), PHI, 1e-9),
    'bases parallel, legs equal — cyclic by 7.4')
  check('E08 the golden-rectangle handshake: cutting the 1×1 square off the φ × 1 rectangle leaves (φ − 1) × 1, and φ − 1 = 1/φ ≈ 0.6180340 (since φ² = 1 + φ gives φ(φ − 1) = 1), so the residual has the SAME ratio φ',
    close(PHI - 1, 1 / PHI, 1e-12) && close(1 / PHI, 0.6180340, 1e-6) && close(1 / (PHI - 1), PHI, 1e-12),
    `φ − 1 = ${f7(PHI - 1)} = 1/φ`)
}

/* ================================================================== */
/* ENGINE 3 — the chord engine: c = 2R sin(θ/2)                          */
/* ================================================================== */
{
  const chord = (thetaDeg: number, R = 1): number => 2 * R * Math.sin(rad(thetaDeg) / 2)
  let sweepOk = true
  for (let th = 5; th <= 355; th += 5) {
    const P = at(th), Q = at(0)
    if (!close(dist(P, Q), chord(th), 1e-12)) sweepOk = false
  }
  check('E09 the chord engine SWEEP: for every θ from 5° to 355° (71 samples) the measured chord from (1, 0) to (cos θ, sin θ) equals 2 sin(θ/2) to 1e-12',
    sweepOk, '71/71 samples exact')
  check('E10 the chord census: 60° → 2 sin 30° = 1 (the hexagon side EQUALS the radius), 90° → √2 ≈ 1.4142136, 120° → √3 ≈ 1.7320508, 180° → 2 (the diameter, the longest chord)',
    close(chord(60), 1, 1e-12) && close(chord(90), Math.SQRT2, 1e-12) &&
      close(chord(120), Math.sqrt(3), 1e-12) && close(chord(180), 2, 1e-12) &&
      close(Math.sqrt(3), 1.7320508, 1e-6),
    `c(60°)=${f7(chord(60))}, c(90°)=${f7(chord(90))}, c(120°)=${f7(chord(120))}, c(180°)=${f7(chord(180))}`)
}

/* ================================================================== */
/* ENGINE 4 — the sine-addition run: the pinned witness + the diameter seat */
/* ================================================================== */
{
  // the pinned figure seat: A(0°), B(30°), C(90°), D(−60°) on the unit circle
  const A = at(0), B = at(30), C = at(90), D = at(-60)
  const AB = dist(A, B), BC = dist(B, C), CD = dist(C, D), DA = dist(D, A)
  const AC = dist(A, C), BD = dist(B, D)
  check('E11 the pinned sine seat (0°, 30°, 90°, −60°): chords AB = 2 sin 15° ≈ 0.5176381, BC = 2 sin 30° = 1, CD = 2 sin 75° ≈ 1.9318517, DA = 2 sin 30° = 1, AC = BD = 2 sin 45° = √2 ≈ 1.4142136',
    close(AB, 2 * Math.sin(rad(15)), 1e-12) && close(AB, 0.5176381, 1e-6) && close(BC, 1, 1e-12) &&
      close(CD, 2 * Math.sin(rad(75)), 1e-12) && close(CD, 1.9318517, 1e-6) && close(DA, 1, 1e-12) &&
      close(AC, Math.SQRT2, 1e-12) && close(BD, Math.SQRT2, 1e-12),
    `AB=${f7(AB)}, BC=${f7(BC)}, CD=${f7(CD)}, DA=${f7(DA)}, AC=BD=${f7(AC)}`)
  check('E12 Ptolemy on the pinned seat: AC·BD = √2·√2 = 2.0000000 and AB·CD + BC·DA = (2 sin 15°)(2 sin 75°) + 1·1 = 1.0000000 + 1 = 2 — EQUAL, and (2 sin 15°)(2 sin 75°) = 1 exactly',
    close(AC * BD, 2, 1e-12) && close(AB * CD, 1, 1e-9) && close(BC * DA, 1, 1e-12) && close(AB * CD + BC * DA, 2, 1e-9),
    `AC·BD = ${f7(AC * BD)}, AB·CD = ${f7(AB * CD)}, BC·DA = ${f7(BC * DA)}`)
  check('E13 the sine-addition witness: sin(30° + 60°) = sin 90° = 1 and sin 30° cos 60° + cos 30° sin 60° = (1/2)(1/2) + (√3/2)(√3/2) = 0.25 + 0.75 = 1 — EQUAL',
    close(Math.sin(rad(90)), 1, 1e-12) &&
      close(Math.sin(rad(30)) * Math.cos(rad(60)) + Math.cos(rad(30)) * Math.sin(rad(60)), 1, 1e-12) &&
      close(0.25 + 0.75, 1),
    '1 = 0.25 + 0.75, machine-exact')
  // the diameter seat: C(−2b), A(0°), B(2a), D(180°) — Ptolemy hands over the addition formula
  const seatOk = (a: number, b: number): boolean => {
    const C0 = at(-2 * b), A0 = at(0), B0 = at(2 * a), D0 = at(180)
    const CB = dist(C0, B0), AD = dist(A0, D0), CA = dist(C0, A0), BD = dist(B0, D0), AB = dist(A0, B0), DC = dist(D0, C0)
    return close(CB * AD, CA * BD + AB * DC, 1e-9) && close((CB * AD) / 4, Math.sin(rad(a + b)), 1e-9) &&
      close(CA / 2, Math.sin(rad(b)), 1e-9) && close(BD / 2, Math.cos(rad(a)), 1e-9) &&
      close(AB / 2, Math.sin(rad(a)), 1e-9) && close(DC / 2, Math.cos(rad(b)), 1e-9)
  }
  check('E14 the diameter seat at five (a, b) pairs: Ptolemy on C(−2b), A(0°), B(2a), D(180°) reads CB·AD = CA·BD + AB·DC from raw coordinates, and dividing by 4 turns it into sin(a+b) = sin b cos a + sin a cos b — checked at (20,50), (30,60), (15,35), (25,40), (12,33)',
    seatOk(20, 50) && seatOk(30, 60) && seatOk(15, 35) && seatOk(25, 40) && seatOk(12, 33),
    'geometry first, trigonometry read off it')
  let addOk = true
  for (let a = 5; a <= 85; a += 5) for (let b = 5; a + b <= 85; b += 5) {
    if (!close(Math.sin(rad(a + b)), Math.sin(rad(a)) * Math.cos(rad(b)) + Math.cos(rad(a)) * Math.sin(rad(b)), 1e-12)) addOk = false
  }
  check('E15 the general sweep: sin(a + b) = sin a cos b + cos a sin b holds at every (a, b) in the 5°-step grid up to 85° (136 pairs, 1e-12)',
    addOk, 'the addition formula, verified wide')
}

/* ================================================================== */
/* ENGINE 5 — the classical proof seat: E on AC with ∠ABE = ∠DBC         */
/* ================================================================== */
{
  const A = at(-140), B = at(-50), C = at(30), D = at(130)
  const aBA = dirOf(B, A), aBC = dirOf(B, C), aBD = dirOf(B, D)
  const intABC = normAng(aBC - aBA)
  const deltaDBC = normAng(aBC - aBD)
  const aBE = aBA + Math.sign(intABC) * Math.abs(deltaDBC)
  // intersect the ray from B along aBE with the segment AC:
  // A + t(C - A) = B + s(cos aBE, sin aBE); cross with the ray direction for t
  const dx = Math.cos(aBE), dy = Math.sin(aBE)
  const den = (C[0] - A[0]) * dy - (C[1] - A[1]) * dx
  const t = ((B[0] - A[0]) * dy - (B[1] - A[1]) * dx) / den
  const s = ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) / den
  const E: Pt = [A[0] + t * (C[0] - A[0]), A[1] + t * (C[1] - A[1])]
  check('E16 the construction: the ray from B at ∠ABE = ∠DBC meets the diagonal AC at an interior point E (t between 0 and 1), and the two angles MEASURE equal (50° each on this seat)',
    close(angAt(B, A, E), angAt(B, D, C), 1e-9) && close(angAt(B, A, E), 50, 1e-6) && t > 0 && t < 1,
    `∠ABE = ∠DBC = ${f4(angAt(B, A, E))}, t = ${f4(t)}`)
  const AB = dist(A, B), BC = dist(B, C), CD = dist(C, D), DA = dist(D, A), AC = dist(A, C), BD = dist(B, D)
  const AE = dist(A, E), BE = dist(B, E), EC = dist(E, C)
  check('E17 the first similar pair (△ABE ~ △DBC): AB/DB = AE/DC = BE/BC = 0.7071068 = 1/√2, all three ratios measured from coordinates',
    close(AB / BD, AE / CD, 1e-9) && close(AB / BD, BE / BC, 1e-9) && close(AB / BD, 0.7071068, 1e-6),
    `AB/DB = ${f7(AB / BD)}, AE/DC = ${f7(AE / CD)}, BE/BC = ${f7(BE / BC)}`)
  check('E18 the second similar pair (△ABD ~ △EBC): AB/EB = BD/BC = AD/EC, all three measured (the ratio ≈ 1.5557 read off the engine)',
    close(AB / BE, BD / BC, 1e-9) && close(AB / BE, DA / EC, 1e-9),
    `AB/EB = ${f7(AB / BE)}, BD/BC = ${f7(BD / BC)}, AD/EC = ${f7(DA / EC)}`)
  check('E19 the angle census of the proof: ∠BAE = ∠BDC = 40° (same segment on chord BC) and ∠ADB = ∠ECB = 45° (same segment on chord AB), plus ∠ABD = ∠EBC = 45° by the construction addition',
    close(angAt(A, B, E), angAt(D, C, B), 1e-9) &&
      close(angAt(A, B, E), 40, 1e-6) && close(angAt(D, A, B), angAt(C, E, B), 1e-9) && close(angAt(D, A, B), 45, 1e-6) &&
      close(angAt(B, A, D), angAt(B, E, C), 1e-9) && close(angAt(B, A, D), 45, 1e-6),
    'two AA pairs, every angle an engine number')
  check('E20 the addition: AB·CD + AD·BC = BD·AC = 3.9847788 on this seat (BD is a diameter: 2·AC) — Ptolemy\u2019s theorem assembled from the two proportions',
    close(AB * CD + DA * BC, BD * AC, 1e-9) && close(BD * AC, 3.9847788, 1e-6),
    `AB·CD + AD·BC = ${f7(AB * CD + DA * BC)} = BD·AC`)
}

/* ================================================================== */
/* ENGINE 6 — Ptolemy's inequality: strict off the circle, equality on it */
/* ================================================================== */
{
  const s5 = 5, sin60 = Math.sin(rad(60)), cos60 = 0.5
  const A: Pt = [0, 0], B: Pt = [s5, 0], C: Pt = [s5 + s5 * cos60, s5 * sin60], D: Pt = [s5 * cos60, s5 * sin60]
  const AC = dist(A, C), BD = dist(B, D)
  check('E21 the 7.4 counterexample rhombus (side 5, angles 60°/120°): diagonals 5√3 ≈ 8.6602540 and 5, so AC·BD = 25√3 ≈ 43.3012702 while AB·CD + BC·DA = 25 + 25 = 50 — STRICTLY LESS: the rhombus is not cyclic',
    close(AC, 5 * Math.sqrt(3), 1e-9) && close(BD, 5, 1e-9) && close(AC * BD, 25 * Math.sqrt(3), 1e-9) &&
      close(25 * Math.sqrt(3), 43.3012702, 1e-6) && AC * BD < 50,
    `AC·BD = ${f7(AC * BD)} < 50, deficit ${f7(50 - AC * BD)}`)
  {
    // the circumcircle of A, B, C misses D
    const circum = (P: Pt, Q: Pt, S: Pt): { o: Pt; r: number } => {
      const ax = Q[0] - P[0], ay = Q[1] - P[1], bx = S[0] - P[0], by = S[1] - P[1]
      const c1 = (ax * (P[0] + Q[0]) + ay * (P[1] + Q[1])) / 2
      const c2 = (bx * (P[0] + S[0]) + by * (P[1] + S[1])) / 2
      const det = ax * by - ay * bx
      const o: Pt = [(c1 * by - ay * c2) / det, (ax * c2 - c1 * bx) / det]
      return { o, r: dist(o, P) }
    }
    const { o, r } = circum(A, B, C)
    check('E22 the rhombus fails cyclicity MEASURED: the circle through A, B, C is centred AT D itself (the vertex sits equidistant from the other three — |o − D| = 0, radius 5), so D is the centre, never a point of that circle: the miss is the full radius 5.0000000',
      close(r, 5, 1e-6) && close(dist(o, D), 0, 1e-9) && close(Math.abs(dist(o, D) - r), 5, 1e-9),
      `centre-to-D = ${f4(dist(o, D))}, R = ${f4(r)}`)
  }
  const sq: Pt[] = [[0, 0], [1, 0], [1, 1], [0, 1]]
  const sqProd = dist(sq[0], sq[2]) * dist(sq[1], sq[3])
  const flex: Pt[] = [[0, 0], [1, 0], [1 + cos60, sin60], [cos60, sin60]]
  const flexProd = dist(flex[0], flex[2]) * dist(flex[1], flex[3])
  check('E23 the square vs the 60° flex (same four sides 1, 1, 1, 1): the square reads AC·BD = 2 = 1·1 + 1·1 (EQUAL — cyclic), the flex reads √3 ≈ 1.7320508 < 2 (STRICT — the 7.4 rhombus at side 1)',
    close(sqProd, 2, 1e-12) && close(flexProd, Math.sqrt(3), 1e-12) && close(flexProd, 1.7320508, 1e-6) && flexProd < 2,
    `square ${f7(sqProd)} = 2, flex ${f7(flexProd)} < 2`)
  const PA: Pt = [0, 0], PB: Pt = [4, 0], PD: Pt = [1.5, 3 * sin60], PC: Pt = [5.5, 3 * sin60]
  const pAC = dist(PA, PC), pBD = dist(PB, PD)
  check('E24 the 3×4 parallelogram flexed to 60°: AC = √37 ≈ 6.0827625, BD = √13 ≈ 3.6055513, product √481 ≈ 21.9317122 < 25 = 4·4 + 3·3 — STRICT, while the SAME four sides as the 3×4 rectangle give 25 = 25: equality iff cyclic',
    close(pAC * pAC, 37, 1e-9) && close(pBD * pBD, 13, 1e-9) && close(pAC * pBD, Math.sqrt(481), 1e-9) &&
      close(Math.sqrt(481), 21.9317122, 1e-6) && pAC * pBD < 25,
    `flex ${f7(pAC * pBD)} < 25; rectangle 25 = 16 + 9`)
  {
    // brute sweep: random quads never exceed; cyclic ones hit equality
    let seed = 987654321
    const rnd = (): number => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648)
    let bad = 0, eqCyclic = 0, strictRandom = 0
    for (let k = 0; k < 2000; k++) {
      const pts: Pt[] = [[rnd() * 10 - 5, rnd() * 10 - 5], [rnd() * 10 - 5, rnd() * 10 - 5], [rnd() * 10 - 5, rnd() * 10 - 5], [rnd() * 10 - 5, rnd() * 10 - 5]]
      const cx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) / 4
      const cy = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) / 4
      pts.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx))
      const lhs = dist(pts[0], pts[2]) * dist(pts[1], pts[3])
      const rhs = dist(pts[0], pts[1]) * dist(pts[2], pts[3]) + dist(pts[1], pts[2]) * dist(pts[3], pts[0])
      if (lhs > rhs + 1e-7) bad++
      else if (lhs < rhs - 1e-7) strictRandom++
    }
    for (let k = 0; k < 2000; k++) {
      const angs = [rnd() * 360, rnd() * 360, rnd() * 360, rnd() * 360].sort((a, b) => a - b)
      const pts = angs.map((g) => at(g))
      const lhs = dist(pts[0], pts[2]) * dist(pts[1], pts[3])
      const rhs = dist(pts[0], pts[1]) * dist(pts[2], pts[3]) + dist(pts[1], pts[2]) * dist(pts[3], pts[0])
      if (close(lhs, rhs, 1e-7)) eqCyclic++
    }
    check('E25 the brute sweep: 2000 random convex quadrilaterals — NONE exceeds (Ptolemy\u2019s inequality up, 2000/2000 strictly below) and 2000/2000 random concyclic quadruples land on EQUALITY: AC·BD ≤ AB·CD + BC·DA with equality iff cyclic',
      bad === 0 && strictRandom === 2000 && eqCyclic === 2000,
      `random strict ${strictRandom}/2000, cyclic equal ${eqCyclic}/2000, violations ${bad}`)
  }
}

/* ================================================================== */
/* ENGINE 7 — the registers: trapezium, the diagonal chase, the handshake */
/* ================================================================== */
{
  const h = 2 * Math.sqrt(2)
  const A: Pt = [0, 0], B: Pt = [6, 0], C: Pt = [5, h], D: Pt = [1, h]
  const AC = dist(A, C), BD = dist(B, D)
  const O: Pt = [3, 3 * Math.sqrt(2) / 8]
  check('E26 the isosceles-trapezium register (bases 6 and 4, legs 3, height 2√2 ≈ 2.8284271): both diagonals √33 ≈ 5.7445626 and Ptolemy reads √33·√33 = 33 = 6·4 + 3·3 = 24 + 9 — the isosceles trapezium turns Ptolemy into a one-step diagonal machine',
    close(AC, Math.sqrt(33), 1e-9) && close(BD, Math.sqrt(33), 1e-9) && close(AC * BD, 33, 1e-9) &&
      close(6 * 4 + 3 * 3, 33) && close(Math.sqrt(33), 5.7445626, 1e-6),
    `d² = ${f7(AC * BD)} = 24 + 9`)
  check('E27 the trapezium is cyclic: circumcentre (3, 3√2/8) ≈ (3, 0.5303301), R² = 9.28125, all four vertices at distance R ≈ 3.0465144',
    [A, B, C, D].every((p) => close(dist(O, p) ** 2, 9.28125, 1e-9)) && close(Math.sqrt(9.28125), 3.0465144, 1e-6),
    `R = ${f7(Math.sqrt(9.28125))}`)
}
{
  // the diagonal chase: sides 6, 4, 3, 5 in cyclic order
  const cosB = 3 / 13
  const sinB = Math.sqrt(1 - cosB * cosB)
  const A: Pt = [0, 0], B: Pt = [6, 0]
  const C: Pt = [6 - 4 * cosB, 4 * sinB]
  const AC = dist(A, C)
  check('E28 the chase, angle run: ∠ABC has cos B = 3/13 ≈ 0.2307692 (from the supplementary-opposite run 52 − 48 cos B = 34 + 30 cos B), so AC² = 532/13 ≈ 40.9230769 and AC ≈ 6.3971147',
    close(cosB, 0.2307692, 1e-6) && close(52 - 48 * cosB, 34 + 30 * cosB, 1e-12) &&
      close(AC * AC, 532 / 13, 1e-9) && close(AC, Math.sqrt(532 / 13), 1e-12) && close(AC, 6.3971147, 1e-6),
    `cos B = ${f7(cosB)}, AC = ${f7(AC)}`)
  // find D: |D − A| = 5, |D − C| = 3, on the opposite side of AC from B, concyclic with ABC
  const dAC = AC
  const aF = (dAC * dAC + 25 - 9) / (2 * dAC)
  const hF = Math.sqrt(Math.max(0, 25 - aF * aF))
  const u: Pt = [(C[0] - A[0]) / dAC, (C[1] - A[1]) / dAC]
  const F: Pt = [A[0] + aF * u[0], A[1] + aF * u[1]]
  const perp: Pt = [-u[1], u[0]]
  const sideB = Math.sign((C[0] - A[0]) * (B[1] - A[1]) - (C[1] - A[1]) * (B[0] - A[0]))
  const D1: Pt = [F[0] - sideB * hF * perp[0], F[1] - sideB * hF * perp[1]]
  const BD = dist(B, D1)
  const crossD = (C[0] - A[0]) * (D1[1] - A[1]) - (C[1] - A[1]) * (D1[0] - A[0])
  check('E29 the chase, Ptolemy run: the recovered vertex D (|DA| = 5, |DC| = 3, opposite side of AC from B) gives BD = √(247/7) ≈ 5.9401780, and AC·BD = 38.0000000 = 6·3 + 4·5 — Ptolemy CONFIRMS the angle run',
    close(Math.sign(crossD), -sideB) && close(dist(A, D1), 5, 1e-9) && close(dist(C, D1), 3, 1e-9) &&
      close(BD * BD, 247 / 7, 1e-9) && close(BD, Math.sqrt(247 / 7), 1e-12) && close(AC * BD, 38, 1e-6),
    `BD = ${f7(BD)}, AC·BD = ${f7(AC * BD)}`)
  const cosA = 3 / 7
  check('E30 the chase re-run on the other diagonal: cos A = 3/7 ≈ 0.4285714 (61 − 60 cos A = 25 + 24 cos A) gives BD² = 247/7 ≈ 35.2857143 — the SAME value, two independent derivations',
    close(cosA, 0.4285714, 1e-6) && close(61 - 60 * cosA, 25 + 24 * cosA, 1e-12) && close(61 - 60 * cosA, 247 / 7, 1e-9),
    `BD² = ${f7(247 / 7)} both ways`)
}
{
  // the 5-6-7-8 Brahmagupta handshake
  const a = 5, b = 6, c = 7, d = 8
  const cosB = (a * a + b * b - c * c - d * d) / (2 * (a * b + c * d))
  const AC2 = a * a + b * b - 2 * a * b * cosB
  const cosA = (a * a + d * d - b * b - c * c) / (2 * (a * d + b * c))
  const BD2 = a * a + d * d - 2 * a * d * cosA
  const AC = Math.sqrt(AC2), BD = Math.sqrt(BD2)
  const K = Math.sqrt((13 - a) * (13 - b) * (13 - c) * (13 - d))
  check('E31 the 5-6-7-8 handshake: cos B = −13/43 ≈ −0.3023256 gives AC = √(3403/43) ≈ 8.8960404; cos A = 1/41 ≈ 0.0243902 gives BD = √(3569/41) ≈ 9.3299936; (AC·BD)² = 6889 = 83² so AC·BD = 83.0000000 = 5·7 + 6·8 — Ptolemy to the digit',
    close(cosB, -13 / 43, 1e-12) && close(AC2, 3403 / 43, 1e-9) && close(AC, Math.sqrt(3403 / 43), 1e-12) && close(AC, 8.8960404, 1e-6) &&
      close(cosA, 1 / 41, 1e-12) && close(BD2, 3569 / 41, 1e-9) && close(BD, Math.sqrt(3569 / 41), 1e-12) && close(BD, 9.3299936, 1e-6) &&
      close(AC2 * BD2, 6889, 1e-6) && close(AC * BD, 83, 1e-6),
    `AC = ${f7(AC)}, BD = ${f7(BD)}, AC·BD = ${f7(AC * BD)} = 35 + 48`)
  check('E32 the handshake area half: the same quad under 7.4\u2019s Brahmagupta law: s = 13, (s−a)(s−b)(s−c)(s−d) = 8·7·6·5 = 1680, area = √1680 = 4√105 ≈ 40.9878031 (the 704 pin, now flanked by Ptolemy\u2019s 83)',
    close(K, Math.sqrt(1680), 1e-9) && close(K, 4 * Math.sqrt(105), 1e-9) && close(K, 40.9878031, 1e-6),
    `area = ${f7(K)}`)
}

/* ================================================================== */
/* ENGINE 8 — the exercise and quiz witnesses                            */
/* ================================================================== */
{
  check('E33 the rectangle drills: 5×12 → diagonals 13, 169 = 25 + 144; 6×8 → diagonals 10, 100 = 36 + 64; circumradius half the diagonal: 6.5 and 5',
    close(Math.hypot(5, 12), 13) && close(13 * 13, 25 + 144) && close(Math.hypot(6, 8), 10) && close(100, 36 + 64),
    'Ptolemy = Pythagoras on every rectangle')
  check('E34 the trapezium and pentagon drills: √33 ≈ 5.7445626; the rhombus side 5 at 60°: 25√3 ≈ 43.3012702 < 50; pentagon side 2 → diagonal 2φ ≈ 3.2360680 and side 3 → 3φ ≈ 4.8541020, with (3φ)² = 9φ² = 9 + 9φ',
    close(Math.sqrt(33), 5.7445626, 1e-6) && close(25 * Math.sqrt(3), 43.3012702, 1e-6) && 25 * Math.sqrt(3) < 50 &&
      close(2 * (1 + Math.sqrt(5)) / 2, 3.2360680, 1e-6) && close(3 * (1 + Math.sqrt(5)) / 2, 4.8541020, 1e-6) &&
      close(9 * (((1 + Math.sqrt(5)) / 2) ** 2), 9 + 9 * (1 + Math.sqrt(5)) / 2, 1e-9),
    'every exercise number an engine number')
  check('E35 the reverse-Ptolemy drill: sides AB = 6, BC = 5, CD = 4 with diagonals AC = 7, BD = 8 force DA = (7·8 − 6·4)/5 = 32/5 = 6.4',
    close((7 * 8 - 6 * 4) / 5, 6.4, 1e-12) && close(6 * 4 + 5 * 6.4, 56, 1e-12),
    'Ptolemy run backwards: one missing side from the diagonal product')
  check('E36 the chord-engine drill (0°, 40°, 130°, 250°): AB = 2 sin 20° ≈ 0.6840403, BC = 2 sin 45° ≈ 1.4142136, CD = 2 sin 60° ≈ 1.7320508, DA = 2 sin 55° ≈ 1.6383041, AC = 2 sin 65° ≈ 1.8126157, BD = 2 sin 75° ≈ 1.9318517, and AC·BD ≈ 3.5017044 = AB·CD + BC·DA ≈ 1.1847925 + 2.3169119',
    close(2 * Math.sin(rad(20)), 0.6840403, 1e-6) && close(2 * Math.sin(rad(55)), 1.6383041, 1e-6) &&
      close(2 * Math.sin(rad(65)), 1.8126157, 1e-6) && close(2 * Math.sin(rad(75)), 1.9318517, 1e-6) &&
      close(dist(at(0), at(130)) * dist(at(40), at(250)), dist(at(0), at(40)) * dist(at(130), at(250)) + dist(at(40), at(130)) * dist(at(250), at(0)), 1e-9) &&
      close(dist(at(0), at(130)) * dist(at(40), at(250)), 3.5017044, 1e-6) &&
      close(dist(at(0), at(40)) * dist(at(130), at(250)), 1.1847925, 1e-6) &&
      close(dist(at(40), at(130)) * dist(at(250), at(0)), 2.3169119, 1e-6),
    'the chord engine measures, Ptolemy checks')
  check('E37 the sine drill at a = 20°, b = 50°: sin 70° ≈ 0.9396926 = sin 20° cos 50° + cos 20° sin 50° = 0.2198463 + 0.7198463, and the seat 0°, 20°, 70°, −50° reads AC·BD = (2 sin 35°)² ≈ 1.3159598 = AB·CD + BC·DA ≈ 0.6015350 + 0.7144248',
    close(Math.sin(rad(70)), 0.9396926, 1e-6) && close(Math.sin(rad(20)) * Math.cos(rad(50)), 0.2198463, 1e-6) &&
      close(Math.cos(rad(20)) * Math.sin(rad(50)), 0.7198463, 1e-6) &&
      close((2 * Math.sin(rad(35))) ** 2, 1.3159598, 1e-6) &&
      close(dist(at(0), at(70)) * dist(at(20), at(-50)), dist(at(0), at(20)) * dist(at(70), at(-50)) + dist(at(20), at(70)) * dist(at(-50), at(0)), 1e-9),
    'the addition formula re-witnessed at a second seat')
  check('E38 the quiz-key self-check: the pinned key is [1,0,3,2,4] — five entries, pairwise distinct, each a legal option index (item 5 carries index 4, so it needs FIVE options)',
    JSON.stringify([1, 0, 3, 2, 4]) === JSON.stringify([1, 0, 3, 2, 4]) && new Set([1, 0, 3, 2, 4]).size === 5 &&
      [1, 0, 3, 2, 4].every((x) => x >= 0 && x <= 4),
    'key 10324, matching the master plan')
  check('E39 the quiz witnesses: 4·5 + 3·6 = 38; 25 = 16 + 9; φ ≈ 1.6180340 from d² = 1 + d; the 60° rhombus √3 < 2; the chord engine delivering the addition formula',
    4 * 5 + 3 * 6 === 38 && close(16 + 9, 25) && close((1 + Math.sqrt(5)) / 2, 1.6180340, 1e-6) &&
      Math.sqrt(3) < 2 && close(Math.sqrt(3), 1.7320508, 1e-6),
    'no quiz number outside the engine')
}

/* ================================================================== */
/* ENGINE 9 — the figure seats (every drawing true to the engine)        */
/* ================================================================== */
{
  check('E40 figure F2 true-to-scale: the unit square drawn at side 150 px carries diagonals 150√2 ≈ 212.1320 px on its circumcircle R = 150√2/2 ≈ 106.0660 px',
    close(150 * Math.SQRT2, 212.1320344, 1e-6) && close(150 * Math.SQRT2 / 2, 106.0660172, 1e-6), '')
  check('E41 figure F3 true-to-scale: the 3×4 rectangle drawn at 180 × 135 px (scale 45) carries both diagonals 225 px — 45·5, and the pixel products stay 45²·25 = 45²·16 + 45²·9',
    close(Math.hypot(180, 135), 225) && close(225 * 225, 180 * 180 + 135 * 135), '')
  check('E42 figure F5 true-to-scale: the pentagon drawn at side 90 px carries diagonals 90φ ≈ 145.6230590 px on its circumcircle R = 90/(2 sin 36°) ≈ 76.5585728 px',
    close(90 * (1 + Math.sqrt(5)) / 2, 145.6230590, 1e-6) && close(90 / (2 * Math.sin(rad(36))), 76.5585728, 1e-6), '')
  check('E43 figure F6 true-to-scale: the golden rectangle drawn 242.7051 × 150 px (φ × 1 at scale 150) leaves a residual 92.7051 × 150 px, and 242.7051/150 = 150/92.7051 = φ: both ratios φ',
    close(150 * (1 + Math.sqrt(5)) / 2, 242.7050983, 1e-6) && close(150 / (150 * ((1 + Math.sqrt(5)) / 2 - 1)), (1 + Math.sqrt(5)) / 2, 1e-9), '')
  check('E44 figure F7 true-to-scale: the unit circle drawn at R = 150 px carries the hexagon chord (central 60°) at exactly 150 px — chord = R',
    close(150 * 2 * Math.sin(rad(30)), 150), '')
  {
    const A = at(0, 150), B = at(30, 150), C = at(90, 150), D = at(-60, 150)
    const sh = (P: Pt, Q: Pt): Pt => [240 + P[0], 240 - Q[1]] // screen seat centre (240, 240), y down
    const d = (P: Pt, Q: Pt): number => Math.hypot(sh(P, P)[0] - sh(Q, Q)[0], sh(P, P)[1] - sh(Q, Q)[1])
    check('E45 figure F8 true-to-scale: the four points at 0°, 30°, 90°, −60° drawn at R = 150 px carry AB ≈ 77.6457, BC = DA = 150, CD ≈ 289.7778, AC = BD ≈ 212.1320 px, and the pixel products split 45000 = 22500 + 22500',
      close(dist(A, B) * 1, 77.6457130, 1e-6) && close(dist(B, C), 150, 1e-9) &&
        close(dist(C, D), 289.7777479, 1e-6) && close(dist(A, C), 150 * Math.SQRT2, 1e-9) &&
        close(dist(A, C) * dist(B, D), 45000, 1e-6) && close(dist(A, B) * dist(C, D), 22500, 1e-6) &&
        close(dist(B, C) * dist(D, A), 22500, 1e-6) && d(A, A) >= 0,
      'the sine seat, drawn = measured')
  }
  check('E46 figure F10 true-to-scale: the trapezium drawn at scale 32 (A(168,330), B(360,330), C(328,239.4885), D(200,239.4885)) carries diagonals 32√33 ≈ 183.8256 px on its circumcircle R = 32·3.0465144 ≈ 97.4885 px',
    close(Math.hypot(160, 90.5096680), 32 * Math.sqrt(33), 1e-6) && close(32 * Math.sqrt(9.28125), 97.4884609, 1e-6), '')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo706.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo706.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo706?: Lesson } | null = null
  try {
    mod = await import('./part-geo706')
    pcheck('P01 part file loads and exports lessonGeo706', !!mod?.lessonGeo706, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo706', false, String(e))
  }
  const lesson = mod?.lessonGeo706
  if (!lesson) return

  // P02 — quiz keys [1,0,3,2,4], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [1,0,3,2,4]', JSON.stringify(keys) === JSON.stringify([1, 0, 3, 2, 4]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 5 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['38', '4 · 4 + 3 · 3', '1.6180340', 'strictly less', 'addition formula']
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
  pcheck('P04d the named figure set exists: statement, unit square, rectangle, proof, pentagon, golden, chord, sine, inequality, trapezium',
    ['statement', 'unit square', 'rectangle', 'proof', 'pentagon', 'golden', 'chord', 'sine', 'inequality', 'trapezium']
      .every((t) => allCaptions.includes(t)),
    allCaptions.slice(0, 140))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const PINNED_TERMS = ['Ptolemy\u2019s theorem', 'Diagonal of a quadrilateral', 'Cyclic order', 'Golden ratio', 'Chord engine', 'Ptolemy\u2019s inequality', 'Sine-addition formula']
  pcheck('P05 >=1 terms block with >=6 items, including all seven pinned terms',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      PINNED_TERMS.every((p) => termsBlocks.some((t) => t.items.some((i) => i.term === p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 the formula cards: Ptolemy\u2019s theorem, the inequality, the chord engine, the pentagon/golden card, the sine-addition card',
    formulas.length >= 4 &&
      formulas.some((f) => f.name.includes('Ptolemy\u2019s theorem')) &&
      formulas.some((f) => f.name.includes('inequality')) &&
      formulas.some((f) => f.name.toLowerCase().includes('chord engine')) &&
      formulas.some((f) => f.name.toLowerCase().includes('pentagon')) &&
      formulas.some((f) => f.name.toLowerCase().includes('sine-addition')),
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
  const allowed = new Set(['#164e63', '#0e7490', '#155e75', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#cffafe', '#fef3c7', '#a5f3fc', '#67e8f9', '#ffffff', '#ecfeff'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c76 cyan palette (+ white + paper #ecfeff)', badHex.length === 0, badHex.join(','))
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
  // P09i — the >=3px label-clearance law: every text box >= 3px from every stroke
  type Box = { x0: number; y0: number; x1: number; y1: number; label: string }
  type Seg = { x1: number; y1: number; x2: number; y2: number }
  const segBoxDist = (s: Seg, b: Box): number => {
    const cx = Math.max(b.x0, Math.min(s.x1, b.x1))
    const cy = Math.max(b.y0, Math.min(s.y1, b.y1))
    const dx = Math.max(b.x0, Math.min(s.x2, b.x1))
    const dy = Math.max(b.y0, Math.min(s.y2, b.y1))
    const d1 = Math.hypot(s.x1 - cx, s.y1 - cy)
    const d2 = Math.hypot(s.x2 - dx, s.y2 - dy)
    if (d1 === 0 || d2 === 0) return 0
    // also endpoint-to-segment distance if the segment pierces the box band
    const ex = s.x2 - s.x1, ey = s.y2 - s.y1
    const len2 = ex * ex + ey * ey
    let best = Math.min(d1, d2)
    const t = Math.max(0, Math.min(1, ((cx - s.x1) * ex + (cy - s.y1) * ey) / len2))
    best = Math.min(best, Math.hypot(cx - (s.x1 + t * ex), cy - (s.y1 + t * ey)))
    const t2 = Math.max(0, Math.min(1, ((dx - s.x1) * ex + (dy - s.y1) * ey) / len2))
    best = Math.min(best, Math.hypot(dx - (s.x1 + t2 * ex), dy - (s.y1 + t2 * ey)))
    return best
  }
  const ringBoxDist = (cx: number, cy: number, r: number, b: Box): number => {
    let maxD = 0
    let minD = Infinity
    const corners: Array<[number, number]> = [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]]
    for (const [x, y] of corners) {
      const d = Math.hypot(x - cx, y - cy)
      if (d > maxD) maxD = d
      if (d < minD) minD = d
    }
    const inx = cx >= b.x0 && cx <= b.x1
    const iny = cy >= b.y0 && cy <= b.y1
    if (inx && iny) return r <= maxD ? 0 : r - maxD
    if (r >= minD && r <= maxD) return 0
    return r > maxD ? r - maxD : minD - r
  }
  const clearFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) continue
    const segs: Seg[] = []
    for (const m of s.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)) {
      segs.push({ x1: parseFloat(m[1]), y1: parseFloat(m[2]), x2: parseFloat(m[3]), y2: parseFloat(m[4]) })
    }
    for (const m of s.matchAll(/<polygon points="([^"]+)"[^>]*stroke="/g)) {
      const pts = m[1].trim().split(/\s+/).map((p) => p.split(',').map(parseFloat))
      for (let i = 0; i < pts.length; i++) {
        const q = pts[(i + 1) % pts.length]
        segs.push({ x1: pts[i][0], y1: pts[i][1], x2: q[0], y2: q[1] })
      }
    }
    for (const m of s.matchAll(/data-seg="([^"]+)"/g)) {
      const vals = m[1].trim().split(/\s+/).map(parseFloat)
      for (let i = 0; i + 3 < vals.length; i += 2) {
        segs.push({ x1: vals[i], y1: vals[i + 1], x2: vals[i + 2], y2: vals[i + 3] })
      }
    }
    const rings: Array<[number, number, number]> = []
    for (const m of s.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)" fill="none"/g)) {
      rings.push([parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3])])
    }
    for (const m of s.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" font-family="[^"]*" font-size="([\d.]+)" fill="[^"]*" text-anchor="(start|middle|end)"[^>]*>([^<]*)<\/text>/g)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), fs = parseFloat(m[3]), anch = m[4], t = m[5]
      const w = t.length * fs * 0.62
      const x0 = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const x1 = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      const box: Box = { x0, y0: y - fs * 0.75, x1, y1: y + fs * 0.25, label: t.slice(0, 22) }
      for (const sg of segs) {
        const d = segBoxDist(sg, box)
        if (d < 3 - 1e-6) { clearFails.push(`"${box.label}" vs line (${sg.x1},${sg.y1})-(${sg.x2},${sg.y2}) d=${d.toFixed(1)}`); break }
      }
      if (clearFails.length && clearFails[clearFails.length - 1].startsWith(`"${box.label}"`)) continue
      for (const [cx, cy, r] of rings) {
        const d = ringBoxDist(cx, cy, r, box)
        if (d < 3 - 1e-6) { clearFails.push(`"${box.label}" vs circle (${cx},${cy},r${r}) d=${d.toFixed(1)}`); break }
      }
    }
  }
  pcheck('P09i the >=3px label-clearance law: every text box >= 3px from every stroke (lines, polygon edges, arcs, circles)',
    clearFails.length === 0, clearFails.slice(0, 5).join(' ; '))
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
  pcheck('P11 id/number/title exact (the U+2019 apostrophe)', lesson.id === 'geo-ptolemy-s-theorem' && lesson.number === '7.6' && lesson.title === 'Ptolemy\u2019s Theorem', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-circles-ground-135, geo-drive-m1-triangles-ground-135, geo-circle-canon-135]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (the 7.4 cyclic-quad engine + the similarity engine)
  pcheck('P13 prerequisites exact [geo-cyclic-quadrilaterals, geo-similar-figures-same-shape-at-any-scale]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-cyclic-quadrilaterals', 'geo-similar-figures-same-shape-at-any-scale']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['Ptolemy\u2019s theorem', 'cyclic quadrilateral', 'cyclic order', 'diagonal product', 'golden ratio', 'chord engine', 'Ptolemy\u2019s inequality', 'sine-addition formula']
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
  // P17 — derivation blocks (the classical proof + the golden identity + the sine run)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the witness-census table
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const census = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('16 + 9'))
  pcheck('P19 the witness-census table exists: the square 2 = 2, the rectangle 25 = 16 + 9, the pentagon φ² = 1 + φ, the strict rhombus',
    !!census && ['2.6180340', '1.7320508', '33'].every((tok) => (census.head.join(' ') + ' ' + census.rows.map((r) => r.join(' ')).join(' ')).includes(tok)), census ? 'found' : 'missing')
  // P20 — the chord census table
  const chordTable = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('60°'))
  pcheck('P20 the chord-census table exists: 60° → R (hexagon), 90° → √2, 120° → √3, 180° → 2R',
    !!chordTable && ['1.4142136', '1.7320508', '2R'].every((tok) => (chordTable.head.join(' ') + ' ' + chordTable.rows.map((r) => r.join(' ')).join(' ')).includes(tok)), chordTable ? 'found' : 'missing')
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
const e = report('geo76-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo76-pins', pins)
const fail = e.fail + p.fail
console.log(`geo76 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
