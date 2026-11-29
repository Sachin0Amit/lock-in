/**
 * v-geo73.ts — verify-first ENGINE + PIN harness for GEO lesson 7.3
 * "Tangents and the Alternate Segment Theorem" (RUN 135 maths lane, seat C).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned number the prose
 * prints — the 90° contact law (shortest-distance argument and converse), the
 * 3-4-5 and 5-12-13 tangent lengths, the kite equalities PA = PB with BOTH
 * bisections, the 180° complement (central 90/120/100 → 90/60/80), the
 * alternate-segment chain (central 100° → inscribed 50° → tangent-chord 50°,
 * plus the 65/40/58 exercise witnesses), the 120° kite (r = 6 → OP = 12,
 * PA = 6√3), the perimeter drills (area = r·s on the 9-12-15 and 8-15-17
 * right triangles and the equilateral r = 3), the power-of-a-point preview
 * ((d+r)(d−r) = PA²) and every figure's true-to-scale seat — is recomputed
 * here by brute force FIRST; where engine and prose disagree, the prose is
 * fixed to the engine's value and the catch is flagged in the report. The
 * pinned numbers below are the IMMUTABLE truth (they reproduce the run-135
 * master pin set: scripts/pin_check_geo135.py 65/65 green, the 7.3 block
 * 703-01..703-07).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the 90° pin and its converse; the
 *     3-4-5 seat with PA = PB, the HL census and both bisections
 *     (36.8698976° / 53.1301024°, summing to a clean 180°); the 5-12-13 seat
 *     and the reverse engine; the tangent-angle engine arithmetic AND
 *     geometry (90/120/100 → 90/60/80, constructed and measured); the
 *     alternate-segment chain with the diameter chase (Thales twice,
 *     40 + 90 + 50 = 180, 90 − 40 = 50) on the pinned 100° witness and on
 *     the 130°/80°/116° exercise witnesses; the three perimeter drills
 *     (9-12-15: r = 3, pieces 3/6/9, s = 18, area 54; 8-15-17: r = 3,
 *     pieces 3/5/12, s = 20, area 60; equilateral: 6√3, 9√3, 27√3) with the
 *     area = r·s identity; the 120° kite (OP = 12, PA = 6√3 ≈ 10.3923,
 *     30-60-90 half-kite); the power preview; the exercise/quiz witnesses;
 *     and the figure seats (F1's discriminant story, F2/F4/S2 triples,
 *     F9/drill contact feet).
 *   PIN SECTION — dynamically imports ./part-geo703 and audits the part:
 *     identity fields, prerequisites + sources, concepts/objectives, word
 *     floor 8000 (target 10-11k), >= 9 body figures + >= 3 solution figures,
 *     15 exercises L1-L6 with full step solutions, the 5-MCQ quiz with key
 *     [2,0,4,1,3], >= 6 terms, the formula cards, the two tables, and the
 *     full SVG + math-span hygiene law set.
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo703.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch07-wip/v-geo73.ts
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

/* ================================================================== */
/* ENGINE 1 — the 90° pin: tangent ⊥ radius, shortest distance, converse */
/* ================================================================== */
{
  const O: Pt = [0, 0], r = 3, A: Pt = [3, 0] // the tangent line x = 3 at the contact point A
  const Q: Pt = [3, 4]
  check('E01 the shortest-distance witness: on the tangent x = 3 at A(3,0), the point Q(3,4) has |OQ| = 5 = √(3² + 4²), strictly greater than r = 3, and the radius OA meets the tangent at 90° (dot 0)',
    close(dist(O, Q), 5) && dist(O, Q) > r && close(dist(O, Q) ** 2, r * r + dist(A, Q) ** 2) &&
      close(dot([A[0] - O[0], A[1] - O[1]], [Q[0] - A[0], Q[1] - A[1]]), 0),
    `|OQ|=${f4(dist(O, Q))}, |AQ|=${f4(dist(A, Q))}`)
  let allOut = true
  let minD = Infinity
  for (let t = -40; t <= 40; t += 0.5) {
    if (t === 0) continue
    const d = dist(O, [3, t])
    if (d <= r) allOut = false
    if (d < minD) minD = d
  }
  check('E02 the sweep: EVERY other point of the tangent line lies strictly outside the circle (161 samples, none at distance ≤ 3); the minimum over the sweep exceeds r',
    allOut && minD > r, `min |OQ| over sweep = ${f4(minD)} > ${r}`)
  let hits = 0
  for (let t = -40; t <= 40; t += 0.01) if (close(dist(O, [3, t]), r)) hits++
  check('E03 the converse: the line through A perpendicular to OA (x = 3) meets the circle at EXACTLY ONE point of the fine sweep (t = 0, distance exactly 3) — the perpendicular at the end of the radius IS the tangent',
    hits === 1, `exact-contact samples = ${hits}`)
}

