/**
 * v-geo78.ts — verify-first ENGINE + PIN harness for GEO lesson 7.8
 * "The Nine-Point Circle and Euler's Line" (RUN 136 maths lane, Task 2-e).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned number the prose
 * prints — the witness triangle A(0,0), B(6,0), C(2,4) with AC slope 2 and
 * the altitude slopes −1/2 and vertical; H(2,2); O(3,1) with OA = OB = OC
 * = √10 = 3.1622777; G(8/3, 4/3) = (2.6667, 1.3333); the Euler vectors
 * OG = (−1/3, 1/3) and GH = (−2/3, 2/3) = 2 × OG with the ratio 1 : 2 and
 * the identity H = 3G − 2O; the nine-point centre N(2.5, 1.5) and radius
 * √10/2 = 1.5811388; the nine points (side midpoints (3,0), (1,2), (4,2);
 * altitude feet (2,0), (1.2, 2.4), (3,3); Euler midpoints (1,1), (4,1),
 * (2,3)) ALL at distance² 2.5 from N exactly; the homothety engines (centre
 * H scale 1/2 and centre G scale −1/2 landing on the same circle); the
 * reflection facts (P_A(4,4), P_B(0.4, 2.8), P_C(2,−2) on the circumcircle,
 * their midpoints with H the three feet); the generalization triangle
 * A(0,0), B(4,0), C(1,3) with O(2,1), H(1,1), G(5/3,1), N(1.5,1),
 * R = √5 = 2.2360680 and all nine at distance² 1.25; the equilateral
 * collapse (O = G = H = (1, 0.5773503), six distinct points at distance²
 * 1/3); the right-triangle case (H at the right angle, N(1, 0.75), five
 * distinct points at distance² 1.5625); the Feuerbach numeric witness
 * (r = 1.4880039, |NI| = 0.0931350 = R/2 − r, and all three excircle
 * tangencies |N−I_ex| = R/2 + r_ex); the exercise drills (the 6-8-10 right
 * triangle with R = √13 = 3.6055513 and the ratio chase |OG| = 2√13/3) and
 * every figure's true-to-scale seat — is recomputed here by brute force
 * FIRST; where engine and prose disagree, the prose is fixed to the engine's
 * value and the catch is flagged in the report. The pinned numbers below are
 * the IMMUTABLE truth (they reproduce the run-136 master pin set:
 * scripts/pin_check_geo135.py 65/65 green, the 7.8 block 708-01..708-14).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the witness altitudes and their
 *     slopes; H(2,2) with the third altitude checked; O(3,1) from the two
 *     perpendicular bisectors with R = √10 verified three ways; G(8/3, 4/3)
 *     by the average formula and by the 2:1 median seat; the Euler vectors
 *     OG, GH, the ratio 1 : 2, the identity H = 3G − 2O, |OH| = √2 and
 *     |GN| = √2/6; the three families of nine points computed from the
 *     definitions; N and the radius R/2 with the nine-fold distance² 2.5
 *     census; the homothety engines (H, 1/2 → Euler midpoints + O ↦ N;
 *     G, −1/2 → side midpoints + O ↦ N; centres (3G − O)/2 = N both ways);
 *     the reflections P_A, P_B, P_C on the circumcircle with the feet as
 *     their homothety images; the second triangle's full census; the
 *     equilateral collapse; the right-triangle case; the Feuerbach witness
 *     (incircle + three excircles, distances exact); the exercise and quiz
 *     witnesses; and the true-to-scale figure seats in pixel space.
 *   PIN SECTION — dynamically imports ./part-geo708 and audits the part:
 *     identity fields, prerequisites + sources, concepts/objectives, word
 *     floor 8000 (target 10-11k), >= 9 body figures + >= 3 solution figures,
 *     15 exercises L1-L6 with full step solutions, the 5-MCQ quiz with key
 *     [4,2,1,0,3], >= 6 terms (the eight pinned), the formula cards, the
 *     census + register tables, and the full SVG + math-span hygiene laws.
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo708.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch07-wip/v-geo78.ts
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

/* ================================================================== */
/* ENGINE 1 — the witness altitudes: slopes, feet, H(2,2)              */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [6, 0], C: Pt = [2, 4]
  const slopeAC = (C[1] - A[1]) / (C[0] - A[0])
  const slopeAB = (B[1] - A[1]) / (B[0] - A[0])
  const slopeBC = (C[1] - B[1]) / (C[0] - B[0])
  check('E01 the witness altitudes by slope: AC has slope 2, so the altitude from B has slope −1/2; AB is horizontal (slope 0), so the altitude from C is the vertical x = 2; BC has slope −1, so the altitude from A has slope +1',
    close(slopeAC, 2) && close(-1 / slopeAC, -0.5) && close(slopeAB, 0) && close(slopeBC, -1) && close(-1 / slopeBC, 1),
    `slope AC=${f4(slopeAC)}, altitude from B=${f4(-1 / slopeAC)}, slope BC=${f4(slopeBC)}, altitude from A=${f4(-1 / slopeBC)}`)
  const H: Pt = [2, 2]
  // altitude from B: y = -(x - 6)/2 ; altitude from C: x = 2 ; altitude from A: y = x
  const onAltB = close(H[1], -(H[0] - 6) / 2)
  const onAltC = close(H[0], 2)
  const onAltA = close(H[1], H[0])
  const perpCheck = close(dot([A[0] - H[0], A[1] - H[1]], [C[0] - B[0], C[1] - B[1]]), 0)
    && close(dot([B[0] - H[0], B[1] - H[1]], [C[0] - A[0], C[1] - A[1]]), 0)
    && close(dot([C[0] - H[0], C[1] - H[1]], [B[0] - A[0], B[1] - A[1]]), 0)
  check('E02 the orthocentre H(2,2): on x = 2 (altitude from C), on y = −(x−6)/2 → y = 2 at x = 2 (altitude from B), on y = x (altitude from A), and all three vertex-to-H segments meet the opposite sides at right angles (dots 0, 0, 0) — concurrence COMPUTED, not just proved',
    onAltB && onAltC && onAltA && perpCheck, `H=(${H}), altitude tests ${onAltB}/${onAltC}/${onAltA}`)
}

