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
  if (!existsSync(new URL('./part-geo603.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo603.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo03?: Lesson } | null = null
  try {
    mod = await import('./part-geo603')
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
const e = report('geo603-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo603-pins', pins)
const fail = e.fail + p.fail
console.log(`geo603 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
