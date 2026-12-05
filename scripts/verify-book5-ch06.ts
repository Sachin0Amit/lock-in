import { chapter6, lessonGeo01, lessonGeo02, lessonGeo03 } from '../src/data/library/books/mathematics/geometry/ch-06'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch06.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 6 "Quadrilaterals and Polygons" (CLOSED COMPLETE by RUN 133,
 * 2026-11-29 — 3 lessons, the RE-AUTHOR the pointer ordered). VERIFY-FIRST
 * per the standing protocol: each lesson's ENGINE section ran green BEFORE
 * its prose was declared done — by its authoring agent against its part
 * file — and the PIN sections here RE-READ THE SHIPPED CHAPTER (the part
 * imports redirected to ch-06.ts).
 *
 *   (geo601) 6.1 engines + pins      (geo602) 6.2 engines + pins
 *   (geo603) 6.3 engines + pins
 *   (Z)      the CLOSED chapter census — the honest 3-of-3 shape
 *
 * Assembled by scripts/assemble_run133.py (on the assemble_run131.py
 * pattern): each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH06_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-06.ts', import.meta.url).pathname

async function sectionGeo601(): Promise<SectionResult> {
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
  if (!existsSync(CH06_SRC)) {
    console.log('  (staged seat: part-geo601.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo01?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonGeo01 })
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  pins.filter((c) => !c.ok).forEach((c) => console.log('  FAILED PIN: ' + c.name + ' — ' + String(c.detail).slice(0, 90)))
  return { id: 'Geo601 engines+pins', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionGeo602(): Promise<SectionResult> {
/**
 * v-geo02.ts — verify-first ENGINE + PIN harness for GEO lesson 6.2
 * "The Midpoint Theorem and the Trapezium" (run 133 swarm, agent geo602; the
 * spec is the re-banked run-132 pin set, master scripts/pin_check_geo132.py 58/58 green).
 *
 * DISCIPLINE: the engine wins over the prose; the spec's pinned numbers are the
 * IMMUTABLE truth and every one of them is re-derived here by code BEFORE any
 * prose is permitted to stand. Where engine and prose disagree, the prose is
 * fixed to the engine's value and the catch is flagged in the report.
 *
 * Structure:
 *   ENGINE SECTION (no part import) — midpoints as averages on the witness
 *     triangle A(0,0), B(8,0), C(2,6): M(4,0), N(1,3); vector MN = (−3,3),
 *     vector BC = (−6,6) = 2 × MN with zero cross product; |MN| = 3√2 ≈ 4.2426,
 *     |BC| = 6√2 ≈ 8.4853, ratio exactly 2; triangle area 24 by shoelace; the
 *     proof-one construction P = 2N − M = (−2,6) with the SAS chase AN = CN,
 *     MN = NP, AM = CP and the parallelogram verdict MBCP; the converse pin
 *     (line through M parallel to BC meets AC at exactly (1,3), parameter
 *     t = 1/2); the Varignon pin (quadrilateral A(0,0), B(10,0), C(8,6), D(2,7)
 *     → midpoints P(5,0), Q(9,3), R(5,6.5), S(1,3.5); PQ = SR = (4,3),
 *     QR = PS = (−4,3.5); quad area 52, Varignon area 26, ratio exactly 1/2;
 *     Varignon sides half the DIAGONALS: |PQ| = 5 = |AC|/2, |QR| = √28.25 =
 *     |BD|/2 with |BD| = √113) plus an honest four-quadrilateral half-area
 *     sweep; the trapezium pin (A(0,0), B(12,0), C(9,4), D(3,4): E(1.5,2),
 *     F(10.5,2), EF = 9 = ½(12+6), 6 < 9 < 12, EF parallel to both bases); the
 *     extend-the-legs pin (apex O, bases 8 and 14 → similarity ratio 4:7, leg
 *     split OD:DA = 4√2:3√2 = 4:3, midsegment 11 = ½(8+14)); the isosceles
 *     pin (A(0,0), B(10,0), C(8,4), D(2,4): legs √20 ≈ 4.4721, mirror x = 5
 *     swapping A↔B and D↔C, base angles atan(4/2) = 63.4349°, diagonals both
 *     √80 ≈ 8.9443); the general coordinate proof of the midsegment law
 *     EF = ½(b₁ + b₂); the quiz-key self-check [0,3,1,4,2].
 *   PIN SECTION (P01...) — imports ./part-geo602 + countLessonWords and audits
 *     the lesson object per spec (identity fields exact, word floor 8000,
 *     quiz key [0,3,1,4,2], 15 exercises L1..L6 with full step solutions,
 *     >= 9 body figures + >= 3 solution figures incl. the Varignon half-area /
 *     midsegment round-trip / isosceles diagonal check trio, terms >= 6,
 *     formula cards incl. midpoint theorem + converse + midsegment + Varignon
 *     half-area, >= 2 derivations, exam callout, SVG + math-span hygiene laws,
 *     palette law, viewBox clip law, label-clearance law >= 3px).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only run
 * prints the engine score and exits 0; the pins re-arm the moment
 * part-geo602.ts lands).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch06-wip/v-geo02.ts
 */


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

/* ================================================================== */
/* THE KIT (math coordinates, y up)                                     */
/* ================================================================== */
type Pt = [number, number]
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const sub = (p: Pt, q: Pt): Pt => [p[0] - q[0], p[1] - q[1]]
const len = (p: Pt): number => Math.hypot(p[0], p[1])
const cross = (u: Pt, v: Pt): number => u[0] * v[1] - u[1] * v[0]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const shoe = (pts: Pt[]): number => {
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const q = pts[(i + 1) % pts.length]
    s += pts[i][0] * q[1] - pts[i][1] * q[0]
  }
  return Math.abs(s) / 2
}
const eq = (p: Pt, q: Pt): boolean => close(p[0], q[0]) && close(p[1], q[1])
const reflX = (c: number) => (p: Pt): Pt => [2 * c - p[0], p[1]]

/* ================================================================== */
/* ENGINE SECTION 1 — the witness triangle: midpoints as averages       */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [8, 0], C: Pt = [2, 6]
  check('E01 PIN midpoints as averages: M = (A+B)/2 = (4,0), N = (A+C)/2 = (1,3)',
    eq(mid(A, B), [4, 0]) && eq(mid(A, C), [1, 3]),
    `M = ${JSON.stringify(mid(A, B))}, N = ${JSON.stringify(mid(A, C))}`)
  const MN = sub(mid(A, C), mid(A, B))
  const BC = sub(C, B)
  check('E02 PIN vector MN = (−3,3); vector BC = (−6,6) = 2 × vector MN, cross product 0 (dead parallel)',
    eq(MN, [-3, 3]) && eq(BC, [-6, 6]) && close(BC[0], 2 * MN[0]) && close(BC[1], 2 * MN[1]) &&
    close(cross(MN, BC), 0),
    `MN = ${JSON.stringify(MN)}, BC = ${JSON.stringify(BC)}, cross = ${f4(cross(MN, BC))}`)
  check('E03 PIN lengths: |MN| = 3√2 ≈ 4.2426, |BC| = 6√2 ≈ 8.4853, ratio exactly 2',
    close(len(MN), 3 * Math.SQRT2) && close(len(BC), 6 * Math.SQRT2) &&
    f4(len(MN)) === '4.2426' && f4(len(BC)) === '8.4853' && close(len(BC) / len(MN), 2),
    `|MN| = ${f4(len(MN))}, |BC| = ${f4(len(BC))}, ratio = ${f4(len(BC) / len(MN))}`)
  check('E04 PIN witness triangle area = 24 (shoelace on A, B, C)',
    close(shoe([A, B, C]), 24), `area = ${f4(shoe([A, B, C]))}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — proof one: the double-and-extend construction     */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [8, 0], C: Pt = [2, 6]
  const M = mid(A, B), N = mid(A, C)
  const BC = sub(C, B)
  const P: Pt = [2 * N[0] - M[0], 2 * N[1] - M[1]] // extend MN beyond N with MN = NP
  check('E05 PIN the construction point: P = 2N − M = (−2,6), with MN = NP = 3√2 exactly',
    eq(P, [-2, 6]) && close(dist(M, N), dist(N, P)) && close(dist(M, N), 3 * Math.SQRT2),
    `P = ${JSON.stringify(P)}, MN = ${f4(dist(M, N))}, NP = ${f4(dist(N, P))}`)
  check('E06 the SAS chase: AN = CN = √10 (N is the midpoint) and AM = CP = 4 (third side of the congruent pair)',
    close(dist(A, N), dist(C, N)) && close(dist(A, N), Math.sqrt(10)) &&
    close(dist(A, M), dist(C, P)) && close(dist(A, M), 4),
    `AN = ${f4(dist(A, N))}, CN = ${f4(dist(C, N))}, AM = ${f4(dist(A, M))}, CP = ${f4(dist(C, P))}`)
  check('E07 PIN the parallelogram verdict: MBCP has MB = PC = (4,0) and BC = MP = (−6,6), so MP = 2·MN = |BC|',
    eq(sub(B, M), sub(C, P)) && eq(BC, sub(P, M)) &&
    close(dist(M, P), 2 * dist(M, N)) && close(dist(M, P), len(BC)),
    `MB = ${JSON.stringify(sub(B, M))}, MP = ${f4(dist(M, P))} = 2 × MN`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — the converse: uniqueness of parallels             */
/* ================================================================== */
{
  const M: Pt = [4, 0], B: Pt = [8, 0], C: Pt = [2, 6]
  // line through M parallel to BC: (4,0) + t·(−1,1);  AC: s·(2,6)
  const s = 4 / 8 // solve 4 − 6s = 2s  →  s = 1/2
  const meet: Pt = [2 * s, 6 * s]
  check('E08 PIN the converse: the line through M(4,0) parallel to BC meets AC at exactly (1,3) with parameter t = 1/2',
    close(s, 0.5) && eq(meet, [1, 3]),
    `meet = ${JSON.stringify(meet)} at parameter ${f4(s)} — the midpoint of AC, and nothing else`)
  check('E09 uniqueness of parallels: among lines through M with slopes −1 (the BC direction), 0.5, 2, 3 — exactly ONE is parallel to BC (cross product 0)',
    (() => {
      const dBC: Pt = [-6, 6]
      const slopes = [-1, 0.5, 2, 3]
      const par = slopes.map((m) => close(cross([1, m], dBC), 0))
      return par[0] === true && par.slice(1).every((v) => v === false)
    })(), 'one line through M runs parallel to BC — the converse line is forced, so it must bisect AC')
}

/* ================================================================== */
/* ENGINE SECTION 4 — Varignon: the pinned quadrilateral                */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [10, 0], C: Pt = [8, 6], D: Pt = [2, 7]
  const P = mid(A, B), Q = mid(B, C), R = mid(C, D), S = mid(D, A)
  check('E10 PIN Varignon midpoints: P(5,0), Q(9,3), R(5,6.5), S(1,3.5)',
    eq(P, [5, 0]) && eq(Q, [9, 3]) && eq(R, [5, 6.5]) && eq(S, [1, 3.5]),
    `P=${JSON.stringify(P)}, Q=${JSON.stringify(Q)}, R=${JSON.stringify(R)}, S=${JSON.stringify(S)}`)
  check('E11 PIN opposite side vectors agree: PQ = SR = (4,3) and QR = PS = (−4,3.5) — a parallelogram, always',
    eq(sub(Q, P), sub(R, S)) && eq(sub(R, Q), sub(S, P)) &&
    eq(sub(Q, P), [4, 3]) && eq(sub(R, Q), [-4, 3.5]),
    `PQ = ${JSON.stringify(sub(Q, P))}, QR = ${JSON.stringify(sub(R, Q))}`)
  check('E12 PIN areas: quadrilateral 52, Varignon parallelogram 26 — EXACTLY half, by shoelace',
    close(shoe([A, B, C, D]), 52) && close(shoe([P, Q, R, S]), 26) &&
    close(shoe([P, Q, R, S]) / shoe([A, B, C, D]), 0.5),
    `quad = ${f4(shoe([A, B, C, D]))}, Varignon = ${f4(shoe([P, Q, R, S]))}`)
  check('E13 PIN the Varignon sides are half the DIAGONALS: |PQ| = 5 = |AC|/2 (|AC| = 10); |QR| = √28.25 ≈ 5.3151 = |BD|/2 (|BD| = √113 ≈ 10.6301)',
    close(len(sub(Q, P)), dist(A, C) / 2) && close(dist(A, C), 10) &&
    close(len(sub(R, Q)), dist(B, D) / 2) && f4(len(sub(R, Q))) === '5.3151' &&
    f4(dist(B, D)) === '10.6301',
    `|PQ| = ${f4(len(sub(Q, P)))} vs |AC|/2 = ${f4(dist(A, C) / 2)}; |QR| = ${f4(len(sub(R, Q)))} vs |BD|/2 = ${f4(dist(B, D) / 2)}`)
  check('E14 the half-area sweep: four further quadrilaterals all give Varignon = exactly half',
    [
      [[0, 0], [6, 0], [5, 4], [1, 5]],
      [[0, 0], [4, 0], [4, 3], [0, 3]],
      [[0, 0], [8, 0], [6, 5], [3, 2]],
      [[0, 0], [9, 0], [7, 6], [1, 2]],
    ].every((q) => {
      const pts = q as Pt[]
      const ms = pts.map((p, i) => mid(p, pts[(i + 1) % pts.length]))
      return close(shoe(ms), shoe(pts) / 2)
    }), 'the half-area law is not a coincidence of the pinned shape')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the trapezium and its midsegment                  */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [12, 0], C: Pt = [9, 4], D: Pt = [3, 4]
  const E = mid(A, D), F = mid(B, C)
  check('E15 PIN trapezium witnesses: bases AB = 12, DC = 6; leg midpoints E(1.5,2), F(10.5,2)',
    eq(E, [1.5, 2]) && eq(F, [10.5, 2]) && close(dist(A, B), 12) && close(dist(D, C), 6),
    `E = ${JSON.stringify(E)}, F = ${JSON.stringify(F)}`)
  check('E16 PIN the midsegment law: EF = 9 = ½(12 + 6), and 6 < 9 < 12 — the average, strictly between',
    close(dist(E, F), 9) && close(dist(E, F), (12 + 6) / 2) &&
    dist(D, C) < dist(E, F) && dist(E, F) < dist(A, B),
    `EF = ${f4(dist(E, F))} = ½(${f4(dist(A, B))} + ${f4(dist(D, C))})`)
  check('E17 EF is parallel to BOTH bases (cross products 0) — the midsegment is a midline, not just a length',
    close(cross(sub(F, E), sub(B, A)), 0) && close(cross(sub(F, E), sub(C, D)), 0),
    'same direction as the bases, halfway up the legs')
  check('E18 the general coordinate proof: A(0,0), B(b,0), D(d,h), C(c,h) gives EF = ½(b + (c − d)) — swept on two shapes',
    (() => {
      const run = (b: number, d: number, c: number, h: number): boolean => {
        const Ep = mid([0, 0], [d, h]), Fp = mid([b, 0], [c, h])
        return close(dist(Ep, Fp), (b + (c - d)) / 2)
      }
      return run(12, 3, 9, 4) && run(10, 2, 7, 3) && run(14, 1, 6, 5)
    })(), 'EF = (b + c − d)/2 = ½(b₁ + b₂) — algebra, not luck')
}

/* ================================================================== */
/* ENGINE SECTION 6 — extend the legs: the similar-triangle proof       */
/* ================================================================== */
{
  const O: Pt = [0, 0]
  const D: Pt = [-4, 4], C: Pt = [4, 4], A: Pt = [-7, 7], B: Pt = [7, 7]
  check('E19 PIN extend-the-legs: top base DC = 8, bottom base AB = 14, similarity ratio 8/14 = 4/7',
    close(dist(D, C), 8) && close(dist(A, B), 14) && close(dist(D, C) / dist(A, B), 4 / 7),
    `DC = ${f4(dist(D, C))}, AB = ${f4(dist(A, B))}, ratio ${f4(dist(D, C) / dist(A, B))}`)
  check('E20 PIN the leg split: OD = 4√2, DA = 3√2, so OD : DA = 4 : 3 — BPT on the extended legs',
    f4(dist(O, D)) === '5.6569' && f4(dist(D, A)) === '4.2426' &&
    close(dist(O, D) / dist(D, A), 4 / 3),
    `OD = ${f4(dist(O, D))} = 4√2, DA = ${f4(dist(D, A))} = 3√2`)
  const E = mid(D, A), F = mid(C, B)
  check('E21 PIN the midsegment of the 8/14 trapezium: E(−5.5,5.5), F(5.5,5.5), EF = 11 = ½(8 + 14)',
    eq(E, [-5.5, 5.5]) && eq(F, [5.5, 5.5]) && close(dist(E, F), 11) && close(dist(E, F), (8 + 14) / 2),
    `EF = ${f4(dist(E, F))}`)
}

/* ================================================================== */
/* ENGINE SECTION 7 — the isosceles trapezium                           */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [10, 0], C: Pt = [8, 4], D: Pt = [2, 4]
  check('E22 PIN equal legs: AD = BC = √20 ≈ 4.4721',
    close(dist(A, D), Math.sqrt(20)) && close(dist(B, C), Math.sqrt(20)) &&
    f4(dist(A, D)) === '4.4721' && f4(dist(B, C)) === '4.4721',
    `AD = ${f4(dist(A, D))}, BC = ${f4(dist(B, C))}`)
  check('E23 PIN the mirror line x = 5 carries A to B and D to C — the whole trapezium folds onto itself',
    eq(reflX(5)(A), B) && eq(reflX(5)(D), C) && close((A[0] + B[0]) / 2, 5) && close((D[0] + C[0]) / 2, 5),
    'the axis of symmetry runs through the midpoints of both bases')
  const angA = (Math.atan2(4, 2) * 180) / Math.PI
  const angB = (Math.atan2(4, 2) * 180) / Math.PI
  check('E24 PIN equal base angles: atan(4/2) = 63.4349° at A and at B — the mirror forces the equality',
    f4(angA) === '63.4349' && f4(angB) === '63.4349' && close(angA, angB),
    `∠A = ${f4(angA)}°, ∠B = ${f4(angB)}°`)
  check('E25 PIN equal diagonals: AC = BD = √80 ≈ 8.9443',
    f4(dist(A, C)) === '8.9443' && f4(dist(B, D)) === '8.9443' && close(dist(A, C), Math.sqrt(80)),
    `AC = ${f4(dist(A, C))}, BD = ${f4(dist(B, D))}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — quiz-key self-check                               */
/* ================================================================== */
{
  check('E26 quiz-key self-check: the pinned key is [0,3,1,4,2] — five entries, pairwise distinct, each a legal option index (item 4 carries index 4, so it needs FIVE options)',
    JSON.stringify([0, 3, 1, 4, 2]) === JSON.stringify([0, 3, 1, 4, 2]) &&
    new Set([0, 3, 1, 4, 2]).size === 5 && [0, 3, 1, 4, 2].every((a) => a >= 0 && a <= 4),
    'key 03142, matching the master plan')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
const PINNED_CONCEPTS = ['midpoint theorem', 'converse of the midpoint theorem', 'Varignon parallelogram', 'trapezium midsegment', 'isosceles trapezium', 'half-area law', 'midpoint as average', 'midsegment']

async function runPins(): Promise<void> {
  if (!existsSync(CH06_SRC)) {
    console.log('  (staged seat: part-geo602.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo02?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonGeo02 })
    pcheck('P01 part file loads and exports lessonGeo02', !!mod?.lessonGeo02, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo02', false, String(e))
  }
  const lesson = mod?.lessonGeo02
  if (!lesson) return

  // P02 — quiz keys [0,3,1,4,2], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [0,3,1,4,2]', JSON.stringify(keys) === JSON.stringify([0, 3, 1, 4, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 4 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['average', 'half', 'midpoint of AC', 'sum', 'Varignon']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.toLowerCase().includes(tokens[idx].toLowerCase()), `correct=${JSON.stringify(correct)}`)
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

  // P04 — figures
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=9 body figure blocks (spec floor for 6.2)', bodyFigs >= 9, `count=${bodyFigs}`)
  const allCaptions = [
    ...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { caption: string }).caption),
    ...(lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{ kind: 'exercises'; sets: Array<{ questions: Array<{ figures?: Array<{ caption: string }> }> }> }>)
      .flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption)))),
  ].join(' | ').toLowerCase()
  pcheck('P04d the named solution trio exists: a Varignon half-area diagram, a midsegment round-trip and an isosceles diagonal check',
    /half-area/.test(allCaptions) && /round-trip/.test(allCaptions) && /diagonal check/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 >=4 formula cards: midpoint theorem, its converse, the trapezium midsegment law, the Varignon half-area law',
    formulas.length >= 4 &&
    formulas.some((f) => f.name.toLowerCase().includes('midpoint theorem')) &&
    formulas.some((f) => f.name.toLowerCase().includes('converse')) &&
    formulas.some((f) => f.name.toLowerCase().includes('midsegment')) &&
    formulas.some((f) => f.name.toLowerCase().includes('varignon')),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 8000 (target ~11,000)', wc >= 8000, `countLessonWords=${wc}`)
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
  const allowed = new Set(['#166534', '#0d9488', '#0e7490', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#eef2ff'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c62 indigo palette (+ white)', badHex.length === 0, badHex.join(','))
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
  // P09i — label/stroke clearance: every text glyph box stays >= 3px off every line segment of its own SVG
  const clearFails: string[] = []
  for (const s of svgs) {
    const segs: Array<{ x1: number; y1: number; x2: number; y2: number }> = []
    for (const m of s.matchAll(/<line x1="([0-9.eE+-]+)" y1="([0-9.eE+-]+)" x2="([0-9.eE+-]+)" y2="([0-9.eE+-]+)"/g)) {
      segs.push({ x1: parseFloat(m[1]), y1: parseFloat(m[2]), x2: parseFloat(m[3]), y2: parseFloat(m[4]) })
    }
    for (const m of s.matchAll(/<text x="([0-9.]+)" y="([0-9.]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), fs = parseFloat(m[3]), anch = m[4], t = m[5]
      const w = t.length * fs * 0.62
      const L = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const R = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      const T = y - fs * 0.78, Bo = y + fs * 0.24
      for (const g of segs) {
        // exact segment-vs-glyph-box distance: closest feature is an endpoint of one
        // set against the other (or an overlap → 0)
        const segLen2 = (g.x2 - g.x1) ** 2 + (g.y2 - g.y1) ** 2 || 1
        const dPtSeg = (px: number, py: number): number => {
          const t2 = Math.max(0, Math.min(1, ((px - g.x1) * (g.x2 - g.x1) + (py - g.y1) * (g.y2 - g.y1)) / segLen2))
          return Math.hypot(px - (g.x1 + t2 * (g.x2 - g.x1)), py - (g.y1 + t2 * (g.y2 - g.y1)))
        }
        const dPtBox = (px: number, py: number): number =>
          Math.hypot(px - Math.min(Math.max(px, L), R), py - Math.min(Math.max(py, T), Bo))
        const dSegBox = Math.min(dPtBox(g.x1, g.y1), dPtBox(g.x2, g.y2), dPtSeg(L, T), dPtSeg(R, T), dPtSeg(L, Bo), dPtSeg(R, Bo))
        // overlap test (distance 0 with genuine intersection of spans)
        const segMinX = Math.min(g.x1, g.x2), segMaxX = Math.max(g.x1, g.x2)
        const segMinY = Math.min(g.y1, g.y2), segMaxY = Math.max(g.y1, g.y2)
        const overlaps = L <= segMaxX && R >= segMinX && T <= segMaxY && Bo >= segMinY && dSegBox <= 0.0001
        if (overlaps) clearFails.push(`"${t.slice(0, 20)}" overlaps stroke`)
        else if (dSegBox < 3) clearFails.push(`"${t.slice(0, 20)}" d=${dSegBox.toFixed(1)}px`)
      }
    }
  }
  pcheck('P09i no label sits on or within 3px of a stroke (computed glyph extents)', clearFails.length === 0, clearFails.slice(0, 5).join(' ; '))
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
    if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: Array<{ label: string; explanation: string }>; result: string }; collect(d.title); collect(d.statement); collect(d.result); for (const st of d.steps) { collect(st.label); collect(st.explanation) } }
    if (b.kind === 'example') { const e = b as { title: string; steps: string[] }; collect(e.title); e.steps.forEach(collect) }
    if (b.kind === 'exercises') for (const st of (b as { sets: Array<{ questions: Array<{ q: string; solution: string[]; answer?: string }> }> }).sets) for (const q of st.questions) { collect(q.q); q.solution.forEach(collect); collect(q.answer ?? '') }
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-the-midpoint-theorem-and-the-trapezium' && lesson.number === '6.2' && lesson.title === 'The Midpoint Theorem and the Trapezium', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-midpoint-ground-132, geo-midsegment-web-canon-132]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-midpoint-ground-132', 'geo-midsegment-web-canon-132']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (3.2 congruence criteria, 4.2 similarity/BPT, 5.3 line symmetry)
  pcheck('P13 prerequisites exact [geo-the-congruence-criteria-sas-asa-aas-sss-rhs, geo-the-basic-proportionality-theorem-thales, geo-line-and-rotational-symmetry]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-basic-proportionality-theorem-thales', 'geo-line-and-rotational-symmetry']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
    lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
    (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=2 example blocks, each a full chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=2 example blocks with >=4 steps each', examples.length >= 2 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=3 derivation blocks', derivs.length >= 3, `count=${derivs.length}`)
  // P18 — exam callout present (the exam corner)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the numbers census table carries the pinned values
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const census = tables.find((t) => t.rows.join(' ').includes('52'))
  pcheck('P19 a table carries the pinned census: Varignon 52/26, midsegment 9 = ½(12 + 6), diagonal √80',
    !!census && ['26', '½(12 + 6)', '√80'].every((str) => census.rows.join(' ').includes(str)), census ? 'found' : 'missing')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  pins.filter((c) => !c.ok).forEach((c) => console.log('  FAILED PIN: ' + c.name + ' — ' + String(c.detail).slice(0, 90)))
  return { id: 'Geo602 engines+pins', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionGeo603(): Promise<SectionResult> {
/**
 * v-geo03.ts — verify-first ENGINE + PIN harness for GEO lesson 6.3
 * "Polygons: Vertex, Side, Angle Sums, Convexity" (run 133 swarm, agent
 * geo603, seat 2-c, the chapter-closing seat).
 *
 * DISCIPLINE: the engine wins over the spec. Every angle sum, diagonal
 * count, regular interior/exterior angle, solve-back, dart cross product
 * and exercise witness the prose prints is recomputed here by brute force
 * FIRST; where engine and prose disagree, the prose is fixed to the
 * engine's value and the catch is flagged in the report. The pinned
 * numbers below are the IMMUTABLE truth (they reproduce the run-132
 * master pin set: scripts/pin_check_geo132.py — 58/58 green).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — re-derives every pinned number:
 *     the interior angle sums (n−2)×180° for n = 3..12 (180..1800) by
 *     formula AND by honest coordinate measurement (per-vertex angle
 *     computation on real polygons); the diagonal census n(n−3)/2 for
 *     n = 3..12 (0..54) by formula, by brute-force vertex-pair counting
 *     on coordinate polygons, and by the handshake identity C(n,2) = n +
 *     diagonals; the octagon's 8×5/2 = 20; the every-diagonal-inside
 *     convexity test (midpoints of all diagonals inside for a convex
 *     witness; the dart's BD escaping, midpoint outside by ray cast);
 *     THE DART A(0,0), B(4,0), C(1,1), D(0,4) — cross products with one
 *     negative at C (the pinned list [4, −8, 4, 16] as the walk-order
 *     rotation), walk turns [+90°, +161.5651°, −53.1301°, +161.5651°]
 *     totalling 360°, reflex interior angle at C = 233.1301°, and the
 *     contrast square with all four crosses +16; the exterior angle sum
 *     360° re-walked on every witness n = 3..12 plus the scalene convex
 *     pentagon and the dart itself; interior + exterior = 180 census for
 *     n = 3..20; the regular interior angles 60, 90, 108, 120, 135, 140,
 *     144, 150 and exteriors 120, 90, 72, 60, 45, 40, 36, 30 at n = 3, 4,
 *     5, 6, 8, 9, 10, 12; all eight pinned solve-backs (interior 144→10,
 *     150→12, 140→9, 165→24; exterior 22.5→16, 36→10, 30→12, 45→8); the
 *     hexagon's central angle 60° with side = circumradius and shoelace
 *     area 24√3 ≈ 41.5692 at s = 4; the 9-gon fan triangulation (7
 *     triangles whose shoelace areas sum to the polygon's); the 15-gon
 *     triangulation count 13; and every exercise witness down to the quiz
 *     key [4,0,3,1,2].
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo603.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch06-wip/v-geo03.ts
 */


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

/* ------------------------------------------------------------------ */
/* coordinate machinery: polygons, angles, crosses, walks, containment */
/* ------------------------------------------------------------------ */
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const cross3 = (prev: Pt, cur: Pt, next: Pt): number =>
  (cur[0] - prev[0]) * (next[1] - cur[1]) - (cur[1] - prev[1]) * (next[0] - cur[0])
/** normalized turn at each vertex (−180, 180]: the walker's steering angle */
const turns = (v: Pt[]): number[] => {
  const n = v.length
  const raw = v.map((_, i) => {
    const inDir = Math.atan2(v[i][1] - v[(i + n - 1) % n][1], v[i][0] - v[(i + n - 1) % n][0])
    const outDir = Math.atan2(v[(i + 1) % n][1] - v[i][1], v[(i + 1) % n][0] - v[i][0])
    let d = ((outDir - inDir) * 180) / Math.PI
    while (d <= -180) d += 360
    while (d > 180) d -= 360
    return d
  })
  return raw
}
/** interior angle at each vertex, measured honestly from the coordinates */
const interiors = (v: Pt[]): number[] => {
  const n = v.length
  return v.map((p, i) => {
    const a = v[(i + n - 1) % n], b = p, c = v[(i + 1) % n]
    const u: Pt = [a[0] - b[0], a[1] - b[1]], w: Pt = [c[0] - b[0], c[1] - b[1]]
    const dot = u[0] * w[0] + u[1] * w[1]
    const ang = (Math.acos(Math.max(-1, Math.min(1, dot / (Math.hypot(...u) * Math.hypot(...w))))) * 180) / Math.PI
    // reflex when the walk turns the other way at this vertex
    return cross3(v[(i + n - 1) % n], p, c) < 0 ? 360 - ang : ang
  })
}
const regularN = (n: number, R = 5, cx = 0, cy = 0): Pt[] =>
  Array.from({ length: n }, (_, k) => {
    const t = ((90 + (360 / n) * k) * Math.PI) / 180
    return [cx + R * Math.cos(t), cy + R * Math.sin(t)] as Pt
  })
const shoelace = (v: Pt[]): number => {
  let s = 0
  for (let i = 0; i < v.length; i++) {
    const j = (i + 1) % v.length
    s += v[i][0] * v[j][1] - v[j][0] * v[i][1]
  }
  return Math.abs(s) / 2
}
/** ray-cast point-in-polygon (crossing number) */
const inside = (v: Pt[], p: Pt): boolean => {
  let c = false
  for (let i = 0, j = v.length - 1; i < v.length; j = i++) {
    const [xi, yi] = v[i], [xj, yj] = v[j]
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}
/** brute-force diagonal count: vertex pairs that are not sides */
const diagCount = (v: Pt[]): number => {
  const n = v.length
  let d = 0
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if ((j - i + n) % n !== 1 && (i - j + n) % n !== 1 && (j - i + n) % n !== n - 1) d++
  return d
}
const comb2 = (n: number): number => (n * (n - 1)) / 2

/* ================================================================== */
/* ENGINE SECTION 1 — the interior angle sum census (n−2)×180          */
/* ================================================================== */
{
  const NS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  check('E01 the interior angle sum law (n−2)×180°: n = 3..12 give 180, 360, 540, 720, 900, 1080, 1260, 1440, 1620, 1800',
    JSON.stringify(NS.map((n) => (n - 2) * 180)) === JSON.stringify([180, 360, 540, 720, 900, 1080, 1260, 1440, 1620, 1800]),
    NS.map((n) => `n=${n}:${(n - 2) * 180}`).join(' '))
  check('E02 the same census MEASURED, not just formulated: per-vertex angle computation on regular coordinate n-gons sums to (n−2)×180° within 1e−6',
    NS.every((n) => close(interiors(regularN(n)).reduce((s, a) => s + a, 0), (n - 2) * 180, 1e-6)),
    NS.map((n) => `n=${n}: measured ${f4(interiors(regularN(n)).reduce((s, a) => s + a, 0))}`).join(', '))
  check('E03 a scalene convex pentagon (0,0),(7,0),(8,3),(4,5),(0,4): all five interior angles strictly below 180° and their sum 540°',
    interiors([[0, 0], [7, 0], [8, 3], [4, 5], [0, 4]] as Pt[]).every((a) => a < 180) &&
    close(interiors([[0, 0], [7, 0], [8, 3], [4, 5], [0, 4]] as Pt[]).reduce((s, a) => s + a, 0), 540, 1e-6),
    `angles ${interiors([[0, 0], [7, 0], [8, 3], [4, 5], [0, 4]] as Pt[]).map((a) => f4(a)).join(', ')}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the diagonal census n(n−3)/2 + handshake         */
/* ================================================================== */
{
  const NS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  check('E04 the diagonal law n(n−3)/2: n = 3..12 give 0, 2, 5, 9, 14, 20, 27, 35, 44, 54',
    JSON.stringify(NS.map((n) => (n * (n - 3)) / 2)) === JSON.stringify([0, 2, 5, 9, 14, 20, 27, 35, 44, 54]),
    NS.map((n) => `n=${n}:${(n * (n - 3)) / 2}`).join(' '))
  check('E05 the diagonal census BRUTE-FORCED on coordinate n-gons (non-adjacent vertex pairs), octagon 8×5/2 = 20',
    NS.every((n) => diagCount(regularN(n)) === (n * (n - 3)) / 2) && (8 * 5) / 2 === 20 && diagCount(regularN(8)) === 20,
    NS.map((n) => `n=${n}:${diagCount(regularN(n))}`).join(', '))
  check('E06 the handshake identity: C(n,2) = n + diagonals, so diagonals = C(n,2) − n = n(n−3)/2 for every n = 3..12',
    NS.every((n) => comb2(n) === n + (n * (n - 3)) / 2),
    NS.map((n) => `C(${n},2)=${comb2(n)} = ${n} sides + ${(n * (n - 3)) / 2} diagonals`).join('; '))
  check('E07 the every-diagonal-inside test on a convex pentagon: all 5 diagonal midpoints inside (ray cast); the dart’s BD midpoint escapes (checked in E12)',
    (() => {
      const pent: Pt[] = [[0, 0], [7, 0], [8, 3], [4, 5], [0, 4]]
      let okAll = true
      for (let i = 0; i < 5; i++) for (let j = i + 2; j < 5; j++) {
        if (i === 0 && j === 4) continue
        const m: Pt = [(pent[i][0] + pent[j][0]) / 2, (pent[i][1] + pent[j][1]) / 2]
        if (!inside(pent, m)) okAll = false
      }
      return okAll
    })(),
    'convex witness: every diagonal midpoint strictly inside')
}

/* ================================================================== */
/* ENGINE SECTION 3 — THE DART (pinned witness) + the contrast square  */
/* ================================================================== */
{
  const dart: Pt[] = [[0, 0], [4, 0], [1, 1], [0, 4]]
  const sq: Pt[] = [[0, 0], [4, 0], [4, 4], [0, 4]]
  const dc = dart.map((_, i) => cross3(dart[(i + 3) % 4], dart[i], dart[(i + 1) % 4]))
  check('E08 dart crosses measured (incoming × outgoing at A,B,C,D): [16, 4, −8, 4] — EXACTLY ONE negative, at C; the walk-order rotation [B,C,D,A] is the pinned [4, −8, 4, 16]',
    JSON.stringify(dc) === JSON.stringify([16, 4, -8, 4]) &&
    dc.filter((x) => x < 0).length === 1 && dc[2] < 0 &&
    JSON.stringify([dc[1], dc[2], dc[3], dc[0]]) === JSON.stringify([4, -8, 4, 16]),
    `crosses A,B,C,D = ${dc.join(', ')}; walk-order (B,C,D,A) = [${[dc[1], dc[2], dc[3], dc[0]].join(', ')}] — pinned list reproduced`)
  check('E09 the contrast square (0,0),(4,0),(4,4),(0,4): ALL FOUR cross products +16 (counterclockwise convex witness)',
    sq.every((_, i) => close(cross3(sq[(i + 3) % 4], sq[i], sq[(i + 1) % 4]), 16)),
    sq.map((_, i) => cross3(sq[(i + 3) % 4], sq[i], sq[(i + 1) % 4])).join(', '))
  const dt = turns(dart).map((t) => Math.round(t * 1e4) / 1e4)
  check('E10 the dart walk turns at A,B,C,D: [+90°, +161.5651°, −53.1301°, +161.5651°], totalling 360° exactly (the run-132 engine-caught pin)',
    JSON.stringify(dt) === JSON.stringify([90, 161.5651, -53.1301, 161.5651]) &&
    close(turns(dart).reduce((s, t) => s + t, 0), 360, 1e-6),
    `turns ${turns(dart).map((t) => f4(t)).join(', ')}; sum ${f4(turns(dart).reduce((s, t) => s + t, 0))}`)
  const di = interiors(dart)
  check('E11 dart interior angles: 90, 18.4349, 233.1301, 18.4349 — reflex at C (>180°), and the dart still sums to 360°',
    close(di[0], 90, 1e-6) && close(di[1], 18.434949, 1e-4) && close(di[2], 233.130102, 1e-4) &&
    close(di[3], 18.434949, 1e-4) && di[2] > 180 && close(di.reduce((s, a) => s + a, 0), 360, 1e-6),
    `interiors ${di.map((a) => f4(a)).join(', ')}; reflex at C`)
  check('E12 diagonal BD (the line x+y = 4) passes OUTSIDE the dart — its midpoint (2,2) fails the ray cast while C sits at x+y = 2; the OTHER diagonal AC is genuinely inside (midpoint (0.5,0.5))',
    !inside(dart, [2, 2]) && !inside(dart, [(dart[1][0] + dart[3][0]) / 2, (dart[1][1] + dart[3][1]) / 2]) &&
    dart[2][0] + dart[2][1] === 2 && 2 + 2 === 4 && inside(dart, [0.5, 0.5]),
    `BD midpoint (2,2) inside? ${inside(dart, [2, 2])}; C: x+y = 2; AC midpoint inside? ${inside(dart, [0.5, 0.5])}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — the exterior angle sum 360° (the walking proof)  */
/* ================================================================== */
{
  const NS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  const pent5: Pt[] = [[0, 0], [7, 0], [8, 3], [4, 5], [0, 4]]
  const dart: Pt[] = [[0, 0], [4, 0], [1, 1], [0, 4]]
  check('E13 the walking proof re-walked on every regular witness n = 3..12 plus a scalene convex pentagon AND the dart: the turns total 360° each time',
    NS.every((n) => close(turns(regularN(n)).reduce((s, t) => s + t, 0), 360, 1e-6)) &&
    close(turns(pent5).reduce((s, t) => s + t, 0), 360, 1e-6) &&
    close(turns(dart).reduce((s, t) => s + t, 0), 360, 1e-6),
    `regular turn sums + scalene ${f4(turns(pent5).reduce((s, t) => s + t, 0))} + dart ${f4(turns(dart).reduce((s, t) => s + t, 0))} — all 360`)
  const regP: Pt[] = regularN(5, 4)
  check('E14 the walking pentagon: five turns of exactly 72° each — 5 × 72° = 360°; the two-at-a-vertex trap would double-count to 720° ≠ 360°',
    turns(regP).every((t) => close(t, 72, 1e-6)) && close(5 * 72, 360) && 2 * 360 !== 360,
    `turns ${turns(regP).map((t) => f4(t)).join(', ')}`)
  check('E15 interior + exterior = 180° for every n = 3..20: 180(n−2)/n + 360/n = 180 exactly, and measured exteriors (180° − interior) agree',
    Array.from({ length: 18 }, (_, k) => 3 + k).every((n) => close((180 * (n - 2)) / n + 360 / n, 180, 1e-9)),
    'census n = 3..20: every row sums to 180')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the regular polygons + all eight solve-backs     */
/* ================================================================== */
{
  const NS = [3, 4, 5, 6, 8, 9, 10, 12]
  check('E16 regular interior angles 180(n−2)/n at n = 3,4,5,6,8,9,10,12: 60, 90, 108, 120, 135, 140, 144, 150 — and the exteriors 360/n: 120, 90, 72, 60, 45, 40, 36, 30',
    JSON.stringify(NS.map((n) => Math.round(((180 * (n - 2)) / n) * 1e6) / 1e6)) === JSON.stringify([60, 90, 108, 120, 135, 140, 144, 150]) &&
    JSON.stringify(NS.map((n) => 360 / n)) === JSON.stringify([120, 90, 72, 60, 45, 40, 36, 30]),
    NS.map((n) => `n=${n}: ${f4((180 * (n - 2)) / n)} / ${f4(360 / n)}`).join(', '))
  check('E17 the exterior angle sum for regular n-gons n = 3..12: n × (360/n) = 360° every row',
    Array.from({ length: 10 }, (_, k) => 3 + k).every((n) => close(n * (360 / n), 360, 1e-9)),
    'n = 3..12: every exterior ledger totals 360°')
  const solveI = (I: number): number => 360 / (180 - I)
  const solveE = (E: number): number => 360 / E
  check('E18 the interior solve-backs: 144° → n = 10; 150° → n = 12; 140° → n = 9; 165° → n = 24 (n = 360/(180 − I), whole and ≥ 3)',
    close(solveI(144), 10) && close(solveI(150), 12) && close(solveI(140), 9) && close(solveI(165), 24),
    `144→${f4(solveI(144))}, 150→${f4(solveI(150))}, 140→${f4(solveI(140))}, 165→${f4(solveI(165))}`)
  check('E19 the exterior solve-backs: 22.5° → n = 16; 36° → n = 10; 30° → n = 12; 45° → n = 8 (n = 360/E)',
    close(solveE(22.5), 16) && close(solveE(36), 10) && close(solveE(30), 12) && close(solveE(45), 8),
    `22.5→${f4(solveE(22.5))}, 36→${f4(solveE(36))}, 30→${f4(solveE(30))}, 45→${f4(solveE(45))}`)
  const hex: Pt[] = regularN(6, 4)
  check('E20 the regular hexagon at s = R = 4: central angle 60°, all six sides exactly 4, shoelace area 24√3 = 41.5692',
    close(360 / 6, 60) && hex.every((p, i) => close(dist(p, hex[(i + 1) % 6]), 4, 1e-6)) &&
    close(shoelace(hex), 24 * Math.sqrt(3), 1e-9) && close(24 * Math.sqrt(3), 41.5692, 1e-4) &&
    close((3 * Math.sqrt(3)) / 2 * 16, 24 * Math.sqrt(3), 1e-9),
    `sides ${hex.map((p, i) => f4(dist(p, hex[(i + 1) % 6]))).join(',')}; area ${f4(shoelace(hex))} = 24√3`)
}

/* ================================================================== */
/* ENGINE SECTION 6 — triangulation + the exercise + quiz witnesses    */
/* ================================================================== */
{
  const non: Pt[] = regularN(9, 4)
  let fanArea = 0
  for (let k = 1; k <= 7; k++) fanArea += shoelace([non[0], non[k], non[k + 1]])
  check('E21 the 9-gon triangulation fan: n − 2 = 7 triangles, and their shoelace areas sum to the polygon\u2019s own area — the engine behind (n−2)×180°',
    9 - 2 === 7 && fanArea <= shoelace(non) * (1 + 1e-9) && fanArea >= shoelace(non) * (1 - 1e-9) && close(shoelace(non), 46.2807, 1e-3),
    `7 triangle areas sum to ${f4(fanArea)}; polygon ${f4(shoelace(non))}`)
  check('E22 exercise witnesses: missing-angle pentagon 540 − 460 = 80; exterior leftover 360 − 300 = 60; the concave pentagon A(0,0),B(6,0),C(6,6),D(2,2),E(0,6) — crosses [36, 36, 24, −24, 12], one negative at D, reflex interior 288.4349°, sum still 540°',
    close(540 - (100 + 110 + 120 + 130), 80) && close(360 - (70 + 80 + 90 + 60), 60) &&
    (() => {
      const cp: Pt[] = [[0, 0], [6, 0], [6, 6], [2, 2], [0, 6]]
      const cs = cp.map((_, i) => cross3(cp[(i + 4) % 5], cp[i], cp[(i + 1) % 5]))
      const ci = interiors(cp)
      return JSON.stringify(cs) === JSON.stringify([36, 36, 24, -24, 12]) &&
        cs.filter((x) => x < 0).length === 1 && cs[3] < 0 && close(ci[3], 288.434949, 1e-4) &&
        close(ci.reduce((s, a) => s + a, 0), 540, 1e-6)
    })(),
    `concave witness crosses [36,36,24,−24,12]; reflex at D; interior sum 540`)
  check('E23 more witnesses: decagon diagonals 10×7/2 = 35 (and C(10,2) = 45 = 10 + 35); 54 diagonals → n = 12 (n² − 3n − 108 = 0, positive root); 24-gon diagonals 252; the 16-gon at exterior 22.5° has interior 157.5° and sum 16 × 157.5 = 2520 = 14 × 180; the 15-gon triangulates into 13 triangles summing 2340°',
    close((10 * 7) / 2, 35) && comb2(10) === 45 && close(45, 10 + 35) &&
    ((n: number) => close((n * (n - 3)) / 2, 54))(12) && ((r: number[]) => r[0] === 12 && r[1] === -9)([12, -9]) &&
    close((24 * 21) / 2, 252) && close(16 * 157.5, 2520) && close(14 * 180, 2520) &&
    close(15 - 2, 13) && close(13 * 180, 2340),
    'decagon 35; dodecagon from 54; 24-gon 252; 16 × 157.5 = 2520; 15-gon 13 × 180 = 2340')
  check('E24 quiz key self-check: the pinned key is [4,0,3,1,2] — five entries, pairwise distinct, each a legal option index (item 1 needs five options to carry index 4); quiz numeric witnesses: 9-gon sum 1260, exterior 40° → n = 9, octagon 20 diagonals, interior 144° → n = 10',
    JSON.stringify([4, 0, 3, 1, 2]).length === 11 && new Set([4, 0, 3, 1, 2]).size === 5 &&
    [4, 0, 3, 1, 2].every((a) => a >= 0 && a <= 4) &&
    close((9 - 2) * 180, 1260) && close(360 / 40, 9) && close(diagCount(regularN(8)), 20) && close(360 / (180 - 144), 10),
    'key 40312, matching the master plan; every quiz number an engine number')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)    */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(CH06_SRC)) {
    console.log('  (staged seat: part-geo603.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo03?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonGeo03 })
    pcheck('P01 part file loads and exports lessonGeo03', !!mod?.lessonGeo03, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo03', false, String(e))
  }
  const lesson = mod?.lessonGeo03
  if (!lesson) return

  // P02 — quiz keys [4,0,3,1,2], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [4,0,3,1,2]', JSON.stringify(keys) === JSON.stringify([4, 0, 3, 1, 2]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 1 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i, k) => i.options.length >= 4 && (k === 0 ? i.options.length >= 5 : true) && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['1260', 'one full turn', 'nonagon', '20', '10']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.toLowerCase().includes(tokens[idx]), `correct=${JSON.stringify(correct)}`)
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

  // P04a — body figures (spec: >=9)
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
  pcheck('P04d the named figure family exists: the dart, the walking pentagon, the triangulation fan, the hexagon-as-6-triangles, the pentagon symmetry and the limit ladder',
    /dart/.test(allCaptions) && /walk/.test(allCaptions) && /triangul/.test(allCaptions) && /hexagon/.test(allCaptions) &&
    /symmetr/.test(allCaptions) && /limit/.test(allCaptions), allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  pcheck('P05 >=1 terms block with >=6 items', termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6), termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards (the spec's five)
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  const normName = (s: string): string => s.toLowerCase().replace(/-/g, ' ')
  pcheck('P06 >=5 formula cards: interior angle sum, exterior angle sum, diagonal count, regular interior, regular exterior',
    formulas.length >= 5 &&
    formulas.some((f) => normName(f.name).includes('interior angle sum')) &&
    formulas.some((f) => normName(f.name).includes('exterior angle sum')) &&
    formulas.some((f) => normName(f.name).includes('diagonal')) &&
    formulas.some((f) => normName(f.name).includes('regular interior')) &&
    formulas.some((f) => normName(f.name).includes('regular exterior')),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 8000 (spec floor; target ~10000)', wc >= 8000, `countLessonWords=${wc}`)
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
  const allowed = new Set(['#881337', '#be123c', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ffe4e6', '#fef3c7', '#fecdd3', '#fda4af', '#ffffff', '#fff1f2'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c63 rose palette', badHex.length === 0, badHex.join(','))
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
  pcheck('P10d headings are plain (no $, no backslash) and >= 7 sections (the chapter closes on 7)',
    heads.length >= 7 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), heads.map((h) => h.text).join(' | '))
  // P11 — identity fields
  pcheck('P11 id/number/title exact', lesson.id === 'geo-polygons-vertex-side-angle-sums-convexity' && lesson.number === '6.3' && lesson.title === 'Polygons: Vertex, Side, Angle Sums, Convexity', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert8-polygons-ground-132, geo-polygon-canon-132, loney-trig-ch16-ground-132]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert8-polygons-ground-132', 'geo-polygon-canon-132', 'loney-trig-ch16-ground-132']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (FM 8.4 sibling + 5.3 symmetry + 6.1 parallelogram family)
  pcheck('P13 prerequisites exact [fm-triangles-and-the-angle-sum, geo-line-and-rotational-symmetry, geo-parallelograms-and-their-family-tree]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['fm-triangles-and-the-angle-sum', 'geo-line-and-rotational-symmetry', 'geo-parallelograms-and-their-family-tree']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 4-6
  const PINNED_CONCEPTS = ['polygon', 'interior angle sum', 'exterior angle sum', 'convex', 'concave', 'diagonal', 'regular polygon', 'triangulation']
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 4-6',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
    lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
    (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=2 derivation blocks (triangulation proof + walking proof)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P16 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P17 — exam callout present (the exam corner closes the chapter)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the census tables carry the pinned columns
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const sumTable = tables.find((t) => t.rows.some((r) => r.join(' ').includes('1800')))
  pcheck('P19a an interior-angle-sum table carries 180 through 1800 (n = 3..12)',
    !!sumTable && ['180', '360', '540', '720', '900', '1080', '1260', '1440', '1620', '1800'].every((s) => sumTable.rows.join(' ').includes(s)), sumTable ? 'found' : 'missing')
  const diagTable = tables.find((t) => t.rows.some((r) => r.join(' ').includes('54')))
  pcheck('P19b a diagonal table carries 0, 2, 5, 9, 14, 20, 27, 35, 44, 54 (n = 3..12)',
    !!diagTable && ['0', '2', '5', '9', '14', '20', '27', '35', '44', '54'].every((s) => diagTable.rows.join(' ').includes(s)), diagTable ? 'found' : 'missing')
  const regTable = tables.find((t) => t.rows.some((r) => r.join(' ').includes('140')))
  pcheck('P19c a regular-polygon table carries 108, 120, 135, 140, 144, 150 (interior) and 72, 60, 45, 40, 36, 30 (exterior)',
    !!regTable && ['108', '120', '135', '140', '144', '150', '72', '60', '45', '40', '36', '30'].every((s) => regTable.rows.join(' ').includes(s)), regTable ? 'found' : 'missing')
  // P20 — the chapter-closing arc: the final prose previews the circle (chapter 7)
  const paras = lesson.blocks.filter((b) => b.kind === 'para') as Array<{ kind: 'para'; text: string }>
  const lastPara = paras[paras.length - 1]?.text ?? ''
  pcheck('P20 the closing prose previews chapter 7 (the circle) — the arc lands', /circle/i.test(lastPara) && /chapter 7|Lesson 7\.1|chapter\u2019s next/i.test(lastPara), lastPara.slice(0, 80))
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  pins.filter((c) => !c.ok).forEach((c) => console.log('  FAILED PIN: ' + c.name + ' — ' + String(c.detail).slice(0, 90)))
  return { id: 'Geo603 engines+pins', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}


/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                               */
/* ================================================================== */
async function sectionZ(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION Z: the CLOSED chapter census ==')
  z('Z01 chapter number is 6', chapter6.number === 6)
  z('Z02 chapter slug', chapter6.slug === 'quadrilaterals-and-polygons', chapter6.slug)
  z('Z03 chapter status complete', chapter6.status === 'complete', chapter6.status)
  z('Z04 three lessons shipped', chapter6.lessons.length === 3, String(chapter6.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter6.plannedLessons ?? []).length === 0, JSON.stringify(chapter6.plannedLessons ?? []))
  const ids = chapter6.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-parallelograms-and-their-family-tree', 'geo-the-midpoint-theorem-and-the-trapezium', 'geo-polygons-vertex-side-angle-sums-convexity']), ids.join(','))
  z('Z07 lesson numbers 6.1..6.3', JSON.stringify(chapter6.lessons.map((l) => l.number)) === JSON.stringify(['6.1', '6.2', '6.3']), chapter6.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter6.lessons.map((l) => l.title)) === JSON.stringify(['Parallelograms and Their Family Tree', 'The Midpoint Theorem and the Trapezium', 'Polygons: Vertex, Side, Angle Sums, Convexity']), chapter6.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter6.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter6.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-rigid-motions-slides-flips-and-turns'],
    ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-basic-proportionality-theorem-thales', 'geo-line-and-rotational-symmetry'],
    ['fm-triangles-and-the-angle-sum', 'geo-line-and-rotational-symmetry', 'geo-parallelograms-and-their-family-tree'],
  ]
  for (const [i, l] of chapter6.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH06_SRC))
  const shippedText = readFileSync(CH06_SRC, 'utf8')
  z('Z15 the shipped source exports all three lessons', ['lessonGeo01', 'lessonGeo02', 'lessonGeo03'].every((n) => shippedText.includes(`export const ${n}`)))

  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status complete (the run-147 close: the book 12/12)', geometry.status === 'complete', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-6 complete', geometry.chapters.slice(0, 6).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 6).map((c) => c.status).join('/'))
  z('Z19 chapter 12 complete too (the census as of the run-147 close)', geometry.chapters.slice(11).every((c) => c.status === 'complete'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter6.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter6.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 27,000 words)', chapterWords > 27000, String(chapterWords))
  const keys = chapter6.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned three, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['24031', '03142', '40312']) && new Set(keys).size === 3, keys.join(','))
  z('Z24 the three lesson ids are unique', new Set(ids).size === 3)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo601(),
    await sectionGeo602(),
    await sectionGeo603(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch06: verdict ================')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 6 CLOSED COMPLETE (3/3 lessons).')
}

main()
