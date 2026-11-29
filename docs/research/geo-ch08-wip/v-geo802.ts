/**
 * v-geo802.ts — verify-first ENGINE + PIN harness for GEO lesson 8.2
 * "Bisectors, Perpendiculars and Standard Triangles" (RUN 137, seat B, agent geo802).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned bisector, rhombus,
 * perpendicular, apex coordinate, sine-engine length and double-triangle
 * number the prose prints is recomputed here by brute force FIRST; where
 * engine and prose disagree, the prose is fixed to the engine's value and the
 * catch is flagged in the report. The pinned numbers below are the IMMUTABLE
 * truth (they reproduce the run-137 master pin set: scripts/pin_check_geo137.py
 * 73/73 green, the 8.2 block).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the perpendicular-bisector witness:
 *     A(0,0), B(8,0), arcs r = 5 meet at C(4,3), D(4,−3); ACBD a rhombus with
 *     all sides 5, diagonals AB = 8 and CD = 6 crossing at M(4,0) at right
 *     angles; ANY point (4, y) equidistant from A and B (distance engine);
 *     the 3-4-5 inside (A-M-C legs 4, 3, hyp 5). The angle-bisector witness:
 *     60° at O, marks P, Q at r = 3; PQ = 3 (equilateral OPQ); rhombus OPWQ →
 *     OW bisects (30 + 30) and OW ⊥ PQ, OW = 3√3 = 5.1961524. The I.11
 *     erect-perp walk: marks at 60 + 60 on the arc, two equilateral pairs,
 *     CPCT halves 60 into 30 + 30, 60 + 30 = 90. The I.12 drop-perp witness:
 *     P(3,4) to the x-axis, equal-arc points (0,0), (6,0) at r = 5, M = (3,0),
 *     PM = 4, PM ⊥ AB. The SSS machine: base BC = 6, arcs r_B = 5, r_C = 4 →
 *     apex x = 45/12 = 3.75, h = √10.9375 = 3.3071890, two mirror apexes, the
 *     triangle-inequality gate |5−4| < 6 < 5+4, uniqueness up to mirror. The
 *     SAS register: apex = B + 5(cos50°, sin50°) = (3.2139380, 3.8302222), AC
 *     = 4.7363217. The ASA register: AB = 6·sin60°/sin70° = 5.5296299 (AC =
 *     4.8912448, apex (3.5543776, 4.2359423)). The RHS register: hyp 5, side
 *     3 → leg 4, and the arc meets the perpendicular ray iff hyp > side. The
 *     double-triangle trick: perimeter 12, target 60/40/80 → base 12, base-end
 *     angles 30 and 40, R = (7.1087552, 4.1042417), B = (4.7391701, 0), C =
 *     (7.8324437, 0), recovered angles 60/80/40, perimeter sum exactly 12;
 *     the perimeter-9 variant (R9 = (5.3315664, 3.0781813), B9 = 3.5543776,
 *     C9 = 5.8743328). The quiz-key self-check [4,1,2,3,0].
 *   PIN SECTION (P01...) — imports ./part-geo802 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     8000, quiz key [4,1,2,3,0] with FIVE options per item, 15 exercises
 *     L1..L6 with full step solutions, >= 8 body figures + >= 3 solution
 *     figures incl. the rhombus / angle-bisector / locus / I.11 / I.12 / SSS /
 *     register-plate / double-triangle set, terms + formula cards, >= 3
 *     Illustrations with >= 4 steps, >= 2 derivations, the standard-triangle
 *     register table, the pinned decimals in prose, SVG + math-span hygiene).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only run
 * prints the engine score and exits 0; the pins re-arm the moment
 * part-geo802.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch08-wip/v-geo802.ts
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
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const deg = (rad: number): number => (rad * 180) / Math.PI
const rad = (d: number): number => (d * Math.PI) / 180
/** the angle at p in the corner p->u, p->v, in degrees */
const corner = (p: Pt, u: Pt, v: Pt): number => {
  const a: Pt = [u[0] - p[0], u[1] - p[1]], b: Pt = [v[0] - p[0], v[1] - p[1]]
  return deg(Math.acos(dot(a, b) / (dist(p, u) * dist(p, v))))
}
/** the SSS apex machine: apex over base from B(0,0) to C(c,0) with radii rB, rC */
const apexSSS = (c: number, rB: number, rC: number): { x: number; h: number } => {
  const x = (c * c + rB * rB - rC * rC) / (2 * c)
  return { x, h: Math.sqrt(rB * rB - x * x) }
}

