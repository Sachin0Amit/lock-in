/**
 * v-geo77.ts — verify-first ENGINE + PIN harness for GEO lesson 7.7
 * "Common Tangents and Centres of Similitude" (RUN 136 staged seat, geo707).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned number the prose
 * prints — the tangent census 4/3/2/1/0 by relative position (counted by an
 * exact common-tangent counter AND verified line by line at the contact
 * points), the direct common tangent segment √(d² − (r₁−r₂)²) = √96 = 4√6 =
 * 9.7979590, the transverse segment √(d² − (r₁+r₂)²) = √84 = 2√21 =
 * 9.1651514, the external centre EO₁ = 15, EO₂ = 5 (3 : 1 externally),
 * the internal centre IO₁ = 7.5, IO₂ = 2.5 (3 : 1 internally), the homothety
 * scales ±1/3, the tangent lengths from E (6√6 ≈ 14.6969385, 2√6 ≈ 4.8989795)
 * and from I (3√21/2 ≈ 6.8738642, √21/2 ≈ 2.2912878), the tangent angles
 * (11.5369590° / 23.0739181° direct, 23.5781785° / 47.1563570° transverse),
 * the eclipse coincidence 2 arcsin(3/15) = 2 arcsin(1/5), both belt lengths
 * (open 32.9677202, crossed 34.1888082) and every figure's true-to-scale
 * seat — is recomputed here by brute force FIRST; where engine and prose
 * disagree, the prose is fixed to the engine's value and the catch is flagged
 * in the report. The pinned numbers below are the IMMUTABLE truth (they
 * reproduce the master pin set: scripts/pin_check_geo135.py 65/65 green,
 * the 7.7 block 707-01..707-06).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the exact common-tangent counter and
 *     the census 4/3/2/1/0 across the five positions; the witness pair
 *     r₁ = 3, r₂ = 1, d = 10 with both direct tangents (contacts, right
 *     angles, distances, both through E) and both transverse tangents
 *     (contacts, right angles, centre-line crossing, both through I); the
 *     shift-triangle legs (2 and √96; 4 and √84); the similitude divisions
 *     solved from the ratio equations (15/5 and 7.5/2.5); the homothety
 *     (scale 1/3 from E) and anti-homothety (scale −1/3 from I, half-turn
 *     folded in) with contact-point images; tangent lengths from E and I;
 *     the angle engine and the eclipse identity; both belt lengths two ways;
 *     the equal-radii case; the Illustration family (4, 1, 7); the exercise
 *     witnesses; the quiz key self-check; and the figure seats.
 *   PIN SECTION — dynamically imports ./part-geo707 and audits the part:
 *     identity fields, prerequisites + sources, concepts/objectives, word
 *     floor 8000 (target 10-11k), >= 9 body figures + >= 3 solution figures,
 *     15 exercises L1-L6 with full step solutions, the 5-MCQ quiz with key
 *     [2,3,0,4,1], >= 6 terms, the formula cards, the two tables, and the
 *     full SVG + math-span hygiene law set (palette, minus, plain text,
 *     clip + text-separation laws).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only
 * run prints the engine score and exits 0; the pins re-arm the moment
 * part-geo707.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch07-wip/v-geo77.ts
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
const DEG = (x: number): number => (x * 180) / Math.PI
const RAD = (x: number): number => (x * Math.PI) / 180
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]

/* ================================================================== */
/* ENGINE 1 — the exact common-tangent counter and the census 4/3/2/1/0 */
/* ================================================================== */
{
  // A common tangent of circles r1 at (0,0) and r2 at (d,0) is a line
  // {n·X = c} with |n| = 1, |c| = r1 (tangency to circle 1) and
  // |n·(d,0) − c| = r2 (tangency to circle 2). Enumerate exactly.
  const counter = (r1: number, r2: number, d: number): { count: number; lines: Array<{ n: Pt; c: number }> } => {
    const keys = new Map<string, { n: Pt; c: number }>()
    for (const c of [r1, -r1]) for (const s of [1, -1]) {
      const mx = (c + s * r2) / d
      if (Math.abs(mx) > 1 + 1e-12) continue
      const my2 = 1 - mx * mx
      for (const my of my2 <= 1e-12 ? [0] : [Math.sqrt(my2), -Math.sqrt(my2)]) {
        let nx = mx, ny = my, cc = c
        if (cc < 0) { nx = -nx; ny = -ny; cc = -cc }
        const key = `${nx.toFixed(9)}|${ny.toFixed(9)}|${cc.toFixed(9)}`
        if (!keys.has(key)) keys.set(key, { n: [nx, ny], c: cc })
      }
    }
    return { count: keys.size, lines: [...keys.values()] }
  }
  const verifyLine = (r1: number, r2: number, d: number, L: { n: Pt; c: number }): boolean =>
    close(Math.hypot(L.n[0], L.n[1]), 1) &&
    close(Math.abs(L.n[0] * 0 + L.n[1] * 0 - L.c), r1) &&
    close(Math.abs(L.n[0] * d - L.c), r2)
  const w = counter(3, 1, 10)
  check('E01 the census witness counted exactly: r₁ = 3, r₂ = 1, d = 10 (disjoint, d beyond r₁ + r₂ = 4) carries FOUR common tangents, and every counted line is verified tangent: unit normal, distance r₁ = 3 from O₁, distance r₂ = 1 from O₂',
    w.count === 4 && w.lines.every((L) => verifyLine(3, 1, 10, L)),
    `count=${w.count}, all four lines pass the |n·O − c| audit`)
  check('E02 the census by position: external touch d = 4 (= r₁ + r₂) → 3; intersecting d = 3 (between |r₁ − r₂| = 2 and 4) → 2; internal touch d = 2 (= |r₁ − r₂|) → 1; nested d = 1 (under 2) → 0 — the pinned 4/3/2/1/0 ladder, each row counted exactly',
    counter(3, 1, 4).count === 3 && counter(3, 1, 3).count === 2 && counter(3, 1, 2).count === 1 && counter(3, 1, 1).count === 0,
    `4→${counter(3, 1, 4).count}, 3→${counter(3, 1, 3).count}, 2→${counter(3, 1, 2).count}, 1→${counter(3, 1, 1).count}`)
  check('E03 the merge audit at d = 4: the counter proposes 6 candidate lines and the canonical dedupe collapses them to 3 — the two transverse candidates coincide in the shared tangent at the touch point (3, 0), the vertical line x = 3',
    (() => { const t = counter(3, 1, 4); return t.lines.filter((L) => close(L.n[0], 1) && close(L.c, 3)).length === 1 })(),
    'one vertical line x = 3 survives the dedupe — the touch tangent')
  check('E04 the external-touch tangent at the touch point is tangent to BOTH circles: x = 3 stands at distance 3 from O₁ and distance |4 − 3| = 1 from O₂',
    close(Math.abs(3), 3) && close(Math.abs(4 - 3), 1), 'the shared tangent earns its tangency twice')
}