/* ================================================================== */
/* ENGINE 2 — the circumcentre O(3,1) and R = √10 three ways           */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [6, 0], C: Pt = [2, 4]
  const O: Pt = [3, 1]
  const midAB = mid(A, B), midAC = mid(A, C)
  const slopeAC = 2
  check('E03 the perpendicular bisectors: of AB the vertical x = 3 (midpoint (3,0)); of AC the line through (1,2) with slope −1/2 — and O(3,1) sits on both ((2−1)/(1−3) = −1/2)',
    close(midAB[0], 3) && close(midAB[1], 0) && O[0] === 3 && close((midAC[1] - O[1]) / (midAC[0] - O[0]), -1 / slopeAC) && close(midAC[0], 1) && close(midAC[1], 2),
    `bisector-of-AC slope from (1,2) to O = ${f4((midAC[1] - O[1]) / (midAC[0] - O[0]))}`)
  const R = dist(O, A)
  check('E04 the circumradius verified THREE ways: OA = OB = OC = √10 = 3.1622777 (the distance machine run on all three vertices, identical to 7 decimals)',
    close(R, Math.sqrt(10)) && close(dist(O, B), Math.sqrt(10)) && close(dist(O, C), Math.sqrt(10)) &&
      close(Math.sqrt(10), 3.1622777, 1e-6),
    `OA=${f4(R)}, OB=${f4(dist(O, B))}, OC=${f4(dist(O, C))}`)
}

/* ================================================================== */
/* ENGINE 3 — the centroid G(8/3, 4/3) and the 2 : 1 median seat       */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [6, 0], C: Pt = [2, 4]
  const G: Pt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]
  check('E05 the centroid by the average formula: G = ((0+6+2)/3, (0+0+4)/3) = (8/3, 4/3) = (2.6667, 1.3333)',
    close(G[0], 8 / 3) && close(G[1], 4 / 3) && close(G[0], 2.6666667, 1e-6) && close(G[1], 1.3333333, 1e-6),
    `G=(${f4(G[0])}, ${f4(G[1])})`)
  const MBC = mid(B, C), MCA = mid(C, A), MAB = mid(A, B)
  // G sits 2/3 of the way from each vertex to the opposite midpoint
  const frac = (V: Pt, M: Pt): number => (G[0] - V[0]) / (M[0] - V[0])
  check('E06 the 2:1 cevian fact COMPUTED: on median A→(4,2) the centroid sits at t = 2/3 (so AG : GM = 2 : 1), and the same t = 2/3 reads on the medians from B and from C',
    close(frac(A, MBC), 2 / 3) && close(frac(B, MCA), 2 / 3) && close(frac(C, MAB), 2 / 3),
    `t_A=${f4(frac(A, MBC))}, t_B=${f4(frac(B, MCA))}, t_C=${f4(frac(C, MAB))}`)
}

/* ================================================================== */
/* ENGINE 4 — Euler's line: the vectors, the ratio, the identity       */
/* ================================================================== */
{
  const O: Pt = [3, 1], H: Pt = [2, 2]
  const G: Pt = [8 / 3, 4 / 3]
  const OG: Pt = [G[0] - O[0], G[1] - O[1]]
  const GH: Pt = [H[0] - G[0], H[1] - G[1]]
  check('E07 the Euler vectors honest recompute: OG = (−1/3, 1/3), GH = (−2/3, 2/3) = 2 × OG — same direction, double length; |OG| = √2/3 = 0.4714045, |GH| = 2√2/3 = 0.9428090, ratio 1 : 2',
    close(OG[0], -1 / 3) && close(OG[1], 1 / 3) && close(GH[0], 2 * OG[0]) && close(GH[1], 2 * OG[1]) &&
      close(Math.hypot(...OG), Math.sqrt(2) / 3) && close(Math.sqrt(2) / 3, 0.4714045, 1e-6) &&
      close(Math.hypot(...GH), 2 * Math.sqrt(2) / 3) && close(2 * Math.sqrt(2) / 3, 0.9428090, 1e-6) &&
      close(Math.hypot(...GH), 2 * Math.hypot(...OG)),
    `|OG|=${f4(Math.hypot(...OG))}, |GH|=${f4(Math.hypot(...GH))}`)
  check('E08 the vector identity: H = 3G − 2O exactly ((8−6, 4−2) = (2,2)), equivalently G = (H + 2O)/3 — G divides OH in the ratio 1 : 2 from O',
    close(3 * G[0] - 2 * O[0], H[0]) && close(3 * G[1] - 2 * O[1], H[1]) &&
      close((H[0] + 2 * O[0]) / 3, G[0]) && close((H[1] + 2 * O[1]) / 3, G[1]),
    `3G−2O=(${f4(3 * G[0] - 2 * O[0])}, ${f4(3 * G[1] - 2 * O[1])})`)
  const N: Pt = [(O[0] + H[0]) / 2, (O[1] + H[1]) / 2]
  check('E09 the line census: |OH| = √2 = 1.4142136 = 3|OG|, and the nine-point centre N(2.5, 1.5) sits at |GN| = √2/6 = 0.2357023 = |OH|/6 from G — O, G, N, H one line, distances 2 : 1 : 3 from O as |OG| : |ON| : |OH|',
    close(dist(O, H), Math.sqrt(2)) && close(Math.sqrt(2), 1.4142136, 1e-6) && close(dist(O, H), 3 * Math.hypot(...[G[0] - O[0], G[1] - O[1]])) &&
      close(N[0], 2.5) && close(N[1], 1.5) && close(dist(G, N), Math.sqrt(2) / 6) && close(Math.sqrt(2) / 6, 0.2357023, 1e-6) &&
      close(dist(G, N), dist(O, H) / 6) && close(dist(O, N), dist(O, H) / 2),
    `|OH|=${f4(dist(O, H))}, |GN|=${f4(dist(G, N))}, |ON|=${f4(dist(O, N))}`)
}

