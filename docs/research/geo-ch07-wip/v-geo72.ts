/**
 * v-geo72.ts — verify-first ENGINE + PIN harness for GEO lesson 7.2
 * "Angles in a Circle: Centre, Circumference, Segment" (RUN 135, seat RUN-135-B).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned number the prose
 * prints — the 110° → 55° stage on the r = 5 witness circle, the Thales 90°
 * and its hypotenuse-diameter converse, the same-segment 55°/55°, the
 * opposite-segment 55° + 125° = 180°, the cyclic quadrilateral 70 + 110 and
 * 100 + 80, the hexagon 60° → 30° and square 90° → 45°, the arc-84° → 42°
 * dial, the drills — is recomputed here by coordinate brute force FIRST;
 * where engine and prose disagree, the prose is fixed to the engine's value
 * and the catch is flagged in the report. The pinned numbers below are the
 * IMMUTABLE truth (they reproduce the run-135 master pin set
 * scripts/pin_check_geo135.py 65/65 green, the 7.2 block 702-01..702-08).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the r = 5 stage with central
 *     ∠AOB = 110°: chord 2·5·sin 55° = 8.1915204, minor arc 9.5993109,
 *     major arc 21.8166156; Theorem 9 recomputed by atan2 at many arc
 *     points (110° → 55°, and the α/β exterior-angle bookkeeping of BOTH
 *     cases: case I 2α + 2β with α = β = 27.5°, case II 2β − 2α with
 *     α = 12.5°, β = 67.5°); Thales (diameter → 90° at three arc points,
 *     dot product exactly 0) + the converse on the 3-4-5 and 5-12-13 right
 *     triangles (circumradii 2.5 and 6.5 exactly); same segment 55° = 55° =
 *     55° at three sliding positions; opposite segments 125° + 55° = 180°
 *     (halves of 250° and 110°, sum 360/2); the cyclic quadrilateral on
 *     arcs 40/120/20/180 with angles 70/100/110/80 and both pairs
 *     supplementary, sides 3.4202014, 8.6602540, 1.7364818 and 10 (the
 *     diameter); the hexagon (side = r = 5, central 60° → inscribed 30°,
 *     interior 120°) and the square (side 5√2 = 7.0710678, central 90° →
 *     inscribed 45°); the arc dial 84° → 42° with chord 6.6913061 and arc
 *     length 7.3303829; the drills: the 96° chase (48° and 132°), the
 *     fourth-angle ladder (70/100/110 → 80), the base angle 35° of the
 *     isosceles stage triangle, the bisector landing M = (5, 0) with
 *     ∠APM = 27.5° and ∠AMB = 125°; the quiz-key self-check [4,1,3,0,2].
 *   PIN SECTION (P01...) — imports ./part-geo702 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     8000, quiz key [4,1,3,0,2], 15 exercises L1..L6 with full step
 *     solutions, >= 9 body figures + >= 3 solution figures incl. the
 *     stage / proof / semicircle / converse / slide / supplement /
 *     cyclic / census / dial figures, terms + formula cards, >= 3
 *     Illustrations with >= 4 steps, >= 2 derivations, the census +
 *     register tables, SVG hygiene laws INCLUDING the >= 3px label
 *     clearance audit against every structural stroke, dot, ring and
 *     label).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo702.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch07-wip/v-geo72.ts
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
/** point on the witness circle at math angle thDeg (CCW), default r = 5 */
const onC = (thDeg: number, r = 5): Pt => [
  r * Math.cos((thDeg * Math.PI) / 180),
  r * Math.sin((thDeg * Math.PI) / 180),
]
/** the angle at vertex v between the rays v→p and v→q, in degrees */
const angleAt = (v: Pt, p: Pt, q: Pt): number => {
  const u: Pt = [p[0] - v[0], p[1] - v[1]]
  const w: Pt = [q[0] - v[0], q[1] - v[1]]
  const cs = dot(u, w) / (Math.hypot(u[0], u[1]) * Math.hypot(w[0], w[1]))
  return (Math.acos(Math.min(1, Math.max(-1, cs))) * 180) / Math.PI
}
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]

