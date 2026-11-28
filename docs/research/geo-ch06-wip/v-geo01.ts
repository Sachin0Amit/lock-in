/**
 * v-geo01.ts — verify-first ENGINE + PIN harness for GEO lesson 6.1
 * "Parallelograms and Their Family Tree" (run 133 swarm, agent geo601).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned slope, side,
 * diagonal, midpoint, vertex-law sum, area, angle witness, counterexample
 * read and family-census verdict the prose prints is recomputed here by
 * brute force FIRST; where engine and prose disagree, the prose is fixed to
 * the engine's value and the catch is flagged in the report. The pinned
 * numbers below are the IMMUTABLE truth (they reproduce the run-132 master
 * pin set: scripts/pin_check_geo132.py 58/58 green, the 6.1 block).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the running parallelogram ABCD
 *     A(1,1), B(7,1), C(9,5), D(3,5): AB parallel DC (slope 0 both),
 *     AD parallel BC (slope 2 both), AB = DC = 6, AD = BC = sqrt(20) =
 *     2·sqrt(5) = 4.4721; diagonals AC = sqrt(80) = 4·sqrt(5) = 8.9443 and
 *     BD = sqrt(32) = 4·sqrt(2) = 5.6569 BOTH bisected at (5,3); the vertex
 *     law A + C = B + D = (10,6); shoelace area 24 = base 6 × height 4
 *     (triangle ABC = 12); the angle-sum charter 360 via ONE diagonal (two
 *     triangle sums, honestly flagged for 6.3) re-run on the running ABCD
 *     AND on the trap quad; the diagonal-split congruence triangle ABC ≅
 *     triangle CDA by SSS with the alternate-interior angle reads
 *     (BAC = DCA = 26.5650°, DAC = BCA = 36.8700°); the cascade: opposite
 *     angles equal (63.4350° pair), adjacent supplementary (180), the
 *     70/110 running witness built from cos 70°; the diagonal bisection
 *     SAS (vertical angles 108.4350° at O, OA = OC = sqrt(20), OB = OD =
 *     sqrt(8) = 2·sqrt(2) = 2.8284, third side AB = CD = 6 re-earned);
 *     the three converses on the condition quad A(0,0), B(5,0), C(6,3),
 *     D(1,3) (AB = DC = 5 parallel, AD = BC = sqrt(10) slope 3, vertex law
 *     (6,3), shared diagonal midpoint (3, 1.5), area 15 = 5 × 3); the trap
 *     counterexample A(0,0), B(4,0), C(5,3), D(1,4) failing EVERYTHING
 *     (vertex law (5,3) ≠ (5,4), DC slope −1/4 vs AB slope 0, AB = 4 vs
 *     DC = sqrt(17) = 4.1231, diagonal midpoints (2.5, 1.5) vs (2.5, 2));
 *     the rectangle 8×5 (angles 90, diagonals BOTH sqrt(89) = 9.4340,
 *     shared midpoint (4, 2.5)); the rhombus on diagonals 10 and 24
 *     (half-diagonals 5 and 12, side 13, area 120, perpendicular bisecting
 *     diagonals, side² = 5² + 12² = 169); the square 2×2 passing BOTH the
 *     rectangle test and the rhombus test while the 8×5 rectangle fails the
 *     rhombus test (sides 8 ≠ 5) and the 10-24 rhombus fails the rectangle
 *     test (diagonals 10 ≠ 24) — the honest census; the coordinate machine
 *     on a fresh candidate A(0,0), B(6,0), C(8,4), D(2,4); quiz-key
 *     self-check [2,4,0,3,1] (item 2 carries answer index 4, so it needs
 *     FIVE options — the engine's reading of the key).
 *   PIN SECTION (P01...) — imports ./part-geo601 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     8000, quiz key [2,4,0,3,1], 15 exercises L1..L6 with full step
 *     solutions and >= 3 solution figures, >= 9 body figures incl. the
 *     family-tree / diagonal / rectangle / rhombus / vertex-law witnesses,
 *     terms + formula cards incl. the family inclusions + vertex law +
 *     rhombus diagonal law, >= 3 Illustrations, >= 2 derivations, the
 *     cascade + converse tables, SVG + math-span hygiene laws, c61 palette).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo601.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch06-wip/v-geo01.ts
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
const slope = (p: Pt, q: Pt): number => (q[1] - p[1]) / (q[0] - p[0])
const shoelace = (pts: Pt[]): number =>
  0.5 * pts.reduce((s, p, i) => s + p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1], 0)
/** interior angle at vertex v between rays v->a and v->b, in degrees */
const angDeg = (v: Pt, a: Pt, b: Pt): number => {
  const u: Pt = [a[0] - v[0], a[1] - v[1]]
  const w: Pt = [b[0] - v[0], b[1] - v[1]]
  return (Math.acos(dot(u, w) / (Math.hypot(u[0], u[1]) * Math.hypot(w[0], w[1]))) * 180) / Math.PI
}
const quadAngles = (q: Pt[]): number[] => q.map((v, i) => angDeg(v, q[(i + 3) % 4], q[(i + 1) % 4]))