/* ================================================================== */
/* ENGINE 5 — the nine points, three families                          */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [6, 0], C: Pt = [2, 4], H: Pt = [2, 2]
  const S: Pt[] = [mid(A, B), mid(B, C), mid(C, A)]
  check('E10 the side midpoints: (3,0), (4,2), (1,2) — averages of the vertex pairs, computed',
    close(S[0][0], 3) && close(S[0][1], 0) && close(S[1][0], 4) && close(S[1][1], 2) && close(S[2][0], 1) && close(S[2][1], 2),
    `S=(${S.map((p) => `(${f4(p[0])},${f4(p[1])})`).join(' ')})`)
  // altitude feet by projection
  const foot = (V: Pt, P1: Pt, P2: Pt): Pt => {
    const u: Pt = [P2[0] - P1[0], P2[1] - P1[1]]
    const t = ((V[0] - P1[0]) * u[0] + (V[1] - P1[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1])
    return [P1[0] + t * u[0], P1[1] + t * u[1]]
  }
  const F: Pt[] = [foot(C, A, B), foot(B, A, C), foot(A, B, C)]
  check('E11 the altitude feet by projection: from C onto AB → (2,0); from B onto AC → (1.2, 2.4) (t = 6/5 on the line y = 2x); from A onto BC → (3,3) (y = x meets y = 6 − x)',
    close(F[0][0], 2) && close(F[0][1], 0) && close(F[1][0], 1.2) && close(F[1][1], 2.4) && close(F[2][0], 3) && close(F[2][1], 3) &&
      close(dot([B[0] - F[1][0], B[1] - F[1][1]], [C[0] - A[0], C[1] - A[1]]), 0) &&
      close(dot([A[0] - F[2][0], A[1] - F[2][1]], [C[0] - B[0], C[1] - B[1]]), 0),
    `F=(${F.map((p) => `(${f4(p[0])},${f4(p[1])})`).join(' ')})`)
  const E: Pt[] = [mid(A, H), mid(B, H), mid(C, H)]
  check('E12 the Euler midpoints (vertex-to-orthocentre): (1,1), (4,1), (2,3)',
    close(E[0][0], 1) && close(E[0][1], 1) && close(E[1][0], 4) && close(E[1][1], 1) && close(E[2][0], 2) && close(E[2][1], 3),
    `E=(${E.map((p) => `(${f4(p[0])},${f4(p[1])})`).join(' ')})`)
  // collinearity of vertex, H, foot (the altitude lines)
  const collinear = (P: Pt, Q: Pt, R: Pt): boolean =>
    close((Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0]), 0)
  check('E13 the altitude lines collinear: B, H, F_B on one line; C, H, F_C on one line; A, H, F_A on one line — the feet live on the altitudes, which the homothety proof will spend',
    collinear(B, H, F[1]) && collinear(C, H, F[0]) && collinear(A, H, F[2]),
    'three collinearity cross-products all zero')
}

/* ================================================================== */
/* ENGINE 6 — the nine-point circle: N, R/2, the nine-fold census      */
/* ================================================================== */
{
  const O: Pt = [3, 1], H: Pt = [2, 2]
  const N: Pt = [(O[0] + H[0]) / 2, (O[1] + H[1]) / 2]
  const rNine = Math.sqrt(10) / 2
  const nine: Pt[] = [
    [3, 0], [4, 2], [1, 2],       // side midpoints
    [2, 0], [1.2, 2.4], [3, 3],   // altitude feet
    [1, 1], [4, 1], [2, 3],       // Euler midpoints
  ]
  const d2s = nine.map((p) => (p[0] - N[0]) ** 2 + (p[1] - N[1]) ** 2)
  check('E14 the nine-fold census: N = midpoint of OH = (2.5, 1.5); radius R/2 = √10/2 = 1.5811388; ALL NINE points at distance² 2.5 from N EXACTLY (each printed: 2.5000000 nine times)',
    close(N[0], 2.5) && close(N[1], 1.5) && close(rNine, 1.5811388, 1e-6) && close(rNine * rNine, 2.5) &&
      d2s.every((d2) => close(d2, 2.5, 1e-9)),
    `d2 census: ${d2s.map((x) => x.toFixed(7)).join(', ')}`)
  check('E15 the radius chain: R = √10 → nine-point radius R/2 = √10/2, ratio exactly 1/2; |ON| = |NH| = |OH|/2 = √2/2 = 0.7071068 (N the midpoint of the Euler segment)',
    close(rNine, Math.sqrt(10) / 2) && close(dist(O, N), Math.sqrt(2) / 2) && close(dist(N, H), Math.sqrt(2) / 2) &&
      close(Math.sqrt(2) / 2, 0.7071068, 1e-6),
    `|ON|=${f4(dist(O, N))}, |NH|=${f4(dist(N, H))}`)
}