/* ================================================================== */
/* ENGINE SECTION 1 — the r = 5 stage: central ∠AOB = 110° (702-08/01) */
/* ================================================================== */
{
  const O: Pt = [0, 0]
  const A = onC(-55) // math −55°
  const B = onC(55) // math +55°
  check('E01 the stage: central ∠AOB = 110.0000000° on r = 5 (A at −55°, B at +55°)',
    close(angleAt(O, A, B), 110), `∠AOB=${f7(angleAt(O, A, B))}`)
  check('E02 the stage radii: |OA| = |OB| = 5 exactly (the 7.1 witness circle)',
    close(dist(O, A), 5, 1e-12) && close(dist(O, B), 5, 1e-12),
    `|OA|=${f7(dist(O, A))}, |OB|=${f7(dist(O, B))}`)
  check('E03 stage chord: |AB| = 2·5·sin 55° = 8.1915204 (7 dp)',
    close(dist(A, B), 8.1915204, 1e-6) && close(dist(A, B), 10 * Math.sin((55 * Math.PI) / 180), 1e-12),
    `|AB|=${f7(dist(A, B))}`)
  check('E04 minor arc AB = 5·110°·π/180 = 9.5993109 (7 dp)',
    close(5 * ((110 * Math.PI) / 180), 9.5993109, 1e-6), `arc=${f7(5 * ((110 * Math.PI) / 180))}`)
  check('E05 major arc AB = 5·250°·π/180 = 21.8166156 (7 dp); 110° + 250° = 360°',
    close(5 * ((250 * Math.PI) / 180), 21.8166156, 1e-6) && close(110 + 250, 360),
    `arc=${f7(5 * ((250 * Math.PI) / 180))}`)
  const P = onC(180)
  check('E06 THEOREM 9 witness: inscribed ∠APB at P(180°) on the remaining arc = 55.0000000° (110 = 2 × 55)',
    close(angleAt(P, A, B), 55) && close(2 * angleAt(P, A, B), 110),
    `∠APB=${f7(angleAt(P, A, B))}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — Theorem 9: the proof arithmetic, both cases      */
/* ================================================================== */
{
  const O: Pt = [0, 0]
  const A = onC(-55), B = onC(55)
  // case I: P at 180°, so the antipodal ray OX (X at 0°) lies INSIDE ∠AOB
  const P1 = onC(180), X1 = onC(0)
  const a1 = angleAt(A, O, P1) // ∠OAP
  const a1p = angleAt(P1, O, A) // ∠APO
  const b1 = angleAt(B, O, P1) // ∠OBP
  const b1p = angleAt(P1, O, B) // ∠OPB
  check('E07 case I isosceles triangles: OA = OP forces ∠OAP = ∠APO and OB = OP forces ∠OBP = ∠OPB (exact by radii)',
    close(a1, a1p) && close(b1, b1p) && close(dist(O, P1), 5, 1e-12),
    `∠OAP=${f7(a1)} = ∠APO=${f7(a1p)}; ∠OBP=${f7(b1)} = ∠OPB=${f7(b1p)}`)
  check('E08 case I exterior angles: ∠AOX = 2α = 55°, ∠XOB = 2β = 55° with α = β = 27.5°; 2α + 2β = 110° = ∠AOB and α + β = 55° = ∠APB',
    close(angleAt(O, A, X1), 2 * a1) && close(angleAt(O, X1, B), 2 * b1) &&
      close(a1, 27.5) && close(b1, 27.5) && close(2 * a1 + 2 * b1, 110) && close(a1 + b1, angleAt(P1, A, B)),
    `α=${f7(a1)}, β=${f7(b1)}, ∠AOX=${f7(angleAt(O, A, X1))}, ∠XOB=${f7(angleAt(O, X1, B))}`)
  // case II: P at 100° (still on the major arc), X at 280° lies OUTSIDE ∠AOB
  const P2 = onC(100), X2 = onC(280)
  const a2 = angleAt(A, O, P2), b2 = angleAt(B, O, P2)
  check('E09 case II (ray OX outside ∠AOB): ∠AOX = 2α = 25°, ∠XOB = 2β = 135° with α = 12.5°, β = 67.5°; 2β − 2α = 110° = ∠AOB and β − α = 55° = ∠APB',
    close(angleAt(O, A, X2), 2 * a2) && close(angleAt(O, X2, B), 2 * b2) &&
      close(a2, 12.5) && close(b2, 67.5) && close(2 * b2 - 2 * a2, 110) && close(b2 - a2, angleAt(P2, A, B)) &&
      close(angleAt(P2, A, B), 55),
    `α=${f7(a2)}, β=${f7(b2)}, ∠AOX=${f7(angleAt(O, A, X2))}, ∠XOB=${f7(angleAt(O, X2, B))}, ∠APB=${f7(angleAt(P2, A, B))}`)
  let sweepOk = true
  const sweepDetail: string[] = []
  for (const th of [40, 60, 84, 90, 110, 150, 200]) {
    const Ai = onC(-th / 2), Bi = onC(th / 2), Pi = onC(180)
    const ins = angleAt(Pi, Ai, Bi)
    if (!close(ins, th / 2)) sweepOk = false
    sweepDetail.push(`${th}→${f7(ins)}`)
  }
  check('E10 Theorem 9 sweep: central 40/60/84/90/110/150/200 → inscribed exactly half at every arc point',
    sweepOk, sweepDetail.join(', '))
}

/* ================================================================== */
/* ENGINE SECTION 3 — Thales: the semicircle 90° + the converse        */
/* ================================================================== */
{
  const A: Pt = [-5, 0], B: Pt = [5, 0], O: Pt = [0, 0]
  let famOk = true
  const fam: string[] = []
  for (const th of [35, 90, 140]) {
    const P = onC(th)
    const v: Pt = [P[0] - A[0], P[1] - A[1]]
    const w: Pt = [P[0] - B[0], P[1] - B[1]]
    if (!close(angleAt(P, A, B), 90) || !close(dot(v, w), 0, 1e-9)) famOk = false
    fam.push(`${th}°→${f7(angleAt(P, A, B))} (dot ${dot(v, w).toExponential(1)})`)
  }
  check('E11 THALES: diameter AB, P at 35°/90°/140° on the circle — ∠APB = 90.0000000° each, dot product exactly 0',
    famOk, fam.join(', '))
  check('E12 Thales is Theorem 9 at the extreme: the diameter is a 180° central angle (straight), and half of 180° = 90°',
    close(angleAt(O, A, B), 180) && close(180 / 2, 90), `central=${f7(angleAt(O, A, B))}`)
  // converse, witness 1: the 3-4-5 triangle (0,0), (4,0), (4,3)
  const R: Pt = [0, 0], S: Pt = [4, 0], Tv: Pt = [4, 3]
  const M1 = mid(R, Tv) // hypotenuse midpoint (2, 1.5)
  const rightAt = (v: Pt, p: Pt, q: Pt): boolean =>
    close(dot([p[0] - v[0], p[1] - v[1]], [q[0] - v[0], q[1] - v[1]]), 0)
  check('E13 CONVERSE witness 3-4-5: right angle at (4,0) of (0,0),(4,0),(4,3); hypotenuse 5; centre M(2,1.5); all three vertices at distance 2.5 = 5/2 exactly',
    rightAt(S, R, Tv) && close(dist(R, Tv), 5) && close(dist(M1, S), 2.5, 1e-12) &&
      close(dist(M1, R), 2.5, 1e-12) && close(dist(M1, Tv), 2.5, 1e-12),
    `|MR|=${f7(dist(M1, R))}, |MS|=${f7(dist(M1, S))}, |MT|=${f7(dist(M1, Tv))}`)
  // converse, witness 2: the 5-12-13 triangle
  const U: Pt = [0, 0], V: Pt = [5, 0], W: Pt = [0, 12]
  const M2 = mid(V, W)
  check('E14 CONVERSE witness 5-12-13: right angle at (0,0); hypotenuse 13; centre M(2.5,6); circumradius 6.5 = 13/2 exactly',
    rightAt(U, V, W) && close(dist(V, W), 13) && close(dist(M2, U), 6.5, 1e-12) &&
      close(dist(M2, V), 6.5, 1e-12) && close(dist(M2, W), 6.5, 1e-12),
    `|MU|=${f7(dist(M2, U))}, |MV|=${f7(dist(M2, V))}, |MW|=${f7(dist(M2, W))}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — same segment (702-03) and opposite segments      */
/* ================================================================== */
{
  const A = onC(-55), B = onC(55)
  const P1 = onC(130), P2 = onC(180), P3 = onC(230)
  const a1 = angleAt(P1, A, B), a2 = angleAt(P2, A, B), a3 = angleAt(P3, A, B)
  check('E15 SAME SEGMENT: P at 130°, 180°, 230° on the major arc — ∠APB = 55.0000000° at all three positions',
    close(a1, 55) && close(a2, 55) && close(a3, 55),
    `${f7(a1)}, ${f7(a2)}, ${f7(a3)}`)
  check('E16 same segment, the reason: each equals half the SAME central angle 110°/2 = 55° (Theorem 9 applied thrice)',
    close(a1, 110 / 2) && close(a2, 110 / 2) && close(a3, 110 / 2), 'one central angle, three equal halves')
  const Q = onC(0), Q2 = onC(-20)
  const q1 = angleAt(Q, A, B), q2 = angleAt(Q2, A, B)
  check('E17 OPPOSITE SEGMENTS: Q at 0° (and −20°) on the minor arc — ∠AQB = 125.0000000° at each',
    close(q1, 125) && close(q2, 125), `${f7(q1)}, ${f7(q2)}`)
  check('E18 the supplement: 55° + 125° = 180° exactly; the two central angles 110° + 250° = 360° halve to 55° + 125° = 360°/2',
    close(55 + 125, 180) && close(110 + 250, 360) && close(110 / 2 + 250 / 2, 180),
    'halves of supplementary central angles are supplementary')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the cyclic quadrilateral 70/100/110/80 (702-05)  */
/* ================================================================== */
{
  const O: Pt = [0, 0]
  const A = onC(0), B = onC(40), C = onC(160), D = onC(180)
  const angA = angleAt(A, B, D), angB = angleAt(B, A, C), angC = angleAt(C, B, D), angD = angleAt(D, C, A)
  check('E19 CYCLIC QUAD on arcs AB=40°, BC=120°, CD=20°, DA=180°: angles A=70, B=100, C=110, D=80 (each to 7 dp)',
    close(angA, 70) && close(angB, 100) && close(angC, 110) && close(angD, 80),
    `A=${f7(angA)}, B=${f7(angB)}, C=${f7(angC)}, D=${f7(angD)}`)
  check('E20 both opposite pairs supplementary: 70 + 110 = 180 and 100 + 80 = 180; all four sum to 360°',
    close(70 + 110, 180) && close(100 + 80, 180) && close(angA + angB + angC + angD, 360),
    `A+C=${f7(angA + angC)}, B+D=${f7(angB + angD)}`)
  check('E21 the arc bookkeeping: arcs 40 + 120 + 20 + 180 = 360; ∠A = (arc BC + arc CD)/2 = 70, ∠B = (arc CD + arc DA)/2 = 100, ∠C = (arc DA + arc AB)/2 = 110, ∠D = (arc AB + arc BC)/2 = 80',
    close(40 + 120 + 20 + 180, 360) && close((120 + 20) / 2, 70) && close((20 + 180) / 2, 100) &&
      close((180 + 40) / 2, 110) && close((40 + 120) / 2, 80),
    'each angle = half the arc its two neighbours cut off')
  check('E22 quad sides on r = 5: |AB| = 3.4202014, |BC| = 8.6602540, |CD| = 1.7364818, |DA| = 10 — the DIAMETER (D and A antipodal)',
    close(dist(A, B), 3.4202014, 1e-6) && close(dist(B, C), 8.6602540, 1e-6) &&
      close(dist(C, D), 1.7364818, 1e-6) && close(dist(D, A), 10, 1e-9) && close(dist(O, D) + dist(O, A), 10, 1e-9),
    `|AB|=${f7(dist(A, B))}, |BC|=${f7(dist(B, C))}, |CD|=${f7(dist(C, D))}, |DA|=${f7(dist(D, A))}`)
  check('E23 the diagonal DA is a diameter, so Thales hides inside: ∠DBA = ∠DCA = 90° (angles on the diameter DA)',
    close(angleAt(B, D, A), 90) && close(angleAt(C, D, A), 90),
    `∠DBA=${f7(angleAt(B, D, A))}, ∠DCA=${f7(angleAt(C, D, A))}`)
}

/* ================================================================== */
/* ENGINE SECTION 6 — the inscribed census: hexagon 30°, square 45°    */
/* ================================================================== */
{
  const V = [0, 60, 120, 180, 240, 300].map((t) => onC(t))
  const O: Pt = [0, 0]
  check('E24 HEXAGON: central angle between adjacent vertices = 60.0000000°; side |V0V1| = 5 = r exactly (chord 60° = radius)',
    close(angleAt(O, V[0], V[1]), 60) && close(dist(V[0], V[1]), 5, 1e-12),
    `central=${f7(angleAt(O, V[0], V[1]))}, side=${f7(dist(V[0], V[1]))}`)
  const insHex = angleAt(V[3], V[0], V[1])
  check('E25 hexagon side: the inscribed angle on the major arc = 30.0000000° (vertex at 180°, side V0V1)',
    close(insHex, 30), `∠=${f7(insHex)}`)
  check('E26 hexagon 30° TWO WAYS: central 60° = 2 × 30° (Theorem 9) AND intercepted arc 60° → ½ × 60° = 30° (arc-half) — both land on 30°',
    close(60 / 2, insHex) && close(insHex, 30) && close(2 * insHex, 60), 'one number, two engines')
  check('E27 hexagon interior angle = 120° = ½ × major arc 240° (the inside angle at a vertex subtends the far arc)',
    close(angleAt(V[1], V[0], V[2]), 120) && close(240 / 2, 120),
    `interior=${f7(angleAt(V[1], V[0], V[2]))}`)
  const S = [45, 135, 225, 315].map((t) => onC(t))
  const insSq = angleAt(S[2], S[0], S[1])
  check('E28 SQUARE: central 90°; side = 5√2 = 7.0710678; inscribed angle on the major arc = 45.0000000°; interior 90° = ½ × 180° (the neighbours of a vertex are antipodal — Thales inside the square)',
    close(angleAt(O, S[0], S[1]), 90) && close(dist(S[0], S[1]), 7.0710678, 1e-6) &&
      close(insSq, 45) && close(angleAt(S[1], S[0], S[2]), 90) && close(180 / 2, 90),
    `side=${f7(dist(S[0], S[1]))}, inscribed=${f7(insSq)}`)
}

/* ================================================================== */
/* ENGINE SECTION 7 — the arc-half dial: 84° → 42° (702-07)            */
/* ================================================================== */
{
  const A = onC(-42), B = onC(42), P = onC(180)
  const ins = angleAt(P, A, B)
  check('E29 ARC DIAL: arc AB = 84° → inscribed ∠APB = 42.0000000° (inscribed = ½ intercepted arc)',
    close(ins, 42) && close(84 / 2, ins), `∠APB=${f7(ins)}`)
  let dialOk = true
  const dial: string[] = []
  for (const arc of [30, 84, 120, 180, 250]) {
    const Ai = onC(-arc / 2), Bi = onC(arc / 2), Pi = onC(180)
    const v = angleAt(Pi, Ai, Bi)
    if (!close(v, arc / 2)) dialOk = false
    dial.push(`${arc}→${f7(v)}`)
  }
  check('E30 dial sweep: arcs 30/84/120/180/250 → inscribed exactly half every time (180° → 90° is Thales again)',
    dialOk, dial.join(', '))
  check('E31 arc 84° on r = 5: chord = 2·5·sin 42° = 6.6913061; arc length = 5·84°·π/180 = 7.3303829 (7 dp)',
    close(dist(A, B), 6.6913061, 1e-6) && close(5 * ((84 * Math.PI) / 180), 7.3303829, 1e-6),
    `chord=${f7(dist(A, B))}, arc=${f7(5 * ((84 * Math.PI) / 180))}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — the drills + the quiz witnesses                  */
/* ================================================================== */
{
  // the three-angle chase: central 96°
  const A = onC(-48), B = onC(48), P = onC(180), Q = onC(0)
  const p = angleAt(P, A, B), q = angleAt(Q, A, B)
  check('E32 CHASE drill: central ∠AOB = 96° → ∠APB = 48.0000000° on the major arc, ∠AQB = 132.0000000° on the minor arc, 48 + 132 = 180',
    close(angleAt([0, 0] as Pt, A, B), 96) && close(p, 48) && close(q, 132) && close(p + q, 180),
    `∠APB=${f7(p)}, ∠AQB=${f7(q)}`)
  // the fourth-angle ladder: arcs 40/120/20/180 given A=70, B=100, C=110
  const D = (40 + 120) / 2
  check('E33 LADDER drill: cyclic quad with ∠A = 70, ∠B = 100, ∠C = 110 forces ∠D = ½(arc AB + arc BC) = ½(40° + 120°) = 80°; 70 + 100 + 110 + 80 = 360',
    close(D, 80) && close(70 + 100 + 110 + 80, 360) && close(180 - 70, 110) && close(180 - 100, 80),
    `∠D=${f7(D)}; exterior at A = 180° − 70° = 110° = ∠C`)
  // the stage base angle (the isosceles triangle OAB)
  const O: Pt = [0, 0]
  const As = onC(-55), Bs = onC(55)
  check('E34 the stage triangle OAB is isosceles: base angles ∠OAB = ∠OBA = (180° − 110°)/2 = 35.0000000°',
    close(angleAt(As, O, Bs), 35) && close(angleAt(Bs, O, As), 35) && close((180 - 110) / 2, 35),
    `∠OAB=${f7(angleAt(As, O, Bs))}`)
  // the L6 bisector landing
  const P6 = onC(180), M = onC(0)
  check('E35 BISECTOR landing: the bisector of ∠APB from P(180°) meets the circle again at M(5,0), the midpoint of the minor arc — ∠APM = ∠MPB = 27.5°, arcs AM = MB = 55°, and ∠AMB = 125°',
    close(angleAt(P6, As, M), 27.5) && close(angleAt(P6, M, Bs), 27.5) &&
      close(angleAt(O, As, M), 55) && close(angleAt(O, M, Bs), 55) && close(angleAt(M, As, Bs), 125),
    `∠APM=${f7(angleAt(P6, As, M))}, ∠AMB=${f7(angleAt(M, As, Bs))}`)
  check('E36 quiz numeric witnesses: 110 → 55 (E06), the semicircle 90° (E11), same-segment 55° (E15), opposite-segment 125° (E17), arc 84° → 42° (E29) — every quiz number is an engine number',
    close(angleAt(onC(180), onC(-55), onC(55)), 55) && close(angleAt(onC(90), [-5, 0], [5, 0]), 90) &&
      close(angleAt(onC(0), onC(-55), onC(55)), 125) && close(angleAt(onC(180), onC(-42), onC(42)), 42),
    'no quiz number outside the engine')
  check('E37 the stage carries everything on ONE circle: r = 5 with chord 8.1915204, arcs 9.5993109 and 21.8166156, inscribed 55° and 125°, base angles 35° — the 7.1 witness circle unchanged',
    close(dist(onC(-55), onC(55)), 8.1915204, 1e-6) && close(5 * ((110 * Math.PI) / 180), 9.5993109, 1e-6) &&
      close(5 * ((250 * Math.PI) / 180), 21.8166156, 1e-6) && close(angleAt(onC(180), onC(-55), onC(55)), 55) &&
      close(angleAt(onC(0), onC(-55), onC(55)), 125) && close(angleAt(onC(-55), [0, 0], onC(55)), 35),
    'one radius, every pinned number')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
interface Box { l: number; r: number; t: number; b: number }
interface SegEl { x1: number; y1: number; x2: number; y2: number }
interface CircEl { cx: number; cy: number; r: number }
const clampv = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v))
const boxNear = (bx: Box, cx: number, cy: number): number => {
  const dx = Math.max(bx.l - cx, 0, cx - bx.r)
  const dy = Math.max(bx.t - cy, 0, cy - bx.b)
  return Math.hypot(dx, dy)
}
const boxFar = (bx: Box, cx: number, cy: number): number => {
  let m = 0
  for (const [px, py] of [[bx.l, bx.t], [bx.r, bx.t], [bx.l, bx.b], [bx.r, bx.b]] as Array<[number, number]>) {
    m = Math.max(m, Math.hypot(px - cx, py - cy))
  }
  return m
}
const ptSeg = (px: number, py: number, s: SegEl): number => {
  const dx = s.x2 - s.x1, dy = s.y2 - s.y1
  const L2 = dx * dx + dy * dy
  const t = L2 === 0 ? 0 : clampv(((px - s.x1) * dx + (py - s.y1) * dy) / L2, 0, 1)
  return Math.hypot(px - (s.x1 + t * dx), py - (s.y1 + t * dy))
}
const segX = (a: SegEl, b: SegEl): boolean => {
  const d1 = (b.x2 - b.x1) * (a.y1 - b.y1) - (b.y2 - b.y1) * (a.x1 - b.x1)
  const d2 = (b.x2 - b.x1) * (a.y2 - b.y1) - (b.y2 - b.y1) * (a.x2 - b.x1)
  const d3 = (a.x2 - a.x1) * (b.y1 - a.y1) - (a.y2 - a.y1) * (b.x1 - a.x1)
  const d4 = (a.x2 - a.x1) * (b.y2 - a.y1) - (a.y2 - a.y1) * (b.x2 - a.x1)
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))
}
const boxSeg = (bx: Box, s: SegEl): number => {
  const edges: SegEl[] = [
    { x1: bx.l, y1: bx.t, x2: bx.r, y2: bx.t },
    { x1: bx.l, y1: bx.b, x2: bx.r, y2: bx.b },
    { x1: bx.l, y1: bx.t, x2: bx.l, y2: bx.b },
    { x1: bx.r, y1: bx.t, x2: bx.r, y2: bx.b },
  ]
  if ((s.x1 >= bx.l && s.x1 <= bx.r && s.y1 >= bx.t && s.y1 <= bx.b) ||
      (s.x2 >= bx.l && s.x2 <= bx.r && s.y2 >= bx.t && s.y2 <= bx.b)) return 0
  let m = Infinity
  for (const e of edges) {
    if (segX(e, s)) return 0
    m = Math.min(m, ptSeg(e.x1, e.y1, s), ptSeg(e.x2, e.y2, s), ptSeg(s.x1, s.y1, e), ptSeg(s.x2, s.y2, e))
  }
  return m
}
const boxBox = (a: Box, b: Box): number => {
  const dx = Math.max(0, Math.max(a.l - b.r, b.l - a.r))
  const dy = Math.max(0, Math.max(a.t - b.b, b.t - a.b))
  return Math.hypot(dx, dy)
}
const boxCirc = (bx: Box, c: CircEl): number => {
  const near = boxNear(bx, c.cx, c.cy)
  const far = boxFar(bx, c.cx, c.cy)
  if (c.r <= 8) return near === 0 ? 0 : Math.max(0, near - c.r) // dot disk
  if (near <= c.r && c.r <= far) return 0 // ring cuts the box
  return c.r > far ? Math.max(0, c.r - far) : Math.max(0, near - c.r) // ring semantics
}

async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo702.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo702.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo702?: Lesson } | null = null
  try {
    mod = await import('./part-geo702')
    pcheck('P01 part file loads and exports lessonGeo702', !!mod?.lessonGeo702, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo702', false, String(e))
  }
  const lesson = mod?.lessonGeo702
  if (!lesson) return

  // P02 — quiz keys [4,1,3,0,2], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [4,1,3,0,2]', JSON.stringify(keys) === JSON.stringify([4, 1, 3, 0, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 1 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = [
      'the centre reads double',
      'angle in a semicircle is a right angle',
      'angles in the same segment are equal',
      'opposite-segment angles are supplementary',
      'half the intercepted arc',
    ]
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
    for (const q of allQ) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++
      else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P03d every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises', solFigs >= 3, `count=${solFigs}`)
    const figQs = allQ.filter((q) => (q.figures?.length ?? 0) > 0).length
    pcheck('P04e >=3 exercises carry their own solution figure', figQs >= 3, `count=${figQs}`)
  }

  // P04a — body figures (spec: >= 9)
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=9 body figure blocks (spec floor)', bodyFigs >= 9, `count=${bodyFigs}`)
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
  pcheck('P04d the named figure set exists: 110° stage, Theorem 9 proof, semicircle family, hypotenuse converse, same-segment slide, opposite segments, cyclic quadrilateral, hexagon, square, 84° dial',
    ['110°', 'theorem 9', 'semicircle', 'hypotenuse', 'same-segment', 'opposite segment', 'cyclic quadrilateral', 'hexagon', 'square', '84°'].every((t) => allCaptions.includes(t)),
    allCaptions.slice(0, 140))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const allTerms = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase()))
  pcheck('P05 >=1 terms block with >=6 items, including the pinned six (central angle, inscribed angle, same segment, opposite segments, angle in a semicircle, intercepted arc)',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      ['central angle', 'inscribed angle', 'same segment', 'opposite segments', 'angle in a semicircle', 'intercepted arc'].every((t) => allTerms.includes(t)),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; note?: string }>
  const fBlob = formulas.map((f) => `${f.name} ${f.note ?? ''}`).join(' ').toLowerCase()
  pcheck('P06 >=4 formula cards: central = 2 × inscribed, inscribed = ½ arc, same-segment equality, opposite-segment supplement',
    formulas.length >= 4 && /double|theorem 9/.test(fBlob) && /half/.test(fBlob) &&
      /same.segment/.test(fBlob) && /supplement/.test(fBlob),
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
  const allowed = new Set(['#4c1d95', '#5b21b6', '#6d28d9', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ede9fe', '#fef3c7', '#ddd6fe', '#c4b5fd', '#ffffff', '#f5f3ff'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c72 violet palette (+ white + paper #f5f3ff)', badHex.length === 0, badHex.join(','))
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
  // P09i — the >= 3px label-clearance law (structural strokes, dots, rings, labels)
  const clrFails: string[] = []
  svgs.forEach((s, fi) => {
    const txts: Array<{ t: string; box: Box }> = []
    for (const m of s.matchAll(/<text x="([0-9.]+)" y="([0-9.]+)" font-family="[^"]*" font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)<\/text>/g)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), fs = parseFloat(m[3]), anch = m[4], t = m[5]
      const w = t.length * fs * 0.62
      const l = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      txts.push({ t, box: { l, r: l + w, t: y - 0.5 * fs, b: y + 0.5 * fs } })
    }
    const segs: SegEl[] = []
    for (const m of s.matchAll(/<line x1="([0-9.]+)" y1="([0-9.]+)" x2="([0-9.]+)" y2="([0-9.]+)" stroke="[^"]*" stroke-width="([0-9.]+)"/g)) {
      if (parseFloat(m[5]) >= 2) segs.push({ x1: parseFloat(m[1]), y1: parseFloat(m[2]), x2: parseFloat(m[3]), y2: parseFloat(m[4]) })
    }
    const circs: CircEl[] = []
    for (const m of s.matchAll(/<circle cx="([0-9.]+)" cy="([0-9.]+)" r="([0-9.]+)"/g)) {
      circs.push({ cx: parseFloat(m[1]), cy: parseFloat(m[2]), r: parseFloat(m[3]) })
    }
    for (const tx of txts) {
      for (const sg of segs) {
        const d = boxSeg(tx.box, sg)
        if (d < 3) clrFails.push(`fig${fi + 1} "${tx.t}" vs line (${sg.x1.toFixed(0)},${sg.y1.toFixed(0)})-(${sg.x2.toFixed(0)},${sg.y2.toFixed(0)}) d=${d.toFixed(1)}`)
      }
      for (const c of circs) {
        const d = boxCirc(tx.box, c)
        if (d < 3) clrFails.push(`fig${fi + 1} "${tx.t}" vs circle (${c.cx.toFixed(0)},${c.cy.toFixed(0)}) r=${c.r} d=${d.toFixed(1)}`)
      }
    }
    for (let i = 0; i < txts.length; i++) {
      for (let j = i + 1; j < txts.length; j++) {
        const d = boxBox(txts[i].box, txts[j].box)
        if (d < 3) clrFails.push(`fig${fi + 1} "${txts[i].t}" vs "${txts[j].t}" d=${d.toFixed(1)}`)
      }
    }
  })
  pcheck('P09i labels keep >= 3px clearance from every structural stroke (width >= 2), dot, ring and other label',
    clrFails.length === 0, clrFails.slice(0, 8).join(' ; '))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-angles-in-a-circle-centre-circumference-segment' && lesson.number === '7.2' && lesson.title === 'Angles in a Circle: Centre, Circumference, Segment', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-circles-ground-135, geo-drive-m1-triangles-ground-135, geo-circle-canon-135]',
    JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact
  pcheck('P13 prerequisites exact [geo-chords-and-arcs-the-first-circle-theorems, geo-polygons-vertex-side-angle-sums-convexity]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-chords-and-arcs-the-first-circle-theorems', 'geo-polygons-vertex-side-angle-sums-convexity']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['central angle', 'inscribed angle', 'angle in a semicircle', 'same segment', 'opposite segments', 'cyclic quadrilateral', 'intercepted arc', 'arc measure']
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
  // P17 — derivation blocks (Theorem 9 + opposite-segment supplement + Thales converse)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; title: string }>
  const dBlob = derivs.map((d) => d.title.toLowerCase()).join(' | ')
  pcheck('P17 >=2 derivation blocks, incl. the Theorem 9 doubling, the opposite-segment supplement and the hypotenuse converse',
    derivs.length >= 2 && dBlob.includes('theorem 9') && (dBlob.includes('opposite segment') || dBlob.includes('supplement')) && (dBlob.includes('hypotenuse') || dBlob.includes('converse')),
    dBlob)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the inscribed census table
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const census = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).toLowerCase().includes('central angle'))
  const censusBlob = census ? (census.head.join(' ') + ' ' + census.rows.map((r) => r.join(' ')).join(' ')) : ''
  pcheck('P19 the inscribed census table exists: rows for the hexagon 60/30, square 90/45, dial 84/42, stage 110/55, semicircle 180/90',
    !!census && ['60', '30', '90', '45', '84', '42', '110', '55', '180'].every((s) => censusBlob.includes(s)), census ? 'found' : 'missing')
  // P20 — the exam-registers table
  const reg = tables.find((t) => (t.rows.join(' ') + ' ' + t.head.join(' ')).toLowerCase().includes('same segment'))
  const regBlob = reg ? (reg.head.join(' ') + ' ' + reg.rows.map((r) => r.join(' ')).join(' ')).toLowerCase() : ''
  pcheck('P20 the exam-registers table exists: the halve / copy / subtract-from-180 / right-angle moves named',
    !!reg && ['halve', 'subtract from 180', 'right angle'].every((s) => regBlob.includes(s)), reg ? 'found' : 'missing')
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
const e = report('geo72-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo72-pins', pins)
const fail = e.fail + p.fail
console.log(`geo72 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