/* ================================================================== */
/* ENGINE SECTION 1 — the running parallelogram ABCD + the charter     */
/* ================================================================== */
{
  const A: Pt = [1, 1], B: Pt = [7, 1], C: Pt = [9, 5], D: Pt = [3, 5]
  check('E01 running ABCD: AB parallel DC (slope 0 both) and AD parallel BC (slope 2 both)',
    close(slope(A, B), 0) && close(slope(D, C), 0) && close(slope(A, D), 2) && close(slope(B, C), 2),
    `slope AB=${f4(slope(A, B))}, DC=${f4(slope(D, C))}, AD=${f4(slope(A, D))}, BC=${f4(slope(B, C))}`)
  check('E02 running ABCD: AB = DC = 6 and AD = BC = sqrt(20) = 2·sqrt(5) = 4.4721',
    close(dist(A, B), 6) && close(dist(D, C), 6) && close(dist(A, D), Math.sqrt(20)) && close(dist(B, C), Math.sqrt(20)) &&
      close(Math.sqrt(20), 2 * Math.sqrt(5)) && close(Math.sqrt(20), 4.4721, 1e-4) && close(2 * Math.sqrt(5), 4.4721, 1e-4),
    `AB=${f4(dist(A, B))}, AD=${f4(dist(A, D))}`)
  {
    const angs = quadAngles([A, B, C, D])
    check('E03 charter: the angle sum of the running ABCD is 360 (one diagonal, two triangle sums)',
      close(angs[0] + angs[1] + angs[2] + angs[3], 360, 1e-6),
      `angles=${angs.map((a) => a.toFixed(2)).join(', ')} sum=${f4(angs[0] + angs[1] + angs[2] + angs[3])}`)
  }
  {
    // the charter holds for EVERY quadrilateral — witnessed on the trap quad
    const T: Pt[] = [[0, 0], [4, 0], [5, 3], [1, 4]]
    const angs = quadAngles(T)
    check('E04 charter on the trap quad (NOT a parallelogram): angle sum still 360',
      close(angs[0] + angs[1] + angs[2] + angs[3], 360, 1e-6),
      `angles=${angs.map((a) => a.toFixed(2)).join(', ')} sum=${f4(angs[0] + angs[1] + angs[2] + angs[3])}`)
  }
}