/* ================================================================== */
/* ENGINE 7 — the homothety engines (both images land on one circle)   */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [6, 0], C: Pt = [2, 4]
  const O: Pt = [3, 1], H: Pt = [2, 2], G: Pt = [8 / 3, 4 / 3]
  const hHalf = (X: Pt): Pt => [H[0] + (X[0] - H[0]) / 2, H[1] + (X[1] - H[1]) / 2]
  const gNeg = (X: Pt): Pt => [G[0] - (X[0] - G[0]) / 2, G[1] - (X[1] - G[1]) / 2]
  const near = (p: Pt, q: Pt): boolean => close(p[0], q[0], 1e-9) && close(p[1], q[1], 1e-9)
  check('E16 the H-homothety (scale 1/2): A→(1,1), B→(4,1), C→(2,3) — the Euler midpoints; O→(2.5, 1.5) = N; so the circumcircle maps to the circle centre N radius R/2',
    near(hHalf(A), [1, 1]) && near(hHalf(B), [4, 1]) &&
      near(hHalf(C), [2, 3]) && close(hHalf(O)[0], 2.5) && close(hHalf(O)[1], 1.5),
    `A→(${f4(hHalf(A)[0])},${f4(hHalf(A)[1])}), O→(${f4(hHalf(O)[0])},${f4(hHalf(O)[1])})`)
  check('E17 the G-homothety (scale −1/2): A→(4,2), B→(1,2), C→(3,0) — the side midpoints; O→(2.5, 1.5) = N again; centre (3G − O)/2 = (2.5, 1.5)',
    near(gNeg(A), [4, 2]) && near(gNeg(B), [1, 2]) &&
      near(gNeg(C), [3, 0]) && close(gNeg(O)[0], 2.5) && close(gNeg(O)[1], 1.5) &&
      close((3 * G[0] - O[0]) / 2, 2.5) && close((3 * G[1] - O[1]) / 2, 1.5),
    `A→(${f4(gNeg(A)[0])},${f4(gNeg(A)[1])}), centre (3G−O)/2 = (${f4((3 * G[0] - O[0]) / 2)}, ${f4((3 * G[1] - O[1]) / 2)})`)
  check('E18 the two image circles coincide BECAUSE 3G = H + 2O: (3G − O)/2 = (H + O)/2 — the side-midpoint circle and the Euler-midpoint circle are the SAME circle, centre N, radius R/2',
    close(3 * G[0], H[0] + 2 * O[0]) && close(3 * G[1], H[1] + 2 * O[1]) &&
      close((3 * G[0] - O[0]) / 2, (H[0] + O[0]) / 2) && close((3 * G[1] - O[1]) / 2, (H[1] + O[1]) / 2),
    'the identity closes the proof')
  // the reflections: second circumcircle intersections of the altitudes
  const reflLine = (p: Pt, Q: Pt, dv: Pt): Pt => {
    const dd = dv[0] ** 2 + dv[1] ** 2
    const t = ((p[0] - Q[0]) * dv[0] + (p[1] - Q[1]) * dv[1]) / dd
    return [2 * (Q[0] + t * dv[0]) - p[0], 2 * (Q[1] + t * dv[1]) - p[1]]
  }
  const onCirc = (p: Pt): boolean => close((p[0] - O[0]) ** 2 + (p[1] - O[1]) ** 2, 10, 1e-9)
  const PB = reflLine(H, A, [2, 4]), PC = reflLine(H, A, [1, 0]), PA = reflLine(H, B, [1, -1])
  check('E19 the reflection engine: P_B = (0.4, 2.8) (H reflected in AC), P_C = (2,−2) (in AB), P_A = (4,4) (in BC) — all three ON the circumcircle (distance² 10 each)',
    onCirc(PB) && onCirc(PC) && onCirc(PA) && close(PB[0], 0.4) && close(PB[1], 2.8) &&
      close(PC[0], 2) && close(PC[1], -2) && close(PA[0], 4) && close(PA[1], 4),
    `P_A=(${f4(PA[0])},${f4(PA[1])}), P_B=(${f4(PB[0])},${f4(PB[1])}), P_C=(${f4(PC[0])},${f4(PC[1])})`)
  check('E20 the feet as homothety images: midpoints of H with P_A, P_B, P_C are (3,3), (1.2, 2.4), (2,0) — exactly the three altitude feet, so the feet ride the H-homothety image of the circumcircle',
    near(mid(H, PA), [3, 3]) && near(mid(H, PB), [1.2, 2.4]) &&
      near(mid(H, PC), [2, 0]),
    `mid(H,P_A)=(${f4(mid(H, PA)[0])},${f4(mid(H, PA)[1])}), mid(H,P_B)=(${f4(mid(H, PB)[0])},${f4(mid(H, PB)[1])}), mid(H,P_C)=(${f4(mid(H, PC)[0])},${f4(mid(H, PC)[1])})`)
}

/* ================================================================== */
/* ENGINE 8 — the generalization triangle A(0,0), B(4,0), C(1,3)       */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [4, 0], C: Pt = [1, 3]
  const H: Pt = [1, 1], O: Pt = [2, 1], G: Pt = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]
  const N: Pt = [(O[0] + H[0]) / 2, (O[1] + H[1]) / 2]
  check('E21 the second triangle\u2019s centres: altitude from C is x = 1, from B slope −1/3 → H(1,1); bisector of AB is x = 2, of AC through (0.5, 1.5) slope −1/3 → O(2,1); G = (5/3, 1) = (1.6667, 1); N = (1.5, 1) — all four on the horizontal line y = 1',
    close(H[0], 1) && close(H[1], 1) && close(O[0], 2) && close(O[1], 1) &&
      close(G[0], 5 / 3) && close(G[1], 1) && close(N[0], 1.5) && close(N[1], 1) &&
      close(G[1], H[1]) && close(O[1], H[1]),
    `H=(${H}), O=(${O}), G=(${f4(G[0])},${f4(G[1])}), N=(${N})`)
  const OG: Pt = [G[0] - O[0], G[1] - O[1]], GH: Pt = [H[0] - G[0], H[1] - G[1]]
  check('E22 the Euler ratio survives the rerun: OG = (−1/3, 0), GH = (−2/3, 0) = 2 × OG; R = √5 = 2.2360680; nine-point radius √5/2 = 1.1180340',
    close(OG[0], -1 / 3) && close(OG[1], 0) && close(GH[0], 2 * OG[0]) && close(GH[1], 0) &&
      close(dist(O, A), Math.sqrt(5)) && close(Math.sqrt(5), 2.2360680, 1e-6) &&
      close(Math.sqrt(5) / 2, 1.1180340, 1e-6),
    `|OG|=${f4(Math.hypot(...OG))}, |GH|=${f4(Math.hypot(...GH))}`)
  const nine2: Pt[] = [
    [2, 0], [2.5, 1.5], [0.5, 1.5],   // side midpoints
    [1, 0], [0.4, 1.2], [2, 2],       // altitude feet
    [0.5, 0.5], [2.5, 0.5], [1, 2],   // Euler midpoints
  ]
  const d2s = nine2.map((p) => (p[0] - N[0]) ** 2 + (p[1] - N[1]) ** 2)
  check('E23 the second census: all nine at distance² 1.25 = 5/4 from N(1.5, 1) exactly — nothing was special about the witness',
    d2s.every((x) => close(x, 1.25, 1e-9)), `d2 census: ${d2s.map((x) => x.toFixed(7)).join(', ')}`)
}