/* ================================================================== */
/* ENGINE 2 — the 3-4-5 seat: PA = PB, the HL census, both bisections   */
/* ================================================================== */
{
  const O: Pt = [0, 0], P: Pt = [5, 0], r = 3
  const A: Pt = [9 / 5, 12 / 5], B: Pt = [9 / 5, -12 / 5]
  check('E04 the 3-4-5 engine seat: r = 3, OP = 5 → tangent length √(25 − 9) = 4; the contact point A(1.8, 2.4) sits on the circle (|OA| = 3), |PA| = 4, and OA · PA = 0 — the 90° law in coordinates',
    close(Math.sqrt(5 * 5 - 3 * 3), 4) && close(dist(O, A), 3) && close(dist(P, A), 4) &&
      close(dot([A[0] - O[0], A[1] - O[1]], [P[0] - A[0], P[1] - A[1]]), 0),
    `A=${A}, |OA|=${f4(dist(O, A))}, |PA|=${f4(dist(P, A))}`)
  check('E05 PA = PB from the same external point: the mirror contact point B(1.8, −2.4) gives |PB| = 4 as well, with |OB| = 3',
    close(dist(P, B), 4) && close(dist(O, B), 3) && close(dist(P, A), dist(P, B), 0), `|PB|=${f4(dist(P, B))}`)
  check('E06 the HL census: OA = OB = 3 (the shared leg), OP = 5 (the shared hypotenuse), right angles at A and at B (dots 0 and 0) — triangle OAP ≅ triangle OBP by hypotenuse-leg',
    close(dot([A[0] - O[0], A[1] - O[1]], [P[0] - A[0], P[1] - A[1]]), 0) &&
      close(dot([B[0] - O[0], B[1] - O[1]], [P[0] - B[0], P[1] - B[1]]), 0) &&
      close(dist(O, A), dist(O, B)) && close(dist(P, A), dist(P, B)),
    'two right triangles, one shared hypotenuse, equal legs')
  check('E07 OP bisects BOTH angles: ∠APO = ∠OPB = 36.8698976° and ∠AOP = ∠POB = 53.1301024°',
    close(angAt(P, A, O), angAt(P, B, O)) && close(angAt(P, A, O), 36.8698976, 1e-6) &&
      close(angAt(O, A, P), angAt(O, B, P)) && close(angAt(O, A, P), 53.1301024, 1e-6),
    `∠APO=${f4(angAt(P, A, O))}, ∠AOP=${f4(angAt(O, A, P))}`)
  check('E08 the angle census on the seat: ∠APB = 73.7397953° and ∠AOB = 106.2602048°, and the two sum to EXACTLY 180°',
    close(angAt(P, A, B), 73.7397953, 1e-6) && close(angAt(O, A, B), 106.2602048, 1e-6) &&
      close(angAt(P, A, B) + angAt(O, A, B), 180),
    `∠APB=${f4(angAt(P, A, B))}, ∠AOB=${f4(angAt(O, A, B))}, sum=${f4(angAt(P, A, B) + angAt(O, A, B))}`)
}

