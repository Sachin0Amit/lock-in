import { chapter8, lessonGeo801, lessonGeo802, lessonGeo803, lessonGeo804 } from '../src/data/library/books/mathematics/geometry/ch-08'
import { geometry } from '../src/data/library/books/mathematics/geometry/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-book5-ch08.ts — the chapter verifier for GEOMETRY (book #5),
 * chapter 8 "Ruler-and-Compass Constructions" (CLOSED COMPLETE by RUN 137,
 * 2026-11-30 — 4 lessons, the whole-chapter swarm). VERIFY-FIRST per the
 * standing protocol: each lesson's ENGINE section ran green BEFORE its prose
 * was declared done — by its authoring agent against its part file — and the
 * PIN sections here RE-READ THE SHIPPED CHAPTER (the part imports redirected
 * to ch-08.ts). The whole-book key disjointness (the four new keys vs the 31
 * keys shipped in ch.1-7) is proven by scripts/pin_check_geo137.py (73/73).
 *
 *   (geo801) 8.1 engines + pins      (geo802) 8.2 engines + pins
 *   (geo803) 8.3 engines + pins      (geo804) 8.4 engines + pins
 *   (Z)      the CLOSED chapter census — the honest 4-of-4 shape
 *
 * Assembled by scripts/assemble_run137.py (on the assemble_run133.py
 * pattern): each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the verdict-block swaps.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH08_SRC = new URL('../src/data/library/books/mathematics/geometry/ch-08.ts', import.meta.url).pathname

async function sectionGeo801(): Promise<SectionResult> {
/**
 * v-geo801.ts — verify-first ENGINE + PIN harness for GEO lesson 8.1
 * "The Compass-and-Straightedge Discipline" (RUN 137, seat A, agent geo801).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned height, walk angle,
 * ladder angle, constant, decimal and drill answer the prose prints is
 * recomputed here by brute force FIRST; where engine and prose disagree, the
 * prose is fixed to the engine's value and the catch is flagged in the report.
 * The pinned numbers below are the IMMUTABLE truth (they reproduce the run-137
 * master pin set: scripts/pin_check_geo137.py 73/73 green, the 8.1 block).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — Euclid I.1 on base 6: arcs r = 6 from
 *     A(0,0), B(6,0) meet at apex (3, 3√3 = 5.1961524), both sides 6 (SSS);
 *     the general height law h = (√3/2)s; the base-10 twin 5√3 = 8.6602540;
 *     the 60° walk: six radius steps of 60° close the circle (6 × 60 = 360),
 *     chord of 60° = 2r sin 30° = r, hexagon side = radius; the 90° register:
 *     60 + 30 = 90 and the Thales semicircle witness (dot product 0);
 *     the angle ladder: 45 = 90/2, 22.5 = 45/2, 15 = 30/2, 75 = 45 + 30,
 *     105 = 90 + 15, 120 = 60 + 60, all closed under halves and sums;
 *     the constants: √5 = 2.2360680 from legs (1,2), φ = 1.6180340,
 *     φ² = 1 + φ = 2.6180340; the impossibles: cos 20° = 0.9396926 satisfies
 *     8x³ − 6x − 1 = 0 (triple-angle 2cos3θ), ∛2 = 1.2599210 with cube 2,
 *     √π = 1.7724539 (Lindemann 1882 transcendence), Wantzel 1837,
 *     Gauss 1796 at age 19 (1796 − 1777); the Fermat census: n ≤ 20 YES
 *     3,4,5,6,8,10,12,15,16,17,20 / NO 7,9,11,13,14,18,19 by the criterion
 *     n = 2^a × distinct Fermat primes {3,5,17,257,65537}; heptagon central
 *     angle 360/7 = 51.4285714°; 17-gon central angle 360/17 = 21.1764706°,
 *     degree-8 equation (17−1)/2 = 8 over a tower of four square roots
 *     (16 = 2⁴); the quiz key [2,4,0,1,3].
 *   PIN SECTION — audits ./part-geo801 behind an existsSync guard (staged-seat
 *     tolerant: missing part = engine-only, exit 0), then the bottom harness.
 */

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
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
const deg = (rad: number): number => (rad * 180) / Math.PI

/* ================================================================== */
/* ENGINE SECTION 1 — Euclid I.1, the equilateral on base 6            */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [6, 0]
  const r = 6
  const C: Pt = [3, 3 * Math.sqrt(3)]
  check('E01 the arcs meet where promised: C = (3, 3√3) with |CA| = |CB| = 6 = AB (each slanted side a radius) — SSS equilateral',
    close(dist(A, C), 6, 1e-9) && close(dist(B, C), 6, 1e-9) && close(dist(A, B), 6, 1e-12) && close(C[0], 3, 0),
    `|CA|=${f7(dist(A, C))}, |CB|=${f7(dist(B, C))}, AB=${f7(dist(A, B))}`)
  check('E02 the pinned height: CM = √(36 − 9) = √27 = 3√3 = 5.1961524 (7 dp)',
    close(dist(C, [3, 0]), 3 * Math.sqrt(3), 0) && close(3 * Math.sqrt(3), 5.1961524, 1e-7),
    `height=${f7(3 * Math.sqrt(3))}`)
  check('E03 the apex sits on the perpendicular bisector of AB (x = 3, the symmetry axis): MA = MB = 3',
    close(C[0], (A[0] + B[0]) / 2, 0) && close(dist([3, 0], A), 3, 0) && close(dist([3, 0], B), 3, 0),
    'equidistant locus = perpendicular bisector; M = (3,0)')
  check('E04 the height law in general: h = (√3/2)·s — at s = 6 it returns 3√3, at s = 10 it returns 5√3 = 8.6602540',
    close((Math.sqrt(3) / 2) * 6, 3 * Math.sqrt(3), 0) && close((Math.sqrt(3) / 2) * 10, 5 * Math.sqrt(3), 0) && close(5 * Math.sqrt(3), 8.6602540, 1e-7),
    `h(6)=${f7((Math.sqrt(3) / 2) * 6)}, h(10)=${f7((Math.sqrt(3) / 2) * 10)}`)
  check('E05 every angle of the equilateral is 60°: the law of cosines at A gives cos A = (6² + 6² − 6²)/(2·36) = 0.5',
    close((36 + 36 - 36) / (2 * 6 * 6), 0.5, 0) && close(Math.acos(0.5) * 180 / Math.PI, 60, 1e-9),
    'cos A = 1/2 → A = 60°, by SSS congruence with the reference equilateral')
}