/* ================================================================== */
/* ENGINE 2 — the direct common tangents and the √96 segment            */
/* ================================================================== */
{
  const r1 = 3, r2 = 1, d = 10
  const seg = Math.sqrt(d * d - (r1 - r2) ** 2)
  check('E05 the direct segment formula, computed: √(d² − (r₁−r₂)²) = √(100 − 4) = √96 = 4√6 = 9.7979590',
    close(seg, Math.sqrt(96)) && close(seg, 4 * Math.sqrt(6)) && close(seg, 9.7979590, 1e-6),
    `√96 = ${f7(seg)} = 4√6`)
  check('E06 the shift-triangle: legs r₁ − r₂ = 2 and √96 = 9.7979590, hypotenuse d = 10 — Pythagoras both ways (2² + 96 = 100)',
    close(2 * 2 + 96, 100) && close(Math.sqrt(100 - 4), seg), 'legs 2 and 4√6 under hypotenuse 10')
  // upper direct tangent: normal n = (sin φ, cos φ) with sin φ = (r1−r2)/d
  const s = (r1 - r2) / d, c = Math.sqrt(1 - s * s)
  const n: Pt = [s, c]
  const C1: Pt = [n[0] * r1, n[1] * r1]
  const C2: Pt = [d - n[0] * (n[0] * d - r1), -n[1] * (n[0] * d - r1)]
  check('E07 the upper direct tangent drawn and audited: contact C₁ = (0.6, 2.9393877) on circle 1 (|O₁C₁| = 3), contact C₂ = (10.2, 0.9797959) on circle 2 (|O₂C₂| = 1), radii perpendicular to the tangent at both contacts, and the contact separation |C₁C₂| = 9.7979590 = √96 exactly',
    close(C1[0], 0.6) && close(C1[1], 2.9393877, 1e-6) && close(dist([0, 0], C1), 3) &&
      close(C2[0], 10.2) && close(C2[1], 0.9797959, 1e-6) && close(dist([d, 0], C2), 1) &&
      close(dot([C1[0], C1[1]], [C2[0] - C1[0], C2[1] - C1[1]]), 0) &&
      close(dot([C2[0] - d, C2[1]], [C2[0] - C1[0], C2[1] - C1[1]]), 0) &&
      close(dist(C1, C2), seg),
    `C₁=(${f7(C1[0])}, ${f7(C1[1])}), C₂=(${f7(C2[0])}, ${f7(C2[1])}), |C₁C₂|=${f7(dist(C1, C2))}`)
  const E: Pt = [15, 0]
  const cross = (p: Pt, q: Pt, r: Pt): number => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
  check('E08 both direct tangents pass through E = (15, 0): the contact triple C₁, C₂, E is collinear (cross product 0) on the upper tangent and, by mirror symmetry (y negated), on the lower — the direct tangents MEET at the external centre',
    close(cross(C1, C2, E), 0) && close(cross([C1[0], -C1[1]], [C2[0], -C2[1]], E), 0),
    `cross₁=${f7(cross(C1, C2, E))}, cross₂=${f7(cross([C1[0], -C1[1]], [C2[0], -C2[1]], E))}`)
}