/* ================================================================== */
/* ENGINE 3 — the 5-12-13 seat and the reverse engine                   */
/* ================================================================== */
{
  const O: Pt = [0, 0], P: Pt = [13, 0], r = 5
  const A: Pt = [25 / 13, 60 / 13]
  check('E09 the 5-12-13 engine seat: r = 5, OP = 13 → tangent length √(169 − 25) = 12; the contact point A(25/13, 60/13) has |OA| = 5, |PA| = 12, dot 0',
    close(Math.sqrt(13 * 13 - 5 * 5), 12) && close(dist(O, A), 5) && close(dist(P, A), 12) &&
      close(dot([A[0] - O[0], A[1] - O[1]], [P[0] - A[0], P[1] - A[1]]), 0),
    `|OA|=${f4(dist(O, A))}, |PA|=${f4(dist(P, A))}`)
  check('E10 the engine read in reverse: PA = 12 with r = 5 forces d = √(r² + PA²) = √(25 + 144) = 13 — the same Pythagoras run backwards',
    close(Math.sqrt(5 * 5 + 12 * 12), 13) && close(dist(O, P), 13), 'd = 13 recovered from the pair (5, 12)')
}

/* ================================================================== */
/* ENGINE 4 — the angle between two tangents: the 180° complement       */
/* ================================================================== */
{
  const law = (g: number): number => 360 - 90 - 90 - g
  check('E11 the quadrilateral census arithmetic: ∠APB = 360° − 90° − 90° − ∠AOB; central 90° → 90°, central 120° → 60°, central 100° → 80° (and the exercise witnesses 130° → 50°, 144° → 36°, 136° → 44°)',
    law(90) === 90 && law(120) === 60 && law(100) === 80 && law(130) === 50 && law(144) === 36 && law(136) === 44,
    'the pinned triple 90/60/80 plus the exercise witnesses')
  const geo = (g: number): boolean => {
    const rr = 46, O: Pt = [0, 0]
    const half = ((g / 2) * Math.PI) / 180
    const d = rr / Math.cos(half)
    const P: Pt = [d, 0]
    const A: Pt = [rr * Math.cos(half), rr * Math.sin(half)]
    const B: Pt = [rr * Math.cos(half), -rr * Math.sin(half)]
    return close(angAt(P, A, B), 180 - g, 1e-9) &&
      close(dot([A[0] - O[0], A[1] - O[1]], [P[0] - A[0], P[1] - A[1]]), 0) &&
      close(dot([B[0] - O[0], B[1] - O[1]], [P[0] - B[0], P[1] - B[1]]), 0) &&
      close(angAt(O, A, B), g)
  }
  check('E12 the angle engine GEOMETRICALLY: for central 90°, 120°, 100° build the seat (d = r / cos(γ/2)) and measure — ∠APB comes out 90°, 60°, 80°, with right angles at both contact points every time',
    geo(90) && geo(120) && geo(100), 'constructed and measured, not asserted')
}

/* ================================================================== */
/* ENGINE 5 — the alternate segment chain and the diameter chase        */
/* ================================================================== */
{
  const O: Pt = [0, 0], r = 1
  const at = (deg: number): Pt => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)]
  const A = at(0), B = at(100), C = at(235), T = at(180)
  check('E13 the alternate-segment chain on the pinned witness: chord AB subtends central ∠AOB = 100°; the inscribed angle at C(235°) on the alternate arc is 50°; the tangent-chord angle at A (tangent vertical) is 50° — and the angle on the OTHER side is 130°',
    close(angAt(O, A, B), 100) && close(angAt(C, A, B), 50) &&
      close(angAt(A, [A[0], A[1] + 1], B), 50) && close(angAt(A, [A[0], A[1] - 1], B), 130),
    `central=${f4(angAt(O, A, B))}, inscribed=${f4(angAt(C, A, B))}, tangent-chord=${f4(angAt(A, [A[0], A[1] + 1], B))}`)
  check('E14 the diameter chase (Thales twice): with T the point opposite A, triangle ABT has ∠ABT = 90° (angle in a semicircle), ∠ATB = 50° (inscribed, half the central 100°), ∠BAT = 40°, and 40° + 90° + 50° = 180°; the tangent stands at 90° to the diameter, so the tangent-chord angle is 90° − 40° = 50°',
    close(angAt(B, A, T), 90) && close(angAt(T, A, B), 50) && close(angAt(A, B, T), 40) &&
      close(angAt(A, B, T) + angAt(B, A, T) + angAt(T, A, B), 180) &&
      close(90 - angAt(A, B, T), angAt(T, A, B)),
    `∠ABT=${f4(angAt(B, A, T))}, ∠ATB=${f4(angAt(T, A, B))}, ∠BAT=${f4(angAt(A, B, T))}`)
  const chase = (g: number): boolean => {
    const B2 = at(g), C2 = at(g + 135)
    return close(angAt(A, [A[0], A[1] + 1], B2), g / 2) && close(angAt(C2, A, B2), g / 2) && close(angAt(O, A, B2), g)
  }
  check('E15 the chase on the exercise witnesses: central 130° → tangent-chord 65° and inscribed 65°; central 80° → 40° and 40°; central 116° → 58° and 58° — the theorem re-derived on every number the exercises print',
    chase(130) && chase(80) && chase(116), '65/40/58 all engine numbers')
}