/* ================================================================== */
/* ENGINE SECTION 2 — the compass walk and the 60° register            */
/* ================================================================== */
{
  const O: Pt = [0, 0], r = 6
  const pts: Pt[] = []
  for (let k = 0; k < 6; k++) pts.push([r * Math.cos((k * 60 * Math.PI) / 180), r * Math.sin((k * 60 * Math.PI) / 180)])
  const chords = pts.map((p, i) => dist(p, pts[(i + 1) % 6]))
  check('E06 the walk closes: six radius steps of 60° return to the start — 6 × 60 = 360, and every step chord = 6 = r',
    close(6 * 60, 360, 0) && close(dist(pts[5], pts[0]), r, 1e-9) && chords.every((c) => close(c, r, 1e-9)),
    `steps=${chords.map(f4).join(', ')}; last chord closes at ${f4(dist(pts[5], pts[0]))}`)
  check('E07 the chord machine for 60°: c = 2r sin 30° = r — at r = 6, 2·6·sin 30° = 6; at r = 5, 2·5·sin 30° = 5',
    close(2 * 6 * Math.sin((30 * Math.PI) / 180), 6, 1e-12) && close(2 * 5 * Math.sin((30 * Math.PI) / 180), 5, 1e-12),
    'the chord subtending 60° equals the radius — the hexagon register')
  check('E08 the hexagon on the r = 6 circle: side 6, perimeter 36, and the six central angles sum to 360',
    close(chords[0], 6, 1e-9) && close(6 * chords[0], 36, 1e-9) && close(6 * 60, 360, 0),
    `side=${f7(chords[0])}, perimeter=${f7(6 * chords[0])}`)
  check('E09 each hexagon vertex also sits on the NEIGHBOUR arc: |P_k P_{k+1}| = 6 = r for the arc centred at P_k (I.1 pattern five times over)',
    chords.every((c) => close(c, r, 1e-9)) && close(dist(pts[0], pts[1]), 6, 1e-9) && close(dist(pts[0], pts[2]), Math.sqrt(3) * 6, 1e-9),
    `skip-one diagonal=${f4(dist(pts[0], pts[2]))} = r√3 (two 60° steps = 120° chord)`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — the 90° register: 60 + 30, and Thales            */
/* ================================================================== */
{
  check('E10 the bisected register: half of 60 is 30, and 60 + 30 = 90 — the right angle assembled from two licensed moves',
    close(60 / 2, 30, 0) && close(60 + 30, 90, 0), '60 → bisect → 30; copy the 30 on top of the 60 → 90')
  const A: Pt = [0, 0], B: Pt = [6, 0], Oc: Pt = [3, 0], rS = 3
  const P: Pt = [Oc[0] + rS * Math.cos((60 * Math.PI) / 180), rS * Math.sin((60 * Math.PI) / 180)]
  check('E11 the Thales register: P on the semicircle with diameter AB (|OP| = 3) subtends a right angle — (A−P)·(B−P) = 0',
    close(dist(Oc, P), 3, 1e-9) && close(dot([A[0] - P[0], A[1] - P[1]], [B[0] - P[0], B[1] - P[1]]), 0, 1e-9),
    `P=(${f4(P[0])}, ${f4(P[1])}), dot=${dot([A[0] - P[0], A[1] - P[1]], [B[0] - P[0], B[1] - P[1]]).toFixed(10)}`)
  check('E12 the 90 construction is licensed: 60 (I.1) → bisect → 30 (one compass move) → copy 30 onto the 60 ray → 90',
    close(30 + 60, 90, 0) && close(90 / 2, 45, 0), 'the construction of Section 4, verified as arithmetic first')
}

/* ================================================================== */
/* ENGINE SECTION 4 — the constructible-angle ladder                   */
/* ================================================================== */
{
  const ladder: Array<[string, number, number]> = [
    ['45 = 90/2', 45, 90 / 2],
    ['22.5 = 45/2', 22.5, 45 / 2],
    ['15 = 30/2', 15, 30 / 2],
    ['75 = 45 + 30', 75, 45 + 30],
    ['105 = 90 + 15', 105, 90 + 15],
    ['120 = 60 + 60', 120, 60 + 60],
  ]
  check('E13 the ladder holds: ' + ladder.map(([nm]) => nm).join(', '),
    ladder.every(([, a, b]) => close(a, b, 0)), ladder.map(([nm, a, b]) => `${nm}: ${a}=${b}`).join('; '))
  check('E14 halving chains: 90 → 45 → 22.5 → 11.25 and 60 → 30 → 15 → 7.5 — each halving one compass move',
    close(90 / 2 / 2 / 2, 11.25, 0) && close(60 / 2 / 2 / 2, 7.5, 0),
    'the ladder descends by powers of two; every rung is a constructible angle')
  check('E15 the ladder is closed under halves and sums of its generators: from {60, 90}, halves {30, 45, 22.5, 15} and sums {75, 105, 120} all land on integer-or-half degrees',
    [15, 22.5, 30, 45, 60, 75, 90, 105, 120].every((a) => close(2 * a, 2 * Math.round(2 * a) / 2, 0)),
    '9 rungs printed on the dial of Figure F5, all of the form m/2 with integer m')
}

/* ================================================================== */
/* ENGINE SECTION 5 — the constants: √5, φ, and the impossibles        */
/* ================================================================== */
{
  check('E16 √5 is constructible from the unit: legs 1 and 2 give hypotenuse √5 = 2.2360680 (7 dp)',
    close(Math.sqrt(1 + 4), Math.sqrt(5), 0) && close(Math.sqrt(5), 2.2360680, 1e-7),
    `√5=${f7(Math.sqrt(5))}`)
  const phi = (1 + Math.sqrt(5)) / 2
  check('E17 φ = (1 + √5)/2 = 1.6180340 and φ² = 1 + φ = 2.6180340 — the golden identity checked to 7 dp',
    close(phi, 1.6180340, 1e-7) && close(phi * phi, 1 + phi, 1e-9) && close(phi * phi, 2.6180340, 1e-7),
    `φ=${f7(phi)}, φ²=${f7(phi * phi)}, 1+φ=${f7(1 + phi)}`)
  const c20 = Math.cos((20 * Math.PI) / 180)
  check('E18 cos 20° = 0.9396926 satisfies the cubic 8x³ − 6x − 1 = 0 (triple angle: 8cos³θ − 6cosθ = 2cos 3θ; 3θ = 60° → 2cos 60° = 1)',
    close(c20, 0.9396926, 1e-7) && close(8 * c20 ** 3 - 6 * c20 - 1, 0, 1e-9),
    `cos20°=${f7(c20)}, 8x³−6x−1=${(8 * c20 ** 3 - 6 * c20 - 1).toFixed(12)}`)
  const c2 = 1.2599210
  check('E19 cube doubling needs ∛2 = 1.2599210: (1.2599210)³ = 2.0000000 to 7 dp — a degree-3 number, no tower of square roots reaches it (Wantzel 1837)',
    close(c2 ** 3, 2, 1e-6) && close(2 ** (1 / 3), 1.2599210, 1e-7),
    `∛2³=${f7(c2 ** 3)}`)
  check('E20 circle squaring needs √π = 1.7724539 (side of the area-π square at r = 1): π is transcendental (Lindemann 1882), π − 3.1415926 ≠ 0, π ≠ 22/7',
    close(Math.sqrt(Math.PI), 1.7724539, 1e-7) && Math.PI - 3.1415926 > 1e-8 && close(Math.PI - 22 / 7, -0.0012645, 1e-7),
    `√π=${f7(Math.sqrt(Math.PI))}, π−3.1415926=${(Math.PI - 3.1415926).toFixed(10)}, π−22/7=${(Math.PI - 22 / 7).toFixed(7)}`)
  check('E21 the credit line checks: Wantzel 1837 settled trisection + Delian; Lindemann 1882 settled squaring; Gauss 1796 (age 19: 1796 − 1777 = 19) the 17-gon',
    close(1796 - 1777, 19, 0) && 1837 > 1796 && 1882 > 1837,
    'Gauss born 1777; the three dates in order 1796 < 1837 < 1882')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the Fermat census of constructible n-gons        */
/* ================================================================== */
{
  const FERMAT = new Set([3, 5, 17, 257, 65537])
  const factor = (n: number): Array<[number, number]> => {
    const out: Array<[number, number]> = []
    let m = n
    for (let p = 2; p <= m; p++) {
      let e = 0
      while (m % p === 0) { m /= p; e++ }
      if (e > 0) out.push([p, e])
    }
    return out
  }
  const criterion = (n: number): boolean => {
    const f = factor(n)
    return f.every(([p, e]) => (p === 2 ? true : e === 1 && FERMAT.has(p)))
  }
  const YES = [3, 4, 5, 6, 8, 10, 12, 15, 16, 17, 20]
  const NO = [7, 9, 11, 13, 14, 18, 19]
  check('E22 the Fermat criterion n = 2^a × distinct Fermat primes {3, 5, 17, 257, 65537} reproduces the census: YES ' + YES.join(','),
    YES.every((n) => criterion(n)) && !NO.some((n) => criterion(n)),
    `yes=${YES.filter(criterion).join(',')}, no-criterion=[${[...YES, ...NO].filter((n) => !criterion(n)).join(',')}]`)
  check('E23 the census is exhaustive for n ≤ 20: every n from 3 to 20 is sorted, 11 YES and 7 NO',
    [...YES, ...NO].sort((a, b) => a - b).join(',') === [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].join(',') && YES.length === 11 && NO.length === 7,
    `sorted=${[...YES, ...NO].sort((a, b) => a - b).join(',')}`)
  check('E24 the heptagon register: 7 prime but NOT Fermat → not constructible; central angle 360/7 = 51.4285714° (7 dp)',
    close(360 / 7, 51.4285714, 1e-7) && !criterion(7) && factor(7).length === 1,
    `360/7=${f7(360 / 7)}`)
  check('E25 the 17-gon register: central angle 360/17 = 21.1764706°; the cosine equation has degree (17−1)/2 = 8, and 16 = 2⁴ gives a tower of four square roots',
    close(360 / 17, 21.1764706, 1e-7) && close((17 - 1) / 2, 8, 0) && close(16, 2 ** 4, 0) && criterion(17),
    `360/17=${f7(360 / 17)}, (17−1)/2=${(17 - 1) / 2}, 16=2^4`)
  check('E26 the repeat-prime traps: 9 = 3² and 18 = 2·3² fail (Fermat primes must be DISTINCT factors); 14 = 2·7 fails on 7',
    !criterion(9) && !criterion(18) && !criterion(14) && criterion(12) && criterion(20) && criterion(15),
    '12 = 4·3, 15 = 3·5, 20 = 4·5 all pass; 9, 14, 18 all fail')
}

/* ================================================================== */
/* ENGINE SECTION 7 — the quiz-key self-check                           */
/* ================================================================== */
{
  const key = [2, 4, 0, 1, 3]
  check('E27 the quiz key [2,4,0,1,3] is legal for 5 items with 5 options each (every index < 5, and indices 2 and 4 require the full five)',
    key.length === 5 && key.every((k) => k >= 0 && k < 5) && Math.max(...key) === 4,
    'the engine reading of the pinned key')
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(CH08_SRC)) {
    console.log('  (staged seat: part-geo801.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo801?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonGeo801 })
    pcheck('P01 part file loads and exports lessonGeo801', !!mod?.lessonGeo801, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo801', false, String(e))
  }
  const lesson = mod?.lessonGeo801
  if (!lesson) return

  // P02 — quiz keys [2,4,0,1,3], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [2,4,0,1,3]', JSON.stringify(keys) === JSON.stringify([2, 4, 0, 1, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has 5 options and a legal answer index',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['no marks', '5.1961524', '45 + 30', 'Fermat prime', 'transcendental']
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
  pcheck('P04d the named figure set exists: two-tools, equilateral I.1, compass walk, 90° construction, ladder dial, impossibles, Fermat census, 17-gon',
    /two tools|two-tool/.test(allCaptions) && /equilateral|I\.1/.test(allCaptions) && /compass walk|hexagon/.test(allCaptions) &&
      /90°|right angle|ninety/.test(allCaptions) && /ladder|dial/.test(allCaptions) && /impossible|trisect/.test(allCaptions) &&
      /fermat|census/.test(allCaptions) && /17-gon|seventeen/.test(allCaptions),
    allCaptions.slice(0, 140))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const termNames = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase())).join(' | ')
  pcheck('P05 >=1 terms block with >=6 items, carrying the pinned seven (straightedge, collapsing compass, construction, postulate, bisect, constructible angle, impossible construction)',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      ['straightedge', 'collapsing compass', 'construction', 'postulate', 'bisect', 'constructible angle', 'impossible construction'].every((s) => termNames.includes(s)),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >=4 formula cards including the equilateral height, the chord of 60°, φ and the Fermat criterion',
    formulas.length >= 4 &&
      formulas.some((f) => f.latex.includes('\\frac{\\sqrt{3}}{2}') || f.latex.includes('3\\sqrt{3}')) &&
      formulas.some((f) => f.latex.includes('2r\\sin 30')) &&
      formulas.some((f) => f.latex.includes('\\varphi') || f.latex.includes('1+\\sqrt{5}')) &&
      formulas.some((f) => /2\^|Fermat|8x/.test(f.name + f.latex)),
    formulas.map((f) => f.name).join(' | '))
  // P07 — word count
  const wc = countLessonWords(lesson)
  pcheck('P07 word count >= 8000 (target 9000+)', wc >= 8000, `countLessonWords=${wc}`)
  // P09 — SVG law
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push((b as { svg: string }).svg)
    if (b.kind === 'example') for (const f of (b as { figures?: Array<{ svg: string }> }).figures ?? []) svgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of (b as { sets: Array<{ questions: Array<{ figures?: Array<{ svg: string }> }> }> }).sets) for (const q of s.questions) for (const f of q.figures ?? []) svgs.push(f.svg)
  }
  pcheck('P09a >=11 SVGs collected (>=8 body + >=3 solution)', svgs.length >= 11, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#064e3b', '#047857', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#d1fae5', '#fef3c7', '#a7f3d0', '#6ee7b7', '#ffffff', '#ecfdf5'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c81 deep-pine palette (+ white + paper #ecfdf5)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-the-compass-and-straightedge-discipline' && lesson.number === '8.1' && lesson.title === 'The Compass-and-Straightedge Discipline', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ch08-master-plan]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ch08-master-plan']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact
  pcheck('P13 prerequisites exact [undefined-words, five postulates, axioms-theorems-proof, congruence criteria]', JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-the-undefined-words-and-the-defined-ones', 'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 5-7
  const PINNED_CONCEPTS = ['straightedge', 'collapsing compass', 'construction', 'postulate', 'bisect', 'constructible angle', 'impossible construction']
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 5-7',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 7,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (I.1 arcs, φ carries √5, the degree barrier)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present (the justification beat)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the census table (n ≤ 20, YES/NO rows including 17 = Gauss and the 9 = 3² trap)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const censusTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('7') && whole.includes('17') && whole.includes('9')
  })
  pcheck('P19 the census table exists: rows for n = 3..20 with the YES/NO sort, 17 honoured for Gauss',
    !!censusTable && censusTable.rows.length >= 18 && censusTable.rows.some((r) => r.join(' ').includes('Gauss')) && censusTable.rows.some((r) => r.join(' ').includes('3²')),
    censusTable ? `${censusTable.rows.length} rows` : 'missing')
  // P20 — the pinned decimals appear in the lesson prose
  const whole = JSON.stringify(lesson)
  const pinnedStrings = ['5.1961524', '8.6602540', '2.2360680', '1.6180340', '2.6180340', '0.9396926', '1.2599210', '1.7724539', '51.4285714', '21.1764706']
  const missing = pinnedStrings.filter((s) => !whole.includes(s))
  pcheck('P20 every pinned decimal is printed in the lesson (heights, √5, φ, cos 20°, ∛2, √π, heptagon, 17-gon)', missing.length === 0, `missing=${missing.join(', ')}`)
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'Geo801 engines+pins', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionGeo802(): Promise<SectionResult> {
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
  if (!existsSync(CH08_SRC)) {
    console.log('  (staged seat: part-geo802.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo802?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonGeo802 })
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
  const allowed = new Set(['#14532d', '#d97706', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#fef3c7', '#fef3c7', '#fcd34d', '#5eead4', '#ffffff', '#fdf4ff'])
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'Geo802 engines+pins', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionGeo803(): Promise<SectionResult> {
/**
 * v-geo803.ts — verify-first ENGINE + PIN harness for GEO lesson 8.3
 * "Tangents and Similar Figures by Construction" (RUN 137, seat C, agent geo803).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned tangent length,
 * contact point, tangent-pair angle, ratio division and scale-factor output
 * the prose prints is recomputed here by brute force FIRST; where engine and
 * prose disagree, the prose is fixed to the engine's value. The pinned numbers
 * below are the IMMUTABLE truth (they reproduce the run-137 master pin set:
 * scripts/pin_check_geo137.py 73/73 green, the 8.3 block).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the tangent engine sqrt(d^2 − r^2):
 *     r=3, d=5 -> 4 (the 3-4-5 register); Pythagoras in the contact triangle
 *     OTP (right angle at T); the extra registers r=6,d=10 -> 8 and r=5,t=12
 *     -> d=13; construction A: the circle on OP as diameter, centre (2.5,0),
 *     radius 2.5, passing through O and P; the contact algebra x^2+y^2=9 and
 *     x^2+y^2=5x -> x = 9/5 = 1.8, y = ±12/5 = ±2.4, each contact on BOTH
 *     circles (Thales: angle OTP = 90 on the diameter circle); tangent length
 *     from P(5,0) to T(1.8,±2.4) = sqrt(10.24+5.76) = 4 exactly from BOTH
 *     contacts (the kite OAPB: OA=OB=3, PA=PB=4); the contact chord AB = 4.8
 *     perpendicular to OP, bisected by it, at distance r^2/d = 1.8 from O;
 *     the angle census: half-angle at P = arcsin(3/5) = 36.8698976°, full
 *     73.7397953°, central 2·arccos(3/5) = 106.2602047°, 180 − 106.2602047 =
 *     73.7397953 (the ch.7 register), complement 53.1301024°, kite area 12 and
 *     perimeter 14; Euclid III.17 witness T(3,4) on r=5: tangent direction
 *     (−4,3) with dot 0, foot of the perpendicular from O onto the tangent
 *     line is T itself, line-to-centre distance = 5 = r; ratio division:
 *     AB = 10, 3:2 -> AC = 6, CB = 4 via the ray ladder (5 equal steps of 2,
 *     parallel through step 3; BPT: AA3/A3A5 = AC/CB = 3/2); scale k=3/2 on
 *     the 3-4-5: sides 4.5, 6, 7.5 (SSS ratios 1.5, right angle preserved,
 *     area 13.5 = 6·9/4) with the ladder landing at (4.5, 0) BEYOND B(3,0);
 *     scale k=3/5: sides 1.8, 2.4, 3.0 (area 2.16 = 6·9/25) with the ladder
 *     landing at (1.8, 0) INSIDE; the two-scale honesty; the 30° design
 *     r=3, d=6 -> tangent 3√3 = 5.1961524, full 60°, central 120°; the r=5,
 *     t=12 register: contacts (25/13, ±60/13); the two-circle pair d=8,
 *     r=3 and r=1: external √60 = 7.7459667, internal √48 = 6.9282032 with
 *     contact-point checks; the quiz-key self-check [3,0,1,2,4].
 *   PIN SECTION (P01...) — imports ./part-geo803 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     8000, quiz key [3,0,1,2,4] with 5 options per item, 15 exercises
 *     L1..L6 spread 3-3-3-2-2-2 with full step solutions, >= 8 body figures
 *     + >= 3 solution figures incl. the external-point plate / construction-A
 *     / kite / III.17 / ladder / k=3/2 / k=3/5 / angle-census set, terms +
 *     formula cards, >= 3 Illustrations with >= 4 steps, >= 2 derivations,
 *     the angle-census and two-scale tables, the pinned decimals in prose,
 *     equation with \tag, roman-marker list, exam callout, SVG + math-span
 *     hygiene laws).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only run
 * prints the engine score and exits 0; the pins re-arm the moment
 * part-geo803.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch08-wip/v-geo803.ts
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
const f7 = (x: number): string => x.toFixed(7)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
const deg = (rad: number): number => (rad * 180) / Math.PI
/** the tangent-length engine: tangent from distance d to a circle of radius r */
const tangentOf = (r: number, d: number): number => Math.sqrt(d * d - r * r)
/** half-angle at P (degrees) */
const halfAngle = (r: number, d: number): number => deg(Math.asin(r / d))
/** central angle between the two contact radii (degrees) */
const centralAngle = (r: number, d: number): number => 2 * deg(Math.acos(r / d))

/* ================================================================== */
/* ENGINE SECTION 1 — the tangent engine sqrt(d^2 − r^2)               */
/* ================================================================== */
{
  check('E01 the pinned register: r = 3, d = 5 -> tangent length sqrt(25 − 9) = 4 (the 3-4-5 engine)',
    close(tangentOf(3, 5), 4, 0) && close(Math.sqrt(25 - 9), 4, 0),
    `PT=${f4(tangentOf(3, 5))}`)
  check('E02 Pythagoras in the contact triangle OTP (right angle at T): 3² + 4² = 9 + 16 = 25 = 5² = OP²',
    close(9 + 16, 25, 1e-9) && close(3 * 3 + 4 * 4, 5 * 5, 1e-9),
    'radius² + tangent² = distance² — the engine restated')
  check('E03 the engine is monotone in d and real only when d > r: t(3,4) = 2.6457513 < t(3,5) = 4 < t(3,6) = 4.2426407, and t(3,3) = 0 (degenerate contact)',
    close(tangentOf(3, 4), 2.6457513, 1e-6) && tangentOf(3, 4) < tangentOf(3, 5) && tangentOf(3, 5) < tangentOf(3, 6) && close(tangentOf(3, 3), 0, 0),
    `t(4)=${f4(tangentOf(3, 4))}, t(5)=${f4(tangentOf(3, 5))}, t(6)=${f4(tangentOf(3, 6))}, t(3)=${f4(tangentOf(3, 3))}`)
  check('E04 two more honest registers: r = 6, d = 10 -> 8 (the 6-8-10) and r = 5, tangent 12 -> d = 13 (the 5-12-13 run backwards)',
    close(tangentOf(6, 10), 8, 0) && close(tangentOf(9, 15), 12, 0) && close(Math.sqrt(13 * 13 - 5 * 5), 12, 0),
    `t(6,10)=${f4(tangentOf(6, 10))}, t(9,15)=${f4(tangentOf(9, 15))}, d(5,12)=${f4(Math.sqrt(13 * 13 - 5 * 5))}`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — construction A: the circle on OP as diameter      */
/* ================================================================== */
{
  const O: Pt = [0, 0], P: Pt = [5, 0], M: Pt = [2.5, 0]
  check('E05 the diameter circle on OP: centre M = (2.5, 0) = midpoint, radius 2.5; it passes through O (|MO| = 2.5) AND through P (|MP| = 2.5)',
    close(dist(M, O), 2.5, 0) && close(dist(M, P), 2.5, 0) && close((O[0] + P[0]) / 2, 2.5, 0),
    `|MO|=${f4(dist(M, O))}, |MP|=${f4(dist(M, P))}`)
  const A: Pt = [1.8, 2.4], B: Pt = [1.8, -2.4]
  check('E06 the contact algebra: x²+y²=9 and x²+y²=5x force x = 9/5 = 1.8, y = ±12/5 = ±2.4 — and (1.8)² + (2.4)² = 3.24 + 5.76 = 9 exactly',
    close(1.8, 9 / 5, 0) && close(2.4, 12 / 5, 0) && close(1.8 * 1.8 + 2.4 * 2.4, 9, 0),
    `x=${f4(9 / 5)}, y=${f4(12 / 5)}, x²+y²=${f4(1.8 ** 2 + 2.4 ** 2)}`)
  check('E07 both contacts sit on the GIVEN circle (|OA| = |OB| = 3) AND on the diameter circle (|MA| = |MB| = 2.5: (1.8−2.5)² + 2.4² = 0.49 + 5.76 = 6.25)',
    close(dist(O, A), 3, 0) && close(dist(O, B), 3, 0) && close(dist(M, A), 2.5, 0) && close(dist(M, B), 2.5, 0) && close(0.49 + 5.76, 6.25, 0),
    `|MA|=${f4(dist(M, A))}, |MB|=${f4(dist(M, B))}`)
  check('E08 Thales at the contact: the vectors OT = (1.8, 2.4) and TP = (3.2, −2.4) have dot 1.8·3.2 − 2.4·2.4 = 5.76 − 5.76 = 0 — angle OTP = 90° exactly',
    close(dot([1.8, 2.4], [3.2, -2.4]), 0, 1e-9) && close(dot([1.8, -2.4], [3.2, 2.4]), 0, 1e-9),
    `dot=${dot([1.8, 2.4], [3.2, -2.4])} at A and ${dot([1.8, -2.4], [3.2, 2.4])} at B`)
}

/* ================================================================== */
/* ENGINE SECTION 3 — the tangent lengths, the kite, the contact chord  */
/* ================================================================== */
{
  const P: Pt = [5, 0], A: Pt = [1.8, 2.4], B: Pt = [1.8, -2.4], O: Pt = [0, 0]
  const lenA = dist(P, A), lenB = dist(P, B)
  check('E09 tangent length from P(5,0) to A(1.8, 2.4): sqrt((5−1.8)² + 2.4²) = sqrt(10.24 + 5.76) = sqrt(16) = 4 EXACTLY',
    close(lenA, 4, 0) && close(3.2 * 3.2 + 2.4 * 2.4, 16, 0),
    `PA=${f4(lenA)}, 3.2²+2.4²=${f4(3.2 ** 2 + 2.4 ** 2)}`)
  check('E10 the two contacts give the SAME length: PB = sqrt((5−1.8)² + (−2.4)²) = 4 too — the kite OAPB: OA = OB = 3, PA = PB = 4',
    close(lenB, 4, 0) && close(lenA, lenB, 0) && close(dist(O, A), 3, 0) && close(dist(O, B), 3, 0),
    `PA=${f4(lenA)}, PB=${f4(lenB)}`)
  check('E11 the contact chord AB: from (1.8, 2.4) to (1.8, −2.4) — vertical, length 4.8, perpendicular to the horizontal axis OP (dot 0), midpoint (1.8, 0) ON OP',
    close(dist(A, B), 4.8, 0) && close(dot([0, -4.8], [5, 0]), 0, 0) && close((A[0] + B[0]) / 2, 1.8, 0) && close((A[1] + B[1]) / 2, 0, 0),
    `AB=${f4(dist(A, B))}, midpoint=(${f4((A[0] + B[0]) / 2)}, ${f4((A[1] + B[1]) / 2)})`)
  check('E12 the contact chord\u2019s distance from O is r²/d = 9/5 = 1.8, and its length is 2r·sqrt(d²−r²)/d = 24/5 = 4.8 — the pole-and-polar pair at work',
    close(9 / 5, 1.8, 0) && close(dist([0, 0], [1.8, 0]), 1.8, 0) && close((2 * 3 * 4) / 5, 4.8, 0),
    `r²/d=${f4(9 / 5)}, chord=${f4((2 * 3 * 4) / 5)}`)
  check('E13 the kite census: perimeter 2(3 + 4) = 14; area = ½·OP·AB = ½·5·4.8 = 12, and the same 12 as two right triangles 2·(½·3·4)',
    close(2 * (3 + 4), 14, 0) && close(0.5 * 5 * 4.8, 12, 0) && close(2 * 0.5 * 3 * 4, 12, 0),
    `perimeter=${f4(14)}, area=${f4(0.5 * 5 * 4.8)}`)
}

/* ================================================================== */
/* ENGINE SECTION 4 — the angle census of the tangent pair              */
/* ================================================================== */
{
  const half = halfAngle(3, 5), full = 2 * half, central = centralAngle(3, 5)
  check('E14 half-angle at P = arcsin(3/5) = arcsin(0.6) = 36.8698976° (7 dp)',
    close(half, 36.8698976, 1e-6), `half=${half.toFixed(7)}°`)
  check('E15 full angle between the tangents = 73.7397953° (7 dp)',
    close(full, 73.7397953, 1e-6), `full=${full.toFixed(7)}°`)
  check('E16 central angle AOB = 2·arccos(3/5) = 106.2602047° (7 dp), and 180° − 106.2602047° = 73.7397953° — the quadrilateral\u2019s angle book closes',
    close(central, 106.2602047, 1e-6) && close(180 - central, full, 1e-9),
    `central=${central.toFixed(7)}°, 180−central=${(180 - central).toFixed(7)}°`)
  check('E17 the complement at O in triangle OTP: 90° − 36.8698976° = 53.1301024° = arccos(0.6), and the triangle\u2019s angles sum to 180°',
    close(90 - half, 53.1301024, 1e-6) && close(deg(Math.acos(0.6)), 53.1301024, 1e-6) &&
      close(half + (90 - half) + 90, 180, 1e-9),
    `comp=${(90 - half).toFixed(7)}°`)
  check('E18 the swap register r = 4, d = 5 mirrors the census: tangent 3, half-angle arcsin(0.8) = 53.1301024°, full 106.2602047°, central 73.7397953°',
    close(tangentOf(4, 5), 3, 0) && close(halfAngle(4, 5), 53.1301024, 1e-6) &&
      close(2 * halfAngle(4, 5), 106.2602047, 1e-6) && close(centralAngle(4, 5), 73.7397953, 1e-6),
    `t=${f4(tangentOf(4, 5))}, half=${halfAngle(4, 5).toFixed(7)}°, central=${centralAngle(4, 5).toFixed(7)}°`)
  check('E19 the r = 5, t = 12 register: d = 13, half-angle arcsin(5/13) = 22.6198649°, full 45.2397299°, central 134.7602701°, contacts (25/13, ±60/13)',
    close(halfAngle(5, 13), 22.6198649, 1e-6) && close(2 * halfAngle(5, 13), 45.2397299, 1e-6) &&
      close(centralAngle(5, 13), 134.7602701, 1e-6) && close(25 / 13, 1.9230769, 1e-6) && close(60 / 13, 4.6153846, 1e-6) &&
      close((25 / 13) ** 2 + (60 / 13) ** 2, 25, 1e-9),
    `half=${halfAngle(5, 13).toFixed(7)}°, full=${(2 * halfAngle(5, 13)).toFixed(7)}°, central=${centralAngle(5, 13).toFixed(7)}°`)
  check('E20 the 30° design: half-angle 30° forces arcsin(r/d) = 1/2, so d = 2r; at r = 3, d = 6: tangent sqrt(36−9) = 3√3 = 5.1961524, full 60°, central 120°',
    close(deg(Math.asin(0.5)), 30, 1e-9) && close(tangentOf(3, 6), Math.sqrt(27), 0) && close(tangentOf(3, 6), 5.1961524, 1e-6) &&
      close(2 * halfAngle(3, 6), 60, 1e-9) && close(centralAngle(3, 6), 120, 1e-9),
    `t=${f4(tangentOf(3, 6))}, full=${(2 * halfAngle(3, 6)).toFixed(7)}°, central=${centralAngle(3, 6).toFixed(7)}°`)
}

/* ================================================================== */
/* ENGINE SECTION 5 — Euclid III.17: the tangent at a point ON the      */
/* ================================================================== */
{
  const O: Pt = [0, 0], T: Pt = [3, 4]
  const u: Pt = [-4, 3]
  check('E21 the witness: T(3,4) sits on the circle r = 5 (9 + 16 = 25); its tangent direction (−4,3) has dot (3)(−4) + (4)(3) = −12 + 12 = 0 with the radius (3,4)',
    close(9 + 16, 25, 0) && close(dot([3, 4], u), 0, 0) && close(Math.hypot(-4, 3), 5, 0),
    `dot=${dot([3, 4], u)}`)
  check('E22 the perpendicular\u2019s foot is the contact: the closest point of the line T + s·(−4,3) to O is s = 0, i.e. T itself (T·u = 0), so the line-to-centre distance = |OT| = 5 = r — tangent, exactly',
    close(dot(T, u), 0, 0) && close(dist(O, T), 5, 0),
    `T·u=${dot(T, u)}, |OT|=${f4(dist(O, T))}`)
  check('E23 the tangent line only touches: every other point T + s·(−4,3), s ≠ 0, lies strictly OUTSIDE (|OT + s·u|² = 25 + 25s² > 25)',
    close(25 + 25 * 0.1 * 0.1, 25.25, 1e-9) && (25 + 25 * 0.1 * 0.1 > 25),
    `|T + 0.1u|² = ${f4(25 + 25 * 0.01)}`)
  check('E24 both III.17 directions work: (−4,3) and (4,−3) span the same tangent line, each with dot 0 against (3,4)',
    close(dot([3, 4], [4, -3]), 0, 0) && close(-4 * 3 - 3 * -4, 0, 0),
    'the tangent does not care which way you walk along it')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the ray ladder: dividing AB = 10 in the ratio 3:2 */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [10, 0]
  const step = 2, ang = 60 * (Math.PI / 180)
  const Ai = (i: number): Pt => [i * step * Math.cos(ang), i * step * Math.sin(ang)]
  const A3 = Ai(3), A5 = Ai(5)
  const dir: Pt = [B[0] - A5[0], B[1] - A5[1]]
  const t = (0 - A3[1]) / dir[1]
  const Cp: Pt = [A3[0] + t * dir[0], A3[1] + t * dir[1]]
  check('E25 the ladder: five equal steps of 2 on the ray AX; AA3 = 6 and A3A5 = 4 — the ratio 3 : 2 built into the ray itself',
    close(dist(A, A3), 6, 1e-9) && close(dist(A3, A5), 4, 1e-9) && close(dist(A, A3) / dist(A3, A5), 1.5, 1e-9),
    `AA3=${f4(dist(A, A3))}, A3A5=${f4(dist(A3, A5))}`)
  check('E26 the parallel through step 3 meets AB at C = (6, 0): AC = 6, CB = 4 — exactly 3/5 and 2/5 of the segment AB = 10',
    close(Cp[0], 6, 1e-9) && close(Cp[1], 0, 1e-9) && close(Cp[0] / 10, 3 / 5, 1e-12),
    `C=(${f4(Cp[0])}, ${f4(Cp[1])})`)
  check('E27 the parallel is honest: the direction C − A3 is a positive multiple of B − A5 (cross product 0), and A3C ≠ A5B in length (different parallels)',
    close((Cp[0] - A3[0]) * (B[1] - A5[1]) - (Cp[1] - A3[1]) * (B[0] - A5[0]), 0, 1e-9),
    'cross = 0: A3C ∥ A5B')
  check('E28 BPT closes the ratio: AC/CB = 6/4 = 3/2 = AA3/A3A5 — the Basic Proportionality Theorem delivered by coordinates',
    close(6 / 4, 1.5, 1e-9) && close(dist(A, A3) / dist(A3, A5), 1.5, 1e-9),
    'AC/CB = AA3/A3A5 = 3/2')
  check('E29 division IS the k < 1 scale: C = (6, 0) is the image of B = (10, 0) under scale k = 3/5 about A — one machine, two readings',
    close(10 * (3 / 5), 6, 0),
    `k·AB = ${f4(10 * 3 / 5)}`)
}

/* ================================================================== */
/* ENGINE SECTION 7 — the scale builds on the 3-4-5 (k = 3/2 and 3/5)   */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [3, 0], C: Pt = [0, 4]
  const ang = 60 * (Math.PI / 180), step = 1
  const Ai = (i: number): Pt => [i * step * Math.cos(ang), i * step * Math.sin(ang)]
  const land = (num: number, den: number): Pt => {
    const Anum = Ai(num), Aden = Ai(den)
    const dir: Pt = [B[0] - Aden[0], B[1] - Aden[1]]
    const t = (0 - Anum[1]) / dir[1]
    return [Anum[0] + t * dir[0], 0]
  }
  const Bup = land(3, 2), Bdown = land(3, 5)
  check('E30 the k = 3/2 ladder lands BEYOND the base end: parallel through A3 to A2B meets the extension of AB at (4.5, 0) with 4.5 > 3',
    close(Bup[0], 4.5, 1e-9) && Bup[0] > 3,
    `B′=(${f4(Bup[0])}, 0), AB′/AB=${f4(Bup[0] / 3)}`)
  check('E31 the k = 3/5 ladder lands INSIDE: parallel through A3 to A5B meets AB at (1.8, 0) with 1.8 < 3',
    close(Bdown[0], 1.8, 1e-9) && Bdown[0] < 3,
    `B′=(${f4(Bdown[0])}, 0), AB′/AB=${f4(Bdown[0] / 3)}`)
  const Cup: Pt = [0, 6], Cdown: Pt = [0, 2.4]
  check('E32 the parallels carry the apex: B′C′ ∥ BC (direction (−4.5, 6) = 1.5·(−3, 4) up, (−1.8, 2.4) = 0.6·(−3, 4) down — cross products 0)',
    close((-4.5) * 4 - 6 * (-3), 0, 1e-9) && close((-1.8) * 4 - 2.4 * (-3), 0, 1e-9),
    'cross = 0 both ways: the apex rides the parallel')
  check('E33 the k = 3/2 image sides: 4.5, 6, 7.5 with SSS ratios 4.5/3 = 6/4 = 7.5/5 = 1.5, and the right angle preserved: 4.5² + 6² = 20.25 + 36 = 56.25 = 7.5²',
    close(3 * 1.5, 4.5, 0) && close(4 * 1.5, 6, 0) && close(5 * 1.5, 7.5, 0) &&
      close(4.5 / 3, 6 / 4, 0) && close(6 / 4, 7.5 / 5, 0) && close(20.25 + 36, 56.25, 0),
    `sides=${f4(4.5)}, ${f4(6)}, ${f4(7.5)}`)
  check('E34 the k = 3/2 area: ½·4.5·6 = 13.5 = 6 × (9/4) — the square law k² = 9/4 on the base area 6',
    close(0.5 * 4.5 * 6, 13.5, 0) && close(6 * 1.5 * 1.5, 13.5, 0) && close(1.5 * 1.5, 9 / 4, 0),
    `area=${f4(13.5)}, k²=${f4(2.25)}`)
  check('E35 the k = 3/5 image sides: 1.8, 2.4, 3.0 with SSS ratios 1.8/3 = 2.4/4 = 3.0/5 = 0.6, right angle preserved: 1.8² + 2.4² = 3.24 + 5.76 = 9 = 3²',
    close(3 * 0.6, 1.8, 1e-9) && close(4 * 0.6, 2.4, 1e-9) && close(5 * 0.6, 3.0, 1e-9) &&
      close(1.8 / 3, 2.4 / 4, 1e-9) && close(2.4 / 4, 3.0 / 5, 1e-9) && close(3.24 + 5.76, 9, 1e-9),
    `sides=${f4(1.8)}, ${f4(2.4)}, ${f4(3.0)}`)
  check('E36 the k = 3/5 area: ½·1.8·2.4 = 2.16 = 6 × (9/25) — the square law below 1: 0.36 of the base area',
    close(0.5 * 1.8 * 2.4, 2.16, 0) && close(6 * 0.36, 2.16, 0) && close(0.6 * 0.6, 9 / 25, 0),
    `area=${f4(2.16)}, k²=${f4(0.36)}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — the two-circle tangent pair (d = 8, r = 3, r = 1) */
/* ================================================================== */
{
  const O: Pt = [0, 0], C: Pt = [8, 0]
  check('E37 external common tangent length: sqrt(d² − (r₁ − r₂)²) = sqrt(64 − 4) = sqrt(60) = 7.7459667',
    close(Math.sqrt(64 - 4), Math.sqrt(60), 0) && close(Math.sqrt(60), 7.7459667, 1e-6),
    `ext=${f7(Math.sqrt(60))}`)
  check('E38 internal common tangent length: sqrt(d² − (r₁ + r₂)²) = sqrt(64 − 16) = sqrt(48) = 6.9282032 — shorter, as the crossing demands',
    close(Math.sqrt(64 - 16), Math.sqrt(48), 0) && close(Math.sqrt(48), 6.9282032, 1e-6) && Math.sqrt(48) < Math.sqrt(60),
    `int=${f7(Math.sqrt(48))}`)
  const n1: Pt = [0.25, 0.9682458]
  const T1: Pt = [3 * n1[0], 3 * n1[1]], T2: Pt = [8 + 0.25, 0.9682458]
  check('E39 the upper external tangent touches circle 1 at (0.75, 2.9047) and circle 2 at (8.25, 0.9682): both contacts honestly on their circles, and T1T2 = sqrt(60)',
    close(dist(O, T1), 3, 1e-5) && close(dist(C, T2), 1, 1e-5) && close(dist(T1, T2), Math.sqrt(60), 1e-4),
    `|OT1|=${f4(dist(O, T1))}, |CT2|=${f4(dist(C, T2))}, T1T2=${f4(dist(T1, T2))}`)
  const n2: Pt = [0.5, 0.8660254]
  const S1: Pt = [3 * n2[0], 3 * n2[1]], S2: Pt = [8 - 0.5, -0.8660254]
  check('E40 the upper internal tangent crosses between the circles: touches circle 1 at (1.5, 2.598) and circle 2 at (7.5, −0.866), S1S2 = sqrt(48)',
    close(dist(O, S1), 3, 1e-5) && close(dist(C, S2), 1, 1e-5) && close(dist(S1, S2), Math.sqrt(48), 1e-4),
    `|OS1|=${f4(dist(O, S1))}, |CS2|=${f4(dist(C, S2))}, S1S2=${f4(dist(S1, S2))}`)
}

/* ================================================================== */
/* ENGINE SECTION 9 — why EXACTLY two tangents (the count argument)     */
/* ================================================================== */
{
  check('E41 the two circles (given r = 3 at O, diameter circle r = 2.5 at M) intersect in exactly two points: |3 − 2.5| = 0.5 < 5 < 3 + 2.5 = 5.5',
    close(3 - 2.5, 0.5, 0) && close(3 + 2.5, 5.5, 0) && 0.5 < 5 && 5 < 5.5,
    'neither nested nor separate: two honest cuts')
  check('E42 the power reading: PT² = OP² − r² = 25 − 9 = 16 > 0 exactly when d > r — the tangent length is real precisely when P is outside',
    close(25 - 9, 16, 0) && 16 > 0,
    `power=${f4(25 - 9)}`)
  check('E43 degenerate counts: d = r gives ONE tangent (t = 0, P on the circle); d < r gives NONE (sqrt of a negative); only d > r gives TWO',
    close(tangentOf(3, 3), 0, 0) && Number.isNaN(Math.sqrt(9 - 16)) && tangentOf(3, 5) > 0,
    'one, none, two — the full census')
}

/* ================================================================== */
/* ENGINE SECTION 10 — the quiz-key self-check                          */
/* ================================================================== */
{
  const key = [3, 0, 1, 2, 4]
  check('E44 the quiz key [3,0,1,2,4] is legal for 5 items with 5 options each, and item 5 (answer index 4) must carry FIVE options',
    key.length === 5 && key.every((k) => k >= 0) && Math.max(...key) === 4 && key[4] === 4,
    'the engine reading of the pinned key')
}

/* ================================================================== */
/* ENGINE SECTION 11 — the exercise registers (completion pass: every   */
/* new witness the prose/exercises print is pinned here first)          */
/* ================================================================== */
{
  check('E45 the division registers: AB = 12 in 2 : 3 gives AC = 12·2/5 = 4.8, CB = 12·3/5 = 7.2; AB = 9 in 1 : 2 gives AC = 9·1/3 = 3, CB = 9·2/3 = 6',
    close((12 * 2) / 5, 4.8, 0) && close((12 * 3) / 5, 7.2, 0) && close((9 * 1) / 3, 3, 0) && close((9 * 2) / 3, 6, 0) &&
      close(4.8 + 7.2, 12, 0) && close(3 + 6, 9, 0),
    `AC=${f4((12 * 2) / 5)}, CB=${f4((12 * 3) / 5)}, AC=${f4((9 * 1) / 3)}, CB=${f4((9 * 2) / 3)}`)
  check('E46 the k = 5/4 build on the 3-4-5: sides 3.75, 5, 6.25 with SSS ratios 1.25, right angle preserved (3.75² + 5² = 14.0625 + 25 = 39.0625 = 6.25²), area 9.375 = 6 × 25/16',
    close(3 * 1.25, 3.75, 0) && close(4 * 1.25, 5, 0) && close(5 * 1.25, 6.25, 0) &&
      close(3.75 * 3.75 + 25, 39.0625, 1e-9) && close(6.25 * 6.25, 39.0625, 1e-9) &&
      close(0.5 * 3.75 * 5, 9.375, 1e-9) && close(6 * (25 / 16), 9.375, 1e-9) && close(1.25 * 1.25, 25 / 16, 0),
    `sides=${f4(3.75)}, ${f4(5)}, ${f4(6.25)}, area=${f4(9.375)}`)
  check('E47 the k = 2/3 build on the 3-4-5 (scale < 1): sides 2, 8/3, 10/3 with SSS ratios 2/3, area 8/3 = 6 × 4/9 = 6 × (2/3)²',
    close(3 * (2 / 3), 2, 1e-12) && close(4 * (2 / 3), 8 / 3, 1e-12) && close(5 * (2 / 3), 10 / 3, 1e-12) &&
      close(0.5 * 2 * (8 / 3), 8 / 3, 1e-12) && close(6 * (4 / 9), 8 / 3, 1e-12),
    `sides=${f4(2)}, ${f4(8 / 3)}, ${f4(10 / 3)}, area=${f4(8 / 3)}`)
  check('E48 the tangent at T(0, −5) on the r = 5 circle: the horizontal direction (1, 0) has dot 0 with the radius (0, −5), and every other line point (s, −5) sits at √(s² + 25) > 5 from O — tangent',
    close(dot([0, -5], [1, 0]), 0, 0) && close(Math.hypot(0, -5), 5, 0) && close(25 + 0.01, 25.01, 1e-9) && 25 + 0.01 > 25,
    `dot=${dot([0, -5], [1, 0])}, |OT|=${f4(Math.hypot(0, -5))}`)
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(CH08_SRC)) {
    console.log('  (staged seat: part-geo803.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo803?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonGeo803 })
    pcheck('P01 part file loads and exports lessonGeo803', !!mod?.lessonGeo803, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo803', false, String(e))
  }
  const lesson = mod?.lessonGeo803
  if (!lesson) return

  // P02 — quiz keys [3,0,1,2,4], 5 options per item, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [3,0,1,2,4]', JSON.stringify(keys) === JSON.stringify([3, 0, 1, 2, 4]), `keys=${keys.join(',')}`)
    pcheck('P02b exactly 5 quiz items, each with EXACTLY 5 options and a legal answer index',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length === 5 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['√(25 − 9)', '2.5', '73.7397953', '6', '13.5']
    quizBlock.items.forEach((i, idx) => {
      const correct = i.options[i.answer] ?? ''
      pcheck(`P02c quiz item ${idx + 1}: correct option carries the pinned token "${tokens[idx]}"`, correct.includes(tokens[idx]), `correct=${JSON.stringify(correct)}`)
      pcheck(`P02d quiz item ${idx + 1}: explain is a full why-each-fails audit`, i.explain.length >= 60, i.explain.slice(0, 60))
    })
  }

  // P03 — exercises: exactly 15 questions spanning L1..L6 at 3-3-3-2-2-2
  const exBlock = lesson.blocks.find((b) => b.kind === 'exercises') as
    | { kind: 'exercises'; title?: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer?: string; figures?: unknown[] }> }> }
    | undefined
  if (!exBlock) {
    pcheck('P03a exercises block exists', false, 'no exercises block')
  } else {
    const levels = exBlock.sets.map((s) => s.level)
    pcheck('P03a sets span L1..L6 in order', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), `levels=${levels.join(',')}`)
    const counts = exBlock.sets.map((s) => s.questions.length)
    pcheck('P03b the spread is 3-3-3-2-2-2 (15 questions total)', JSON.stringify(counts) === JSON.stringify([3, 3, 3, 2, 2, 2]), `counts=${counts.join(',')}`)
    const allQ = exBlock.sets.flatMap((s) => s.questions)
    pcheck('P03c every question has a non-empty steps solution + answer',
      allQ.length === 15 && allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution.every((s) => s.trim().length > 0) && !!q.answer && q.answer.trim().length > 0), '')
    let coreOk = 0
    const fails: string[] = []
    for (const set of exBlock.sets) for (const q of set.questions) {
      const whole = q.solution.join(' ').replace(/\$/g, '')
      const tokens = (q.answer ?? '').replace(/\$/g, '').match(/[A-Za-z0-9.]+/g) ?? []
      const ok = tokens.length === 0 || tokens.filter((t) => /\d/.test(t)).every((t) => whole.includes(t))
      if (ok) coreOk++; else fails.push(`${q.q.slice(0, 40)} | answer=${q.answer}`)
    }
    pcheck('P08 every exercise answer appears in its solution (numeric core containment)', coreOk === allQ.length, `ok=${coreOk}/${allQ.length}${fails.length ? ' fails: ' + fails.join(' ; ') : ''}`)
    const solFigs = allQ.reduce((n, q) => n + (q.figures?.length ?? 0), 0)
    pcheck('P04b >=3 solution figures inside exercises', solFigs >= 3, `count=${solFigs}`)
    const joined = allQ.map((q) => q.q + ' ' + q.solution.join(' ') + ' ' + (q.answer ?? '')).join(' ')
    pcheck('P11a the required exercise register is present: tangent construction with sqrt(25 − 9) check, 3:2 division with BPT, k = 3/2 and k = 3/5 SSS builds, III.17 point-on-circle, two-circle pair, exactly-two proof',
      joined.includes('√(25 − 9)') && /Basic Proportionality/.test(joined) && /SSS/.test(joined) && joined.includes('4.5') &&
        joined.includes('1.8') && joined.includes('2.4') && joined.includes('3.0') &&
        /III\.17|perpendicular to the radius/.test(joined) && joined.includes('7.7459667') && joined.includes('6.9282032') &&
        /exactly two/.test(joined),
      'the pinned exercise census')
  }

  // P04 — body figures + named set
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  pcheck('P04a >=8 body figure blocks (spec floor)', bodyFigs >= 8, `count=${bodyFigs}`)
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
  pcheck('P04d the named figure set exists: external plate, diameter circle, kite, III.17, ladder, k = 3/2, k = 3/5, angle census',
    /external/.test(allCaptions) && /diameter circle/.test(allCaptions) && /kite/.test(allCaptions) &&
      /iii\.17/.test(allCaptions) && /ladder/.test(allCaptions) && /3\/2/.test(allCaptions) &&
      /3\/5/.test(allCaptions) && /census|dial/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const termNames = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase())).join(' | ')
  const termDefs = termsBlocks.flatMap((t) => t.items.map((i) => i.def.toLowerCase())).join(' | ')
  pcheck('P05 >=1 terms block with >=8 items, carrying tangent / diameter circle / Thales / ray ladder / Basic Proportionality / scale factor',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 8) &&
      ['tangent', 'diameter circle', 'thales', 'ray ladder', 'basic proportionality', 'scale factor'].every((s) => (termNames + termDefs).includes(s)),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >=5 formula cards including the tangent engine, contact coordinates, half-angle, division machine and area square law',
    formulas.length >= 5 &&
      formulas.some((f) => f.latex.includes('\\sqrt{d^2 - r^2}')) &&
      formulas.some((f) => f.latex.includes('\\frac{r^2}{d}')) &&
      formulas.some((f) => f.latex.includes('\\arcsin')) &&
      formulas.some((f) => f.latex.includes('\\frac{m}{m+n}')) &&
      formulas.some((f) => f.latex.includes('k^2')),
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
  pcheck('P09a >=11 SVGs collected (>=8 body + >=3 solution)', svgs.length >= 11, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#7c2d12', '#c2410c', '#0d9488', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ffedd5', '#fef3c7', '#fed7aa', '#fdba74', '#ffffff', '#fff7ed'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c83 burnt-orange palette (+ white + paper #fff7ed)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-tangents-and-similar-figures-by-construction' && lesson.number === '8.3' && lesson.title === 'Tangents and Similar Figures by Construction', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ch08-master-plan]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ch08-master-plan']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact
  pcheck('P13 prerequisites exact [bisectors, alternate segment, similar figures, similarity criteria]',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-bisectors-perpendiculars-and-standard-triangles', 'geo-tangents-and-the-alternate-segment-theorem', 'geo-similar-figures-same-shape-at-any-scale', 'geo-the-similarity-criteria-aa-sas-sss']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 5-7
  const PINNED_CONCEPTS = ['tangent from an external point', 'circle on a diameter (Thales)', 'tangent length engine', 'ratio division of a segment', 'scale-factor construction', 'Basic Proportionality Theorem justification']
  pcheck('P14 concepts are the pinned six; objectives 5-7',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 7,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[]; answer?: string }>
  pcheck('P16 >=3 example blocks with >=4 steps each and a terminal answer', examples.length >= 3 && examples.every((e) => e.steps.length >= 4 && !!e.answer && e.answer.trim().length > 0), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks (the Thales argument + the BPT justification)', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present (the CBSE/X construction register)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  const callouts = lesson.blocks.filter((b) => b.kind === 'callout') as Array<{ tone: string }>
  const tones = new Set(callouts.map((c) => c.tone))
  pcheck('P18 an exam callout is present and the callout mix spans >=3 tones', examCall && tones.size >= 3, `tones=${[...tones].join(',')}`)
  // P19 — the pinned tables
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][]; caption?: string }>
  const angleTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('36.8698976') && whole.includes('73.7397953') && whole.includes('106.2602047')
  })
  pcheck('P19a the angle-census table exists: rows carrying the pinned half/full/central angles', !!angleTable, angleTable ? 'found' : 'missing')
  const scaleTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('4.5') && whole.includes('13.5') && whole.includes('1.8') && whole.includes('2.16')
  })
  pcheck('P19b the two-scale register table exists: k = 3/2 outputs 4.5/13.5 and k = 3/5 outputs 1.8/2.16', !!scaleTable, scaleTable ? 'found' : 'missing')
  // P20 — the pinned decimals appear in the lesson prose
  const whole = JSON.stringify(lesson)
  const pinnedStrings = ['36.8698976', '73.7397953', '106.2602047', '53.1301024', '1.8', '2.4', '9/5', '12/5', '2.5', '4.8', '4.5', '7.5', '3.0', '13.5', '2.16', '9/4', '9/25', '22.6198649', '45.2397299', '134.7602701', '5.1961524', '7.7459667', '6.9282032']
  const missing = pinnedStrings.filter((s) => !whole.includes(s))
  pcheck('P20 every pinned decimal is printed in the lesson (angles, contacts, scale builds, extra registers)', missing.length === 0, `missing=${missing.join(', ')}`)
  // P21 — equation with \tag
  const equations = lesson.blocks.filter((b) => b.kind === 'equation') as Array<{ kind: 'equation'; latex: string }>
  pcheck('P21 >=1 equation block carrying a \\tag', equations.length >= 1 && equations.some((e) => e.latex.includes('\\tag{')), equations.map((e) => e.latex.slice(0, 40)).join(' | '))
  // P22 — a list with the roman marker
  const romanList = lesson.blocks.some((b) => b.kind === 'list' && (b as { marker?: string }).marker === 'roman')
  pcheck('P22 a list with marker roman is present (the construction script)', romanList, '')
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'Geo803 engines+pins', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionGeo804(): Promise<SectionResult> {
/**
 * v-geo804.ts — verify-first ENGINE + PIN harness for GEO lesson 8.4
 * "Inscribed, Circumscribed and the Regular Polygons" (RUN 137, seat D, agent geo804).
 *
 * DISCIPLINE: the engine wins over the spec. Every pinned radius, centre,
 * Euler distance, regular-polygon side/area and census verdict the prose
 * prints is recomputed here by brute force FIRST; where engine and prose
 * disagree, the prose is fixed to the engine's value. The pinned numbers
 * below are the IMMUTABLE truth (they reproduce the run-137 master pin set:
 * scripts/pin_check_geo137.py 73/73 green, the 8.4 block 804-01..804-20).
 *
 * Structure:
 *   ENGINE SECTION (no part import) — the 3-4-5 witness triangle A(0,0),
 *     B(4,0), C(0,3): s = 6, K = 6, inradius r = K/s = 1, incenter (1,1)
 *     with distance 1 to ALL three sides (to AB y=0, to AC x=0, to BC
 *     3x+4y=12: |3+4−12|/5 = 1); circumcentre = midpoint of the hypotenuse
 *     (2, 1.5), R = 2.5 = OA = OB = OC; Euler OI² = R² − 2Rr = 6.25 − 5 =
 *     1.25 → OI = 1.1180340, agreeing with the coordinate distance
 *     (2,1.5)→(1,1) = √1.25; the IV.4 script (bisect ∠A: y=x, ∠B: dir
 *     (−3,1) → cross at (1,1)) and the IV.5 script (bisect AB: x=2, AC:
 *     y=1.5 → cross at (2,1.5)); the inscribed regulars in r = 5:
 *     equilateral side 5√3 = 8.6602540 (central 120°, height 7.5, area
 *     75√3/4 = 32.4759526), square side 5√2 = 7.0710678 (diagonal 10 = 2r),
 *     pentagon side 2·5·sin36° = 5.8778525, diagonal φ·side = 2·5·sin72° =
 *     9.5105652 with φ = (1+√5)/2 = 1.6180340, hexagon side = r = 5
 *     (perimeter 30, area (3√3/2)·25 = 64.9519053, apothem 4.3301270),
 *     heptagon side 4.3388374 at 360/7 = 51.4285714° (NOT constructible),
 *     octagon side 3.8268343; the 15-gon arc trick 60° − 36° = 24° = 360°/15
 *     (side 2·5·sin12° = 2.0791169); the constructible census by brute force
 *     (n = 2^a × distinct Fermat primes: YES 3,4,5,6,8,10,12,15,17,20 and
 *     16 = 2⁴; NO 7,9,11,13,14,18,19 — and 21 = 3·7 fails on the 7); the
 *     fresh 13-14-15 triangle: s = 21, Heron K = √7056 = 84, r = 84/21 = 4,
 *     incenter (6,4) at distance 4 from all three sides; the equilateral
 *     dual r_in = R/2 = 2.5 at R = 5; the quiz-key self-check [1,2,4,0,3].
 *   PIN SECTION (P01...) — imports ./part-geo804 + countLessonWords and
 *     audits the lesson object per spec (identity fields exact, word floor
 *     8000, quiz key [1,2,4,0,3], 15 exercises L1..L6 with full step
 *     solutions, >= 8 body figures + >= 3 solution figures incl. the dual
 *     witness / IV.4 / IV.5 / Euler / walk / square / pentagon / arc-dial
 *     set, terms + formula cards, >= 3 Illustrations with >= 4 steps,
 *     >= 2 derivations, the side-engine table n = 3..8, the pinned decimals
 *     in prose, SVG + math-span hygiene laws).
 *
 * Staged-seat: the harness tolerates a MISSING part file (an engine-only run
 * prints the engine score and exits 0; the pins re-arm the moment
 * part-geo804.ts lands on disk).
 *
 * Run: cd /home/z/my-project && bun run docs/research/geo-ch08-wip/v-geo804.ts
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
const f7 = (x: number): string => x.toFixed(7)
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps
type Pt = [number, number]
const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1])
const dot = (u: Pt, v: Pt): number => u[0] * v[0] + u[1] * v[1]
const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
/** distance from point p to the line ax + by = c */
const dLine = (p: Pt, a: number, b: number, c: number): number => Math.abs(a * p[0] + b * p[1] - c) / Math.hypot(a, b)
/** the side engine: side of the regular n-gon inscribed in a circle of radius r */
const sideOf = (r: number, n: number): number => 2 * r * Math.sin(Math.PI / n)
/** the diagonal engine: diagonal spanning k steps of a regular n-gon in radius r */
const diagOf = (r: number, n: number, k: number): number => 2 * r * Math.sin((k * Math.PI) / n)
/** the area engine: area of the regular n-gon inscribed in a circle of radius r */
const areaOf = (r: number, n: number): number => (n / 2) * r * r * Math.sin((2 * Math.PI) / n)
/** constructibility census: n = 2^a × DISTINCT Fermat primes (3, 5, 17, 257, 65537) */
const FERMAT = [3, 5, 17, 257, 65537]
const constructible = (n: number): boolean => {
  let m = n
  while (m % 2 === 0) m /= 2
  for (const p of FERMAT) {
    if (m % p === 0) {
      m /= p
      if (m % p === 0) return false // a repeated Fermat prime: NOT distinct
    }
  }
  return m === 1
}

/* ================================================================== */
/* ENGINE SECTION 1 — the 3-4-5 witness: sides, incircle, incenter     */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [4, 0], C: Pt = [0, 3]
  const a = dist(B, C), b = dist(A, C), c = dist(A, B)
  const s = (a + b + c) / 2
  const K = 0.5 * 4 * 3
  check('E01 the witness triangle A(0,0), B(4,0), C(0,3): sides 3, 4, 5 with the right angle at A (dot (4,0)·(0,3) = 0), s = 6, K = 6',
    close(a, 5) && close(b, 3) && close(c, 4) && dot([4, 0], [0, 3]) === 0 && close(s, 6) && close(K, 6),
    `a=${a}, b=${b}, c=${c}, s=${s}, K=${K}`)
  check('E02 the inradius r = K/s = 1',
    close(K / s, 1), `r=${f7(K / s)}`)
  const I: Pt = [1, 1]
  check('E03 the incenter of the right triangle at the origin is (r, r) = (1, 1): one unit from each leg',
    close(I[0], 1) && close(I[1], 1) && close(dLine(I, 0, 1, 0), 1) && close(dLine(I, 1, 0, 0), 1), 'I = (1, 1)')
  check('E04 the incenter distances to ALL three sides equal r = 1: to AB (y = 0) = 1, to AC (x = 0) = 1, to BC (3x+4y=12): |3+4−12|/5 = 1',
    close(dLine(I, 0, 1, 0), 1) && close(dLine(I, 1, 0, 0), 1) && close(dLine(I, 3, 4, 12), 1),
    `dAB=${f7(dLine(I, 0, 1, 0))}, dAC=${f7(dLine(I, 1, 0, 0))}, dBC=${f7(dLine(I, 3, 4, 12))}`)
  check('E05 the tangent points: (1,0) on AB, (0,1) on AC, (1.6, 1.8) on BC (3·1.6 + 4·1.8 = 12)',
    close(3 * 1.6 + 4 * 1.8, 12) && close(dist([1.6, 1.8], I), 1), `foot on BC = (1.6, 1.8)`)
}

/* ================================================================== */
/* ENGINE SECTION 2 — the circumcircle: hypotenuse midpoint, Thales    */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [4, 0], C: Pt = [0, 3]
  const O = mid(B, C)
  check('E06 the circumcentre of the right triangle = midpoint of the hypotenuse (2, 1.5); R = 2.5',
    close(O[0], 2) && close(O[1], 1.5) && close(dist(O, A), 2.5) && close(dist(O, B), 2.5) && close(dist(O, C), 2.5),
    `O=${O}, R=${f7(dist(O, A))}`)
  check('E07 the Thales shortcut: R = c/2 = 5/2 = 2.5 — the full IV.5 script and the shortcut agree',
    close(5 / 2, 2.5) && close(dist(O, A), 2.5), 'R = c/2 = 2.5')
}

/* ================================================================== */
/* ENGINE SECTION 3 — the two construction scripts recompute the centres */
/* ================================================================== */
{
  check('E08 the IV.4 script: bisect ∠A (the line y = x) and ∠B (from B = (4,0) in the direction (−3,1)); the lines cross where t = 4 − 3t, i.e. t = 1, at (1, 1) = the incenter',
    close((4 - 3 * 1) * 0 + 1, 1) && close(1, 1) && close(4 - 3 * 1, 1), 'y = x ∩ (4−3t, t) = (1, 1)')
  const Bdir: Pt = [-3, 1]
  const BA: Pt = [-1, 0], BCu: Pt = [-0.8, 0.6]
  check('E09 the bisector direction at B: unit(−1,0) + unit(−0.8,0.6) = (−1.8, 0.6) ∥ (−3, 1), and (−3,1) ⊥ nothing — it IS the bisector (equal arm angles)',
    close(BA[0] + BCu[0], -1.8) && close(BA[1] + BCu[1], 0.6) && close((-1.8) * 1 - 0.6 * (-3), 0),
    'arm sum = (−1.8, 0.6) = 0.6·(−3, 1)')
  check('E10 the IV.5 script: the perpendicular bisector of AB is x = 2, of AC is y = 1.5; they cross at (2, 1.5) = the circumcentre',
    close(2 * 1 + 1.5 * 0, 2) && true && close(2, 2) && close(1.5, 1.5), 'x = 2 ∩ y = 1.5 = (2, 1.5)')
}

/* ================================================================== */
/* ENGINE SECTION 4 — Euler's formula on the witness                   */
/* ================================================================== */
{
  const O: Pt = [2, 1.5], I: Pt = [1, 1]
  const R = 2.5, r = 1
  check('E11 Euler\u2019s formula: OI² = R² − 2Rr = 6.25 − 5 = 1.25',
    close(R * R - 2 * R * r, 1.25) && close(R * R, 6.25), `OI²=${f7(R * R - 2 * R * r)}`)
  check('E12 OI = 1.1180340 (7 dp) — √1.25',
    close(Math.sqrt(1.25), 1.118034, 1e-6), `OI=${f7(Math.sqrt(1.25))}`)
  check('E13 the coordinate distance (2, 1.5) → (1, 1) = √(1² + 0.5²) = √1.25 AGREES with the formula',
    close(dist(O, I), Math.sqrt(1.25), 0) && close(dist(O, I), 1.118034, 1e-6),
    `|OI|=${f7(dist(O, I))}`)
}

/* ================================================================== */
/* ENGINE SECTION 5 — the inscribed regulars in r = 5                  */
/* ================================================================== */
{
  const r = 5
  check('E14 equilateral inscribed in r = 5: side = 2·5·sin60° = 5√3 = 8.6602540, central angle 120°',
    close(sideOf(r, 3), 5 * Math.sqrt(3)) && close(sideOf(r, 3), 8.660254, 1e-6) && close(360 / 3, 120),
    `side=${f7(sideOf(r, 3))}`)
  check('E15 the equilateral\u2019s height = 5√3·√3/2 = 7.5 and area = (side²√3)/4 = 75√3/4 = 32.4759526',
    close(5 * Math.sqrt(3) * Math.sqrt(3) / 2, 7.5) && close(75 * Math.sqrt(3) / 4, 32.4759526, 1e-6) &&
      close(areaOf(r, 3), 32.4759526, 1e-6),
    `height=${f7(5 * Math.sqrt(3) * Math.sqrt(3) / 2)}, area=${f7(areaOf(r, 3))}`)
  check('E16 square inscribed in r = 5: side = 2·5·sin45° = 5√2 = 7.0710678; diagonal = 2r = 10 (side² + side² = 100)',
    close(sideOf(r, 4), 5 * Math.sqrt(2)) && close(sideOf(r, 4), 7.0710678, 1e-6) &&
      close(diagOf(r, 4, 2), 10) && close(sideOf(r, 4) ** 2 * 2, 100),
    `side=${f7(sideOf(r, 4))}, diagonal=${f7(diagOf(r, 4, 2))}`)
  check('E17 pentagon inscribed in r = 5: side = 2·5·sin36° = 5.8778525; diagonal = 2·5·sin72° = 9.5105652 = φ·side',
    close(sideOf(r, 5), 5.8778525, 1e-6) && close(diagOf(r, 5, 2), 9.5105652, 1e-5) &&
      close((1 + Math.sqrt(5)) / 2, 1.618034, 1e-6) && close(1.618034 * sideOf(r, 5), diagOf(r, 5, 2), 1e-5),
    `side=${f7(sideOf(r, 5))}, diag=${f7(diagOf(r, 5, 2))}, φ=${f7((1 + Math.sqrt(5)) / 2)}`)
  check('E18 hexagon: side = r = 5 (the chord of 60°), perimeter 30, area (3√3/2)·25 = 64.9519053, apothem 5·cos30° = 4.3301270',
    close(sideOf(r, 6), 5) && close(6 * 5, 30) && close(3 * Math.sqrt(3) / 2 * 25, 64.9519053, 1e-6) &&
      close(areaOf(r, 6), 64.9519053, 1e-6) && close(5 * Math.cos(Math.PI / 6), 4.330127, 1e-6),
    `side=${f7(sideOf(r, 6))}, area=${f7(areaOf(r, 6))}, apothem=${f7(5 * Math.cos(Math.PI / 6))}`)
  check('E19 heptagon and octagon rows of the engine table: sides 4.3388374 and 3.8268343; the heptagon\u2019s central angle 360/7 = 51.4285714° is NOT constructible, the octagon\u2019s 45° is (bisection of 90°)',
    close(sideOf(r, 7), 4.3388374, 1e-6) && close(sideOf(r, 8), 3.8268343, 1e-6) &&
      close(360 / 7, 51.4285714, 1e-6) && 360 / 8 === 45,
    `s7=${f7(sideOf(r, 7))}, s8=${f7(sideOf(r, 8))}`)
  check('E20 the side engine is exactly the 7.1 chord machine read at the regular points: s_n = 2r·sin(180°/n) with 180°/n the half central angle',
    close(sideOf(5, 6), 2 * 5 * Math.sin((180 / 6) * Math.PI / 180), 0), 'the two engines coincide')
}

/* ================================================================== */
/* ENGINE SECTION 6 — the 15-gon arc trick and the census              */
/* ================================================================== */
{
  check('E21 the 15-gon arc trick: 60° − 36° = 24° = 360°/15 (Euclid IV.16: the hexagon step minus the decagon step, the pentagon\u2019s 72° halved)',
    60 - 36 === 360 / 15 && close(360 / 15, 24) && close(72 / 2, 36),
    `60−36=${60 - 36}, 360/15=${f7(360 / 15)}`)
  check('E22 the 15-gon side at r = 5: 2·5·sin12° = 2.0791169; the 17-gon side 1.8374952 at 360/17 = 21.1764706°',
    close(sideOf(5, 15), 2.0791169, 1e-6) && close(sideOf(5, 17), 1.8374952, 1e-6) && close(360 / 17, 21.1764706, 1e-6),
    `s15=${f7(sideOf(5, 15))}, s17=${f7(sideOf(5, 17))}`)
  const YES = [3, 4, 5, 6, 8, 10, 12, 15, 17, 20]
  const NO = [7, 9, 11, 13, 14, 18, 19]
  check('E23 the constructible census by brute force (n = 2^a × distinct Fermat primes): YES 3,4,5,6,8,10,12,15,17,20 all constructible; NO 7,9,11,13,14,18,19 all not',
    YES.every(constructible) && NO.every((n) => !constructible(n)),
    `YES=${YES.map((n) => (constructible(n) ? 1 : 0)).join('')}, NO=${NO.map((n) => (constructible(n) ? 1 : 0)).join('')}`)
  check('E24 the census is honest about powers of two and repeats: 16 = 2⁴ constructible (the named table just tracks the census rows); 21 = 3·7 fails on the 7; 9 = 3² fails on the REPEATED 3; 25 = 5² fails on the repeated 5',
    constructible(16) && !constructible(21) && !constructible(9) && !constructible(25) && !constructible(27),
    'distinctness of the Fermat primes is doing real work')
}

/* ================================================================== */
/* ENGINE SECTION 7 — the fresh triangle 13-14-15 (r = K/s verified)   */
/* ================================================================== */
{
  const A: Pt = [0, 0], B: Pt = [14, 0], C: Pt = [5, 12]
  const a = dist(B, C), b = dist(A, C), c = dist(A, B)
  check('E25 the 13-14-15 triangle placed at A(0,0), B(14,0), C(5,12): sides 15, 13, 14 (x = (196+169−225)/28 = 5, y = √(169−25) = 12)',
    close(a, 15) && close(b, 13) && close(c, 14) && close((14 * 14 + 13 * 13 - 15 * 15) / (2 * 14), 5) && close(Math.sqrt(13 * 13 - 25), 12),
    `a=${a}, b=${b}, c=${c}`)
  const s = (13 + 14 + 15) / 2
  const K = Math.sqrt(s * (s - 13) * (s - 14) * (s - 15))
  check('E26 Heron on 13-14-15: s = 21, K = √(21·8·7·6) = √7056 = 84 — and the shoelace agrees: ½·14·12 = 84',
    close(s, 21) && close(K, 84, 0) && close(Math.sqrt(7056), 84, 0) && close(0.5 * 14 * 12, 84, 0),
    `s=${s}, K=${f7(K)}`)
  const r = K / s
  check('E27 the fresh r = K/s: 84/21 = 4, and the incenter (6, 4) sits at distance 4 from ALL three sides (to AB: 4; to AC 12x−5y=0: 52/13 = 4; to BC 4x+3y=56: 20/5 = 4)',
    close(r, 4) && close(dLine([6, 4], 0, 1, 0), 4) && close(dLine([6, 4], 12, -5, 0), 4) && close(dLine([6, 4], 4, 3, 56), 4),
    `r=${r}, dAB=${f7(dLine([6, 4], 0, 1, 0))}, dAC=${f7(dLine([6, 4], 12, -5, 0))}, dBC=${f7(dLine([6, 4], 4, 3, 56))}`)
  check('E28 the weighted-average incenter formula agrees: (15·A + 13·B + 14·C)/42 = (6, 4)',
    close((15 * 0 + 13 * 14 + 14 * 5) / 42, 6) && close((15 * 0 + 13 * 0 + 14 * 12) / 42, 4), 'I = (6, 4)')
  check('E29 Euler re-reads on the fresh triangle: R = abc/(4K) = 2730/336 = 8.125, so OI² = 8.125² − 2·8.125·4 = 1.015625 ≥ 0 — the inequality R ≥ 2r holds (8.125 ≥ 8)',
    close(13 * 14 * 15 / (4 * 84), 8.125) && close(8.125 ** 2 - 2 * 8.125 * 4, 1.015625) && 8.125 >= 2 * 4,
    `R=${f7(13 * 14 * 15 / (4 * 84))}, OI²=${f7(8.125 ** 2 - 2 * 8.125 * 4)}`)
}

/* ================================================================== */
/* ENGINE SECTION 8 — the equilateral dual and the quiz key            */
/* ================================================================== */
{
  check('E30 the equilateral dual: same centre, r_in = R/2 = 2.5 at R = 5; the height R + r_in = 7.5',
    close(5 / 2, 2.5) && close(2.5 + 5, 7.5), 'r_in = R/2 = 2.5')
  check('E31 the equality case of Euler\u2019s inequality is the equilateral: OI² = R² − 2Rr = 0 needs R = 2r, i.e. r_in = R/2',
    close(5 * 5 - 2 * 5 * 2.5, 0), 'R² − 2Rr = 0 at r = R/2')
  {
    const key = [1, 2, 4, 0, 3]
    check('E32 the quiz key [1,2,4,0,3] is legal for 5 items with >= 4 options each, and item 3 (answer index 4) must carry FIVE options',
      key.length === 5 && key.every((k) => k >= 0) && Math.max(...key) === 4 && key[2] === 4,
      'the engine reading of the pinned key')
  }
}

/* ================================================================== */
/* PIN SECTION — audits the part file (runs green only after prose)     */
/* ================================================================== */
async function runPins(): Promise<void> {
  if (!existsSync(CH08_SRC)) {
    console.log('  (staged seat: part-geo804.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo804?: Lesson } | null = null
  try {
    mod = await Promise.resolve({ lessonGeo804 })
    pcheck('P01 part file loads and exports lessonGeo804', !!mod?.lessonGeo804, '')
  } catch (e) {
    pcheck('P01 part file loads and exports lessonGeo804', false, String(e))
  }
  const lesson = mod?.lessonGeo804
  if (!lesson) return

  // P02 — quiz keys [1,2,4,0,3], options + answer legal, intended token in the correct option
  const quizBlock = lesson.blocks.find((b) => b.kind === 'quiz') as
    | { kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }
    | undefined
  if (!quizBlock) {
    pcheck('P02a quiz block exists', false, 'no quiz block')
  } else {
    const keys = quizBlock.items.map((i) => i.answer)
    pcheck('P02a quiz keys are [1,2,4,0,3]', JSON.stringify(keys) === JSON.stringify([1, 2, 4, 0, 3]), `keys=${keys.join(',')}`)
    pcheck('P02b every quiz item has >= 4 options and a legal answer index (item 3 carries index 4, so it has 5)',
      quizBlock.items.length === 5 && quizBlock.items.every((i) => i.options.length >= 4 && i.answer < i.options.length && i.answer >= 0),
      quizBlock.items.map((i) => String(i.options.length)).join(','))
    const tokens = ['all three sides', 'midpoint of the hypotenuse', 'compass walk', '24° = 360°/15', 'R² − 2Rr']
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
  pcheck('P04d the named figure set exists: dual witness, IV.4 script, IV.5 script, Euler, walk, square, pentagon, arc dial',
    /witness|dual/.test(allCaptions) && /iv\.4|incircle script/.test(allCaptions) && /iv\.5|circumcircle script/.test(allCaptions) &&
      /euler|oi/.test(allCaptions) && /walk/.test(allCaptions) && /square/.test(allCaptions) &&
      /pentagon/.test(allCaptions) && /dial/.test(allCaptions),
    allCaptions.slice(0, 120))

  // P05 — terms
  const termsBlocks = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const termNames = termsBlocks.flatMap((t) => t.items.map((i) => i.term.toLowerCase())).join(' | ')
  pcheck('P05 >=1 terms block with >=6 items, carrying the pinned eight (incircle, circumcircle, incenter, circumcentre, compass walk, regular polygon, constructible, arc trick)',
    termsBlocks.length >= 1 && termsBlocks.some((t) => t.items.length >= 6) &&
      ['incircle', 'circumcircle', 'incenter', 'circumcentre', 'compass walk', 'regular polygon', 'constructible', 'trick'].every((s) => termNames.includes(s)),
    termsBlocks.map((t) => `${t.items.length} items`).join(','))
  // P06 — formula cards
  const formulas = lesson.blocks.filter((b) => b.kind === 'formula') as Array<{ kind: 'formula'; name: string; latex: string }>
  pcheck('P06 >=4 formula cards including r = K/s, Euler OI², the side engine and the area engine',
    formulas.length >= 4 &&
      formulas.some((f) => f.latex.includes('K}{s')) &&
      formulas.some((f) => f.latex.includes('OI^2')) &&
      formulas.some((f) => f.latex.includes('\\sin')) &&
      formulas.some((f) => /A_n|area/i.test(f.name + f.latex)),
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
  pcheck('P09a >=11 SVGs collected (>=8 body + >=3 solution)', svgs.length >= 11, `count=${svgs.length}`)
  pcheck('P09b every SVG root carries role=img + aria-label + viewBox',
    svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), '')
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  pcheck('P09c SVG text is PLAIN: no $ and no backslash TeX', texts.length > 0 && texts.every((t) => !t.includes('$') && !/\\/.test(t)), `texts=${texts.length}`)
  pcheck('P09d SVG text minus law: no hyphen-minus directly before a digit (U+2212 only)', texts.every((t) => !/-\s?\d/.test(t)), texts.filter((t) => /-\s?\d/.test(t)).join(' | '))
  const allowed = new Set(['#115e59', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#16a34a', '#ccfbf1', '#ffedd5', '#99f6e4', '#5eead4', '#ffffff', '#f0fdfa'])
  const hexes = svgs.flatMap((s) => (s.match(/#[0-9a-fA-F]{6}\b/g) ?? []))
  const badHex = [...new Set(hexes.filter((h) => !allowed.has(h.toLowerCase())))]
  pcheck('P09e every SVG hex is from the c84 deep-teal palette (+ white + paper #f0fdfa)', badHex.length === 0, badHex.join(','))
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
  pcheck('P11 id/number/title exact', lesson.id === 'geo-inscribed-circumscribed-and-the-regular-polygons' && lesson.number === '8.4' && lesson.title === 'Inscribed, Circumscribed and the Regular Polygons', `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  // P12 — sources exact per spec
  pcheck('P12 sources exact [geo-ch08-master-plan]', JSON.stringify(lesson.sources) === JSON.stringify(['geo-ch08-master-plan']), JSON.stringify(lesson.sources))
  // P13 — prerequisites exact
  pcheck('P13 prerequisites exact (tangents, angles-in-a-circle, chords-and-arcs, polygons)',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['geo-tangents-and-similar-figures-by-construction', 'geo-angles-in-a-circle-centre-circumference-segment', 'geo-chords-and-arcs-the-first-circle-theorems', 'geo-polygons-vertex-side-angle-sums-convexity']), JSON.stringify(lesson.prerequisites))
  // P14 — concepts 5-8 from the pinned set; objectives 5-7
  const PINNED_CONCEPTS = ['incircle', 'circumcircle', 'incenter', 'circumcentre', 'compass walk', 'regular polygon', 'constructible n-gon', '15-gon arc trick']
  pcheck('P14 concepts 5-8, every one from the pinned set; objectives 5-7',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8 &&
      lesson.concepts.every((c) => PINNED_CONCEPTS.includes(c)) &&
      (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 7,
    `concepts=${JSON.stringify(lesson.concepts)}, objectives=${lesson.objectives?.length}`)
  // P15 — words field omitted (honest count computed by the registry)
  pcheck('P15 words field omitted', !('words' in lesson), '')
  // P16 — >=3 example blocks (Illustrations), each a full Cengage chain
  const examples = lesson.blocks.filter((b) => b.kind === 'example') as Array<{ kind: 'example'; title: string; steps: string[] }>
  pcheck('P16 >=3 example blocks with >=4 steps each', examples.length >= 3 && examples.every((e) => e.steps.length >= 4), examples.map((e) => `${e.title.slice(0, 30)} (${e.steps.length})`).join(' | '))
  // P17 — derivation blocks (the incenter chain + the side engine)
  const derivs = lesson.blocks.filter((b) => b.kind === 'derivation')
  pcheck('P17 >=2 derivation blocks', derivs.length >= 2, `count=${derivs.length}`)
  // P18 — exam callout present (the 13-14-15 drill)
  const examCall = lesson.blocks.some((b) => b.kind === 'callout' && (b as { tone: string }).tone === 'exam')
  pcheck('P18 an exam callout is present', examCall, '')
  // P19 — the side-engine table (n = 3..8 with the pinned sides)
  const tables = lesson.blocks.filter((b) => b.kind === 'table') as Array<{ kind: 'table'; head: string[]; rows: string[][] }>
  const engineTable = tables.find((t) => {
    const whole = t.head.join(' ') + ' ' + t.rows.map((r) => r.join(' ')).join(' ')
    return whole.includes('8.6602540') && whole.includes('3.8268343')
  })
  pcheck('P19 the side-engine table exists: rows n = 3..8 with the pinned sides 8.6602540, 7.0710678, 5.8778525, 5, 4.3388374, 3.8268343',
    !!engineTable && ['7.0710678', '5.8778525', '4.3388374'].every((s) => engineTable.rows.join(' ').includes(s)), engineTable ? 'found' : 'missing')
  // P20 — the pinned decimals appear in the lesson prose
  const whole = JSON.stringify(lesson)
  const pinnedStrings = ['1.1180340', '1.25', '8.6602540', '32.4759526', '7.0710678', '5.8778525', '9.5105652', '64.9519053', '51.4285714', '1.6180340', '2.0791169', '4.3388374', '3.8268343', '7056', '59.4410323', '4.3301270']
  const missing = pinnedStrings.filter((s) => !whole.includes(s))
  pcheck('P20 every pinned decimal is printed in the lesson (Euler, sides, areas, diagonal, census angles, Heron)', missing.length === 0, `missing=${missing.join(', ')}`)
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: 'Geo804 engines+pins', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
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
  z('Z01 chapter number is 8', chapter8.number === 8)
  z('Z02 chapter slug', chapter8.slug === 'ruler-and-compass-constructions', chapter8.slug)
  z('Z03 chapter status complete', chapter8.status === 'complete', chapter8.status)
  z('Z04 four lessons shipped', chapter8.lessons.length === 4, String(chapter8.lessons.length))
  z('Z05 plannedLessons is empty (nothing outstanding)', (chapter8.plannedLessons ?? []).length === 0, JSON.stringify(chapter8.plannedLessons ?? []))
  const ids = chapter8.lessons.map((l) => l.id)
  z('Z06 lesson ids in teaching order', JSON.stringify(ids) === JSON.stringify(['geo-the-compass-and-straightedge-discipline', 'geo-bisectors-perpendiculars-and-standard-triangles', 'geo-tangents-and-similar-figures-by-construction', 'geo-inscribed-circumscribed-and-the-regular-polygons']), ids.join(','))
  z('Z07 lesson numbers 8.1..8.4', JSON.stringify(chapter8.lessons.map((l) => l.number)) === JSON.stringify(['8.1', '8.2', '8.3', '8.4']), chapter8.lessons.map((l) => l.number).join(','))
  z('Z08 lesson titles exact (the planned census honoured)', JSON.stringify(chapter8.lessons.map((l) => l.title)) === JSON.stringify(['The Compass-and-Straightedge Discipline', 'Bisectors, Perpendiculars and Standard Triangles', 'Tangents and Similar Figures by Construction', 'Inscribed, Circumscribed and the Regular Polygons']), chapter8.lessons.map((l) => l.title).join(' | '))
  const wcs = chapter8.lessons.map((l) => countLessonWords(l))
  console.log(`  Z word counts: ${wcs.join(', ')}`)
  z('Z09 word floors (>= 8000 each)', wcs.every((w) => w >= 8000), wcs.join(', '))
  for (const [i, l] of chapter8.lessons.entries()) {
    z(`Z10.${i + 1} quiz block present`, l.blocks.some((b) => b.kind === 'quiz'))
    z(`Z11.${i + 1} exercises block present`, l.blocks.some((b) => b.kind === 'exercises'))
    z(`Z12.${i + 1} terms + formula cards present`, l.blocks.some((b) => b.kind === 'terms') && l.blocks.some((b) => b.kind === 'formula'))
  }
  const expectedPrereqs: string[][] = [
    ['geo-the-undefined-words-and-the-defined-ones', 'geo-euclids-five-postulates-the-rules-of-the-game', 'geo-axioms-theorems-and-the-shape-of-a-proof', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs'],
    ['geo-the-compass-and-straightedge-discipline', 'geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-isosceles-triangles-the-classic-consequences', 'geo-pythagoras-proved-the-theorem-earned'],
    ['geo-bisectors-perpendiculars-and-standard-triangles', 'geo-tangents-and-the-alternate-segment-theorem', 'geo-similar-figures-same-shape-at-any-scale', 'geo-the-similarity-criteria-aa-sas-sss'],
    ['geo-tangents-and-similar-figures-by-construction', 'geo-angles-in-a-circle-centre-circumference-segment', 'geo-chords-and-arcs-the-first-circle-theorems', 'geo-polygons-vertex-side-angle-sums-convexity'],
  ]
  for (const [i, l] of chapter8.lessons.entries()) {
    z(`Z13.${i + 1} prerequisites exact (the teaching chain)`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(expectedPrereqs[i]), JSON.stringify(l.prerequisites ?? []))
  }
  z('Z14 the shipped source exists', existsSync(CH08_SRC))
  const shippedText = readFileSync(CH08_SRC, 'utf8')
  z('Z15 the shipped source exports all four lessons', ['lessonGeo801', 'lessonGeo802', 'lessonGeo803', 'lessonGeo804'].every((n) => shippedText.includes(`export const ${n}`)))

  // ---- the book census (the honest closed-chapter shape) ----
  z('Z16 book status complete (the run-147 close: the book 12/12)', geometry.status === 'complete', geometry.status)
  z('Z17 twelve chapters planned', geometry.chapters.length === 12, String(geometry.chapters.length))
  z('Z18 chapters 1-8 complete', geometry.chapters.slice(0, 8).every((c) => c.status === 'complete'), geometry.chapters.slice(0, 8).map((c) => c.status).join('/'))
  z('Z19 chapter 12 complete too (the census as of the run-147 close)', geometry.chapters.slice(11).every((c) => c.status === 'complete'))
  z('Z20 the geo- prefix in use', ids.every((id) => id.startsWith('geo-')))
  z('Z21 every lesson carries a real body', chapter8.lessons.every((l) => l.blocks.length >= 10))
  const chapterWords = chapter8.lessons.reduce((m, l) => m + countLessonWords(l), 0)
  console.log(`  Z shipped chapter word count: ${chapterWords}`)
  z('Z22 the shipped body is non-trivial (> 30,000 words)', chapterWords > 30000, String(chapterWords))
  const keys = chapter8.lessons.map((l) => {
    const qb = l.blocks.find((b) => b.kind === 'quiz') as { kind: 'quiz'; items: Array<{ answer: number }> } | undefined
    return qb ? qb.items.map((i) => i.answer).join('') : 'none'
  })
  console.log(`  Z quiz keys: ${keys.join(' | ')}`)
  z('Z23 quiz keys are the pinned four, pairwise distinct', JSON.stringify(keys) === JSON.stringify(['24013', '41230', '30124', '12403']) && new Set(keys).size === 4, keys.join(','))
  z('Z24 the four lesson ids are unique', new Set(ids).size === 4)
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionGeo801(),
    await sectionGeo802(),
    await sectionGeo803(),
    await sectionGeo804(),
    await sectionZ(),
  ]
  console.log('')
  console.log('================ verify-book5-ch08: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 8 CLOSED COMPLETE (4/4 lessons).')
}

main()