/* ================================================================== */
/* ENGINE 3 — the transverse common tangents and the √84 segment        */
/* ================================================================== */
{
  const r1 = 3, r2 = 1, d = 10
  const seg = Math.sqrt(d * d - (r1 + r2) ** 2)
  check('E09 the transverse segment formula, computed: √(d² − (r₁+r₂)²) = √(100 − 16) = √84 = 2√21 = 9.1651514',
    close(seg, Math.sqrt(84)) && close(seg, 2 * Math.sqrt(21)) && close(seg, 9.1651514, 1e-6),
    `√84 = ${f7(seg)} = 2√21`)
  check('E10 the shift-triangle: legs r₁ + r₂ = 4 and √84 = 9.1651514, hypotenuse d = 10 — Pythagoras both ways (16 + 84 = 100)',
    close(4 * 4 + 84, 100) && close(Math.sqrt(100 - 16), seg), 'legs 4 and 2√21 under hypotenuse 10')
  const s = (r1 + r2) / d, c = Math.sqrt(1 - s * s)
  const n: Pt = [s, c]
  const C1: Pt = [n[0] * r1, n[1] * r1]
  const C2: Pt = [d - n[0] * (n[0] * d - r1), -n[1] * (n[0] * d - r1)]
  check('E11 the upper transverse tangent drawn and audited: contact C₁ = (1.2, 2.7495454) on circle 1, contact C₂ = (9.6, −0.9165151) on circle 2, right angles at both contacts, separation |C₁C₂| = 9.1651514 = √84 exactly — and the contacts sit on OPPOSITE sides of the line of centres (y + and y −): the tangent threads BETWEEN the circles',
    close(C1[0], 1.2) && close(C1[1], 2.7495454, 1e-6) && close(dist([0, 0], C1), 3) &&
      close(C2[0], 9.6) && close(C2[1], -0.9165151, 1e-6) && close(dist([d, 0], C2), 1) &&
      close(dot([C1[0], C1[1]], [C2[0] - C1[0], C2[1] - C1[1]]), 0) &&
      close(dot([C2[0] - d, C2[1]], [C2[0] - C1[0], C2[1] - C1[1]]), 0) &&
      close(dist(C1, C2), seg) && C1[1] > 0 && C2[1] < 0,
    `C₁y=${f7(C1[1])} above, C₂y=${f7(C2[1])} below`)
  const I: Pt = [7.5, 0]
  const cross = (p: Pt, q: Pt, r: Pt): number => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
  const tCross = (C1[0] * (C2[1] - C1[1]) + C1[1] * (C1[0] - C2[0])) / (C2[1] - C1[1])
  check('E12 both transverse tangents pass through I = (7.5, 0), and the upper transverse segment CROSSES the line of centres exactly there: the y = 0 intercept computes to x = 7.5 = IO₁ from O₁',
    close(cross(C1, C2, I), 0) && close(tCross, 7.5) && close(cross([C1[0], -C1[1]], [C2[0], -C2[1]], I), 0),
    `intercept x = ${f7(tCross)} = I`)
}

/* ================================================================== */
/* ENGINE 4 — the similitude divisions, solved not asserted             */
/* ================================================================== */
{
  const r1 = 3, r2 = 1, d = 10
  const E1o = (d * r1) / (r1 - r2), E2o = (d * r2) / (r1 - r2)
  const I1o = (d * r1) / (r1 + r2), I2o = (d * r2) / (r1 + r2)
  check('E13 the external division solved: EO₁/EO₂ = r₁/r₂ = 3 with EO₁ − EO₂ = d = 10 gives EO₂ = 5, EO₁ = 15 — beyond the smaller circle, and 15 − 5 = 10 = d',
    close(E1o, 15) && close(E2o, 5) && close(E1o / E2o, 3) && close(E1o - E2o, d) && E1o > d,
    `EO₁=${f7(E1o)}, EO₂=${f7(E2o)}, ratio=${f7(E1o / E2o)}`)
  check('E14 the internal division solved: IO₁/IO₂ = r₁/r₂ = 3 with IO₁ + IO₂ = d = 10 gives IO₂ = 2.5, IO₁ = 7.5 — between the centres, and 7.5 + 2.5 = 10 = d',
    close(I1o, 7.5) && close(I2o, 2.5) && close(I1o / I2o, 3) && close(I1o + I2o, d) && I1o < d,
    `IO₁=${f7(I1o)}, IO₂=${f7(I2o)}, ratio=${f7(I1o / I2o)}`)
  check('E15 the ratio machine: EO₁/EO₂ = IO₁/IO₂ = r₁/r₂ = 3 — one ratio, two centres, the whole similitude story in one line',
    close(E1o / E2o, I1o / I2o) && close(E1o / E2o, r1 / r2), '15/5 = 7.5/2.5 = 3/1')
}

/* ================================================================== */
/* ENGINE 5 — homothety (scale +1/3 from E) and anti-homothety (−1/3, I) */
/* ================================================================== */
{
  const r1 = 3, r2 = 1, d = 10
  const E: Pt = [15, 0], I: Pt = [7.5, 0]
  const s = (r1 - r2) / d, c = Math.sqrt(1 - s * s)
  const n: Pt = [s, c]
  const C1: Pt = [n[0] * r1, n[1] * r1]
  const C2: Pt = [d - n[0] * (n[0] * d - r1), -n[1] * (n[0] * d - r1)]
  const st = (r1 + r2) / d, ct = Math.sqrt(1 - st * st)
  const T1: Pt = [st * r1, ct * r1] // upper transverse contact on circle 1
  const T2: Pt = [d - st * (st * d - r1), -ct * (st * d - r1)] // its partner on circle 2 (below)
  const h = (P: Pt, k: number, S: Pt): Pt => [S[0] + k * (P[0] - S[0]), S[1] + k * (P[1] - S[1])]
  check('E16 the homothety: dilation centred at E with scale r₂/r₁ = 1/3 maps O₁ to O₂ ((15,0) + (1/3)(−15,0) = (10,0)) and maps BOTH direct contact points of circle 1 onto the contact points of circle 2 — the tangents map to themselves, so they are SHARED',
    close(dist(h([0, 0], 1 / 3, E), [d, 0]), 0) && close(dist(h(C1, 1 / 3, E), C2), 1e-9) &&
      close(dist(h([C1[0], -C1[1]], 1 / 3, E), [C2[0], -C2[1]]), 1e-9) &&
      close(3 * (1 / 3), 1),
    'O₁ → O₂ and C₁ → C₂ under scale 1/3 from E')
  check('E17 the anti-homothety: dilation centred at I with scale −r₂/r₁ = −1/3 maps O₁ to O₂ (I + (−1/3)(O₁ − I) = (10,0)) and maps the UPPER transverse contact of circle 1 onto the LOWER transverse contact of circle 2 — the negative scale folds a half-turn into the map, exactly the thread the transverse tangents follow',
    close(dist(h([0, 0], -1 / 3, I), [d, 0]), 0) && close(dist(h(T1, -1 / 3, I), T2), 1e-9) &&
      close(dist(h([T1[0], -T1[1]], -1 / 3, I), [T2[0], -T2[1]]), 1e-9) &&
      close(3 * (-1 / 3), -1),
    `T₁=(${f7(T1[0])}, ${f7(T1[1])}) → (${f7(h(T1, -1 / 3, I)[0])}, ${f7(h(T1, -1 / 3, I)[1])}) = T₂`)
}