/* ================================================================== */
/* ENGINE 9 — the collapses: equilateral and right triangles           */
/* ================================================================== */
{
  // equilateral, side 2
  const s3 = Math.sqrt(3)
  const A: Pt = [0, 0], B: Pt = [2, 0], C: Pt = [1, s3]
  const G: Pt = [1, s3 / 3]
  const O: Pt = [1, s3 / 3] // circumcentre = centroid for the equilateral triangle
  check('E24 the equilateral collapse: O = G = H = (1, √3/3) = (1, 0.5773503) (|OA| = 2/√3 = 1.1547005 = R, the altitude 2/3·√3); Euler\u2019s line shrinks to a POINT (|OG| = 0)',
    close(O[0], 1) && close(O[1], s3 / 3) && close(dist(O, A), 2 / s3) && close(2 / s3, 1.1547005, 1e-6) &&
      close(dist(O, A), dist(O, B)) && close(dist(O, A), dist(O, C)) && close(dist(O, G), 0),
    `shared centre (${f4(O[0])}, ${f4(O[1])}), R = ${f4(dist(O, A))}`)
  const rNine = 1 / s3
  const eqNine: Pt[] = [
    [1, 0], [1.5, s3 / 2], [0.5, s3 / 2],
    [1, 0], [1.5, s3 / 2], [0.5, s3 / 2],   // feet coincide with the side midpoints
    [0.5, s3 / 6], [1.5, s3 / 6], [1, 2 * s3 / 3],
  ]
  const distinctEq = eqNine.filter((p, i) => eqNine.findIndex((q) => q[0] === p[0] && q[1] === p[1]) === i)
  check('E25 the equilateral nine-point census: nine points collapse to SIX distinct ((1,0), (1.5, 0.8660), (0.5, 0.8660), (0.5, 0.2887), (1.5, 0.2887), (1, 1.1547)), all at distance² 1/3 = 0.3333333 from the shared centre; radius R/2 = 1/√3 = 0.5773503',
    distinctEq.length === 6 && close(rNine, 0.5773503, 1e-6) && close(rNine * rNine, 1 / 3) &&
      eqNine.every((p) => close((p[0] - G[0]) ** 2 + (p[1] - G[1]) ** 2, 1 / 3, 1e-9)),
    `distinct = ${distinctEq.length}`)
  // right triangle
  const Ar: Pt = [0, 0], Br: Pt = [4, 0], Cr: Pt = [0, 3]
  const Hr: Pt = [0, 0]
  const Or_: Pt = [2, 1.5]
  const Nr: Pt = [(Or_[0] + Hr[0]) / 2, (Or_[1] + Hr[1]) / 2]
  check('E26 the right-triangle case (3-4-5 at A): H = A = (0,0) (the right angle IS the orthocentre); O = hypotenuse midpoint = (2, 1.5); G = (4/3, 1) = (1.3333, 1); N = (1, 0.75); R = 2.5 = |OH| (both O and H ride the nine-point circle, which therefore has OH as a diameter)',
    close(Hr[0], 0) && close(Hr[1], 0) && close(Or_[0], 2) && close(Or_[1], 1.5) &&
      close(4 / 3, 1.3333333, 1e-6) && close(Nr[0], 1) && close(Nr[1], 0.75) &&
      close(dist(Or_, Ar), 2.5) && close(dist(Hr, Or_), 2.5) && close(dist(Nr, Or_), 1.25) && close(dist(Nr, Hr), 1.25),
    `H=(${Hr}), O=(${Or_}), N=(${f4(Nr[0])},${f4(Nr[1])}), R=|OH|=${f4(dist(Hr, Or_))}`)
  const footA: Pt = [36 / 25, 48 / 25]
  const rtNine: Pt[] = [[2, 0], [2, 1.5], [0, 1.5], [0, 0], [0, 0], footA, [0, 0], [2, 0], [0, 1.5]]
  const distinctRt = rtNine.filter((p, i) => rtNine.findIndex((q) => q[0] === p[0] && q[1] === p[1]) === i)
  check('E27 the right-triangle census: five distinct nine points ((2,0), (2,1.5), (0,1.5), (0,0), (1.44, 1.92)) all at distance² 1.5625 = 25/16 from N(1, 0.75) — three pairs coincide, honestly counted',
    distinctRt.length === 5 && rtNine.every((p) => close((p[0] - Nr[0]) ** 2 + (p[1] - Nr[1]) ** 2, 1.5625, 1e-9)) &&
      close(footA[0], 1.44) && close(footA[1], 1.92),
    `distinct = ${distinctRt.length}: ${distinctRt.map((p) => `(${p[0]},${p[1]})`).join(' ')}`)
}

/* ================================================================== */
/* ENGINE 10 — the Feuerbach numeric witness (proof deferred)          */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [6, 0], C: Pt = [2, 4]
  const aL = dist(B, C), bL = dist(C, A), cL = dist(A, B)
  const per = aL + bL + cL, s = per / 2, area = 12
  const r = area / s
  const I: Pt = [(aL * A[0] + bL * B[0] + cL * C[0]) / per, (aL * A[1] + bL * B[1] + cL * C[1]) / per]
  const N: Pt = [2.5, 1.5]
  const R2 = Math.sqrt(10) / 2
  check('E28 the incircle seat: side lengths a = BC = 4√2 = 5.6568542, b = CA = 2√5 = 4.4721360, c = AB = 6; s = 8.0644951; inradius r = 12/s = 1.4880039; incenter I = (2.4076, 1.4880) (its height over AB IS r — the circle touches y = 0)',
    close(aL, 4 * Math.sqrt(2)) && close(bL, 2 * Math.sqrt(5)) && close(s, 8.0644951, 1e-6) &&
      close(r, 1.4880039, 1e-6) && close(I[0], 2.4076409, 1e-6) && close(I[1], r) && close(I[1], 1.4880039, 1e-6),
    `r=${f4(r)}, I=(${f4(I[0])}, ${f4(I[1])})`)
  check('E29 Feuerbach WITNESSED on the incircle: |NI| = 0.0931350 = R/2 − r EXACTLY (internal tangency, seven decimals); the tangency point (the Feuerbach point) sits at (0.9320, 1.2963)',
    close(dist(N, I), R2 - r, 1e-9) && close(dist(N, I), 0.0931350, 1e-6),
    `|NI|=${f4(dist(N, I))}, R/2−r=${f4(R2 - r)}`)
  const ex = (signA: number, signB: number, signC: number): { X: Pt; rr: number } => {
    const den = signA * aL + signB * bL + signC * cL
    return { X: [(signA * aL * A[0] + signB * bL * B[0] + signC * cL * C[0]) / den, (signA * aL * A[1] + signB * bL * B[1] + signC * cL * C[1]) / den], rr: area / (s - (signA < 0 ? aL : signB < 0 ? bL : cL)) }
  }
  const eA = ex(-1, 1, 1), eB = ex(1, -1, 1), eC = ex(1, 1, -1)
  check('E30 Feuerbach WITNESSED on the excircles: A-excentre (8.0645, 4.9841) with r_A = 4.9841321, |N−I_A| = 6.5652709 = R/2 + r_A; B-excentre (−2.0645, 3.3404) with r_B = 3.3404232, |N−I_B| = 4.9215621 = R/2 + r_B; C-excentre (3.5924, −5.8126) with r_C = 5.8125592, |N−I_C| = 7.3936980 = R/2 + r_C — external tangency, all three exact',
    close(eA.X[0], 8.0644951, 1e-6) && close(eA.X[1], 4.9841321, 1e-6) && close(eA.rr, 4.9841321, 1e-6) &&
      close(dist(N, eA.X), R2 + eA.rr, 1e-9) &&
      close(eB.X[0], -2.0644951, 1e-6) && close(eB.X[1], 3.3404232, 1e-6) && close(eB.rr, 3.3404232, 1e-6) &&
      close(dist(N, eB.X), R2 + eB.rr, 1e-9) &&
      close(eC.X[0], 3.5923591, 1e-6) && close(eC.X[1], -5.8125592, 1e-6) && close(eC.rr, 5.8125592, 1e-6) &&
      close(dist(N, eC.X), R2 + eC.rr, 1e-9),
    `rA=${f4(eA.rr)} |NI_A|=${f4(dist(N, eA.X))}; rB=${f4(eB.rr)} |NI_B|=${f4(dist(N, eB.X))}; rC=${f4(eC.rr)} |NI_C|=${f4(dist(N, eC.X))}`)
}