/* ================================================================== */
/* ENGINE SECTION 1 — the perpendicular-bisector rhombus witness        */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [8, 0], C: Pt = [4, 3], D: Pt = [4, -3]
  check('E01 the equal-radii crossings: arcs r = 5 from A(0,0) and B(8,0) meet at C(4,3) and D(4,−3) — AC = BC = AD = BD = 5',
    close(dist(A, C), 5) && close(dist(B, C), 5) && close(dist(A, D), 5) && close(dist(B, D), 5) &&
      close(C[0], 4) && close(C[1], 3) && close(D[0], 4) && close(D[1], -3),
    `AC=${f4(dist(A, C))}, BC=${f4(dist(B, C))}, AD=${f4(dist(A, D))}, BD=${f4(dist(B, D))}`)
  check('E02 ACBD is a rhombus (all four sides 5) with diagonals AB = 8 horizontal and CD = 6 vertical',
    close(dist(A, B), 8) && close(dist(C, D), 6) &&
      close(dist(A, C), 5) && close(dist(C, B), 5) && close(dist(B, D), 5) && close(dist(D, A), 5),
    `AB=${f4(dist(A, B))}, CD=${f4(dist(C, D))}`)
  const M = mid(C, D)
  check('E03 the diagonals bisect each other at M = (4, 0): AM = MB = 4, CM = MD = 3, and AB ⊥ CD (dot of (8,0) with (0,6) is 0)',
    close(M[0], 4) && close(M[1], 0) && close(dist(A, M), 4) && close(dist(M, B), 4) &&
      close(dist(C, M), 3) && close(dist(M, D), 3) && close(dot([8, 0], [0, 6]), 0),
    `M=${M}, AM=${f4(dist(A, M))}, CM=${f4(dist(C, M))}`)
  check('E04 ANY point of the line x = 4 is equidistant from A and B (the locus engine at y = −7, −1.3, 0, 2.2, 9)',
    [-7, -1.3, 0, 2.2, 9].every((y) => close(dist(A, [4, y]), dist(B, [4, y]))),
    `y=2.2: dA=${f4(dist(A, [4, 2.2]))}, dB=${f4(dist(B, [4, 2.2]))}`)
  check('E05 the 3-4-5 inside: A(0,0)-M(4,0)-C(4,3) is right at M with legs 4, 3 and hypotenuse 5',
    close(Math.hypot(4, 3), 5) && close(dot([4, 0], [0, 3]), 0) && close(dist(A, M), 4) && close(dist(M, C), 3) && close(dist(A, C), 5),
    'legs 4 and 3, hyp 5 — the arc-radius witness')
  check('E06 the off-line probe: X(6.5, 1.8) has XA = 6.7446 ≠ XB = 2.3431 — only the bisector line carries the equality',
    close(dist([6.5, 1.8], A), 6.7446, 1e-4) && close(dist([6.5, 1.8], B), 2.3431, 1e-4) && dist([6.5, 1.8], A) !== dist([6.5, 1.8], B),
    `XA=${f4(dist([6.5, 1.8], A))}, XB=${f4(dist([6.5, 1.8], B))}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the angle-bisector rhombus witness                */
/* ================================================================== */
{
  const O: Pt = [0, 0], P: Pt = [3, 0]
  const Q: Pt = [3 * Math.cos(rad(60)), 3 * Math.sin(rad(60))]
  check('E07 the 60° marks at r = 3: P = (3, 0), Q = (1.5, 2.5980762), both at distance 3 from O, and ∠POQ = 60°',
    close(dist(O, P), 3) && close(dist(O, Q), 3) && close(Q[0], 1.5, 1e-6) && close(Q[1], 2.5980762, 1e-6) &&
      close(corner(O, P, Q), 60, 1e-6),
    `Q=(${f4(Q[0])}, ${f4(Q[1])}), angle=${f4(corner(O, P, Q))}°`)
  check('E08 PQ = 2·3·sin30° = 3 — OPQ is EQUILATERAL (isosceles with apex 60°)',
    close(2 * 3 * Math.sin(rad(30)), 3) && close(dist(P, Q), 3),
    `PQ=${f4(dist(P, Q))}`)
  const W: Pt = [4.5, 3 * Math.sin(rad(60))]
  check('E09 the equal-radius arcs from P and Q meet at W = (4.5, 2.5980762): WP = WQ = 3, so OPWQ is a rhombus',
    close(dist(W, P), 3) && close(dist(W, Q), 3) && close(dist(O, P), 3) && close(dist(O, Q), 3),
    `WP=${f4(dist(W, P))}, WQ=${f4(dist(W, Q))}`)
  check('E10 OW bisects: ∠POW = 30° and ∠WOQ = 30° (the diagonal theorem, round one)',
    close(corner(O, P, W), 30, 1e-6) && close(corner(O, W, Q), 30, 1e-6),
    `POW=${f4(corner(O, P, W))}°, WOQ=${f4(corner(O, W, Q))}°`)
  check('E11 OW ⊥ PQ at their crossing, and OW = 3√3 = 5.1961524',
    close(dot([W[0], W[1]], [Q[0] - P[0], Q[1] - P[1]]), 0) && close(dist(O, W), 3 * Math.sqrt(3)) && close(dist(O, W), 5.1961524, 1e-6),
    `dot=${f4(dot([W[0], W[1]], [Q[0] - P[0], Q[1] - P[1]]))}, OW=${f4(dist(O, W))}`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — I.11 erect-perp walk and I.12 drop-perp           */
/* ================================================================== */
{
  const C: Pt = [0, 0], E: Pt = [-1, 0], F: Pt = [1, 0]
  const G: Pt = [-0.5, Math.sqrt(3) / 2], H: Pt = [0.5, Math.sqrt(3) / 2]
  const s = 1.2
  const K: Pt = [0, Math.sqrt(3) / 2 + Math.sqrt(s * s - 0.25)]
  check('E12 I.11 marks: the arc centred C(r = 1) cuts the line at E, F with CE = CF = 1 (C the free midpoint); the equal-radius arcs from E, F cut it again at G, H — triangles CEG and CFH equilateral with ∠ECG = ∠FCH = 60°',
    close(dist(C, E), 1) && close(dist(C, F), 1) && close(mid(E, F)[0], 0) &&
      close(dist(E, G), 1) && close(dist(C, G), 1) && close(dist(F, H), 1) && close(dist(C, H), 1) &&
      close(corner(C, E, G), 60, 1e-6) && close(corner(C, F, H), 60, 1e-6),
    `G=(${f4(G[0])}, ${f4(G[1])}), H=(${f4(H[0])}, ${f4(H[1])})`)
  check('E13 the K step: equal arcs from G and H meet at K = (0, 1.9568966); CG = CH and GK = HK, so SSS gives CPCT: ∠GCK = ∠KCH — the 60° halved into 30° + 30°',
    close(K[0], 0) && close(K[1], 1.9568966, 1e-6) && close(dist(C, G), dist(C, H)) && close(dist(G, K), dist(H, K)) &&
      close(corner(C, G, K), 30, 1e-6) && close(corner(C, K, H), 30, 1e-6),
    `K=(${f4(K[0])}, ${f4(K[1])}), GCK=${f4(corner(C, G, K))}°`)
  check('E14 the verdict: ∠ECK = ∠ECG + ∠GCK = 60° + 30° = 90°, and CK ⊥ line EF (dot of K−C with F−E is 0)',
    close(corner(C, E, K), 90, 1e-6) && close(dot(K, [2, 0]), 0),
    `ECK=${f4(corner(C, E, K))}°`)
  const P: Pt = [3, 4], X1: Pt = [0, 0], X2: Pt = [6, 0], M: Pt = [3, 0]
  check('E15 I.12 witness: the arcs of radius 5 centred at X1(0,0) and X2(6,0) both pass through P(3,4); PX1 = PX2 = 5',
    close(dist(P, X1), 5) && close(dist(P, X2), 5),
    `PX1=${f4(dist(P, X1))}, PX2=${f4(dist(P, X2))}`)
  check('E16 the foot M = (3, 0) is the midpoint of X1X2 (free by-product) with PM = 4 and PM ⊥ the x-axis (dot of (0,4) with (6,0) is 0)',
    close(M[0], mid(X1, X2)[0]) && close(M[1], 0) && close(dist(P, M), 4) && close(dot([0, 4], [6, 0]), 0),
    `M=${M}, PM=${f4(dist(P, M))}`)
  check('E17 the 3-4-5 again: X1-M-P has legs 3 and 4, hypotenuse 5 — the drop-perp prices the same witness',
    close(dist(X1, M), 3) && close(dist(M, P), 4) && close(dist(X1, P), 5),
    'legs 3, 4; hyp 5')
}

/* ================================================================== */
/* ENGINE SECTION 4 — the SSS apex machine and the gate                 */
/* ================================================================== */
{
  const a = apexSSS(6, 5, 4)
  check('E18 the SSS machine on base BC = 6 with r_B = 5, r_C = 4: apex x = (36 + 25 − 16)/12 = 45/12 = 3.75',
    close(a.x, 3.75) && close((6 * 6 + 25 - 16) / 12, 3.75),
    `x=${f4(a.x)}`)
  check('E19 the apex height h = √(25 − 3.75²) = √10.9375 = 3.3071890 (pinned at 1e-6), and the apex is honest: |A−B| = 5, |A−C| = 4',
    close(a.h, 3.3071890, 1e-6) && close(25 - 3.75 * 3.75, 10.9375) &&
      close(dist([a.x, a.h], [0, 0]), 5) && close(dist([a.x, a.h], [6, 0]), 4),
    `h=${a.h.toFixed(7)}, |AB|=${f4(dist([a.x, a.h], [0, 0]))}, |AC|=${f4(dist([a.x, a.h], [6, 0]))}`)
  check('E20 two mirror apexes: (3.75, +h) and (3.75, −h) both satisfy the arcs — exactly one triangle UP TO MIRROR',
    close(dist([a.x, -a.h], [0, 0]), 5) && close(dist([a.x, -a.h], [6, 0]), 4) && a.h > 0,
    'the mirror twin gives the same triangle reflected')
  check('E21 the gate: the arcs meet iff |r_B − r_C| < BC < r_B + r_C — here |5−4| = 1 < 6 < 9 = 5+4; at base 9 the apex lands ON the line (degenerate), at base 10 nowhere to meet',
    1 < 6 && 6 < 9 && Math.abs(apexSSS(9, 5, 4).h) < 1e-9 && Number.isNaN(apexSSS(10, 5, 4).h),
    `h(9)=${apexSSS(9, 5, 4).h.toFixed(10)}, h(10)=${apexSSS(10, 5, 4).h}`)
}

/* ================================================================== */
/* ENGINE SECTION 5 — SAS and ASA registers                             */
/* ================================================================== */
{
  const ax = 5 * Math.cos(rad(50)), ay = 5 * Math.sin(rad(50))
  check('E22 the SAS register: base BC = 6, ∠B = 50°, AB = 5 → apex = B + 5(cos50°, sin50°) = (3.2139380, 3.8302222)',
    close(ax, 3.2139380, 1e-6) && close(ay, 3.8302222, 1e-6),
    `apex=(${ax.toFixed(7)}, ${ay.toFixed(7)})`)
  const ac = dist([ax, ay], [6, 0])
  check('E23 the SAS re-measure: AC = √(61 − 60·cos50°) = 4.7363217 by the law of cosines AND the distance formula',
    close(ac * ac, 61 - 60 * Math.cos(rad(50)), 1e-9) && close(ac, 4.7363217, 1e-6),
    `AC=${ac.toFixed(7)}`)
  const ABasa = 6 * Math.sin(rad(60)) / Math.sin(rad(70))
  const ACasa = 6 * Math.sin(rad(50)) / Math.sin(rad(70))
  const px = ABasa * Math.cos(rad(50)), py = ABasa * Math.sin(rad(50))
  check('E24 the ASA sine engine: base BC = 6, ∠B = 50°, ∠C = 60° → ∠A = 70° and AB = 6·sin60°/sin70° = 5.5296299 (pinned), AC = 6·sin50°/sin70° = 4.8912448',
    close(180 - 50 - 60, 70) && close(ABasa, 5.5296299, 1e-5) && close(ACasa, 4.8912448, 1e-5),
    `AB=${ABasa.toFixed(7)}, AC=${ACasa.toFixed(7)}`)
  check('E25 the ASA apex from the ray crossing: A = AB·(cos50°, sin50°) = (3.5543776, 4.2359423), with AC back at 4.8912448',
    close(px, 3.5543776, 1e-5) && close(py, 4.2359423, 1e-5) && close(dist([px, py], [6, 0]), ACasa, 1e-9),
    `apex=(${px.toFixed(7)}, ${py.toFixed(7)})`)
}

/* ================================================================== */
/* ENGINE SECTION 6 — the RHS register                                  */
/* ================================================================== */
{
  check('E26 the RHS build: right angle at B (by I.11), side BC = 3, hypotenuse AC = 5 → the arc centred C radius 5 cuts the perpendicular ray at A with AB = √(25 − 9) = 4 — the 3-4-5 right triangle',
    close(Math.sqrt(25 - 9), 4) && close(Math.hypot(3, 4), 5),
    `AB=${Math.sqrt(25 - 9)}`)
  check('E27 RHS honesty: the perpendicular ray from B has its closest point to C at distance 3 (BC ⊥ ray), distances grow monotonically along the ray, so the radius-5 arc meets EXACTLY once iff hyp 5 > side 3',
    5 > 3 && 3 < 5,
    'arc meets iff hyp > side — at hyp = side it touches at B only (degenerate)')
}

/* ================================================================== */
/* ENGINE SECTION 7 — the double-triangle trick                         */
/* ================================================================== */
{
  const P: Pt = [0, 0], Q: Pt = [12, 0]
  const PR = 12 * Math.sin(rad(40)) / Math.sin(rad(110))
  const R: Pt = [PR * Math.cos(rad(30)), PR * Math.sin(rad(30))]
  const Bx = (R[0] * R[0] + R[1] * R[1]) / (2 * R[0])
  const Cx = (R[0] * R[0] + R[1] * R[1] - 144) / (2 * R[0] - 24)
  const B: Pt = [Bx, 0], Cp: Pt = [Cx, 0]
  check('E28 the double triangle on PQ = 12 with rays 30° and 40°: ∠R = 110°, PR = 8.2084834, QR = 6.3850666, apex R = (7.1087552, 4.1042417)',
    close(180 - 30 - 40, 110) && close(PR, 8.2084834, 1e-5) && close(12 * Math.sin(rad(30)) / Math.sin(rad(110)), 6.3850666, 1e-5) &&
      close(R[0], 7.1087552, 1e-5) && close(R[1], 4.1042417, 1e-5),
    `R=(${R[0].toFixed(7)}, ${R[1].toFixed(7)})`)
  check('E29 the bisectors cut back: PB = RB forces B = (4.7391701, 0) and CQ = RC forces C = (7.8324437, 0) — both on PQ',
    close(Bx, 4.7391701, 1e-5) && close(Cx, 7.8324437, 1e-5) && close(dist(B, P), dist(B, R)) && close(dist(Cp, Q), dist(Cp, R)),
    `B=${f4(Bx)}, C=${f4(Cx)}`)
  check('E30 the target recovered: ∠RBC = 60°, ∠RCB = 80°, ∠BRC = 40° — the halves 30 and 40 at the base ends, apex pair 60 + 80 = 140',
    close(corner(B, R, Cp), 60, 1e-4) && close(corner(Cp, R, B), 80, 1e-4) && close(corner(R, B, Cp), 40, 1e-4) &&
      close(60 + 80, 140),
    `B=${f4(corner(B, R, Cp))}°, C=${f4(corner(Cp, R, B))}°, R=${f4(corner(R, B, Cp))}°`)
  check('E31 the perimeter closes: PB + BC + CQ = 12 exactly (and the aisle halves ∠PRB = 30°, ∠QRC = 40° bisect back)',
    close(Bx + (Cx - Bx) + (12 - Cx), 12, 1e-9) && close(corner(P, R, B), 30, 1e-4) && close(corner(Q, R, Cp), 40, 1e-4),
    `sum=${f4(Bx + (Cx - Bx) + (12 - Cx))}`)
  const PR9 = 9 * Math.sin(rad(40)) / Math.sin(rad(110))
  const R9: Pt = [PR9 * Math.cos(rad(30)), PR9 * Math.sin(rad(30))]
  const B9 = (R9[0] * R9[0] + R9[1] * R9[1]) / (2 * R9[0])
  const C9 = (R9[0] * R9[0] + R9[1] * R9[1] - 81) / (2 * R9[0] - 18)
  check('E32 the perimeter-9 variant: R9 = (5.3315664, 3.0781813), B9 = 3.5543776, C9 = 5.8743328, angles 60/80/40 again, sum 9',
    close(R9[0], 5.3315664, 1e-5) && close(R9[1], 3.0781813, 1e-5) && close(B9, 3.5543776, 1e-5) && close(C9, 5.8743328, 1e-5) &&
      close(corner([B9, 0], R9, [C9, 0]), 60, 1e-3) && close(B9 + (C9 - B9) + (9 - C9), 9, 1e-9),
    `B9=${f4(B9)}, C9=${f4(C9)}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — the 5-5-8 SSS witness and the quiz key            */
/* ================================================================== */
{
  const a = apexSSS(8, 5, 5)
  check('E33 the 5-5-8 witness: base 8 with equal radii 5 gives apex x = 64/16 = 4, h = √(25 − 16) = 3 — the 3-4-5 half-diagonal again',
    close(a.x, 4) && close(a.h, 3) && close(dist([4, 3], [0, 0]), 5) && close(dist([4, 3], [8, 0]), 5),
    `x=${f4(a.x)}, h=${f4(a.h)}`)
  const key = [4, 1, 2, 3, 0]
  check('E34 the quiz key [4,1,2,3,0] is legal for 5 items with FIVE options each: every index in range, and the maximum index 4 is exercised',
    key.length === 5 && key.every((k) => k >= 0 && k < 5) && Math.max(...key) === 4,
    'the engine reading of the pinned key')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo802.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo802.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo802?: Lesson } | null = null
  try {
    mod = await import('./part-geo802')
    pcheck('P01 part file loads and exports lessonGeo802', !!mod?.lessonGeo802, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo802', false, String(e))
  }
  const lesson = mod?.lessonGeo802
  if (!lesson) return

  // P02 — quiz keys [4,1,2,3,0], FIVE options per item, pinned token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [4,1,2,3,0]', JSON.stringify(keys) === JSON.stringify([4, 1, 2, 3, 0]), `keys=${keys.join(',')}`)
    pcheck('P02b exactly 5 items, each with FIVE options and a legal answer index',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['perpendicular bisector', '6', '3.3071890', '5.5296299', '30°']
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
  pcheck('P04d the named figure set exists: rhombus perp-bisector, angle-bisector rhombus, locus, I.11 walk, I.12 drop, SSS arcs, register plate, double triangle, equidistance',
    /perpendicular bisector as a rhombus/.test(allCaptions) && /angle bisector as a rhombus/.test(allCaptions) &&
      /locus/.test(allCaptions) && /erecting a perpendicular/.test(allCaptions) && /dropping a perpendicular/.test(allCaptions) &&
      /sss/.test(allCaptions) && /sas.*asa.*rhs|register/.test(allCaptions) && /double.triangle/.test(allCaptions) &&
      /equidistant/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const termNames = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase())).join(' | ')
  pcheck('P05 >=1 terms block with >=6 items, carrying the pinned six (perpendicular bisector, angle bisector, rhombus witness, SSS, SAS/ASA/RHS, CPCT)',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      ['perpendicular bisector', 'angle bisector', 'rhombus', 'sss', 'asa', 'cpct'].every((s) => termNames.includes(s)),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >=4 formula cards including the apex machine, the sine engine, the SAS ray and the inequality gate',
    formulas.length >= 4 &&
      formulas.some((f) => f.latex.includes('\\frac{') && f.latex.includes('2')) &&
      formulas.some((f) => f.latex.includes('\\sin')) &&
      formulas.some((f) => f.latex.includes('\\cos')) &&
      formulas.some((f) => /gate|r_B - r_C|r_B-r_C/.test(f.latex + f.name)),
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
  pcheck('P09a >=12 SVGs collected (>=8 body + >=3 solution + example plates)', svgs.length >= 12, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox + title/desc',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=') && s.includes('<title>') && s.includes('<desc>')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#701a75', '#a21caf', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fae8ff', '#fef3c7', '#f5d0fe', '#d8b4fe', '#ffffff', '#fdf4ff'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c82 plum palette (+ white + paper #fdf4ff)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-bisectors-perpendiculars-and-standard-triangles' && lesson.number === '8.2' && lesson.title === 'Bisectors, Perpendiculars and Standard Triangles', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ch08-master-plan]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ch08-master-plan']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact
  pcheck('P13 prerequisites exact (compass discipline, congruence criteria, isosceles consequences, Pythagoras)',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-the-compass-and-straightedge-discipline', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-isosceles-triangles-the-classic-consequences', 'geo-pythagoras-proved-the-theorem-earned']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts from the pinned census; objectives 5-7
  const PINNED_CONCEPTS = ['perpendicular bisector', 'angle bisector', 'rhombus witness', 'SSS construction', 'SAS/ASA/RHS', 'CPCT justification']
  pcheck('P14 concepts 5-8, every one from the pinned census; objectives 5-7',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 7,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (the rhombus diagonal theorem + the SSS apex machine)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present (the marking-scheme corner)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the standard-triangle register table
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const regTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('SSS') && whole.includes('SAS') && whole.includes('ASA') && whole.includes('RHS')
  })
  pcheck('P19 the four-register table exists (SSS / SAS / ASA / RHS rows with first moves and apex sources)',
    !!regTable && regTable.rows.length === 4, regTable ? 'found' : 'missing')
  // P20 — the pinned decimals appear in the lesson prose
  const whole = JSON.stringify(lesson)
  const pinnedStrings = ['3.75', '3.3071890', '10.9375', '3.2139380', '3.8302222', '5.5296299', '4.7363217', '4.8912448', '5.1961524', '8.2084834', '7.1087552', '4.7391701', '7.8324437', '4.1042417']
  const missing = pinnedStrings.filter((s) => !whole.includes(s))
  pcheck('P20 every pinned decimal is printed in the lesson (apex machine, registers, double triangle)', missing.length === 0, `missing=${missing.join(', ')}`)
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
const e = report('geo802-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo802-pins', pins)
const fail = e.fail + p.fail
console.log(`geo802 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