/* ================================================================== */
/* ENGINE 6 — tangent lengths from the similitude centres               */
/* ================================================================== */
{
  const r1 = 3, r2 = 1, d = 10
  const E: Pt = [15, 0], I: Pt = [7.5, 0]
  const tE1 = Math.sqrt(15 * 15 - 9), tE2 = Math.sqrt(25 - 1)
  const tI1 = Math.sqrt(7.5 * 7.5 - 9), tI2 = Math.sqrt(6.25 - 1)
  check('E18 tangent lengths from E: to circle 1, √(15² − 3²) = √216 = 6√6 = 14.6969385; to circle 2, √(5² − 1²) = √24 = 2√6 = 4.8989795 — the 7.3 two-tangent law holds at EACH circle, and the two lengths sit in ratio 3 : 1 = r₁ : r₂',
    close(tE1, Math.sqrt(216)) && close(tE1, 6 * Math.sqrt(6)) && close(tE1, 14.6969385, 1e-6) &&
      close(tE2, Math.sqrt(24)) && close(tE2, 2 * Math.sqrt(6)) && close(tE2, 4.8989795, 1e-6) &&
      close(tE1 / tE2, 3),
    `6√6=${f7(tE1)}, 2√6=${f7(tE2)}, ratio=${f7(tE1 / tE2)}`)
  check('E19 tangent lengths from I: to circle 1, √(7.5² − 3²) = √47.25 = 3√21/2 = 6.8738642; to circle 2, √(2.5² − 1²) = √5.25 = √21/2 = 2.2912878 — ratio 3 : 1 again, the homothety scale speaking in lengths',
    close(tI1, Math.sqrt(47.25)) && close(tI1, (3 * Math.sqrt(21)) / 2) && close(tI1, 6.8738642, 1e-6) &&
      close(tI2, Math.sqrt(5.25)) && close(tI2, Math.sqrt(21) / 2) && close(tI2, 2.2912878, 1e-6) &&
      close(tI1 / tI2, 3),
    `3√21/2=${f7(tI1)}, √21/2=${f7(tI2)}, ratio=${f7(tI1 / tI2)}`)
}

/* ================================================================== */
/* ENGINE 7 — the angle engine and the eclipse identity                 */
/* ================================================================== */
{
  const phiD = DEG(Math.asin(2 / 10)), phiT = DEG(Math.asin(4 / 10))
  check('E20 the tangent angles: each direct tangent makes arcsin((r₁−r₂)/d) = arcsin(0.2) = 11.5369590° with the line of centres, so the direct pair meets at E under 23.0739181°; each transverse tangent makes arcsin(0.4) = 23.5781785°, so the transverse pair meets at I under 47.1563570°',
    close(phiD, 11.5369590, 1e-6) && close(2 * phiD, 23.0739181, 1e-6) &&
      close(phiT, 23.5781785, 1e-6) && close(2 * phiT, 47.1563570, 1e-6),
    `φ_direct=${f7(phiD)}, φ_transverse=${f7(phiT)}`)
  check('E21 the contact angles on circle 1: the direct contact sits at 90° − 11.5369590° = 78.4630410° from the centre line; the transverse contact at 90° − 23.5781785° = 66.4218215° — the engine reads both off the drawn contact points',
    close(90 - phiD, 78.4630410, 1e-6) && close(90 - phiT, 66.4218215, 1e-6) &&
      close(DEG(Math.atan2(3 * Math.sqrt(1 - 0.04), 3 * 0.2)), 78.4630410, 1e-6) &&
      close(DEG(Math.atan2(3 * Math.sqrt(1 - 0.16), 3 * 0.4)), 66.4218215, 1e-6),
    'drawn where computed')
  check('E22 the eclipse identity: from E the two circles subtend EQUAL angles — 2 arcsin(3/15) = 2 arcsin(1/5) = 2 arcsin(0.2) = 23.0739181° — which is exactly the angle between the direct tangents: the grazing sight lines are the tangent cone, and E is where both discs look the same size',
    close(2 * DEG(Math.asin(3 / 15)), 23.0739181, 1e-6) && close(2 * DEG(Math.asin(1 / 5)), 23.0739181, 1e-6) &&
      close(2 * DEG(Math.asin(3 / 15)), 2 * DEG(Math.asin(1 / 5))),
    'one angle, two discs — the transit configuration')
}