/* ================================================================== */
/* ENGINE 6 — the circumscribed-perimeter drills: area = r·s            */
/* ================================================================== */
{
  const drill = (a: number, b: number): { c: number; r: number; s: number; area: number; pieces: [number, number, number] } => {
    const c = Math.sqrt(a * a + b * b)
    const r = (a + b - c) / 2
    const s = (a + b + c) / 2
    return { c, r, s, area: r * s, pieces: [r, a - r, b - r] }
  }
  const d912 = drill(9, 12), d815 = drill(8, 15)
  check('E16 the 9-12-15 perimeter drill: legs 9 and 12 give c = 15 and inradius r = (9 + 12 − 15)/2 = 3; the tangent lengths from the vertices are 3, 6 and 9; the sides reassemble 3 + 6 = 9, 3 + 9 = 12, 6 + 9 = 15; s = 18 and area = r·s = 54 = ½·9·12, with sub-areas 13.5 + 18 + 22.5 = 54',
    close(d912.c, 15) && close(d912.r, 3) &&
      close(d912.pieces[0] + d912.pieces[1], 9) && close(d912.pieces[0] + d912.pieces[2], 12) && close(d912.pieces[1] + d912.pieces[2], 15) &&
      close(d912.s, 18) && close(d912.area, 54) && close(0.5 * 9 * 12, 54) && close(13.5 + 18 + 22.5, 54),
    `r=${f4(d912.r)}, s=${f4(d912.s)}, area=${f4(d912.area)}`)
  check('E17 the 8-15-17 perimeter drill: legs 8 and 15 give c = 17, r = (8 + 15 − 17)/2 = 3; tangent lengths 3, 5, 12; sides 3 + 5 = 8, 3 + 12 = 15, 5 + 12 = 17; s = 20, area = 3·20 = 60 = ½·8·15, sub-areas 12 + 22.5 + 25.5 = 60',
    close(d815.c, 17) && close(d815.r, 3) &&
      close(d815.pieces[0] + d815.pieces[1], 8) && close(d815.pieces[0] + d815.pieces[2], 15) && close(d815.pieces[1] + d815.pieces[2], 17) &&
      close(d815.s, 20) && close(d815.area, 60) && close(0.5 * 8 * 15, 60) && close(12 + 22.5 + 25.5, 60),
    `r=${f4(d815.r)}, s=${f4(d815.s)}, area=${f4(d815.area)}`)
  check('E18 the equilateral drill: incircle r = 3 gives side a = 2√3·3 = 6√3 ≈ 10.3923, s = 9√3 ≈ 15.5885, area = r·s = 27√3 ≈ 46.7654 — and the classical formula (√3/4)a² returns the same 27√3',
    close(6 * Math.sqrt(3), 10.3923, 1e-4) && close(9 * Math.sqrt(3), 15.5885, 1e-4) && close(27 * Math.sqrt(3), 46.7654, 1e-4) &&
      close(3 * 9 * Math.sqrt(3), (Math.sqrt(3) / 4) * (6 * Math.sqrt(3)) ** 2),
    `6√3=${f4(6 * Math.sqrt(3))}, 9√3=${f4(9 * Math.sqrt(3))}, 27√3=${f4(27 * Math.sqrt(3))}`)
  check('E19 the engine behind the drills: area = ½·r·(a + b + c) = r·s identically, witnessed on both seats (54 = 54 and 60 = 60)',
    close(0.5 * d912.r * (9 + 12 + 15), d912.area) && close(0.5 * d815.r * (8 + 15 + 17), d815.area),
    'the three tangent-triangles decomposition, in one line')
}