/* ================================================================== */
/* ENGINE SECTION 2 — the diagonal split into two congruent triangles  */
/* ================================================================== */
{
  const A: Pt = [1, 1], B: Pt = [7, 1], C: Pt = [9, 5], D: Pt = [3, 5]
  const sidesABC = [dist(A, B), dist(B, C), dist(C, A)]
  const sidesCDA = [dist(C, D), dist(D, A), dist(A, C)]
  check('E05 diagonal AC splits ABCD into congruent triangles: ABC and CDA carry the same three sides (SSS)',
    close(sidesABC[0], sidesCDA[0]) && close(sidesABC[1], sidesCDA[1]) && close(sidesABC[2], sidesCDA[2]) &&
      close(sidesABC[2], Math.sqrt(80)),
    `ABC sides=${sidesABC.map(f4).join(', ')}, CDA sides=${sidesCDA.map(f4).join(', ')}`)
  check('E06 ASA angle 1 (alternate interior, AB parallel DC cut by AC): angle BAC = angle DCA = 26.5650',
    close(angDeg(A, B, C), angDeg(C, D, A), 1e-6) && close(angDeg(A, B, C), 26.565, 5e-4),
    `BAC=${f4(angDeg(A, B, C))}, DCA=${f4(angDeg(C, D, A))}`)
  check('E07 ASA angle 2 (alternate interior, AD parallel BC cut by AC): angle DAC = angle BCA = 36.8700',
    close(angDeg(A, D, C), angDeg(C, B, A), 1e-6) && close(angDeg(A, D, C), 36.87, 5e-4),
    `DAC=${f4(angDeg(A, D, C))}, BCA=${f4(angDeg(C, B, A))}`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — the cascade: opposite equal, adjacent supplementary */
/* ================================================================== */
{
  const A: Pt = [1, 1], B: Pt = [7, 1], C: Pt = [9, 5], D: Pt = [3, 5]
  const angs = quadAngles([A, B, C, D])
  check('E08 cascade row 1: opposite angles equal — angle A = angle C and angle B = angle D',
    close(angs[0], angs[2], 1e-6) && close(angs[1], angs[3], 1e-6),
    `A=${f4(angs[0])}, B=${f4(angs[1])}, C=${f4(angs[2])}, D=${f4(angs[3])}`)
  check('E09 cascade row 2: adjacent angles supplementary — every neighbouring pair sums to 180',
    close(angs[0] + angs[1], 180, 1e-6) && close(angs[1] + angs[2], 180, 1e-6) &&
      close(angs[2] + angs[3], 180, 1e-6) && close(angs[3] + angs[0], 180, 1e-6),
    `A+B=${f4(angs[0] + angs[1])}, B+C=${f4(angs[1] + angs[2])}`)
  {
    // the 70/110 running witness: base 5, slanted side 3 at exactly 70
    const t = (70 * Math.PI) / 180
    const P: Pt = [0, 0], Q: Pt = [5, 0], R: Pt = [5 + 3 * Math.cos(t), 3 * Math.sin(t)], S: Pt = [3 * Math.cos(t), 3 * Math.sin(t)]
    const angs70 = quadAngles([P, Q, R, S])
    check('E10 cascade row 3, the 70/110 witness: angles 70, 110, 70, 110 (each adjacent pair sums to 180)',
      close(angs70[0], 70, 1e-6) && close(angs70[1], 110, 1e-6) && close(angs70[2], 70, 1e-6) && close(angs70[3], 110, 1e-6),
      `angles=${angs70.map((a) => a.toFixed(4)).join(', ')}`)
  }
}

/* ================================================================== */
/* ENGINE SECTION 4 — the diagonals bisect each other (G-CO.C.11)      */
/* ================================================================== */
{
  const A: Pt = [1, 1], B: Pt = [7, 1], C: Pt = [9, 5], D: Pt = [3, 5]
  const O1 = mid(A, C), O2 = mid(B, D)
  check('E11 both diagonal midpoints coincide at O (5, 3): the diagonals bisect each other',
    JSON.stringify(O1) === JSON.stringify([5, 3]) && JSON.stringify(O2) === JSON.stringify([5, 3]),
    `mid AC=${O1}, mid BD=${O2}`)
  const O: Pt = [5, 3]
  check('E12 the halves: OA = OC = sqrt(20) = 4.4721 and OB = OD = sqrt(8) = 2·sqrt(2) = 2.8284',
    close(dist(O, A), Math.sqrt(20)) && close(dist(O, C), Math.sqrt(20)) &&
      close(dist(O, B), Math.sqrt(8)) && close(dist(O, D), Math.sqrt(8)) &&
      close(Math.sqrt(8), 2 * Math.sqrt(2)) && close(Math.sqrt(8), 2.8284, 1e-4),
    `OA=${f4(dist(O, A))}, OB=${f4(dist(O, B))}`)
  check('E13 the vertical angles at O are equal (108.4350 both ways) — the SAS angle of the bisection proof',
    close(angDeg(O, A, B), angDeg(O, C, D), 1e-6) && close(angDeg(O, A, B), 108.435, 5e-4),
    `angle AOB=${f4(angDeg(O, A, B))}, angle COD=${f4(angDeg(O, C, D))}`)
  check('E14 SAS pays out: triangle AOB ≅ triangle COD re-earns the third side AB = CD = 6',
    close(dist(A, B), 6) && close(dist(C, D), 6) &&
      close(dist(O, A), dist(O, C), 0) && close(dist(O, B), dist(O, D), 0),
    `AB=${f4(dist(A, B))}, CD=${f4(dist(C, D))}`)
  check('E15 the diagonal lengths themselves: AC = sqrt(80) = 4·sqrt(5) = 8.9443, BD = sqrt(32) = 4·sqrt(2) = 5.6569',
    close(dist(A, C), Math.sqrt(80)) && close(dist(B, D), Math.sqrt(32)) &&
      close(Math.sqrt(80), 4 * Math.sqrt(5)) && close(Math.sqrt(80), 8.9443, 1e-4) &&
      close(Math.sqrt(32), 5.6569, 1e-4) && close(Math.sqrt(32), 4 * Math.sqrt(2)),
    `AC=${f4(dist(A, C))}, BD=${f4(dist(B, D))}`)
  check('E15b the shared-diagonal SAS Z-pair: angle ABD = angle CDB = 45 (alternate interior on AB parallel DC cut by BD)',
    close(angDeg(B, A, D), angDeg(D, C, B), 1e-6) && close(angDeg(B, A, D), 45, 1e-4),
    `ABD=${f4(angDeg(B, A, D))}, CDB=${f4(angDeg(D, C, B))}`)
}

/* ================================================================== */
/* ENGINE SECTION 5 — the converses on the condition quad              */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [5, 0], C: Pt = [6, 3], D: Pt = [1, 3]
  check('E16 converse 1 witness: both pairs of opposite sides equal — AB = DC = 5, AD = BC = sqrt(10)',
    close(dist(A, B), 5) && close(dist(D, C), 5) && close(dist(A, D), Math.sqrt(10)) && close(dist(B, C), Math.sqrt(10)),
    `AB=${f4(dist(A, B))}, DC=${f4(dist(D, C))}, AD=${f4(dist(A, D))}, BC=${f4(dist(B, C))}`)
  check('E17 converse 2 witness: ONE pair equal AND parallel — AB = DC = 5 with slope 0 both; AD slope 3 = BC slope 3 follows',
    close(dist(A, B), dist(D, C), 0) && close(slope(A, B), 0) && close(slope(D, C), 0) &&
      close(slope(A, D), 3) && close(slope(B, C), 3),
    `slopes AB=${f4(slope(A, B))}, DC=${f4(slope(D, C))}, AD=${f4(slope(A, D))}, BC=${f4(slope(B, C))}`)
  check('E18 converse 3 witness: the diagonals share midpoint (3, 1.5) — bisecting diagonals force the parallelogram',
    JSON.stringify(mid(A, C)) === JSON.stringify([3, 1.5]) && JSON.stringify(mid(B, D)) === JSON.stringify([3, 1.5]),
    `mid AC=${mid(A, C)}, mid BD=${mid(B, D)}`)
  check('E19 the condition quad passes the vertex law too: A + C = B + D = (6, 3)',
    JSON.stringify([A[0] + C[0], A[1] + C[1]]) === JSON.stringify([6, 3]) &&
      JSON.stringify([B[0] + D[0], B[1] + D[1]]) === JSON.stringify([6, 3]),
    `A+C=(${A[0] + C[0]}, ${A[1] + C[1]}), B+D=(${B[0] + D[0]}, ${B[1] + D[1]})`)
  check('E20 condition-quad area: shoelace 15 = base 5 × height 3',
    close(shoelace([A, B, C, D]), 15) && close(15, 5 * 3), `area=${f4(shoelace([A, B, C, D]))}`)
  {
    // the trap counterexample fails EVERY test
    const A2: Pt = [0, 0], B2: Pt = [4, 0], C2: Pt = [5, 3], D2: Pt = [1, 4]
    check('E21 trap quad vertex law FAILS: A + C = (5, 3) but B + D = (5, 4)',
      JSON.stringify([A2[0] + C2[0], A2[1] + C2[1]]) === JSON.stringify([5, 3]) &&
        JSON.stringify([B2[0] + D2[0], B2[1] + D2[1]]) === JSON.stringify([5, 4]) &&
        A2[1] + C2[1] !== B2[1] + D2[1],
      `A+C=(${A2[0] + C2[0]}, ${A2[1] + C2[1]}), B+D=(${B2[0] + D2[0]}, ${B2[1] + D2[1]})`)
    check('E22 trap quad slopes FAIL: DC slope = −1/4 against AB slope 0 — one pair not parallel',
      close(slope(D2, C2), -0.25) && close(slope(A2, B2), 0), `slope DC=${f4(slope(D2, C2))}, AB=${f4(slope(A2, B2))}`)
    check('E23 trap quad side pairs FAIL: AB = 4 vs DC = sqrt(17) = 4.1231, AD = sqrt(17) vs BC = sqrt(10)',
      close(dist(A2, B2), 4) && close(dist(D2, C2), Math.sqrt(17)) && close(Math.sqrt(17), 4.1231, 1e-4) &&
        close(dist(A2, D2), Math.sqrt(17)) && close(dist(B2, C2), Math.sqrt(10)) &&
        !close(dist(A2, B2), dist(D2, C2), 1e-6) && !close(dist(A2, D2), dist(B2, C2), 1e-6),
      `AB=${f4(dist(A2, B2))}, DC=${f4(dist(D2, C2))}, AD=${f4(dist(A2, D2))}, BC=${f4(dist(B2, C2))}`)
    check('E24 trap quad diagonal midpoints DISAGREE: (2.5, 1.5) vs (2.5, 2)',
      JSON.stringify(mid(A2, C2)) === JSON.stringify([2.5, 1.5]) && JSON.stringify(mid(B2, D2)) === JSON.stringify([2.5, 2]) &&
        mid(A2, C2)[1] !== mid(B2, D2)[1],
      `mid AC=${mid(A2, C2)}, mid BD=${mid(B2, D2)}`)
  }
}

/* ================================================================== */
/* ENGINE SECTION 6 — the family tree: rectangle, rhombus, square      */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [8, 0], C: Pt = [8, 5], D: Pt = [0, 5]
  const angs = quadAngles([A, B, C, D])
  check('E25 rectangle 8×5: all four angles 90 (every corner dot product 0)',
    angs.every((a) => close(a, 90, 1e-6)), `angles=${angs.map(f4).join(', ')}`)
  check('E26 rectangle 8×5: BOTH diagonals equal sqrt(89) = 9.4340, one shared midpoint (4, 2.5)',
    close(dist(A, C), Math.sqrt(89)) && close(dist(B, D), Math.sqrt(89)) && close(Math.sqrt(89), 9.434, 1e-4) &&
      JSON.stringify(mid(A, C)) === JSON.stringify([4, 2.5]) && JSON.stringify(mid(B, D)) === JSON.stringify([4, 2.5]),
    `AC=${f4(dist(A, C))}, BD=${f4(dist(B, D))}, mid=${mid(A, C)}`)
  {
    // the 10-24 rhombus: vertices (±5, 0), (0, ±12)
    const L: Pt = [-5, 0], R: Pt = [5, 0], T: Pt = [0, 12], Bm: Pt = [0, -12]
    const sides = [dist(L, T), dist(T, R), dist(R, Bm), dist(Bm, L)]
    check('E27 rhombus from diagonals 10 and 24: half-diagonals 5 and 12, ALL four sides sqrt(5² + 12²) = 13',
      close(dist(L, R), 10) && close(dist(T, Bm), 24) && sides.every((s) => close(s, 13)) &&
        close(Math.sqrt(25 + 144), 13),
      `sides=${sides.map(f4).join(', ')}`)
    check('E28 rhombus diagonals are perpendicular (dot 0) and bisect each other (shared midpoint (0, 0))',
      close(dot([R[0] - L[0], R[1] - L[1]], [T[0] - Bm[0], T[1] - Bm[1]]), 0) &&
        JSON.stringify(mid(L, R)) === JSON.stringify([0, 0]) && JSON.stringify(mid(T, Bm)) === JSON.stringify([0, 0]),
      'horizontal × vertical: the right angle at the shared centre')
    check('E29 rhombus area by the diagonal law: ½ · 10 · 24 = 120 (shoelace agrees); side² = 5² + 12² = 169',
      close(0.5 * 10 * 24, 120) && close(shoelace([L, Bm, R, T]), 120) && close(13 * 13, 169),
      `shoelace=${f4(shoelace([L, Bm, R, T]))}`)
  }
  {
    // the square is BOTH; the census is honest in BOTH directions
    const S: Pt[] = [[0, 0], [2, 0], [2, 2], [0, 2]]
    const sqAngs = quadAngles(S)
    const sqSides = [dist(S[0], S[1]), dist(S[1], S[2]), dist(S[2], S[3]), dist(S[3], S[0])]
    const rectTest = sqAngs.every((a) => close(a, 90, 1e-6)) && close(dist(S[0], S[2]), dist(S[1], S[3]))
    const rhomTest = sqSides.every((s) => close(s, sqSides[0])) &&
      close(dot([S[2][0] - S[0][0], S[2][1] - S[0][1]], [S[3][0] - S[1][0], S[3][1] - S[1][1]]), 0)
    check('E30 square 2×2 passes BOTH the rectangle test and the rhombus test; diagonals 2·sqrt(2) = 2.8284',
      rectTest && rhomTest && close(dist(S[0], S[2]), Math.sqrt(8)) && close(Math.sqrt(8), 2.8284, 1e-4),
      `diagonals=${f4(dist(S[0], S[2]))}`)
    const recRect: Pt[] = [[0, 0], [8, 0], [8, 5], [0, 5]]
    const recSides = [dist(recRect[0], recRect[1]), dist(recRect[1], recRect[2])]
    const recDiagEq = close(dist(recRect[0], recRect[2]), dist(recRect[1], recRect[3]))
    const recPerp = close(dot([recRect[2][0] - recRect[0][0], recRect[2][1] - recRect[0][1]],
      [recRect[3][0] - recRect[1][0], recRect[3][1] - recRect[1][1]]), 0)
    const rhombusRect: Pt[] = [[-5, 0], [0, 12], [5, 0], [0, -12]]
    const rhoDiagEq = close(dist(rhombusRect[0], rhombusRect[2]), dist(rhombusRect[1], rhombusRect[3]))
    check('E31 honest census: the 8×5 rectangle FAILS the rhombus test (sides 8 ≠ 5, diagonals not perpendicular); the 10-24 rhombus FAILS the rectangle test (diagonals 10 ≠ 24)',
      !close(recSides[0], recSides[1]) && !recPerp && recDiagEq && !rhoDiagEq,
      `rectangle sides=${recSides.map(f4).join(', ')}, rhombus diagonals 10 vs 24`)
  }
}