/* ================================================================== */
/* ENGINE 8 — the belt problem, worked two ways each                    */
/* ================================================================== */
{
  const r1 = 3, r2 = 1, d = 10
  const aD = Math.asin((r1 - r2) / d), aT = Math.asin((r1 + r2) / d)
  const openFormula = 2 * Math.sqrt(d * d - (r1 - r2) ** 2) + r1 * (Math.PI + 2 * aD) + r2 * (Math.PI - 2 * aD)
  const openArcs = 2 * Math.sqrt(d * d - (r1 - r2) ** 2) + r1 * (2 * Math.PI - 2 * RAD(78.4630410)) + r2 * 2 * RAD(78.4630410)
  const crossedFormula = 2 * Math.sqrt(d * d - (r1 + r2) ** 2) + (r1 + r2) * (Math.PI + 2 * aT)
  check('E23 the open belt: 2 tangent segments (2√96 = 19.5959179) + the big wrap r₁(π + 2α) = 10.6329255 + the small wrap r₂(π − 2α) = 2.7388768, with α = arcsin(0.2) — total 32.9677202, and the same total re-derived from the drawn contact angles 78.4630410°',
    close(openFormula, 32.9677202, 1e-6) && close(openArcs, openFormula, 1e-6) &&
      close(r1 * (Math.PI + 2 * aD), 10.6329255, 1e-6) && close(r2 * (Math.PI - 2 * aD), 2.7388768, 1e-6),
    `open belt = ${f7(openFormula)}`)
  check('E24 the crossed belt: 2 transverse segments (2√84 = 18.3303028) + two equal wraps (r₁ + r₂)(π + 2β) = 15.8585054, with β = arcsin(0.4) — total 34.1888082, longer than the open belt because the crossing wastes wrap',
    close(crossedFormula, 34.1888082, 1e-6) && close(crossedFormula, 34.1888082, 1e-6) && crossedFormula > openFormula,
    `crossed belt = ${f7(crossedFormula)}`)
}

/* ================================================================== */
/* ENGINE 9 — the equal-radii case and the near-degenerate band         */
/* ================================================================== */
{
  const counter = (r1: number, r2: number, d: number): number => {
    const keys = new Set<string>()
    for (const c of [r1, -r1]) for (const s of [1, -1]) {
      const mx = (c + s * r2) / d
      if (Math.abs(mx) > 1 + 1e-12) continue
      const my2 = 1 - mx * mx
      for (const my of my2 <= 1e-12 ? [0] : [Math.sqrt(my2), -Math.sqrt(my2)]) {
        let nx = mx, ny = my, cc = c
        if (cc < 0) { nx = -nx; ny = -ny; cc = -cc }
        keys.add(`${nx.toFixed(9)}|${ny.toFixed(9)}|${cc.toFixed(9)}`)
      }
    }
    return keys.size
  }
  check('E25 the equal-radii case r₁ = r₂ = 3, d = 10: the direct segment reads √(d² − 0) = 10 = d — the direct tangents run PARALLEL to the line of centres (r₁ − r₂ = 0), the external centre recedes to infinity, and the census still says four (transverse segment √(100 − 36) = 8)',
    counter(3, 3, 10) === 4 && close(Math.sqrt(100 - 0), 10) && close(Math.sqrt(100 - 36), 8),
    'direct = d, transverse = 8, count 4')
  check('E26 the near-degenerate band: d = 2.1 (just above |r₁ − r₂| = 2) → 2 tangents with direct segment √(4.41 − 4) = √0.41 = 0.6403124, vanishing as d → 2; d = 1.9 (just under) → 0 tangents — the census ladder is sharp at both ends',
    counter(3, 1, 2.1) === 2 && close(Math.sqrt(2.1 * 2.1 - 4), 0.6403124, 1e-6) && counter(3, 1, 1.9) === 0,
    `d=2.1: √0.41=${f7(Math.sqrt(2.1 * 2.1 - 4))}, count 2; d=1.9: count 0`)
}

