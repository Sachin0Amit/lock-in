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
import { existsSync } from 'fs'
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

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
  if (!existsSync(new URL('./part-geo801.ts', import.meta.url))) {
    console.log('  (staged seat: part-geo801.ts not yet on disk — pins skipped, engine-only run)')
    return
  }
  let mod: { lessonGeo801?: Lesson } | null = null
  try {
    mod = await import('./part-geo801')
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
const e = report('geo801-engine', engine)
console.log('=== PINS (audit the part file) ===')
await runPins()
const p = report('geo801-pins', pins)
const fail = e.fail + p.fail
console.log(`geo801 TOTAL: ${e.pass + p.pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