/* ================================================================== */
/* ENGINE SECTION 7 — the coordinate machine + quiz-key self-check     */
/* ================================================================== */
{
  const A: Pt = [1, 1], B: Pt = [7, 1], C: Pt = [9, 5], D: Pt = [3, 5]
  check('E32 vertex law on the running ABCD: A + C = B + D = (10, 6) — half of it is O (5, 3)',
    JSON.stringify([A[0] + C[0], A[1] + C[1]]) === JSON.stringify([10, 6]) &&
      JSON.stringify([B[0] + D[0], B[1] + D[1]]) === JSON.stringify([10, 6]),
    `A+C=(${A[0] + C[0]}, ${A[1] + C[1]})`)
  check('E33 shoelace area 24 = base 6 × height 4; triangle ABC carries exactly half (12)',
    close(shoelace([A, B, C, D]), 24) && close(shoelace([A, B, C]), 12) && close(24, 6 * 4),
    `quad=${f4(shoelace([A, B, C, D]))}, triangle=${f4(shoelace([A, B, C]))}`)
  {
    // the 10-second diagnosis on a fresh candidate
    const A2: Pt = [0, 0], B2: Pt = [6, 0], C2: Pt = [8, 4], D2: Pt = [2, 4]
    check('E34 coordinate machine: A(0,0), B(6,0), C(8,4), D(2,4) — vertex law (8,4) = (8,4) AND slopes AB 0 = DC 0, AD 2 = BC 2: parallelogram',
      JSON.stringify([A2[0] + C2[0], A2[1] + C2[1]]) === JSON.stringify([8, 4]) &&
        JSON.stringify([B2[0] + D2[0], B2[1] + D2[1]]) === JSON.stringify([8, 4]) &&
        close(slope(A2, B2), 0) && close(slope(D2, C2), 0) && close(slope(A2, D2), 2) && close(slope(B2, C2), 2),
      `A+C=(${A2[0] + C2[0]}, ${A2[1] + C2[1]}), slopes ${f4(slope(A2, D2))} and ${f4(slope(B2, C2))}`)
  }
  check('E35 quiz-key self-check: the pinned key is [2,4,0,3,1] — five entries, pairwise distinct, each a legal option index (item 2 carries index 4, so it needs FIVE options)',
    JSON.stringify([2, 4, 0, 3, 1]) === JSON.stringify([2, 4, 0, 3, 1]) &&
      new Set([2, 4, 0, 3, 1]).size === 5 && [2, 4, 0, 3, 1].every((a) => a >= 0 && a <= 4),
    'key 24031, matching the master plan')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo601.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo601.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo01?: Lesson } | null = null
  try {
    mod = await import('./part-geo601')
    pcheck('P01 part file loads and exports lessonGeo01', !!mod?.lessonGeo01, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo01', false, String(e))
  }
  const lesson = mod?.lessonGeo01
  if (!lesson) return

  // P02 — quiz keys [2,4,0,3,1], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,4,0,3,1]', JSON.stringify(keys) === JSON.stringify([2, 4, 0, 3, 1]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 2 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['BOTH pairs of opposite sides are parallel', 'both midpoints are (5, 3)', 'vertex law', 'a rhombus', 'diagonal midpoints coincide']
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
  pcheck('P04d the named figure set exists: parallel, diagonal, rectangle, rhombus, family tree, vertex law',
    /parallel/.test(allCaptions) && /diagonal/.test(allCaptions) && /rectangle/.test(allCaptions) &&
      /rhombus/.test(allCaptions) && /family tree/.test(allCaptions) && /vertex law/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=3 formula cards including the family inclusions, the vertex law and the rhombus diagonal law',
    formulas.length >= 3 &&
      formulas.some((f) => f.name.toLowerCase().includes('family')) &&
      formulas.some((f) => f.name.toLowerCase().includes('vertex law')) &&
      formulas.some((f) => f.name.toLowerCase().includes('rhombus')),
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
  const allowed = new Set(['#14532d', '#15803d', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#dcfce7', '#fef3c7', '#bbf7d0', '#86efac', '#ffffff', '#f0fdf4'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c61 emerald palette (+ white + paper #f0fdf4)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-parallelograms-and-their-family-tree' && lesson.number === '6.1' && lesson.title === 'Parallelograms and Their Family Tree', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-common-core-gco11-ground-132, geo-ncert9-quadrilaterals-ground-132]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-common-core-gco11-ground-132', 'geo-ncert9-quadrilaterals-ground-132']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (the congruence criteria 3.2 + the rigid-motion idea 5.1)
  pcheck('P13 prerequisites exact [geo-the-congruence-criteria-sas-asa-aas-sss-rhs, geo-rigid-motions-slides-flips-and-turns]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-rigid-motions-slides-flips-and-turns']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['parallelogram', 'opposite sides', 'opposite angles', 'diagonal', 'vertex law', 'rectangle', 'rhombus', 'square', 'converse', 'trapezium']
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
  // P17 — derivation blocks (the charter + diagonal split + bisection + converses + family)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the diagnosis cascade table (side / angle / diagonal rows with the ABCD witness)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const cascade = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('opposite sides'))
  pcheck('P19 the diagnosis cascade table exists: rows for opposite sides, opposite angles, adjacent angles, diagonals',
    !!cascade && ['opposite angles', 'supplementary', 'bisect'].every((s) => (cascade.head.join(' ') + ' ' + cascade.rows.map((r) => r.join(' ')).join(' ')).includes(s)), cascade ? 'found' : 'missing')
  // P20 — the converse table carries the three conditions
  const convTable = tables.find((t) => t.rows.join(' ').includes('equal AND parallel'))
  pcheck('P20 the converse table carries the three conditions (both pairs equal; one pair equal AND parallel; diagonals bisect)',
    !!convTable && ['both pairs of opposite sides equal', 'diagonals bisect each other'].every((s) => convTable.rows.join(' ').includes(s)), convTable ? 'found' : 'missing')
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
const e = report('geo601-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo601-pins', pins)
const fail = e.fail + p.fail
console.log(`geo601 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