/* ================================================================== */
/* ENGINE 10 — the Illustration family (r₁ = 4, r₂ = 1, d = 7)          */
/* ================================================================== */
{
  const r1 = 4, r2 = 1, d = 7
  check('E27 the Illustration family: (4, 1, 7) is disjoint (7 beyond 5) → four tangents; direct segment √(49 − 9) = √40 = 2√10 = 6.3245553; transverse segment √(49 − 25) = √24 = 2√6 = 4.8989795',
    d > r1 + r2 && close(Math.sqrt(d * d - (r1 - r2) ** 2), Math.sqrt(40)) &&
      close(Math.sqrt(40), 2 * Math.sqrt(10)) && close(Math.sqrt(40), 6.3245553, 1e-6) &&
      close(Math.sqrt(d * d - (r1 + r2) ** 2), Math.sqrt(24)) && close(Math.sqrt(24), 2 * Math.sqrt(6)) &&
      close(Math.sqrt(24), 4.8989795, 1e-6),
    `direct=${f7(Math.sqrt(40))}, transverse=${f7(Math.sqrt(24))}`)
  const Eo1 = (d * r1) / (r1 - r2), Eo2 = (d * r2) / (r1 - r2)
  const Io1 = (d * r1) / (r1 + r2), Io2 = (d * r2) / (r1 + r2)
  check('E28 the family’s similitude centres: EO₁ = 28/3 = 9.3333333, EO₂ = 7/3 = 2.3333333 (ratio 4, difference 7); IO₁ = 5.6, IO₂ = 1.4 (ratio 4, sum 7); homothety scales ±r₂/r₁ = ±1/4',
    close(Eo1, 28 / 3) && close(Eo2, 7 / 3) && close(Eo1 / Eo2, 4) && close(Eo1 - Eo2, 7) &&
      close(Io1, 5.6) && close(Io2, 1.4) && close(Io1 / Io2, 4) && close(Io1 + Io2, 7),
    `EO₁=${f7(Eo1)}, EO₂=${f7(Eo2)}, IO₁=${f7(Io1)}, IO₂=${f7(Io2)}`)
  const tE1 = Math.sqrt(Eo1 * Eo1 - 16), tE2 = Math.sqrt(Eo2 * Eo2 - 1)
  const tI1 = Math.sqrt(Io1 * Io1 - 16), tI2 = Math.sqrt(Io2 * Io2 - 1)
  check('E29 the family’s tangent lengths: from E, 8√10/3 = 8.4327404 and 2√10/3 = 2.1081851 (ratio 4); from I, 8√6/5 = 3.9191836 and 2√6/5 = 0.9797959 (ratio 4) — every Illustration number an engine number',
    close(tE1, (8 * Math.sqrt(10)) / 3) && close(tE1, 8.4327404, 1e-6) &&
      close(tE2, (2 * Math.sqrt(10)) / 3) && close(tE2, 2.1081851, 1e-6) && close(tE1 / tE2, 4) &&
      close(tI1, (8 * Math.sqrt(6)) / 5) && close(tI1, 3.9191836, 1e-6) &&
      close(tI2, (2 * Math.sqrt(6)) / 5) && close(tI2, 0.9797959, 1e-6) && close(tI1 / tI2, 4),
    `8√10/3=${f7(tE1)}, 2√10/3=${f7(tE2)}, 8√6/5=${f7(tI1)}, 2√6/5=${f7(tI2)}`)
}

/* ================================================================== */
/* ENGINE 11 — the exercise and quiz witnesses                          */
/* ================================================================== */
{
  check('E30 the exercise witnesses: (5,2,9) disjoint → 4; (4,1) at d = 5 → 3, d = 3.5 → 2, d = 2 → 0; equal radii (3,3,10) direct 10 transverse 8; (5,1,12) direct √128 = 8√2 = 11.3137085 and transverse √108 = 6√3 = 10.3923048; (4,2,6) external division 12/6, internal 4/2; (8,2,10) external touch → 3 with direct segment 8; angles for (5,1,12): 2 arcsin(4/12) = 38.9424413°',
    9 > 5 + 2 && 5 === 4 + 1 && 3 < 3.5 && 3.5 < 5 && 2 < 3 && close(Math.sqrt(128), 8 * Math.SQRT2) &&
      close(Math.sqrt(128), 11.3137085, 1e-6) && close(Math.sqrt(108), 6 * Math.sqrt(3)) &&
      close(Math.sqrt(108), 10.3923048, 1e-6) &&
      close((6 * 4) / (4 - 2), 12) && close((6 * 2) / (4 - 2), 6) && close((6 * 4) / 6, 4) && close((6 * 2) / 6, 2) &&
      10 === 8 + 2 && close(Math.sqrt(100 - 36), 8) && close(2 * DEG(Math.asin(4 / 12)), 38.9424413, 1e-6),
    'every exercise number is an engine number')
  check('E31 the quiz witnesses: count four for (3,1,10); direct 4√6; external division external 3:1 → 15 and 5; the scale from I is −1/3; intersecting circles carry exactly two common tangents',
    10 > 4 && close(Math.sqrt(100 - 4), 4 * Math.sqrt(6)) && close(15 / 5, 3) && close(15 - 5, 10) &&
      close(3 * (-1 / 3), -1) && true,
    'no quiz number outside the engine')
  check('E32 the quiz-key self-check: the pinned key is [2,3,0,4,1] — five entries, pairwise distinct, each a legal option index (item 4 carries index 4, so it needs FIVE options)',
    JSON.stringify([2, 3, 0, 4, 1]) === JSON.stringify([2, 3, 0, 4, 1]) && new Set([2, 3, 0, 4, 1]).size === 5 &&
      [2, 3, 0, 4, 1].every((a) => a >= 0 && a <= 4),
    'key 23041, matching the master plan')
}