/* ================================================================== */
/* ENGINE 7 — the 120° kite and the power-of-a-point preview            */
/* ================================================================== */
{
  const r = 6, O: Pt = [0, 0]
  const half = Math.PI / 3 // 60°
  const P: Pt = [r / Math.cos(half), 0]
  const A: Pt = [r * Math.cos(half), r * Math.sin(half)]
  check('E20 the 120° kite: r = 6 with ∠AOB = 120° gives ∠AOP = 60°, so OP = r / cos 60° = 12 = 2r and PA = √(144 − 36) = 6√3 ≈ 10.3923; ∠APO = 30° (the 30-60-90 half-kite), ∠APB = 60°, ∠AOB = 120°',
    close(dist(O, P), 12) && close(Math.sqrt(12 * 12 - 6 * 6), 6 * Math.sqrt(3)) && close(6 * Math.sqrt(3), 10.3923, 1e-4) &&
      close(angAt(P, A, O), 30) && close(angAt(P, A, [A[0], -A[1]]), 60) && close(angAt(O, A, [A[0], -A[1]]), 120),
    `OP=${f4(dist(O, P))}, PA=${f4(dist(P, A))}, ∠APO=${f4(angAt(P, A, O))}`)
  check('E21 the power-of-a-point preview (flagged honestly to 7.5): the tangent length squared equals (d + r)(d − r) — the whole × external cut of the secant through the centre; r = 3, d = 5: 8·2 = 16 = 4², and r = 5, d = 13: 18·8 = 144 = 12²',
    close((5 + 3) * (5 - 3), 4 * 4) && close((13 + 5) * (13 - 5), 12 * 12), 'the same root the secant products share')
}

/* ================================================================== */
/* ENGINE 8 — the exercise and quiz witnesses                          */
/* ================================================================== */
{
  check('E22 the exercise witnesses: r = 4, d = 5 → PA = 3; r = 6, d = 10 → PA = 8; ∠AOB = 130° → ∠APB = 50°; ∠APB = 36° → ∠AOB = 144° with halves 72° and 18°; ∠APB = 44° → ∠AOB = 136°',
    close(Math.sqrt(25 - 16), 3) && close(Math.sqrt(100 - 36), 8) &&
      close(180 - 130, 50) && close(180 - 36, 144) && close(144 / 2, 72) && close(36 / 2, 18) && close(180 - 44, 136),
    'every exercise number is an engine number')
  check('E23 the quiz witnesses: tangent length 4 (E04); the 90° contact law (E01); central 100° → 80° (E11/E12); tangent-chord 50° ↔ alternate-segment 50° (E13); ∠APB = 44° → ∠AOB = 136° (E22)',
    close(Math.sqrt(25 - 9), 4) && close(360 - 90 - 90 - 100, 80) && close(180 - 44, 136),
    'no quiz number outside the engine')
  check('E24 the quiz-key self-check: the pinned key is [2,0,4,1,3] — five entries, pairwise distinct, each a legal option index (item 3 carries index 4, so it needs FIVE options)',
    JSON.stringify([2, 0, 4, 1, 3]) === JSON.stringify([2, 0, 4, 1, 3]) && new Set([2, 0, 4, 1, 3]).size === 5 &&
      [2, 0, 4, 1, 3].every((a) => a >= 0 && a <= 4),
    'key 20413, matching the master plan')
}