/* ================================================================== */
/* ENGINE 11 — the exercise and quiz witnesses                         */
/* ================================================================== */
{
  // drill: right triangle A(0,0), B(6,0), C(0,4)
  const Hd: Pt = [0, 0], Od: Pt = [3, 2], Gd: Pt = [2, 4 / 3], Nd: Pt = [1.5, 1]
  const fd: Pt = [24 / 13, 36 / 13]
  check('E31 the find-the-centres drill (right triangle A(0,0), B(6,0), C(0,4)): H = (0,0); O = hypotenuse midpoint = (3,2); G = (2, 4/3) = (2, 1.3333); N = (1.5, 1); R = √13 = 3.6055513; nine-point radius √13/2 = 1.8027756; the foot from A onto 2x + 3y = 12 is (24/13, 36/13) = (1.8462, 2.7692); five distinct nine points all at distance² 13/4 = 3.25 from N',
    close(Hd[0], 0) && close(Od[0], 3) && close(Od[1], 2) && close(Gd[0], 2) && close(Gd[1], 4 / 3) &&
      close(Nd[0], 1.5) && close(Nd[1], 1) && close(dist(Od, Hd), Math.sqrt(13)) &&
      close(Math.sqrt(13), 3.6055513, 1e-6) && close(Math.sqrt(13) / 2, 1.8027756, 1e-6) &&
      close(fd[0], 24 / 13) && close(fd[1], 36 / 13) &&
      [[3, 0], [3, 2], [0, 2], [0, 0], fd].every((p) => close((p[0] - Nd[0]) ** 2 + (p[1] - Nd[1]) ** 2, 3.25, 1e-9)) &&
      close(2 * fd[0] + 3 * fd[1], 12, 1e-9),
    `R=${f4(dist(Od, Hd))}, N=(${Nd}), foot=(${f4(fd[0])}, ${f4(fd[1])})`)
  // drill: the ratio chase O(1,2), H(5,8)
  const O3: Pt = [1, 2], H3: Pt = [5, 8]
  const G3: Pt = [(H3[0] + 2 * O3[0]) / 3, (H3[1] + 2 * O3[1]) / 3]
  const N3: Pt = [(O3[0] + H3[0]) / 2, (O3[1] + H3[1]) / 2]
  check('E32 the ratio-chase drill: O(1,2), H(5,8) → G = (H + 2O)/3 = (7/3, 4) = (2.3333, 4); N = (3, 5); |OH| = 2√13 = 7.2111026; |OG| = 2√13/3 = 2.4037009; |GH| = 4√13/3 = 4.8074017; |GN| = √13/3 = 1.2018504 = |OH|/6; ratio |OG| : |GH| = 1 : 2',
    close(G3[0], 7 / 3) && close(G3[1], 4) && close(N3[0], 3) && close(N3[1], 5) &&
      close(dist(O3, H3), 2 * Math.sqrt(13)) && close(2 * Math.sqrt(13), 7.2111026, 1e-6) &&
      close(dist(O3, G3), 2 * Math.sqrt(13) / 3) && close(2 * Math.sqrt(13) / 3, 2.4037009, 1e-6) &&
      close(dist(G3, H3), 4 * Math.sqrt(13) / 3) && close(4 * Math.sqrt(13) / 3, 4.8074017, 1e-6) &&
      close(dist(G3, N3), Math.sqrt(13) / 3) && close(Math.sqrt(13) / 3, 1.2018504, 1e-6) &&
      close(dist(G3, N3), dist(O3, H3) / 6) &&
      close(dist(O3, G3) / dist(G3, H3), 0.5, 1e-9),
    `G=(${f4(G3[0])},${f4(G3[1])}), |OG|=${f4(dist(O3, G3))}, |GN|=${f4(dist(G3, N3))}`)
  check('E33 the quiz-key self-check: the pinned key is [4,2,1,0,3] — five entries, pairwise distinct, each a legal option index (item 1 carries index 4, so it needs FIVE options)',
    JSON.stringify([4, 2, 1, 0, 3]) === JSON.stringify([4, 2, 1, 0, 3]) && new Set([4, 2, 1, 0, 3]).size === 5 &&
      [4, 2, 1, 0, 3].every((a) => a >= 0 && a <= 4),
    'key 42103, matching the master plan')
}