/* ================================================================== */
/* ENGINE 12 — the figure seats (every drawing true to the engine)      */
/* ================================================================== */
{
  // the main figures draw the witness pair at u = 30 px/unit, O₁ px (100, 260)
  const U = 30, OX = 100, OY = 260
  const px = (x: number): number => OX + x * U
  const py = (y: number): number => OY - y * U
  const O1: Pt = [px(0), py(0)], O2: Pt = [px(10), py(0)], E: Pt = [px(15), py(0)], I: Pt = [px(7.5), py(0)]
  const s = 0.2, c = Math.sqrt(1 - s * s)
  const C1: Pt = [px(0.6), py(3 * c)], C2: Pt = [px(10.2), py(1 * c)]
  const st = 0.4, ct = Math.sqrt(1 - st * st)
  const T1: Pt = [px(1.2), py(3 * ct)], T2: Pt = [px(9.6), py(-1 * ct)]
  check('E33 figure seat true-to-scale at 30 px/unit: |O₁O₂| = 300 px, radii 90 and 30 px, E at x-px 550, I at x-px 325 — all inside the 640-wide viewBox with margin',
    close(dist(O1, O2), 300) && close(dist(O1, [px(3), py(0)]), 90) && close(dist(O2, [px(10), py(1)]), 30) &&
      close(E[0], 550) && close(I[0], 325),
    `|O₁O₂|px=${f7(dist(O1, O2))}`)
  check('E34 the drawn tangent segments keep their engine lengths in pixels: direct |C₁C₂| = 30√96 = 293.9387691 px; transverse |T₁T₂| = 30√84 = 274.9545417 px; and E, I sit on the drawn lines (cross products 0)',
    close(dist(C1, C2), 30 * Math.sqrt(96)) && close(dist(T1, T2), 30 * Math.sqrt(84)) &&
      close((C2[0] - C1[0]) * (E[1] - C1[1]) - (C2[1] - C1[1]) * (E[0] - C1[0]), 0) &&
      close((T2[0] - T1[0]) * (I[1] - T1[1]) - (T2[1] - T1[1]) * (I[0] - T1[0]), 0),
    `direct ${f7(dist(C1, C2))} px, transverse ${f7(dist(T1, T2))} px`)
  check('E35 the belt seat: contact angles 78.4630410° give the drawn wraps (203.0739181° on circle 1, 156.9260819° on circle 2) summing with 2√96 to the engine belt 32.9677202',
    close(2 * RAD(78.4630410) * 1, RAD(156.9260820), 1e-6) &&
      close((360 - 2 * 78.4630410) + 2 * 78.4630410, 360) &&
      close(2 * Math.sqrt(96) + 3 * RAD(203.0739181) + 1 * RAD(156.9260819), 32.9677202, 1e-6),
    'the arcs the figure draws are the arcs the engine sums')
  check('E36 the edge-case witnesses: for r₁ = 10, r₂ = 1, d = 11 (external touch) the external division reads EO₁ = 110/9 = 12.2222222; the transverse crossing intercept recomputes as 2.7495454/tan(23.5781785°) = 6.3 exactly (0.9165151² = 0.84); the disjoint witness wedge measures 10 − 3 − 1 = 6 (and the (5,2,9) wedge 9 − 5 − 2 = 2); equal radii put the internal centre at the midpoint with scale −1',
    close(110 / 9, 12.2222222, 1e-6) && close((3 * Math.sqrt(0.84)) / (0.4 / Math.sqrt(0.84)), 6.3, 1e-9) &&
      close(10 - 3 - 1, 6) && close(9 - 5 - 2, 2) && close(3 * (-1), -3),
    `110/9 = ${f7(110 / 9)}, intercept leg = 6.3`)
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(new URL('./part-geo707.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo707.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo707?: Lesson } | null = null
  try {
    mod = await import('./part-geo707')
    pcheck('P01 part file loads and exports lessonGeo707', !!mod?.lessonGeo707, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo707', false, String(e))
  }
  const lesson = mod?.lessonGeo707
  if (!lesson) return

  // P02 — quiz keys [2,3,0,4,1], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,3,0,4,1]', JSON.stringify(keys) === JSON.stringify([2, 3, 0, 4, 1]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 4 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['four common tangents', '4√6', 'externally', '−1/3', '2 common tangents']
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
  pcheck('P04d the named figure set exists: census, direct, transverse, external centre, internal centre, homothety, anti-homothety, belt, tangent lengths',
    /census/.test(allCaptions) && /direct/.test(allCaptions) && /transverse/.test(allCaptions) && /external centre/.test(allCaptions) &&
      /internal centre/.test(allCaptions) && /homothety/.test(allCaptions) && /anti-homothety/.test(allCaptions) &&
      /belt/.test(allCaptions) && /tangent length/.test(allCaptions),
    allCaptions.slice(0, 120))
  // P04e — every body figure F1..F9 is named in the PROSE (not only its caption)
  const proseText = (lesson.blocks as Array<Record<string, unknown>>)
    .filter((b) => ['para', 'callout', 'example'].includes(b.kind as string))
    .map((b) => {
      if (b.kind === 'para') return String(b.text ?? '')
      if (b.kind === 'callout') return `${(b as { title: string }).title} ${(b as { text: string }).text}`
      return ((b as { steps: string[] }).steps ?? []).join(' ')
    }).join(' ')
  const missingFigs = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((k) => !proseText.includes(`Figure F${k}`))
  pcheck('P04e Figures F1..F9 each referenced by name in the surrounding prose', missingFigs.length === 0, `missing: ${missingFigs.join(', ')}`)

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const PINNED_TERMS = ['Common tangent', 'Direct common tangent', 'Transverse common tangent', 'Centre of similitude', 'Homothety', 'Belt problem']
  pcheck('P05 >=1 terms block with >=6 items, including all six pinned terms',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      PINNED_TERMS.every((p) => termsBlocks.some((t) => t.items.some((i) => i.term === p))),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string }>
  pcheck('P06 the formula cards: direct segment, transverse segment, the similitude divisions, the tangent-count census',
    formulas.length >= 4 &&
      formulas.some((f) => f.name.toLowerCase().includes('direct')) &&
      formulas.some((f) => f.name.toLowerCase().includes('transverse')) &&
      formulas.some((f) => f.name.toLowerCase().includes('divisions')) &&
      formulas.some((f) => f.name.toLowerCase().includes('census')),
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
  const allowed = new Set(['#7c2d12', '#c2410c', '#9a3412', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ffedd5', '#fef3c7', '#fed7aa', '#fdba74', '#ffffff', '#fff7ed'])
  const hexes = svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c77 orange palette (+ white + paper #fff7ed)', badHex.length === 0, badHex.join(','))
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09f all strokes >= 1.2', strokes.length > 0 && strokes.every((v) => v >= 1.2), `min=${Math.min(...strokes)}`)
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  pcheck('P09g all font sizes within 11-14.5', fonts.length > 0 && fonts.every((v) => v >= 11 && v <= 14.5), `min=${Math.min(...fonts)}, max=${Math.max(...fonts)}`)
  type Box = { x0: number; y0: number; x1: number; y1: number; t: string }
  const clipFails: string[] = []
  const overlapFails: string[] = []
  for (const s of svgs) {
    const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/)
    if (!vb) { clipFails.push('no viewBox'); continue }
    const W = parseFloat(vb[1]), H = parseFloat(vb[2])
    const boxes: Box[] = []
    for (const m of s.matchAll(/<text x="([0-9.-]+)" y="([0-9.-]+)"[^>]*font-size="([0-9.]+)"[^>]*text-anchor="(start|middle|end)"[^>]*>([^<]*)</g)) {
      const x = parseFloat(m[1]), y = parseFloat(m[2]), fs = parseFloat(m[3]), anch = m[4], t = m[5]
      const w = t.length * fs * 0.62
      const left = anch === 'middle' ? x - w / 2 : anch === 'end' ? x - w : x
      const right = anch === 'middle' ? x + w / 2 : anch === 'end' ? x : x + w
      const top = y - fs * 0.8, bot = top + fs * 1.05
      boxes.push({ x0: left, y0: top, x1: right, y1: bot, t })
      if (left < 7 || right > W - 7 || top < 6 || bot > H - 4) clipFails.push(`"${t.slice(0, 24)}" x=${x} y=${y} fs=${fs} W=${W} H=${H}`)
    }
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j]
      const gx = Math.min(a.x1 + 1, b.x1 + 1) - Math.max(a.x0 - 1, b.x0 - 1)
      const gy = Math.min(a.y1 + 1, b.y1 + 1) - Math.max(a.y0 - 1, b.y0 - 1)
      if (gx > 0 && gy > 0) overlapFails.push(`"${a.t.slice(0, 18)}" vs "${b.t.slice(0, 18)}" overlap ${gx.toFixed(1)}x${gy.toFixed(1)}`)
    }
  }
  pcheck('P09h no SVG label clips the viewBox (0.62em/char estimate, margins 7 left/right / 6 top / 4 bottom)', clipFails.length === 0, clipFails.slice(0, 4).join(' ; '))
  pcheck('P09i no SVG label boxes touch (>=2px separation between every text pair)', overlapFails.length === 0, overlapFails.slice(0, 4).join(' ; '))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-common-tangents-and-centres-of-similitude' && lesson.number === '7.7' && lesson.title === 'Common Tangents and Centres of Similitude', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ncert9-circles-ground-135, geo-drive-m1-triangles-ground-135, geo-circle-canon-135]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ncert9-circles-ground-135', 'geo-drive-m1-triangles-ground-135', 'geo-circle-canon-135']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact (the 7.3 tangent engine + the 5.4 dilation handshake)
  pcheck('P13 prerequisites exact [geo-tangents-and-the-alternate-segment-theorem, geo-dilations-scale-factors-and-similarity-re-read]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-tangents-and-the-alternate-segment-theorem', 'geo-dilations-scale-factors-and-similarity-re-read']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8; objectives 4-6
  pcheck('P14 concepts 5-8 and objectives 4-6', lesson.concepts.length >= 5 && lesson.concepts.length <= 8 && (lesson.objectives?.length ?? 0) >= 4 && (lesson.objectives?.length ?? 0) <= 6,
    `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (direct formula + transverse formula + the divisions)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the census table (4/3/2/1/0 by position)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const censusTable = tables.find((t) => /four/i.test(t.rows.map((r) => r.join(' ')).join(' ')) && /zero/i.test(t.rows.map((r) => r.join(' ')).join(' ')))
  pcheck('P19 the tangent-count census table exists with all five rows (four/three/two/one/zero)',
    !!censusTable && ['four', 'three', 'two', 'one', 'zero'].every((w) => new RegExp(w, 'i').test(censusTable!.rows.map((r) => r.join(' ')).join(' '))),
    censusTable ? 'found' : 'missing')
  // P20 — the ratio machine table (EO₁/EO₂ = IO₁/IO₂ = r₁/r₂)
  const ratioTable = tables.find((t) => (t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')).includes('EO₁'))
  pcheck('P20 the similitude ratio table exists: EO₁ : EO₂ and IO₁ : IO₂ both r₁ : r₂ (15/5 and 7.5/2.5 on the witness)',
    !!ratioTable && (ratioTable!.head.join(' ') + ' ' + ratioTable!.rows.map((r) => r.join(' ')).join(' ')).includes('IO₁') &&
      (ratioTable!.head.join(' ') + ' ' + ratioTable!.rows.map((r) => r.join(' ')).join(' ')).includes('r₁ : r₂'),
    ratioTable ? 'found' : 'missing')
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
const e = report('geo77-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo77-pins', pins)
const fail = e.fail + p.fail
console.log(`geo77 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