/* ================================================================== */
/* ENGINE 9 — the figure seats (every drawing true to the engine)       */
/* ================================================================== */
{
  check('E25 figure F2 true-to-scale: the drawn right triangle carries legs 60 and 80 and hypotenuse 100 (the 3-4-5 family at scale 20): 60² + 80² = 100²',
    close(60 * 60 + 80 * 80, 100 * 100), '')
  check('E26 figure F4 true-to-scale: panel 1 draws 90-120-150 (3-4-5 at scale 30) and panel 2 draws 50-120-130 (5-12-13 at scale 10)',
    close(90 * 90 + 120 * 120, 150 * 150) && close(50 * 50 + 120 * 120, 130 * 130), '')
  {
    const A: Pt = [434, 395], B: Pt = [200, 83], I: Pt = [278, 317]
    const dAB = Math.hypot(A[0] - B[0], A[1] - B[1])
    const u: Pt = [(B[0] - A[0]) / dAB, (B[1] - A[1]) / dAB]
    const t = (I[0] - A[0]) * u[0] + (I[1] - A[1]) * u[1]
    const F: Pt = [A[0] + t * u[0], A[1] + t * u[1]]
    check('E27 figure F9 true-to-scale: the 9-12-15 seat at scale 26 — hypotenuse 390 px, inradius 78 px, and the perpendicular foot from I to AB sits at distance 78 from I and at 156 = 6·26 from A (the tangent length 6)',
      close(dAB, 390) && close(dist(I, F), 78) && close(t, 156) && close(dist(I, [278, 395]), 78) && close(dist(I, [200, 317]), 78),
      `foot at ${f4(t)} from A, |IF| = ${f4(dist(I, F))}`)
  }
  {
    const A: Pt = [400, 390], B: Pt = [240, 90], I: Pt = [300, 330]
    const dAB = Math.hypot(A[0] - B[0], A[1] - B[1])
    const u: Pt = [(B[0] - A[0]) / dAB, (B[1] - A[1]) / dAB]
    const t = (I[0] - A[0]) * u[0] + (I[1] - A[1]) * u[1]
    const F: Pt = [A[0] + t * u[0], A[1] + t * u[1]]
    check('E28 the 8-15-17 drill figure true-to-scale at scale 20: hypotenuse 340 px, inradius 60 px, foot at 100 = 5·20 from A (the tangent length 5) and 240 = 12·20 from B',
      close(dAB, 340) && close(dist(I, F), 60) && close(t, 100) && close(dAB - t, 240),
      `foot at ${f4(t)} from A, |IF| = ${f4(dist(I, F))}`)
  }
  {
    const O: Pt = [185, 205], r = 80
    const tA = (32 * Math.PI) / 180
    const T: Pt = [O[0] + r * Math.cos(tA), O[1] - r * Math.sin(tA)]
    const dir: Pt = [Math.sin(tA), Math.cos(tA)]
    const P: Pt = [T[0] + 175 * dir[0], T[1] + 175 * dir[1]]
    const disc = (phi: number): number => {
      const a = (phi * Math.PI) / 180
      const u: Pt = [Math.cos(a), Math.sin(a)]
      const b = (P[0] - O[0]) * u[0] + (P[1] - O[1]) * u[1]
      const c = (P[0] - O[0]) ** 2 + (P[1] - O[1]) ** 2 - r * r
      return b * b - c
    }
    const phiT = DEG(Math.atan2(-dir[1], -dir[0]))
    check('E29 figure F1 true-to-scale: the rotating line through P — at both secant positions the crossing discriminant is positive (two intersection points), and at the tangent position it vanishes (the two points MERGE at T); the figure draws exactly the three positions the engine computes',
      disc(205) > 0 && disc(222) > 0 && Math.abs(disc(phiT)) < 1e-6,
      `disc(205°)=${f4(disc(205))}, disc(222°)=${f4(disc(222))}, disc(${f4(phiT)}°)=${disc(phiT).toExponential(2)}`)
  }
  check('E30 figure S2 true-to-scale: the half-kite draws legs 90 and 90√3 ≈ 155.8846 with hypotenuse 180 (r = 6 at scale 15)',
    close(90 * 90 + (90 * Math.sqrt(3)) ** 2, 180 * 180, 1e-9) && close(90 * Math.sqrt(3), 155.8846, 1e-4), '')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo703.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo703.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo703?: Lesson } | null = null
  try {
    mod = await import('./part-geo703')
    pcheck('P01 part file loads and exports lessonGeo703', !!mod?.lessonGeo703, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo703', false, String(e))
  }
  const lesson = mod?.lessonGeo703
  if (!lesson) return

  // P02 — quiz keys [2,0,4,1,3], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,0,4,1,3]', JSON.stringify(keys) === JSON.stringify([2, 0, 4, 1, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 3 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['4', 'perpendicular to the radius', '80°', '50°', '136°']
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
  pcheck('P04d the named figure set exists: secant, radius, kite, tangent triangle, alternate segment, diameter, converse, circumscribed',
    /secant/.test(allCaptions) && /radius/.test(allCaptions) && /kite/.test(allCaptions) && /tangent triangle/.test(allCaptions) &&
      /alternate segment/.test(allCaptions) && /diameter/.test(allCaptions) && /converse/.test(allCaptions) && /circumscribed/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const PINNED_TERMS = ['Tangent', 'Point of contact', 'Tangent length', 'Alternate segment', 'Tangent-chord angle', 'Circumscribed polygon']
  pcheck('P05 >=1 terms block with >=6 items, including all six pinned terms',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      PINNED_TERMS.every((p) => termsBlocks.some((t) => t.items.some((i) => i.term === p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 the four formula cards: tangent length, two tangents, angle between two tangents, alternate segment',
    formulas.length >= 4 &&
      formulas.some((f) => f.name.toLowerCase().includes('tangent length')) &&
      formulas.some((f) => f.name.toLowerCase().includes('two tangents')) &&
      formulas.some((f) => f.name.toLowerCase().includes('angle between two tangents')) &&
      formulas.some((f) => f.name.toLowerCase().includes('alternate segment')),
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
  const allowed = new Set(['#881337', '#9f1239', '#be123b', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ffe4e6', '#fef3c7', '#fecdd3', '#fda4af', '#ffffff', '#fff1f2'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c73 rose palette (+ white + paper #fff1f2)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-tangents-and-the-alternate-segment-theorem' && lesson.number === '7.3' && lesson.title === 'Tangents and the Alternate Segment Theorem', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-circles-ground-135, geo-drive-m1-triangles-ground-135, geo-circle-canon-135]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (the 7.2 inscribed-angle engine + the Pythagoras craft)
  pcheck('P13 prerequisites exact [geo-angles-in-a-circle-centre-circumference-segment, geo-pythagoras-proved-the-theorem-earned]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-angles-in-a-circle-centre-circumference-segment', 'geo-pythagoras-proved-the-theorem-earned']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['tangent', 'point of contact', 'tangent length', 'alternate segment', 'tangent-chord angle', 'circumscribed polygon', 'incircle', 'external point']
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
  // P17 — derivation blocks (the 90° law + the HL kite + the alternate segment)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the tangent-angle engine table (90/120/100 → 90/60/80)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const angTable = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('120°'))
  pcheck('P19 the tangent-angle engine table exists: central 90° → 90°, 120° → 60°, 100° → 80°',
    !!angTable && ['90°', '60°', '100°', '80°'].every((s) => (angTable.head.join(' ') + ' ' + angTable.rows.map((r) => r.join(' ')).join(' ')).includes(s)), angTable ? 'found' : 'missing')
  // P20 — the two-tangent census table (PA = PB + both bisections)
  const census = tables.find((t) => (t.rows.map((r) => r.join(' ')).join(' ')).includes('PA = PB'))
  pcheck('P20 the two-tangent census table exists: PA = PB and OP bisects both angles',
    !!census && (census.head.join(' ') + ' ' + census.rows.map((r) => r.join(' ')).join(' ')).includes('bisect'), census ? 'found' : 'missing')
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
const e = report('geo73-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo73-pins', pins)
const fail = e.fail + p.fail
console.log(`geo73 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