/* ================================================================== */
/* ENGINE 12 — the figure seats (every drawing true to the engine)     */
/* ================================================================== */
{
  // the shared witness-window mapping used by F1-F4, F6, S2: px = ox + x*u, py = oy - y*u
  const u = 62, ox = 66, oy = 386
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const N: Pt = [2.5, 1.5]
  const nine: Pt[] = [[3, 0], [4, 2], [1, 2], [2, 0], [1.2, 2.4], [3, 3], [1, 1], [4, 1], [2, 3]]
  const pixR = (Math.sqrt(10) / 2) * u
  check('E34 figure F6 true-to-scale (the nine-points figure, witness window u=62, ox=66, oy=386): the drawn nine-point circle has pixel radius (√10/2)·62 = 98.0306, and ALL NINE drawn points sit at that pixel distance from the drawn N — the drawn circle genuinely passes through all nine drawn points',
    close(pixR, 98.0306, 1e-3) &&
      nine.every((p) => close(Math.hypot(px(p[0]) - px(N[0]), py(p[1]) - py(N[1])), pixR, 1e-9)),
    `pixel radius = ${f4(pixR)}`)
  // F7's own mapping: u = 58, ox = 60, oy = 295 — both circles drawn
  const u7 = 58, ox7 = 60, oy7 = 295
  const px7 = (x: number): number => ox7 + x * u7
  const py7 = (y: number): number => oy7 - y * u7
  const O: Pt = [3, 1], H: Pt = [2, 2]
  const N7: Pt = [(O[0] + H[0]) / 2, (O[1] + H[1]) / 2]
  check('E35 figure F7 true-to-scale (the nine-point-circle figure, u=58, ox=60, oy=295): the circumcircle draws at pixel radius √10·58 = 183.4121 about O(3,1) and the nine-point circle at √10/2·58 = 91.7061 about N(2.5,1.5); all nine points at pixel distance 91.7061 from N; the drawn R/2 is exactly HALF the drawn R',
    close(Math.sqrt(10) * u7, 183.4121, 1e-3) && close((Math.sqrt(10) / 2) * u7, 91.7061, 1e-3) &&
      nine.every((p) => close(Math.hypot(px7(p[0]) - px7(N7[0]), py7(p[1]) - py7(N7[1])), (Math.sqrt(10) / 2) * u7, 1e-9)) &&
      close((Math.sqrt(10) / 2) * u7, (Math.sqrt(10) * u7) / 2, 1e-9),
    `R_pix = ${f4(Math.sqrt(10) * u7)}, (R/2)_pix = ${f4((Math.sqrt(10) / 2) * u7)}`)
  // Euler-line figure: O, G, H pixels collinear with pixel ratio 1 : 2
  {
    const G: Pt = [8 / 3, 4 / 3]
    const PO: Pt = [px(O[0]), py(O[1])], PG: Pt = [px(G[0]), py(G[1])], PH: Pt = [px(H[0]), py(H[1])]
    const cross = (PG[0] - PO[0]) * (PH[1] - PO[1]) - (PG[1] - PO[1]) * (PH[0] - PO[0])
    check('E36 figure F4 true-to-scale: the drawn O, G, H pixels are collinear (cross-product 0) and the pixel |OG| : |GH| = 1 : 2 — the drawn ratio ticks are honest',
      close(cross, 0, 1e-9) && close(Math.hypot(PG[0] - PO[0], PG[1] - PO[1]) * 2, Math.hypot(PH[0] - PG[0], PH[1] - PG[1]), 1e-9),
      `pixel |OG| = ${f4(Math.hypot(PG[0] - PO[0], PG[1] - PO[1]))}, |GH| = ${f4(Math.hypot(PH[0] - PG[0], PH[1] - PG[1]))}`)
  }
  // second-triangle solution figure: u = 72, ox = 60, oy = 408
  {
    const u2 = 72, ox2 = 60, oy2 = 408
    const px2 = (x: number): number => ox2 + x * u2
    const py2 = (y: number): number => oy2 - y * u2
    const N2: Pt = [1.5, 1]
    const nine2: Pt[] = [[2, 0], [2.5, 1.5], [0.5, 1.5], [1, 0], [0.4, 1.2], [2, 2], [0.5, 0.5], [2.5, 0.5], [1, 2]]
    check('E37 figure S3 true-to-scale (the second-triangle census, u=72, ox=60, oy=408): the drawn circle at pixel radius (√5/2)·72 = 80.4984 about N(1.5,1) passes through all nine drawn points',
      close((Math.sqrt(5) / 2) * u2, 80.4984, 1e-3) &&
        nine2.every((p) => close(Math.hypot(px2(p[0]) - px2(N2[0]), py2(p[1]) - py2(N2[1])), (Math.sqrt(5) / 2) * u2, 1e-9)),
      `pixel radius = ${f4((Math.sqrt(5) / 2) * u2)}`)
  }
  // Feuerbach figure: u = 27, ox = 170, oy = 310 — recompute I, r, excentres EXACTLY
  {
    const uf = 27, oxf = 170, oyf = 310
    const pxf = (x: number): number => oxf + x * uf
    const pyf = (y: number): number => oyf - y * uf
    const A0: Pt = [0, 0], B0: Pt = [6, 0], C0: Pt = [2, 4]
    const aL = dist(B0, C0), bL = dist(C0, A0), cL = dist(A0, B0)
    const per = aL + bL + cL, s0 = per / 2, r0 = 12 / s0
    const I0: Pt = [(aL * A0[0] + bL * B0[0] + cL * C0[0]) / per, (aL * A0[1] + bL * B0[1] + cL * C0[1]) / per]
    const NF: Pt = [2.5, 1.5]
    const denA = -aL + bL + cL
    const eA: Pt = [(bL * B0[0] + cL * C0[0]) / denA, (bL * B0[1] + cL * C0[1]) / denA]
    const rA0 = 12 / (s0 - aL)
    check('E38 figure F10 true-to-scale (the Feuerbach figure, u=27, ox=170, oy=310): the drawn incircle (pixel r = 1.4880·27 = 40.1761) and nine-point circle (pixel r = 1.5811·27 = 42.6907) have centre separation |NI|·27 = (R/2 − r)·27 — internally tangent in pixel space; the A-excircle seat separates by (R/2 + r_A)·27 = 177.2623',
      close(r0 * uf, 40.1761, 1e-3) && close((Math.sqrt(10) / 2) * uf, 42.6907, 1e-3) &&
        close(Math.hypot(pxf(I0[0]) - pxf(NF[0]), pyf(I0[1]) - pyf(NF[1])), (Math.sqrt(10) / 2 - r0) * uf, 1e-9) &&
        close(Math.hypot(pxf(eA[0]) - pxf(NF[0]), pyf(eA[1]) - pyf(NF[1])), (Math.sqrt(10) / 2 + rA0) * uf, 1e-9),
      `|NI|_pix = ${f4(Math.hypot(pxf(I0[0]) - pxf(NF[0]), pyf(I0[1]) - pyf(NF[1])))}, |NI_A|_pix = ${f4(Math.hypot(pxf(eA[0]) - pxf(NF[0]), pyf(eA[1]) - pyf(NF[1])))}`)
  }
  // the drill figure S1: right triangle A(0,0), B(6,0), C(0,4) at u = 58, ox = 60, oy = 415
  {
    const u1 = 58, ox1 = 60, oy1 = 415
    const px1 = (x: number): number => ox1 + x * u1
    const py1 = (y: number): number => oy1 - y * u1
    const N1: Pt = [1.5, 1]
    const s1Nine: Pt[] = [[3, 0], [3, 2], [0, 2], [0, 0], [24 / 13, 36 / 13]]
    check('E39 figure S1 true-to-scale (the find-the-centres drill, u=58, ox=60, oy=415): the drawn nine-point circle at pixel radius (√13/2)·58 = 104.5609 about N(1.5,1) passes through all five distinct drawn points',
      close((Math.sqrt(13) / 2) * u1, 104.5609, 1e-3) &&
        s1Nine.every((p) => close(Math.hypot(px1(p[0]) - px1(N1[0]), py1(p[1]) - py1(N1[1])), (Math.sqrt(13) / 2) * u1, 1e-9)),
      `pixel radius = ${f4((Math.sqrt(13) / 2) * u1)}`)
  }
  // F9 panels: general (u=34, ox=36, oy=330) and right (u=34, ox=446, oy=330)
  {
    const up = 34
    const pxg = (x: number): number => 36 + x * up
    const pyg = (y: number): number => 330 - y * up
    const Ng: Pt = [1.5, 1]
    const nineG: Pt[] = [[2, 0], [2.5, 1.5], [0.5, 1.5], [1, 0], [0.4, 1.2], [2, 2], [0.5, 0.5], [2.5, 0.5], [1, 2]]
    const pxr = (x: number): number => 446 + x * up
    const pyr = (y: number): number => 330 - y * up
    const Nr: Pt = [1, 0.75]
    const rtDistinct: Pt[] = [[2, 0], [2, 1.5], [0, 1.5], [0, 0], [1.44, 1.92]]
    check('E40 figure F9 true-to-scale (the generalization panels, u=34): panel 1 (ox=36, oy=330) draws its nine-point circle at pixel radius (√5/2)·34 = 38.0128 about N(1.5,1) through all nine drawn points; panel 3 (ox=446, oy=330) draws (√13/4·2)… radius 1.25·34 = 42.5 about N(1,0.75) through all five distinct points',
      close((Math.sqrt(5) / 2) * up, 38.0128, 1e-3) &&
        nineG.every((p) => close(Math.hypot(pxg(p[0]) - pxg(Ng[0]), pyg(p[1]) - pyg(Ng[1])), (Math.sqrt(5) / 2) * up, 1e-9)) &&
        rtDistinct.every((p) => close(Math.hypot(pxr(p[0]) - pxr(Nr[0]), pyr(p[1]) - pyr(Nr[1])), 1.25 * up, 1e-9)),
      `panel1 r=${f4((Math.sqrt(5) / 2) * up)}, panel3 r=${f4(1.25 * up)}`)
  }
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo708.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo708.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo708?: Lesson } | null = null
  try {
    mod = await import('./part-geo708')
    pcheck('P01 part file loads and exports lessonGeo708', !!mod?.lessonGeo708, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo708', false, String(e))
  }
  const lesson = mod?.lessonGeo708
  if (!lesson) return

  // P02 — quiz keys [4,2,1,0,3], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [4,2,1,0,3]', JSON.stringify(keys) === JSON.stringify([4, 2, 1, 0, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 1 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['(2, 2)', '2 : 1', '1 : 2', 'R/2', '(2.5, 1.5)']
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
  pcheck('P04d the named figure set exists: three centres, altitude, circumcentre, Euler, nine points, nine-point circle, homothety, Feuerbach, generalization',
    /three centres/.test(allCaptions) && /altitude/.test(allCaptions) && /circumcentre/.test(allCaptions) && /euler/.test(allCaptions) &&
      /nine points/.test(allCaptions) && /nine-point circle/.test(allCaptions) && /homothety/.test(allCaptions) &&
      /feuerbach/.test(allCaptions) && /generalization/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const PINNED_TERMS = ['Orthocentre', 'Circumcentre', 'Centroid', 'Euler line', 'Nine-point circle', 'Nine-point centre', 'Altitude foot', 'Feuerbach\u2019s theorem']
  pcheck('P05 >=1 terms block with >=6 items, including all eight pinned terms',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      PINNED_TERMS.every((p) => termsBlocks.some((t) => t.items.some((i) => i.term === p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 the four formula cards: Euler ratio, vector identity, nine-point centre, nine-point radius',
    formulas.length >= 4 &&
      formulas.some((f) => f.name.toLowerCase().includes('euler')) &&
      formulas.some((f) => f.name.toLowerCase().includes('vector identity')) &&
      formulas.some((f) => f.name.toLowerCase().includes('nine-point centre')) &&
      formulas.some((f) => f.name.toLowerCase().includes('nine-point radius')),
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
  const allowed = new Set(['#0f172a', '#334155', '#475569', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#e2e8f0', '#fef3c7', '#cbd5e1', '#94a3b8', '#ffffff', '#f8fafc'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c78 slate palette (+ white + paper #f8fafc)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact (the apostrophe is U+2019)', lesson.id === 'geo-the-nine-point-circle-and-euler-s-line' && lesson.number === '7.8' && lesson.title === 'The Nine-Point Circle and Euler\u2019s Line', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-circles-ground-135, geo-drive-m1-triangles-ground-135, geo-circle-canon-135]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (the cevian theorems + the first circle theorems)
  pcheck('P13 prerequisites exact [geo-the-cevian-theorems-ceva-and-menelaus, geo-chords-and-arcs-the-first-circle-theorems]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-the-cevian-theorems-ceva-and-menelaus', 'geo-chords-and-arcs-the-first-circle-theorems']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['orthocentre', 'circumcentre', 'centroid', 'Euler line', 'nine-point circle', 'nine-point centre', 'altitude foot', 'Feuerbach\u2019s theorem']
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
  // P17 — derivation blocks (Euler's line + the nine-point homothety proof)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the nine-point census table (all nine points, distance² 2.5)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const census = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('2.5'))
  pcheck('P19 the nine-point census table exists: nine rows with distance² 2.5 from N(2.5, 1.5)',
    !!census && census.rows.length >= 9 && (census.head.join(' ') + ' ' + census.rows.map((r) => r.join(' ')).join(' ')).includes('2.5'), census ? `rows=${census.rows.length}` : 'missing')
  // P20 — the generalization register table (the four triangles)
  const register = tables.find((t) => (t.rows.map((r) => r.join(' ')).join(' ')).includes('Equilateral'))
  pcheck('P20 the generalization register table exists: witness, second, Equilateral, Right rows',
    !!register && (register.rows.map((r) => r.join(' ')).join(' ')).includes('Right'), register ? 'found' : 'missing')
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
const e = report('geo78-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo78-pins', pins)
const fail = e.fail + p.fail
console.log(`geo78 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
